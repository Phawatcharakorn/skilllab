# Alignment, rhythm และ whitespace
> ให้ของที่เกี่ยวกันชิดเส้นร่วมเส้นเดียว ใช้ระยะห่างชุดเดียวสร้างจังหวะ ใช้ whitespace บอกว่าอะไรเป็นกลุ่มเดียวกัน และแก้ด้วยตา (optical) เมื่อตัวเลขตรงแต่ดูเบี้ยว

## หลักการ
1. **Whitespace คือเครื่องมือจัดกลุ่ม ไม่ใช่ของเหลือ.** ของที่อยู่ใกล้กันถูกมองเป็นกลุ่มเดียว และ proximity ชนะความคล้ายของสี/รูปร่างได้ (NN/g Gestalt proximity; Laws of UX) การเพิ่มหรือลดระยะจึงเปลี่ยนความหมายได้โดยไม่ต้องเพิ่มเส้น/กล่อง
2. **Alignment สร้างเส้นที่สายตาตามได้.** ของที่ชิดเส้นเดียวกันถูกอ่านว่าเกี่ยวข้อง/อยู่ระบบเดียวกัน ลดจำนวน "เส้นซ้าย" ในหน้าให้น้อยที่สุด (ข้อมูลนี้เป็นหลักปฏิบัติของนักออกแบบ ไม่ใช่ผลทดลองเฉพาะ; NN/g บทความที่ตรวจ ไม่ได้พูดถึง alignment โดยตรง)
3. **Vertical rhythm = ระยะแนวตั้งซ้ำเป็นจังหวะ.** วิธีเว็บที่ใช้ได้จริงคือให้ line-height ของเนื้อความเป็นหน่วย แล้วให้ margin/gap เป็นผลคูณหรือค่าบน scale เดียว ไม่ต้องล็อกทุกพิกเซลกับ baseline (ดู spacing-grid.md)
4. **Optical alignment.** ระยะที่วัดได้เท่ากันอาจดูไม่เท่า เพราะน้ำหนักสายตาต่างกัน: สามเหลี่ยม (play) ถ่วงด้านฐาน จึงดูเยื้องซ้ายถ้าจัดกึ่งกลางตาม bounding box; วงกลม/สามเหลี่ยมดูเล็กกว่าสี่เหลี่ยมขนาดเดียวกัน จึงขยายเล็กน้อย (overshoot) ข้อนี้มาจากแนวปฏิบัติของนักออกแบบ icon/type ไม่ใช่งานวิจัยควบคุม
5. **ความสม่ำเสมอสำคัญกว่าตัวเลขสวย.** A List Apart (More Meaningful Typography) ชี้ว่า modular scale เป็นเครื่องมือ ผู้เขียนปัดค่าและออกนอกสเกลตามสายตาเอง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ความหมาย | แหล่ง / ระดับความเชื่อถือ |
|---|---|---|
| ในกลุ่ม 4-8 < ในหมวด 16-24 < ระหว่าง section 32-64 | 3 ชั้นระยะที่เห็นกลุ่มโดยไม่ต้องมีเส้น | ตัวอย่างปฏิบัติ (spacing-grid.md) ไม่มี spec |
| ระยะนอก ≥ ระยะใน (padding ≤ gap) | กลุ่มไม่พร่า | convention จาก proximity ไม่ใช่ spec |
| 4dp ครึ่งขั้น, 8dp หน่วยหลักของ spacing | Material 3 | หน้า m3 ดึงได้แค่สรุปสั้น ยืนยันเฉพาะ 4/8dp ไม่ยืนยัน gutter/margin ตัวเลข |
| body line-height ~1.5 (ALA ตัวอย่าง 1.54 ที่ 18px), heading ~1 | ตัวอย่างของผู้เขียนหนึ่งคน | ALA More Meaningful Typography ปรับด้วยสายตา |
| line-height ≥ 1.5, ระยะย่อหน้า ≥ 2× font-size | ต้องไม่พังเมื่อผู้ใช้ override | WCAG 2.2 SC 1.4.12 (spec) ผู้เขียนไม่ต้องใช้ค่านี้เอง |
| `lh` = computed line-height ของ element, `rlh` = ของ root | หน่วยสร้างจังหวะแนวตั้งตาม line-height | CSS Values 4 (W3C) |
| `text-box-trim` + `text-box-edge: cap alphabetic` | ตัดที่ว่างเหนือ cap height/ใต้ baseline ให้ padding รอบข้อความเท่ากันจริง | MDN: Baseline 2026 "Newly available" (พร้อมใช้ตั้งแต่ส.ค. 2026 ในเบราว์เซอร์ล่าสุด); spec CSS Inline 3 ยังเป็น Working Draft |
| `line-height-step` / `block-step-*` | ปัดความสูงบรรทัด/กล่องเป็นผลคูณของหน่วย (baseline grid ใน CSS) | CSS Rhythmic Sizing 1 เป็น Working Draft (ก.พ. 2026); MDN ระบุ "ยังไม่มีเบราว์เซอร์รองรับ" **อย่าใช้ใน production** |

