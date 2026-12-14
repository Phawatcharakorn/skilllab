# HANDOFF: SkillLab

## สถานะล่าสุด (2026-12-14 08:00)
- เรียนแล้ว **37 จาก 60 หัวข้อ** (backlog เดิม 44 + เพิ่มหัวข้อขั้นสูง priority 3 อีก 16 เมื่อ 2026-12-14) skill sync ลงเครื่องแล้ว (38 reference files) `SKILL.md` ยาว 260 จาก 300 บรรทัด
- คืน 13 ธ.ค. 22:05–23:33 ได้ 10 หัวข้อ จากนั้นเจ้าของสั่ง "ใช้ให้หมดจนติด limit": 04:04–05:08 รันขนาน 2 รอบ (force_until) ได้อีก 27 หัวข้อ แล้วชน **5-hour limit ตอน 05:08**
  → ค่าจริงประมาณ **3.7% ของรอบ 5 ชม. ต่อหัวข้อ (Sonnet)** ตั้งเป็น `default_percent_per_unit` แล้ว งบ 50% = 13 หัวข้อ/คืน
- 15 หัวข้อค้าง `in-progress` จากรอบที่โดนตัด จะปล่อยคืนเองหลัง 3 ชม. (CLAIM_TTL) คืนนี้ 22:05 ทำต่อได้เลย
- เพิ่มเมื่อ 2026-12-14: ระบบจองหัวข้อ (`plan_run.py --claim`, ทำได้ครั้งเดียวต่อ sandbox ผ่าน `.claimed.json`), `--check` ก่อนเริ่มหัวข้อถัดไป (หยุดก่อน blackout 20 นาที), งานนอกช่วงเวลานับเป็นของคืนก่อนหน้า, ตรวจ conflict marker ก่อน push
- ระวัง: ถ้ารันขนานกัน อาจเกิด conflict ใน SKILL.md (เคยเกิด 1 ครั้งแล้วแก้มือแล้ว) และ SKILL.md ใกล้เพดาน 300 บรรทัด ต้องคอยดูว่า agent ย่อแล้วยังรักษาคุณภาพไหม

- 2026-12-14 09:10: เพิ่มหัวข้อ `ui-component-vocabulary` (priority 1 คืนนี้ทำก่อน) ไอเดียจากโพสต์ IG breakfastz.dev "ชื่อ UI 60 ชิ้นไว้สั่ง AI" รูปต้นฉบับ 19 สไลด์เก็บไว้ดูในเครื่องที่ `inbox/breakfastz_ui60/` (gitignore ไม่ขึ้น repo public) agent ต้องเขียนเองจากแหล่งน่าเชื่อถือ ห้ามใช้รูป/ข้อความโพสต์ ตอนนี้รวม 61 หัวข้อ

- **2026-12-14 13:53: backlog UX/UI ครบ 61/61** เจ้าของขอใช้โทเคนที่เหลือกลางวัน 2 ครั้ง (12:00–13:00 ได้ 14 หัวข้อ, 13:34–13:53 ได้ 10 หัวข้อ) เปิดข้อยกเว้น blackout ชั่วคราวแล้วคืน 08:00–22:00 แล้ว (2559359) skill sync ลงเครื่องแล้ว (62 reference files) SKILL.md 300/300 บรรทัด คืนนี้ planner จะตอบ backlog empty (แทบไม่กินโทเคน) ขั้นต่อไปที่เจ้าของต้องเลือก: ตรวจทาน (ลิงก์/สุ่มตัวเลข), เพิ่มหัวข้อ UX/UI รอบใหม่ หรือเปิด track backend

## สถานะเริ่มต้น (2026-12-13)
- repo public: https://github.com/Phawatcharakorn/skilllab · เว็บ: https://phawatcharakorn.github.io/skilllab/ (เปิดได้ ตรวจหน้าตาแล้ว)
- เสร็จแล้ว:
  - planner (`scripts/plan_run.py`) + `finish_topic.py`
  - ROUTINE.md
  - backlog UX/UI 44 หัวข้อ
  - SKILL.md ตั้งต้น
  - template บทเรียน
  - เว็บ: บทเรียน, หลักสูตร, การใช้โทเคน, ตั้งค่า (มีตัวเลือกโมเดล haiku/sonnet/opus)
  - workflows: deploy-pages, merge-claude-branch, run-now
  - `sync-skill.ps1`
