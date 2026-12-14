# Login, sign-up และ authentication UX
> หน้า login ที่ดีคือไม่บังคับให้ผู้ใช้ "จำ พิมพ์ถอดรหัส หรือแก้ปริศนา" (WCAG 3.3.8) ปล่อยให้ password manager, autofill, paste และ passkey ทำงานแทน และใช้กฎรหัสผ่านตาม NIST (ยาว ไม่บังคับสัญลักษณ์) ไม่ใช่กฎสมัยเก่า

ขอบเขต: บัญชีผู้ใช้ทั่วไป (consumer) ตัวเลขด้านความปลอดภัยมาจาก NIST SP 800-63B-4 ซึ่งเขียนสำหรับระบบรัฐบาลสหรัฐฯ แต่ใช้เป็นฐานอ้างอิงที่ดีได้ ตัวเลขด้าน UX ของ Baymard/Chrome เป็นผลสำรวจหรือ case study เดี่ยว ไม่ใช่กฎตายตัว

## หลักการ
- **อย่าให้ผู้ใช้เสียแรงกับสิ่งที่เครื่องทำแทนได้** WCAG 3.3.8: ห้ามบังคับให้ "จำ, แปลงรูป (manipulate), หรือพิมพ์ถอดรหัส" เพื่อเข้าสู่ระบบ เว้นแต่มีทางเลือกที่ไม่ต้องใช้ความจำ หรือมีกลไกช่วย (password manager, copy-paste) [W3C]
- **ลำดับความชอบ (ภาพรวม):** passkey (phishing-resistant) > ลิงก์/รหัสทางอีเมลหรือมือถือ > รหัสผ่าน แต่ต้อง**มีทางเลือกเสมอ** ไม่บังคับวิธีเดียว (FIDO: "give people freedom and choice")
- **รหัสผ่านที่ยาวชนะรหัสผ่านที่ซับซ้อน** NIST ห้ามบังคับ composition rule (ต้องมีตัวใหญ่/สัญลักษณ์) และห้ามบังคับเปลี่ยนรหัสตามรอบเวลา
- **เลื่อนการบังคับสมัคร** NN/g (2014): login wall มี interaction cost สูง ผู้ใช้มักจากไปแทนที่จะสมัครถ้ายังไม่เห็นคุณค่า ให้ guest หรือชวนสมัครหลังจบงาน (ดู `checkout-payment-ux.md`)
- **การสมัคร (sign-up) ไม่อยู่ในขอบเขต 3.3.8** (ครอบคลุมเฉพาะการ login ของบัญชีที่มีอยู่) แต่ช่วงสมัครต้องไม่ขัด password manager ด้วย (`new-password`)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| WCAG 3.3.8 level | **AA** (3.3.9 Enhanced เป็น AAA ตัดข้อยกเว้นรู้จำวัตถุ/เนื้อหาส่วนตัว) | W3C Understanding. (Deque/DAISY บางหน้าเขียนว่า Level A: ขัดกัน ให้ถือตาม W3C) |
| ข้อยกเว้น 3.3.8 | 4 ข้อ: Alternative, Mechanism, Object recognition, Personal content (ต้องผ่านอย่างน้อย 1 ข้อ **ทุกขั้น** รวม MFA และ account recovery) | W3C |
| รหัสผ่านขั้นต่ำ | NIST SP 800-63B-4: **15 ตัวอักษร** ถ้าใช้รหัสผ่านอย่างเดียว; **8** ถ้าใช้ใน MFA | NIST (ฉบับ Rev.4 เผยแพร่ปี 2025) |
| รหัสผ่านขั้นต่ำ (ฝั่ง UX) | Baymard แนะ 6–8 ตัว โดยอิง NIST รุ่นเก่า (8) | Baymard. **ขัดกับ NIST Rev.4 (15)** ตัวเลขของ NIST ใหม่กว่าและเป็นข้อกำหนดทางการ ให้ใช้ NIST ถ้าบัญชีมีความเสี่ยง |
| ความยาวสูงสุด | ต้องรับได้ **≥ 64 ตัว** รับ Unicode และช่องว่าง | NIST |
| composition rule | ห้ามบังคับ ("SHALL NOT impose other composition rules") | NIST. Baymard: 82% ของเว็บ e-commerce ในการวัดมีกฎซับซ้อนเกินไป |
| เปลี่ยนรหัสตามรอบ | ห้ามบังคับ เปลี่ยนเมื่อมีหลักฐานว่ารั่วเท่านั้น | NIST |
| blocklist | ตรวจรหัสที่ใช้บ่อย/รั่วแล้ว (ทั้งสตริง) และบอกเหตุผลเมื่อปฏิเสธ | NIST; web.dev sign-up (แนะ Have I Been Pwned API) |
| paste / show password / password manager | ต้องอนุญาต paste และ password manager; **ควร** มีตัวเลือกแสดงรหัส | NIST; W3C (failure ถ้าบล็อก) |
| SMS OTP | NIST จัดเป็น "restricted" ต้องมีทางเลือกอื่นให้ผู้ใช้ทุกคน, ไม่ phishing-resistant; **อีเมลห้ามใช้เป็น out-of-band authenticator** | NIST |
| OTP input | `type="text"` + `inputmode="numeric"` + `autocomplete="one-time-code"` (+ `pattern` ได้) | web.dev SMS OTP |
| รูปแบบ SMS | ลงท้ายด้วย `@โดเมน #รหัส` บรรทัดสุดท้าย, ไม่เกิน 140 ตัวอักษร | web.dev SMS OTP |
| ปุ่ม/ช่อง | เป้ากด ≥ 44×44 CSS px, ตัวอักษร ≥ 16px (desktop) ~20px (mobile) | web.dev sign-in (ค่าแนะนำของ web.dev) |
| Passkey adoption (case study) | Amedia: 48% ของผู้ใช้ใหม่สร้าง passkey (เพิ่ม 100% จากเดิม), sign-in เร็วขึ้น 82% (ในบทความเขียนอีกที่ว่า "มากกว่า 5 เท่า": ขัดกันเอง) | Chrome blog. ตัวเลขรายงานเอง ไม่มี sample size และตลาดสแกนดิเนเวีย |
| Reset password | Baymard: ลืมรหัสแล้ว reset ทำให้ทิ้ง checkout เฉลี่ย 18.75% (สูงสุดที่รายงาน 19%) เมล reset ช้า/เข้าสแปม (รอ >6 นาทีในการทดสอบ) | Baymard (ผู้ใช้สหรัฐฯ/ร้านค้าออนไลน์) |

