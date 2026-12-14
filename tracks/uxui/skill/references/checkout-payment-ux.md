# Checkout และ payment UX
> Checkout ที่ดีคือทำให้ผู้ซื้อ "เห็นราคาจริงก่อน, ไม่ถูกบังคับสมัคร, ไม่กรอกซ้ำ, และไว้ใจช่องบัตร/QR" ตัวเลขของ Baymard เป็นผลสำรวจและทดสอบกับผู้ใช้สหรัฐฯ ใช้เป็นทิศทาง ไม่ใช่กฎตายตัว

## หลักการ
- **ต้นทุนที่ไม่คาดคิดคือสาเหตุอันดับ 1** ของการทิ้ง checkout (40%) และอีก 12% ทิ้งเพราะมองไม่เห็นยอดรวมก่อนเริ่ม (Baymard) ดังนั้นค่าส่ง ภาษี ค่าธรรมเนียมต้องปรากฏตั้งแต่ตะกร้า/ก่อนกรอกที่อยู่ และห้ามมีค่าใหม่โผล่ที่หน้า review
- **Guest checkout:** 18% เคยทิ้งเพราะถูกบังคับสร้างบัญชี และ Baymard พบว่าเว็บส่วนใหญ่ไม่ทำให้ guest เป็นตัวเลือกเด่นสุด (47% จาก benchmark 2026; บทความอื่นของ Baymard ใช้ 62%) ตัวเลือกที่ผู้ใช้มองไม่เห็นเท่ากับไม่มี ชวนสมัครบัญชี**หลังสั่งซื้อเสร็จ**ที่หน้า confirmation (56% ของเว็บไม่ทำ)
- **ลดงานให้ผู้ใช้:** checkout เฉลี่ย 19.9 form element ของที่ optimize แล้วเหลือ ~12 (Baymard) 17% ทิ้งเพราะยาว/ซับซ้อน ตัดช่องที่ไม่จำเป็น (เช่น Address line 2 ซ่อนหลังลิงก์, ชื่อช่องเดียว) ตรงกับ Tesler (`teslers-law-postel.md`)
- **ความไว้ใจเป็นความรู้สึกทางภาพ:** ผู้ใช้ตัดสินความปลอดภัยจากสิ่งที่เห็น ไม่ใช่ encryption จริง (Baymard) ช่องบัตรคือจุดที่กังวลที่สุด (19% ทิ้งเพราะไม่ไว้ใจให้กรอกบัตร, n=1,026, 2025)
- **วันที่ส่งถึงดีกว่า "จัดส่ง 3-5 วันทำการ"** เพราะผู้ใช้ต้องคำนวณเอง (Baymard; 48% ของเว็บใช้ความเร็วแทนวันที่ใน benchmark 2026 แต่บทความอื่นว่า 41%)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | ที่มา / ข้อควรระวัง |
|---|---|
| ทิ้ง checkout เฉลี่ย 70.22% (50 การศึกษา 2006–2025, ช่วง 55–84%) | Baymard cart-abandonment; รวม "แค่ดูเฉยๆ" 42% ซึ่งไม่ใช่ปัญหา UX |
| เหตุผล: ค่าเพิ่ม 40%, ส่งช้า 20%, ไม่ไว้ใจบัตร 19%, บังคับสมัคร 18%, ยาว 17%, เว็บพัง 17%, นโยบายคืน 13%, ไม่เห็นยอดรวม 12%, บัตรถูกปฏิเสธ 10%, วิธีจ่ายน้อย 9% | Baymard; ผู้ตอบเลือกได้หลายข้อ ไม่ระบุขนาดตัวอย่างในหน้านั้น |
| 59% ของเว็บ desktop/mobile ได้ระดับ "mediocre" หรือแย่กว่า | Baymard benchmark 2026 |
| 32% ของผู้ร่วมทดสอบพลาดช่องบังคับเมื่อทำเครื่องหมายแค่ช่องไม่บังคับ → ทำเครื่องหมายทั้งสองแบบ | Baymard |
| 68% ลังเลให้เบอร์โทรตอน checkout → อธิบายว่าขอทำไม | Baymard (47% ของเว็บไม่อธิบาย) |
| 98% ของเว็บไม่มี error ที่เฉพาะเจาะจง; 64% ไม่ใช้ input mask | Baymard (ดู `validation-errors.md`) |
| PromptPay: ~80 ล้านบัญชีลงทะเบียน (ม.ค. 2025), 2.1 พันล้านรายการ/เดือน มี.ค. 2025 | Stripe guide ตัวเลขจาก BOT ฯลฯ (ผู้ขายบริการ) |
| ส่วนแบ่งการชำระออนไลน์ไทย (2024): domestic/PromptPay ~25%, บัตร ~24%, เงินสด/COD ~16–19% | **ขัดกัน:** Thairath อ้างรายงานภูมิภาค 19%, 2C2P อ้าง IDC 16%; Antom อ้างโอนผ่านธนาคาร 44% (นิยามต่าง) ใช้เป็นช่วง ไม่ใช่ค่าเดียว |

