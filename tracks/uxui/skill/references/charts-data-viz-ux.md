# กราฟและ data visualization สำหรับ UI
> เลือกกราฟจาก "คำถามที่ผู้ใช้ต้องตอบ" แล้วใช้ position/length เป็นหลัก, ใช้สีตามชนิดข้อมูล (category = hue, ลำดับ = lightness, ขั้วบวกลบ = diverging), label ที่ตัวข้อมูลแทน legend, และให้ตัวเลขเดียวกันเข้าถึงได้ในรูปข้อความ/ตาราง

ขอบเขต: โน้ตนี้เจาะ "เลือกชนิด, สี, label, a11y" ของกราฟ ส่วน dashboard/KPI/ตาราง อยู่ใน `data-tables-dashboards.md` (ไม่เขียนซ้ำ)

## หลักการ
- **เริ่มจากเป้าหมาย ไม่ใช่จากชนิดกราฟ**: NN/g บอกให้นิยามก่อนว่าอยากให้คนดูเข้าใจหรือทำอะไร แล้วค่อยเลือกกราฟ; ไม่แสดงตัวเลขเดี่ยวๆ ให้เทียบกับค่าอื่นเสมอ (ช่วงก่อน, เป้า, กลุ่มอื่น)
- **ลำดับความแม่นของการรับรู้ (Cleveland & McGill 1984)**: ตำแหน่งบนสเกลร่วม → ตำแหน่งต่างสเกล → length/direction/angle → area → volume/curvature → shading/ความอิ่มสี. ดังนั้น "ค่าที่ต้องเทียบกัน" ควรเข้ารหัสด้วย position/length ก่อน ส่วนสีใช้แยกกลุ่มหรือเน้น ไม่ใช้บอกปริมาณละเอียด
- **งานวิจัยตามมาสนับสนุนส่วนใหญ่**: Heer & Bostock (2010, CHI) ทำซ้ำบน Mechanical Turk ได้ผลสอดคล้อง และพบว่า rectangular area แม่นพอๆ กับ circular area โดยเฉลี่ย (ดึงเลข error จากฉบับเต็มไม่สำเร็จ เพราะ PDF อ่านไม่ได้)
- **สีมี 3 บทบาท** (Datawrapper): categorical = hue ต่างกัน (ไม่มีลำดับ), sequential = ไล่เฉดทางเดียวจากน้อยไปมาก, diverging = สองทิศจากจุดกลาง (บวก/ลบ, เกิน/ขาดเป้า) เลือกให้ตรงชนิดข้อมูล
- **Label ที่ตัวข้อมูลลดภาระ lookup**: legend บังคับให้สายตาเดินกลับไปกลับมา และใช้ไม่ได้เมื่อตาบอดสีหรือพิมพ์ขาวดำ (EU Data Visualisation Guide); direct label เป็น default ของ line/pie/donut บน desktop ใน Datawrapper
- **กราฟคือ non-text content**: ต้องมี text alternative สองชั้น (สั้น + ยาว) และ "ค่า" ควรอยู่ในรูปตารางหรือข้อความที่เทียบเท่า (WCAG 1.1.1, W3C WAI)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| ลำดับงานรับรู้ | position (ร่วมสเกล) > position (ต่างสเกล) > length/direction/angle > area > volume > shading/saturation | Cleveland & McGill 1984 |
| error ของ length เทียบ position | length ผิดมากกว่า position ราว 40–250% ในการทดลองเดิม | Cleveland & McGill 1984 (ผ่านผลสรุป ไม่ได้อ่านตารางต้นฉบับ) |
| กราฟที่ NN/g ให้เลี่ยง | pie, bubble, mosaic, waffle, Sankey, dendrogram, stacked area (ต้องอ่าน angle/area/volume); stacked bar ก็ให้เลี่ยง เพราะไม่มี baseline ร่วม | NN/g |
| line chart | ใส่ marker ให้เห็นจุดวัดจริง; scatter ไม่ต้องต่อเส้น | NN/g |
| แท่งที่ label ยาว | ใช้ horizontal bar ไม่ต้องย่อ/หมุนข้อความ | NN/g |
| ป้ายแกนเวลา | 5–10 ป้าย; ช่วงเกินทศวรรษ ป้ายทุก 2 หรือ 5 ปี; จุดข้อมูลหนาแน่น label เฉพาะต้น/ท้าย/สูงสุด/ต่ำสุด | EU Data Visualisation Guide |
| จำนวนคลาส ColorBrewer | รองรับสูงสุด 12 คลาส แต่หลายชุด sequential จบที่ 9; qualitative บางชุดจบ 8 หรือ 12 | Harrower & Brewer 2003 |
| contrast ของส่วนสำคัญในกราฟ | เส้น/แท่ง/จุดที่จำเป็นต่อความเข้าใจ ≥ **3:1** กับสีที่ติดกัน (2.999 ไม่ผ่าน); ข้อความในกราฟ 4.5:1; gradient วัดจุดต่ำสุด | WCAG 1.4.11, 1.4.3 |
| ปลอดภัยต่อ CVD ≠ ผ่าน 3:1 | Okabe-Ito บนขาว: เหลือง 1.32, ส้ม 2.25, ฟ้า 2.31 ไม่ผ่าน (ค่าที่คำนวณไว้แล้วใน `color-blindness.md`) | คำนวณเองตามสูตร WCAG |
| Chartability | 7 หลัก (POUR + Compromising/Assistive/Flexible), 50 heuristics, shortlist 14 ข้อใช้ ~20–40 นาที | Chartability (Frank Elavsky) |

