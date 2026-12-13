# ตาบอดสีและการออกแบบให้ทุกคนเห็น (Color blindness / CVD)
> ผู้ชายราว 1 ใน 12 แยกสีบางคู่ไม่ได้ ดังนั้นสีต้องเป็นสัญญาณเสริม (ต้องมี shape/label/ตำแหน่งคู่เสมอ) และทดสอบด้วยตัวจำลองก่อนส่งงาน

## หลักการ
- Color vision deficiency (CVD) คือการที่ cone ชนิด L (แดง), M (เขียว) หรือ S (น้ำเงิน) ขาดหรือทำงานผิดปกติ ชื่อเรียกที่ใช้บ่อย:
  - **Protan** (L ผิดปกติ/ขาด: protanomaly / protanopia): แดงดูมืดลง สับสนแดง-เขียว-น้ำตาล และแดง-ดำ
  - **Deutan** (M ผิดปกติ/ขาด: deuteranomaly / deuteranopia): สับสนแดง-เขียว-น้ำตาล-ส้ม พบบ่อยที่สุด
  - **Tritan** (S ผิดปกติ/ขาด: tritanomaly / tritanopia): สับสนน้ำเงิน-เขียวอมฟ้า และเหลือง-ชมพู พบน้อยมาก
  - Achromatopsia (เห็นเทา) หายากมาก
  - "-anomaly" คือเห็นสีได้แต่เพี้ยน (ความรุนแรงต่างกัน) "-anopia" คือขาด cone ชนิดนั้นไปเลย (dichromacy)
- สิ่งที่ยังเหลืออยู่ในทุกกลุ่มคือ **ความสว่าง (luminance)** และรูปร่าง/ตำแหน่ง/ข้อความ จึงออกแบบให้ข้อมูลไม่ขึ้นกับ hue อย่างเดียว
- WCAG 1.4.1 (Level A): ห้ามใช้สีเป็นวิธีเดียวในการสื่อข้อมูล บอกการกระทำ กระตุ้นการตอบสนอง หรือแยกองค์ประกอบ ไม่ได้ห้ามใช้สี และไม่บังคับให้ทำขาวดำ เป็นคนละข้อกับ contrast 1.4.3/1.4.11
- เหตุผลที่ shape/label ต้องใช้ร่วม: สีที่ "ดูต่างกันมาก" ในสายตาปกติ (แดง/เขียว ที่ lightness ใกล้กัน) อาจกลายเป็นสีเดียวกันสำหรับ protan/deutan

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| ความชุก CVD แต่กำเนิด | สูงสุดประมาณ 8% ของผู้ชาย, 0.5% ของผู้หญิง (X-linked recessive) | Nature Eye (review); All About Vision |
| ความชุก red-green ในผู้ชายยุโรป | ~8%; ผู้หญิง ~0.4%; ผู้ชายจีน/ญี่ปุ่น ~4–6.5% | Birch 2012 (PubMed 22472762) |
| meta-analysis เด็ก 1932–2022 | ชาย ~4.4%, หญิง ~0.6% (ต่ำกว่า 8%) | PubMed 40769301 |
| แยกชนิด (ตารางจาก university page, แหล่งเดียว) | protan ~1.3% ชาย, deutan ~1.2% ชาย, tritan ~0.01% ชาย | mun.ca (ไม่ใช่ตัวเลขมาตรฐาน) |
| tritan | ไม่ผูกกับเพศ เกิดเท่าๆ กัน | แหล่งทางการแพทย์ทั่วไป |
| ไทย | สื่อสุขภาพอ้าง 7% ของประชากร/ชาย 7% หญิง 1% **เป็นคำให้สัมภาษณ์ ไม่ใช่งานวิจัยที่อ้างอิงได้** (ยืนยันได้แค่ว่าชายมากกว่าหญิงมาก) | mgronline, Thairath; งาน ม.ธรรมศาสตร์ (Ishihara 24 plates เด็กนักเรียนปทุมธานี) ใน ThaiJo |
| Okabe-Ito (8 สี, colour-blind safe) | #000000, #E69F00, #56B4E9, #009E73, #F0E442, #0072B2, #D55E00, #CC79A7 | Okabe & Ito; Wong 2011 (Nature Methods) |
| Paul Tol | bright 7, vibrant 7, muted 9 สีปลอดภัย; **ห้าม interpolate / ห้ามผสมระหว่าง scheme**; pale/dark ใช้เป็นพื้นหลังข้อความ | Tol, SRON/EPS/TN/09-002 v3.2 (2021) |
| link ในเนื้อความต่างด้วยสี | ≥ 3:1 กับข้อความรอบ (WCAG G183) หรือขีดเส้นใต้ | W3C Understanding 1.4.1 |