ตัวเลขเปรียบเทียบข้ามเว็บ/ข้ามปีของ Baymard ไม่ตรงกันเสมอ (เช่น 47% vs 62%) เพราะ benchmark ถูกอัปเดตและกำลังทดสอบใหม่ทั้งชุด (คาดออก Q2 2027) ให้อ้างพร้อมปี

## วิธีนำไปใช้ใน UI
**โครงหน้า**
1. ตะกร้า: แสดงยอดย่อย + ค่าส่ง/ภาษีโดยประมาณ (หรือช่องใส่รหัสไปรษณีย์ประเมินค่าส่ง) และปุ่ม "สั่งซื้อ" หนึ่งปุ่ม
2. ทางเข้า: "สั่งซื้อแบบไม่สมัคร" (guest) เป็นปุ่มหลักหรือเท่ากับ login ไม่ซ่อนใต้ "ลูกค้าใหม่" ใช้ social/LINE login เป็นทางลัดเสริม
3. ที่อยู่ → การจัดส่ง (ทุกตัวเลือกพร้อมราคา+วันที่ถึง) → ชำระ → review แต่ละขั้นที่ผ่านแล้วย่อเป็นสรุปที่แก้ได้ (72% ของเว็บไม่ทำ)
4. Review: ยืนยันข้อมูลที่รู้แล้ว แก้ไขได้ตรงนั้น ไม่เพิ่มค่าใหม่ ปุ่มสุดท้ายบอกผลลัพธ์ ("ชำระ 1,290 บาท" ไม่ใช่ "ถัดไป")
5. Confirmation: สรุปคำสั่งซื้อ + ชวนสมัครบัญชีด้วยข้อมูลที่กรอกแล้ว (ตั้งรหัสผ่านอย่างเดียว)

**ไม่ให้กรอกซ้ำ:** WCAG 3.3.7 Redundant Entry (Level A) ต้องกรอกให้เองหรือให้เลือกข้อมูลที่เคยกรอกใน process เดียวกัน เช่น checkbox "ที่อยู่ใบเสร็จเหมือนที่อยู่จัดส่ง" โดย autofill ของเบราว์เซอร์อย่างเดียวไม่นับ ข้อมูลที่ถูกคัดลอกควรเห็นอยู่ใกล้ช่อง ไม่ใช่ซ่อน

**การยืนยันตัวตน/OTP:** WCAG 3.3.8 (AA) ห้ามบังคับให้พิมพ์ถอดรหัสโดยไม่มีทางช่วย ต้อง paste ได้และ autofill ได้ (`autocomplete="one-time-code"`) ห้ามบล็อก paste

