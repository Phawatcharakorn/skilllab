# Contrast และ WCAG
> ข้อความต้อง ≥ 4.5:1 (ใหญ่ ≥ 3:1), ส่วนประกอบ UI และกราฟิกที่จำเป็น ≥ 3:1 (1.4.11), และห้ามใช้สีเป็นช่องทางเดียว (1.4.1) ส่วน APCA ยังไม่ใช่มาตรฐาน: WCAG 3 ยังไม่ได้เลือก algorithm

## หลักการ
- Contrast ratio = ความต่างของ **relative luminance** ระหว่างสองสี ช่วง 1:1 ถึง 21:1 สลับสีตัวอักษร/พื้นแล้วค่าเท่าเดิม (WebAIM, W3C)
- สูตร (W3C 1.4.3): แปลงแต่ละช่อง sRGB (0–255 → 0–1) ให้เป็น linear: ถ้า ≤ 0.04045 หาร 12.92 ไม่งั้น ((c+0.055)/1.055)^2.4 แล้ว L = 0.2126R + 0.7152G + 0.0722B และ ratio = (L1+0.05)/(L2+0.05) โดย L1 คือสีที่สว่างกว่า
- **ไม่ปัดเศษ:** 4.499:1 ไม่ผ่าน, 2.999:1 ไม่ผ่าน 3:1 (W3C 1.4.3 และ 1.4.11) ตัวอย่าง `#777777` บนขาว = 4.478:1 (WebAIM ปัดเป็น 4.47) จึง**ไม่ผ่าน** ส่วน `#767676` = 4.542:1 ผ่าน
- ที่มาของ 4.5:1: ชดเชยการสูญเสีย contrast sensitivity ของคนสายตาประมาณ 20/40 (W3C Understanding 1.4.3 ตามที่ web.dev สรุป) ส่วน 7:1 (AAA) เทียบกับประมาณ 20/80
- ใช้ค่าสีจาก CSS/markup ไม่ใช่สีที่เห็นบนจอ ถ้าตั้งสีตัวอักษรต้องตั้งสีพื้นด้วย (และกลับกัน) ไม่งั้นถือว่าล้มเหลว (W3C)
- ถ้าไม่ระบุสีพื้น WCAG ให้ถือว่าเป็นขาว

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เกณฑ์ | ค่า | ระดับ | แหล่ง |
|---|---|---|---|
| 1.4.3 ข้อความปกติ (รวมรูปภาพของข้อความ) | ≥ 4.5:1 | AA | W3C |
| 1.4.3 ข้อความใหญ่ | ≥ 3:1 | AA | W3C |
| ข้อความใหญ่ = | ≥ 18pt (24px) หรือ ≥ 14pt ตัวหนา (≈ 18.67px) | | W3C (1pt = 1.333px); WebAIM ใช้ 18.67 ส่วน web.dev ปัดเป็น 18.5 |
| 1.4.6 ข้อความปกติ / ใหญ่ | ≥ 7:1 / ≥ 4.5:1 | AAA | W3C |
| 1.4.11 ส่วนประกอบ UI (ขอบ input, ปุ่ม, checkbox) + state (selected, focus) | ≥ 3:1 กับสีที่อยู่ติดกัน | AA | W3C |
| 1.4.11 graphical object ที่จำเป็นต่อความเข้าใจ (icon, เส้นกราฟ, แท่ง) | ≥ 3:1 | AA | W3C |
| 1.4.1 ห้ามสื่อข้อมูลด้วยสีอย่างเดียว | ต้องมีสัญญาณอื่นคู่ | A | W3C |
| ลิงก์ในเนื้อความที่ต่างจากข้อความด้วยสีอย่างเดียว | ≥ 3:1 กับข้อความรอบ (G183) และ ≥ 4.5:1 กับพื้น | A/AA | W3C, WebAIM |

**ข้อขัดกันของแหล่ง:** ขนาด "ตัวหนาใหญ่" เป็น 18.5px (web.dev) หรือ 18.67px (WebAIM, คำนวณ 14 × 1.333) เป็นเพียงการปัดเศษ ให้ใช้ 18.67px (ปลอดภัยกว่า) ส่วนคำว่า "bold" W3C ไม่ได้นิยามละเอียด (ใช้ได้ยกเว้นฟอนต์บางมาก/พิเศษ)

