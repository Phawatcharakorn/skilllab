# ตารางข้อมูลและ Dashboard
> ตารางมีไว้ให้ค้นหา เปรียบเทียบ และลงมือทำกับ record ส่วน dashboard มีไว้ให้เห็นสถานะภายในแวบเดียว: ตัวเลขชิดขวา + tabular-nums, sort/filter แยกกัน, ปรับ density ได้, KPI ต้องมีบริบท, เลือกกราฟตามความแม่นของการรับรู้

## หลักการ
- **ตาราง = งาน 4 อย่าง** (NN/g): หา record ที่ตรงเงื่อนไข, เทียบข้อมูล, ดู/แก้ record เดียว, ทำ action กับ record ออกแบบจากงานที่ผู้ใช้ทำ ไม่ใช่จากฟิลด์ที่มีใน database
- **Sort ≠ Filter ≠ Hide**: sort คือเปลี่ยนลำดับ, filter คือเปลี่ยนว่าใครอยู่ในชุด (NN/g แยกสองอย่างนี้ และให้ filter "discoverable, quick, powerful" พร้อมบอกชัดว่ากำลังกรองอยู่)
- **คอลัมน์แรกต้องอ่านออกว่าเป็นอะไร** (ชื่อ/ชื่อรายการ ไม่ใช่ ID ที่ระบบสร้าง) และเรียงคอลัมน์ตามความสำคัญต่อผู้ใช้ จัดคอลัมน์ที่เกี่ยวกันไว้ติดกัน (NN/g)
- **ตารางให้ค่าที่แม่น กราฟให้รูปแบบ**: ถ้าผู้ใช้ต้องอ่านค่าจริงใช้ตาราง ถ้าต้องเห็นแนวโน้ม/การกระจายใช้กราฟ (Pencil & Paper, แหล่งรอง)
- **Dashboard = เครื่องมือ monitor** ไม่ใช่เครื่องมือ explore: Few นิยามว่าเป็นการแสดงข้อมูลสำคัญที่สุดเพื่อบรรลุเป้าหมาย ให้เห็นบนหน้าจอเดียวและอ่านได้ในแวบเดียว NN/g ก็ว่าเป้าหมายไม่ใช่การสำรวจ
- **เลือกกราฟตามการรับรู้**: Cleveland & McGill (1984) จัดอันดับงานรับรู้ที่แม่นที่สุดไปน้อยสุด: position บน scale เดียวกัน → position คนละ scale → length/direction/angle → area → volume/curvature → shading/color saturation จึงใช้ bar/line/dot (position/length) เป็นค่าเริ่มต้น

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| ตัวเลขเชิงปริมาณ (จำนวนเงิน, count, %) | ชิดขวา และหัวคอลัมน์ชิดขวาตาม | Pencil & Paper (แหล่งรอง) |
| "ตัวเลขเชิงคุณภาพ" (วันที่, รหัสไปรษณีย์, เบอร์โทร, ID) | ชิดซ้ายได้ เพราะเป็น label ไม่ได้เอามาเทียบขนาด | Pencil & Paper |
| ตัวเลขหลักเท่ากัน | `font-variant-numeric: tabular-nums` (OpenType `tnum`) | MDN |
| Row height (density) | Condensed 40 / Regular 48 / Relaxed 56 px | Pencil & Paper (ตัวอย่างหนึ่ง ไม่ใช่มาตรฐาน) |
| เป้ากดในตารางบนจอสัมผัส | ≥ 44×44 px (Apple) / ขั้นต่ำ WCAG 2.5.8 = 24 px | ดู `fitts-law.md` |
| Sort state | `aria-sort="ascending"` / `"descending"` บน `th` ของคอลัมน์ที่ sort อยู่เท่านั้น | APG sortable table |
| Data grid keyboard | ลูกศรเลื่อนทีละเซลล์ไม่ wrap, Home/End ต้น/ท้ายแถว, Ctrl+Home/End ต้น/ท้าย grid, Enter/F2 เข้าเซลล์, Esc ออก | APG grid |
| ความเสี่ยงของสีเข้ารหัสค่า | อย่าใช้สีบอกขนาด เพราะคนไม่รับรู้สีเป็นลำดับ ใช้สีเป็น cue รองและจับคู่กับ shape | NN/g dashboards |

