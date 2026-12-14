# Inclusive design และผู้ใช้สูงอายุ
> ผู้สูงอายุไม่ใช่ "กลุ่มพิเศษ" แต่เป็นผู้ใช้ที่เจอปัญหา UI ชุดเดียวกับทุกคนหนักกว่า (ตัวเล็ก เป้าเล็ก ภาษายาก ฟอร์มจุกจิก เวลาจำกัด) การแก้ด้วย WCAG 2.2 + แนวปฏิบัติ COGA + ภาษาง่าย ช่วยทุกคนพร้อมกัน

## หลักการ
- **ออกแบบตามความสามารถที่ต่างกัน ไม่ใช่ตามอายุ:** อายุบอกความสามารถได้หยาบมาก คนอายุ 70 ที่ใช้เว็บคล่องก็มี คนอายุ 30 ที่มือสั่นหรือสมาธิสั้นก็มี ใช้ "สถานการณ์/ความสามารถ" (สายตา มือ ความจำ ภาษา เวลา) เป็นตัวตั้ง (W3C WAI: Developing Websites for Older People)
- **W3C สรุปว่า WCAG ครอบคลุมความต้องการส่วนใหญ่ของผู้สูงอายุอยู่แล้ว** (โครงการ WAI-AGE) ดังนั้นฐานคือ WCAG 2.2 AA ส่วนที่เกินจาก AA (เช่น 44px, reading level) เป็นการเลือกทำเพิ่มสำหรับกลุ่มที่เสี่ยง
- **COGA (Making Content Usable for People with Cognitive and Learning Disabilities)** เป็น Working Group Note (29 เม.ย. 2021) ไม่ใช่ข้อบังคับ ไม่กระทบ conformance แต่เป็นชุด pattern ที่ใช้ได้จริงกับผู้สูงอายุ คนอ่านน้อย และคนเหนื่อย/เครียด แบ่งเป็น 8 objective:
  1. เข้าใจว่าสิ่งนี้คืออะไรใช้ยังไง 2. หาของที่ต้องการเจอ 3. เนื้อหาชัดเจน 4. หลีกเลี่ยงและแก้ความผิดพลาด 5. โฟกัสได้ 6. ไม่พึ่งความจำ 7. มีความช่วยเหลือ 8. ปรับแต่งได้