- cloud scheduled task สร้างแล้ว 2026-12-13: `trig_01FccXuRhcWxTrMQSvQPbqoQ` · https://claude.ai/code/routines/trig_01FccXuRhcWxTrMQSvQPbqoQ (ดีบักด้วย RemoteTrigger list_runs / get_run_log)

## เจ้าของต้องทำเอง (ตามลำดับ)
1. ~~เชื่อม GitHub กับ claude.ai~~ เสร็จแล้ว
2. ~~สร้าง task~~ เสร็จแล้ว
3. (สำหรับปุ่ม "รันเลย") ในหน้า task บน claude.ai ให้เพิ่ม **API trigger** แล้วคัดลอก Fire URL กับ token ไปใส่ใน repo → Settings → Secrets and variables → Actions:
   - `ROUTINE_FIRE_URL`
   - `ROUTINE_FIRE_TOKEN`
4. สร้าง fine-grained token ของ GitHub (เฉพาะ repo skilllab, Contents RW + Actions RW) แล้ววางในหน้าตั้งค่าของเว็บ
5. ติดตั้ง skill ลงเครื่อง: `powershell -ExecutionPolicy Bypass -File E:\Claude\Active\SkillLab\sync-skill.ps1`
6. ตอนเช้าหลังคืนแรก: เปิด claude.ai/settings/usage แล้วกรอก % ที่ใช้จริงในหน้า "การใช้โทเคน" เพื่อปรับเทียบ

## ค่าของ task ที่จะสร้าง (เจ้าของอนุมัติแล้ว 2026-12-13)
- ชื่อ: SkillLab night research · environment SkillLab research (env_014uuzrPyNCVoVSUvVzBqRZA, network Full)
- cron: `CRON_TZ=Asia/Bangkok 5 0-6,22-23 * * *` (นาทีที่ 5 ของทุกชั่วโมง ช่วง 22:00–06:00; ช่วงจริงตั้งในเว็บ)
- **ห้ามรัน 08:00–22:00** (เจ้าของสั่ง 2026-12-14 ให้ใช้จนกว่าจะสั่งในแชตอีกครั้ง): `config.json` → `blackout` ถูกบังคับใน `scripts/plan_run.py` ก่อนเงื่อนไขอื่น ปุ่ม "รันเลย"/force_until ก็ข้ามไม่ได้ ส่วน cron ไม่มีรอบในช่วงนี้อยู่แล้ว
- model: claude-sonnet-5-5 (เป็นตัวควบคุม งานค้นคว้าส่งให้ subagent ตาม `config.model`)
- ไม่ต่อ connector (`clear_mcp_connections: true`)
- tools: Bash, Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, Agent
- prompt: รัน `python3 scripts/plan_run.py` ก่อน ถ้า go=false ให้ตอบ `skip: <reason>` แล้วหยุด ถ้า go=true ให้อ่าน ROUTINE.md แล้วทำตาม (ดูข้อความเต็มในประวัติแชท วันที่ 2026-12-13)

## ทดสอบแล้ว / ยังไม่ได้ทดสอบ
- ✅ cloud session push เข้า main ได้ และ Agent tool ที่ตั้ง model ใช้ได้
- ✅ % ต่อหัวข้อของ Sonnet วัดได้ประมาณ 3.7% (ดูด้านบน) ส่วน haiku/opus ยังเป็นค่าเดา (×0.4 / ×2.5)
- ยังไม่ได้ทดสอบ: ปุ่ม "รันเลย" บนเว็บ (รอเจ้าของทำข้อ 3–4) และยอดใช้รายสัปดาห์ (ให้เจ้าของดูที่ claude.ai/settings/usage)