## วิธีนำไปใช้ใน UI

### หน้า sign-in
1. **ช่องเดียวต่อ field ชัดเจน:** `label` เหนือช่อง, ปุ่มเขียนผลลัพธ์ ("เข้าสู่ระบบ", "สร้างบัญชี" ไม่ใช่ "Submit")
2. **ใช้ `<form>` จริง** และ `name`/`id` คงที่ ปุ่มที่ไม่ submit (แสดงรหัส) ต้องเป็น `type="button"`
3. **วางฟอร์มไว้ส่วนบนของหน้า** ไม่ให้คีย์บอร์ดมือถือบัง
4. **ห้าม** `autocomplete="off"`, ห้ามบล็อก paste, ห้ามใช้ค่า autocomplete ปลอมเพื่อกัน autofill (ขัด WCAG 1.3.5 และ 3.3.8)
5. **Passkey autofill (conditional UI):** ใส่ `autocomplete="username webauthn"` ที่ช่อง username (webauthn ต้องเป็น token สุดท้าย) แล้วเรียก `navigator.credentials.get({mediation:'conditional'})` ผู้ใช้เลือก passkey จาก dropdown เดียวกับรหัสผ่านที่บันทึกไว้ ถ้า browser ไม่รองรับให้ฟอร์ม email+password ทำงานเหมือนเดิม
6. **Error ไม่บอกเกินจำเป็น:** ข้อความ login ล้มเหลวใช้ข้อความรวม ("อีเมลหรือรหัสผ่านไม่ถูกต้อง") เพื่อไม่เปิดเผยว่าอีเมลนี้มีบัญชี (แนวปฏิบัติทั่วไปด้านความปลอดภัย ไม่ได้มาจากแหล่งที่อ่านรอบนี้) แต่ต้องบอกทางแก้ (ลองใหม่/ลืมรหัสผ่าน) ตาม 3.3.3 และไม่ล้างค่าที่กรอก
7. **"ลืมรหัสผ่าน" วางใกล้ช่องรหัสผ่าน** (ขวาหรือใต้ช่อง) พาอีเมลที่กรอกไปต่อ
8. **ตัวเลือกเสริม:** ปุ่ม social login/LINE ใช้ป้ายทางการ (`thai-ux-context.md`) ไม่เกิน ~3 ปุ่ม (คำแนะนำจากแหล่งรอง ไม่ใช่ผลวิจัยตรง) และไม่ให้เป็นทางเดียว