- **พฤติกรรมที่ NN/g พบ (2013):** ผู้สูงอายุทำทีละขั้นอย่างระมัดระวัง ไม่ค่อยลองของใหม่ และโทษตัวเองเมื่อพลาด ดังนั้น error ที่ไม่ชัดและ UI ที่เปลี่ยนบ่อยทำร้ายมากกว่าปกติ

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง / ระดับความมั่นใจ |
|---|---|---|
| Target size ขั้นต่ำ | 24×24 CSS px (AA) มีข้อยกเว้น spacing/inline/equivalent/essential | WCAG 2.2 SC 2.5.8 (spec) |
| Target size แนะนำสำหรับกลุ่มเสี่ยง | 44×44 px (หรือ ≥1 cm จริง) | Apple HIG/WCAG 2.5.5 AAA, ดู `touch-gestures-haptics.md` |
| ขนาดตัวอักษร default | NN/g 2013 แนะ ≥ 12 pt (~16 px) และให้ขยายได้ | NN/g 2013; โน้ต typography ใช้ ≥ 19px สำหรับ body ที่เน้นผู้สูงอายุ (แหล่งต่างกัน ขัดกันที่ระดับ "ขั้นต่ำ" vs "เป้าหมายที่สบาย") |
| Resize text | ขยายได้ถึง 200% โดยไม่เสียเนื้อหา/ฟังก์ชัน | WCAG 1.4.4 AA (อ้างใน W3C WAI) |
| Contrast | ข้อความ 4.5:1 (AA), 7:1 (AAA) | WCAG 1.4.3 / 1.4.6 |
| Time limit | ผู้ใช้ปิด/ปรับ (≥10 เท่า) หรือเตือนก่อนหมดและให้ต่อ ≥ 20 วินาที ต่อได้ ≥ 10 ครั้ง | WCAG 2.2.1 Level A (spec) |
| Redundant Entry | ข้อมูลที่เคยกรอกใน process เดียวกัน ต้อง auto-fill หรือเลือกได้ | WCAG 3.3.7 Level A |
| Accessible Authentication | ห้ามบังคับ cognitive function test (จำรหัส/ทายปริศนา) เว้นมีทางเลือก, เครื่องมือช่วย (password manager, paste), จดจำวัตถุ, หรือเนื้อหาส่วนตัว | WCAG 3.3.8 Level AA |
| Consistent Help | ช่องทางช่วยเหลือที่ซ้ำหลายหน้า ต้องอยู่ลำดับสัมพัทธ์เดิม | WCAG 3.2.6 Level A |
| Reading level | เนื้อหาไม่ควรเกินระดับมัธยมต้น (lower secondary ~7–9 ปีการศึกษา) ไม่งั้นต้องมีฉบับ/ส่วนเสริมที่ง่ายกว่า | WCAG 3.1.5 AAA (ใช้กับไทยได้เชิงหลักการ ไม่มีสูตร Flesch ภาษาไทย) |
| ความยาวประโยค (อังกฤษ) | 15–20 คำ/ประโยค, web ใช้คำน้อยกว่า print ราวครึ่ง | NN/g Plain Language (เป็นแนวปฏิบัติ ไม่ใช่ spec; ไทยไม่มีช่องว่างคั่นคำ ใช้เป็นแนวคิด "ประโยคสั้น หนึ่งความคิด") |

**ตัวเลขจากงานวิจัย NN/g 2013 (ผู้สูงอายุ 65+, 31 คน/29 เว็บ เทียบอายุ 21–55):** success 55.3% vs 74.5%, เวลา 7:49 vs 5:28 นาที, error 2.4 vs 1.1 ต่อ task, satisfaction 4.1 vs 4.6 (สเกล 1–7) ผู้สูงอายุปรับปรุงจากปี 2002 (success 52.5%) แต่ช่องว่างยังอยู่ ข้อควรระวัง: เป็นการทดสอบจากสหรัฐฯ/ประเทศตะวันตก ปี 2013 ใช้เป็นทิศทาง ไม่ใช่ค่าของผู้ใช้ไทยวันนี้ NN/g ระบุว่าความสามารถในการใช้เว็บลดราว 0.8%/ปีระหว่างอายุ 25–60

**บริบทไทย (ใช้อย่างระวัง):**
- สสช. สำรวจ ICT ครัวเรือน 2566: ผู้ใช้อินเทอร์เน็ต ~87.6% ของประชากรอายุ 6+ (ตัวเลขรวมทุกวัย ไม่ใช่เฉพาะผู้สูงอายุ)
- Thairath (24 ธ.ค. 2568) รายงานงาน CMMU มหิดล "Silver Age Technology Adoption": ผู้สูงอายุ 60+ ใช้อินเทอร์เน็ต 18.2% (2560) -> 69.3% (2567) และ 95% ของกลุ่ม Silver Age (50+) มีสมาร์ตโฟน เป็นแหล่งรอง ยังไม่ได้เปิดรายงานต้นฉบับ จึงถือเป็นระดับ "ทิศทาง" ถ้าจะอ้างเป็นตัวเลขในงานจริงให้ไปตรวจที่ สสช./CMMU
- ผลคือ: ผู้สูงอายุไทย "ออนไลน์แล้ว" จำนวนมาก ปัญหาไม่ใช่เข้าไม่ถึงอุปกรณ์ แต่เป็นความยุ่งยาก ความกลัวพลาด/ถูกหลอก และภาษา

