# Dark patterns และจริยธรรม (Deceptive patterns)
> Deceptive pattern คือการออกแบบที่หลอกให้ผู้ใช้ทำสิ่งที่ไม่ได้ตั้งใจ เช่น ยินยอม จ่ายเงิน หรือติดสมาชิก ทางที่ซื่อตรงคือทำให้ทางเลือกที่ผู้ใช้ต้องการ "เห็นชัด เท่ากัน และย้อนกลับได้ง่าย"

## หลักการ
- **นิยาม:** deceptive.design (เดิมชื่อ darkpatterns.org, เว็บระบุว่าเผยแพร่ "since 2010") ว่า pattern ที่ "trick people into doing things they didn't mean to" NN/g ขยายว่าเป็นการออกแบบที่ดัน (push) ผู้ใช้ไปสู่ทางเลือกที่เอื้อบริษัทด้วยการหลอก ชี้นำผิดทาง ทำให้อาย หรือขวาง ทำให้เสียเงิน เสียข้อมูลส่วนตัว และเสียอำนาจควบคุม
- **ผู้ใช้ที่เปราะบางโดนหนักกว่า** (เวลาน้อย, ความรู้หนังสือต่ำ: NN/g) จึงต้องออกแบบโดยนึกถึงผู้ใช้ที่เปราะบางที่สุด
- **โน้มน้าว (persuasion) vs หลอก (deception):** social proof, scarcity, anchoring ใช้ได้ **เมื่อข้อมูลจริง** (NN/g) เส้นแบ่งคือ "ผู้ใช้ตัดสินใจด้วยข้อมูลจริงและเต็มใจหรือไม่"
- **ข้อมูลเชิงประจักษ์:** Mathur et al. (CSCW 2019) crawl ~11K เว็บช้อปปิ้ง (~53K หน้าสินค้า) พบ 1,818 instances ใน 15 ชนิด/7 หมวด บน 1,254 เว็บ (~11.1% ซึ่งผู้เขียนว่าเป็นค่าต่ำกว่าจริง) และพบ 22 third party ที่ขาย dark pattern เป็นบริการสำเร็จรูป
- **ผลต่อ trust:** NN/g บอกว่า pattern ที่ชัดทำให้ผู้ใช้โกรธ/รังเกียจ แต่แบบอ่อนมักไม่ถูกสังเกต จึงอย่าพึ่งให้ผู้เข้าร่วมทดสอบจับได้เอง (ไม่มีตัวเลข churn/trust จากแหล่งที่อ่านรอบนี้)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

### ประเภท (Brignull / deceptive.design มี 18 ประเภท)
| กลุ่ม | ประเภท |
|---|---|
| ขวางทาง | Obstruction, Hard to cancel, Forced action, Nagging |
| ซ่อน/แอบ | Sneaking, Hidden costs, Hidden subscription, Preselection, Visual interference, Comparison prevention |
| หลอกด้วยข้อความ/อารมณ์ | Trick wording, Confirmshaming, Fake urgency, Fake scarcity, Fake social proof, Disguised ads |
| อื่นๆ | Addictive design, Currency confusion |
แหล่ง: deceptive.design/types (ดึง 2026-12-13) รายการนี้ไม่ใช่ taxonomy เดียวที่ใช้กัน: Mathur ใช้ 7 หมวด (ไม่ได้ดึงรายชื่อหมวดเต็มรอบนี้), EDPB ใช้ 6 หมวดด้านล่าง

### EDPB Guidelines 03/2022 v2.0 (24 ก.พ. 2023, โซเชียลมีเดีย) 6 หมวดตาม "ผลต่อผู้ใช้"
| หมวด | ความหมายย่อ |
|---|---|
| Overloading | คำขอ/ข้อมูล/ตัวเลือกท่วม จนยอมแชร์เกิน (เช่น continuous prompting, privacy maze) |
| Skipping | ออกแบบให้ผู้ใช้ลืมหรือไม่คิดถึงเรื่องข้อมูล (deceptive snugness, look over there) |
| Stirring | ใช้อารมณ์/ภาพชี้นำ (emotional steering, hidden in plain sight) |
| Obstructing | ขวาง/ทำให้ยากหรือเป็นไปไม่ได้ (dead end, longer than necessary, misleading action) |
| Fickle | UI ไม่คงที่ สับสน (language discontinuity) |
| Left in the dark | ซ่อนข้อมูลหรือเครื่องมือควบคุม (conflicting/ambiguous information) |
EDPB ระบุเองว่ารายการตัวอย่างและ best practice "ไม่ครบถ้วน (not exhaustive)"

