# Validation และ Error messages
> ตรวจเมื่อผู้ใช้ออกจากช่อง (blur) หรือตอน submit, วางข้อความ error ใต้ช่องและผูกด้วย `aria-describedby`, ถ้ามีหลายข้อให้เพิ่ม summary ด้านบนที่ย้าย focus ไปหา, และเขียนข้อความให้บอกวิธีแก้โดยไม่โทษผู้ใช้

## หลักการ
- **ทุก error ต้องมีข้อความ ไม่ใช่สีอย่างเดียว:** WCAG 3.3.1 (Level A) ต้องระบุว่าช่องไหนผิดและอธิบายเป็นข้อความ สี/icon เสริมได้แต่แทนไม่ได้ ตัว spec ไม่บังคับรูปแบบ (summary บนสุด, inline หรือ dialog ก็ผ่าน)
- **ถ้าระบบรู้วิธีแก้ ต้องบอก:** WCAG 3.3.3 (Level AA) ยกเว้นเมื่อการบอกกระทบความปลอดภัยหรือวัตถุประสงค์ของเนื้อหา (เช่น ไม่บอกว่า "รหัสผ่านผิด" หรือ "ไม่มีบัญชีนี้" แยกกัน)
- **action เสี่ยงต้องกันพลาด:** WCAG 3.3.4 (Level AA) สำหรับธุรกรรมการเงิน/กฎหมาย แก้หรือลบข้อมูล ต้องมีอย่างน้อยหนึ่งใน: ย้อนกลับได้, ตรวจและให้แก้ก่อนส่ง, หรือมีหน้ายืนยัน/ทบทวน
- **ตำแหน่ง:** NN/g ให้วาง error ใกล้ช่องที่ผิดเพื่อไม่ให้ผู้ใช้ต้องจำข้อความ summary อย่างเดียวไม่พอเพราะต้องไล่หาช่อง และห้ามใช้ tooltip/hover-only
- **ไม่ใช่ความผิดผู้ใช้:** NN/g "when users make errors, it's not their fault" ข้อความต้อง explicit, สุภาพ, เจาะจง และให้คำแนะนำสร้างสรรค์ GOV.UK/HSE ให้บอกวิธีทำให้ถูก ไม่ชี้ว่าผิดอะไร

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| Inline validation เทียบ submit-only (ฟอร์มสมัคร, ผู้ทดสอบ 22 คน, 2009) | ตัวที่ดีที่สุดเทียบ control: success +22%, errors -22%, satisfaction +31%, เวลา -42%, eye fixations -47% | Wroblewski, A List Apart 2009 |
| จังหวะ: หลังออกจากช่อง vs ระหว่างพิมพ์ | validate "หลังออกจากช่อง" เร็วกว่า 7–10 วินาที; แบบ flag ตั้งแต่ focus มี error สูงสุดและพอใจต่ำสุด | Wroblewski 2009 |
| เว็บ e-commerce ที่ไม่มี inline validation | ~31% (บทความระบุ 32% ในอีกจุด) | Baymard |
| ช่องความยาวคงที่ (ZIP, เบอร์, บัตร) | validate เมื่อครบความยาวที่คาด | Baymard |
| เมื่อมี error ค้างอยู่ | ตรวจซ้ำทุก keystroke เพื่อให้ข้อความหายทันทีที่แก้ถูก (ไม่งั้นค้างเก่า โดยเฉพาะ confirm email/password) | Baymard |
| error ซ้ำ ≥3 ครั้งในรอบเดียว | สัญญาณว่า UI มีปัญหาลึกกว่าข้อความ ให้เสนอทางช่วย (ลิงก์ติดต่อ) และดู analytics | NN/g |
| ชื่อ title ของหน้าเมื่อมี error | ใส่ในหัวเรื่อง/`<title>` เช่น "3 Errors – Billing Address" (screen reader ได้ยินตอนโหลด) | W3C WAI Forms Tutorial |
| หัว summary มาตรฐาน GOV.UK | "There is a problem" + รายการลิงก์ไปช่อง ข้อความใน summary ต้องตรงกับ inline | GOV.UK Design System |

