# Cognitive bias ที่ใช้ใน UX (อย่างมีจริยธรรม)
> Anchoring, default, framing, social proof และ choice overload เป็นแรงดึงทางความคิดที่ "มีอยู่แล้ว" ในทุก UI ไม่มีหน้าจอที่เป็นกลาง 100% เส้นแบ่งจาก dark pattern คือ ข้อมูลจริงไหม, ผู้ใช้เปลี่ยนใจได้ง่ายไหม, และผลลัพธ์เป็นประโยชน์ต่อผู้ใช้ด้วยหรือเปล่า

## หลักการ
- **ทุกการจัดวางคือ choice architecture:** ต้องมีค่า default, ลำดับตัวเลือก และคำอธิบายเสมอ ดังนั้นคำถามไม่ใช่ "จะใช้ bias ไหม" แต่คือ "จะตั้งแรงดึงไปทางที่ผู้ใช้ได้ประโยชน์หรือไม่" (นิยาม nudge ของ Thaler & Sunstein: เปลี่ยนพฤติกรรมอย่างคาดเดาได้ โดยไม่ห้ามตัวเลือกและไม่เปลี่ยนแรงจูงใจทางเศรษฐกิจมาก, ตามที่สรุปในงานวิจัยไทยและ NN/g)
- **Nudge (ชอบธรรม) vs dark pattern:** NN/g ว่า social proof, scarcity, anchoring ใช้ได้เมื่อข้อมูลจริง; deceptive.design นิยาม dark pattern ว่าเป็น pattern ที่หลอกให้ทำสิ่งที่ไม่ได้ตั้งใจ ดู `dark-patterns-ethics`
- **ทดสอบ 5 ข้อก่อนใช้ bias ใดๆ** (สรุปเป็นเกณฑ์ใช้งานจากคำถามของ NN/g และนิยาม deceptive.design ไม่ใช่มาตรฐานทางการ):
  1. **จริง:** ตัวเลข/ข้อความที่ใช้ตรวจสอบย้อนหลังได้
  2. **โปร่งใส:** ถ้าผู้ใช้รู้ว่าทำไมจึงออกแบบแบบนี้ ยังโอเคไหม
  3. **ย้อนกลับได้ง่าย:** เปลี่ยน default/ยกเลิกใช้คลิกไม่เกินตอนเริ่ม
  4. **ผลประโยชน์ตรงกัน:** ทางที่ถูกดันไปเป็นทางที่ผู้ใช้ส่วนใหญ่เลือกเองถ้ารู้ข้อมูลครบ
  5. **ไม่มีอารมณ์บีบ:** ไม่ใช้ความอาย ความกลัว หรือเวลาปลอม

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