**ความไว้ใจช่องบัตร (Baymard)**
- ครอบช่องบัตรด้วยกรอบ/พื้นที่ที่ไม่ใช้กับช่องอื่น วางโลโก้ผู้ให้บริการชำระ/ล็อก 1–2 อันในกรอบนั้น
- seal/badge: ทุกอันช่วยในงานของ Baymard แต่ padlock และ trust seal ไม่ได้บอกความปลอดภัยทางเทคนิค ใช้เฉพาะของจริง (โลโก้ธนาคาร/gateway/PCI ที่ได้รับสิทธิ์) ห้ามสร้างตราปลอม ถ้าอ้างความปลอดภัยต้องเป็นจริง ไม่เช่นนั้นเป็น dark pattern (`dark-patterns-ethics.md`) แบรนด์ใหญ่ต้องการสัญญาณน้อยกว่าร้านใหม่ และควร A/B ทดสอบ
- เลย์เอาต์พังทำให้ผู้ใช้คิดว่าเว็บถูกแฮ็ก ทดสอบ checkout ทุกเบราว์เซอร์ทุกครั้งที่แก้โค้ด
- อย่าเปลี่ยนแบรนด์/โดเมนตอนเข้าหน้าชำระโดยไม่บอก (Stripe แนะนำคงแบรนด์เดียวกัน)

**บริบทไทย (ต่อจาก `thai-ux-context.md`)**
- เสนอ PromptPay/QR เป็นตัวเลือกแรกๆ คู่กับบัตรและ wallet และ COD ถ้าธุรกิจรองรับ (COD ยังมีส่วนแบ่ง ~16–19%)
- หน้า QR: แสดง QR ใหญ่ ตัดขอบขาว (quiet zone), ยอดเงินและชื่อผู้รับใกล้ QR, **เวลาหมดอายุนับถอยหลัง**, สถานะ ("รอชำระ/ชำระแล้ว") ที่อัปเดตเอง และประกาศผ่าน `role="status"`, ปุ่ม "บันทึก QR" และ "เปิดแอปธนาคาร" (มือถือสแกนหน้าจอตัวเองไม่ได้) พร้อมวิธีสร้าง QR ใหม่เมื่อหมดอายุโดยไม่เสียตะกร้า (ระยะเวลาหมดอายุจริงขึ้นกับ gateway ไม่พบค่ามาตรฐานจากแหล่งที่อ่าน)
- ที่อยู่ไทย: รหัสไปรษณีย์ → เติมแขวง/เขต/จังหวัดให้เลือก (เดาเองไม่ได้ ดู `thai-ux-context.md`), เบอร์ `type="tel"` รับ 08x-xxx-xxxx และ +66 แล้ว normalize

## ตัวอย่างโค้ด
```html
<form>
  <fieldset>
    <legend>ที่อยู่จัดส่ง</legend>
    <label for="n">ชื่อ-นามสกุล</label>
    <input id="n" autocomplete="shipping name">
    <label for="p">เบอร์โทร (ใช้ติดต่อคนส่งของ)</label>
    <input id="p" type="tel" autocomplete="shipping tel">
    <label for="z">รหัสไปรษณีย์</label>
    <input id="z" inputmode="numeric" autocomplete="shipping postal-code">
  </fieldset>
  <label><input type="checkbox" checked> ที่อยู่ใบเสร็จเหมือนที่อยู่จัดส่ง</label>
  <fieldset class="card-box"> <!-- กรอบเฉพาะช่องบัตร -->
    <legend>บัตรเครดิต/เดบิต</legend>
    <label for="cn">เลขบัตร</label>
    <input id="cn" inputmode="numeric" autocomplete="cc-number">
    <label for="ce">วันหมดอายุ (เดือน/ปี)</label>
    <input id="ce" inputmode="numeric" autocomplete="cc-exp">
    <label for="cv">รหัส CVV</label>
    <input id="cv" inputmode="numeric" autocomplete="cc-csc">
  </fieldset>
  <p role="status" id="qr-status">รอชำระ QR หมดอายุใน 14:59</p>
</form>
```
ไม่ใช้ `type="number"` กับเลขบัตร (ตาม web.dev) ไม่ต้องมี dropdown ประเภทบัตร เพราะอนุมานจากเลขได้ (web.dev) `autocomplete` token มาตรฐานตาม MDN/HTML spec: `shipping|billing` นำหน้า, `cc-number`, `cc-exp`, `cc-csc`, `cc-name`