**ที่แหล่งขัดกันหรือไม่ตรงกัน**
- Datawrapper บอกให้ hue มี lightness ต่างกันเพื่อให้พออ่านได้ใน greyscale และช่วยตาบอดสี แต่ไม่ระบุจำนวนสูงสุดของ categorical; บล็อกกองทัพเรือไทยแนะ "ไม่เกิน 3 สีต่อกราฟ" ซึ่งเป็นความเห็นบล็อก ไม่มีงานวิจัยรองรับ ใช้เป็นแนวทางว่า "สีน้อยกว่าชัดกว่า" ไม่ใช่เพดานตายตัว
- BDI (ไทย) บอกว่าผู้บริหารมักเหมาะกับ pie ที่เข้าใจเร็ว ขณะที่ NN/g ให้เลี่ยง pie; ประนีประนอม: pie ใช้ได้เมื่อส่วนรวม 100%, น้อยหมวด และมี label ค่าเขียนกำกับ ไม่ต้องพึ่งการเทียบมุม
- "กราฟที่มี data point > 5–6 ควรมีตารางแทน desc ยาว" มาจากบทความ practitioner (ไม่ใช่ spec) ใช้เป็น rule of thumb

## วิธีนำไปใช้ใน UI
**1. เลือกชนิดกราฟตามคำถาม**
| คำถามผู้ใช้ | ใช้ | หมายเหตุ |
|---|---|---|
| ใครมากกว่า/น้อยกว่า | bar (แนวนอนถ้าชื่อยาว), เรียงตามค่า, แกนเริ่ม 0 | อ่านด้วย length จึงห้ามตัดแกน |
| เปลี่ยนแปลงตามเวลา | line + marker | หลายเส้น ≤ ~4–5 แล้วใช้ direct label; เกินนั้น small multiples หรือเน้น 1 เส้น เทาที่เหลือ |
| สองตัวแปรสัมพันธ์กันไหม | scatter ไม่ต่อเส้น | ข้อมูลหนาแน่นให้ลด opacity/aggregate |
| การกระจาย | histogram, boxplot | BDI |
| ค่าเทียบเป้า/ก่อนหน้า | bar + เส้นอ้างอิง, หรือแท่งส่วนต่างอย่างเดียว | NN/g: ถ้าจุดประสงค์คือส่วนต่าง ให้แสดงส่วนต่าง |
| สัดส่วนรวม 100% | แท่งเดียว/ตัวเลข %, pie ได้เมื่อ ≤ 3–4 ส่วน | pie เมื่อค่าบวกกันไม่ได้ (เช่น ค่าเฉลี่ย) ห้ามใช้ (BDI) |
| ค่าสองมิติตามหมวดมีลำดับ | heatmap + ตัวเลขในช่อง | สีเป็น sequential ไม่ใช่ rainbow |
| ต้องอ่านค่าจริงแม่นๆ | ตาราง (ตารางให้ค่า กราฟให้รูปแบบ) | ดู `data-tables-dashboards.md` |
- ใช้ stacked bar เฉพาะเมื่อแค่ "รวม" และ "ชั้นล่างสุด" สำคัญ ที่เหลือแยกเป็นหลายกราฟ (NN/g)
- ใช้ **area/ขนาดวงกลมเป็นตัวเข้ารหัสรอง** เท่านั้น ห้ามให้ผู้ใช้ต้องเทียบ bubble เพื่อตัดสินใจหลัก

