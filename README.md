# SkillLab

agent ที่ใช้โควตา Claude ช่วงกลางคืนไปค้นคว้าความรู้ แล้วสรุปเป็น 2 อย่าง: **skill** ให้ Claude ใช้ตอนทำงาน และ**บทเรียน HTML** ให้เจ้าของอ่าน
ตอนนี้มีสาขาเดียวคือ UX/UI ไว้ค่อยเพิ่ม backend

- เว็บแผงควบคุม: https://phawatcharakorn.github.io/skilllab/
- คำสั่งของ agent: [`ROUTINE.md`](ROUTINE.md)
- แผนโปรเจกต์: [`PLAN.md`](PLAN.md) · สถานะล่าสุด: [`HANDOFF.md`](HANDOFF.md)

## การทำงาน
1. cloud scheduled task ปลุก agent ทุกชั่วโมง
2. `scripts/plan_run.py` อ่าน `config.json` แล้วตัดสินว่ารอบนี้ควรทำงานไหม: อยู่ในช่วงเวลาที่ตั้งหรือเปล่า และงบคืนนี้เหลือไหม
3. ถ้าควรทำ agent ค้นคว้าหัวข้อจาก `tracks/<track>/backlog.json` แล้วเขียนผลเป็น 3 ส่วน:
   - `references/<slug>.md`
   - อัปเดต `SKILL.md`
   - `lessons/<night>-<slug>.html`
4. `scripts/finish_topic.py` บันทึก log จากนั้น agent ก็ push ขึ้น repo แล้วเว็บจะ deploy ใหม่เอง

## เพิ่มสาขาใหม่ (เช่น backend)
1. สร้าง `tracks/backend/backlog.json` (โครงเดียวกับ uxui) และ `tracks/backend/skill/SKILL.md`
2. ใน `config.json` ตั้งค่า `tracks.backend.enabled` เป็น `true` หรือติ๊กเปิดในหน้าตั้งค่าของเว็บก็ได้
3. แก้ `TRACK_NAMES` ใน `assets/app.js` ถ้าอยากเปลี่ยนชื่อที่แสดงบนเว็บ

## ติดตั้ง skill ลงเครื่อง
```
powershell -ExecutionPolicy Bypass -File E:\Claude\Active\SkillLab\sync-skill.ps1
```
