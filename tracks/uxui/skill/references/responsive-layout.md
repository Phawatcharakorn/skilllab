# Responsive และ Mobile-first
> เขียน CSS ฐานสำหรับจอเล็กก่อนแล้วเพิ่มด้วย `min-width`, ตั้ง breakpoint ตามจุดที่เนื้อหาพัง (ไม่ใช่ตามรุ่นเครื่อง), ให้ component ปรับตามพื้นที่ของตัวเองด้วย container queries, ใช้ `clamp()` กับหัวข้อใหญ่เท่านั้น และอย่าเชื่อแผนภาพ thumb zone เป็นข้อเท็จจริง

## หลักการ
1. **Responsive = 3 ส่วนประกอบ** (Marcotte, A List Apart 2010): fluid grid (สัดส่วน ไม่ใช่ px ตายตัว), flexible images, media queries ใช้ HTML ชุดเดียวกับทุกอุปกรณ์ ไม่ทำเว็บแยก "เว็บมือถือ"
2. **Mobile-first** (Wroblewski 2009): ออกแบบจอเล็กก่อนเพราะข้อจำกัดบังคับให้จัดลำดับความสำคัญของเนื้อหา ในเชิงโค้ดคือเขียน base style สำหรับจอเล็ก แล้วใช้ `@media (min-width: …)` เพิ่ม layout ให้จอใหญ่ ข้อดีหลักคือ cascade เรียบง่าย ไม่ใช่ประหยัดไบต์โดยอัตโนมัติ
3. **Breakpoint ตามเนื้อหา** (web.dev): ไม่ผูกกับรุ่น/ยี่ห้อ/OS ให้ลากหน้าต่างจากแคบไปกว้างแล้วเพิ่ม breakpoint ตรงจุดที่ layout เริ่มพัง (เช่น บรรทัดยาวเกิน, ช่องว่างเยอะเกิน) breakpoint รองสำหรับปรับ margin/padding/font เล็กน้อยได้
4. **Container queries**: component ปรับตามความกว้างของ *กล่องที่ครอบมัน* ไม่ใช่ viewport จึงย้าย card ไปวางใน sidebar หรือ main ได้โดยไม่ต้องเขียน media query ใหม่ media query ยังจำเป็นสำหรับ layout ระดับหน้า
5. **ห้ามซ่อนเนื้อหาเพียงเพราะจอเล็ก** (web.dev); NN/g: ซ่อน/ย่อของรองบนมือถือทำได้ ถ้าตัดสินใจจากความเข้าใจความต้องการผู้ใช้ ไม่ใช่เพราะที่ไม่พอ
6. **Responsive ไม่รับประกัน UX ที่ดี** (NN/g): "พอดีหน้าจอ" ≠ ใช้งานได้ ต้องทดสอบบนเครื่องจริงและเครือข่ายจริง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ความหมาย | แหล่ง / ระดับ |
|---|---|---|
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | ถ้าไม่ใส่ มือถือ render ที่ ~980px แล้วย่อ | web.dev (ตัวเลข 980 ตรงกับแหล่งรองอีกหลายแห่ง) |
| ห้าม `user-scalable=no`, `maximum-scale`, `minimum-scale` | ขัดขวางการซูม | web.dev; WCAG 1.4.4 มี test rule "meta viewport allows for zoom" |
| Reflow: ไม่เลื่อนสองมิติที่ **320 CSS px กว้าง** (เนื้อหาเลื่อนแนวตั้ง) / 256 px สูง (เนื้อหาเลื่อนแนวนอน) = 400% zoom บนจอ 1280 / 1024 | WCAG 2.2 SC 1.4.10 (AA) ยกเว้น map, diagram, video, game, ตาราง (ระดับตาราง ไม่ใช่ cell) | **W3C Understanding** (ปฐมภูมิ) |
| ข้อความขยายถึง **200%** ไม่เสียเนื้อหา/ฟังก์ชัน | SC 1.4.4 (AA); F94 = ล้มเหลวเพราะใช้ viewport unit ปรับขนาดข้อความผิดวิธี | W3C (ปฐมภูมิ) |
| ความยาวบรรทัด ~70–80 ตัวอักษร (8–10 คำ) | web.dev | **ขัดกับ** Baymard 50–75 ที่ typography-basics.md อ้าง ให้ใช้ช่วง 50–75 เป็นเกณฑ์ตั้งต้น และใช้ `max-width: 65ch` เป็น heuristic; ไทยไม่มีช่องว่างคั่นคำ ใช้ ch ตรงๆ ไม่ได้ |
| breakpoint ตัวอย่างของ framework: Bootstrap 5.3 576/768/992/1200/1400; Tailwind 640/768/1024/1280/1536 | ค่าเริ่มต้นของ framework ไม่ใช่มาตรฐาน | Bootstrap = เอกสารทางการ (ดู spacing-grid.md); Tailwind = แหล่งรอง ตรวจเอกสารจริงก่อนอ้าง |
| Material window size class: compact <600dp, medium 600–839, expanded ≥840 | แนวคิด adaptive ของ Android | Android Developers (ดู spacing-grid.md) |
| เป้าสัมผัส ≥ **1 cm × 1 cm**; ช่องว่างระหว่างเป้า ~2 mm; ปลายนิ้ว ~1.6–2 cm, ผลกระทบของนิ้วโป้ง ~2.5 cm | NN/g (อ้าง MIT Touch Lab) | NN/g; 44/48 px ดู fitts-law.md; เป้าสำคัญหรือใช้ขณะเคลื่อนที่ควรใหญ่กว่า (~2 cm) |
| container query รองรับ: Baseline Newly available ก.พ. 2023, **Widely available ส.ค. 2025** (Chrome/Edge 105, Safari 16, Firefox 110) | size container queries | web.dev Baseline (ปฐมภูมิ); แหล่งอื่นให้วันที่ต่างกัน (2023/2024) ให้ยึด web.dev |
| fluid type: `v = 100·(y2−y1)/(x2−x1)`, `r = (x1·y2 − x2·y1)/(x1−x2)` (px → ÷16 เป็น rem) ตัวอย่าง 36px@600 → 52px@1400 = `clamp(2.25rem, 2vw + 1.5rem, 3.25rem)` | Smashing (สูตรเส้นตรง y = (v/100)·x + r) | แหล่งรอง ตรวจเลขได้เอง: 2vw@600=12px+24=36 ✓, @1400=28+24=52 ✓ |