contrast ของ Okabe-Ito บนขาว (คำนวณเอง สูตร WCAG): ดำ 21:1, blue #0072B2 5.19, vermillion #D55E00 3.87, green #009E73 3.42, purple #CC79A7 3.06, sky #56B4E9 2.31, orange #E69F00 2.25, yellow #F0E442 1.32 ดังนั้น "ปลอดภัยสำหรับ CVD" ไม่เท่ากับ "ผ่าน 3:1 บนพื้นขาว" ต้องตรวจแยก (เส้นกราฟ/จุดที่ต้องผ่าน 1.4.11 ให้ใช้ขอบเข้มหรือสีที่เข้มกว่า)

## วิธีนำไปใช้ใน UI
1. **สัญญาณสองชั้น:** สถานะ success/warning/error ต้องมี icon + ข้อความ + สี (success = วงกลมติ๊กถูก, error = สามเหลี่ยม/แปดเหลี่ยมมี !/X) ใช้ "รูปทรงต่างกัน" ไม่ใช่แค่ icon เดียวกันคนละสี (Apple: ตัวอย่าง checkmark เขียว vs octagon แดง)
2. **ฟอร์ม:** ช่อง error ต้องมีข้อความ + icon ไม่ใช่แค่ขอบแดง; ช่องบังคับใช้ข้อความ "(บังคับ)" หรือ "(ไม่บังคับ)" ไม่ใช่ดอกจันแดงอย่างเดียว (W3C failure F81)
3. **กราฟ/แผนภูมิ:** label ตรงที่ข้อมูล (direct labelling) แทน legend ที่ต้องจับคู่สี; เส้นหลายเส้นให้ต่าง marker/dash/ตำแหน่ง; แท่ง/พื้นที่ใช้ pattern หรือเส้นขอบแยก; ใช้ Okabe-Ito หรือ Tol bright/muted สำหรับ categorical; จำกัดจำนวนหมวดที่แยกด้วยสีล้วน (Okabe-Ito มี 8 รวมดำ)
4. **ต่างกันที่ lightness:** เลือกสีคู่ให้ lightness ต่างกันชัด (แดงเข้ม vs เขียวอ่อน) แล้วตรวจด้วย grayscale; heatmap/sequential ใช้ colormap ที่ lightness ไล่ระดับ (เช่น viridis) ไม่ใช้ rainbow หรือ red-green diverging
5. **Link/ปุ่ม/tab ที่เลือก:** ขีดเส้นใต้, ตัวหนา, เส้นขอบ, ตำแหน่ง หรือ checkmark คู่กับสี active
6. **หลีกเลี่ยงคู่เสี่ยง:** แดง/เขียว, เขียว/น้ำตาล, เขียว/ส้ม, น้ำเงิน/ม่วง, ชมพู/เทา ที่ lightness ใกล้กัน; ถ้าต้องใช้ ให้เปลี่ยน lightness หรือเปลี่ยนเฉดไปทาง น้ำเงิน-ส้ม (คู่ที่ protan/deutan แยกได้ดี)
7. **ตัวจำลอง (ทดสอบก่อนส่งงาน):**
   - Chrome/Edge DevTools: Rendering tab > Emulate vision deficiencies (blurred vision, protanopia, deuteranopia, tritanopia, achromatopsia) ใช้ SVG color matrix ตาม Machado, Oliveira & Fernandes (2009)
   - Puppeteer `page.emulateVisionDeficiency(type)` ใส่ใน visual regression ได้
   - โมเดลต้นแบบ dichromat: Viénot, Brettel & Mollon (1999)
   - ตัวจำลองเป็น **การประมาณ** ใช้หา "จุดที่แยกไม่ออก" ไม่ใช่การรับรองว่าคนจริงเห็นแบบนั้น (anomalous trichromacy ต่างกันตามระดับ) ทดสอบ grayscale ควบคู่ด้วย
8. **mobile:** iOS มีการตั้งค่า "Differentiate Without Color" ให้ app อ่านค่าแล้วเพิ่ม shape/label; Android มีโหมด color correction ระดับระบบ (ผู้ใช้เปิดเอง ไม่ใช่ข้ออ้างให้ไม่ออกแบบ) อย่าสร้าง "color blind mode" แยกแทนการออกแบบให้ถูกตั้งแต่ต้น

## ตัวอย่างโค้ด
```css
/* token สถานะ: สี + icon + ข้อความ เสมอ */
:root {
  --cb-blue: #0072B2;   /* 5.19:1 บนขาว */
  --cb-verm: #D55E00;   /* 3.87:1 */
  --cb-green: #009E73;  /* 3.42:1 */
}
.status { display: inline-flex; gap: 6px; align-items: center; }
.status--error  { color: #8c1d18; }
.status--error::before  { content: "!"; /* หรือ SVG สามเหลี่ยม */ }
.status--ok::before { content: "✓"; }
/* เส้นกราฟ: ต่าง dash ด้วย */
.line-a { stroke: var(--cb-blue); }
.line-b { stroke: var(--cb-verm); stroke-dasharray: 6 4; }
```
```js
// ทดสอบอัตโนมัติ (Puppeteer)
await page.emulateVisionDeficiency('deuteranopia');
await page.screenshot({ path: 'deutan.png' });
```
```html
<!-- ช่องบังคับ: ข้อความ ไม่ใช่สีอย่างเดียว -->
<label for="e">อีเมล (บังคับ)</label>
```

