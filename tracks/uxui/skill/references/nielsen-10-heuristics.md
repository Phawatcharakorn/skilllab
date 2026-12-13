# Nielsen's 10 Usability Heuristics
> 10 กฎทั่วไป (rules of thumb) สำหรับตรวจ UI ที่ Nielsen ปรับจากการวิเคราะห์ปัญหา 249 รายการ (1994) ใช้ทำ heuristic evaluation โดยให้ผู้ตรวจ 3–5 คนประเมินแยกกันแล้วรวมผล ไม่ใช่ checklist ตายตัวและไม่แทน usability test

## หลักการ
- Jakob Nielsen และ Rolf Molich พัฒนา heuristic evaluation ในปี 1989–1990 (ชุดแรก) แล้ว Nielsen ปรับชุดใหม่ในปี 1994 จาก factor analysis ของปัญหา 249 รายการ NN/g ระบุว่าชุดนี้ "คงเดิมตั้งแต่ 1994" และมีการปรับถ้อยคำพร้อมเพิ่มตัวอย่างในปี 2020 (NN/g)
- เรียกว่า "heuristic" เพราะเป็นกฎกว้างๆ ไม่ใช่ guideline เฉพาะ เช่น "ปุ่มต้องกว้าง 44px"
- **แหล่งขัดกัน (ปี):** Wikipedia ระบุว่าชุดสุดท้ายออกในปี 2005 ส่วนหน้าหลักของ NN/g ระบุว่าไม่เปลี่ยนตั้งแต่ 1994 (ปรับถ้อยคำ 2020) ในโน้ตนี้ถือตาม NN/g ซึ่งเป็นเจ้าของ
- ใช้ได้กับแอปซับซ้อนเฉพาะทางด้วย NN/g ยืนยันว่า 10 ข้อยังเป็นแนวทางที่ดี (ต้องเสริม guideline เฉพาะโดเมน)

### 10 ข้อ (ชื่อตาม NN/g)
| # | ชื่อ | ใจความ | ดู/ทดสอบอย่างไร |
|---|---|---|---|
| 1 | Visibility of system status | บอกผู้ใช้ว่าเกิดอะไรขึ้น ทันเวลา | กดแล้วมี feedback ไหม โหลดนานมี progress ไหม |
| 2 | Match between system and the real world | ใช้ภาษา/แนวคิดที่ผู้ใช้คุ้น ลำดับเป็นธรรมชาติ | มีศัพท์ภายในระบบ/รหัสหลุดมาไหม |
| 3 | User control and freedom | มี "ทางออกฉุกเฉิน" รองรับ undo/redo | ยกเลิก/ย้อนกลับได้ทุกขั้นไหม |
| 4 | Consistency and standards | คำ/สถานการณ์/การกระทำเดียวกันต้องหมายถึงเรื่องเดียวกัน ตาม convention ของแพลตฟอร์ม | คำเดียวกันใช้ต่างความหมาย หรือสิ่งเดียวกันใช้หลายคำไหม |
| 5 | Error prevention | กำจัดเงื่อนไขที่ทำให้พลาด หรือขอยืนยันก่อนการกระทำที่ส่งผลหนัก | ออกแบบให้พลาดยากไหม (disable, constraint, confirm/undo) |
| 6 | Recognition rather than recall | ทำให้ตัวเลือกเห็นอยู่ ไม่ต้องจำข้ามหน้า | ต้องจำข้อมูลจากหน้าก่อนหน้าไหม |
| 7 | Flexibility and efficiency of use | มี shortcut ที่ซ่อนจากมือใหม่ แต่เร่งความเร็วมือเก๋า ปรับแต่งการกระทำที่ใช้บ่อยได้ | มี shortcut/ค่าที่จำไว้ไหม |
| 8 | Aesthetic and minimalist design | ตัดข้อมูลที่ไม่เกี่ยวหรือใช้น้อย เพราะทุกองค์ประกอบแย่งความสนใจ | มีอะไรที่ลบแล้วงานไม่เสียไหม |
| 9 | Help users recognize, diagnose, and recover from errors | ข้อความ error เป็นภาษาธรรมดา ไม่มีรหัส บอกปัญหาตรงจุด เสนอทางแก้ | error บอกว่าผิดอะไรและแก้อย่างไรไหม |
| 10 | Help and documentation | ระบบที่ดีไม่ต้องมีคู่มือ แต่ถ้าต้อง ให้ค้นหาง่าย เน้นงาน สั้น มีขั้นตอนชัด | หา help เจอและตอบงานตรงหน้าไหม |

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| จำนวนผู้ตรวจ | 3–5 คน ประเมินแยกกัน | NN/g (How to Conduct), Wikipedia |
| เวลาต่อผู้ตรวจ | ประมาณ 1–2 ชั่วโมง ต่อหนึ่งรอบ | NN/g (How to Conduct) |
| ผู้ตรวจคนเดียวหาได้ | เฉลี่ย ~42% ของปัญหาใหญ่ และ ~32% ของปัญหาเล็ก (6 case studies, Nielsen 1992) | NN/g (Usability Problems Found by HE) |
| ผู้ตรวจคนเดียว (1990) | งานทดลอง 4 ชุดของ Nielsen & Molich ได้ราว 20–51% (ค่ารายชุดที่เห็นคือ 51/38/26/20%) | ข้อมูลจากสรุปทุติยภูมิของ paper ปี 1990 (ยังไม่ได้เปิดอ่านต้นฉบับ ให้ถือเป็นค่าประมาณ) |
| โมเดลการค้นพบปัญหา | D = 1 − (1 − L)^n ค่า L เฉลี่ย 31% (นี่คือ **test user** ในการทดสอบ ไม่ใช่ evaluator) 5 คนได้ ~85% | NN/g (Why 5 users), Nielsen & Landauer 1993 |
| severity scale | 0 ไม่ใช่ปัญหา, 1 cosmetic, 2 minor, 3 major, 4 catastrophe (ต้องแก้ก่อนปล่อย) | NN/g (Severity) |
| ปัจจัยของ severity | frequency, impact, persistence (+ market impact) | NN/g (Severity) |
| ผู้ให้คะแนน severity | ใช้ค่าเฉลี่ยจาก 3 คน เพราะคะแนนคนเดียวไม่น่าเชื่อถือพอ | NN/g (Severity) |