## Thumb zone: อะไรจริง อะไร myth
- **ข้อมูลของ Hoober (UXmatters 2013):** สังเกต 1,333 คนในที่สาธารณะ 2 เดือน, 780 คนแตะจอ: ถือมือเดียว 49% (นิ้วโป้งขวา 67% / ซ้าย 33%), ประคองมือเดียวแตะอีกมือ 36%, สองมือ 15% (แนวตั้ง 90%) **การจับเปลี่ยนบ่อย บางครั้งทุกไม่กี่วินาที** และข้อมูลไม่ได้บันทึกงานที่ทำ/ประชากร/รุ่นเครื่อง บันทึกแค่ไม่กี่วินาทีแรก
- **แผนภาพโซนเขียว/เหลือง/แดง** วาดจากภาพเพื่อนร่วมงานกลุ่มเล็ก (แนวคิดของ Josh Clark) ผู้เขียนระบุเองว่า "approximate" และในคอมเมนต์ปี 2017 ขอให้ **เพิกเฉยแผนภาพเหล่านั้น**: งานภายหลังพบว่าคนแตะกลางจอเร็วและแม่นกว่าขอบ/มุม (ข้อนี้อ่านจากคอมเมนต์ของ Hoober ในหน้าเดียวกัน ไม่ได้ตรวจกับงานวิจัยต้นทาง)
- **สรุปใช้งาน:** อย่าอ้าง "ครึ่งล่างของจอคือโซนที่ดีที่สุด" เป็นกฎ ใช้เป็นแนวคิดว่า (1) คนใช้มือเดียวบ่อยมาก ดังนั้น action หลักของมือถือไม่ควรอยู่มุมบนสุดเพียงที่เดียว (2) เป้าต้องใหญ่พอสำหรับนิ้วโป้ง (3) ไม่มีโซนเดียวที่ถูกสำหรับทุกคน ให้ทดสอบกับผู้ใช้จริง

