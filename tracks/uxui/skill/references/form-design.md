# Form design
> ฟอร์มที่ดีคือ label มองเห็นตลอดอยู่เหนือช่อง, คอลัมน์เดียว, จัดกลุ่มด้วยระยะห่าง, บอกชัดว่าช่องไหนไม่บังคับ และประกาศ `type`/`autocomplete` ให้ถูก เพื่อให้กรอกง่ายและตรวจทานได้

## หลักการ
- **Label คือสิ่งที่ทำให้ช่องมีความหมาย placeholder ไม่ใช่** NN/g (Placeholders in Form Fields Are Harmful) ชี้ 7 เหตุผลที่ placeholder แทน label ไม่ได้: หายเมื่อพิมพ์ (ต้องจำเอง), ตรวจคำตอบก่อนส่งไม่ได้ (รวมถึงตรวจ autofill), แก้ error ลำบาก, ผู้ใช้คีย์บอร์ดที่ tab เร็วอ่านไม่ทัน, ช่องที่กรอกแล้วเด่นน้อยกว่าช่องว่าง, ถูกมองเป็นค่าที่กรอกไว้แล้วจนข้าม, และสีเทาจางมักอ่านยาก
- **ตำแหน่ง label:** NN/g แนะนำ label อยู่เหนือช่องสำหรับมือถือและฟอร์มสั้นบนเดสก์ท็อป label ด้านซ้ายยอมรับได้เมื่อฟอร์มยาวมากและ label ยาวใกล้กัน อยู่ชิดช่อง; right-aligned ทำให้ scan ยาก (NN/g white-space)
- **Layout คอลัมน์เดียว:** Baymard พบจากการทดสอบหลายรอบว่าฟอร์มหลายคอลัมน์ทำให้ผู้ใช้ข้ามช่องบังคับ หรือกรอกช่องที่ไม่ต้องกรอก เพราะแยกไม่ออกว่าต้องกรอกคอลัมน์เดียวหรือทุกคอลัมน์ แนะนำคอลัมน์เดียว ยกเว้นช่องที่สัมพันธ์กันมากอยู่แถวเดียวกันได้ (วันที่ ชื่อ เมือง/จังหวัด/รหัสไปรษณีย์ ข้อมูลบัตร) NN/g ให้ข้อยกเว้นแบบเดียวกัน
- **จัดกลุ่มด้วย proximity:** label ต้องใกล้ช่องของมันมากกว่าช่องข้างเคียง และเว้นระยะระหว่างกลุ่มให้มากกว่าในกลุ่ม (NN/g white-space; Gestalt ดู `gestalt-principles`) ตัวอย่างของ NN/g: ฟอร์ม 15 ช่องแบ่งเป็น 3 กลุ่ม กลุ่มละ 4–6 ช่อง ดูเหมือน "ฟอร์มสั้น 3 ฟอร์ม" หัวกลุ่มเป็นตัวเลือกแต่ช่วยให้บริบท
- **ช่องไม่บังคับ:** NN/g แนะนำตัดให้เหลือน้อยที่สุด เหลือ 1–2 ช่อง และ**ติดป้ายว่าไม่บังคับ**ให้ชัด เพื่อไม่ให้ผู้ใช้ลองผิดลองถูก web.dev แนะนำอีกแบบคือใส่ดอกจันที่ช่องบังคับและอธิบายความหมายตอนต้นฟอร์ม; W3C WAI ให้บอกทั้งในคำอธิบายรวมและ inline โดยไม่กำหนดเทคนิคตายตัว
- **บอก purpose ของช่องให้เครื่องรู้:** WCAG 1.3.5 (AA) ช่องที่เก็บข้อมูลของผู้ใช้ตามรายการ input purposes ต้องระบุ purpose ที่เครื่องอ่านได้ ด้วย `autocomplete` (เทคนิค H98) ค่าที่ไม่ถูกต้องคือ failure (F107)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| ฟอร์มตามแนวปฏิบัติ vs ฝ่าฝืน | ส่งผ่านโดยไม่มี error ในครั้งแรก **78% vs 42%** และเร็วกว่า | NN/g Top 10 อ้าง Seckler et al., CHI 2014 |
| ความยาวช่องตามข้อมูลคาด | ชื่อเมือง 3–22 ตัวอักษร, 99.9% ≤ 19 (ตัวอย่าง 2,130 คน) จึงทำช่องยาวประมาณ 19 ตัวอักษร ไม่ใช่ทุกช่องเท่ากัน | NN/g Top 10 |
| radio vs dropdown | ตัวเลือก 2–3 ข้อใช้ radio (กดครั้งเดียว) | NN/g Top 10 |
| สัดส่วนเว็บ e-commerce ที่ใช้หลายคอลัมน์หนัก | 16% | Baymard |
| Contrast ของ placeholder | ข้อความต้อง 4.5:1 ตามปกติ; W3C WAI ตัวอย่าง `#767676` + `opacity: 1` บนขาว (ผ่านเกณฑ์ขั้นต่ำ) | W3C WAI Forms Instructions; WCAG 1.4.3 |
| Labels or Instructions | ทุกช่องรับ input ต้องมี label/คำอธิบาย (Level A); label ต้องอยู่ถาวร | WCAG 3.3.2 |
| autocomplete ที่ใช้บ่อย | `name`, `email`, `tel`, `postal-code`, `street-address`, `one-time-code`, `current-password`, `new-password`, `cc-number`, `cc-exp`, `cc-csc` | MDN; web.dev |