### งานวิจัยต้นฉบับของแต่ละ bias (สิ่งที่มีหลักฐาน)
| Bias | งานต้นฉบับและผล | ความมั่นใจ/ข้อสังเกต |
|---|---|---|
| Anchoring | Tversky & Kahneman 1974: หมุนวงล้อที่หยุดที่ 10 หรือ 65 แล้วให้ประมาณสัดส่วนประเทศแอฟริกาใน UN; median 25% vs 45% | ตัวเลขมาจากบทสรุป (Simply Psychology/LitCharts) ไม่ได้อ่านเปเปอร์เต็ม; ผลซ้ำได้ในหลายงานตามผลค้นหา |
| Framing | Tversky & Kahneman 1981 (*Science* 211:453-458) Asian disease: เฟรม "ช่วยชีวิต" ผู้คนเลือกทางแน่นอน (72% ในปัญหาแรก), เฟรม "เสียชีวิต" สลับไปเลือกทางเสี่ยง ทั้งที่ผลลัพธ์เท่ากัน | ผลหลักยืนยันได้; ขนาดกลุ่มตัวอย่างต่างกันในสแกนต่างๆ จึงไม่ควรอ้าง N |
| Default | Johnson & Goldstein 2003 (*Science*): ประเทศ opt-out มีอัตราผู้ยินยอมบริจาคอวัยวะสูงกว่า opt-in มาก; Madrian & Shea 2001 (*QJE* 116(4):1149-1187): เปลี่ยนเป็นสมัคร 401(k) อัตโนมัติ ผู้เข้าร่วมเพิ่มประมาณ 48 จุดเปอร์เซ็นต์ (ตามที่ NBER เปเปอร์ภายหลังสรุป) และพนักงานจำนวนมากคงค่า default ทั้งอัตราสมทบและกองทุน | ผมไม่ได้ตัวเลขปลายทางที่ยืนยันได้ (เช่น 37%→86%) จึงไม่ใส่ตัวเลขเหล่านั้น; Madrian เองว่าหลายคนเป็น "passive saver" คือ default ไม่ได้แปลว่าตัดสินใจดีที่สุด |
| Social proof (descriptive norm) | Goldstein, Cialdini & Griskevicius 2008 (*JCR* 35(3):472-482): ป้ายในห้องน้ำโรงแรม "คนส่วนใหญ่ใช้ผ้าเช็ดตัวซ้ำ" ชนะป้ายเรื่องสิ่งแวดล้อมแบบเดิม (ฐาน 37%; ข้อความตามห้องพักเดียวกัน provincial norm ถึงประมาณ 50%) | Bohner & Schlüter 2014 ทำซ้ำในโรงแรมเยอรมัน 2 แห่ง ผลไม่ตรงกับต้นฉบับทั้งหมด (provincial norm ไม่ชนะชัด) |
| Choice overload | Iyengar & Lepper 2000: แผงชิมแยม 6 vs 24 ชนิด ซื้อ ~30% vs ~3% | **ถกเถียง:** Scheibehenne, Greifeneder & Todd 2010 meta-analysis 63 เงื่อนไข จาก 50 การทดลอง (N = 5,036) ได้ effect เฉลี่ยใกล้ศูนย์ แต่ความแปรปรวนสูง และมี publication bias; ผู้ใช้ที่มีความชอบเดิม/ความเชี่ยวชาญไม่ค่อยโดน; มี meta-analysis อื่นที่พบ effect เมื่อมีเงื่อนไขบางอย่าง (ตามผลค้นหา ไม่ได้อ่านเต็ม) |

**ข้อสรุปที่ใช้ได้:** ผลของ bias เหล่านี้แปรผันตามบริบทและขนาดไม่คงที่ ห้ามยกตัวเลขจากงานเดียวเป็น "ทำแล้วยอดเพิ่ม X%" ให้ **A/B test** และดูผลต่อ metric ที่ผู้ใช้ได้ประโยชน์ (เช่น ยกเลิกคืนเงิน, ร้องเรียน) ไม่ใช่แค่ conversion

