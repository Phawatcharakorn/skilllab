# Typography ภาษาไทย
> ไทยเรียงวรรณยุกต์/สระซ้อนกันได้ถึง 4 ระดับแนวตั้ง ไม่มีช่องว่างระหว่างคำ และไม่ควรใส่ letter-spacing: ใช้ line-height สูงกว่าอังกฤษ (heuristic 1.6–1.8 ต้องทดสอบกับฟอนต์จริง), ฟอนต์แบบมีหัว (looped) สำหรับอ่านยาว, ปล่อยให้เบราว์เซอร์ตัดคำ และใช้ `<wbr>`/ZWSP เฉพาะจุดที่จำเป็น

## หลักการ
- **Cluster แนวตั้ง:** พยัญชนะหนึ่งตัวมีสระบน/ล่างและวรรณยุกต์ซ้อนได้ Microsoft แบ่งชั้น mark เป็น ABOVE1–4 และ BELOW1–2 (เช่น ั ิ ี ึ ื อยู่ชั้นแรก, ็ ํ ชั้นสอง, ่ ้ ๊ ๋ ชั้นสาม, ์ ชั้นสี่) และสระประกอบมีได้ถึง 4 glyph + วรรณยุกต์ (W3C thai-lreq) ความสูงของ cluster จึงมากกว่าละติน
- **Mark ต้องถูกวางโดยฟอนต์:** การวางสระ/วรรณยุกต์พึ่ง OpenType `ccmp`, `mark`, `mkmk` (Microsoft) ฟอนต์ที่ไม่มีฟีเจอร์เหล่านี้ทำให้ mark ชนกันหรือลอยผิดที่ ดังนั้นเลือกฟอนต์ที่ทำมาสำหรับไทยจริง
- **มีหัว (looped) กับไม่มีหัว (loopless):** หัวหรือ terminal loop คือหนึ่งในตัวแบ่งหลักของแบบอักษรไทย แบบมีหัวคือขนบดั้งเดิม แบบไม่มีหัวเรียกว่า "Roman-like" เกิดทศวรรษ 1970 (มานพ ศรีสมพร) นิยมในงานโฆษณาและ display การใช้กับ body text ยังถกเถียงกัน (Wikipedia)
- **ไม่มีช่องว่างระหว่างคำ:** ช่องว่างในไทยคั่นวลี/ประโยค ไม่ใช่คำ (W3C thai-lreq) เบราว์เซอร์จึงต้องใช้พจนานุกรมหาจุดตัดบรรทัด (CSS Text 3 §5: "a lexical resource is needed")
- **letter-spacing:** CSS Text 3 ระบุว่าสำหรับไทย หน่วยที่ควรเว้นอาจเล็กกว่า grapheme cluster และ MDN เตือนว่าบางระบบเขียนไม่ควรมี letter-spacing เลย (ยกตัวอย่างอาหรับ ไม่ได้ระบุไทยตรงๆ) การใส่ค่าเป็นบวกยังปิด optional ligature ด้วย (MDN) ข้อสรุป "ห้ามใส่กับไทย" เป็นแนวปฏิบัติของ skill นี้ มาจากเหตุผลข้างต้น ไม่ใช่ข้อห้ามใน spec

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง / สถานะ |
|---|---|---|
| line-height body ไทย | 1.6–1.8 (unitless) | **heuristic ของ skill** ไม่พบแหล่งปฐมภูมิที่ระบุตัวเลข W3C thai-lreq §8.4 ยังเป็น "tbc" ต้องทดสอบกับฟอนต์จริง |
| line-height ที่ทำให้ mark ถูกตัด | 1.1 (ระดับหัวข้อ) | Discourse bug report: ขึ้น ้ ขึ้น ถูก clip ที่ 1.1em ผู้รายงานชี้ว่าต้องแก้ที่ CSS ไม่ใช่ฟอนต์ (แหล่งรอง กรณีเดียว) |
| line-height ขั้นต่ำสำหรับ override | 1.5 | WCAG 1.4.12 (ผู้ใช้ override ได้ ระบบต้องไม่พัง) |
| letter-spacing ข้อความไทย | `normal` (0) | แนวปฏิบัติ ดูหลักการ |
| ขนาด body | ≥ 16px (ฟอนต์ไทยดูเล็กกว่าละตินที่ขนาดเท่ากัน ควรเริ่ม 16–18px) | 16px จาก ODPHP/Smashing (ดู `typography-basics`); "ดูเล็กกว่า" เป็นข้อสังเกตเชิงปฏิบัติ ไม่มีแหล่งวัด |
| Intl.Segmenter | Chrome 87, Edge 87, Firefox 125; Baseline เม.ย. 2024 | web.dev / MDN (ไม่ได้ยืนยันเลขรุ่น Safari ในรอบนี้) |
| `word-break: auto-phrase` | experimental | MDN |
| `word-break: manual` | อยู่ใน spec ไม่มีเบราว์เซอร์ไหนรองรับ | MDN |

