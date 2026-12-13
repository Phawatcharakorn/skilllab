# Icon และ Iconography
> Icon ช่วยให้สแกนเร็วและประหยัดที่ แต่ส่วนใหญ่กำกวม จึงควรมี label ที่มองเห็นตลอดเป็นค่าเริ่มต้น ใช้ชุดเดียวกันที่ stroke/ขนาดสม่ำเสมอ และไม่ใช้ emoji แทน icon

## หลักการ
1. **Icon ต้องสื่อความหมายก่อน** NN/g: ถ้าไม่สื่อ มันคือ "eye candy" ข้อดีคือกดง่าย กะทัดรัด จำเร็ว (ถ้าความหมายชัด) แต่ "ไม่มีมาตรฐานของ icon ส่วนใหญ่" ผู้ใช้จึงตีความต่างกัน
2. **ค่าเริ่มต้น = icon + label** NN/g: label ต้องเห็นตลอดโดยไม่ต้อง hover (hover ไม่มีบน touch และเพิ่ม interaction cost) icon ที่ NN/g ยอมรับว่าเกือบสากล มีแค่ home, print, magnifying glass (search); hamburger "กำลังจะสากล" แต่ยังถูกใช้กับสองความหมาย (เมนู vs รายการ)
3. **ความสม่ำเสมอ = ชุดเดียว** ขนาด, stroke, มุม, สไตล์ (outline หรือ filled) ใช้กติกาเดียวทั้งผลิตภัณฑ์ Carbon: "icon size ต้องสม่ำเสมอทั้ง product"
4. **Icon ไม่ใช่ข้อมูลเดียวของ UI** ถ้า icon เป็นตัวสื่อเดียว ต้องมีชื่อ (accessible name) และ contrast 3:1 ตาม WCAG
5. **Emoji ไม่ใช่ icon** WCAG จัด emoji เป็น non-text content ที่ต้องมี text alternative (technique H86); ไม่มี stroke/ขนาดควบคุม หน้าตาเปลี่ยนตามแพลตฟอร์ม/OS และ contrast ควบคุมไม่ได้ (ข้อนี้เป็นข้อสรุปเชิงวิศวกรรม ไม่ใช่ข้อความตรงใน spec) และ ROUTINE/unslop ของโปรเจกต์ห้ามใช้เป็น icon

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| contrast ของ icon ที่จำเป็นต่อการเข้าใจ/ระบุ control | ≥ **3:1** กับสีที่อยู่ติด (2.999 ไม่ผ่าน) | WCAG 1.4.11 |
| contrast ของ icon ที่มีข้อความบอกข้อมูลเดียวกัน | ไม่ต้องผ่าน 1.4.11 (แต่ข้อความต้องผ่าน 4.5:1) | WCAG 1.4.11 exception |
| ขนาดเป้ากดขั้นต่ำ | **24×24 CSS px** หรือเล็กกว่าได้ถ้าวงกลมเส้นผ่านศูนย์กลาง 24 px รอบเป้าไม่ทับเป้าอื่น | WCAG 2.5.8 |
| ตัวอย่างใน spec: toolbar icon 20×20 | เว้น 4 px ผ่าน, ติดกันไม่เว้นไม่ผ่าน | WCAG 2.5.8 |
| เป้ากด icon บนมือถือ (แนะนำ) | ≥ **44 px** (เติมด้วย padding) | Carbon: "44px or larger"; ตรงกับ fitts-law.md |
| grid ของ system icon | 24 dp, เนื้อหาอยู่ใน live area 20 dp เว้นขอบ 2 dp; แบบ dense 20 dp / live area 16 dp | Material (material.io, ผ่านผลค้นหา) |
| ขนาด icon ใน UI ทั่วไป | 16 px หลัก; 20/24/32 เมื่อต้องใหญ่ขึ้น; คู่ข้อความ 14–16 px ใช้ icon 16–20 px | Carbon |
| สีของ icon | ให้เท่าข้อความข้างๆ; Carbon ใช้ 4.5:1 เหมือนข้อความ (เข้มกว่าขั้นต่ำ 3:1 ของ WCAG) | Carbon / WCAG |
| จัดแนวกับข้อความ | จัดกึ่งกลางแนวตั้ง ไม่จัดตาม baseline | Carbon |
| NN/g heuristic | คิด icon ไม่ออกใน 5 วินาที = icon น่าจะสื่อไม่ได้ | NN/g |