### ฝั่ง "ใช้ดี" เทียบ "ใช้หลอก"
| Bias | ใช้อย่างมีจริยธรรม | กลายเป็น dark pattern เมื่อ |
|---|---|---|
| Anchoring | แสดงราคาเต็มจริงที่เคยขายจริง/ราคาแพ็กเกจอื่นที่มีอยู่จริงเพื่อให้เปรียบเทียบ; ตั้งจำนวนบริจาคแนะนำที่สมเหตุผลและมีช่องกรอกเอง | "ราคาเดิม" ที่ไม่เคยมีขายจริง; ซ่อนราคาจริงจนผู้ใช้เทียบไม่ได้ (Comparison prevention); anchor สูงเกินจริงในบริบทการเงิน/สุขภาพ |
| Default | ค่าที่ปลอดภัยและเป็นกลาง คนส่วนใหญ่เลือกเองถ้ารู้ข้อมูล (เช่น ส่งอีเมลใบเสร็จ, ภาษาตามเบราว์เซอร์) แสดงให้เห็นชัดและเปลี่ยนได้ในคลิกเดียว | Preselection ของ consent/การตลาด/add-on ที่เสียเงิน/auto-renew ที่ไม่บอกชัด (deceptive.design: "a default option is already selected for the user") |
| Framing | บอกข้อเท็จจริงเดียวกันในกรอบที่เข้าใจง่าย เช่น "เหลืออีก 3 ที่" ถ้าจริง, แสดงทั้งรายเดือนและรายปี | Confirmshaming ("ไม่ ฉันไม่อยากประหยัด"), เฟรมความกลัวเกินจริง, trick wording |
| Social proof | จำนวน/รีวิว/"ยอดนิยม" ที่จริง ตรวจย้อนได้ ระบุขอบเขต ("จากรีวิว 1,204 รายการ") | Fake social proof, "12 คนกำลังดูอยู่" ที่สุ่ม, รีวิวที่ซื้อหรือกรอง |
| Choice overload | ลดตัวเลือก จัดกลุ่ม แนะนำ 1 ตัวพร้อมเหตุผล กรองได้ ไม่ซ่อนตัวเลือกอื่น | ตัดตัวเลือกที่ผู้ใช้ต้องการ (เช่น ปุ่มปฏิเสธ/ยกเลิก) ออกโดยอ้างว่า "ให้เลือกง่าย"; หรือ overload ตั้งใจให้ยอมแชร์ข้อมูล (EDPB: Overloading) |

## วิธีนำไปใช้ใน UI
- **Anchoring:** ถ้าแสดงราคาเปรียบเทียบ ใช้ราคาที่เคยขายจริงในช่วงเวลาที่ระบุ; หน้าแพ็กเกจให้แสดงทุกแพ็กเกจขนาดเท่ากัน อย่าปล่อยให้ anchor ถูกซ่อนด้วยตัวอักษรเล็ก; ระวังบริบทเปราะบาง (สินเชื่อ ค่ารักษา) ซึ่งแหล่งรองระบุว่าประเด็นจริยธรรมสูงขึ้น
- **Default:** ตั้งตามหลักใน `settings-preferences` (เป็นกลาง เสี่ยงต่ำ เปลี่ยนง่าย); consent และ marketing ห้าม pre-check (GDPR Recital 32, ดู `dark-patterns-ethics`); ถ้า default ทำให้เสียเงิน ต้องแสดงราคาและให้ยืนยันชัด
- **Framing:** เขียนข้อความให้ตรงตามจริงทั้งสองด้านของผลลัพธ์; ปุ่มปฏิเสธใช้ถ้อยคำเป็นกลาง ("ไม่ใช่ตอนนี้") ดู `ux-writing`; อย่าเลือกเฟรมที่ซ่อนข้อเสียที่ผู้ใช้ควรรู้
- **Social proof:** NN/g ว่า proof ช่วยลดความไม่แน่ใจ (ยิ่งเป็นคนที่ผู้ใช้รู้จักยิ่งดี) แต่มีความเสี่ยงหลัก คือตัวเลขน้อยทำให้ดูไม่มีคนนิยม จึงอย่าแสดงตัวเลขที่ต่ำจนส่งผลลบ ใช้เนื้อหาเชิงคุณภาพแทนได้; ติดป้ายแหล่งที่มา
- **Choice overload:** ลดและจัดกลุ่มก่อน (progressive disclosure, filter) ตาม `hicks-law`; แนะนำ 1 ตัวที่ "เหมาะกับคนส่วนใหญ่" โดยให้เหตุผล; NN/g เสนอให้ลบ "sludge" (แรงเสียดทานที่ไม่จำเป็น) มากกว่าสร้าง nudge ใหม่
- **Sludge ก็เป็น bias abuse:** การทำให้ยกเลิก/ถอน consent ยากกว่าสมัคร เป็นการใช้ default bias/inertia ของผู้ใช้ ตรวจด้วยกฎ "ถอนง่ายเท่าสมัคร"
- **กระบวนการทีม:** เมื่อมีคนเสนอ nudge ให้เขียนคู่กัน: (1) ผู้ใช้ได้อะไร (2) ถ้าผู้ใช้รู้ว่าเราทำแบบนี้จะรู้สึกอย่างไร (3) วัดอะไรเพื่อรู้ว่าไม่เกิดผลเสีย

