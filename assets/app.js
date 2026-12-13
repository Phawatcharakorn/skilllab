"use strict";
// SkillLab dashboard. Reads repo files (via GitHub API when a token is set, else the static copy)
// and writes config/backlog/calibration back through the GitHub contents API.

const OWNER = "Phawatcharakorn";
const REPO = "skilllab";
const BRANCH = "main";
const TRACK_NAMES = { uxui: "UX/UI", backend: "Backend" };
const STATUS_TH = { todo: "ยังไม่เรียน", done: "เรียนแล้ว", "needs-depth": "ต้องเจาะเพิ่ม" };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const state = { config: null, configSha: null, log: [], calib: [], calibSha: null, backlogs: {}, backlogShas: {}, lessons: [], skills: {} };

// ---------- GitHub I/O ----------
const token = () => localStorage.getItem("skilllab_token") || "";

function b64ToUtf8(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function utf8ToB64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
async function gh(path, opts = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...opts,
    headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token()}`, "X-GitHub-Api-Version": "2022-11-28", ...(opts.headers || {}) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub ${res.status}: ${body.slice(0, 200)}`);
  }
  return res.status === 204 ? null : res.json();
}
// Returns { text, sha } ; sha only when read through the API.
async function readFile(path) {
  if (token()) {
    try {
      const j = await gh(`/repos/${OWNER}/${REPO}/contents/${path}?ref=${BRANCH}`);
      return { text: b64ToUtf8(j.content), sha: j.sha };
    } catch (e) {
      if (String(e.message).includes("404")) return { text: null, sha: null };
      console.warn("API read failed, falling back to static", path, e);
    }
  }
  const res = await fetch(`${path}?t=${Date.now()}`);
  return { text: res.ok ? await res.text() : null, sha: null };
}
async function writeFile(path, text, sha, message) {
  const body = { message, content: utf8ToB64(text), branch: BRANCH };
  if (sha) body.sha = sha;
  const j = await gh(`/repos/${OWNER}/${REPO}/contents/${path}`, { method: "PUT", body: JSON.stringify(body) });
  return j.content.sha;
}
const parseJsonl = (t) => (t || "").split("\n").filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);

// ---------- load ----------
async function loadAll() {
  const [cfg, log, calib, lessons] = await Promise.all([
    readFile("config.json"), readFile("runs/log.jsonl"), readFile("runs/calibration.jsonl"), readFile("lessons/index.json"),
  ]);
  state.config = JSON.parse(cfg.text || "{}");
  state.configSha = cfg.sha;
  state.log = parseJsonl(log.text);
  state.calib = parseJsonl(calib.text);
  state.calibSha = calib.sha;
  state.lessons = lessons.text ? JSON.parse(lessons.text) : [];
  const tracks = Object.keys(state.config.tracks || {});
  await Promise.all(tracks.map(async (t) => {
    const [f, sk, ix] = await Promise.all([
      readFile(`tracks/${t}/backlog.json`), readFile(`tracks/${t}/skill/SKILL.md`), readFile(`tracks/${t}/skill/references/INDEX.md`),
    ]);
    if (f.text) { state.backlogs[t] = JSON.parse(f.text); state.backlogShas[t] = f.sha; }
    if (sk.text) state.skills[t] = {
      rules: sk.text.split("\n").filter((l) => /^\s*- /.test(l) && !/^\s*- \[[ x]\]/.test(l)).length,
      lines: sk.text.split("\n").length,
      refs: (ix.text || "").split("\n").filter((l) => /^- \[/.test(l)).length,
    };
  }));
}

// ---------- shared calc (mirrors scripts/plan_run.py) ----------
const MODEL_COST = { haiku: 0.4, sonnet: 1.0, opus: 2.5 };
const MODEL_NAMES = { haiku: "Haiku (ประหยัดสุด)", sonnet: "Sonnet (สมดุล)", opus: "Opus (ลึกสุด กินโควตามาก)" };
const curModel = (m = state.config.model) => (MODEL_COST[m] ? m : "sonnet");
function unitsByNight() {
  const m = {};
  for (const r of state.log) {
    if (r.status === "skipped") continue;
    (m[r.night] ||= { units: 0, items: [], models: new Set() });
    m[r.night].units += r.units || 1;
    m[r.night].items.push(r);
    m[r.night].models.add(r.model || "sonnet");
  }
  return m;
}
// mirrors scripts/plan_run.py percent_per_unit
function percentPerUnit(model = curModel()) {
  const ubn = unitsByNight();
  const samples = state.calib
    .filter((c) => ubn[c.night] && c.actual_percent != null && ubn[c.night].models.size === 1 && ubn[c.night].models.has(model))
    .map((c) => Number(c.actual_percent) / ubn[c.night].units)
    .slice(-7);
  if (samples.length) return { ppu: Math.round((samples.reduce((a, b) => a + b, 0) / samples.length) * 100) / 100, n: samples.length };
  return { ppu: Math.round(Number(state.config.default_percent_per_unit || 5) * MODEL_COST[model] * 100) / 100, n: 0 };
}
function unitsFor(budget, model) {
  const { ppu } = percentPerUnit(model);
  return budget > 0 ? Math.max(1, Math.floor(budget / ppu)) : 0;
}

// ---------- flash ----------
let flashTimer;
function flash(msg, kind = "") {
  const el = $("#flash");
  el.className = `notice ${kind}`;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => (el.hidden = true), 6000);
}

