# บริบทผู้ใช้ไทย (Thai UX context)
> ผู้ใช้ไทยคุ้นกับ LINE, QR จ่ายเงิน, ปี พ.ศ. และเลขบัตร 13 หลัก ดังนั้นฟอร์มและ flow ต้องรับรูปแบบที่คนพิมพ์จริง แล้วค่อยจัดรูปแบบให้ ไม่ใช่บังคับให้ผู้ใช้พิมพ์ตามระบบ

## หลักการ
- ออกแบบจาก **สิ่งที่ผู้ใช้พิมพ์/เห็นในชีวิตจริง** (081-234-5678, 13/12/2569, 1-2345-67890-12-3) แล้วให้ระบบ normalize เอง
- เก็บค่าในรูปแบบมาตรฐาน (E.164, ISO 8601 ค.ศ., ตัวเลขล้วน) แสดงในรูปแบบที่คนไทยอ่านง่าย (แยกสองชั้น)
- ข้อมูลส่วนบุคคลอย่างเลขบัตรประชาชนต้องขอเมื่อจำเป็นจริงเท่านั้น (ดู `dark-patterns-ethics.md`, `form-design.md`)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า/กฎ | แหล่ง / ความมั่นใจ |
|---|---|---|
| LINE ในไทย | ประมาณ 56 ล้าน MAU (ราว 78% ของประชากร) ปลายปี 2025 | DataReportal ผ่านสื่อรอง (Thansettakij, relevantaudience); ตัวเลขเดือนที่อ้างต่างกันเล็กน้อย; ใช้เป็นบริบท ไม่ใช่ตัวเลข spec |
| ปุ่ม LINE Login | สี base `#06C755`, ข้อความขาว `#FFFFFF`, hover = ทับดำ 10%, press = ทับดำ 30%; ใช้ template/ไอคอนทางการ ห้ามเปลี่ยนสัดส่วนไอคอน; padding ซ้ายขวา ≥ ความกว้างฟองคำพูดของไอคอน; ข้อความไม่ตัดบรรทัด | LINE Developers: Login button (primary) |
| LINE Login protocol | v2.1 เป็น OpenID Connect + ID token; v2.0 deprecated; แนะนำ PKCE และใช้ LINE SDK ถ้ามี; ไม่แนะนำวิธีหน้าเว็บกับ native app | LINE Developers: integrate-line-login (primary) |
| LINE deauthorize | เมื่อผู้ใช้ยกเลิกบัญชี/ยกเลิกการเชื่อม ต้อง deauthorize และบอกผู้ใช้ใกล้ฟีเจอร์นั้นหรือในข้อกำหนด | LINE Developers: development-guidelines (primary) |
| Thai QR Payment | BOT สร้างมาตรฐานบนฐาน EMVCo QR (ครอบคลุมบัญชี บัตร e-wallet); ประกาศใช้ร่วมกับ card network ปี 2017; มีโหมด merchant-presented และ consumer-presented | BOT guideline 2562 + BOT press release 41/2017 (primary) |
| พ.ศ. | พ.ศ. = ค.ศ. + 543 (2026 = 2569); เลขวัน/เดือน/ปี แบบ D/M/YYYY เช่น 30/1/2567; เขียนเต็ม "1 มิถุนายน พ.ศ. 2568"; เอกสารราชการมักใช้เลขไทย ๐–๙ | Wikipedia: Date and time notation in Thailand (รอง); Microsoft/Oracle docs ยืนยัน offset |
| เลขบัตรประชาชน | 13 หลัก; หลักแรกไม่ใช่ 0 หรือ 9 (stdnum/Microsoft Purview); check digit: `(11 - (Σ digit[i]×(13-i), i=0..11) mod 11) mod 10` ซึ่งเทียบเท่ากับสูตรของ python-stdnum; จัดกลุ่ม 1-4-5-2-1 | python-stdnum (โค้ดของไลบรารี รอง), Microsoft Purview; **ไม่พบ spec ทางการของกรมการปกครอง** |
| เบอร์มือถือ | 10 หลักรวม 0 นำหน้า (09x/08x/06x ฯลฯ) = +66 ตามด้วย 9 หลัก; ตัด 0 ออกเมื่อใส่ +66 | Wikipedia: Telephone numbers in Thailand, sent.dm (รอง); ไม่พบ NBTC primary |
| เบอร์บ้าน | NSN 8–9 หลัก; กรุงเทพ `02-xxx-xxxx`, ต่างจังหวัดรหัส 2 หลัก เช่น `044-xxx-xxx` | Wikipedia (รอง); ITU plan (ไม่ได้เปิดอ่านจนจบ) |
| รหัสไปรษณีย์ | 5 หลัก; 2 หลักแรก = จังหวัด; กรุงเทพใช้ "แขวง/เขต" แทน "ตำบล/อำเภอ"; **เดารหัสจากโครงสร้างไม่ได้** (บางอำเภอ/หมู่บ้านใช้รหัสข้ามเขต) | Wikipedia: Thai addressing system/Postal codes; Thairath อธิบายหลัก 3–5 ต่างกัน = แหล่งขัดกัน; ข้อมูลเปิด data.go.th/dataset/zipcode |

