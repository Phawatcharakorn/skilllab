# ดัชนีโน้ต UX/UI

agent กลางคืนเพิ่มบรรทัดในไฟล์นี้ทุกครั้งที่เขียนโน้ตใหม่ รูปแบบ: `- [ชื่อหัวข้อ](slug.md) (หมวด) — สรุปหนึ่งบรรทัด`

- [Fitts's Law](fitts-law.md) (เป้ากดและแรงที่ใช้) — เวลาถึงเป้าขึ้นกับ D/W: ขนาดเป้า 24/44/48 px, ขอบจอ, ระยะปุ่มอันตราย, touch vs mouse
- [Hick's Law](hicks-law.md) (จำนวนตัวเลือก) — RT = a + b·log2(n+1) ใช้กับการตัดสินใจ ไม่ใช่การหาของที่รู้แล้ว/รายการสุ่ม; progressive disclosure ไม่เกิน 2 ระดับ, default ที่ดี, ไม่มีเลขวิเศษ 7
- [Jakob's Law](jakobs-law.md) (ความคุ้นเคย) — ผู้ใช้คาดหวังให้ทำงานเหมือนเว็บอื่น: logo ซ้ายบน (ล้มเหลวมากกว่า ~6 เท่าเมื่ออยู่กลาง), search/cart/scroll ตามมาตรฐาน, innovate ที่คุณค่าหลัก, ปล่อยทีละน้อย
- [Miller's Law และ Cognitive Load](millers-law-cognitive-load.md) (ภาระทางความคิดและการจัดกลุ่ม) — Miller 7±2 คือ span ของรายการที่ต้องจำ ไม่ใช่กฎจำกัดเมนู; Cowan ~4 chunk; chunking; intrinsic/extraneous/germane (Sweller) ลด extraneous ไม่ตัด intrinsic
- [Gestalt Principles](gestalt-principles.md) (ภาระทางความคิดและการจัดกลุ่ม) — proximity, similarity, common region, continuity, closure, figure-ground, uniform connectedness: สัญญาณบอกกลุ่มและหน้าที่ก่อนอ่านข้อความ; common region/proximity override similarity; ไม่มีตัวเลขตายตัว, ทุกสัญญาณต้องชี้ทางเดียวกัน, ลิงก์สีอย่างเดียวต้อง ≥3:1 (WCAG 1.4.1)
- [Doherty Threshold และ Response Time](doherty-threshold-feedback.md) (states และ feedback) — Doherty ~400 ms (IBM 1982, ไม่ใช่ค่าวิทยาศาสตร์ตายตัว) + Nielsen 0.1/1/10 s: เลือก feedback ตามเวลารอ (ตอบรับ ≤100 ms, skeleton/spinner 2–10 s, progress bar ≥10 s + ยกเลิกได้), optimistic UI ต้อง rollback, INP ≤200 ms, aria-busy/role=status
- [Nielsen's 10 Usability Heuristics](nielsen-10-heuristics.md) (UX research และกระบวนการ) — 10 ข้อ (1994, 249 ปัญหา) เป็น rules of thumb ไม่ใช่ checklist; heuristic evaluation: ผู้ตรวจ 3–5 คนตรวจแยกกัน ~1–2 ชม. รวมผลด้วย affinity, severity 0–4 เฉลี่ย 3 คน; 85%/L=31% เป็นของ test user ไม่ใช่ evaluator; ไม่แทน user research
- [Visual Hierarchy](visual-hierarchy.md) (ลำดับความสำคัญทางสายตา) — scale/color+contrast/grouping (NN/g) + position/alignment, ~3 ระดับขนาด, squint test (blur ~20px ในตัวอย่าง NN/g), F-pattern คือ default เมื่อไม่มีสัญญาณนำสายตา (layer-cake ดีกว่า), Z-pattern เป็น heuristic ไม่มี eye-tracking ยืนยัน, ตัวเลข "whitespace +20%" ยืนยันไม่ได้
- [ทฤษฎีสีสำหรับ UI](color-theory-ui.md) (สีและ contrast) — neutral มี tint + accent สีเดียว + semantic คงที่; 60-30-10 เป็น heuristic ไม่ใช่กฎวิจัย; OKLCH (L/C/h) คาดเดา lightness ได้กว่า HSL แต่ไม่แทนการคำนวณ WCAG ratio; สูตรสเกล 50–900 (ตรึง L ต่อขั้น ลด chroma ปลายสเกล); เกณฑ์ 4.5/3/3:1 (WCAG 1.4.3/1.4.11/1.4.1)