**ค่าที่ไม่ยืนยัน:** "stroke 2 dp" ของ Material หาไม่พบในแหล่งที่เปิดได้ (ผลค้นหายืนยันแค่ grid/live area) ใช้ 2 px (ที่ 24 px) เป็นค่าเริ่มต้นได้ แต่ถือเป็น convention ของชุด icon ที่เลือก ไม่ใช่ข้อบังคับ ที่สำคัญคือ**ทุกตัวเท่ากัน**และสัมพันธ์กับน้ำหนักตัวอักษรข้างๆ (Apple HIG แนะนำเรื่อง weight ให้เข้ากับข้อความ แต่ไม่ได้เปิดอ่านหน้าจริง จึงไม่ใช้เป็นตัวเลข)

## วิธีนำไปใช้ใน UI
**เลือกใช้ icon เมื่อ**
- ความหมายเกือบสากล (search, home, print, close, ปิด/เปิด) **และ**มี label หรือบริบทชัด
- navigation หลักและ action ที่ผู้ใช้เห็นบ่อย: ใส่ **icon + label** เสมอ
- พื้นที่แคบจริง (toolbar หนาแน่น) และ action นั้นเป็นที่รู้จัก ทดสอบก่อนแล้วจึงตัด label

**ไม่ควรใช้ icon (หรือไม่ควรใช้เดี่ยว) เมื่อ**
- นามธรรม/เฉพาะโดเมน (ส่งออก, ซิงก์, สิทธิ์): ใช้ข้อความ
- คิด icon ไม่ออกใน 5 วินาที หรือ icon เดียวกันต้องใช้สองความหมาย (หัวใจ = ถูกใจ หรือ บันทึก? NN/g พบทั้งสองแบบ)
- action อันตราย/ย้อนไม่ได้: ต้องมีข้อความบอกผลชัด
- ใช้ icon เพื่อตกแต่งหัวข้อทุกบรรทัด (เป็น noise ไม่ใช่ข้อมูล)
- แทนข้อความบน CTA หลัก

**Accessibility**
- ปุ่ม icon อย่างเดียวต้องมี accessible name ที่บอก**หน้าที่** ("ค้นหา" ไม่ใช่ "แว่นขยาย") (WCAG 1.1.1, 4.1.2)
- ถ้ามี label ข้อความที่เห็น accessible name ต้อง**มีข้อความนั้นอยู่** (2.5.3 Label in Name)
- icon ตกแต่งที่อยู่คู่ label: `aria-hidden="true"` กันอ่านซ้ำ (MDN) ห้ามใส่กับ element ที่ focus ได้หรือ ancestor ของมัน
- ห้ามพึ่ง tooltip/hover เป็นทางเดียวที่บอกความหมาย
- สถานะ (สำเร็จ/ผิดพลาด) ใช้ icon + ข้อความ ไม่ใช้สีอย่างเดียว (ดู color-blindness.md)

**Web vs mobile**
- web: เป้า icon ≥ 24 px (WCAG) แนะนำ 44 ถ้าใช้บนจอสัมผัส
- mobile: tab bar/toolbar ใช้ icon + label ใต้ icon เป็นค่าเริ่มต้น; เป้า ≥ 44 pt/48 dp