**ที่ยืนยันไม่ได้ / ขัดกัน**
- NN/g บทความ data tables **ไม่ได้พูดเรื่อง alignment, density, pagination** กฎ "ชิดขวา" และตัวเลข 40/48/56 มาจากแหล่งรองและเป็นแนวปฏิบัติ ไม่ใช่ผลวิจัยหรือ spec
- ค่า row height ต่างกันตามแต่ละ design system อย่าถือ 40/48/56 เป็นมาตรฐานกลาง ถ้าโปรเจกต์มี design system ให้ใช้ของโปรเจกต์
- ไม่พบแหล่งภาษาไทยที่พูดเรื่องนี้โดยตรง (ค้นแล้ว) กฎของ Thai typography ใช้ตาม `thai-typography.md`
- ไม่ได้ยืนยันว่าฟอนต์ IBM Plex Sans Thai มี `tnum` ครบ ให้ทดสอบ: ถ้าตัวเลขยังไม่กว้างเท่ากัน ให้ใช้ฟอนต์เฉพาะตัวเลข (เช่น IBM Plex Mono) หรือฟอนต์ที่มี `tnum` ตามที่ MDN ระบุว่าต้องมี feature ใน font

## วิธีนำไปใช้ใน UI
### ตาราง (web)
1. ใช้ `<table>` จริง: `<caption>`, `<th scope="col">` / `scope="row"`, `<thead>`/`<tbody>` (WCAG 1.3.1 level A; W3C WAI Tables) ห้ามใช้ตารางจัด layout และห้ามใช้ `<pre>`/space จัดตาราง (failure F48, F34)
2. คอลัมน์ตัวเลข: `text-align: right` ทั้ง `th` และ `td` + `tabular-nums` + จำนวนทศนิยมเท่ากันทั้งคอลัมน์ หน่วยไว้ที่หัวคอลัมน์ ไม่ซ้ำทุกเซลล์
3. Sort: ครอบข้อความหัวคอลัมน์ด้วย `<button>` (keyboard ได้เอง), ตั้ง `aria-sort` เฉพาะคอลัมน์ที่ sort, ไอคอนลูกศรใส่ `aria-hidden="true"`, ไอคอน "sort ได้แต่ยังไม่ sort" ต้องรูปทรงต่างจากลูกศรทิศ (ไม่ใช่ต่างแค่สี), คำอธิบายพฤติกรรม sort ใส่ครั้งเดียวใน caption (ซ่อนด้วย visually-hidden) ไม่ใส่ซ้ำทุกปุ่ม
4. Sort default ให้เข้ากับงาน (ล่าสุดก่อน หรือที่ต้องจัดการก่อน) และ sort ต้องเสถียร (ค่าเท่ากันคงลำดับเดิม)
5. Filter: วาง filter bar ที่เห็นตลอด มีป้ายบอก filter ที่ใช้อยู่ นับผลลัพธ์ ("แสดง 12 จาก 48 รายการ") และปุ่มล้างทั้งหมด ผล 0 รายการ = empty state ที่บอกว่าไม่เจอเพราะ filter ไหน
6. Density: ให้สลับ 2–3 ระดับด้วยปุ่มนอกตาราง จำค่าที่เลือก (localStorage) และมีปุ่มกลับค่าเริ่มต้น (Pencil & Paper) ค่า default = regular
7. Header ติดบน (sticky) และคอลัมน์แรกติดซ้ายเมื่อเลื่อนแนวนอน (NN/g แนะนำ freeze header/first column) แถบ zebra/hover/เส้นช่วยให้ไม่หลงแถว
8. Bulk action: checkbox ต่อแถว + "เลือกทั้งหมด" ปุ่ม action โผล่เมื่อมีแถวที่เลือก (NN/g, Pencil & Paper) แก้ไข record เดียวใช้ side panel แทน modal เพราะ modal บังแถวข้างเคียง (NN/g)
9. ใช้ `role="grid"` เฉพาะตารางที่ต้องแก้ไข/โต้ตอบระดับเซลล์ ตารางอ่านอย่างเดียวใช้ `table` ธรรมดา ถ้าเป็น `<table>` อย่าเติม role ของ row/cell ซ้ำ (APG grid)