### ฟอนต์ไทยฟรี (ตรวจสถานะลิขสิทธิ์เท่าที่หาได้)
| ฟอนต์ | ลักษณะ | License / หมายเหตุ |
|---|---|---|
| IBM Plex Sans Thai | loopless; มี **IBM Plex Sans Thai Looped** เป็นคู่แบบมีหัว | OFL-1.1 (github.com/IBM/plex) ออกแบบโดย Cadson Demak (ข้อมูลจากผลค้นหา ไม่ได้ยืนยันจากหน้า repo) |
| Noto Sans Thai / Noto Sans Thai Looped | มีทั้งสองแบบ | Wikipedia ระบุว่า Noto มีทั้ง looped/loopless; license ไม่ได้ตรวจในรอบนี้ (Noto ปกติเป็น OFL) |
| Anuphan | loopless ที่ derive จาก IBM Plex Thai โดย Mint Tantisuwanna (Cadson Demak) | license ยังไม่ยืนยัน: Fontsource ระบุว่าโครงการเป็น "self-improvement/educational" ตรวจ GitHub cadsondemak/Anuphan ก่อนใช้เชิงพาณิชย์ |
| Sarabun | looped แบบราชการ เรียบ อ่านยาวได้ | OFL; มาจาก TH Sarabun New (SIPA 2010–11, สุภกิจ เฉลิมลาภ); เป็นฟอนต์เอกสารราชการตั้งแต่ 2010 |
| LINE Seed Sans TH | loopless โมเดิร์น | license ไม่ยืนยัน (แหล่งรองว่าใช้ฟรีทั้งส่วนตัว/เชิงพาณิชย์ แต่ห้ามขายตัวฟอนต์) อ่าน README ต้นทางก่อน |
- คู่ที่ปลอดภัย: ข้อความยาว = แบบมีหัว (Plex Sans Thai Looped, Noto Sans Thai Looped, Sarabun); UI/หัวข้อสั้น = แบบไม่มีหัวได้
- **หลักฐานเรื่องอ่านง่าย:** Wikipedia อ้าง pilot study ปี 2018 ว่าผู้อ่านไทยพลาดมากขึ้นกับ Roman-like และยกตัวอย่าง พ.ร.บ. กับ W.S.U. ที่แทบเหมือนกันเมื่อไม่มีหัว นี่เป็น pilot ผ่านแหล่งรอง ไม่ใช่ผลสรุปที่แน่ชัด

## วิธีนำไปใช้ใน UI
**Web**
- ตั้ง `lang="th"` ที่ `<html>` เพื่อให้เบราว์เซอร์เลือก dictionary และ font fallback ถูก
- ตั้ง line-height ตามภาษา: `:lang(th) { line-height: 1.7 }` หัวข้อไทยอย่าต่ำกว่า ~1.3 แล้วทดสอบด้วยคำ "ที่สูงที่สุด" เช่น ปั้ ขึ้ ผู้ ปู่ ญี่ ฎู
- อย่าใช้ `height`/`overflow: hidden`/`line-clamp` ที่ตัดบรรทัดแน่นๆ โดยไม่มี padding บน-ล่าง วรรณยุกต์ถูกตัดได้
- ปุ่ม/chip/input ที่มี `line-height: 1` ต้องเพิ่ม padding แนวตั้งหรือตั้ง line-height ≥ 1.4 สำหรับไทย
- ห้าม `letter-spacing`, `text-transform: uppercase` (ไทยไม่มี case) ใน label ไทย; ถ้า component เดียวกันมีทั้งไทยและอังกฤษ ให้ override ด้วย `:lang(th)`
- การตัดบรรทัด: ใช้ `overflow-wrap: anywhere` หรือ `break-word` กับ URL/ชื่อยาวเท่านั้น **อย่าใช้ `word-break: break-all` กับข้อความไทย** เพราะตัดกลางคำ (MDN: break ที่จุดล้นพอดี)
- ถ้าต้องกันการตัดผิดจุด (ชื่อเฉพาะ, วลี): ใส่ `<wbr>` หรือ ZWSP (U+200B) ในจุดที่ต้องการให้ตัดได้ และห่อวลีที่ห้ามแตกด้วย `white-space: nowrap` (Microsoft แนะนำให้ฟอนต์ไทยมี ZWSP)
- `text-align: justify` กับไทยเสี่ยงช่องว่างผิดจังหวะเพราะไม่มีช่องว่างคำ (W3C thai-lreq ชี้ว่าเป็นประเด็นเปิด) ใช้ `text-align: start`
- ใช้ `text-wrap: balance` กับหัวข้อสั้นได้ แต่ต้องทดสอบ (ไม่ได้ยืนยันพฤติกรรมกับไทยจากแหล่งในรอบนี้)
**Mobile**
- iOS/Android ใช้ฟอนต์ระบบ (Thonburi/Sukhumvit บน iOS, Noto Sans Thai บน Android) ซึ่งมี mark positioning ครบ ถ้าฝังฟอนต์เอง ต้องทดสอบ Dynamic Type/ขนาดฟอนต์ใหญ่ และ line-height ที่ระบบคำนวณ (ไม่ได้ตรวจกับแหล่งปฐมภูมิในรอบนี้)