// ---------- views ----------
function windowStatus() {
  const c = state.config;
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: c.timezone || "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false });
  const [h, m] = fmt.format(new Date()).split(":").map(Number);
  const now = h * 60 + m;
  const toMin = (t) => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
  const s = toMin(c.window.start), e = toMin(c.window.end);
  const inWin = s === e ? true : s < e ? now >= s && now < e : now >= s || now < e;
  const forced = c.force_until && new Date(c.force_until) > new Date();
  if (c.paused && !forced) return { label: "หยุดชั่วคราว", kind: "bad", text: "agent ตื่นมาแล้วจะหยุดทันที จนกว่าจะเปิดใหม่ในหน้าตั้งค่า" };
  if (forced) return { label: "รันพิเศษ", kind: "ok", text: `อนุญาตให้รันนอกเวลาได้ถึง ${new Date(c.force_until).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })} น.` };
  if (inWin) return { label: "อยู่ในช่วงทำงาน", kind: "ok", text: `agent ค้นคว้าทุกชั่วโมงถึง ${c.window.end} น. จนกว่างบคืนนี้จะหมด` };
  return { label: "รอเวลา", kind: "", text: `รอบถัดไปเริ่ม ${c.window.start} น. (ทำงานถึง ${c.window.end} น.)` };
}

