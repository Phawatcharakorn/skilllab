# Peak-End Rule และ Serial Position Effect
> คนตัดสิน "ประสบการณ์ทั้งก้อน" จากจุดที่เข้มข้นที่สุดกับตอนจบ (Peak-End) และจำของในลิสต์ได้ดีที่ต้นกับท้าย (Serial Position) ดังนั้นต้องออกแบบจุดพีค จุดจบ และตำแหน่งต้น/ท้ายอย่างตั้งใจ

## หลักการ

**Peak-End Rule** (Kahneman et al.) คือ cognitive bias ที่ความทรงจำของประสบการณ์ถูกกำหนดจาก (1) ช่วงที่อารมณ์เข้มข้นที่สุด และ (2) ช่วงสุดท้าย ไม่ใช่ค่าเฉลี่ยของทุกช่วงเวลา
- **Duration neglect:** ความยาวของประสบการณ์แทบไม่มีผลต่อการประเมินย้อนหลัง
- ใช้ได้ทั้งด้านลบ (ความเจ็บ ความหงุดหงิด) และด้านบวก (Do et al. 2008 ขยายไปประสบการณ์ที่น่าพอใจ)
- ประสบการณ์แย่มักถูกจำชัดกว่าประสบการณ์ดี (NN/g, Laws of UX) จุดพีคด้านลบจึงมีต้นทุนสูง

**Serial Position Effect** (Ebbinghaus เป็นผู้ให้ชื่อตามที่ Laws of UX/IxDF อ้าง) คือรายการต้นและท้ายของลำดับถูกจำได้ดีกว่ากลางลำดับ
- **Primacy:** รายการต้นๆ ถูกจำได้ดี เพราะได้ rehearse มากกว่า (ตัวแรก rehearse คนเดียว ตัวถัดไปต้อง rehearse รวมกับตัวก่อนหน้า; Rundus 1971 จาก Wikipedia)
- **Recency:** รายการท้ายยังอยู่ใน working memory ตอนเรียกคืน
- Glanzer & Cunitz (1966): ใส่ distractor task 30 วินาที recency หายไป แต่ primacy ยังอยู่ (ตาม IxDF) Wikipedia ระบุว่า distractor ราว 15–30 วินาทีลบ recency ได้
- Primacy หายเมื่อแสดงรายการเร็วมาก (Glenberg et al. 1980 ตาม IxDF) และลิสต์ยาวลด primacy (Murdock 1962 ตาม Wikipedia)

ทั้งสองกฎเกี่ยวกัน: ส่วน "end" ของ Peak-End คือ recency ของประสบการณ์ แต่เป็นกลไกต่างกัน (Peak-End เป็นการประเมินอารมณ์ ส่วน serial position เป็นการเรียกคืนรายการ)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ที่มา |
|---|---|
| น้ำ 14°C 60 วินาที เทียบกับ 14°C 60 วินาที + อีก 30 วินาทีที่อุ่นขึ้นเป็น 15°C ส่วนใหญ่เลือกซ้ำแบบยาวกว่า (NN/g รายงานราว 80%) | Kahneman, Fredrickson, Schreiber, Redelmeier 1993 ผ่าน Laws of UX และ NN/g |
| การประเมินความเจ็บรวมสัมพันธ์สูงกับ "ค่าสูงสุด" และ "3 นาทีสุดท้าย" ไม่ขึ้นกับความยาวหัตถการ | Redelmeier & Kahneman 1996 (colonoscopy, lithotripsy) ผ่านผลค้นหาและ Wikipedia |
| เพิ่มช่วงปวดลดลงท้ายหัตถการ colonoscopy ทำให้ประเมินแย่น้อยลงและมีแนวโน้มกลับมาตรวจซ้ำมากขึ้น | Redelmeier, Katz, Kahneman 2003, Pain |
| Progress indicator ที่เร็วขึ้นช่วงท้ายถูกตัดสินว่าเร็วกว่าตัวที่คงที่ | Harrison et al. 2007 ผ่าน NN/g |
| ต้นลิสต์/ท้ายลิสต์จำได้ดี กลางจำยากสุด | Laws of UX, IxDF |

ข้อสังเกต: ไม่มีตัวเลข "px/ms" สำหรับกฎนี้ และไม่พบเลขกลางสากลว่า "ลิสต์กี่ชิ้นจึงเริ่มเห็นผล" อย่าอ้างตัวเลขที่ไม่มีที่มา ตัวเลข 80% มาจากแหล่งรอง (NN/g) รายละเอียดขนาดตัวอย่างต้องดูในเปเปอร์ต้นฉบับ (ไม่ได้ตรวจเอง เพราะ PDF อ่านไม่ออกในรอบนี้)

## วิธีนำไปใช้ใน UI