**ค่าที่ไม่พบในแหล่งหลัก:** สถิติแบบ "placeholder-only เพิ่ม error X%" ที่บล็อกรองอ้างกัน หาไม่เจอในหน้า NN/g จึงไม่นำมาใช้ ระยะห่างระหว่างกลุ่มเป็นตัวเลขกี่ px ก็ไม่มีแหล่งกำหนด (ดู `spacing-grid`)

**แหล่งขัดกันหรือไม่ตรงกัน**
- **placeholder:** NN/g: ไม่ใช้แทน label และถ้ามีให้เป็นข้อมูลเสริมเท่านั้น (แม้มี label คำสั่งสำคัญในช่องก็ยังมีปัญหา แต่เบากว่า) ส่วน web.dev และ W3C WAI ยอมรับ placeholder แสดงรูปแบบ/ตัวอย่างได้แต่ไม่แทน label บล็อกไทยบางแห่งแนะนำให้ใส่ตัวอย่างข้อมูลใน placeholder **กฎของเจ้าของ (ใน SKILL.md) เข้มกว่า:** placeholder เป็นคำสั่งสั้นๆ ไม่ใช่ตัวอย่างข้อมูลจริง และข้อมูลที่ผู้ใช้ต้องใช้ตลอด (รูปแบบ ข้อจำกัด) ให้วางเป็น hint นอกช่อง เหตุผลของการเลือกข้างนี้: ตัวอย่างอย่าง "สมชาย" ถูกเข้าใจผิดว่ากรอกแล้ว (เหตุผลข้อ 6 ของ NN/g)
- **การทำเครื่องหมาย:** NN/g บอกช่องไม่บังคับ (ใช้เมื่อช่องส่วนใหญ่บังคับ) ส่วน web.dev ใช้ดอกจันที่ช่องบังคับ ทั้งสองไม่ขัดกันแต่ต้องเลือกแบบเดียวทั้งฟอร์มและอธิบายไว้ตอนต้น อย่าใช้สีแดงอย่างเดียว (WCAG 1.4.1)
- **ชื่อ:** web.dev แนะนำช่อง `name` เดียว ใช้ `given-name`/`family-name` เมื่อมีเหตุผลต้องแยก MDN ก็บอกว่า `name` เป็นที่นิยมกว่า

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. ทุกช่องมี `<label for>` ที่มองเห็นตลอด อยู่เหนือช่อง label หนึ่งอันต่อหนึ่งช่อง
2. placeholder เป็นคำสั่งสั้นๆ เช่น "กรอกชื่อตามบัตรประชาชน" หรือไม่ใส่เลย ห้ามใส่ข้อมูลตัวอย่าง รูปแบบที่ต้องเตือนตลอด (เช่น "ตัวเลข 10 หลัก") ใส่เป็น hint ใต้ label แล้วผูกด้วย `aria-describedby`
3. สีของ placeholder ผ่าน 4.5:1 (ตั้ง `opacity: 1`)
4. ฟอร์มคอลัมน์เดียว ช่องสั้นที่สัมพันธ์กันจริงจึงอยู่แถวเดียวกัน (วัน/เดือน/ปี, จังหวัด/รหัสไปรษณีย์) และบนจอแคบให้พับเป็นแถวเดียว
5. จัดกลุ่มช่องที่เกี่ยวข้อง ใช้ระยะห่างระหว่างกลุ่ม > ระยะในกลุ่ม ชุด radio/checkbox ใช้ `<fieldset>` + `<legend>` (W3C บอกว่า screen reader อ่าน `<legend>` ใน forms mode)
6. ถ้าช่องส่วนใหญ่บังคับ ให้ติดป้าย "(ไม่บังคับ)" ที่ช่องไม่บังคับ ถ้าส่วนใหญ่ไม่บังคับให้ทำสลับกัน เลือกอย่างเดียวทั้งฟอร์ม และต้องไม่พึ่งสีอย่างเดียว
7. คำอธิบายรวมของฟอร์ม (ช่องไหนบังคับ รูปแบบ ข้อจำกัดเวลา) วางก่อนองค์ประกอบ `<form>` (W3C WAI)
8. ตั้ง `type`, `inputmode`, `autocomplete` ตามตาราง; ตั้ง `name` และ `id` คงที่ข้ามการ deploy เพื่อให้ autofill ทำงาน (web.dev)
9. ปุ่ม submit บอกผลลัพธ์ (ดู `buttons-ctas`) error อยู่ใต้ช่อง (ดู `states-feedback`)