## ข้อควรระวังและ myth
- "trust badge เพิ่ม conversion เสมอ" ไม่มีหลักฐานทั่วไป Baymard รายงานว่า seal ช่วยความรู้สึก แต่เสนอให้ A/B เอง และ seal ส่วนใหญ่ไม่ได้บอกความปลอดภัยจริง
- "ตัวเลข 70% คือ UX แย่" ไม่ใช่ รวมคนแค่ดูของ (42%)
- "checkout ต้องหน้าเดียว" Baymard ไม่ได้ฟันธงจำนวนหน้า เน้นจำนวนช่องและความชัด (ที่นี่ไม่ได้อ่านเนื้อหาวิจัยเต็มซึ่งเป็น paywall)
- Baymard research ส่วนที่เข้าถึงฟรีเป็นสรุป ตัวเลขที่ไม่ได้ตรวจกับสเปกเป็น "ผลของ Baymard" ที่ยืนยันข้ามแหล่งไม่ได้ ตัวเลขการยอมรับ PromptPay ส่วนใหญ่มาจากผู้ให้บริการชำระเงิน (มีแรงจูงใจทางการตลาด)
- ห้าม pre-tick ประกัน/ของแถม/จดหมายข่าว และห้ามนับถอยหลังเวลาปลอมเพื่อกดดัน (countdown ของ QR จริงต่างจากความเร่งด่วนปลอม)
- คำแนะนำเรื่องความปลอดภัยจริง (PCI DSS, tokenization, 3-D Secure) อยู่นอกขอบเขตนี้ ให้ใช้ hosted fields/gateway แทนเก็บเลขบัตรเอง

## เกี่ยวข้องกับ
`form-design`, `validation-errors`, `teslers-law-postel`, `dark-patterns-ethics`, `thai-ux-context`, `buttons-ctas`, `states-feedback`, `goal-gradient-zeigarnik`, `auth-login-signup` (ยังไม่ทำ)

## แหล่งอ้างอิง
เข้าถึงทุกรายการวันที่ 2026-12-14
1. Baymard Institute, "Cart Abandonment Rate Statistics" — https://baymard.com/lists/cart-abandonment-rate (อัปเดตต่อเนื่อง; 2006–2025)
2. Baymard Institute, "Checkout UX 2026: 10 Pitfalls and Best Practices" — https://baymard.com/blog/current-state-of-checkout-ux (2024, อัปเดต 3 พ.ย. 2026)
3. Baymard Institute, "The Checkout UX Guide" — https://baymard.com/learn/checkout-flow-ux-optimization (2026)
4. Baymard Institute, "Perceived Security of Payment Form" — https://baymard.com/blog/perceived-security-of-payment-form (2016, อัปเดตถึง 2025)
5. Baymard Institute, "Checkout usability" (ระบุว่ากำลังทดสอบใหม่) — https://baymard.com/research/checkout-usability
6. Sam Dutton / web.dev, "Payment and address form best practices" — https://web.dev/articles/payment-and-address-form-best-practices (ไม่ระบุปี)
7. MDN, "HTML autocomplete attribute" — https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
8. W3C, "Understanding SC 3.3.7 Redundant Entry" (WCAG 2.2) — https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html (แหล่งปฐมภูมิ)
9. W3C, "Understanding SC 3.3.8 Accessible Authentication (Minimum)" — https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html (แหล่งปฐมภูมิ)
10. Stripe, "Payments in Thailand: An in-depth guide" — https://stripe.com/en-th/resources/more/payments-in-thailand (2025; ผู้ให้บริการ)
11. Thairath Online (English), บทความ e-commerce ไทย 2024 อ้างรายงานภูมิภาค — https://en.thairath.co.th/money/tech_innovation/digital_transformation/2933875 (ได้จากผลค้นหา ไม่ได้เปิดอ่านเต็ม)
12. 2C2P, "Thailand payment methods" (อ้าง IDC InfoBrief) — https://2c2p.com/blog/thailand-payment-methods (ได้จากผลค้นหา ไม่ได้เปิดอ่านเต็ม)
