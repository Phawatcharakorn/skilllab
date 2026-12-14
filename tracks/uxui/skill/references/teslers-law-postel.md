# Tesler's Law และ Postel's Law
> ความซับซ้อนที่ลดไม่ได้ต้องมีใครสักฝ่ายแบกเสมอ (Tesler) ให้ระบบแบกแทนผู้ใช้ในจุดที่ทำได้ เช่น รับ input ได้หลายรูปแบบแล้ว normalize เอง แต่ส่งออกให้เป็นรูปแบบเดียวที่เข้มงวด (Postel) โดยรู้ขอบเขตว่า "ยืดหยุ่น" ไม่ใช่ "รับทุกอย่าง"

## หลักการ
**Tesler's Law (Conservation of Complexity)**
- ทุกระบบมีความซับซ้อนแกนกลางที่ตัดทิ้งไม่ได้ ทำได้แค่ย้ายว่าจะอยู่ที่ระบบ/ทีมพัฒนา หรืออยู่ที่ผู้ใช้ (Laws of UX)
- Larry Tesler เสนอแนวคิดนี้สมัยอยู่ Xerox PARC กลางทศวรรษ 1980 ปรากฏในบทสัมภาษณ์ใน *Designing for Interaction* ของ Dan Saffer; ข้อโต้แย้งที่ถูกอ้างต่อกัน: วิศวกรควรเสียเพิ่มหนึ่งสัปดาห์เพื่อลดความซับซ้อน ดีกว่าให้ผู้ใช้หลายล้านคนเสียคนละหนึ่งนาที (Laws of UX; เป็นข้อโต้แย้งเชิงเศรษฐศาสตร์ ไม่ใช่ผลวิจัย)
- ข้อโต้แย้ง: Bruce Tognazzini ว่าเมื่อทำให้แอปง่ายขึ้น ผู้ใช้มักไปทำงานที่ซับซ้อนขึ้นแทน ความซับซ้อนจึงไม่ลดลงในภาพรวม
- ตัวอย่างที่ถูกอ้างบ่อย: copy/paste (Tesler ทำที่ PARC) ย้ายภาระจากผู้ใช้ไปที่ระบบ ตัวอย่างนี้มาจากแหล่งรอง (บล็อก) ยังไม่ได้เทียบกับแหล่งปฐมภูมิ

**Postel's Law (Robustness Principle)**
- ต้นฉบับ: RFC 761 (TCP, มกราคม 1980, Jon Postel เป็น Editor) หัวข้อ 2.10 "be conservative in what you do, be liberal in what you accept from others" ส่วน RFC 760 ใช้คำใกล้เคียง (conservative in its sending behavior, liberal in its receiving behavior) และ RFC 1958 สรุปเป็น "Be strict when sending and tolerant when receiving" (อ้างใน RFC 9413)
- สำนวน "liberal in what you accept, conservative in what you send" ที่เห็นทั่วไปเป็นการเรียบเรียงใหม่ ไม่ใช่ข้อความต้นฉบับ
- Laws of UX ตีความสำหรับ UI: ส่งออกให้ตรง spec/สม่ำเสมอ แต่รับ input ที่ไม่ตรงเป๊ะได้เมื่อ "ความหมายชัด"; ตั้งขอบเขตชัดและให้ feedback
- 1989 (RFC 1122, ผ่าน Wikipedia) Braden เสริมให้ระวัง input ที่ประสงค์ร้าย

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ข้อเท็จจริง | ค่า/ข้อสรุป | แหล่ง |
|---|---|---|
| ผู้ใช้พิมพ์เลขหลายแบบแม้มีตัวอย่าง | 89% ของผู้ทดสอบ checkout พิมพ์เลขแตกต่างกันหลายแบบ; ช่องโทรศัพท์ 89% (desktop) ละเลยตัวอย่างที่แสดง | Baymard (Holst, 2021, อัปเดต 2025) |
| คำแนะนำ Baymard | "Allow users to input their data in any formatting they want"; ถ้าต้องจำกัด ให้ใช้ตัวอย่างหรือ input mask | Baymard |
| ตัวคั่นเบอร์ใน `tel:` URI | `-` `.` `()` เป็นแค่ตัวช่วยอ่าน ไม่มีผลต่อการโทร; รูปสากลขึ้นต้น `+` ตาม E.123/E.164 | RFC 3966 (2004) |
| คีย์บอร์ดมือถือ | `type="tel"` เปิด keypad โทรศัพท์; ไม่ใช้ `type="number"` กับ ID/เลขบัญชี | web.dev (Dutton) |
| iOS phone keypad | พิมพ์วงเล็บ/ขีดไม่ได้ จึงห้ามบังคับให้ใส่อักขระพิเศษ | Baymard touch keyboard (ผ่านผลค้นหา) |
Baymard ไม่พบ finding เฉพาะเรื่องบัตรเครดิตจากการค้นรอบนี้ อย่าอ้างว่ามี

