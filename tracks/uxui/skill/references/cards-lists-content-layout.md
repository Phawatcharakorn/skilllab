# Card, list และการจัดวางเนื้อหา
> เลือก list/table เมื่อต้องเปรียบเทียบหรือค้นหา เลือก card เมื่อเรียกดูเนื้อหาที่ต่างกัน และจัดเนื้อความให้สแกนด้วย heading/bullet และบรรทัดไม่เกิน ~75 ตัวอักษร ไม่ใช่ออกแบบตามรูปตัวอักษร F หรือ Z

## หลักการ
- **Card** = container ขนาดยืดหยุ่นที่รวมข้อมูลสั้นๆ ที่เกี่ยวกัน เป็น "snapshot" ชวนให้กดไปดูรายละเอียด (NN/g)
- **เหมาะกับ:** การเรียกดู (browse) ไม่ใช่การค้นหา, คอลเลกชันที่ต่างชนิดกัน (dashboard, social, aggregator), จุดเข้าที่มี information scent สูงไปหน้ารายละเอียด (NN/g)
- **ไม่เหมาะกับ:** รายการเหมือนกัน (บทความคล้ายกัน, สินค้า, ภาพ) ควรใช้ list หรือ grid; การเปรียบเทียบ เพราะ layout ต่างกันทำให้ตาต้องวนกลับไปกลับมา (NN/g)
- **Card vs list (NN/g):** card ลดการเน้นลำดับ, สแกนยากกว่าเพราะตำแหน่งองค์ประกอบไม่คงที่, กินพื้นที่มาก ใส่ได้น้อยชิ้นต่อจอ ส่วน list ดีเมื่อหาของเฉพาะหรือสแกนค่าเดียวกัน (เช่นราคา)
- **รูปแบบการสแกน (NN/g):** มี 4 แบบ
  - F-pattern: เกิด "เมื่อไม่มี subheading และ bullet" คนมองต้นบรรทัดและส่วนบนของหน้า (รายงานครั้งแรก 2006; eyetracking 232 คน) NN/g เรียกว่าแย่ เพราะพลาดข้อมูล
  - Spotted: เจาะจุดที่เด่น (ลิงก์, ตัวหนา, ตัวเลข, bullet)
  - Layer-cake: จ้อง heading/subheading แล้วอ่านเนื้อหาใต้หัวที่ต้องการ NN/g ว่า "มีประสิทธิภาพที่สุด"
  - Commitment: อ่านเกือบทุกคำ เมื่อมีแรงจูงใจสูง
- ภาษา RTL จะเป็น F กลับด้าน (NN/g)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง/สถานะ |
|---|---|---|
| ความยาวบรรทัดเนื้อความ | 50–75 ตัวอักษรรวมช่องว่าง (Ruder แนะ 50–60) | Baymard; เป็นแนวปฏิบัติ ไม่ใช่กฎตายตัว |
| เพดานเข้าถึงได้ (AAA) | ≤ 80 ตัวอักษร (CJK ≤ 40) | WCAG 1.4.8 (Level AAA) |
| บรรทัด ≥ 100 ตัวอักษร | ผู้ใช้ล้า บางคนออกจากหน้า | Baymard (ผลทดสอบ) |
| CSS เริ่มต้น | `max-width: 70ch` หรือ ~34em ปรับตามฟอนต์ | Baymard; `ch` = ความกว้างของ glyph "0" ในฟอนต์นั้น (MDN) |
| line-height ในย่อหน้า | ≥ 1.5 | WCAG 1.4.8 (AAA) |
| paragraph spacing | AAA: ≥ 1.5 เท่าของ line spacing; AA 1.4.12: ≥ 2 เท่าของ font size | 1.4.8 vs 1.4.12 ใช้ฐานต่างกัน ขัดกันโดยนิยาม |
| letter / word spacing (1.4.12) | 0.12 / 0.16 เท่าของ font size | WCAG 1.4.12 (AA) |

หมายเหตุ 1.4.12: ไม่ได้บังคับให้ผู้เขียนใช้ค่าเหล่านี้ แต่เนื้อหาต้องไม่เสียหรือหายเมื่อผู้ใช้ตั้งค่าเหล่านี้ → card ต้องไม่ตัดข้อความด้วย `height` ตายตัว/`overflow: hidden`

**Density:** ไม่พบมาตรฐานตัวเลขกลางของ density; ตัวอย่างในตาราง 40/48/56 px เป็นของ `data-tables-dashboards.md` (ไม่ใช่มาตรฐาน) Material 3 หน้า card/list ดึงข้อความจริงไม่สำเร็จ จึงไม่อ้างความสูงรายการของ M3 ในโน้ตนี้