## ข้อควรระวังและ myth
- Myth: "ตาบอดสีเห็นเป็นขาวดำ" ผิด; ส่วนใหญ่เป็น red-green deficiency เห็นสีอื่นได้ achromatopsia หายากมาก
- Myth: "ใช้ palette colour-blind safe แล้วจบ" ไม่จริง ยังต้องมี label/shape และต้องผ่าน contrast; Okabe-Ito เหลือง/ส้ม/ฟ้าบนขาวตก 3:1
- Myth: "8% ของทุกคน" ผิด: สูงสุด ~8% ของ**ผู้ชายเชื้อสายยุโรป** ตัวเลขกลุ่มอื่นและเด็กต่ำกว่า (แหล่งขัดกัน ให้ใช้เป็นช่วง ~4–8% ในชาย)
- ตัวเลขไทย 7% มาจากสื่อ ไม่ควรอ้างเป็นสถิติทางการ
- ตัวจำลองไม่ใช่ความจริง 100% และเครื่องมือคนละตัวให้สีต่างกันเล็กน้อย
- สีเดียวต่อความหมายที่ยังจำเป็น (แดง = เตือน) ใช้ได้ ตราบใดที่มีสัญญาณอื่นคู่
- ขัดกันเล็กน้อย: ข้อแนะนำ "ใช้ viridis แทน rainbow" เป็นแนวปฏิบัติด้านการสร้างภาพข้อมูล ไม่ใช่ข้อบังคับ WCAG
- dark mode เปลี่ยนความสว่างของสี ต้องตรวจตัวจำลองซ้ำทั้งสองโหมด

## เกี่ยวข้องกับ
`contrast-wcag`, `color-theory-ui`, `dark-mode`, `data-tables-dashboards`, `gestalt-principles`, `visual-hierarchy`, `validation-errors` (ยังไม่มีโน้ต), `accessibility-foundations` (ยังไม่มีโน้ต)

## แหล่งอ้างอิง
เข้าถึงทั้งหมดวันที่ 2026-12-13
1. W3C WAI, "Understanding SC 1.4.1: Use of Color (Level A)", WCAG 2.2, https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (ปฐมภูมิ)
2. Okabe, M. & Ito, K., "Color Universal Design" palette; สรุปค่าโดย Siegal Lab NYU, https://siegal.bio.nyu.edu/color-palette/ ; Wong, B. (2011) Nature Methods, "Color blindness" (ปฐมภูมิ/รอง)
3. Tol, P. (2021), "Colour Schemes", SRON/EPS/TN/09-002 v3.2, https://personal.sron.nl/~pault/data/colourschemes.pdf (ปฐมภูมิ; อ่านผ่านสรุป khroma https://cran.r-project.org/web/packages/khroma/vignettes/tol.html และ USGS https://waterdata.usgs.gov/blog/tolcolors)
4. Birch, J. (2012), "Worldwide prevalence of red-green color deficiency", J Opt Soc Am A, https://pubmed.ncbi.nlm.nih.gov/22472762/ (ปฐมภูมิ)
5. Nature Eye (2009), review ความชุก CVD, https://www.nature.com/articles/eye2009251
6. "Global Prevalence of Congenital Color Vision Deficiency among Children and Adolescents, 1932-2022" (2025), https://pubmed.ncbi.nlm.nih.gov/40769301/
7. Viénot, Brettel & Mollon (1999), "Digital video colourmaps for checking the legibility of displays by dichromats", Color Research & Application 24:243–252 (ปฐมภูมิ)
8. Chrome for Developers, "Simulating color vision deficiencies in the Blink Renderer", https://developer.chrome.com/docs/chromium/cvd ; และ Microsoft Edge DevTools "Emulate vision deficiencies", https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/accessibility/emulate-vision-deficiencies
9. Apple, Human Interface Guidelines: Color, https://developer.apple.com/design/human-interface-guidelines/color ; App Store Connect Help "Differentiate without color alone", https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria
10. Smashing Magazine (2024), "A Practical Guide To Designing For Colorblind People", https://smashingmagazine.com/2024/02/designing-for-colorblindness
11. MDN, "Use of color", https://developer.mozilla.org/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Use_of_color
12. แหล่งไทย: ราชวิทยาลัยจักษุแพทย์ฯ ผ่านสื่อ (MGR Online https://mgronline.com/qol/detail/9510000035450, Thairath https://www.thairath.co.th/lifestyle/health-and-beauty/2175343) และงานวิจัยความชุกตาบอดสีแดงเขียวเด็กนักเรียน จ.ปทุมธานี, Eye Sea (ThaiJo) https://he01.tci-thaijo.org/index.php/eyesea/article/view/47573 (ดึงได้แค่บทคัดย่อบางส่วน ไม่มีตัวเลขผล)