**Peak-End (journey)**
1. ทำ journey map ระบุจุดที่อารมณ์สูงสุดและต่ำสุด และขั้นสุดท้าย (Smashing: map ประสบการณ์เป็นเรื่องเล่า)
2. **จุดจบ:** หน้ายืนยันคำสั่งซื้อ หน้า "ตั้งค่าเสร็จแล้ว" ต้องบอกผลชัด (สำเร็จ, หมายเลขออเดอร์, ขั้นตอนถัดไป) ไม่ปิดท้ายด้วยฟอร์มหรือ upsell (NN/g ชม TurboTax ที่จบแบบฉลองโดยไม่ขายต่อ)
3. **ลดพีคด้านลบ:** error ที่ขั้นชำระเงิน, validation ที่ลบข้อมูล, รอโดยไม่มี feedback ต้องแก้ก่อนแต่งความสวย (ดู `validation-errors`, `doherty-threshold-feedback`)
4. **สร้างพีคด้านบวก** ณ จุดที่ผู้ใช้ได้คุณค่า (เช่น ส่งแคมเปญสำเร็จ, เรียนจบบทแรก) ใช้ micro-celebration เบาๆ
5. ห้ามใช้ pop-up "อย่าเพิ่งไป" ตอนจบ (NN/g, Smashing: เลี่ยง exit modal)
6. กรณีระบบล่ม: บอกว่าเกิดอะไร คาดว่าแก้เมื่อไร ไม่โทษผู้ใช้ (NN/g)
7. ถ้าต้องรอ ให้ progress ไม่หยุดนิ่งตอนท้าย (ดู Harrison 2007) แต่อย่าหลอกด้วยการหน่วงเทียมโดยไม่จำเป็น Smashing เองก็ยอมรับว่า delay เทียมอาจให้ความรู้สึกเหมือน placebo

**Onboarding:** จบด้วยความสำเร็จแรกที่จับต้องได้ + 1 next action ไม่จบด้วยหน้า settings ยาว
**Checkout:** แก้ friction ทุกขั้นก่อน จากนั้นให้หน้าสุดท้ายเป็นหน้ายืนยันที่ชัด (ข้อเสนอจาก NN/g, Smashing ซึ่งเป็นแนวปฏิบัติ ไม่ใช่ผลทดลองเฉพาะ checkout)

**Serial Position (รายการ/เมนู)**
- วางรายการสำคัญที่สุด "ต้น" และ "ท้าย" ของลิสต์หรือเมนู ของรองไว้กลาง (Laws of UX, IxDF)
- **มือถือ:** tab bar 3–5 ช่อง ใส่ปลายทางหลักที่ซ้ายสุดและขวาสุด (ถ้าตามด้วยกฎ Fitts ตำแหน่งขวาสุดควรเป็นของที่ใช้บ่อย) ดู `navigation-ia`
- **Web header:** Home/โลโก้ ซ้ายสุด (Jakob) ส่วน CTA หลักชิดขวาสุด
- ฟอร์ม/ลิสต์ยาวที่ผู้ใช้ต้อง "จำ" ข้อมูล ให้ลดภาระด้วย recognition ไม่ใช่พึ่งตำแหน่งอย่างเดียว

## ตัวอย่างโค้ด

```html
<!-- Tab bar: ปลายทางสำคัญอยู่ต้นและท้าย ของรองอยู่กลาง -->
<nav aria-label="หลัก" class="tabbar">
  <a href="/home" aria-current="page">หน้าแรก</a>
  <a href="/explore">ค้นหา</a>
  <a href="/saved">บันทึก</a>
  <a href="/cart">ตะกร้า</a>
</nav>

<!-- หน้าสำเร็จ: บอกผล + next action เดียว -->
<main>
  <h1 tabindex="-1" id="done">สั่งซื้อสำเร็จ</h1>
  <p>หมายเลขคำสั่งซื้อ #1042 ส่งใบเสร็จไปที่อีเมลแล้ว</p>
  <a class="btn primary" href="/orders/1042">ติดตามพัสดุ</a>
</main>
<script>document.getElementById('done').focus();</script>
```

## ข้อควรระวังและ myth