**ข้อยกเว้น (1.4.3 / 1.4.11):** ข้อความ/ส่วนประกอบที่ inactive (disabled), ข้อความตกแต่งล้วน, ข้อความที่มองไม่เห็นด้วยตา, ข้อความในภาพที่มีเนื้อหาภาพอื่นเป็นหลัก, logotype, control ที่ browser วาดเองและไม่ถูกแก้, focus ring ดั้งเดิมของ user agent (ต้องมองเห็น แต่ไม่ต้องวัด) ข้อยกเว้น logo ใช้ไม่ได้ถ้า low contrast เป็นการเลือกของผู้ออกแบบ ไม่ใช่ข้อบังคับแบรนด์

**สิ่งที่ยังต้องผ่านแม้ไม่ใช่ข้อความปกติ:** placeholder, ข้อความ hover/focus นับเป็นข้อความ (W3C) ต้อง 4.5:1; ทุก state (hover, focus, active) ต้องผ่านเกณฑ์เดียวกัน (WebAIM)

### สิ่งที่ 1.4.11 ไม่ต้องการ
- สีเปลี่ยนระหว่าง state (เช่น visited/unvisited) **ไม่ต้อง** ต่างกัน 3:1 แต่ต้องไม่ทำให้ control เสีย contrast กับพื้น
- hover effect ที่ผู้เขียนเพิ่ม ไม่ต้อง 3:1 (ตำแหน่งเมาส์บอกอยู่แล้ว) แต่ห้ามลด contrast ของ control
- ปุ่มที่มีข้อความ/icon เห็นชัดไม่จำเป็นต้องมีขอบ 3:1 รอบพื้นที่กด แต่ข้อความ/icon ต้องผ่าน
- กราฟที่มี label/ค่าเป็นข้อความอยู่แล้ว ส่วนกราฟิกอาจไม่ต้อง 3:1 (pie chart ผ่านได้ด้วยเส้นขอบคั่นชิ้น)

## APCA และ WCAG 3
- **สถานะ (เม.ย. 2026):** WCAG 3 Editor's Draft (8 เม.ย. 2026) ระบุ contrast algorithm ว่า "yet to be determined" APCA ถูกทำเป็น exploratory ต้นปี 2023 และถูกถอดออกจาก Working Draft กรกฎาคม 2023 ยังไม่รู้ว่า APCA จะกลับมาหรือไม่ และ WCAG 3 น่าจะอีกหลายปี (Adrian Roselli, 2026)
- มีแหล่งรองบางแหล่งอ้างว่า APCA "เป็นส่วนหนึ่งของร่าง WCAG 3 (Silver)" ซึ่งขัดกับ draft ปัจจุบัน ให้เชื่อสถานะจาก W3C draft และ Roselli
- APCA: ให้ค่า **Lc** (lightness contrast) ที่ขึ้นกับขนาด/น้ำหนักฟอนต์ และขั้วสี (ตัวอักษรเข้มบนพื้นสว่าง vs กลับกัน มีค่าไม่เท่ากัน) ต่างจาก WCAG 2 ที่ใช้สูตรเดียวทุกกรณี ตัวเลขใน draft เก่า (เช่น body text Lc 75 ขึ้นไป, 90 แนะนำ) มาจากเอกสาร Bronze รุ่นปี 2022–2023 ที่ผู้สร้างเองยอมรับว่า "obsolete" อย่านำไปใช้เป็นเกณฑ์ผ่าน/ไม่ผ่าน
- **ในทางปฏิบัติตอนนี้:** เกณฑ์ที่ใช้ตัดสินความสอดคล้อง (conformance) ยังเป็น WCAG 2.x (2.2) เท่านั้น เลือกสีที่ผ่าน WCAG 2 ก่อน APCA ใช้เป็นข้อมูลเสริมได้ (Chrome DevTools มี APCA แบบทดลอง; web.dev) ถ้าสีผ่าน APCA แต่ไม่ผ่าน WCAG 2 ให้บันทึกเหตุผลไว้ เพราะมีความเสี่ยงด้านกฎหมาย (Roselli)
- ข้อสังเกตเชิงเหตุผล (ไม่ใช่ข้อห้าม): สูตร WCAG 2 มีจุดอ่อนเช่น สีบางคู่ที่พื้นเข้มมาก ratio ผ่านแต่อ่านยาก จึงมีแรงจูงใจให้ปรับ algorithm แต่การเปลี่ยนยังไม่เกิด