### มือถือ
- ตารางกว้างเลื่อนแนวนอนใน container ที่โฟกัสได้ (`tabindex="0"`, `role="region"`, `aria-label`) และตรึงคอลัมน์แรก หรือเปลี่ยนเป็น card list เมื่อผู้ใช้ไม่ต้องเทียบข้ามแถว (ถ้าแปลงเป็น card ต้องคงชื่อ field ต่อค่า)
- แถวที่กดได้ต้องสูง ≥ 44 px (อย่าใช้ density แบบ condensed บนจอสัมผัส)

### KPI card
- โครง: ป้ายชื่อ (เล็ก) → ค่า (ใหญ่ที่สุด, tabular-nums) → บริบท (เทียบช่วงก่อน/เป้าหมาย, ทิศทาง) ตัวเลขเปล่าๆ ไม่มีความหมาย (Pencil & Paper)
- แนวขึ้น/ลงต้องสื่อด้วยลูกศร/เครื่องหมาย + ข้อความ ไม่ใช่สีเขียว/แดงอย่างเดียว (WCAG 1.4.1) และ "ขึ้น = ดี" ไม่จริงเสมอ (เช่น error rate)
- วาง KPI สำคัญสุดที่มุมซ้ายบน (แหล่งรอง) 4–6 การ์ดต่อแถว เป็น heuristic ไม่มีงานวิจัยกำหนดจำนวน
- sparkline ใส่ได้เพื่อบอกแนวโน้ม แต่ไม่ใช่ที่อ่านค่า

### เลือกชนิดกราฟ
| ต้องการตอบ | ใช้ | เลี่ยง |
|---|---|---|
| เทียบค่าหมวดหมู่ | bar แนวนอน (เรียงตามค่า) | pie/donut |
| แนวโน้มตามเวลา | line | area ซ้อนหลายชั้น |
| ความสัมพันธ์ 2 ตัวแปร | scatter | 3D |
| ค่าเทียบเป้า | bar + เส้นเป้า / bullet graph (Few) | gauge/speedometer |
| ส่วนต่อทั้งหมด (2–3 ส่วน) | stacked bar เส้นเดียว หรือแค่ตัวเลข % | pie หลายชิ้น |
NN/g: pie, donut, gauge "should be avoided most of the time" ใน dashboard, treemap เหมาะกับการสำรวจ ไม่ใช่ dashboard ที่ต้องลงมือทำ, หลีกเลี่ยง 3D
กฎของกราฟ: แกน bar เริ่มที่ 0 (เพราะอ่านด้วย length), มีป้ายตรงเส้น/แท่งแทน legend ถ้าทำได้, ดูรายละเอียดสีกราฟใน skill `dataviz`

## ตัวอย่างโค้ด
```html
<table class="data">
  <caption>ยอดขายรายเดือน (หน่วย: บาท)
    <span class="sr-only">คลิกหัวคอลัมน์เพื่อเรียงลำดับ</span></caption>
  <thead><tr>
    <th scope="col" aria-sort="descending"><button>สินค้า <span aria-hidden="true">▼</span></button></th>
    <th scope="col" class="num"><button>ยอดขาย</button></th>
  </tr></thead>
  <tbody><tr><th scope="row">ชาไทย</th><td class="num">12,480.00</td></tr></tbody>
</table>
```
```css
.data th.num, .data td.num { text-align: right; font-variant-numeric: tabular-nums lining-nums; }
.data th button { font: inherit; width: 100%; min-height: 44px; text-align: inherit; }
.data[data-density="compact"] td { padding-block: 4px; }
.data[data-density="relaxed"] td { padding-block: 12px; }
```