หมายเหตุ: ค่า 85% มาจาก test user ไม่ใช่ evaluator โดยตรง และตัวเลขเรื่อง evaluator แต่ละตัวมาจากแหล่งเดียว ถ้าไม่มีแหล่งไขว้ให้ถือเป็นแนวทาง ไม่ใช่ spec

## วิธีนำไปใช้ใน UI
**ขั้นตอน heuristic evaluation (NN/g):**
1. **เตรียม:** ให้ผู้ตรวจอ่าน heuristics, ซ้อมกับดีไซน์ง่ายๆ 1 รอบ, เลือกที่เก็บผล (สเปรดชีต/whiteboard), จำกัดขอบเขตด้วย task/ส่วน/กลุ่มผู้ใช้/อุปกรณ์ และ**ซ่อนผลของแต่ละคนจากกัน**จนกว่าจะตรวจเสร็จ
2. **ตรวจแยกกัน:** รอบแรกเดิน flow เพื่อเรียนรู้ผลิตภัณฑ์ รอบสองจดจุดที่ฝ่าฝืนข้อไหน พร้อมข้อเสนอแก้ ข้อที่ฝ่าฝืนไม่จำเป็นต้องแก้เสมอ ขึ้นกับบริบท (เช่น hamburger menu ฝ่าฝืนข้อ 6 แต่จำเป็นบนมือถือ)
3. **รวมผล:** จัดกลุ่มปัญหาที่ซ้ำ (affinity diagram) คุยว่าเห็นตรงกันหรือต่างกันตรงไหน ปัญหาไหนสำคัญ ต้องหาข้อมูลเพิ่มไหม แก้ระยะสั้น/ยาวอย่างไร
4. **ให้คะแนน severity** แยกกัน แล้วเฉลี่ย เรียงงานแก้ตามคะแนน

**ใช้ตอนทำงาน (ตรวจเร็วด้วยตัวเอง):** ไล่ 10 ข้อกับ flow หลัก 1 flow ที่ 375px และ desktop แล้วจดเป็น `ข้อที่ฝ่าฝืน / ที่ไหน / severity / ข้อเสนอแก้`
**web vs mobile:** ข้อ 1 บนมือถือต้องรวม offline/สัญญาณช้า, ข้อ 4 ตาม HIG/Material ของแต่ละแพลตฟอร์ม, ข้อ 7 ใช้ gesture/shortcut ที่ไม่ซ่อนจนหาไม่เจอ

## ตัวอย่างโค้ด
```html
<!-- ข้อ 9: error บอกปัญหา + วิธีแก้ และผูกกับช่องด้วย aria-describedby -->
<label for="tel">เบอร์โทรศัพท์</label>
<input id="tel" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="tel-err" aria-invalid="true">
<p id="tel-err" role="alert">เบอร์ต้องมี 10 หลัก เช่น ขึ้นต้นด้วย 08 หรือ 09 ลองตรวจตัวเลขอีกครั้ง</p>
```
```html
<!-- ข้อ 5 + 3: การกระทำที่ย้อนได้ ใช้ undo แทน confirm dialog -->
<div role="status">ลบโน้ตแล้ว <button type="button">เลิกทำ</button></div>
```