### หน้า sign-up
1. ขอให้น้อยที่สุด อีเมล (หรือเบอร์) + รหัสผ่าน ไม่ขอพิมพ์สองรอบ ("ยืนยันอีเมล/รหัสผ่าน" ไม่จำเป็น: web.dev แนะส่งรหัสยืนยันแทน)
2. `autocomplete="new-password"` ที่ช่องรหัสผ่านใหม่ ใช้ `name`/`id` ต่างจากฟอร์ม sign-in
3. **แสดงกฎรหัสผ่านก่อนพิมพ์** (hint ผูก `aria-describedby`) ไม่ใช่เผยหลัง submit (Baymard) ถ้าปฏิเสธต้องบอกเหตุผลเจาะจง ("รหัสนี้พบในรายการที่รั่วไหล เลือกรหัสอื่น")
4. **ปุ่มแสดงรหัสผ่าน** `<button type="button">` สลับ `type` password/text ใช้ข้อความ "แสดงรหัสผ่าน"/"ซ่อนรหัสผ่าน" และ `aria-pressed` หรือเปลี่ยนป้ายอย่างใดอย่างหนึ่ง (ไม่ทำทั้งสองให้ซ้ำซ้อน)
5. validate inline เมื่อ blur (ดู `validation-errors.md`) และตรวจที่ server เสมอ
6. ลิงก์ข้อกำหนด/นโยบายความเป็นส่วนตัว และชวนสร้าง passkey **ในจังหวะที่เกี่ยวกับบัญชี** (สมัคร/กู้บัญชี/การตั้งค่า) ไม่ใช่ระหว่างงานอื่นเช่นซื้อของ (FIDO)

### Passkey UX
- ใช้คำว่า "passkey" สม่ำเสมอ พ่วงคำที่คุ้นเคย ("ใช้ลายนิ้วมือ ใบหน้า หรือรหัสเครื่อง แทนรหัสผ่าน") ใช้ไอคอน passkey ของ FIDO
- อธิบายก่อนขึ้น OS dialog และยืนยันหลังสร้างเสร็จ ("handshake message") ไม่ซ่อนข้อมูลใน tooltip
- ในการตั้งค่า: passkey อยู่หัวข้อระดับเดียวกับรหัสผ่าน/2FA, 1 passkey = 1 card (ไอคอน ชื่อ วันที่สร้าง ปุ่มลบ) และบอกผลก่อนปิด ("ปิดแล้วจะเข้าด้วยรหัสผ่านแทน")
- **ต้องมีทางกู้บัญชี** ที่ไม่ใช่ cognitive test (3.3.8 ครอบคลุม recovery)
- ผู้ใช้ปฏิเสธ dialog (`NotAllowedError`) ต้องกลับไปที่ฟอร์มปกติ ไม่ค้าง