## วิธีนำไปใช้ใน UI
**ตัวอักษรและการมองเห็น**
- body ไทย ≥ 16px, ถ้ากลุ่มเป้าหมายหลักคือผู้สูงอายุให้เริ่มที่ 18–19px, line-height ≥ 1.6, ใช้ `rem` เพื่อให้ตาม setting ของผู้ใช้ ห้ามล็อกขนาดด้วย `px` ใน viewport meta (`user-scalable=no`)
- contrast 4.5:1 ขึ้นไป (ผู้สูงอายุสายตาไวต่อ contrast ลดลง ใช้ 7:1 กับข้อความสำคัญได้) ห้ามใช้สีอ่อนบางๆ กับตัวหนังสือบนมือถือ (NN/g 2019 พบข้อความสีอ่อนเป็นปัญหา)
- ปุ่ม/ลิงก์ต้องมี label ข้อความ ไม่ใช่ icon เปล่า (COGA 4.2.5, 4.2.7)

**การกดและการเคลื่อนไหว**
- เป้ากด 44×44 px ขึ้นไป เว้นระยะระหว่างเป้า; หลีกเลี่ยง pull-down/hover menu ที่ต้องชี้แม่น (NN/g 2013)
- ไม่พึ่ง gesture ซับซ้อน (swipe, long-press, drag) เป็นทางเดียว ต้องมีปุ่มทางเลือก
- ไม่ให้ UI เลื่อนหรือเปลี่ยนตำแหน่งเอง (COGA 4.5.1), ไม่ auto-advance carousel

**ภาษาและเนื้อหา (COGA Objective 3)**
- ใช้คำที่กลุ่มเป้าหมายใช้จริง หลีกเลี่ยงศัพท์เทคนิคและคำย่อภาษาอังกฤษเมื่อมีคำไทยธรรมดา ("ออกจากระบบ" ไม่ใช่ "Logout", "ยืนยัน" ไม่ใช่ "Submit")
- ประโยคสั้น ทีละความคิด ใช้ประโยคบอกเล่า ไม่ใช้ประโยคปฏิเสธซ้อน ("ไม่ต้องไม่กรอก"), ไม่ใช้สำนวน/อุปมา (COGA 4.4.2–4.4.4)
- คำสั่งที่มีหลายขั้นให้แยกเป็นข้อๆ เลขลำดับ (4.4.9) และบอก "ขั้นที่ x จาก y"
- ใส่สรุปสั้นด้านบนของเนื้อหายาว (4.4.8) และเว้นว่างให้อ่านสบาย (4.4.10)

**Flow, ฟอร์ม และความจำ (COGA Objective 4–6)**
- ฟอร์มให้อภัย: รับเบอร์/เลขบัตรที่มีขีด วงเล็บ เว้นวรรค (NN/g 2013, 2019; COGA 4.5.8) แล้ว normalize เอง ดู `teslers-law-postel.md`
- error: บอกว่าเกิดอะไร + แก้ยังไง วางใกล้ช่อง เห็นชัด อย่าโทษผู้ใช้ ดู `validation-errors.md`
- ไม่ถามซ้ำ (3.3.7), ไม่ทำข้อมูลหายเมื่อ session หมด (COGA 4.5.9), ย้อนกลับได้ (4.5.2), บอกค่าธรรมเนียม/ผลที่ตามมาตั้งแต่ต้น (4.5.3, 4.8.3)
- login: ไม่บังคับจำรหัสผ่านยาว/ให้ถอดรหัสภาพ (3.3.8) อนุญาต paste และ password manager, มี OTP ทาง SMS/อีเมลหรือ passkey เป็นทางเลือก OTP ต้อง autofill ได้
- เวลา: อย่ามี timeout สั้นโดยไม่เตือน (2.2.1) โดยเฉพาะ OTP/ชำระเงิน/QR ให้เตือนก่อนหมดและต่อเวลาได้
- ทาง "ช่วยเหลือ" ต้องอยู่ที่เดิมทุกหน้า (3.2.6) และมีคนจริงให้ติดต่อ (เบอร์โทร, LINE OA) COGA 4.8.1 ระบุให้มี human help
- action ทำลาย/จ่ายเงินให้มีหน้ายืนยันที่สรุปสิ่งที่จะเกิด ดู `modals-dialogs-sheets.md`