**Mobile:** `type`/`inputmode` ที่ถูกเลือกคีย์บอร์ดที่เหมาะสมให้เอง ลดการพิมพ์ด้วย autofill และ `one-time-code`; เป้ากดอย่างน้อยตาม `fitts-law`

| ข้อมูล | type | inputmode | autocomplete |
|---|---|---|---|
| อีเมล | `email` | (ตาม type) | `email` |
| เบอร์โทร | `tel` | (ตาม type) | `tel` |
| รหัสไปรษณีย์ | `text` | `numeric` | `postal-code` |
| รหัส OTP | `text` | `numeric` | `one-time-code` |
| รหัสผ่านเดิม / ใหม่ | `password` | - | `current-password` / `new-password` |
| เลขบัตร/เลขบัญชี | `text` (ไม่ใช่ `number`) | `numeric` | `cc-number` (เฉพาะบัตรเครดิต) |

web.dev ให้เลี่ยง `type="number"` กับเลขที่ไม่ได้เพิ่ม/ลด (เลขบัตร เลขบัญชี) ใช้ `text` + `inputmode="numeric"` แทน แนวเดียวกันนี้ใช้กับเลขบัตรประชาชนและรหัสไปรษณีย์ของไทยได้ (เป็นข้อสรุปต่อยอด ไม่ใช่คำของแหล่งโดยตรง) web.dev ระบุว่าบางเว็บใช้ `type="tel"` กับเลขบัตรเพื่อให้ได้คีย์บอร์ดตัวเลข ซึ่งเป็น workaround และให้ตรวจ browser ที่ผู้ใช้ใช้

## ตัวอย่างโค้ด
```html
<p id="req">ช่องที่ไม่มีป้าย "ไม่บังคับ" ต้องกรอกทุกช่อง</p>
<form aria-describedby="req" novalidate>
  <fieldset>
    <legend>ข้อมูลติดต่อ</legend>

    <label for="name">ชื่อ-นามสกุล</label>
    <input id="name" name="name" autocomplete="name" placeholder="กรอกชื่อตามบัตรประชาชน">

    <label for="email">อีเมล</label>
    <input id="email" name="email" type="email" autocomplete="email" aria-describedby="email-h">
    <p id="email-h" class="hint">ใช้รับใบเสร็จและลิงก์ยืนยัน</p>

    <label for="tel">เบอร์โทร <span class="opt">(ไม่บังคับ)</span></label>
    <input id="tel" name="tel" type="tel" autocomplete="tel">
  </fieldset>

  <fieldset>
    <legend>ที่อยู่จัดส่ง</legend>
    <label for="zip">รหัสไปรษณีย์</label>
    <input id="zip" name="zip" inputmode="numeric" autocomplete="postal-code">
  </fieldset>
</form>
```
```css
input { display: block; width: 100%; max-width: 32rem; }
input::placeholder { color: #767676; opacity: 1; }  /* 4.54:1 บนขาว */
fieldset { border: 0; padding: 0; margin: 0 0 2rem; } /* ระหว่างกลุ่ม > ในกลุ่ม */
label { display: block; margin: 1rem 0 .25rem; }      /* label ชิดช่องของตัวเอง */
.zip-city { display: grid; grid-template-columns: 1fr 8rem; gap: 1rem; } /* คู่ที่สัมพันธ์กันเท่านั้น */
@media (max-width: 30rem) { .zip-city { grid-template-columns: 1fr; } }
```