### กฎหมายและเกณฑ์ที่ตรวจได้
| เรื่อง | เกณฑ์ | แหล่ง/ความมั่นใจ |
|---|---|---|
| PDPA ไทย: ความยินยอม | ขอก่อนหรือขณะประมวลผล; แจ้งวัตถุประสงค์ก่อน; วัตถุประสงค์เฉพาะเจาะจง; **คำขอแยกจากข้อความ/เอกสารอื่น**; ภาษาไม่กำกวม อ่านง่าย ไม่หลอก; ให้โดยอิสระ; ห้ามใช้ความยินยอมเป็นเงื่อนไขของสัญญา/บริการหากข้อมูลนั้นไม่จำเป็นต่อบริการ | Deloitte PDPA Alert 28 พ.ย. 2022 สรุปแนวปฏิบัติของ PDPC (แหล่งรอง) |
| PDPA: ถอนความยินยอม | ถอนได้ทุกเมื่อ ขั้นตอน**เด่นชัดและง่ายเท่ากับตอนให้**; ห้ามเพิ่มภาระ ค่าใช้จ่าย หรือขั้นตอนมากกว่าตอนให้ความยินยอม และห้ามลดคุณภาพบริการ; ถ้ามีผลต่อผู้ใช้ต้องแจ้งผลนั้น; ไม่ย้อนหลังต่อการประมวลผลก่อนถอน | Deloitte (แหล่งรอง) |
| PDPA: ผู้เยาว์ | ต่ำกว่า 20 ปี ต้องมีมาตรการตรวจอายุและวิธีขอที่เหมาะสม | Deloitte (แหล่งรอง) |
| PDPA: ความยินยอมที่ไม่ถูกต้อง | ตามมาตรา 19 วรรคท้าย ไม่ผูกพันเจ้าของข้อมูล และผู้ควบคุมใช้อ้างประมวลผลไม่ได้ | Bangkok Biznews (สรุปข่าว/คอลัมน์ ไม่ได้อ่านตัวบท) |
| Cookie banner ไทย | ต้องมี opt-in ชัด ไม่ใช่ implied consent และต้องมีปุ่มปฏิเสธ | **เฉพาะ vendor blog** (Cookie Information) ไม่ใช่ข้อความ PDPC จึงอย่าอ้างเป็นกฎตายตัว |
| GDPR (EU) | ถอนยินยอม "ง่ายเท่าให้" (Art. 7(3)); ยินยอมคลิกเดียวแต่ถอนหลายขั้น = ไม่ valid; คำขอต้องแยกจากเรื่องอื่นและชัดเจน (Art. 7(2)) | EDPB 03/2022 v2.0 (ปฐมภูมิ, ใช้ตรวจเทียบ) |
| EU DSA Art. 25 | ห้าม online platform ออกแบบ interface ที่หลอก/ชักใย หรือบิดเบือนความสามารถเลือกอย่างอิสระ; 25(2) ยกเว้นเรื่องที่ UCPD/GDPR ครอบ; คำว่า dark patterns อยู่ใน recital 67 | สรุปจาก commentary รอง ไม่ได้อ่านตัวบทบน EUR-Lex |
| สหรัฐ FTC | รายงาน *Bringing Dark Patterns to Light* (15 ก.ย. 2022, โหวต 5-0) 4 กลุ่ม: หลอก/ปลอมโฆษณา, ยกเลิกยาก, ซ่อนเงื่อนไขและ junk fees, หลอกให้แชร์ข้อมูล | FTC (ปฐมภูมิ แต่ดึงได้จากหน้าข่าว ไม่ได้อ่าน PDF เต็ม) |
| FTC Click-to-Cancel | Eighth Circuit **ยกเลิก (vacate) กฎทั้งฉบับ 8 ก.ค. 2025** ก่อนมีผลบังคับ; คดี ROSCA และกฎหมาย auto-renewal ระดับรัฐยังใช้อยู่ | GT Law / WilmerHale (รอง) |