- **ไม่ใช่กฎตายตัว:** Wikipedia รายงานว่างานปี 2008 พบการสนับสนุนบางส่วน เรียกว่า "ไม่ใช่ตัวทำนายที่ดีเยี่ยม" และผลของพีคจางลงตามเวลา เป้าหมายหรืออารมณ์ภายหลังเปลี่ยนการประเมินได้ ใช้เป็นแนวทางจัดลำดับความสำคัญ ไม่ใช่สูตรคำนวณ
- **ไม่ได้แปลว่าช่วงกลางไม่สำคัญ:** ถ้าช่วงกลางพังจนทำงานไม่สำเร็จ ผู้ใช้ไม่ถึงจุดจบ (Smashing: usability เป็นฐานก่อน)
- **ตอนจบดีไม่ลบความล้มเหลว:** การจบสวยบนระบบที่ทำงานพังไม่ใช่ทางออก
- **จริยธรรม:** ในงานการแพทย์ การเพิ่มช่วงปวดเบาๆ ท้ายเพื่อให้จำดีขึ้นยังเพิ่มความเจ็บจริง (Wikipedia) ใน UI อย่าใช้เพื่อหลอกผู้ใช้ (เช่น หน่วงเทียมให้ดูทำงานหนัก)
- **Serial position มาจากงาน free recall ด้วยรายการคำ** ในห้องทดลอง (Murdock 1962; Glanzer & Cunitz 1966) การประยุกต์กับเมนูเป็นการอนุมาน แหล่ง UX (Laws of UX, IxDF, LogRocket) ไม่ได้ให้ผลทดสอบเมนูโดยตรง ตัวอย่างบริษัทดังที่นำมาอ้างเป็นภาพประกอบ ไม่ใช่หลักฐานเชิงสาเหตุ (IxDF)
- Primacy หายเมื่อรายการผ่านเร็ว และ recency หายเมื่อมีสิ่งรบกวน ในหน้าเว็บที่ผู้ใช้เห็นรายการพร้อมกัน (ไม่ต้องจำ) ผลอาจอ่อนกว่าการทดลองจำคำ จึงควรทดสอบกับผู้ใช้จริง
- แหล่ง UX จำนวนมากเป็นบล็อก vendor ข้อเสนอเรื่อง checkout/onboarding คือ practitioner opinion
- IxDF ให้ตัวเลข capacity ของ short-term memory ไม่สอดคล้องกัน (3–4 chunks กับ ~5 items) อย่าอ้างเลขเหล่านั้น ดู `millers-law-cognitive-load`
- ไม่พบแหล่งภาษาไทยที่เป็นต้นฉบับหรือน่าเชื่อถือพอสำหรับหัวข้อนี้ในรอบนี้

## เกี่ยวข้องกับ
`millers-law-cognitive-load`, `doherty-threshold-feedback`, `states-feedback`, `navigation-ia`, `hicks-law`, `jakobs-law`, `fitts-law`, `microinteractions-motion`, `ux-writing`, `form-design`

## แหล่งอ้างอิง
(เข้าถึงทั้งหมดเมื่อ 2026-12-13)
1. Kahneman, D., Fredrickson, B. L., Schreiber, C. A., Redelmeier, D. A. (1993). When More Pain Is Preferred to Less: Adding a Better End. Psychological Science. PDF: https://ius.uzh.ch/dam/jcr:5ae9adc9-61ec-4174-b37c-4b752f36c23b/Kahnemann%20et%20al.%20-%20When%20More%20Pain%20is%20Preferred%20to%20Less%20(1993).pdf (แหล่งปฐมภูมิ; อ่านได้เฉพาะชื่อเรื่อง รายละเอียดอ้างจาก Laws of UX และ NN/g)
2. Redelmeier, D. A., Katz, J., Kahneman, D. (2003). Memories of colonoscopy: a randomized trial. Pain. https://sparq.stanford.edu/sites/g/files/sbiybj19021/files/media/file/redelmeier_et_al._2003_-_memories_of_colonoscopy.pdf (แหล่งปฐมภูมิ; ได้เฉพาะ metadata และโครงเรื่อง)
3. Redelmeier, D. A., Kahneman, D. (1996). Patients' memories of painful medical treatments: real-time and retrospective evaluations of two minimally invasive procedures. Pain. สรุปผ่านผลค้นหาและ https://en.wikipedia.org/wiki/Duration_neglect (ไม่ได้อ่านต้นฉบับ)
4. Do, A. M., Rupert, A. V., Wolford, G. (2008). Evaluations of pleasurable experiences: The peak-end rule. Psychonomic Bulletin & Review, 15(1), 96–98. doi:10.3758/PBR.15.1.96 (อ้างจากผลค้นหา ไม่ได้อ่านเอง)
5. Kane, L. (2018). Peak-End Rule. Nielsen Norman Group. https://www.nngroup.com/articles/peak-end-rule/
6. Laws of UX. Peak-End Rule. https://lawsofux.com/peak-end-rule/
7. Laws of UX. Serial Position Effect. https://lawsofux.com/serial-position-effect/
8. Wong, E. (2016/2020). Serial Position Effect: How to Create Better User Interfaces. Interaction Design Foundation. https://ixdf.org/literature/article/serial-position-effect-how-to-create-better-user-interfaces (วันที่เผยแพร่ในหน้าเว็บขัดกัน)
9. Arledge, C. (2016). User Memory Design: How To Design For Experiences That Last. Smashing Magazine. https://www.smashingmagazine.com/2016/08/user-memory-design-how-to-design-for-experiences-that-last/
10. Wikipedia. Serial-position effect (อ้าง Murdock 1962, Rundus 1971). https://en.wikipedia.org/wiki/Serial-position_effect
11. Wikipedia. Peak-end rule (ข้อวิจารณ์ปี 2008). https://en.wikipedia.org/wiki/Peak%E2%80%93end_rule