## ข้อควรระวังและ myth
- **"ตัวเลขทุกตัวต้องชิดขวา"** ไม่จริง: ID/เบอร์โทร/รหัสไปรษณีย์เป็น label ชิดซ้ายได้
- **"zebra stripe ต้องมีเสมอ"**: NN/g ระบุว่าช่วยตามแถว แต่ไม่ใช่กฎตายตัว ใช้เส้นคั่นแถวหรือ hover ก็ได้ ถ้ามีหลายเทคนิคพร้อมกัน ภาพจะรก
- **dashboard ≠ ทุกหน้าที่มีกราฟหลายอัน** Few ใช้นิยามแคบ (monitoring บนหน้าจอเดียว) การนำไปใช้กับหน้าวิเคราะห์ที่ต้อง drill-down ต้องปรับ
- **pie ห้ามใช้เด็ดขาด** เกินจริง: NN/g บอก "most of the time" ถ้ามี 2–3 ชิ้นและต้องการสื่อ "ส่วนของทั้งหมด" อย่างง่าย ยังพอได้ แต่ bar อ่านง่ายกว่า
- Cleveland & McGill เป็นอันดับจากทฤษฎี + การทดลองชุดเล็ก (ต่อมามีงานจำลองซ้ำ เช่น Heer & Bostock ที่สอดคล้องโดยรวม) ลำดับภายในกลุ่มกลางอาจต่างกันเล็กน้อยตามแหล่ง

## เกี่ยวข้องกับ
`visual-hierarchy`, `typography-basics`, `thai-typography`, `contrast-wcag`, `states-feedback`, `accessibility-foundations`, `fitts-law`, `responsive-layout`, `gestalt-principles`

## แหล่งอ้างอิง
(เข้าถึงทุกรายการ 2026-12-13)
1. Nielsen Norman Group, "Data Tables: Four Major User Tasks" — https://www.nngroup.com/articles/data-tables/
2. W3C ARIA Authoring Practices Guide, "Sortable Table Example" — https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ (แหล่งปฐมภูมิ)
3. W3C ARIA APG, "Grid (Interactive Tabular Data and Layout Containers) Pattern" — https://www.w3.org/WAI/ARIA/apg/patterns/grid/ (แหล่งปฐมภูมิ)
4. W3C WAI, "Tables Tutorial" — https://www.w3.org/WAI/tutorials/tables/ (แหล่งปฐมภูมิ)
5. W3C, "Understanding SC 1.3.1 Info and Relationships (WCAG 2.2)" — https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html (แหล่งปฐมภูมิ)
6. MDN Web Docs, "font-variant-numeric" — https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
7. Pencil & Paper, "UX Pattern Analysis: Enterprise Data Tables" — https://www.pencilandpaper.io/articles/ux-pattern-analysis-enterprise-data-tables (แหล่งรอง)
8. Nielsen Norman Group, "Dashboards: Making Charts and Graphs Easier to Understand" — https://www.nngroup.com/articles/dashboards-preattentive/
9. Cleveland, W. S. & McGill, R. (1984), "Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods", JASA 79(387):531–554 — https://doi.org/10.1080/01621459.1984.10478080 (ต้นฉบับ; ลำดับอ้างจากบทคัดย่อ/สรุปรอง ไม่ได้อ่านเต็ม)
10. Few, S., "Dashboard Confusion" (2004) และ Information Dashboard Design — https://www.perceptualedge.com/articles/ie/dashboard_confusion.pdf (อ่านผ่านสรุปรอง เพราะ PDF ดึงข้อความไม่ได้)
11. Pencil & Paper, "Dashboard Design UX Patterns Best Practices" — https://www.pencilandpaper.io/articles/ux-pattern-analysis-data-dashboards (แหล่งรอง, KPI บริบท/ตำแหน่งซ้ายบน)