**ที่ยังไม่ยืนยัน:** ข้อความตัวบท PDPA มาตรา 19 ฉบับเต็มและประกาศ PDPC ฉบับภาษาไทย (ดึงจาก Mahidol/FPF ไม่ได้) ให้ตรวจกับตัวบท/ที่ปรึกษากฎหมายก่อนใช้จริง

## วิธีนำไปใช้ใน UI
- **คำขอยินยอม:** แยกเป็นกล่องของตัวเอง ไม่ฝังใน Terms; 1 วัตถุประสงค์ต่อ 1 checkbox; **ไม่ติ๊กไว้ล่วงหน้า** (เป็น Preselection); ปุ่ม "ยอมรับ" กับ "ไม่ยอมรับ/ตั้งค่า" ขนาด สไตล์ และจำนวนคลิกเท่ากัน; ใช้ภาษาชัด ไม่ใช้ double negative
- **ถอนยินยอม/ยกเลิก:** จำนวนคลิกไม่เกินตอนสมัคร; ลิงก์ถาวรใน footer/ตั้งค่า; ยกเลิกทางเดียวกับที่สมัคร (สมัครออนไลน์ = ยกเลิกออนไลน์); ไม่บังโทรหรือแชตเท่านั้น
- **ราคา:** แสดงราคารวมค่าธรรมเนียมตั้งแต่หน้าแรกที่เห็นราคา; ห้ามเพิ่มของลงตะกร้าเอง; trial ต้องบอกวันและราคาที่จะเริ่มเก็บเงิน
- **ความเร่งด่วน/หายาก/รีวิว:** แสดงเฉพาะข้อมูลจริงและตรวจสอบย้อนได้; ห้าม timer รีเซ็ตเอง; ติดป้าย "โฆษณา" ชัด
- **ปุ่มปฏิเสธ:** ใช้ถ้อยคำเป็นกลาง ("ไม่ใช่ตอนนี้") ไม่ใช้ confirmshaming ("ไม่ ฉันไม่อยากประหยัดเงิน")
- **Nagging:** ถามซ้ำได้ไม่เกินจำเป็นและต้องมี "ไม่ต้องถามอีก"
- **มือถือ:** ระวัง modal เต็มจอที่ปุ่มปิดเล็ก/อยู่ไกล ปุ่มปิดต้องเป็นเป้าตามกฎ Fitts (≥44px)
- **กระบวนการทีม (NN/g):** เพิ่มคำถามใน cognitive walkthrough: ผู้ใช้จะจ่าย/แชร์เกินตั้งใจไหม? แลกเปลี่ยนยุติธรรมไหม? พลาดตัวเลือกหรือข้อมูลไหม? รู้สึกถูกเร่ง กดดัน หรืออายไหม? ตอบโดยใช้ persona ผู้ใช้ที่เปราะบางที่สุด และ "พูดออกมา" เมื่อ stakeholder ขอ pattern เหล่านี้

## ตัวอย่างโค้ด
```html
<!-- ความยินยอมที่ซื่อตรง: แยกส่วน, ไม่ติ๊กไว้ก่อน, ปุ่มเท่ากัน -->
<form class="consent" aria-labelledby="c-t">
  <h2 id="c-t">เราขอใช้คุกกี้เพื่อวิเคราะห์การใช้งาน</h2>
  <p>ใช้เพื่อดูว่าหน้าไหนคนใช้บ่อย ไม่ส่งต่อให้บริษัทโฆษณา ถอนได้ทุกเมื่อที่ "ตั้งค่าความเป็นส่วนตัว" ท้ายหน้า</p>
  <div class="row">
    <button type="submit" value="deny" class="btn">ไม่ยินยอม</button>
    <button type="submit" value="allow" class="btn">ยินยอม</button>
  </div>
</form>
```
ทั้งสองปุ่มใช้ class เดียวกัน (น้ำหนัก ขนาด สีเท่ากัน) ลำดับใน DOM = ลำดับที่เห็น