## ตัวอย่างโค้ด
```css
html { font-size: 100%; }
:lang(th) {
  font-family: "IBM Plex Sans Thai Looped", "Noto Sans Thai Looped", "Sarabun", system-ui, sans-serif;
  line-height: 1.7;
  letter-spacing: normal;
  text-transform: none;
  text-align: start;
}
:lang(th) :is(h1, h2, h3) { line-height: 1.35; } /* ทดสอบ ปั้ ขึ้ ผู้ ก่อน */
.prose :lang(th) { overflow-wrap: break-word; }   /* ไม่ใช้ word-break: break-all */
.nowrap { white-space: nowrap; }                  /* วลีที่ห้ามแตก */
```
```html
<p lang="th">ค่าธรรมเนียม<wbr>การโอนเงิน<wbr>ระหว่างประเทศ</p>
```
```js
// หาตำแหน่งคำฝั่ง client (Baseline เม.ย. 2024)
const seg = new Intl.Segmenter('th', { granularity: 'word' });
[...seg.segment('ภาษาไทยไม่มีช่องว่าง')].map(s => s.segment);
```

## ข้อควรระวังและ myth
- **myth: "ไทยใช้ line-height 1.8 เสมอ":** ไม่มี spec ระบุ เป็นช่วงที่ฟอนต์ส่วนใหญ่ปลอดภัย ฟอนต์ที่มี ascent/descent ใหญ่ในตัวอาจดูโล่งเกินที่ 1.8
- **myth: "loopless อ่านง่ายกว่าเพราะดูโมเดิร์น":** หลักฐานเท่าที่พบ (pilot study 2018 ผ่าน Wikipedia) ไปทางตรงข้ามสำหรับข้อความยาว
- **myth: "ใส่ letter-spacing ให้ดูโปร่ง":** ทำให้ mark/ cluster ไม่สัมพันธ์กัน ปิด ligature และไม่มีช่องว่างคำให้ชดเชย
- **ข้อความไทยไม่ตัดคำ:** อย่าแก้ด้วยการใส่ space เทียม เพราะ screen reader และการค้นหาเสียหาย ใช้ `<wbr>`/ZWSP แทน (ZWSP มีผลกับการค้นหา/คัดลอก ต้องทดสอบ)
- **ข้อมูลที่ยังไม่แน่:** พฤติกรรมตัดบรรทัดไทยของ Safari เทียบ Chrome/Firefox ไม่ได้ยืนยัน, `auto-phrase` ยังทดลอง, ค่า line-height ที่แน่นอนไม่มีแหล่งปฐมภูมิ
- **ฟอนต์ license:** Anuphan และ LINE Seed Sans TH ยังไม่ยืนยัน license ต้นทางในรอบนี้ ตรวจก่อนใช้ในงานจริง

## เกี่ยวข้องกับ
`typography-basics`, `visual-hierarchy`, `contrast-wcag`, `thai-ux-context`

## แหล่งอ้างอิง
1. W3C Internationalization WG, "Thai Script Resources / Thai Layout Requirements" — https://www.w3.org/TR/thai-lreq/ (DNOTE ไม่ใช่ standard) เข้าถึง 2026-12-13
2. Microsoft, "Developing OpenType Fonts for Thai Script" (2022) — https://learn.microsoft.com/en-us/typography/script-development/thai เข้าถึง 2026-12-13
3. Wikipedia, "Thai typography" — https://en.wikipedia.org/wiki/Thai_typography (แหล่งรอง) เข้าถึง 2026-12-13
4. MDN, `word-break` — https://developer.mozilla.org/en-US/docs/Web/CSS/word-break เข้าถึง 2026-12-13
5. MDN, `letter-spacing` — https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing เข้าถึง 2026-12-13
6. W3C, CSS Text Module Level 3 — https://www.w3.org/TR/css-text-3/ เข้าถึง 2026-12-13 (อ่านเฉพาะครึ่งแรก ไม่ได้อ่านหัวข้อ letter-spacing/text-justify)
7. IBM, "Plex" repository (OFL-1.1; Sans Thai และ Looped) — https://github.com/IBM/plex เข้าถึง 2026-12-13
8. web.dev / MDN, "Intl.Segmenter is now part of Baseline" (2024) — https://web.dev/blog/intl-segmenter เข้าถึง 2026-12-13 (ข้อมูลจากผลค้นหา)
9. Discourse Meta, "In title bar, Ñ, Ằ, ขึ้น and similar diacriticals are clipped in Linux" — https://meta.discourse.org/t/in-title-bar-n-and-similar-diacriticals-are-clipped-in-linux/67303 เข้าถึง 2026-12-13 (ข้อมูลจากผลค้นหา)
10. Fontsource, Anuphan / Sarabun — https://fontsource.org/fonts/anuphan/about , https://fontsource.org/fonts/sarabun/about เข้าถึง 2026-12-13 (ข้อมูลจากผลค้นหา)
11. W3C, "Thai Gap Analysis" — https://www.w3.org/TR/thai-gap เข้าถึง 2026-12-13 (เห็นเฉพาะในผลค้นหา)