**ที่ขัดกัน/ไม่แน่ใจ:** (1) สัดส่วน "ระยะนอกควรเป็น 1.5-2 เท่าของระยะใน" เป็น heuristic ของผู้เขียนคนเดียว ไม่มีงานวิจัยยืนยันตัวคูณ (2) ค่า overshoot ของ icon (เช่น 2-4%) ที่เผยแพร่ทั่วไปไม่มีแหล่งปฐมภูมิ ให้ใช้เป็นจุดเริ่มแล้วตัดสินด้วย blur test (3) W3C Thai Layout Requirements หัวข้อ "Baselines, line height" ยังว่างอยู่ จึงไม่มีตัวเลข line-height สำหรับไทยจากมาตรฐาน

## วิธีนำไปใช้ใน UI
- **Web:** กำหนดเส้นซ้ายหลักไม่เกิน 1-2 เส้นต่อหน้า (เช่น เส้นเนื้อความ, เส้น indent) ให้ heading, ย่อหน้า, ปุ่ม, label ของฟอร์มชิดเส้นเดียวกัน ใช้ `grid` + `gap` และ `align-items` ให้ฐานข้อความตรงกัน (`align-items: baseline` เมื่อข้อความต่างขนาดอยู่แถวเดียว)
- ตัวเลข/ราคาในตารางชิดขวา (หรือชิดจุดทศนิยม) ข้อความชิดซ้าย ห้ามกึ่งกลางย่อหน้ายาวหรือรายการ
- heading ต้องใกล้เนื้อหาที่มันนำ มากกว่าย่อหน้าก่อนหน้า (เช่น เหนือ 32 ใต้ 8-12)
- ใช้ระยะตามบทบาท (token) ไม่ใช่ตามจุด: `--gap-in-group`, `--gap-between-groups`, `--gap-section`
- icon ติดข้อความ: จัดกึ่งกลางตาม x-height/cap-height ของข้อความ ไม่ใช่กึ่งกลางกล่อง line; ปรับด้วย `translateY` 1px ได้เมื่อตามองเห็นว่าเบี้ยว
- play/triangle/ลูกศร: เลื่อนเข้าหาจุดศูนย์ถ่วง (ประมาณ 1/8 ของความกว้างสำหรับสามเหลี่ยมใน play button เป็นจุดเริ่ม ตัดสินด้วยตา)
- ปุ่มที่มีเฉพาะข้อความ: ใช้ `text-box: trim-both cap alphabetic` เพื่อให้ padding บน/ล่างดูเท่ากัน (ใส่ fallback เป็น padding ปกติ)
- **Responsive:** กลุ่มที่อยู่ข้างกันบน desktop จะอยู่ห่างกันเมื่อคอลัมน์ซ้อน (NN/g เคสของ Transport for London) ตรวจ proximity ใหม่ที่ breakpoint
- **Mobile:** margin ขอบจอสม่ำเสมอทุกหน้า (16 เป็นจุดเริ่มต้น), เส้นซ้ายเดียวกันทุก screen ในแอป, เคารพ safe area
- **ไทย:** line-height ต้องพอให้วรรณยุกต์/สระบนไม่ชน (≥ 1.6 ตาม SKILL) จึงจะใช้ line-height เป็น "หน่วยจังหวะ" ได้ 1.6-1.8 ก่อนค่อยกำหนดระยะอื่นเป็นผลคูณ; อย่าตัด half-leading ด้วย `text-box-trim` กับตัวไทยโดยไม่ทดสอบว่าสระ/วรรณยุกต์ไม่ถูกตัด (ข้อนี้เป็นข้อสังเกตเชิงระวังของผู้เขียนโน้ต ไม่มีแหล่งยืนยันตรง)