## ข้อควรระวังและ myth
- **ไม่ใช่ทุก nudge คือ dark pattern:** default ที่ดีต่อผู้ใช้, social proof ที่จริง, ข้อความเตือนอัตโนมัติ เป็นการโน้มน้าวที่ชอบธรรม NN/g แนะให้ถามเรื่องความยุติธรรมและความเต็มใจ ไม่ใช่ห้ามทุกอย่าง
- **ไม่ใช่เจตนาเสมอไป:** pattern แบบอ่อนมักเกิดจากการ optimize conversion โดยไม่ตั้งใจ จึงต้องตรวจด้วยคำถาม ไม่ใช่รอให้ผู้ใช้ร้องเรียน
- **"ผ่านกฎหมายแล้วก็โอเค" เป็นความเชื่อผิด:** กฎต่างกันตามประเทศ และเปลี่ยนเร็ว (เช่น Click-to-Cancel ถูกยกเลิกแต่ ROSCA ยังอยู่)
- **อย่าเหมาว่าตัวเลข 11.1% คือความชุกของเว็บทั้งหมด:** เป็นตัวอย่างเว็บช้อปปิ้งยอดนิยมและผู้เขียนว่าเป็นค่าต่ำ
- **ผลต่อรายได้/แบรนด์ระยะยาว:** ไม่มีตัวเลขจากแหล่งที่ตรวจ จึงไม่ควรอ้างตัวเลขใดๆ
- ไม่พบแหล่งไทยที่เป็นแนวทาง UI ทางการเรื่อง dark pattern โดยเฉพาะ (มีเฉพาะเรื่อง PDPA consent)

## เกี่ยวข้องกับ
`buttons-ctas`, `form-design`, `validation-errors`, `ux-writing`, `nielsen-10-heuristics`, `peak-end-serial-position`, `von-restorff-aesthetic-usability`, `fitts-law`, `personas-journey-maps`

## แหล่งอ้างอิง
1. Harry Brignull / Deceptive Patterns — https://www.deceptive.design/types (และหน้าแรก https://www.deceptive.design/) — เข้าถึง 2026-12-13
2. Mathur, Acar, Friedman, Lucherini, Mayer, Chetty, Narayanan, "Dark Patterns at Scale", CSCW 2019 — https://arxiv.org/abs/1907.07032 — เข้าถึง 2026-12-13 (ตัวเลขจากผลค้นหา/บทคัดย่อ ไม่ได้อ่านเต็ม)
3. FTC, *Bringing Dark Patterns to Light*, ก.ย. 2022 — https://www.ftc.gov/reports/bringing-dark-patterns-light และ press release https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers — เข้าถึง 2026-12-13
4. EDPB, Guidelines 03/2022 on deceptive design patterns in social media platform interfaces v2.0, 2023 — https://www.edpb.europa.eu/system/files/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf — เข้าถึง 2026-12-13 (อ่านข้อความ PDF)
5. Nielsen Norman Group, Deceptive Patterns — https://www.nngroup.com/articles/deceptive-patterns/ — เข้าถึง 2026-12-13 (สรุปจากการดึงหน้า)
6. Deloitte Legal Thailand, PDPA Alert 28 Nov 2022 (สรุป PDPC consent guidelines) — https://www.deloitte.com/content/dam/assets-zone1/southeast-asia/en/docs/services/tax/2024/th-pdpa-alert-nov2022.pdf — เข้าถึง 2026-12-13 (อ่านข้อความ PDF)
7. iLaw (แหล่งไทย) สรุป พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล — https://www.ilaw.or.th/?p=3626 และ Bangkok Biznews https://www.bangkokbiznews.com/columnist/1006638 — เข้าถึง 2026-12-13 (ผ่านสรุปผลค้นหาเท่านั้น เปิดอ่านเต็มไม่ได้ 403)
8. Cookie Information, PDPA and cookies — https://cookieinformation.com/regulations/pdpa — เข้าถึง 2026-12-13 (vendor, ผ่านผลค้นหา)
9. Greenberg Traurig, Eighth Circuit vacates FTC's Click-to-Cancel rule, 2025 — https://www.gtlaw.com/en/insights/2025/7/eighth-circuit-vacates-ftcs-click-to-cancel-rule — เข้าถึง 2026-12-13 (ผ่านผลค้นหา)
10. EU DSA Art. 25 commentary — https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/ และ https://www.osborneclarke.com/insights/digital-fairness-act-unpacked-dark-patterns — เข้าถึง 2026-12-13 (ผ่านผลค้นหา)