## ตัวอย่างโค้ด
```html
<!-- default ที่เป็นกลางและเปลี่ยนง่าย; consent ไม่ติ๊กไว้ก่อน; proof ระบุที่มา -->
<fieldset>
  <legend>การแจ้งเตือน</legend>
  <label><input type="checkbox" name="receipt" checked> ส่งใบเสร็จทางอีเมล (เปลี่ยนได้ใน "การตั้งค่า")</label>
  <label><input type="checkbox" name="promo"> รับข่าวโปรโมชันทางอีเมล</label>
</fieldset>
<p class="proof">คะแนนเฉลี่ย 4.6 จากรีวิวที่ยืนยันการซื้อ 1,204 รายการ <a href="/reviews">ดูวิธีนับ</a></p>
```
`receipt` ติ๊กไว้ได้เพราะเป็นประโยชน์ต่อผู้ใช้และไม่ใช่ consent การตลาด; `promo` ไม่ติ๊กไว้

## ข้อควรระวังและ myth
- **myth: "choice overload พิสูจน์แล้วว่า 6 ตัวเลือกดีกว่า 24":** meta-analysis 2010 พบ effect เฉลี่ยใกล้ศูนย์ ผลขึ้นกับความชัดเจนของความชอบ ความเชี่ยวชาญ และโครงสร้างตัวเลือก ห้ามอ้างเลข "30% vs 3%" เป็นกฎทั่วไป
- **myth: "bias ใช้ได้ผลเสมอ":** การทำซ้ำโรงแรมเยอรมันไม่ตรงต้นฉบับทั้งหมด; ผล default มาจากบริบทที่ผู้คนไม่สนใจ/ไม่มีความชอบเด่น
- **default ไม่ใช่ "ตัวเลือกที่ดีที่สุดสำหรับทุกคน":** ผู้ที่ถูก default พามาอาจเป็น passive และไม่ได้ตัดสินใจจริง; ทำให้ผู้ใช้ที่เลือกต่างจาก default ถูกต้อง misclassify ได้ (Johnson & Goldstein ระบุเองถึงความเสี่ยงสองแบบ)
- **ความหมายของ "โปร่งใส" ไม่ได้แปลว่าต้องโชว์ทฤษฎี:** หมายถึงข้อมูลที่ผู้ใช้ต้องใช้ตัดสินใจต้องเห็นและเท่ากัน
- **ไม่พบแหล่งไทยแนว UX ทางการที่แยก nudge/dark pattern โดยตรง** พบเพียงงานวิจัยเศรษฐศาสตร์พฤติกรรมไทย (TCI-Thaijo) เรื่อง nudge ด้วย anchoring/default ในการเลือกเครื่องดื่ม (n = 81) และงานเรื่อง digital nudge กับการซื้อแฟชั่นออนไลน์ในไทย ซึ่งเห็นว่างานในไทยยังจำกัด ผมอ่านได้เฉพาะบทคัดย่อ/สรุปผลค้นหา
- **ความขัดกันของแหล่ง:** บางแหล่งรองระบุปีงาน framing เป็น 1982 แต่ตัวเปเปอร์ตีพิมพ์ปี 1981

## เกี่ยวข้องกับ
`dark-patterns-ethics`, `hicks-law`, `settings-preferences`, `teslers-law-postel`, `ux-writing`, `buttons-ctas`, `landing-pages`, `goal-gradient-zeigarnik`, `form-design`

