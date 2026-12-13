# Visual Hierarchy
> Visual hierarchy คือการจัดองค์ประกอบให้สายตาไล่ดูตามลำดับความสำคัญที่ตั้งใจไว้ ทำได้ด้วย scale, color/contrast, grouping (proximity + whitespace) และตรวจได้ด้วย squint test; "F/Z pattern" เป็นแค่ค่า default ของการสแกนตอนไม่มีสัญญาณนำสายตา ไม่ใช่กฎให้วางของตามรูปตัวอักษร

## หลักการ
- **นิยาม (NN/g, Gordon 2021):** จัดองค์ประกอบให้สายตารับรู้ทีละชิ้นตาม "ลำดับความสำคัญที่ตั้งใจไว้" คำถามที่ต้องตอบก่อนออกแบบคือ "อะไรสำคัญที่สุดสำหรับผู้ใช้หน้านี้" แล้วทำให้สิ่งนั้นเด่นที่สุด
- **เครื่องมือหลัก 3 กลุ่ม (NN/g):**
  1. **Scale:** ของใหญ่ดึงสายตาก่อน ใช้ขนาดไม่เกิน ~3 ระดับ และให้ของสำคัญที่สุดใหญ่ที่สุด
  2. **Color และ contrast:** ความต่างของ value (สว่าง/มืด) และ saturation กับพื้นหลัง รวมถึง bold/italic ต้องจำกัดจำนวนสี และห้ามพึ่งสีอย่างเดียว
  3. **Grouping:** proximity และ whitespace บอกว่าอะไรเป็นพวกเดียวกัน กรอบหรือพื้นหลัง (container) ทำให้ชัดขึ้น
- **เครื่องมือเสริม (IxDF 2016):** alignment (ของที่หลุดแนวจะเด่นขึ้นเอง), repetition (รูปแบบซ้ำ = เกี่ยวข้องกัน), texture/style, และ **position** (ตำแหน่ง) แต่ IxDF เตือนว่า visual dominance สำคัญกว่าแค่ว่าอยู่บนสุดหรือไม่
- **Proximity แรงมาก (NN/g, Harley 2020):** proximity "overpower" สัญญาณอื่นอย่างความคล้ายของสีหรือรูปร่างได้ ของที่ถูกวางไกลถูกมองว่าไม่เกี่ยวกัน และคนที่โฟกัสงานอาจมองข้ามไปเลย
- **Von Restorff / isolation effect:** เมื่อมีหลายสิ่งคล้ายกัน สิ่งที่ต่างจะถูกจำได้มากกว่า (von Restorff 1933) จึงใช้ทำ primary action ให้เด่น แต่ถ้าเน้นหลายจุด จุดเน้นจะแย่งกันเอง และของที่เด่นเกินไปอาจถูกมองเป็นโฆษณา (Laws of UX)
- **ทฤษฎีรองรับ:** Gestalt (ดู `gestalt-principles`) อธิบายว่าสมองจัดกลุ่มก่อนอ่านตัวหนังสือ

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | ที่มา / ความมั่นใจ |
|---|---|---|
| จำนวนระดับขนาดในหน้า | ~3 ระดับ (ของใหญ่สุดมี 1–2 ชิ้น) | NN/g 2021 (แนวปฏิบัติ ไม่ใช่ผลวิจัย) ส่วน SKILL.md ข้อ 7 อนุญาต type scale ไม่เกิน 5–6 ขนาดต่อหน้า ไม่ขัดกัน เพราะ "ระดับความสำคัญ" ≠ "ขนาดทั้งหมด" |
| contrast ข้อความปกติ | ≥ 4.5:1 | WCAG 2.2 SC 1.4.3 (spec) |
| contrast ข้อความใหญ่ | ≥ 3:1 โดยใหญ่ = ≥ 18pt (~24px) หรือ ≥ 14pt ตัวหนา (~18.5px) | WCAG 2.2 SC 1.4.3 + glossary ค่า px เป็นการแปลงโดยประมาณ; ค่า ratio ไม่ปัดเศษ (4.499 ไม่ผ่าน) |
| UI component / ขอบ | ≥ 3:1 | WCAG 1.4.11 (อ้างใน SKILL.md ข้อ 6) |
| ข้อความรอง "จางลง" | ต้องยังผ่าน 4.5:1 | WCAG 1.4.3 ลดความเด่นด้วย value/น้ำหนัก ไม่ใช่ทำให้อ่านไม่ออก |
| blur ของ squint test | NN/g ใช้ blur ~20px กับตัวอย่าง Spotify | NN/g 2021 เป็นตัวอย่าง ไม่ใช่ค่ามาตรฐาน ปรับตามขนาดภาพ |
| F-pattern | พบจาก eye tracking ปี 2006; หน้าตัวอย่างล่าสุด NN/g อ้างผู้ร่วมทดสอบ 45+ และ 47 คน (คนละ study) | NN/g Pernice 2017; ไม่มีตัวเลข px |
| "whitespace เพิ่ม comprehension 20%" | **ยืนยันไม่ได้** อ้างต่อกันในบล็อก (Caktus, IxDF/UX Planet) หาต้นฉบับไม่เจอ | อย่าอ้างเป็นข้อเท็จจริง |

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. ก่อนลงมือ เขียนลำดับ 1-2-3 ของหน้า (เช่น หัวข้อ → action หลัก → เนื้อหา) แล้วให้ขนาด/น้ำหนัก/contrast ลดหลั่นตามลำดับนี้
2. ใช้ **หลายสัญญาณเสริมกัน** สำหรับจุดเด่นหลัก (ใหญ่ + contrast สูง + whitespace รอบตัว) แต่ใช้ accent สีเดียวกับ action หลัก ตามกฎของ SKILL.md
3. ลดความเด่นของของรองด้วย value ที่อ่อนลงหรือ weight ที่เบาลง ไม่ใช่ลดขนาดจนต่ำกว่า 16px (body) หรือทำให้ contrast ตก
4. จัดกลุ่มด้วย **ระยะก่อนกรอบ** ระยะใน < ระยะระหว่างกลุ่ม ตรวจที่ 320px ด้วยว่ากลุ่มไม่หลุดจากกัน (NN/g)
5. ใช้ **squint test**: blur ภาพหน้าจอหรือหรี่ตา แล้วดูว่าสิ่งที่ยังเห็นเด่นคือสิ่งที่ตั้งใจให้เด่นหรือไม่ ทดสอบด้วยเนื้อหาจริง ไม่ใช่ lorem ipsum
6. ทำให้ข้อความที่ต้องสแกนง่าย (หน้าเนื้อหา): หัวข้อที่เริ่มด้วยคำที่บอกข้อมูล, bullet, bold คำสำคัญ, ย่อหน้าสั้น, ใส่ข้อมูลสำคัญไว้ 2 ย่อหน้าแรก (NN/g)
7. อย่าสื่อความสำคัญด้วยสีอย่างเดียว ให้มี size/weight/ตำแหน่ง/icon ร่วมด้วย
8. **mobile:** หน้าจอแคบ ลำดับในแนวตั้งคือลำดับ hierarchy จริง ใส่ primary action ในโซนนิ้วโป้งเมื่อทำได้ (ดู `fitts-law`) **web:** พื้นที่กว้างทำให้เห็นได้หลายกลุ่ม ระวังให้ hierarchy ไม่แบนเมื่อมีหลายคอลัมน์