## วิธีนำไปใช้ใน UI
**Login / สมัคร**
- เสนอ LINE Login เป็นทางเลือกคู่กับอีเมล/เบอร์ (ไม่แทนที่ทั้งหมด); ปุ่มใช้ป้ายทางการ "Log in with LINE" หรือภาษาไทยจากตารางของ LINE ไม่ดัดแปลงสี/ไอคอน; แสดงสถานะสำเร็จเมื่อกลับจาก LINE และมีทาง fallback เมื่อเปิดแอป LINE ไม่ได้ (LINE มีบทความ tips เรื่อง launch ล้มเหลว)
- ขอ scope เท่าที่ใช้ (profile/openid; email ต้องขอสิทธิ์แยก) และบอกก่อนว่าจะได้ข้อมูลอะไร; บัญชีที่ลบต้อง deauthorize
- ใช้ `state` + PKCE ตามเอกสาร LINE (security)

**จ่ายเงิน PromptPay / QR**
- แสดง QR ใหญ่พอสแกน ตัดขอบขาว (quiet zone) ไม่ครอป, ยอดเงินและชื่อผู้รับอยู่ใกล้ QR, ปุ่ม "บันทึก QR" และ "เปิดแอปธนาคาร" สำหรับผู้ใช้มือถือเครื่องเดียวกัน (สแกนจากเครื่องตัวเองไม่ได้)
- บอกเวลาหมดอายุและสถานะ (รอชำระ/สำเร็จ/หมดอายุ) ด้วยข้อความ ไม่ใช้สีอย่างเดียว; ตรวจสถานะเองอัตโนมัติ (polling/webhook) ไม่ให้ผู้ใช้กด "ฉันจ่ายแล้ว" เป็นทางเดียว
- ใช้โลโก้ Thai QR Payment/PromptPay เฉพาะที่ได้สิทธิ์ใช้ตามแนวทางผู้ให้บริการ (ยังไม่ได้ตรวจเงื่อนไขโลโก้)

**วันที่**
- ช่องวันเกิด/วันที่ไทย: แสดง **พ.ศ.** โดยค่าเริ่มต้นสำหรับ UI ภาษาไทย, ถ้ารับ ค.ศ. ต้องบอกชัด; ถ้าผู้ใช้พิมพ์ปี 2 หลัก/ผิด offset (เช่น วันเกิด 2026 ในอนาคต) ให้เตือนแบบ inline
- แยกเก็บ ISO `YYYY-MM-DD` (ค.ศ.) ในระบบ แสดงตาม locale; ระวังสลับ พ.ศ./ค.ศ. ตอนส่ง API
- date picker: เลือกปีแบบ dropdown/พิมพ์ได้ (วันเกิดย้อนหลังหลายสิบปี), เดือนเป็นชื่อไทยเต็ม ไม่ใช่เลขล้วน