## ตัวอย่างโค้ด
```html
<!-- icon + label: icon ตกแต่ง ซ่อนจาก screen reader -->
<button class="btn"><svg aria-hidden="true" focusable="false" width="20" height="20"><use href="#i-search"/></svg> ค้นหา</button>

<!-- icon อย่างเดียว (กรณีจำเป็น): ต้องมีชื่อ และเป้ากด 44px -->
<button class="icon-btn" aria-label="ปิดหน้าต่าง">
  <svg aria-hidden="true" focusable="false" width="20" height="20"><use href="#i-close"/></svg>
</button>
```
```css
.icon-btn { min-width: 44px; min-height: 44px; display: inline-grid; place-items: center; }
svg.i { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.btn svg { vertical-align: middle; flex: none; } /* center กับข้อความ ไม่ใช้ baseline */
```
`stroke: currentColor` ทำให้สีตามข้อความและตาม dark mode อัตโนมัติ; `vector-effect: non-scaling-stroke` ให้ stroke เท่ากันเมื่อย่อขยาย (เทคนิคเสริม ไม่ใช่ข้อกำหนดของ spec ที่เปิดอ่าน)

## ข้อควรระวังและ myth
- **"icon เป็นภาษาสากล"**: ไม่จริงกับส่วนใหญ่ (NN/g) แม้ใน Thai UI ก็ต้องทดสอบ ผู้เขียนไม่พบแหล่งไทยที่เป็นงานวิจัยเรื่อง icon จึงอย่าอ้างว่าผู้ใช้ไทยคุ้นเคยกับ icon ใดโดยไม่ทดสอบ
- **"label ทำให้รก"**: NN/g แนะให้ label เห็นตลอด ถ้าที่ไม่พอ ให้ลดจำนวน action ก่อนตัด label
- **hamburger**: ยังกำกวมและ NN/g ระบุว่าเด่นน้อยบน desktop (กินความกว้างราว 3.5% เทียบ 20–25% บนมือถือ) ถ้า navigation สำคัญ อย่าซ่อน
- **hover tooltip ไม่ใช่ label**: ไม่มีบน touch และ keyboard ถึงยากกว่า (WCAG 2.5.3 แนะนำ hover text เป็น accessible name เป็นเทคนิคเสริมเท่านั้น)
- **Filled vs outline**: ไม่มีแหล่งที่เปิดอ่านได้ว่าแบบไหนจำง่ายกว่า ให้เลือกหนึ่งแบบ ใช้ filled เฉพาะ state ที่เลือก ถ้าทั้งระบบใช้เหมือนกัน
- **ปน icon จากหลายชุด**: stroke/มุม/optical size ไม่ตรงกัน ดูไม่เป็นระบบ (Carbon, Material เน้นกริด/keyline เดียวกัน)
- ตัวเลข 5 วินาทีเป็น heuristic ของ NN/g ไม่ใช่ผลทดลองที่ตีพิมพ์

## เกี่ยวข้องกับ
buttons-ctas, fitts-law, contrast-wcag, color-blindness, accessibility-foundations, screen-readers-aria, imagery-illustration, navigation-ia, design-tokens-systems

## แหล่งอ้างอิง
เข้าถึงเมื่อ 2026-12-13 ทุกรายการ
1. https://www.nngroup.com/articles/icon-usability/ — Nielsen Norman Group, "Icon Usability"
2. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html — W3C, Understanding SC 1.4.11, WCAG 2.2 (2023)
3. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html — W3C, Understanding SC 2.5.8 (2023)
4. https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html — W3C, Understanding SC 2.5.3 (2023)
5. https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html — W3C, Understanding SC 1.1.1 (2023)
6. https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden — MDN, aria-hidden
7. https://carbondesignsystem.com/elements/icons/usage/ — IBM Carbon Design System, Icons usage
8. https://material.io/design/iconography/system-icons.html — Google Material Design (grid/live area ยืนยันผ่านผลค้นหา หน้าเต็มเปิดไม่ได้)
- ไม่ได้ใช้: Apple HIG Icons (เปิดหน้าไม่ได้ จึงไม่อ้างตัวเลข); แหล่งไทย (ค้นแล้วไม่พบ)
