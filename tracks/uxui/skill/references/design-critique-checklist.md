# วิธีรีวิวงานดีไซน์ (Design critique)
> รีวิวคือการวัดว่างานตอบ "เป้าหมาย" ได้ไหม ไม่ใช่การบอกว่าชอบหรือไม่ชอบ แล้วแก้ตามลำดับที่ผลกระทบสูงและแก้ครั้งเดียวได้ผลหลายจุดก่อน

## หลักการ
- **Critique ≠ ตัดสิน**: NN/g (Gibbons 2016) นิยาม critique เป็นบทสนทนากลุ่มที่ประเมินว่างานบรรลุ objective หรือไม่ เพื่อ "ปรับปรุง" ไม่ใช่ให้คะแนน แยกจาก design review ที่เทียบ heuristic หรือขออนุมัติ
- **เป้าหมายมาก่อน**: ก่อนรีวิวต้องตกลง objective, persona/ผู้ใช้, ขอบเขต (หน้าไหน flow ไหน) ถ้าเป้าไม่ตรงกัน ทุกความเห็นจะกลายเป็นรสนิยม (NN/g: pitfall อันดับแรกคือ objective ไม่ได้ตกลงกัน)
- **รสนิยม vs ปัญหา**: "ฉันไม่ชอบสีนี้" เป็นรสนิยม; "สีนี้ขัดกับโทนแบรนด์ที่ตั้งไว้" หรือ "ข้อความนี้ contrast 2.8:1 ต่ำกว่า 4.5:1" ผูกกับเป้าหมาย/เกณฑ์ที่ตรวจได้ (Georgia.gov 2019, Lyssna 2023)
- **กฎ 4 ข้อของ Connor & Irizarry (2015)**: ทุกคนเท่ากัน, ทุกคนเป็นผู้วิจารณ์, หลีกเลี่ยงการแก้ปัญหาทันทีระหว่างวิจารณ์, ไม่รีบตัดสินใจเรื่องการแก้ เพราะ critique ให้ "ข้อสังเกต" ไม่ใช่รายการสั่งแก้ ผู้ออกแบบเป็นเจ้าของการตัดสินใจ
- **ถามก่อนสรุป**: ถามเหตุผลของผู้ออกแบบก่อนปัดทิ้ง (Georgia.gov; Ko ใช้ Socratic questioning: ชี้แจง, สมมติฐาน, มุมอื่น, ผลที่ตามมา)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| ผู้ตรวจอิสระ (heuristic review) | 3–5 คน ตรวจแยกกันก่อนรวมผล | NN/g Moran & Gordon 2023 |
| เวลาตรวจต่อคน | ประมาณ 1–2 ชม. (ผ่านงานรอบแรกเพื่อเรียนรู้ รอบสองจดข้อฝ่าฝืน) | NN/g 2023 |
| Contrast ข้อความปกติ | ≥ 4.5:1 (ห้ามปัดเศษ 4.499 ไม่ผ่าน) | WCAG 2.2 SC 1.4.3 |
| ข้อความใหญ่ | ≥ 3:1 เมื่อ ≥ 18pt (~24px) หรือ ≥ 14pt bold (~18.5px) | WCAG 2.2 Understanding 1.4.3 |
| รูปแบบรอบ critique | round robin หรือ quota (จำนวนข้อดี/ข้อเสียที่กำหนด) | NN/g 2016 |
| ขนาดเริ่มต้นของทีม | เริ่มเล็ก เช่น 30 นาที/สัปดาห์ กับงานของคนเดียว | NN/g 2016 |

ไม่มีงานวิจัยที่ให้ "จำนวนข้อความเห็นที่เหมาะสม" หรือ "สัดส่วนข้อดี:ข้อเสียที่ดีที่สุด" ตัวเลขเหล่านี้คือแนวปฏิบัติ ไม่ใช่ผลทดลอง

## วิธีนำไปใช้ใน UI
### เตรียมก่อนรีวิว
1. เขียนเป้าหมาย 1–3 ข้อ ("ผู้ใช้ใหม่สมัครเสร็จใน 1 flow", "อ่านบนมือถือกลางแดดได้") + ผู้ใช้ + ขอบเขต
2. ระบุ fidelity: wireframe ถามเรื่อง layout/flow/ลำดับเนื้อหา; เรื่อง copy สุดท้าย spacing เป๊ะ สี ไว้รอบ hi-fi (Georgia.gov)
3. ระบุบทบาท: presenter, critiquer, facilitator (หมุนเวียน; reframe ความเห็นแนวสั่ง/ชอบ-ไม่ชอบ ให้ผูกเป้าหมาย), recorder