function renderOverview() {
  const c = state.config;
  const model = curModel();
  const st = windowStatus();
  const tracks = Object.keys(state.backlogs);
  let done = 0, total = 0;
  tracks.forEach((t) => { total += state.backlogs[t].topics.length; done += state.backlogs[t].topics.filter((x) => x.status === "done").length; });
  const refs = Object.values(state.skills).reduce((a, k) => a + k.refs, 0);
  const rules = Object.values(state.skills).reduce((a, k) => a + k.rules, 0);
  const { ppu, n } = percentPerUnit(model);
  const enabled = Object.entries(c.tracks).filter(([, v]) => v.enabled).map(([t]) => TRACK_NAMES[t] || t);

  $("#o-status").className = `notice ${st.kind}`;
  $("#o-status").innerHTML = `<strong>${esc(st.label)}</strong> · ${esc(st.text)}`;
  const stat = (label, value, sub) => `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
  $("#o-stats").innerHTML = [
    stat("โมเดลที่ใช้ค้นคว้า", esc(model[0].toUpperCase() + model.slice(1)), esc(MODEL_NAMES[model].replace(/^\S+ /, ""))),
    stat("งบต่อคืน", `${c.budget_percent}%`, `≈ ${unitsFor(c.budget_percent, model)} หัวข้อ · หัวข้อละ ${ppu}% ${n ? "(วัดจริง)" : "(ค่าเดา)"}`),
    stat("ช่วงเวลาทำงาน", `${esc(c.window.start)}–${esc(c.window.end)}`, `ไม่เกิน ${c.max_units_per_run} หัวข้อต่อชั่วโมง`),
    stat("เรียนแล้ว", `${done}<span class="of"> / ${total}</span>`, `หัวข้อ จาก ${esc(enabled.join(", ") || "ไม่มีสาขาที่เปิด")}`),
    stat("บทเรียน HTML", String(state.lessons.length), `<a href="#lessons">อ่านบทเรียน</a>`),
    stat("ความรู้ใน skill", String(refs), `โน้ตอ้างอิง · ${rules} กฎใน SKILL.md`),
  ].join("");

  $("#o-tracks").innerHTML = tracks.map((t) => {
    const bl = state.backlogs[t];
    const d = bl.topics.filter((x) => x.status === "done").length;
    const deep = bl.topics.filter((x) => x.status === "needs-depth").length;
    const pct = bl.topics.length ? Math.round((d / bl.topics.length) * 100) : 0;
    const sk = state.skills[t] || { refs: 0, lines: 0 };
    return `<div class="track-row">
      <div class="row" style="justify-content:space-between"><strong>${esc(TRACK_NAMES[t] || t)}</strong>
        <span class="small muted">${d}/${bl.topics.length} หัวข้อ${deep ? ` · ${deep} ต้องเจาะเพิ่ม` : ""} · SKILL.md ${sk.lines} บรรทัด</span></div>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="ความคืบหน้า ${esc(TRACK_NAMES[t] || t)}"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");

  const recent = [...state.log].filter((r) => r.status !== "skipped").slice(-8).reverse();
  $("#o-recent").innerHTML = recent.length ? recent.map((r) => {
    const title = state.backlogs[r.track]?.topics.find((x) => x.slug === r.slug)?.title || r.slug;
    return `<tr><td style="font-family:var(--mono)">${esc(r.night)}</td>
      <td>${r.lesson ? `<a href="${esc(r.lesson)}">${esc(title)}</a>` : esc(title)}</td>
      <td><span class="chip">${esc(r.model || "sonnet")}</span></td>
      <td class="num">${r.sources || "–"}</td>
      <td><span class="chip ${esc(r.status)}">${esc(STATUS_TH[r.status] || r.status)}</span></td></tr>`;
  }).join("") : `<tr><td colspan="5" class="muted">ยังไม่มีการรัน คืนแรกจะเริ่ม ${esc(c.window.start)} น.</td></tr>`;
}

function renderLessons() {
  const trackSel = $("#f-track"), catSel = $("#f-cat");
  const tracks = [...new Set(state.lessons.map((l) => l.track))];
  if (!trackSel.options.length) {
    trackSel.innerHTML = `<option value="">ทั้งหมด</option>` + tracks.map((t) => `<option value="${esc(t)}">${esc(TRACK_NAMES[t] || t)}</option>`).join("");
  }
  const tSel = trackSel.value;
  const cats = new Map();
  for (const l of state.lessons) if (!tSel || l.track === tSel) cats.set(l.category, state.backlogs[l.track]?.categories?.[l.category] || l.category);
  const prevCat = catSel.value;
  catSel.innerHTML = `<option value="">ทั้งหมด</option>` + [...cats].map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join("");
  if (cats.has(prevCat)) catSel.value = prevCat;
  const list = state.lessons.filter((l) => (!tSel || l.track === tSel) && (!catSel.value || l.category === catSel.value));
  $("#lesson-list").innerHTML = list.map((l) => `
    <li><a href="${esc(l.file)}">
      <span class="date">${esc(l.night)}</span>
      <span><span class="t">${esc(l.title)}</span> <span class="chip">${esc(state.backlogs[l.track]?.categories?.[l.category] || l.category || "")}</span>
      <p class="s">${esc(l.summary)}</p></span>
    </a></li>`).join("");
  $("#lesson-empty").hidden = state.lessons.length > 0;
  const w = state.config.window || {};
  $("#lesson-empty-window").textContent = `(${w.start}–${w.end} น.)`;
}