## แหล่งอ้างอิง
1. Tversky & Kahneman, "The Framing of Decisions and the Psychology of Choice", *Science* 211(4481):453-458, 1981 — https://www.csc2.ncsu.edu/faculty/mpsingh/local/Social/f24/wrap/readings/Tversky+Kahneman-framing-1981.pdf — เข้าถึง 2026-12-14 (จากผลค้นหา)
2. Tversky & Kahneman, "Judgment under Uncertainty: Heuristics and Biases", *Science* 185, 1974 — สรุปที่ https://www.simplypsychology.org/what-is-the-anchoring-bias.html — เข้าถึง 2026-12-14 (ผ่านผลค้นหา ไม่ได้อ่านต้นฉบับ)
3. Iyengar & Lepper, "When Choice is Demotivating", *JPSP* 2000 — https://faculty.washington.edu/jdb/345/345%20Articles/Iyengar%20%26%20Lepper%20(2000).pdf — เข้าถึง 2026-12-14 (ผ่านผลค้นหา)
4. Scheibehenne, Greifeneder & Todd, "Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload", *Journal of Consumer Research* 2010 — https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf — เข้าถึง 2026-12-14 (ผ่านผลค้นหา)
5. Johnson & Goldstein, "Do Defaults Save Lives?", *Science* 302, 2003 และ "Defaults and donation decisions", *Transplantation* 78(12), 2004 — https://pubmed.ncbi.nlm.nih.gov/15614141/ ; ทบทวนโดย Steffel, Williams & Tannenbaum, *Behavioral Science & Policy* https://behavioralpolicy.org/wp-content/uploads/2020/01/Does-changing-defaults-save-lives_-Effectd-of-presumed-consent-organ-donation-policies.pdf — เข้าถึง 2026-12-14 (บทคัดย่อ/ผลค้นหา)
6. Madrian & Shea, "The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior", *QJE* 116(4), 2001 — https://www.nber.org/papers/w7682 — เข้าถึง 2026-12-14 (บทคัดย่อ)
7. Goldstein, Cialdini & Griskevicius, "A Room with a Viewpoint", *JCR* 35(3):472-482, 2008 — https://pmc.ncbi.nlm.nih.gov/articles/PMC4118982 (ผ่านผลค้นหา) และการทำซ้ำของ Bohner & Schlüter 2014, PLoS ONE — เข้าถึง 2026-12-14
8. Nielsen Norman Group, Social Proof in the User Experience — https://www.nngroup.com/articles/social-proof-ux/ — เข้าถึง 2026-12-14 (สรุปจากผลค้นหา)
9. Nielsen Norman Group, Simplicity Wins over Abundance of Choice — https://www.nngroup.com/articles/simplicity-vs-choice/ และ Choice Overload Impedes User Decision-Making https://www.nngroup.com/videos/choice-overload/ — เข้าถึง 2026-12-14 (ผ่านผลค้นหา)
10. Nielsen Norman Group, Clean the Sludge from Decision-Making Workflows — https://www.nngroup.com/articles/sludge-decisions/ — เข้าถึง 2026-12-14 (ผ่านผลค้นหา)
11. Nielsen Norman Group, How Anchoring Influences UX (video) — https://www.nngroup.com/videos/anchoring-ux/ — เข้าถึง 2026-12-14 (หน้ารายละเอียดสั้น)
12. Deceptive Patterns (Brignull), types — https://www.deceptive.design/types — เข้าถึง 2026-12-14 (อ่านหน้าเต็ม)
13. วารสาร Human Behavior, Development and Society (TCI-Thaijo) งาน digital nudge กับการซื้อแฟชั่นออนไลน์ในไทย — https://so01.tci-thaijo.org/index.php/hbds/article/view/287128 และงาน nudge ด้วย anchoring/default https://so01.tci-thaijo.org/index.php/econswu/article/download/263596/175419/1046959 — เข้าถึง 2026-12-14 (บทคัดย่อ/ผลค้นหา)