## ตัวอย่างโค้ด
```css
/* 3 ระดับ: title > body > meta  ใช้ value+weight ลดความเด่น ไม่ใช่แค่ย่อ */
.title { font: 700 1.5rem/1.35 var(--font); color: var(--ink); }
.body  { font: 400 1rem/1.7  var(--font); color: var(--ink-2); }  /* ≥ 4.5:1 */
.meta  { font: 400 .875rem/1.6 var(--font); color: var(--ink-3); } /* ยัง ≥ 4.5:1 */

/* primary เดียวต่อหน้า */
.btn-primary   { background: var(--accent); color: #fff; font-weight: 600; }
.btn-secondary { background: transparent; border: 1px solid var(--line-strong); color: var(--ink); }

/* ระยะใน < ระยะนอก */
.group { display: grid; gap: 8px; }
.page-sections > * + * { margin-top: 48px; }
```
```css
/* สำหรับข้อความไทย: เน้นด้วย weight/ขนาด ไม่ใช้ uppercase หรือ letter-spacing */
.eyebrow { font-weight: 600; font-size: .875rem; }
```

## ข้อควรระวังและ myth
- **F-pattern ไม่ใช่กฎที่ต้องออกแบบตาม** NN/g ระบุเองว่ามันคือพฤติกรรม default ของหน้าที่ **ไม่มีการจัดรูปข้อความ**, ผู้ใช้ต้องการประหยัดแรง และไม่ได้ตั้งใจอ่านทุกคำ ถ้ามี heading/bullet จะเกิด **layer-cake** (ดูเฉพาะหัวข้อ แล้วอ่านใต้หัวข้อที่ต้องการ) ซึ่ง NN/g (Pernice 2019) ถือว่าเป็นการสแกนที่มีประสิทธิภาพที่สุด และ **spotted** (หยุดที่คำเด่น ลิงก์ ตัวเลข); ผู้ที่มีแรงจูงใจสูงอ่านแบบ **commitment** แทบทุกคำ
- F ไม่สมบูรณ์เสมอ อาจเป็น E, ใช้กับพื้นที่เนื้อหาไม่ใช่ navigation, ภาษา RTL เป็น F กลับด้าน
- **Z-pattern/Gutenberg diagram:** ปรากฏในตำราออกแบบ (เช่น IxDF ว่าเหมาะกับหน้าข้อความน้อย) แต่ที่ค้นเจอ **ไม่มี eye-tracking study ที่ยืนยันโดยตรง** และ NN/g ไม่ได้เสนอ Z แหล่งที่พูดถึงหลักฐานระบุว่าทำนายได้เฉพาะ display ที่กระจายสม่ำเสมอ ปฏิบัติกับมันเป็น heuristic เรื่องตำแหน่ง ไม่ใช่ข้อเท็จจริงจากวิจัย
- **แหล่งขัดกันเล็กน้อย:** IxDF แนะนำ F สำหรับหน้าข้อความ/วิดีโอและ Z สำหรับหน้าโล่ง ส่วน NN/g บอกว่า F คือสิ่งที่เกิดเมื่อ "ไม่มีสัญญาณนำสายตา" ซึ่งแปลว่าวิธีแก้คือใส่สัญญาณ ไม่ใช่วางของตามตัวอักษร
- การเน้นทุกอย่าง = ไม่มีอะไรเด่น (NN/g, IxDF, Laws of UX) ใช้ bold/สี/ขนาดใหญ่กับของที่สำคัญจริง
- ตำแหน่งบนสุดไม่ได้เด่นเสมอไป (IxDF) ขนาดและ contrast ชนะได้
- สีจัดอย่างเดียวไม่พอ ผู้ใช้ตาบอดสีหรือ low vision อาจพลาด และการเคลื่อนไหวเพื่อดึงสายตาต้องคำนึงถึงผู้ไวต่อ motion (Laws of UX)
- squint test ตรวจ "สิ่งที่เด่นทางสายตา" ไม่ได้ตรวจว่าเด่นถูกอัน และไม่แทน usability test
- ข้อจำกัดของหลักฐาน: คำแนะนำส่วนใหญ่ (3 ระดับขนาด ฯลฯ) เป็นแนวปฏิบัติของผู้เชี่ยวชาญ ไม่ใช่ตัวเลขจากการทดลอง
- ไม่พบแหล่งภาษาไทยที่เป็นต้นฉบับเฉพาะหัวข้อนี้ในการค้นรอบนี้ ผลค้นภาษาไทยเป็นแหล่งภาษาอังกฤษ จึงไม่ได้อ้างแหล่งไทย