function renderBacklog() {
  const sel = $("#b-track");
  const tracks = Object.keys(state.backlogs);
  if (!sel.options.length) sel.innerHTML = tracks.map((t) => `<option value="${esc(t)}">${esc(TRACK_NAMES[t] || t)}</option>`).join("");
  const bl = state.backlogs[sel.value];
  if (!bl) { $("#backlog-body").innerHTML = `<p class="muted">ยังไม่มีหลักสูตรของสาขานี้</p>`; return; }
  const done = bl.topics.filter((t) => t.status === "done").length;
  $("#b-progress").textContent = `เรียนแล้ว ${done} / ${bl.topics.length} หัวข้อ`;
  const byCat = {};
  bl.topics.forEach((t, i) => (byCat[t.category] ||= []).push({ ...t, i }));
  const canEdit = !!token();
  $("#backlog-body").innerHTML = Object.entries(byCat).map(([cat, topics]) => `
    <h3>${esc(bl.categories[cat] || cat)}</h3>
    <table class="data"><tbody>
    ${topics.map((t) => `
      <tr>
        <td>${t.lessons?.length ? `<a href="${esc(t.lessons[t.lessons.length - 1])}">${esc(t.title)}</a>` : esc(t.title)}
          ${t.hint ? `<div class="small muted">${esc(t.hint)}</div>` : ""}</td>
        <td style="width:130px"><span class="chip ${esc(t.status)}">${esc(STATUS_TH[t.status] || t.status)}</span></td>
        <td style="width:120px">
          <select id="p-${t.i}" data-prio="${t.i}" aria-label="ความสำคัญของ ${esc(t.title)}" ${canEdit ? "" : "disabled"} style="min-width:96px">
            ${[1, 2, 3].map((p) => `<option value="${p}" ${t.priority == p ? "selected" : ""}>ลำดับ ${p}</option>`).join("")}
          </select>
        </td>
      </tr>`).join("")}
    </tbody></table>`).join("");
  $("#t-cat").innerHTML = Object.entries(bl.categories).map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join("");
}

function renderUsage() {
  const { ppu, n } = percentPerUnit();
  $("#u-ppu").textContent = `${ppu}% (${curModel()})`;
  $("#u-samples").textContent = n ? `${n} คืน` : "ยังไม่มี";
  $("#u-tonight").textContent = `${unitsFor(Number(state.config.budget_percent))} หัวข้อ`;
  const ubn = unitsByNight();
  const nights = Object.keys(ubn).sort().reverse();
  const max = Math.max(1, ...nights.map((k) => ubn[k].units));
  const calibMap = Object.fromEntries(state.calib.map((c) => [c.night, c.actual_percent]));
  const canEdit = !!token();
  $("#usage-table tbody").innerHTML = nights.map((k) => `
    <tr>
      <td style="font-family:var(--mono)">${esc(k)}</td>
      <td>${ubn[k].items.map((r) => esc(r.slug)).join(", ")} <span class="chip">${esc([...ubn[k].models].join("+"))}</span></td>
      <td class="num">${ubn[k].units}</td>
      <td><div class="bar" style="width:${(ubn[k].units / max) * 100}%"></div></td>
      <td><div class="row" style="gap:8px;flex-wrap:nowrap">
        <input type="number" min="0" max="100" step="1" data-calib="${esc(k)}" value="${calibMap[k] ?? ""}" aria-label="% จริงของคืน ${esc(k)}" placeholder="กรอก %" style="max-width:110px" ${canEdit ? "" : "disabled"}>
        <button class="btn ghost" type="button" data-calib-save="${esc(k)}" ${canEdit ? "" : "disabled"}>บันทึก</button>
      </div></td>
    </tr>`).join("");
  $("#usage-empty").hidden = nights.length > 0;
}