## วิธีนำไปใช้ใน UI
- **รับกว้าง:** ช่องเบอร์/เลขบัตร/รหัสไปรษณีย์รับ space, `-`, `.`, `()`, `+66`, `0xx` โดย strip ตัวคั่นก่อนตรวจ ห้าม error เพราะมีขีดหรือเว้นวรรค
- **normalize ฝั่งระบบ:** เก็บรูปมาตรฐานเดียว (เบอร์ E.164 เช่น `+66812345678`) แสดงกลับเป็นรูปอ่านง่ายหนึ่งแบบทั้งระบบ
- **ส่งออกเข้มงวด:** ค่าที่ส่ง API/เก็บ DB/แสดงผลต้องรูปแบบเดียว ตรวจ schema ก่อนส่ง
- **ยืนยันสิ่งที่เข้าใจ:** หลัง blur แสดงค่าที่ normalize แล้ว (เช่น "+66 81 234 5678") ให้ผู้ใช้เห็นว่าระบบตีความอย่างไร และแก้ได้
- **ขอบเขตชัด:** ถ้ารับไม่ได้ ให้บอกเกณฑ์จริงและวิธีแก้ ไม่ใช่ "invalid" (ดู `validation-errors.md`) ถ้าเดาไม่ได้อย่างปลอดภัย ให้ถาม ไม่เดา
- **ย้ายภาระสู่ระบบ (Tesler):** ใช้ autocomplete, default ที่ฉลาด, ตรวจ/ทำให้อัตโนมัติ, auto-detect ประเทศ ก่อนเพิ่มช่อง/ตัวเลือกให้ผู้ใช้ แต่ถ้าผู้เชี่ยวชาญต้องการควบคุม ให้ซ่อนตัวเลือกขั้นสูงไว้ (progressive disclosure) ไม่ลบทิ้ง
- **Web vs mobile:** มือถือเน้น `inputmode`/`type="tel"` + autofill; เดสก์ท็อปอาจใช้ input mask ที่ไม่ขวางการวาง (paste)

## ตัวอย่างโค้ด
```html
<label for="tel">เบอร์โทรศัพท์</label>
<input id="tel" name="tel" type="tel" autocomplete="tel" inputmode="tel"
       aria-describedby="tel-hint">
<p id="tel-hint">พิมพ์แบบไหนก็ได้ เช่น 081-234-5678 หรือ +66 81 234 5678</p>
```
```js
// รับกว้าง -> normalize เป็น E.164 ของไทย (ตัวอย่างอย่างง่าย ใช้ libphonenumber ใน production)
function normalizeThaiPhone(raw) {
  let s = raw.replace(/[\s().-]/g, '');          // ตัดตัวคั่น
  if (s.startsWith('+66')) s = '0' + s.slice(3);
  else if (s.startsWith('0066')) s = '0' + s.slice(4);
  if (!/^0\d{8,9}$/.test(s)) return null;        // เข้มงวดที่ขาออก
  return '+66' + s.slice(1);
}
```

