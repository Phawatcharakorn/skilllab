# Hick's Law
> เวลาตัดสินใจเพิ่มตาม log ของจำนวนตัวเลือก (RT = a + b·log2(n+1)) ใช้กับการ "เลือก" ที่ผู้ใช้ยังไม่รู้คำตอบ ไม่ใช่การหาของที่รู้อยู่แล้วหรือการสแกนรายการสุ่ม

## หลักการ
- William E. Hick (1952, *Quarterly Journal of Experimental Psychology*, "On the rate of gain of information") ให้ผู้ทดลองกดคีย์ตามหลอดไฟที่สว่างขึ้น (หลอด 10 ดวงรอบตัว, คีย์ละนิ้ว) และพบว่าเวลาตอบสนอง (RT) เพิ่มตาม log ของจำนวนตัวเลือก ไม่ใช่เพิ่มเป็นเส้นตรง
- Ray Hyman (1953) ทดลองให้พูดชื่อของไฟที่สว่าง (8 ชื่อ จัดในตาราง 6×6) แล้วเปลี่ยนความน่าจะเป็นของแต่ละไฟ พบว่า RT เป็นเส้นตรงกับปริมาณ information (เอนโทรปี) ที่ส่งผ่าน จึงเรียก Hick–Hyman law
- สูตร (ความน่าจะเป็นเท่ากัน): `RT = a + b · log2(n + 1)`
  - n = จำนวนตัวเลือกที่เป็นไปได้เท่าๆ กัน, b = ค่าคงที่ต้องวัดเอง, a = เวลาพื้นฐานที่ไม่ขึ้นกับ n (รับรู้ + ตอบสนอง; บางแหล่งไม่เขียน a)
  - "+1" แทนความไม่แน่ใจว่า "จะต้องตอบหรือไม่" นอกเหนือจาก "ตอบอะไร" (Wikipedia/ Hick 1952)
  - ถ้าตัวเลือกไม่เท่ากัน ใช้เอนโทรปี: `H = Σ pᵢ·log2(1/pᵢ + 1)` ตัวเลือกที่เจอบ่อยเร็วกว่าตัวที่เจอน้อย
- เหตุที่เป็น log: คนมักแบ่งชุดตัวเลือกเป็นหมวดแล้วตัดทิ้งราวครึ่งหนึ่งทีละขั้น ไม่ไล่ดูทีละอัน (Wikipedia; Proctor & Schneider 2018)
- ตัวอย่างเชิงคิด: n=1→log2(2)=1, n=3→2, n=7→3, n=15→4 คือตัวเลือกเพิ่ม 2 เท่า RT เพิ่มเพียง b·1 ไม่ใช่ 2 เท่า

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / ข้อเท็จจริง | แหล่ง |
|---|---|---|
| ค่า a, b | **ไม่มีค่ากลางสากล** ต้องวัดจากข้อมูลจริงของงานนั้น | Wikipedia (b ปรับจากข้อมูล) |
| เกณฑ์ "จำนวนตัวเลือกที่ดี" | **ไม่มีตัวเลขตายตัวจากงานวิจัยของกฎนี้** อย่าอ้าง 5±2 หรือ 7±2 | ดู myth |
| ระดับการเปิดเผยข้อมูลแบบ progressive | ไม่เกิน **2 ระดับ** ถ้าต้องการ 3+ ให้ปรับโครงสร้างใหม่ | NN/g, Nielsen 2006 |
| ขั้นของ wizard | 2 หน้าจอมักดีกว่า 1 หน้ายาวหรือ 5 หน้า (ตัวอย่างจองโรงแรม ต้องทดสอบกับผู้ใช้จริง) | NN/g, Nielsen 2006 |
| choice overload | meta-analysis 63 เงื่อนไข จาก 50 การทดลอง (N=5,036) ได้ effect เฉลี่ยใกล้ศูนย์ แต่ต่างกันมากตามงาน | Scheibehenne et al. 2010 |
| mega menu hover delay | ~0.5 วินาทีก่อนเปิด | NN/g, Nielsen & Li 2017 |

หมายเหตุ: ตัวเลขข้างต้นแต่ละตัวมาจากแหล่งเดียวที่ระบุ (ตรวจแบบไขว้ไม่ได้ในรอบนี้) ให้ถือเป็นแนวทาง ไม่ใช่ spec