## วิธีนำไปใช้ใน UI
**ทั้งสองแพลตฟอร์ม**
- ใส่ viewport meta ทุกหน้า ห้ามล็อกการซูม
- base style = มือถือคอลัมน์เดียว แล้วเพิ่ม `min-width` ทีละระดับเมื่อ layout พัง (ลากหน้าต่างดูจริง) ไม่ตั้งตามรุ่นเครื่อง
- ใช้ Grid/Flex/`auto-fit minmax(min(100%, 16rem), 1fr)` แทน width ตายตัว; รูป `max-width: 100%; height: auto` พร้อม `width`/`height` attribute กัน layout shift
- ตรวจที่ 320 CSS px และ zoom 400% ไม่มี horizontal scroll; ใช้ `min-height` ไม่ใช่ `height` (ไทย/ข้อความขยาย)
- แยกสิ่งที่ขึ้นกับ "ช่องจอ" (nav, page grid → media query) ออกจากสิ่งที่ขึ้นกับ "ช่องที่วาง" (card, widget → container query)
- ใช้ `@media (hover: hover)` / `(pointer: coarse)` ปรับ hover และขนาดเป้า ระวัง `any-pointer` (ตรวจทุก input ไม่ใช่ตัวหลัก) อย่าบังคับผู้ใช้จอสัมผัสให้ไปทางเมาส์ (web.dev)

**Mobile**
- action หลักเข้าถึงด้วยนิ้วโป้งได้ (sticky bar ด้านล่างเป็นทางเลือก) แต่เว้นพื้นที่ safe area (`env(safe-area-inset-bottom)`) และอย่าชนปุ่ม/ท่าทางของระบบ; เป้า ≥44 px, เว้นระยะ ≥ 8 px
- เนื้อหาสำคัญไว้ก่อนในลำดับ DOM (ลำดับ DOM = ลำดับ focus/screen reader) อย่าย้ายลำดับด้วย `order` จนอ่านสลับ

**Web/desktop**
- จำกัดความกว้างข้อความ (`max-width` ~ 60–75ch ภาษาอังกฤษ; ไทยไม่มีช่องว่างคั่นคำ ไม่มีค่าอ้างอิง ให้ตั้ง max-width แล้วทดสอบอ่านจริง) อย่าขยายคอลัมน์ข้อความตามจอ ultrawide

## ตัวอย่างโค้ด
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
```css
/* mobile-first: base = 1 คอลัมน์ */
.page { display: grid; gap: var(--s5); padding-inline: var(--s4); }
@media (min-width: 48em) {            /* จุดที่เนื้อหาเริ่มกว้างเกินพอดี ไม่ใช่รุ่นเครื่อง */
  .page { grid-template-columns: 1fr minmax(0, 20rem); }
}

/* container query: card ปรับตามกล่องที่วาง */
.card-slot { container: card / inline-size; }
.card { display: grid; gap: var(--s3); }
@container card (width >= 28rem) {
  .card { grid-template-columns: 8rem 1fr; }
}

/* fluid type เฉพาะหัวข้อใหญ่ ขอบเป็น rem เพื่อเคารพการตั้งค่าฟอนต์ */
h1 { font-size: clamp(2rem, 1.2rem + 2.5vw, 3.25rem); }
body { font-size: 1rem; }              /* body ไม่ fluid */
```
สูตรคำนวณ `clamp`: ใส่ขอบเป็น rem และพจน์ `vw + rem` เสมอ แล้วทดสอบ zoom 200% ว่าข้อความขยายจริง