### OTP
- ช่องเดียวรับ 6 หลัก **ห้ามแยกช่องละหลักที่ paste ไม่ได้** (W3C ระบุว่า fail) ถ้าทำแยกช่องด้วยสไตล์ ต้องรับ paste ทั้งชุดและ autofill ได้
- บอกว่าส่งไปที่ไหน ("ส่งรหัสไปที่ 08x-xxx-1234") มีปุ่ม "ส่งรหัสอีกครั้ง" พร้อมนับเวลา (ใช้ `role="status"` ประกาศ ไม่ประกาศทุกวินาที) และเปลี่ยนเบอร์ได้
- Android Chrome ใช้ WebOTP API (`navigator.credentials.get({otp:{transport:['sms']}})`, ตรวจ `'OTPCredential' in window`, ใช้ `AbortController`) ส่วน Safari ใช้ `autocomplete="one-time-code"` พิมพ์เองต้องได้เสมอ
- SMS ไม่ใช่ทางที่ปลอดภัยที่สุด NIST จัดเป็น restricted ให้มีทางเลือก

### Magic link
- ใช้ได้ดีกับแอปที่ login ไม่บ่อย แต่ผูกกับการส่งอีเมล (Baymard: อีเมลช้า/สแปมบล็อก sign-in ได้ทั้งหมด) ต้องมีหน้าบอกสถานะ ("ตรวจอีเมล"), ปุ่มส่งซ้ำ, เปิดแอปอีเมล และตั้งอายุลิงก์/ใช้ครั้งเดียว (ฝั่ง security)
- W3C ระบุ email link authentication (G218) เป็น technique ที่ผ่าน 3.3.8
- ข้อควรระวัง: เปิดลิงก์ในอุปกรณ์/browser คนละตัวกับที่ขอ ต้องมีทางจบ flow (ใส่รหัสแทน) และต้องทดสอบจริง (ข้อสังเกตเชิงวิศวกรรม ไม่ได้มาจากแหล่งวิจัยที่อ่าน)

## ตัวอย่างโค้ด

```html
<!-- Sign-in: รองรับ password manager + passkey autofill -->
<form action="/signin" method="post">
  <label for="user">อีเมลหรือเบอร์มือถือ</label>
  <input id="user" name="username" type="text" inputmode="email"
         autocomplete="username webauthn" required autofocus>
  <label for="pw">รหัสผ่าน</label>
  <input id="pw" name="password" type="password"
         autocomplete="current-password" required>
  <a href="/forgot">ลืมรหัสผ่าน</a>
  <button>เข้าสู่ระบบ</button>
</form>

<!-- Sign-up: hint ผูกกับช่อง -->
<label for="np">ตั้งรหัสผ่าน</label>
<input id="np" name="new-password" type="password"
       autocomplete="new-password" aria-describedby="np-hint" minlength="15">
<p id="np-hint">อย่างน้อย 15 ตัวอักษร ใช้ประโยคหรือคำหลายคำได้ ไม่ต้องมีสัญลักษณ์</p>
<button type="button" id="tg">แสดงรหัสผ่าน</button>

<!-- OTP -->
<label for="otp">รหัส 6 หลักที่ส่งทาง SMS</label>
<input id="otp" name="otp" type="text" inputmode="numeric"
       autocomplete="one-time-code" pattern="[0-9]{6}" required>
```

```js
// ตรวจรองรับก่อนเรียก conditional UI (web.dev: ใช้ getClientCapabilities)
if (window.PublicKeyCredential?.getClientCapabilities) {
  const c = await PublicKeyCredential.getClientCapabilities();
  if (c.conditionalGet) { /* navigator.credentials.get({publicKey, mediation:'conditional', signal}) */ }
}
```

หมายเหตุ: `minlength="15"` ขึ้นกับนโยบายระบบ ถ้าใช้รหัสผ่านใน MFA ให้ลดเป็น 8 ตาม NIST