function renderSettings() {
  const c = state.config;
  $("#need-token").hidden = !!token();
  $("#s-budget").value = c.budget_percent;
  $("#s-maxper").value = c.max_units_per_run;
  $("#s-start").value = c.window.start;
  $("#s-end").value = c.window.end;
  $("#s-paused").checked = !!c.paused;
  $("#s-model").value = curModel();
  $("#s-tracks").innerHTML = Object.entries(c.tracks).map(([t, v]) => {
    const has = !!state.backlogs[t];
    return `<label class="check"><input type="checkbox" data-track="${esc(t)}" ${v.enabled ? "checked" : ""} ${has ? "" : "disabled"}>
      ${esc(TRACK_NAMES[t] || t)} ${has ? "" : `<span class="muted small">(ยังไม่มีหลักสูตร)</span>`}</label>`;
  }).join("");
  updateBudgetText();
  $$("#settings-form input, #settings-form button, #run-now").forEach((el) => {
    if (!el.matches("[data-track]") || state.backlogs[el.dataset.track]) el.disabled = !token();
  });
  $("#tok").value = token() ? "••••••••" : "";
  if (c.force_until && new Date(c.force_until) > new Date()) {
    $("#run-now-status").textContent = `มีคำสั่งรันพิเศษค้างอยู่ถึง ${new Date(c.force_until).toLocaleTimeString("th-TH")}`;
  }
}
function updateBudgetText() {
  const b = Number($("#s-budget").value);
  const model = $("#s-model").value || curModel();
  const { ppu, n } = percentPerUnit(model);
  $("#s-budget-out").textContent = `${b}%`;
  $("#s-budget-help").textContent = `≈ ${unitsFor(b, model)} หัวข้อต่อคืนด้วย ${model} (${n ? "จากข้อมูลจริง" : "ค่าเดา"} หัวข้อละ ${ppu}%)`;
}