## วิธีนำไปใช้ใน UI
**ใช้ได้เมื่อ:** ผู้ใช้ต้อง "ตัดสินใจ" จากตัวเลือกที่ไม่คุ้น เช่น หน้า pricing, onboarding, เมนู action, toolbar, หน้า checkout, ฟอร์มที่มีหลายทางเลือก, หน้าแรกของ product ใหม่
- ลดตัวเลือกที่เห็นพร้อมกัน แล้ว**ซ่อนส่วนที่ใช้น้อย** ด้วย progressive disclosure (ปุ่ม "ตัวเลือกเพิ่มเติม", accordion, หน้าขั้นถัดไป) ให้ฟีเจอร์ที่ใช้บ่อยอยู่หน้าแรก (Nielsen 2006: ใช้ task analysis + ข้อมูลความถี่ แล้วตรวจกับ usability test)
- ทางไปตัวเลือกรองต้องเห็นชัดและ label บอกว่าข้างในมีอะไร อย่าทำหลายทางไปที่เดียวกัน
- จัดกลุ่ม/ใช้หมวด (chunking) เพื่อให้ผู้ใช้ตัดทิ้งทีละครึ่งได้ ตรงกับกลไก log
- ตั้ง **default ที่ดี** และไฮไลต์ตัวเลือกที่แนะนำ (Laws of UX) ผู้ใช้ส่วนใหญ่ไม่ต้องตัดสินใจเลย
- แตกงานซับซ้อนเป็นขั้นสั้นๆ (staged disclosure) เฉพาะเมื่อแต่ละขั้นเป็นอิสระจากกัน ถ้าต้องย้อนไปมาระหว่างขั้น wizard จะแย่ลง
- 1 หน้า 1 primary action

**ใช้ไม่ได้หรือต้องระวัง:**
- **ผู้ใช้รู้อยู่แล้วว่าจะหาอะไร** (เมนูที่คุ้น, รายชื่อประเทศ A–Z, ช่องค้นหา): ผู้ใช้ไม่ได้ "ตัดสินใจ" แต่ไล่หา/จำได้ ผลของจำนวนรายการแทบหาย (Longstreth et al. 1985 ผ่าน Wikipedia) รายการที่เรียงลำดับให้แบ่งครึ่งหาได้แบบ log
- **รายการเรียงสุ่มที่ต้องสแกน**: เวลาโตแบบ**เส้นตรง**กับจำนวนรายการ ไม่ใช่ log (Wikipedia) กฎ Hick อธิบายไม่ได้ ใช้หลัก scanning/ordering แทน
- ฝึกฝนแล้ว (practice) และ stimulus–response compatibility สูง (เช่น พวงมาลัย) ทำให้ชันของเส้นลดลง (Proctor & Schneider 2018)
- **เว็บขนาดใหญ่**: อย่าตัดฟีเจอร์ทิ้งแค่เพื่อให้ตัวเลือกน้อย mega menu ที่จัดกลุ่มดีและเห็นทั้งหมดในครั้งเดียวทำงานดีกว่า dropdown ที่ซ่อนครึ่งหนึ่ง (NN/g 2017)
- ซ่อนมากเกินไป: ผู้ใช้หาไม่เจอ ต้องทำให้ "เปิดเผยทีละขั้น" ไม่ใช่ "ซ่อนจนหาย"

**web vs mobile:** บนมือถือพื้นที่จำกัด จึงใช้ progressive disclosure (bottom sheet, หน้าขั้นถัดไป) เป็นหลัก แต่ระวังเมนู hamburger ที่ซ่อนทุกอย่างของ nav หลัก

## ตัวอย่างโค้ด
```html
<!-- ตัวเลือกรองซ่อนไว้ ปุ่มบอกชัดว่าข้างในมีอะไร และใช้คีย์บอร์ดได้ -->
<details class="more">
  <summary>ตั้งค่าขั้นสูง (ภาษา, เขตเวลา, การแจ้งเตือน)</summary>
  <!-- ฟิลด์ที่ใช้น้อย -->
</details>
```
```css
.more > summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; }
.more > summary:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
```