### รูปแบบความเห็น (ใช้ได้ทั้งเขียนและพูด)
`สิ่งที่เห็น (ที่ไหน) → เป้าหมาย/หลักที่เกี่ยว → ผลต่อผู้ใช้ → (ถ้ามี) ทิศทาง ไม่ใช่ pixel`
- ดี: "ปุ่มหลักกับปุ่มรองหน้าตาเท่ากัน (ฟอร์มสมัคร) → เป้าคือให้สมัครเสร็จ → ผู้ใช้ไม่รู้ว่าปุ่มไหนต่อไป ลองให้ต่างกันหลายสัญญาณ"
- แย่: "ปุ่มดูไม่สวย", "ทำให้ modern หน่อย", "ฉันไม่ชอบสีฟ้า"
- ถามแทนสั่ง: "ผู้ใช้จะหาปุ่มชำระเงินเจอไหมถ้าอยู่ล่างสุด?" ดีกว่า "ย้ายปุ่มขึ้นบน" (Lyssna)
- ระบุสิ่งที่ "ควรเก็บไว้" ด้วย เพื่อไม่แก้ของที่ใช้ได้ (Georgia.gov; Ko เรียก hamburger rule: จับคู่ข้อติกับข้อดีจริง ไม่ใช่คำชมลอย)
- ห้ามคำคลุมเครือเป็นเกณฑ์: "intuitive", "clean", "user-friendly", "pop" (Ko ชี้ว่าไม่รองรับ critique ที่แม่น) ให้แปลงเป็นสิ่งที่วัด/สังเกตได้

### จัดระดับความรุนแรง (สำหรับ review ตัวเอง)
- 4 บล็อกเป้าหมายหลัก/a11y/ข้อมูลหาย → แก้ก่อนส่ง; 3 ปัญหาชัด; 2 รำคาญ; 1 ขัดเกลา; 0 ไม่ใช่ปัญหา (ใช้สเกลเดียวกับหมวด 13)
- รวมปัญหาที่เหมือนกัน (affinity) ก่อนจัดลำดับ (NN/g 2023)

### Checklist ก่อนส่งงาน (ตรวจได้ทีละข้อ)
1. **เป้าหมาย**: งานตอบเป้าหมายที่เขียนไว้ครบ งานหลักของผู้ใช้ทำได้โดยไม่ต้องเดา
2. **โครง/ลำดับเนื้อหา**: หน้าเดียวมี primary action 1 อัน, ลำดับการอ่านตรงความสำคัญ (`visual-hierarchy.md`)
3. **Spacing**: ค่ามาจาก scale เดียว, ระยะในกลุ่ม < ระหว่างกลุ่ม, ขอบ/padding สม่ำเสมอ (`spacing-grid.md`)
4. **สี**: แยกบทบาท (พื้น/ข้อความ/accent/สถานะ), contrast ผ่าน, ไม่สื่อด้วยสีอย่างเดียว (`contrast-wcag.md`, `color-theory-ui.md`)
5. **Type**: ขนาดจากสเกลเดียว, น้ำหนัก 2–3 ระดับ, ความกว้างบรรทัดอ่านได้, ไทย line-height พอ (`typography-basics.md`, `thai-typography.md`)
6. **รายละเอียดคอมโพเนนต์**: ครบ state (hover/focus/disabled/error/empty/loading) (`states-feedback.md`)
7. **ข้อความ**: ป้ายเป็นกริยา error บอกวิธีแก้ (`ux-writing.md`)
8. **ขัดเกลา**: radius, เงา, icon, การจัดชิด (ทำสุดท้าย)

## ลำดับการแก้ (ข้อเสนอเชิงปฏิบัติ)
ลำดับ: **เป้าหมาย/โครง → hierarchy → spacing → สี → type → รายละเอียด**
- เหตุผล: ปัญหาต้นน้ำเปลี่ยนผลของปลายน้ำ (ย้ายโครงแล้ว spacing ที่ปรับไว้ใช้ไม่ได้) และ spacing/hierarchy แก้ครั้งเดียวกระทบทั้งหน้า
- แนวคิด "ออกแบบแบบขาวดำ/เทาก่อน เติมสีทีหลัง" ทำให้ hierarchy มาจาก spacing, contrast, type ไม่พึ่งสี (หลักของ Refactoring UI ของ Wathan & Schoger; ข้อความที่ตรวจได้ในรอบนี้เป็นสรุปรองและหน้า color palette ตัวอย่างของหนังสือ ยังไม่ได้เปิดตัวหนังสือฉบับเต็ม)
- **นี่คือแนวปฏิบัติของผู้เขียน ไม่ใช่ผลวิจัย** ข้อยกเว้น: ปัญหา a11y/ความถูกต้อง (contrast ไม่ผ่าน, ปุ่มเข้าไม่ได้ด้วยคีย์บอร์ด) ข้ามคิวแก้ได้เลยเพราะความรุนแรงสูง