## ข้อควรระวังและ myth
- **myth: "ต้องมีตัวใหญ่ ตัวเล็ก ตัวเลข สัญลักษณ์"** NIST ห้ามบังคับ Baymard พบว่ากฎซับซ้อนทำให้จำรหัสยากและ sign-in พลาดตอนกลับมา
- **myth: "เปลี่ยนรหัสทุก 90 วันปลอดภัยกว่า"** NIST ห้ามบังคับตามรอบ
- **myth: "บล็อก paste ช่วยความปลอดภัย"** ทำให้ผู้ใช้ password manager พิมพ์ไม่ได้ และผิด 3.3.8
- **myth: "passkey = ไม่ต้องมีทางสำรอง"** ต้องมี recovery และทางเลือกอื่น ผู้ใช้อาจไม่มีอุปกรณ์/ไม่ซิงก์
- **ข้อควรระวังเรื่อง case study:** Amedia 48% มาจากบริบทนอร์ดิกที่ผูกกับ SMS ไม่ควรอ้างเป็นอัตรายอมรับทั่วไป
- **ข้อควรระวัง autofill:** web.dev autofill guide พูดถึง `autocomplete="off"` สำหรับรหัสที่ไม่ควรบันทึก ส่วน MDN แนะ `off` เฉพาะ CAPTCHA/token ครั้งเดียว ต้องไม่ใช้กับ OTP ที่ต้องการให้ SMS autofill
- **แหล่งไทย:** ไม่พบงานวิจัย UX ด้าน login ของผู้ใช้ไทยที่เป็นอิสระ (ผลค้นเป็นหน้าขายของผู้ให้บริการ SMS/passkey จึงไม่ใช้เป็นหลักฐาน) ให้ใช้บริบทใน `thai-ux-context.md` (LINE Login, OTP ทางเบอร์มือถือเป็นเรื่องปกติ) และทดสอบกับผู้ใช้จริง
- ข้อกำหนดของ App Store (Sign in with Apple, ลบบัญชีในแอป) ไม่ได้ตรวจกับเอกสารต้นฉบับในรอบนี้ ตรวจกับ Apple HIG/App Store Guidelines ก่อนอ้าง

## เกี่ยวข้องกับ
`form-design`, `validation-errors`, `accessibility-foundations`, `screen-readers-aria`, `checkout-payment-ux`, `thai-ux-context`, `dark-patterns-ethics`, `teslers-law-postel`, `buttons-ctas`

## แหล่งอ้างอิง
(เข้าถึงเมื่อ 2026-12-14 ทั้งหมด)
1. W3C WAI, "Understanding SC 3.3.8 Accessible Authentication (Minimum)" (WCAG 2.2) — https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html (แหล่งปฐมภูมิ)
2. NIST, SP 800-63B-4 "Digital Identity Guidelines: Authentication and Authenticator Management" (2025) — https://pages.nist.gov/800-63-4/sp800-63b.html (แหล่งปฐมภูมิ; อ่านเฉพาะ 100,000 ตัวอักษรแรก ส่วน Appendix B ไม่ได้อ่าน)
3. web.dev (Google), "Sign-in form best practices" — https://web.dev/articles/sign-in-form-best-practices
4. web.dev (Google), "Sign-up form best practices" — https://web.dev/articles/sign-up-form-best-practices
5. web.dev (Google), "SMS OTP form best practices" — https://web.dev/articles/sms-otp-form
6. web.dev / Chrome, "Passkey form autofill" — https://web.dev/articles/passkey-form-autofill
7. FIDO Alliance / Passkey Central, "Design Guidelines" (principles) — https://www.passkeycentral.org/design-guidelines/ และ /design-guidelines/principles
8. MDN, "HTML attribute: autocomplete" — https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete
9. Baymard Institute, "Password requirements and password reset" — https://baymard.com/research-articles/password-requirements-and-password-reset
10. Chrome for Developers, "Amedia passkey registrations +100% with WebOTP" (case study) — https://developer.chrome.com/blog/amedia-passkey-webotp-case-study
11. Nielsen Norman Group, "Login Walls Stop Users in Their Tracks" (2014) — https://www.nngroup.com/articles/login-walls/