## ข้อควรระวังและ myth
- **myth: "ไม่เกิน 7 ตัวเลือก"** สูตร Hick ไม่ได้ให้เลข 7 เลขนั้นมาจาก Miller (ความจำระยะสั้น) ซึ่งคนละเรื่อง ดู `millers-law-cognitive-load`
- **myth: "ตัวเลือกน้อยดีเสมอ"** meta-analysis ของ choice overload ได้ effect เฉลี่ยใกล้ศูนย์ และมีผลแค่บางเงื่อนไข (Scheibehenne 2010) งาน jam study ที่ดังมักถูกอ้างเกินจริง
- **myth: "RT ขึ้นตามจำนวนเมนูเสมอ"** ใช้กับ UI เมนูแบบกวาดตาไม่ได้เสมอ Seow (2005) ชี้ว่ากฎนี้ไม่ค่อยถูกนำไปใช้ใน HCI สำเร็จ เทียบกับ Fitts's law
- กฎวัดเวลา "ตัดสินใจ" ไม่ได้วัดความพึงพอใจหรือ conversion โดยตรง
- ตัวเลือกที่ "ซับซ้อน" หนักกว่าตัวเลือกที่ "เยอะ" (Laws of UX กล่าวถึงจำนวน **และความซับซ้อน**) ลดการเปรียบเทียบที่ต้องทำใน head
- อย่า oversimplify จน interface เป็นนามธรรม (Laws of UX)
- **แหล่งภาษาไทย:** ค้นแล้วไม่พบแหล่งภาษาไทยที่น่าเชื่อถือสำหรับหัวข้อนี้ในรอบนี้ ถ้าเกี่ยวกับตัวอักษร/เมนูไทย (เช่น เรียงรายการตามพยัญชนะ ก–ฮ) หลักการเรียงลำดับใช้ได้เหมือนกัน แต่ไม่มีงานวิจัยไทยที่ยืนยันในรอบนี้

## เกี่ยวข้องกับ
`millers-law-cognitive-load`, `jakobs-law`, `fitts-law`, `visual-hierarchy`, `form-design`, `gestalt-principles`

## แหล่งอ้างอิง
(เข้าถึงวันที่ 2026-12-13 ทุกแหล่ง)
1. Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology*, 4(1), 11–26. https://doi.org/10.1080/17470215208416600 (ต้นฉบับ; รายละเอียดการทดลองอ่านผ่านบทความทบทวนและ Wikipedia ไม่ได้อ่านเต็มฉบับ)
2. Hyman, R. (1953). Stimulus information as a determinant of reaction time. *Journal of Experimental Psychology*, 45(3), 188–196. https://doi.org/10.1037/h0056940 (ต้นฉบับ; อ่านผ่านบทสรุปรอง)
3. Proctor, R. W. & Schneider, D. W. (2018). Hick's law for choice reaction time: A review. *Quarterly Journal of Experimental Psychology*, 71(6), 1281–1299. https://doi.org/10.1080/17470218.2017.1322622 (อ่านระดับ abstract)
4. Wikipedia. Hick's law. https://en.wikipedia.org/wiki/Hick%27s_law
5. Laws of UX (Jon Yablonski). Hick's Law. https://lawsofux.com/hicks-law/
6. Nielsen, J. (2006-12-03). Progressive Disclosure. Nielsen Norman Group. https://www.nngroup.com/articles/progressive-disclosure/
7. Nielsen, J. & Li, A. (2017-03-26). Mega Menus Work Well for Site Navigation. Nielsen Norman Group. https://www.nngroup.com/articles/mega-menus-work-well/
8. Scheibehenne, B., Greifeneder, R. & Todd, P. M. (2010). Can there ever be too many options? A meta-analytic review of choice overload. *Journal of Consumer Research*, 37(3), 409–425. https://doi.org/10.1086/651235 (อ่านระดับ abstract)
9. Seow, S. C. (2005). Information theoretic models of HCI: a comparison of the Hick-Hyman law and Fitts' law. *Human-Computer Interaction*, 20(3). (อ่านผ่านระเบียนบรรณานุกรมเท่านั้น)
10. Interaction Design Foundation. The Hick-Hyman Law: An Argument Against Complexity in User Interface Design. https://ixdf.org/literature/article/the-hick-hyman-law-an-argument-against-complexity-in-user-interface-design (ปรากฏในผลค้นหา ไม่ได้เปิดอ่านเต็ม)