## ตัวอย่างโค้ด
ตัวช่วยจดผลรีวิวเป็นข้อมูล (ใช้เป็นแม่แบบในโน้ต/issue):
```
- where: หน้าสมัคร > ปุ่มส่ง
  goal: สมัครเสร็จใน 1 flow
  observed: primary/secondary หน้าตาเหมือนกัน
  impact: ผู้ใช้ลังเลว่าปุ่มไหนไปต่อ
  severity: 3
  direction: แยกด้วยน้ำหนักภาพหลายสัญญาณ (ไม่ใช่สีอย่างเดียว)
  keep: ป้ายปุ่มเป็นกริยาอยู่แล้ว
```

## ข้อควรระวังและ myth
- **ความเห็นของคนอาวุโส ≠ ข้อเท็จจริง**: critique ไม่ใช่ direction (Connor & Irizarry) แต่ผู้ตัดสินใจสุดท้ายยังเป็นเจ้าของงาน
- **Critique ≠ usability test**: ความเห็นในห้องเป็นความเห็น ถ้าเถียงกันไม่จบ ให้ทดสอบกับผู้ใช้ (Lyssna; `usability-testing.md`)
- **Participant response bias**: คนเกรงใจเลยไม่ติ (Ko อ้าง Dell et al. 2012) ใช้ round robin/quota และ facilitator ที่หมุนเวียน
- ผู้วิจารณ์ที่ไม่เข้าใจโดเมนให้ feedback คุณภาพต่ำกว่า (Ko) ต้องแจก context ก่อน
- รีบเสนอวิธีแก้ทำให้หลุดจากการวิเคราะห์ (Connor & Irizarry) แต่ในการ review ตัวเองให้ใส่ "direction" สั้นๆ ได้
- ใช้ "ฝ่าฝืน heuristic" เป็นข้อสรุปไม่ได้เสมอไป บางครั้งมีเหตุผลที่ยอมแลก (NN/g 2023)
- ข้อจำกัดของรอบนี้: ไม่พบแหล่งภาษาไทยที่เป็นต้นฉบับเรื่อง critique (ผลค้นไทยได้แต่บทความอังกฤษ) ลำดับการแก้เป็นการสังเคราะห์ ไม่มีงานวิจัยเทียบลำดับ

## เกี่ยวข้องกับ
`nielsen-10-heuristics`, `usability-testing`, `visual-hierarchy`, `spacing-grid`, `contrast-wcag`, `color-theory-ui`, `typography-basics`, `states-feedback`

## แหล่งอ้างอิง
1. Sarah Gibbons, NN/g, 2016, "What Is a Critique?" https://www.nngroup.com/articles/design-critiques/ (เข้าถึง 2026-12-14)
2. Adam Connor & Aaron Irizarry, O'Reilly, 2015, "Understanding the rules of critique" https://oreilly.com/ideas/understanding-the-rules-of-critique (2026-12-14)
3. Amy J. Ko, "Critique" (Design Methods), University of Washington, https://faculty.washington.edu/ajko/books/design-methods/critique (2026-12-14; ไม่ระบุปี)
4. Dominic Distretti, Georgia Digital Services, 2019-06-04, https://digital.georgia.gov/blog-post/2019-06-04/how-successfully-critique-design (2026-12-14)
5. Meagan Philpot, Lyssna, 2023-10-04, https://www.lyssna.com/blog/design-feedback (2026-12-14)
6. Kate Moran & Kelley Gordon, NN/g, 2023, "How to Conduct a Heuristic Evaluation" https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ (2026-12-14)
7. W3C, WCAG 2.2 Understanding SC 1.4.3 Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (2026-12-14)
8. Adam Wathan & Steve Schoger, Refactoring UI, "Building your color palette" https://www.refactoringui.com/previews/building-your-color-palette (2026-12-14; หน้าตัวอย่าง ไม่ได้พูดเรื่องลำดับ)