**เบอร์โทร / ที่อยู่ / เลขบัตร**
- เบอร์: `<input type="tel" inputmode="tel" autocomplete="tel">` รับ `081-234-5678`, `0812345678`, `+66 81 234 5678`; ตัดขีด/ช่องว่างตอน validate, แปลงเป็น `+66…` ตอนเก็บ; ไม่บังคับให้พิมพ์ขีดเอง (ใช้ mask ที่ลบได้ หรือจัดรูปแบบตอน blur)
- ที่อยู่: แยกช่อง บ้านเลขที่/หมู่/ซอย/ถนน, แขวง-ตำบล, เขต-อำเภอ, จังหวัด, รหัสไปรษณีย์ (`autocomplete` ตาม address tokens); เติมจังหวัด/อำเภอ/ตำบลจากรหัสไปรษณีย์ด้วย **ตารางจริง** ไม่ใช่การเดา; ป้ายเปลี่ยนตามจังหวัด (กรุงเทพ = แขวง/เขต) หรือใช้ป้ายรวม "แขวง/ตำบล"
- เลขบัตร: `inputmode="numeric"` ไม่ใช้ `type="number"` (ตัดเลข 0 และมี spinner); ยอมรับขีด/ช่องว่างแล้วตัดออก; ตรวจ 13 หลัก + checksum และบอกเหตุผลเป็นข้อความ ("เลขบัตรต้องมี 13 หลัก"); checksum ผ่านไม่ได้แปลว่าเลขเป็นของจริงหรือเป็นของเจ้าของ (ต้องยืนยันตัวตนด้วยวิธีอื่น); ซ่อนบางหลักเมื่อแสดงซ้ำ (1-2xxx-xxxxx-xx-3)
- ชื่อ: ไม่ตั้งสมมติฐานว่ามีนามสกุลสั้น/ไม่มีคำนำหน้า; รองรับชื่อไทยยาวและชื่อเล่น (ดู `thai-typography.md` เรื่อง line-height และการตัดคำ)

**ความคาดหวังต่อแอปไทย (สรุปจากแนวปฏิบัติ ไม่ใช่ผลวิจัยเดี่ยว)**
- รองรับภาษาไทยเต็ม, ยืนยัน OTP ทางเบอร์มือถือเป็นเรื่องปกติ (ให้ส่งซ้ำ/เปลี่ยนเบอร์ได้, แสดงเวลานับถอยหลัง), จ่ายผ่าน QR/แอปธนาคาร, แจ้งสถานะผ่าน LINE ได้ถ้าผู้ใช้ยินยอม (ดู `notifications-toasts.md`)
- ข้อความภาษาไทยสุภาพกระชับ ใช้ "คุณ" ไม่ใช้ภาษาราชการ (ดู `ux-writing.md`); ผู้ใช้ไม่ได้ทุกคนเป็นเจ้าของเครื่องเดียว (ครอบครัวใช้เครื่องร่วม)

## ตัวอย่างโค้ด
```js
// เลขบัตรประชาชนไทย: 13 หลัก, หลักแรกไม่ใช่ 0/9, check digit
function validThaiId(raw) {
  const s = raw.replace(/[\s-]/g, '');
  if (!/^\d{13}$/.test(s) || '09'.includes(s[0])) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(s[i]) * (13 - i);
  return (11 - (sum % 11)) % 10 === Number(s[12]);
}
// เบอร์มือถือ -> E.164
const toE164 = (v) => '+66' + v.replace(/\D/g, '').replace(/^(66|0)/, '');
// วันที่: ตรวจใน runtime ของคุณเสมอ (ค่าเริ่มต้นของ th-TH ควรเป็น buddhist)
new Intl.DateTimeFormat('th-TH', { dateStyle: 'long' }).format(new Date()); // เช่น 13 ธันวาคม 2569
new Intl.DateTimeFormat('th-TH-u-ca-gregory', { dateStyle: 'long' }).format(new Date()); // ค.ศ.
```
```html
<input name="national_id" inputmode="numeric" autocomplete="off" maxlength="17" aria-describedby="id-hint">
<input name="phone" type="tel" inputmode="tel" autocomplete="tel">
```