## เครื่องมือวัด
- **WebAIM Contrast Checker / Link Contrast Checker:** ใส่ hex สองสี ได้ ratio และผ่าน/ไม่ผ่านแต่ละเกณฑ์ (WebAIM)
- **Chrome DevTools:** Inspect tooltip มีเครื่องหมายเตือนถัดจาก ratio; Color picker แสดง ratio พร้อมเส้น AA/AAA และปุ่ม suggested color (Chrome for Developers) APCA เป็น experimental flag (web.dev)
- **Lighthouse (accessibility audit):** รายงาน insufficient color contrast (web.dev)
- **Firefox Accessibility inspector** (MDN), Color Contrast Analyzer, Leonardo, Adobe Color (web.dev)
- **ข้อจำกัดของเครื่องมือ:** gradient, รูปพื้นหลัง, พื้นโปร่งใส WCAG ไม่มีวิธีวัด ให้ทดสอบที่จุดที่ contrast ต่ำที่สุด (WebAIM, W3C) ลด alpha ลดทอน contrast (WebAIM) เส้นบางทำให้ anti-aliasing จางกว่าสีที่กำหนด ควรเผื่อค่าเหนือเกณฑ์ (W3C)
- ทดสอบ OS high contrast / invert ด้วย: สไตล์ที่ละเอียดเช่นพื้นอ่อนบอก active tab อาจหาย (web.dev)