**โฟกัสและความสม่ำเสมอ (Objective 5, 1)**
- หน้าหนึ่งหนึ่ง task, ตัด popup/โฆษณา/ข้อเสนอแทรก, critical path สั้น (4.6.1–4.6.3)
- ตำแหน่งเมนู ชื่อปุ่ม ลำดับขั้นคงที่ตลอด: NN/g 2013 พบผู้สูงอายุจดขั้นตอนไว้ใช้ซ้ำ ถ้า redesign ทำให้ขั้นเปลี่ยนจะเสียทั้งที่จด
- ใช้ pattern คุ้นเคย (Jakob's Law) ปุ่มกลับ ปุ่มหลักสี/ตำแหน่งเดิม

**ปรับแต่งได้ (Objective 8)**
- ให้ปุ่ม "ขยายตัวอักษร" หรือโหมดอ่านง่ายใน settings (ใช้ได้แต่ต้องไม่ใช่ข้ออ้างให้ default เล็ก), เคารพ `prefers-reduced-motion`, `prefers-contrast`, ขนาดตัวอักษรของระบบ

## ตัวอย่างโค้ด
```css
html { font-size: 112.5%; }              /* 18px ตามค่า default; ผู้ใช้ปรับเองยังได้ */
body { font-family: "IBM Plex Sans Thai", "Noto Sans Thai", sans-serif; line-height: 1.7; color: #1d1b16; }
.btn { min-height: 48px; min-width: 48px; padding: 0 20px; font-size: 1rem; }
.btn + .btn { margin-left: 12px; }       /* เว้นระยะ ไม่ให้กดพลาดข้างกัน */
@media (any-pointer: coarse) { .link-row a { display: inline-block; padding-block: 12px; } }
```
```html
<!-- OTP/รหัส: paste และ autofill ต้องได้ ไม่ลบ paste handler -->
<label for="otp">รหัส 6 หลักที่ส่งทาง SMS</label>
<input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6">
<p id="otp-help">รหัสหมดอายุใน 5 นาที ขอรหัสใหม่ได้ที่ปุ่มด้านล่าง</p>
```

## ข้อควรระวังและ myth
- **myth: "ผู้สูงอายุไม่ใช้เทคโนโลยี"** ข้อมูลไทย/สหรัฐฯ ชี้ว่าใช้มากขึ้นเรื่อยๆ (NN/g 2019: 73% ของคน 65+ ออนไลน์ในสหรัฐฯ ปี 2019 อ้าง Pew) ปัญหาอยู่ที่ UI ไม่ใช่ทัศนคติ แต่ผู้สูงอายุไทยเองก็ไม่เป็นก้อนเดียว (60–69 ต่างจาก 80+)
- **myth: "ทำให้ใหญ่แล้วจบ"** ขนาดช่วยสายตา/มือ แต่ปัญหาด้านความจำ ภาษา และ flow ยุ่งยากต้องแก้ด้วยการลดขั้น/ภาษาง่าย
- **อย่าทำ UI แบบเด็ก/มีขนาดใหญ่ผิดสัดส่วนที่ดูเหมือนดูแคลน**; NN/g 2019 พบว่าเนื้อหาที่ทำให้ผู้สูงอายุเป็นกลุ่มแยกค้นยาก ให้ทำ default ที่ดีสำหรับทุกคนแทนการแยกเว็บ "สำหรับผู้สูงอายุ"
- **อย่าอ้างอายุแทนความสามารถ** ใน persona ให้ระบุข้อจำกัดจริง (มือสั่น สายตายาวตามวัย ประสบการณ์ดิจิทัลน้อย) และทดสอบกับคนจริง (ดู `usability-testing.md`) ไม่ใช่แค่ผ่าน checklist
- **COGA ไม่ใช่มาตรฐานที่ต้อง conform** เป็น Note; เกณฑ์ที่เป็น normative คือ WCAG 2.2 (3.3.7, 3.3.8, 3.2.6, 2.2.1 ฯลฯ) อย่าบอกลูกค้าว่า "ผ่าน COGA"
- **ขอบเขตหลักฐาน:** ตัวเลข NN/g เป็นการทดสอบผู้ใช้กลุ่มเล็กในตะวันตก ไม่มีงานทดสอบ Thai UI ขนาดใหญ่ที่หาเจอในรอบนี้ ตัวเลข % อินเทอร์เน็ตผู้สูงอายุไทยมาจากแหล่งรองที่ยังไม่ได้ตรวจกับต้นฉบับ
- ผู้ใช้ยกเลิก/ยอมแพ้เร็ว (NN/g 2013: ผู้สูงอายุถอดใจเร็วกว่าราว 30 วินาที และโทษตัวเอง ~90% ของครั้ง) ดังนั้นอย่าทำ dark pattern หรือ copy ที่ทำให้รู้สึกผิด

## เกี่ยวข้องกับ
`accessibility-foundations`, `screen-readers-aria`, `contrast-wcag`, `fitts-law`, `touch-gestures-haptics`, `thai-typography`, `typography-basics`, `thai-ux-context`, `ux-writing`, `form-design`, `validation-errors`, `teslers-law-postel`, `millers-law-cognitive-load`, `checkout-payment-ux`, `dark-patterns-ethics`, `usability-testing`

## แหล่งอ้างอิง (เข้าถึง 2026-12-14 ทั้งหมด)
1. Jakob Nielsen / NN/g — "Usability for Senior Citizens: Improved, But Still Lacking" 2013 https://www.nngroup.com/articles/usability-seniors-improvements/ (ปฐมภูมิ: งานวิจัยของ NN/g)
2. NN/g — "Usability for Senior Citizens" / ผลรอบ 2018–19 (เผยแพร่ 2019) https://www.nngroup.com/articles/usability-for-senior-citizens/
3. W3C COGA Task Force — "Making Content Usable for People with Cognitive and Learning Disabilities" Working Group Note 29 เม.ย. 2021 https://www.w3.org/TR/coga-usable/ (ปฐมภูมิ)
4. W3C WAI — "Developing Websites for Older People: How Web Content Accessibility Guidelines (WCAG) 2.0 Applies" (Arch & Abou-Zahra, ทบทวน 2018) https://www.w3.org/WAI/older-users/developing/
5. W3C — Understanding SC 2.5.8 Target Size (Minimum) WCAG 2.2, 2023 https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
6. W3C — Understanding SC 3.3.7 Redundant Entry, 2023 https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
7. W3C — Understanding SC 3.3.8 Accessible Authentication (Minimum), 2023 https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
8. W3C — Understanding SC 2.2.1 Timing Adjustable https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
9. W3C — Understanding SC 3.2.6 Consistent Help, 2023 https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
10. W3C — Understanding SC 3.1.5 Reading Level (AAA) https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html
11. NN/g — "Plain Language Is for Everyone, Even Experts" https://www.nngroup.com/articles/plain-language-experts/
12. ไทยรัฐ (24 ธ.ค. 2568) รายงานงาน CMMU มหิดล "Silver Age Technology Adoption" https://www.thairath.co.th/lifestyle/lifestyle45plus/2903927 (แหล่งไทย, แหล่งรอง; ตรวจกับต้นฉบับไม่ได้)
13. สสช. — สำรวจการมีการใช้ ICT ในครัวเรือน พ.ศ. 2566 (ตัวเลขรวม 87.6% ได้จากผลค้นหา ไม่ได้เปิดไฟล์ PDF เพราะ 403) https://www.nso.go.th/nsoweb/storage/survey_detail/2024/20240926140031_25197.pdf