## ข้อควรระวังและ myth
- **ไม่ใช่ checklist ที่ผ่าน/ตก** เป็นกฎกว้าง ต้องตีความตามบริบท ผู้ตรวจต่างกันเห็นปัญหาต่างกัน จึงต้องมีหลายคน
- **ไม่แทน user research:** NN/g ย้ำว่า heuristic evaluation แทนการวิจัยผู้ใช้ไม่ได้ และถ้าจะจงใจฝ่าฝืนข้อใดควรมีข้อมูลผู้ใช้หนุน ผลของ HE กับ usability test มักพบปัญหาคนละชุด (Wikipedia)
- **ผลขึ้นกับความรู้ของผู้ตรวจ** และเป็นการสังเกตส่วนบุคคลมากกว่าข้อมูลแข็ง (Wikipedia) การให้ผู้ตรวจที่ไม่ใช่ผู้เชี่ยวชาญตรวจคนเดียวหาปัญหาได้น้อย
- **myth: "5 คนหาได้ 85%" ใช้กับ HE ตรงๆ** ตัวเลข 85% และ L = 31% มาจากการทดสอบกับผู้ใช้จริง ไม่ใช่ผู้ตรวจ อย่าสลับสองเรื่อง
- **myth: "ฝ่าฝืนแล้วต้องแก้"** ดู hamburger menu ด้านบน
- **myth: "มีแค่ 10 ข้อและสมบูรณ์"** เป็นชุดทั่วไป มีชุดอื่นเช่น Shneiderman's Eight Golden Rules (1986), Gerhardt-Powals (1996) และควรเสริมเกณฑ์เฉพาะโดเมนเมื่อจำเป็น
- ไม่พบแหล่งภาษาไทยที่น่าเชื่อถือพอจะอ้างในรอบนี้ ชื่อข้อภาษาไทยในบทเรียนเป็นการแปลเองเพื่ออธิบาย ศัพท์ทางการใช้ภาษาอังกฤษ
- 2 paper ต้นฉบับ (Nielsen & Molich 1990, Nielsen & Landauer 1993) เปิดอ่านต้นฉบับไม่ได้ในรอบนี้ (PDF เป็นภาพสแกน/ลิงก์ 404) ตัวเลขจากสองฉบับนี้มาจากสรุปทุติยภูมิ

## เกี่ยวข้องกับ
`doherty-threshold-feedback` (ข้อ 1), `jakobs-law` (ข้อ 4), `millers-law-cognitive-load` (ข้อ 6), `hicks-law` (ข้อ 8), `states-feedback`, `validation-errors` (ข้อ 9), `ux-writing` (ข้อ 2, 9)

## แหล่งอ้างอิง
1. https://www.nngroup.com/articles/ten-usability-heuristics/ — Jakob Nielsen, Nielsen Norman Group, 1994 (ปรับปรุง 2020, ตรวจล่าสุด 2024-01-30) เข้าถึง 2026-12-13
2. https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ — Nielsen Norman Group เข้าถึง 2026-12-13
3. https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ — Jakob Nielsen, NN/g เข้าถึง 2026-12-13
4. https://www.nngroup.com/articles/usability-problems-found-by-heuristic-evaluation/ — Nielsen Norman Group (อ้าง Nielsen 1992) เข้าถึง 2026-12-13
5. https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ — Jakob Nielsen, NN/g, 2000 เข้าถึง 2026-12-13
6. https://www.nngroup.com/articles/usability-heuristics-complex-applications/ — Nielsen Norman Group เข้าถึง 2026-12-13
7. https://www.nngroup.com/articles/usability-heuristics-applied-video-games/ — Nielsen Norman Group เข้าถึง 2026-12-13
8. https://en.wikipedia.org/wiki/Heuristic_evaluation — Wikipedia เข้าถึง 2026-12-13
9. https://dx.doi.org/10.1145/97243.97281 — Nielsen & Molich, "Heuristic evaluation of user interfaces", CHI '90, 1990 (ต้นฉบับ อ่านผ่านสรุปทุติยภูมิ) เข้าถึง 2026-12-13
10. https://course.ccs.neu.edu/is4800/ssl/nielsen93.pdf — Nielsen & Landauer, "A mathematical model of the finding of usability problems", CHI '93, 1993 (ต้นฉบับ อ่านผ่านสรุปทุติยภูมิ ลิงก์ 404 ตอนเข้าถึง) เข้าถึง 2026-12-13