**ข้อควรระวังกับตัวเลข Wroblewski:** ตัวอย่างเล็ก (22 คน, ทุกคนทำทั้ง 6 เวอร์ชัน มี learning effect), นับเฉพาะ error ที่เหลือตอน submit, ไม่ได้ทดสอบผู้ใช้ screen reader และผู้เขียนเองบอกว่า checkmark สีเขียวบางครั้งถูกอ่านเป็น "ถูก" จนสับสน ใช้เป็นทิศทางไม่ใช่ค่าคงที่ ผลชัดที่สุดคือช่องยาก (username, password) ช่องง่ายคนมักไม่สนใจข้อความ

**แหล่งขัดกันหรือไม่ตรงกัน**
- **เวลาแสดง error:** Baymard/NN/g: validate ตอน blur (NN/g: ห้ามขึ้นระหว่างยังพิมพ์) ส่วน HSE (ไอร์แลนด์) ให้แสดงเฉพาะตอนผู้ใช้พยายามไปขั้นต่อไป และ GOV.UK ใช้ pattern ตรวจตอน submit web.dev (payment forms) พูดว่า "validate during entry" โดยไม่ระบุ blur สรุปที่ใช้: blur สำหรับช่องที่ตรวจได้ทันที, submit เป็นด่านสุดท้ายเสมอ, ช่องบังคับที่ยังว่างไม่ flag ตอน blur ผ่านๆ ถ้าผู้ใช้ยังไม่เคยแตะ
- **Summary:** GOV.UK ให้ใช้ summary ทุกครั้งที่มี error แม้ข้อเดียว NN/g ว่า summary เสริมได้แต่ห้ามเป็นตัวบอกเพียงอย่างเดียว W3C ว่า summary หรือ inline อย่างใดอย่างหนึ่งก็พอ (3.3.1) สรุป: ใช้ inline เสมอ และเพิ่ม summary เมื่อฟอร์มยาว/หลายข้อ/ส่งแบบ full page
- **ตำแหน่ง focus:** GOV.UK ย้าย focus ไป summary ส่วน W3C tutorial (ตัวอย่าง JS) ย้ายไปช่องแรกที่ผิด ทั้งสองเป็นแนวที่ใช้ได้ ต้องเลือกแบบเดียวทั้งระบบ
- **Disable ปุ่ม submit:** web.dev แนะนำอย่า disable ปุ่มระหว่างที่ข้อมูลยังไม่ครบ ให้ปล่อยกดแล้วบอกว่าผิดอะไร (disable หลังกดครั้งแรกเพื่อกันส่งซ้ำได้)

**ที่ไม่พบ:** แนวปฏิบัติภาษาไทยโดยเฉพาะเรื่องข้อความ error (ค้นแล้วได้แต่แหล่งอังกฤษ) และไม่ได้ยืนยันสถานะ support ของ `aria-errormessage` จากแหล่งหลัก (MDN ไม่ให้ข้อมูล) จึงใช้ `aria-describedby` ตามที่ W3C และ GOV.UK ใช้

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. **ตรวจตอน blur หรือ submit** ไม่ตรวจระหว่างพิมพ์ครั้งแรก และไม่ขึ้น error ตอน focus เมื่อมี error ค้างอยู่ให้ตรวจซ้ำทุก keystroke เพื่อให้หายทันทีที่ถูก ช่องความยาวคงที่ตรวจเมื่อครบความยาว
2. **Server-side ต้องตรวจเสมอ** client-side ไม่แทนที่ (web.dev) และเมื่อ server ตีกลับให้ list error ทั้งหมด ไฮไลต์ทุกช่อง ไม่ล้างค่าที่กรอก (GOV.UK)
3. **Inline error:** อยู่ใต้ label/hint ชิดช่อง ติดกับช่องเดียวกัน ผูก `id` ด้วย `aria-describedby` ตั้ง `aria-invalid="true"` เฉพาะหลังตรวจแล้วผิด (MDN: ห้ามตั้งกับช่องบังคับที่ยังว่างก่อนผู้ใช้พยายามส่ง) เอาออกเมื่อถูก
4. **ไม่พึ่งสี:** ข้อความ + icon + เส้นขอบหนาขึ้น (W3C ตัวอย่างขอบ 3px) สีแดงข้อความ ≥4.5:1 และสี/ขอบของช่องแยกจากพื้น ≥3:1
5. **Summary (เมื่อใช้):** วางบนสุดของ `main` ก่อน `<h1>` (GOV.UK) หัวเรื่องบอกจำนวน/"มีบางอย่างต้องแก้" แต่ละข้อเป็นลิงก์ไป control ข้อความตรงกับ inline ย้าย focus ไปที่ summary หรือช่องแรกที่ผิด (เลือกแบบเดียว) ช่อง radio/checkbox ลิงก์ไปตัวเลือกแรก วันที่ลิงก์ไปช่องที่ผิดช่องแรก
6. **อัปเดต `<title>`** ให้บอกว่ามี error ในหน้าที่โหลดใหม่
7. **ข้อความ:** สูตร = เกิดอะไร + แก้อย่างไร; ช่องว่างใช้คำสั่ง ("กรอกอีเมล"), กรณีอื่นอธิบายเงื่อนไข ("รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร"); ใช้คำเดียวกับ label (GOV.UK); ไม่ใช้ "ไม่ถูกต้อง/invalid", "This field is required", "เกิดข้อผิดพลาด" เปล่าๆ; ไม่ตลก ไม่ "อุ๊ปส์" (HSE, GOV.UK); ไม่ซ้ำตัวอย่างที่อยู่ใน hint แล้ว
8. **ห้ามใช้ tooltip/hover-only** เป็นช่องทางเดียว และไม่ใช้ modal สำหรับ error ธรรมดา (NN/g)
9. **อย่า disable submit** ทั้งที่ยังไม่รู้ว่าผิดอะไร (web.dev)
10. **action เสี่ยง** (ชำระเงิน ลบ): หน้ายืนยัน/ทบทวน หรือ undo (WCAG 3.3.4)
11. **ไม่ใช่ error ของ input:** สิทธิ์/สถานะระบบ/ไม่ผ่านเงื่อนไข ใช้หน้าหรือ state แยก ไม่ใช้ error message ของช่อง (GOV.UK) ดู `states-feedback`