## ข้อควรระวังและ myth
- myth: "ใช้ `type=number` กับเลขบัตร/เบอร์" -> เสีย 0 นำหน้า, scroll เปลี่ยนค่า; ใช้ text + `inputmode`
- myth: "รหัสไปรษณีย์บอกอำเภอ/ตำบลได้เสมอ" -> ไม่จริง Wikipedia ระบุข้อยกเว้น และแหล่งไทยอธิบายหลัก 3–5 ต่างกัน
- ถูกต้องที่ปี: Intl `th-TH` ให้ปี พ.ศ. เป็นค่าเริ่มต้นตามรายงานของแหล่งรอง (lingo.dev) แต่ MDN ไม่ได้บอก; ทดสอบใน browser/Node เป้าหมาย และอย่าอ้างผล `era: "short"` ว่ามี "พ.ศ." โดยไม่ตรวจ
- ตัวเลข LINE 56 ล้านมาจากรายงานทางการค้า/สื่อ ไม่ใช่ spec; อย่าใช้ตัดสินแทนการวิจัยผู้ใช้จริงของคุณ
- ไม่พบเอกสารทางการ (DOPA/NBTC) บนเว็บในรอบนี้ สำหรับ checksum บัตรและความยาวเบอร์ -> ตรวจกับผู้ให้บริการยืนยันตัวตนก่อนใช้งานจริง
- ปี พ.ศ. ในฟอร์มธนาคาร/ราชการบางแห่งรับ ค.ศ. ไม่ได้ ตรวจกฎปลายทาง

## เกี่ยวข้องกับ
`form-design`, `thai-typography`, `ux-writing`, `notifications-toasts`, `dark-patterns-ethics`, `search-filter`, `states-feedback`

## แหล่งอ้างอิง
1. LINE Developers, "Integrating LINE Login with your web app" https://developers.line.biz/en/docs/line-login/integrate-line-login/ (LY Corp., เข้าถึง 2026-12-14) [primary]
2. LINE Developers, "LINE Login development guidelines" https://developers.line.biz/en/docs/line-login/development-guidelines/ (เข้าถึง 2026-12-14) [primary]
3. LINE Developers, "LINE Login button" https://developers.line.biz/en/docs/line-login/login-button/ (เข้าถึง 2026-12-14) [primary]
4. LINE Developers, "PKCE support for LINE Login" https://developers.line.biz/en/docs/line-login/integrate-pkce (เข้าถึง 2026-12-14) [primary]
5. ธนาคารแห่งประเทศไทย, Policy guideline (2562/2019) https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2562/EngPDF/25620084.pdf (เข้าถึง 2026-12-14) [primary]
6. ธนาคารแห่งประเทศไทย, Press release 41/2017 https://www.bot.or.th/content/dam/bot/documents/en/news-and-media/news-pdf/2017/n4160e.pdf (เข้าถึง 2026-12-14) [primary]
7. Wikipedia, "Date and time notation in Thailand" https://en.wikipedia.org/wiki/Date_and_time_notation_in_Thailand (เข้าถึง 2026-12-14)
8. MDN, "Intl.DateTimeFormat" https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat (เข้าถึง 2026-12-14)
9. python-stdnum, th/pin.py https://sources.debian.org/src/python-stdnum/2.2-1/stdnum/th/pin.py (เข้าถึง 2026-12-14)
10. Microsoft Purview, Thai population identification code https://learn.microsoft.com/sv-se/purview/sit-defn-thai-population-identification-code (เข้าถึง 2026-12-14)
11. Wikipedia, "Telephone numbers in Thailand" https://en.wikipedia.org/wiki/Telephone_numbers_in_Thailand (เข้าถึง 2026-12-14)
12. Wikipedia, "Thai addressing system" https://en.wikipedia.org/wiki/Thai_addressing_system และ ข้อมูลรหัสไปรษณีย์ https://data.go.th/en/dataset/zipcode (เข้าถึง 2026-12-14)
13. Thansettakij, สถิติ LINE (อ้าง DataReportal Digital 2025: Thailand) https://www.thansettakij.com/business/marketing/625442 และ https://datareportal.com/reports/digital-2025-thailand (เข้าถึง 2026-12-14)
