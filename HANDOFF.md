# HANDOFF: SkillLab

## สถานะ (2026-12-13)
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

## ยังไม่ได้ทดสอบ
- cloud session push เข้า main ได้หรือไม่ (ถ้าไม่ได้จะใช้ branch `claude/*` แล้ว `merge-claude.yml` merge ให้)
- Agent tool ที่ตั้ง model ใน cloud ใช้ได้จริงไหม (ถ้าไม่ได้ ROUTINE ให้ทำเองด้วย Sonnet)
- ตัวเลข % ต่อหัวข้อเป็นค่าเดา (sonnet 5%, haiku ×0.4, opus ×2.5) รอข้อมูลจริง