## วิธีนำไปใช้ใน UI
**Web**
- ตั้ง design token แล้ว**คำนวณ ratio ของทุกคู่ที่ใช้จริง** (text/surface, border/surface, icon/surface, focus ring/surface) ทั้ง light และ dark
- ข้อความรอง/muted ยังต้อง 4.5:1 (NN/g ชี้ว่า low-contrast ทำให้เหนื่อยตา หาไม่เจอ และเข้าถึงไม่ได้ ให้ลดความเด่นด้วยขนาด ความหนาแน่น ตำแหน่ง ไม่ใช่ทำให้จาง)
- ขอบ input: `border` ≥ 3:1 กับพื้นที่อยู่ข้างนอก (ขอบเทาอ่อน #ccc บนขาวได้แค่ 1.6:1 ไม่ผ่าน)
- focus ring ≥ 3:1 กับสีที่ติดกัน ทั้งข้างในและข้างนอกถ้าวางคร่อมขอบ
- disabled ได้รับยกเว้น แต่ถ้าผู้ใช้ต้องเข้าใจว่าทำไมปิด ให้บอกเป็นข้อความ (ข้อความนั้นต้องผ่านเอง)
- ข้อความบนรูป: ใส่ overlay/scrim ทึบพอ แล้ววัดที่จุดต่ำสุด
- Error/success: ข้อความ + icon + สี ห้ามสีอย่างเดียว (1.4.1) ลิงก์ในเนื้อความ: ขีดเส้นใต้ (ปลอดภัยที่สุด) หรือสีต่างจากข้อความ ≥ 3:1 พร้อมสัญญาณ hover/focus
- กราฟ: ให้ label ตรง series, pattern หรือรูปร่างจุดต่าง, เส้นขอบคั่นชิ้น, ไม่ให้ legend พึ่งสีอย่างเดียว

**Mobile**
- เกณฑ์เหมือนกัน แต่แสงแดดและความสว่างหน้าจอลดทำให้ค่าที่ผ่านแบบเฉียดฉิวอ่านยาก เผื่อเหนือเกณฑ์ (ข้อสังเกตของผู้เขียน ไม่ใช่ค่าจาก spec) รองรับ dark mode และ text size ของระบบ

## ตัวอย่างโค้ด
```css
:root {
  --bg: #fff;
  --text: #595959;        /* 7.0:1 บนขาว (AAA) */
  --text-muted: #767676;  /* 4.54:1 ผ่าน AA เฉียดฉิว */
  --border: #949494;      /* 3.03:1 ผ่าน 1.4.11 เฉียดฉิว */
  --focus: #0b57d0;       /* 6.39:1 */
}
input { border: 1px solid var(--border); background: var(--bg); color: var(--text); }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
a { text-decoration: underline; text-underline-offset: 3px; } /* ไม่พึ่งสีอย่างเดียว */
@media (prefers-contrast: more) { :root { --text-muted: #595959; --border: #595959; } }
```
```html
<!-- ผิด: สีอย่างเดียว -->  <input class="invalid">
<!-- ถูก: ข้อความ + icon -->  <input aria-invalid="true" aria-describedby="e">
<p id="e" class="error"><svg aria-hidden="true">...</svg> กรอกอีเมลให้ถูกต้อง เช่น name@example.com</p>
```
(ค่า ratio ข้างบนคำนวณโดยผู้เขียนด้วยสูตร W3C)

## ข้อควรระวังและ myth
- **"ผ่าน 4.5:1 แล้วอ่านง่ายเสมอ":** ไม่เสมอ เป็นขั้นต่ำ ฟอนต์บาง ตัวเล็ก และตัวอักษรไทยที่มีวรรณยุกต์/สระเล็กได้ประโยชน์จากค่าสูงกว่า (ข้อสังเกตของผู้เขียน ไม่มีเกณฑ์ตัวเลข)
- **"ปัด 4.47 เป็น 4.5 ได้":** ไม่ได้ (W3C, WebAIM)
- **"APCA คือ WCAG 3 แล้ว":** ไม่จริง ณ เม.ย. 2026 algorithm ยังไม่ได้กำหนด อย่าอ้างว่า Lc ผ่านแล้วถือว่าสอดคล้อง
- **"หน้า disabled ไม่ต้องสนใจเลย":** ยกเว้นเกณฑ์วัด แต่ UX ควรให้ผู้ใช้เข้าใจสถานะ
- **"Lighthouse ผ่าน = เข้าถึงได้":** เครื่องมืออัตโนมัติวัดไม่ได้กับ gradient, รูปพื้นหลัง, state ที่ต้องโต้ตอบ ต้องตรวจเองด้วย
- **"สีเขียว/แดงพอ ถ้า contrast ผ่าน":** contrast ผ่านก็ยังละเมิด 1.4.1 ได้ เพราะ 1.4.1 ถามว่ามีสัญญาณอื่นหรือไม่ ไม่ใช่ถามค่า ratio
- **"1.4.11 ใช้กับทุก icon":** เฉพาะส่วนที่จำเป็นต่อการเข้าใจ icon ที่มีข้อความกำกับครบแล้วอาจไม่ต้อง
- **ข้อจำกัดของโน้ตนี้:** หน้า NN/g อ่านจากสรุปผลค้นหา ไม่ได้เปิดอ่านเต็ม; ไม่พบแหล่งภาษาไทยทางการของ W3C สำหรับหัวข้อนี้ (web.dev มีหน้าแปล th)

## เกี่ยวข้องกับ
`color-theory-ui`, `accessibility-foundations`, `visual-hierarchy`, `gestalt-principles` (similarity/ลิงก์), `states-feedback`, `form-design`, `validation-errors`

## แหล่งอ้างอิง
1. W3C WAI, "Understanding SC 1.4.3 Contrast (Minimum) (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (ปฐมภูมิ) เข้าถึง 2026-12-13
2. W3C WAI, "Understanding SC 1.4.11 Non-text Contrast (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (ปฐมภูมิ) เข้าถึง 2026-12-13
3. W3C WAI, "Understanding SC 1.4.1 Use of Color (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (ปฐมภูมิ) เข้าถึง 2026-12-13
4. W3C WAI, "Understanding SC 1.4.6 Contrast (Enhanced) (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html (ปฐมภูมิ) เข้าถึง 2026-12-13
5. Adrian Roselli, "WCAG3 Contrast as of April 2026", https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html, 2026, เข้าถึง 2026-12-13
6. WebAIM, "Contrast and Color Accessibility", https://webaim.org/articles/contrast/ เข้าถึง 2026-12-13
7. web.dev, "Color and contrast accessibility", https://web.dev/articles/color-and-contrast-accessibility เข้าถึง 2026-12-13
8. web.dev Learn Accessibility, "Color and contrast" (มีหน้าแปลไทย `?hl=th`), https://web.dev/learn/accessibility/color-contrast เข้าถึง 2026-12-13
9. MDN, "Color contrast", https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_Contrast เข้าถึง 2026-12-13
10. Chrome for Developers, "Color contrast in DevTools", https://developer.chrome.com/docs/devtools/accessibility/contrast เข้าถึง 2026-12-13
11. Nielsen Norman Group, "Low-Contrast Text Is Not the Answer", https://www.nngroup.com/articles/low-contrast/, 2015 (อ่านจากสรุปผลค้นหา) เข้าถึง 2026-12-13