## ข้อควรระวังและ myth
- **"ไม่มี breakpoint มาตรฐานที่ถูก"** 320/375/768/1024 เป็นรุ่นอุปกรณ์ที่เปลี่ยนตลอด (web.dev ห้ามผูกกับ device class) ค่า framework เป็นจุดเริ่มต้น
- **Mobile-first ≠ ออกแบบแค่มือถือ** และ ≠ ประหยัดข้อมูลโดยอัตโนมัติ (ยังโหลดโค้ดครบทุกอุปกรณ์ตามที่ NN/g ชี้ ต้องจัดการ performance แยก)
- **Thumb zone map เป็นที่นิยมแต่ผู้เขียนต้นฉบับถอนความเชื่อมั่น** (ดูหัวข้อด้านบน) ตัวเลข 49/36/15% เป็นการสังเกตสั้นๆ ไม่ใช่สัดส่วนประชากร
- **vw ล้วนสำหรับข้อความ** เสี่ยงตก 1.4.4 (F94) เพราะซูมแล้วขนาดไม่โต Smashing (อ้าง Adrian Roselli) แนะนำใช้ fluid type เป็นส่วนเสริมกับตัวใหญ่ที่ช่วง min–max ต่างกันมาก ไม่ใช้กับ body; เรื่องนี้ซูมตรวจได้เท่านั้น ตรวจด้วยเครื่องมืออัตโนมัติไม่พอ
- **Container query ไม่แทน media query** และ element ไม่ query ตัวเอง ต้องมี ancestor ที่ประกาศ `container-type`; `inline-size` บังคับ containment ทำให้ container ไม่ขยายตามลูก ต้องมีความกว้างจาก layout เอง
- **`display: none` บนมือถือ** คือการตัดเนื้อหา ถ้าผู้ใช้ต้องการให้หาทางอื่นให้ถึง (accordion, หน้าแยก) ไม่ใช่ซ่อน
- ไม่พบแหล่งภาษาไทยที่เป็นปฐมภูมิหรือเป็นทางการในรอบนี้ (ผลค้นหาเป็นอังกฤษทั้งหมด) การสรุปภาษาไทยในโน้ตนี้เป็นของผู้เขียนเอง

## เกี่ยวข้องกับ
`spacing-grid`, `typography-basics`, `thai-typography`, `fitts-law`, `accessibility-foundations`, `visual-hierarchy`

## แหล่งอ้างอิง
(เข้าถึงทั้งหมด 2026-12-13)
1. Marcotte, Ethan. Responsive Web Design, A List Apart, 2010 (updated 2019). https://alistapart.com/article/responsive-web-design/
2. Hoober, Steven. How Do Users Really Hold Mobile Devices?, UXmatters, 2013. https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
3. MDN Web Docs. Container size queries (CSS container queries). https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
4. web.dev (Google). Responsive web design basics. https://web.dev/articles/responsive-web-design-basics
5. web.dev (Google). Baseline (สถานะ size container queries). https://web.dev/baseline และ https://web.dev/blog/baseline-digest-aug-2025
6. W3C. Understanding SC 1.4.10 Reflow (WCAG 2.2). https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
7. W3C. Understanding SC 1.4.4 Resize Text (WCAG 2.2). https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
8. Smashing Magazine. Modern Fluid Typography Using CSS Clamp, 2022. https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/ (แหล่งรอง; อ้างข้อสังเกตของ Adrian Roselli)
9. Nielsen Norman Group. Responsive Web Design (definition). https://www.nngroup.com/articles/responsive-web-design-definition/
10. Nielsen Norman Group. Touch Target Size. https://www.nngroup.com/articles/touch-target-size/ (ไม่ได้พูดถึง thumb zone)
11. Wroblewski, Luke. Mobile First, LukeW, 2009. https://www.lukew.com/ff/entry.asp?933 (สถิติในบทความล้าสมัย ใช้เฉพาะแนวคิด)