**Mobile:** ให้ error มองเห็นเหนือคีย์บอร์ด (scroll ช่องที่ผิดเข้ามาในจอ) และ focus ไปช่องแรกที่ผิดเพื่อเปิดคีย์บอร์ดถูกชนิด; ข้อความสั้นพอจะไม่ดันฟอร์มจนช่องหลุดจอ (ข้อนี้เป็นข้อเสนอจากการประยุกต์ ไม่ใช่ตัวเลขจากแหล่ง)

## ตัวอย่างโค้ด
```html
<form novalidate id="f">
  <div role="alert" id="summary" tabindex="-1" hidden>
    <h2>มี 1 ช่องที่ต้องแก้</h2>
    <ul><li><a href="#email">อีเมล: กรอกอีเมลในรูปแบบ name@example.com</a></li></ul>
  </div>

  <label for="email">อีเมล</label>
  <p id="email-h" class="hint">ใช้รับใบเสร็จ</p>
  <input id="email" name="email" type="email" autocomplete="email"
         aria-describedby="email-h email-e" aria-invalid="true">
  <p id="email-e" class="err"><span class="sr">ข้อผิดพลาด: </span>กรอกอีเมลในรูปแบบ name@example.com</p>
  <button>ส่งคำขอ</button>
</form>
```
```js
// blur: ตรวจเมื่อออกจากช่อง แล้วตรวจซ้ำทุก keystroke เฉพาะตอนมี error ค้าง
input.addEventListener('blur', () => validate(input));
input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(input); });

// submit: ถ้ามี error ย้าย focus ไปช่องแรกที่ผิด (แบบ W3C) หรือไป summary (แบบ GOV.UK)
form.addEventListener('submit', e => {
  const bad = form.querySelectorAll('[aria-invalid="true"]');
  if (bad.length) { e.preventDefault(); bad[0].focus(); }
});
```
```css
.err { color: #a3241c; margin: .25rem 0 0; }            /* ตรวจ contrast จริงทุกครั้ง */
input[aria-invalid="true"] { border: 3px solid #a3241c; } /* ขอบ + ข้อความ ไม่ใช่สีอย่างเดียว */
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
```
หมายเหตุ: ใช้ `novalidate` เมื่อทำข้อความเอง เพราะ native validation ได้ข้อความทั่วไป ขยายได้จำกัด และแสดงทีละข้อ (W3C Understanding 3.3.1)