## วิธีนำไปใช้ใน UI
- ถามก่อน: ผู้ใช้ **เปรียบเทียบ/ค้นหา/ไล่ดูค่าเดียวกัน** → list หรือ table (คอลัมน์ตรงกัน) ถ้า **เรียกดู** ของต่างชนิด → card
- card หนึ่งใบ = หนึ่งแนวคิด สั้น; ลำดับภายในคงที่ (ภาพ → หัว → รายละเอียดสั้น → meta) เพื่อลดปัญหา "สแกนยาก" ของ card ที่ตำแหน่งไม่คงที่
- กดได้ทั้งใบ (target ใหญ่ ช่วย touch และเมาส์) ด้วยลิงก์หลักเดียวที่หัวข้อ; action รอง (แชร์, บันทึก) แยกด้วย divider และเป็นปุ่มของตัวเอง ห้ามซ้อนลิงก์/ปุ่มใน `<a>` (HTML ไม่อนุญาต interactive content ใน `<a>`)
- สัญญาณว่ากดได้: ขอบ/พื้นหลังต่างจากหน้า/เงาเบา (NN/g); ไม่ต้องทำทุกอย่างพร้อมกัน
- ของสำคัญไว้บนและซ้าย (ภาษา LTR) เพราะได้ความสนใจมากกว่า (NN/g)
- ใช้ heading ที่มีคำสำคัญนำหน้า และ bullet เพื่อให้เกิด layer-cake: ขึ้นต้นประโยค/bullet ด้วยคำที่มีข้อมูล (NN/g); ในหน้าแบบ card ใช้ grouping, spacing, ขอบ, label ให้สแกนเป็น layer-cake ย่อยได้
- ภาพ gallery ที่เหมือนกันใช้ grid ธรรมดา อย่าห่อ card ทีละรูป (NN/g)
- มือถือ: list แถวเดียวต่อบรรทัดสแกนง่ายกว่า card ซ้อนกันยาว; ถ้าใช้ card ให้ 1 คอลัมน์

## ตัวอย่างโค้ด
```css
.prose { max-width: 70ch; line-height: 1.6; }   /* ไทย: ทดสอบกับฟอนต์จริง ดู thai-typography.md */
.cards { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr)); }
.card { position: relative; border: 1px solid var(--line); border-radius: 8px; padding: 16px; }
.card h3 a::after { content: ""; position: absolute; inset: 0; }   /* ทั้งใบกดได้ ด้วยลิงก์เดียว */
.card .actions { position: relative; z-index: 1; }                 /* ปุ่มรองยังกดแยกได้ */
```
```html
<article class="card">
  <h3><a href="/post/1">ชื่อเรื่อง</a></h3>
  <p>สรุปหนึ่งสองบรรทัด</p>
  <div class="actions"><button type="button">บันทึก</button></div>
</article>
```

## ข้อควรระวังและ myth
- **"F-pattern คือรูปแบบที่ควรออกแบบตาม"** ผิดบริบท: NN/g ระบุว่ามันเกิดเมื่อไม่มี heading/bullet และพลาดข้อมูล เป้าหมายคือทำให้เกิด layer-cake ผู้ใช้อ่านต่างกันตามงานและแรงจูงใจ
- **"Z-pattern":** ไม่พบแหล่งปฐมภูมิหรืองานวิจัยของ NN/g/Baymard ที่รองรับในรอบนี้ ถือเป็นความเชื่อในวงการ design ใช้เป็นอย่างมากคือไอเดียตั้งต้นของ landing page แบบเรียบ ไม่ใช่กฎ
- **ตัวเลข 50–75 ตัวอักษร** มาจากแนวปฏิบัติงานพิมพ์/อ่านง่ายและผลทดสอบของ Baymard ไม่ใช่ spec; WCAG 80 เป็น AAA และบอกว่า CJK ครึ่งหนึ่งเพราะตัวกว้างเท่ากับสองเท่า ภาษาไทยไม่ได้ถูกกล่าวถึง ต้องทดสอบด้วยฟอนต์จริง (ไม่มีแหล่งไทยที่ให้จำนวนตัวอักษรต่อบรรทัด)
- **card ไม่ได้ทันสมัยกว่า list:** NN/g ชี้ว่า card สแกนยากและกินพื้นที่ อย่าใช้เพราะสวย
- **1.4.8 vs 1.4.12:** 1.4.8 เป็น AAA เรื่องการนำเสนอที่ผู้เขียนตั้ง ส่วน 1.4.12 เป็น AA ว่าผู้ใช้ปรับค่าได้โดยไม่เสียเนื้อหา อย่าสับสน
- พื้นหลัง card ต่างสีกัน: NN/g แนะเฉพาะเมื่อต้องการจัดกลุ่มแรงขึ้นและมี usability test รองรับ

## เกี่ยวข้องกับ
`data-tables-dashboards`, `gestalt-principles`, `visual-hierarchy`, `typography-basics`, `thai-typography`, `spacing-grid`, `responsive-layout`, `fitts-law`, `ui-component-vocabulary`

## แหล่งอ้างอิง
1. NN/g (Nielsen), "F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)" / F-shaped pattern article — https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/ — เข้าถึง 2026-12-14 (อ่านผ่านตัวสรุปของเครื่องมือ)
2. NN/g, "Text Scanning Patterns: Eyetracking Evidence" — https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ — เข้าถึง 2026-12-14
3. NN/g, "Layer-Cake Pattern for Scanning" — https://www.nngroup.com/articles/layer-cake-pattern-scanning/ — เข้าถึง 2026-12-14
4. NN/g, "Cards: UI-Component Definition" — https://www.nngroup.com/articles/cards-component/ — เข้าถึง 2026-12-14
5. Baymard Institute, "Readability: The Optimal Line Length" — https://baymard.com/blog/line-length-readability — เข้าถึง 2026-12-14
6. W3C, WCAG 2.2 Understanding SC 1.4.8 Visual Presentation (AAA) — https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html — เข้าถึง 2026-12-14
7. W3C, WCAG 2.2 Understanding SC 1.4.12 Text Spacing (AA) — https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html — เข้าถึง 2026-12-14
8. MDN, CSS `<length>` (หน่วย `ch`) — https://developer.mozilla.org/en-US/docs/Web/CSS/length — เข้าถึง 2026-12-14

ไม่ได้ใช้: Material 3 cards/lists และ Baymard list-vs-grid (ดึงเนื้อหาจริงไม่สำเร็จ); ไม่พบแหล่งไทยที่เฉพาะหัวข้อนี้