## ข้อควรระวังและ myth
- **"Floating label แก้ปัญหา placeholder ได้หมด":** NN/g บอกดีกว่า placeholder-only แต่ยังมีปัญหาบางส่วนเหมือนเดิม (label เล็กลง/ย้ายตำแหน่ง) เป็นทางเลือกเมื่อพื้นที่จำกัด ไม่ใช่ค่าเริ่มต้น
- **"ทุกฟอร์มต้องคอลัมน์เดียวเป๊ะ":** ข้อยกเว้นของช่องที่สัมพันธ์กันมากใช้ได้ (Baymard, NN/g) ที่ห้ามคือแบ่งทั้งฟอร์มเป็น 2 คอลัมน์
- **"Autofill ทำให้ไม่ต้องมี label":** Baymard ระบุว่าผู้ทดสอบส่วนใหญ่ยังตรวจสิ่งที่ autofill ใส่ ซึ่งต้องมี label
- **`autocomplete="off"` ไม่ได้ทำให้ผ่าน/ตก 1.3.5:** WCAG บอกปิด autofill ระดับฟอร์มได้ตราบที่ประกาศ purpose ครบ และการ autofill จริงไม่ใช่เงื่อนไขของการทดสอบ
- **1.3.5 ใช้กับข้อมูลของ "ผู้ใช้" เท่านั้น:** ช่องอย่างจำนวนเงินธุรกรรมอยู่นอกขอบเขต
- **อย่าใช้ `placeholder` เป็นที่เดียวที่บอกรูปแบบ:** web.dev เตือนเรื่องนี้ รวมถึงรูปแบบวันที่
- **ขอข้อมูลน้อยลงดีกว่าออกแบบฟอร์มให้สวย:** ตัดช่องที่ไม่จำเป็นก่อน (NN/g)
- **แหล่งไทย:** ไม่พบแนวทางทางการของไทยเรื่องฟอร์ม พบเฉพาะบทความของชุมชน (BorntoDev 2022) ที่ตรงกับ NN/g ในหลักการ แต่บทความนั้นไม่ได้ลงรายละเอียดภาษาไทย (ชื่อ-นามสกุล, ที่อยู่ไทย, เลขบัตร) ดังนั้นข้อแนะนำเฉพาะไทยในโน้ตนี้เป็นการต่อยอด ควรทดสอบกับผู้ใช้จริง
- เรื่อง validation timing/ข้อความ error ดู `states-feedback` และ `ux-writing` (ยังไม่มีโน้ต `validation-errors`)

## เกี่ยวข้องกับ
`gestalt-principles`, `states-feedback`, `ux-writing`, `buttons-ctas`, `spacing-grid`, `contrast-wcag`, `fitts-law`, `hicks-law`

## แหล่งอ้างอิง
1. NN/g — "Website Forms Usability: Top 10 Recommendations" (อ้าง Seckler et al., CHI 2014) https://www.nngroup.com/articles/web-form-design/ (เข้าถึง 2026-12-13)
2. NN/g — "Placeholders in Form Fields Are Harmful" https://www.nngroup.com/articles/form-design-placeholders/ (เข้าถึง 2026-12-13)
3. NN/g — "Group Form Elements Effectively Using White Space" https://www.nngroup.com/articles/form-design-white-space/ (เข้าถึง 2026-12-13)
4. W3C — WCAG 2.2 Understanding SC 1.3.5 Identify Input Purpose https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html (เข้าถึง 2026-12-13)
5. W3C — WCAG 2.2 Understanding SC 3.3.2 Labels or Instructions https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html (เข้าถึง 2026-12-13)
6. W3C WAI — Forms Tutorial: Instructions https://www.w3.org/WAI/tutorials/forms/instructions/ (เข้าถึง 2026-12-13)
7. Google web.dev — "Payment and address form best practices" https://web.dev/articles/payment-and-address-form-best-practices (เข้าถึง 2026-12-13)
8. Baymard Institute — "Avoid Multi-Column Forms" https://baymard.com/blog/avoid-multi-column-forms (เข้าถึง 2026-12-13)
9. MDN — HTML attribute: autocomplete https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete (เข้าถึง 2026-12-13)
10. BorntoDev (Thanatorn Prangsrithong) — "แนะนำ เทคนิคการออกแบบ Text field ที่ผู้ใช้ต้องชอบ" 2022-02-10 https://www.borntodev.com/2022/02/10/เทคนิคการออกแบบ-text-field/ (เข้าถึง 2026-12-13)