**2. สี**
- **Categorical**: hue ต่างกันและ **lightness ต่างกัน** ด้วย; จำกัดจำนวน (Okabe-Ito 8 รวมดำ, Tol bright/vibrant 7, muted 9); ห้าม interpolate Tol discrete และห้ามผสมคนละ scheme; ถ้าเกิน ~6 ให้เปลี่ยนเป็น small multiples, เน้นแค่บางกลุ่ม หรือรวมกลุ่ม "อื่นๆ" เป็นเทา
- **Sequential**: เฉดเดียว (หรือสองเฉดนุ่ม) ไล่ lightness ทางเดียว มืด = มาก (บนพื้นขาว) ใช้ชุดที่ออกแบบแล้ว (ColorBrewer, Tol YlOrBr/iridescent) ไม่ใช่ rainbow; Tol จัด rainbow เป็นทางเลือกสุดท้าย
- **Diverging**: จุดกลางสว่างเป็นกลาง = ค่าอ้างอิงที่มีความหมาย (0, เป้า) สองฝั่งต่าง hue ห้ามใช้เมื่อไม่มีจุดกลางจริง
- **เน้นด้วยสีเดียว**: เทาทุกอย่าง แล้วใส่สี accent กับสิ่งที่เรื่องราวต้องการ (เช่น แท่งที่ผิดเป้า)
- **สีสื่อความหมายต้องมีตัวช่วย**: label/ตัวเลข/marker/dash/pattern (WCAG 1.4.1; ความต่างของ lightness นับเป็นตัวช่วยได้ถ้า ≥ 3:1 แต่ถ้าความหมายคือ "ถูก/ผิด" ต้องมีตัวบ่งชี้เพิ่ม)
- สีสถานะ (เขียว/แดง) ในกราฟใช้ semantic token ชุดเดียวกับระบบ ไม่ปนกับสี category

**3. Label แทน legend**
- ปลายเส้น line: ชื่อ series ที่ปลายขวา สีเดียวกับเส้น (หรือเทาเข้มถ้าสีไม่ผ่าน 4.5:1 สำหรับตัวอักษร) แล้วใช้ marker/dash ต่างกันกำกับ
- แท่ง: ค่าตัวเลขที่ปลายแท่ง ชื่อหมวดที่แกนเลย ไม่ต้องมี legend
- ป้ายชนกัน: label เฉพาะต้น/ท้าย/สูง-ต่ำ (EU guide), ขยับป้ายด้วย leader line, หรือถอยไปใช้ legend ที่วางใกล้กราฟ (Datawrapper: มีหลายหมวด/ชื่อยาวใช้ color key ดีกว่า)
- มือถือ: ที่แคบเกินให้ย้าย key ไปไว้เหนือกราฟ (Datawrapper ทำแบบนี้บน mobile)
- ชื่อกราฟเป็น "ข้อสรุป" ("ยอดขายตกหลังเดือน มิ.ย.") ไม่ใช่แค่ชื่อตัวแปร; ใส่หน่วยและช่วงเวลา; annotation บอกเหตุการณ์ที่อธิบายจุดผิดปกติ