## ข้อควรระวังและ myth
- **"Validate ทุก keystroke จะดีที่สุด":** ไม่ใช่ การ flag ก่อนพิมพ์เสร็จคือ premature error (Baymard: "ทำไมบอกว่าอีเมลผิด ฉันยังพิมพ์ไม่เสร็จ") ข้อยกเว้นคือ password strength meter และการตรวจซ้ำตอน error ค้าง
- **"Summary อย่างเดียวพอ" / "inline อย่างเดียวพอ":** W3C ว่าผ่าน 3.3.1 ได้ทั้งคู่ แต่ NN/g เตือน summary-only ทำให้ต้องไล่หา และฟอร์มยาวที่มี inline อย่างเดียวผู้ใช้ screen reader อาจไม่รู้ว่าส่งไม่สำเร็จ
- **"เครื่องหมายถูกสีเขียวช่วยเสมอ":** NN/g ให้ใช้เท่าที่เพิ่มบริบท; Wroblewski พบถูกตีความเป็น "ถูกต้อง" จนสับสน; Baymard ว่ามีประโยชน์กับช่องที่ผู้ใช้อยากมั่นใจ (password) อย่าใช้ซ้ำทุกช่อง
- **"`role="alert"` ทุกอัน = เข้าถึงได้":** alert หลายอันพร้อมกันแย่งกันอ่าน ใช้กับ summary อันเดียว (W3C/GOV.UK) หรือข้อความเฉพาะที่ต้องได้ยินทันที ส่วน inline ผูกด้วย describedby
- **"ใส่ 'กรุณา/ขออภัย' ให้สุภาพ":** แหล่งอังกฤษ (GOV.UK) ให้เลี่ยง "please/sorry" ในข้อความ error เพราะยืดและไม่ช่วยแก้ ส่วนไทยไม่มีแหล่งทางการให้ยืนยัน เลือกระดับสุภาพแล้วคงที่ตาม `ux-writing`
- **ข้อความทางความปลอดภัย:** login ไม่ควรบอกว่า username หรือ password ผิดข้อไหน (ข้อยกเว้นของ 3.3.3)
- **error ไม่ใช่ที่ทิ้งปัญหา UX:** ถ้า error เดิมเกิดบ่อย ให้แก้ที่ต้นเหตุ (hint, format ยืดหยุ่น, ตัดช่อง) ดู `form-design`

## เกี่ยวข้องกับ
`form-design`, `ux-writing`, `states-feedback`, `accessibility-foundations`, `contrast-wcag`, `nielsen-10-heuristics`, `buttons-ctas`

## แหล่งอ้างอิง
1. W3C — WCAG 2.2 Understanding SC 3.3.1 Error Identification https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html (เข้าถึง 2026-12-13)
2. W3C — WCAG 2.2 Understanding SC 3.3.3 Error Suggestion https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html (เข้าถึง 2026-12-13)
3. W3C — WCAG 2.2 Understanding SC 3.3.4 Error Prevention (Legal, Financial, Data) https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html (เข้าถึง 2026-12-13)
4. W3C WAI — Forms Tutorial: User Notifications https://www.w3.org/WAI/tutorials/forms/notifications/ (เข้าถึง 2026-12-13)
5. NN/g — "Error-Message Guidelines" (Form Errors Design Guidelines) https://www.nngroup.com/articles/errors-forms-design-guidelines/ (เข้าถึง 2026-12-13)
6. GOV.UK Design System — Error summary https://design-system.service.gov.uk/components/error-summary/ (เข้าถึง 2026-12-13)
7. GOV.UK Design System — Error message https://design-system.service.gov.uk/components/error-message/ (เข้าถึง 2026-12-13)
8. Baymard Institute — "Inline Form Validation" https://baymard.com/blog/inline-form-validation (เข้าถึง 2026-12-13)
9. Luke Wroblewski — "Inline Validation in Web Forms", A List Apart, 2009 https://alistapart.com/article/inline-validation-in-web-forms/ (เข้าถึง 2026-12-13)
10. MDN — ARIA: aria-invalid attribute https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid (เข้าถึง 2026-12-13)
11. Google web.dev — "Payment and address form best practices" https://web.dev/articles/payment-and-address-form-best-practices (เข้าถึง 2026-12-13)
12. HSE Ireland — UX Writing for Digital Services: Error messages https://service-manual.hse.ie/guides/ux-writing-for-digital-services/error-messages (เข้าถึง 2026-12-13; อ่านจากผลสรุปของเครื่องมือค้นหา ไม่ได้เปิดหน้าเต็ม)