## เกี่ยวข้องกับ
`gestalt-principles`, `fitts-law`, `hicks-law`, `millers-law-cognitive-load`, `contrast-wcag`, `color-theory-ui`, `typography-basics`, `spacing-grid`, `thai-typography`

## แหล่งอ้างอิง
เข้าถึงทั้งหมดเมื่อ 2026-12-13
1. Kelley Gordon, "Visual Hierarchy in UX: Definition", Nielsen Norman Group, 2021 — https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
2. Kara Pernice, "F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)", NN/g, 2017 — https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
3. Kara Pernice, "Text Scanning Patterns: Eyetracking Evidence", NN/g, 2019 — https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/
4. Aurora Harley, "Proximity Principle in Visual Design", NN/g, 2020 — https://www.nngroup.com/articles/gestalt-proximity/
5. W3C, "Understanding SC 1.4.3 Contrast (Minimum)", WCAG 2.2 (primary spec) — https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
6. Laws of UX, "Von Restorff Effect" (อ้าง von Restorff 1933) — https://lawsofux.com/von-restorff-effect/
7. Interaction Design Foundation, "Visual Hierarchy", 2016 (อัปเดตภายหลัง) — https://ixdf.org/literature/topics/visual-hierarchy
8. NN/g, "Squint Test" (วิดีโอ) — https://www.nngroup.com/videos/squint-test/ (เห็นเฉพาะสรุปจากผลค้นหา ไม่ได้เปิดอ่านตรง)
- ข้อมูล Z-pattern/Gutenberg: ผลค้นหารวม (The Pocket Universal Principles of Design บท Gutenberg Diagram, O'Reilly) ใช้ประกอบการประเมินหลักฐาน ไม่ได้อ่านต้นฉบับ