## ข้อควรระวังและmyth
- **Postel ไม่ใช่ "รับทุกอย่าง":** RFC 9413 (Thomson & Schinazi, IAB, 2023) ชี้ว่าการยอมรับ input ผิดสเปกนานๆ ทำให้ความผิดกลายเป็นมาตรฐานโดยพฤตินัย (protocol decay, "bug-for-bug compatible") และบังเกิดช่องโหว่ได้; แนะนำ extensibility ที่ออกแบบไว้ และ "virtuous intolerance" ที่มี spec รองรับ
- ในฟอร์ม ความยืดหยุ่นใช้ได้เมื่อ **ความหมายชัดและแปลงได้ปลอดภัย** (ตัวคั่นเบอร์) ไม่ใช่เดาเจตนา เช่น เดาที่อยู่จากรหัสไปรษณีย์ (ดู `thai-ux-context.md`)
- ยืดหยุ่นฝั่งหน้าจอ ไม่ได้แปลว่าข้ามการ validate ฝั่ง server และ sanitize เสมอ (web.dev; Braden 1989 ให้สมมติว่า input อาจประสงค์ร้าย)
- Tesler ไม่ได้แปลว่า "ซ่อนทุกอย่าง": ลดจนสูญเสียการควบคุมหรือความโปร่งใส (เช่นซ่อนค่าธรรมเนียม) เป็นการย้ายภาระผิดที่ และอาจเป็น dark pattern (ดู `dark-patterns-ethics.md`)
- "ความซับซ้อนคงที่" เป็นข้อสังเกตเชิงออกแบบ ไม่ใช่กฎฟิสิกส์ มีกรณีที่ลดความซับซ้อนแกนกลางได้จริงด้วยการตัดฟีเจอร์ ข้อโต้แย้ง Tognazzini ก็ยังเป็นเพียงข้อสังเกต
- ไม่พบแหล่งไทยต้นฉบับเฉพาะสองกฎนี้ ใช้บริบทไทยจาก `thai-ux-context.md` (เบอร์ +66, เลขบัตร 13 หลัก)

## เกี่ยวข้องกับ
form-design, validation-errors, thai-ux-context, jakobs-law, hicks-law, millers-law-cognitive-load, dark-patterns-ethics, navigation-ia

## แหล่งอ้างอิง
1. https://lawsofux.com/postels-law/ — Jon Yablonski, Laws of UX (เข้าถึง 2026-12-14)
2. https://lawsofux.com/teslers-law/ — Jon Yablonski, Laws of UX (เข้าถึง 2026-12-14)
3. https://www.rfc-editor.org/rfc/rfc761.txt — Jon Postel (Editor), RFC 761 TCP, ม.ค. 1980 หัวข้อ 2.10 (เข้าถึง 2026-12-14)
4. https://www.rfc-editor.org/rfc/rfc9413.html — Thomson & Schinazi, RFC 9413 Maintaining Robust Protocols, IAB, มิ.ย. 2023 (เข้าถึง 2026-12-14)
5. https://www.rfc-editor.org/rfc/rfc3966.html — H. Schulzrinne, RFC 3966 The tel URI, ธ.ค. 2004 (เข้าถึง 2026-12-14)
6. https://baymard.com/blog/input-fields — Christian Holst, Baymard Institute, 2021 (อัปเดต 2025) (เข้าถึง 2026-12-14)
7. https://web.dev/articles/sign-in-form-best-practices — Sam Dutton, web.dev (เข้าถึง 2026-12-14)
8. https://www.nngroup.com/videos/teslers-law/ — Nielsen Norman Group (เห็นเฉพาะสรุปหน้า ไม่ได้ดู transcript)
9. https://en.wikipedia.org/wiki/Robustness_principle — Wikipedia (แหล่งรอง ใช้ประวัติ Braden 1989, Rose 2001, 2023)