// ---------- routing ----------
const VIEWS = { overview: renderOverview, lessons: renderLessons, backlog: renderBacklog, usage: renderUsage, settings: renderSettings };
function route() {
  const v = (location.hash || "#overview").slice(1);
  const view = VIEWS[v] ? v : "overview";
  $$("[data-view]").forEach((s) => (s.hidden = s.dataset.view !== view));
  $$("[data-tab]").forEach((a) => (a.dataset.tab === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  if (state.config) VIEWS[view]();
}

// ---------- actions ----------
async function saveConfig(mutator, message) {
  // re-read to get fresh sha (owner may have edited elsewhere / agent may have pushed)
  const fresh = await readFile("config.json");
  const cfg = JSON.parse(fresh.text);
  mutator(cfg);
  state.configSha = await writeFile("config.json", JSON.stringify(cfg, null, 2) + "\n", fresh.sha, message);
  state.config = cfg;
}

$("#settings-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const start = $("#s-start").value, end = $("#s-end").value;
  if (!start || !end) return flash("กรุณาเลือกเวลาเริ่มและเวลาหยุด", "bad");
  try {
    await saveConfig((c) => {
      c.budget_percent = Number($("#s-budget").value);
      c.max_units_per_run = Math.min(6, Math.max(1, Number($("#s-maxper").value) || 1));
      c.window = { start, end };
      c.paused = $("#s-paused").checked;
      c.model = $("#s-model").value;
      $$("[data-track]").forEach((cb) => (c.tracks[cb.dataset.track].enabled = cb.checked));
    }, "settings: update from dashboard");
    $("#s-saved").textContent = `บันทึกแล้ว ${new Date().toLocaleTimeString("th-TH")}`;
    flash("บันทึกการตั้งค่าแล้ว agent จะใช้ค่าใหม่ตั้งแต่รอบถัดไป", "ok");
  } catch (err) { flash(`บันทึกไม่สำเร็จ: ${err.message}`, "bad"); }
});
$("#s-budget").addEventListener("input", updateBudgetText);
$("#s-model").addEventListener("change", updateBudgetText);

$("#run-now").addEventListener("click", async () => {
  const btn = $("#run-now");
  btn.disabled = true;
  $("#run-now-status").textContent = "กำลังสั่งรัน…";
  try {
    const until = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await saveConfig((c) => (c.force_until = until), "run-now: allow one forced run");
    await gh(`/repos/${OWNER}/${REPO}/actions/workflows/run-now.yml/dispatches`, { method: "POST", body: JSON.stringify({ ref: BRANCH }) });
    $("#run-now-status").textContent = "สั่งรันแล้ว agent จะเริ่มภายในไม่กี่นาที ผลจะขึ้นในหน้าบทเรียนเมื่อเสร็จ (ประมาณ 10–30 นาที)";
  } catch (err) {
    $("#run-now-status").textContent = `สั่งรันไม่สำเร็จ: ${err.message}`;
  } finally { btn.disabled = false; }
});

$("#tok-save").addEventListener("click", async () => {
  const v = $("#tok").value.trim();
  if (!v || v.startsWith("•")) return ($("#tok-status").textContent = "กรุณาวาง token ก่อน");
  localStorage.setItem("skilllab_token", v);
  $("#tok-status").textContent = "กำลังทดสอบ…";
  try {
    const r = await gh(`/repos/${OWNER}/${REPO}`);
    if (!r.permissions?.push) throw new Error("token นี้ไม่มีสิทธิ์เขียน repo");
    $("#tok-status").textContent = "เชื่อมต่อได้ สิทธิ์ครบ";
    await loadAll(); route();
  } catch (err) {
    localStorage.removeItem("skilllab_token");
    $("#tok-status").textContent = `ใช้ไม่ได้: ${err.message}`;
  }
});
$("#tok-clear").addEventListener("click", () => { localStorage.removeItem("skilllab_token"); $("#tok-status").textContent = "ลบแล้ว"; route(); });

document.addEventListener("click", async (e) => {
  const night = e.target.dataset?.calibSave;
  if (!night) return;
  const input = $(`[data-calib="${CSS.escape(night)}"]`);
  const val = input.value === "" ? null : Number(input.value);
  if (val != null && (val < 0 || val > 100)) return flash("กรอกตัวเลข 0–100", "bad");
  try {
    const fresh = await readFile("runs/calibration.jsonl");
    const rows = parseJsonl(fresh.text).filter((r) => r.night !== night);
    if (val != null) rows.push({ night, actual_percent: val, ts: new Date().toISOString() });
    rows.sort((a, b) => a.night.localeCompare(b.night));
    state.calibSha = await writeFile("runs/calibration.jsonl", rows.map((r) => JSON.stringify(r)).join("\n") + "\n", fresh.sha, `calibration: ${night} = ${val}%`);
    state.calib = rows;
    renderUsage();
    flash(`บันทึก % ของคืน ${night} แล้ว`, "ok");
  } catch (err) { flash(`บันทึกไม่สำเร็จ: ${err.message}`, "bad"); }
});

async function saveBacklog(track, mutator, message) {
  const path = `tracks/${track}/backlog.json`;
  const fresh = await readFile(path);
  const bl = JSON.parse(fresh.text);
  mutator(bl);
  state.backlogShas[track] = await writeFile(path, JSON.stringify(bl, null, 2) + "\n", fresh.sha, message);
  state.backlogs[track] = bl;
}
document.addEventListener("change", async (e) => {
  if (e.target.id === "f-track" || e.target.id === "f-cat") return renderLessons();
  if (e.target.id === "b-track") return renderBacklog();
  const idx = e.target.dataset?.prio;
  if (idx == null) return;
  const track = $("#b-track").value;
  const slug = state.backlogs[track].topics[idx].slug;
  try {
    await saveBacklog(track, (bl) => { const t = bl.topics.find((x) => x.slug === slug); if (t) t.priority = Number(e.target.value); }, `backlog: ${slug} priority ${e.target.value}`);
    flash("เปลี่ยนลำดับความสำคัญแล้ว", "ok");
  } catch (err) { flash(`บันทึกไม่สำเร็จ: ${err.message}`, "bad"); }
});

function slugify(title) {
  const ascii = title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return ascii.length >= 3 ? ascii.slice(0, 60) : `topic-${Date.now().toString(36)}`;
}
$("#add-topic").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!token()) return flash("ต้องใส่ GitHub token ในหน้าตั้งค่าก่อน", "bad");
  const title = $("#t-title").value.trim();
  if (!title) return;
  const track = $("#b-track").value;
  let slug = slugify(title);
  if (state.backlogs[track].topics.some((t) => t.slug === slug)) slug += "-" + Date.now().toString(36);
  try {
    await saveBacklog(track, (bl) => bl.topics.push({
      slug, title, category: $("#t-cat").value, priority: Number($("#t-prio").value), status: "todo", hint: $("#t-hint").value.trim(), added_by: "owner",
    }), `backlog: add ${slug}`);
    e.target.reset();
    renderBacklog();
    flash(`เพิ่ม "${title}" เข้าหลักสูตรแล้ว`, "ok");
  } catch (err) { flash(`เพิ่มไม่สำเร็จ: ${err.message}`, "bad"); }
});

window.addEventListener("hashchange", route);
loadAll().then(route).catch((err) => flash(`โหลดข้อมูลไม่สำเร็จ: ${err.message}`, "bad"));