**4. Accessibility**
- **ชั้น 1: ชื่อสั้น** `role="img"` + `aria-label`/`<title>` บอกชนิดและเรื่องของกราฟ (W3C ยกตัวอย่าง "Bar chart showing monthly and total visitors for the first quarter 2025 for sites 1 to 3")
- **ชั้น 2: คำอธิบายยาว** บอกชนิดกราฟ แนวโน้ม ค่าสำคัญ และนัยยะ (WCAG 1.1.1) ต้องตรงกับที่กราฟแสดง (F67); ใส่ในหน้าเป็น `<figure role="group">` + `<figcaption>` ที่มีหัวข้อ/ตารางได้
- **ตารางข้อมูล**: ให้ตารางเทียบเท่าในหน้า (หรือปุ่ม "ดูเป็นตาราง") เพราะ `aria-describedby` ทำให้โครงสร้างตารางหาย ใช้ได้กับข้อความล้วนเท่านั้น
- **Interactive**: tooltip/hover ต้องเกิดตอน focus ด้วยและอยู่จนกว่าจะปิด; ทุกจุดที่กดได้เข้าถึงด้วยคีย์บอร์ด; focus เห็นชัด; ข้อมูลใน tooltip ต้องมีที่อื่นด้วย
- **Contrast**: ส่วนที่จำเป็นต่อความเข้าใจ ≥ 3:1 (1.4.11); ถ้ามี label+ค่าครบ ชิ้นส่วนกราฟอาจไม่ต้องผ่าน แต่ต้องมีข้อความเทียบเท่าจริง (ตัวอย่าง pie ใน Understanding 1.4.11)
- **Dark mode / high contrast**: นิยามสีกราฟเป็น token สองชุด วัด 3:1 ใหม่บนพื้นมืด; ใช้ `currentColor`/system color ใน `forced-colors`
- ทดสอบ: Chartability shortlist 14 ข้อ, Emulate vision deficiencies + grayscale, ใช้คีย์บอร์ดอย่างเดียวไล่ทั้งกราฟ, อ่านด้วย screen reader ว่าพูดข้อสรุปได้โดยไม่ต้องเห็นภาพ

## ตัวอย่างโค้ด
```html
<figure role="group" aria-labelledby="c1-cap">
  <svg role="img" aria-labelledby="c1-t c1-d" viewBox="0 0 640 320">
    <title id="c1-t">กราฟเส้น ยอดผู้ใช้รายสัปดาห์ ก.ย.–พ.ย. 2026</title>
    <desc id="c1-d">เว็บเพิ่มจาก 1,200 เป็น 2,100 แอปเพิ่มจาก 800 เป็น 900 ตารางเต็มอยู่ใต้กราฟ</desc>
    <!-- เส้น + ป้ายชื่อที่ปลายเส้น -->
    <path d="..." stroke="var(--c-web)" fill="none" stroke-width="2"/>
    <text x="548" y="48" fill="var(--text)">เว็บ 2,100</text>
  </svg>
  <figcaption id="c1-cap">ยอดผู้ใช้รายสัปดาห์: เว็บโตเร็วกว่าแอป
    <details><summary>ดูเป็นตาราง</summary><table>...</table></details>
  </figcaption>
</figure>
```
```css
:root { --c-web:#0072B2; --c-app:#D55E00; }   /* ตรวจ 3:1 บนพื้นจริงทุกคู่ */
@media (prefers-color-scheme: dark) { :root { --c-web:#56B4E9; --c-app:#E69F00; } }
@media (forced-colors: active) { .bar { forced-color-adjust: auto; stroke: CanvasText; } }
```

## ข้อควรระวังและ myth
- **"ห้ามใช้ pie เด็ดขาด"**: NN/g บอกให้เลี่ยงเมื่อ bar ตอบได้ ไม่ใช่ห้ามสนิท; WCAG 1.4.11 ก็มีตัวอย่าง pie ที่ผ่านเมื่อมีป้ายและค่า
- **"Cleveland-McGill พิสูจน์ว่า bar ดีกว่าเสมอ"**: เป็นการจัดอันดับงานรับรู้ระดับพื้นฐาน (บางงานวิจัยที่ทดสอบซ้ำหาอันดับ length ต่างไป เป็นกรณีเดียว) ใช้เป็น default ไม่ใช่กฎตายตัว
- **"ใช้ palette ปลอดภัยต่อตาบอดสีแล้วจบ"**: ยังต้องผ่าน contrast และมี label/shape (ดู `color-blindness.md`)
- **Rainbow/jet เป็น sequential**: lightness ไม่เป็นลำดับ ทำให้เห็นขอบปลอมและอ่านในขาวดำไม่ได้
- **แกน bar ไม่เริ่ม 0**: บิดความยาว (BDI ก็เตือน) line chart ตัดแกนได้ถ้าบอกชัด
- **Dual axis**: ผู้ใช้เชื่อมความสัมพันธ์ที่ไม่มีจริงได้ง่าย เลี่ยง ใช้สองกราฟซ้อนแนวตั้งแทน (ข้อสรุปของฉัน ไม่ได้ยืนยันด้วยแหล่งในรอบนี้)
- **Animation เปลี่ยนค่า**: เคารพ `prefers-reduced-motion`
- **ข้อจำกัดของการค้นคว้า**: ไม่พบงานวิจัยไทยเชิงประจักษ์เรื่องประสิทธิภาพชนิดกราฟ (แหล่งไทยเป็นบทความแนวปฏิบัติ); เข้าหน้า Tol ตรง (personal.sron.nl) ไม่ได้ในเซสชันนี้ ใช้ผ่านสรุป secondary