## ตัวอย่างโค้ด
```css
:root {
  --lh: 1.7;                      /* ไทยพอสำหรับวรรณยุกต์ */
  --u: 1lh;                       /* หน่วยจังหวะ = หนึ่งบรรทัด */
  --gap-in: .5lh;  --gap-between: 1lh;  --gap-section: 2lh;
}
body { line-height: var(--lh); }
.stack > * + * { margin-block-start: var(--gap-between); }
.stack h2 + * { margin-block-start: var(--gap-in); }   /* heading ชิดเนื้อหาที่นำ */
.stack > section { margin-block-start: var(--gap-section); }

/* ข้อความในปุ่มให้ padding ดูเท่ากัน ใช้ได้ในเบราว์เซอร์ใหม่ */
.btn { padding-block: 12px; }
@supports (text-box: trim-both cap alphabetic) {
  .btn { text-box: trim-both cap alphabetic; padding-block: 14px; }
}

/* ไอคอนติดข้อความ */
.row { display: flex; align-items: center; gap: var(--s2); }
.play { transform: translateX(.08em); }  /* optical: ดันสามเหลี่ยมเข้าหาศูนย์ถ่วง */
```

## ข้อควรระวังและ myth
- **myth:** "ต้องล็อกทุกอย่างให้ลง baseline grid" เว็บมีฟอนต์สำรอง, zoom, ผู้ใช้ override line-height (WCAG 1.4.12) จังหวะจึงเป็นแนวทาง ไม่ใช่ตัวเลขตายตัว (ALA ก็เตือนว่าฟอนต์สำรองทำให้จังหวะพัง)
- **myth:** "whitespace เยอะ = พรีเมียม" ไม่มีตัวเลขที่เหมาะ ที่ว่างมากจนกลุ่มที่เกี่ยวกันหลุดจากกันคือผิด (NN/g: ของที่ไกลจุดสนใจถูกมองข้าม, Kayak/Hulu)
- กึ่งกลางทั้งหน้า (center everything) ทำให้เส้นซ้ายหายและอ่านช้า ใช้กับข้อความสั้นหนึ่งถึงสองบรรทัดเท่านั้น
- optical alignment ไม่ใช่ข้ออ้างให้ปรับมั่ว: ปรับเมื่อมองแล้วเบี้ยวจริง และใช้ blur test (เบลอภาพดูน้ำหนัก) ยืนยัน แล้วบันทึกค่าไว้ใน component
- `line-height-step`/`block-step` ยังเป็นร่าง ไม่ใช้ใน production; `text-box-trim` เพิ่งเป็น Baseline ต้องมี fallback
- แหล่งที่ใช้เป็นบล็อกนักออกแบบ (icons8, IconScout, Medium) สำหรับ optical alignment: เป็นหลักปฏิบัติ ไม่ใช่งานวิจัย

## เกี่ยวข้องกับ
`spacing-grid`, `gestalt-principles`, `visual-hierarchy`, `typography-basics`, `thai-typography`, `cards-lists-content-layout`, `responsive-layout`

## แหล่งอ้างอิง
1. NN/g, Principles of Visual Design (ไม่ครอบคลุม alignment) https://www.nngroup.com/articles/principles-visual-design/ (เข้าถึง 2026-12-13)
2. NN/g, Proximity Principle in Visual Design https://www.nngroup.com/articles/gestalt-proximity/ (เข้าถึง 2026-12-13)
3. Laws of UX, Law of Proximity https://lawsofux.com/law-of-proximity/ (เข้าถึง 2026-12-13)
4. MDN, text-box-trim https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim (เข้าถึง 2026-12-13)
5. W3C, CSS Inline Layout Module Level 3 (WD 2024-12-18) https://www.w3.org/TR/css-inline-3/ (เข้าถึง 2026-12-13)
6. W3C, CSS Rhythmic Sizing Level 1 (WD 2026-02-17) https://www.w3.org/TR/css-rhythm-1/ (เข้าถึง 2026-12-13)
7. MDN, line-height-step https://developer.mozilla.org/en-US/docs/Web/CSS/line-height-step (เข้าถึง 2026-12-13)
8. W3C, CSS Values and Units 4, lh/rlh https://www.w3.org/TR/css-values-4/#lh-rlh (เข้าถึง 2026-12-13)
9. A List Apart, More Meaningful Typography https://alistapart.com/article/more-meaningful-typography/ (เข้าถึง 2026-12-13)
10. Material Design 3, Spacing https://m3.material.io/foundations/layout/understanding-layout/spacing (ได้เนื้อหาสั้น เข้าถึง 2026-12-13)
11. Icons8, Why great designers break alignment rules https://blog.icons8.com/articles/why-great-designers-break-alignment-rules/ (แหล่งรอง เข้าถึง 2026-12-13)
12. IconScout, Optical Effects in User Interfaces https://iconscout.com/blog/optical-effects-in-user-interfaces (แหล่งรอง เข้าถึง 2026-12-13)
13. W3C, Thai Layout Requirements https://www.w3.org/TR/2024/DNOTE-thai-lreq-20240705/ (หัวข้อ baselines ยังว่าง เข้าถึง 2026-12-13)