## เกี่ยวข้องกับ
`data-tables-dashboards`, `color-blindness`, `color-theory-ui`, `contrast-wcag`, `color-palette-building`, `dark-mode`, `accessibility-foundations`, `screen-readers-aria`, `visual-hierarchy`, `design-tokens-systems`

## แหล่งอ้างอิง
เข้าถึงวันที่ 2026-12-14 (ปฐมภูมิ = P)
1. (P) Cleveland, W. S. & McGill, R. (1984), "Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods", JASA 79(387):531–554 — https://math.pku.edu.cn/teachers/xirb/Courses/biostatistics/Biostatistics2016/GraphicalPerception_Jasa1984.pdf (อ่านผ่านผลค้นหา)
2. (P) Heer, J. & Bostock, M. (2010), "Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design", CHI 2010, pp. 203–212 — https://vis.stanford.edu/files/2010-MTurk-CHI.pdf (ดึงเนื้อหาไม่ได้ ใช้ abstract จากผลค้นหา)
3. Nielsen Norman Group, "Choosing Chart Types: Consider Context" — https://www.nngroup.com/articles/choosing-chart-types/
4. (P) W3C WAI, "Complex Images" (Images Tutorial) — https://www.w3.org/WAI/tutorials/images/complex/
5. (P) W3C, "Understanding SC 1.4.11 Non-text Contrast", WCAG 2.2 — https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
6. (P) W3C, "Understanding SC 1.4.1 Use of Color", WCAG 2.2 — https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
7. (P) W3C, "Understanding SC 1.1.1 Non-text Content", WCAG 2.2 — https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
8. Datawrapper, "Which color scale to use in data vis" — https://www.datawrapper.de/blog/which-color-scale-to-use-in-data-vis/
9. Publications Office of the EU, "Data Visualisation Guide: Labels and marks" — https://data.europa.eu/apps/data-visualisation-guide/labels-and-marks
10. Datawrapper docs/blog เรื่อง direct labels (line/stacked column) — https://www.datawrapper.de/docs/how-to-create-a-line-chart (อ่านผ่านผลค้นหา)
11. Elavsky, F., Bennett, C. & Moritz, D., Chartability — https://chartability.fizz.studio/
12. Harrower, M. & Brewer, C. (2003), "ColorBrewer.org: An Online Tool for Selecting Colour Schemes for Maps", The Cartographic Journal — https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf (อ่านผ่านผลค้นหา)
13. Tol, P., "Colour Schemes" (SRON) — https://personal.sron.nl/~pault/ (อ่านผ่านสรุป khroma/USGS)
14. (ไทย) Big Data Institute, "เลือกแผนภาพอย่างไรสำหรับการทำ Data Visualization" — https://bdi.or.th/big-data-101/picking-chart-for-data-visualization/
15. (ไทย) กองทัพเรือ (oncblog.navy.mi.th), "ตอนที่ 4: ศิลปะการเลือกกราฟ" — https://oncblog.navy.mi.th/ep4-data-driven-graph/ (อ่านผ่านผลค้นหา; ความเห็นบล็อก)
16. Practitioner: mgifford/accessibility-skills charts-graphs — https://github.com/mgifford/accessibility-skills/blob/main/skills/charts-graphs/SKILL.md (รอง ใช้กับกฎ "5–6 จุด → ตาราง" เท่านั้น)
