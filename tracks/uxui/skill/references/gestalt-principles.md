# Gestalt Principles
> คนมองเห็นเป็น "กลุ่มและรูปทรง" ก่อนจะเห็นเป็นชิ้นๆ ดังนั้นความสัมพันธ์ของ element ใน UI (ใครอยู่กลุ่มเดียวกัน ใครกดได้ ใครเป็นพื้นหลัง) ถูกบอกด้วยระยะ, หน้าตา, กรอบ, เส้น และการเชื่อมต่อ ก่อนที่ผู้ใช้จะอ่านตัวหนังสือ

## หลักการ
- Gestalt psychology เริ่มต้นต้นศตวรรษที่ 20 โดย Wertheimer, Koffka และ Köhler (Wertheimer เริ่มจากการทดลอง phi motion ปี 1912) แนวคิดแกนกลางคือ **law of Prägnanz** (good Gestalt): สมองมักรับรู้สิ่งต่างๆ ให้เป็นระเบียบ เรียบง่าย สมมาตรที่สุดเท่าที่จะทำได้ (Wikipedia: Gestalt psychology)
- Gestalt เป็น **ชุดข้อสังเกตเชิงพรรณนา (descriptive)** ไม่ได้อธิบายกลไกการประมวลผลในสมอง นักวิจารณ์ชี้ว่าไม่มีแบบจำลองเชิงกลไกและคำอย่าง Prägnanz ค่อนข้างคลุมเครือ ดังนั้นใช้เป็น "heuristic ในการจัดหน้า" ไม่ใช่ "กฎฟิสิกส์"
- **กลุ่มหลักที่ใช้ใน UI** (ชื่อและรายการต่างกันเล็กน้อยตามแหล่ง ดูหัวข้อ myth):

| หลักการ | ความหมาย | ตัวอย่าง UI |
|---|---|---|
| Proximity | ของที่อยู่ใกล้กันถูกรับรู้เป็นกลุ่มเดียวกัน | label ชิด input ของตัวเอง, หัวข้อชิดเนื้อหาข้างล่างมากกว่าเนื้อหาข้างบน, ฟอร์ม 12 ช่องแบ่งเป็น 3 กลุ่มๆ ละ 4 (NN/g) |
| Similarity | ของที่มีลักษณะทางภาพร่วมกัน (สี รูปร่าง ขนาด ฟอนต์) ถูกมองว่าเกี่ยวข้องกัน | ลิงก์สีเดียวกันทั้งระบบ, ปุ่มหลักสีต่างจากปุ่มรอง |
| Common region | ของที่อยู่ในพื้นที่ปิดเดียวกันเป็นกลุ่มเดียวกัน (Palmer 1992) | card, panel, dialog, พื้นหลังของ sidebar |
| Continuity | สายตาตามเส้นหรือเส้นโค้งต่อเนื่องไปได้แม้มีสิ่งขวาง | แถวของ card ที่ตัดขอบจอเพื่อบอกว่าเลื่อนได้, stepper, timeline, การจัดชิดแนวเดียวกัน |
| Closure | สมองเติมช่องว่างให้เป็นรูปทรงสมบูรณ์ | icon แบบเส้นประ, skeleton, card ที่โผล่ครึ่งหนึ่งตรงขอบ, logo (IBM, WWF) |
| Figure-ground | สายตาแยก "วัตถุ" ออกจาก "พื้นหลัง" | modal + scrim, dropdown ที่ลอยเหนือหน้า, contrast ระหว่างข้อความกับพื้น |
| Uniform connectedness | ของที่เชื่อมกันด้วยเส้น/พื้นที่ที่มีคุณสมบัติเดียวกันถูกมองเป็นหน่วยเดียว (Palmer & Rock 1994) | เส้นเชื่อมระหว่างขั้นใน stepper, tab ที่ติดกับ panel ด้วยสีเดียวกัน, ปุ่มที่ติดกันเป็น button group |

### ลำดับความแรงของสัญญาณ (ที่แหล่งต่างๆ ยืนยันตรงกัน)
- NN/g (Harley 2020): proximity "can overpower" สัญญาณอื่นอย่างความคล้ายของสีหรือรูปร่าง; common region เป็นสัญญาณแรงที่ **override proximity และ similarity** ได้; similarity เป็นสัญญาณที่ "resilient" ที่สุด (ข้ามตำแหน่งที่ห่างกันได้) แต่ไม่ใช่สัญญาณที่แรงที่สุด
- Palmer & Rock (1994) เสนอว่า uniform connectedness เป็นหลักการจัดกลุ่มที่เกิดก่อน ในกรอบของพวกเขา ภูมิภาค UC ยังไม่ถือเป็น element ที่แยกได้จนกว่า figure-ground จะตัดสิน; แต่มีงานตามมาโต้แย้งว่าอาจไม่แรงเท่าที่เสนอ (Han, Humphreys & Chen; Kimchi) และมี commentary ปี 1994 ว่าลำดับขั้นการประมวลผลที่เสนอขัดกับหลักฐานอื่น ดังนั้น **อย่าอ้างว่า "UC แรงที่สุดเสมอ"** ใช้เป็นหลักปฏิบัติว่า "เส้นเชื่อมและกรอบแข็งแรงกว่าระยะห่าง"
- เมื่อสัญญาณขัดกัน (เช่น ใกล้กันแต่สีต่างกัน) ผู้ใช้เกิดความสับสน ให้ทำให้ทุกสัญญาณชี้ไปทางเดียวกัน

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
Gestalt **ไม่มีตัวเลขตายตัวจากงานวิจัย** ว่าต้องห่างกี่ px ค่าด้านล่างเป็น "เกณฑ์ปฏิบัติ" ที่ต้องทดสอบเอง ไม่ใช่ข้อค้นพบ ส่วนค่าจาก spec ระบุแหล่งไว้

| เรื่อง | ค่า | ที่มา |
|---|---|---|
| ระยะภายในกลุ่ม < ระยะระหว่างกลุ่ม | ใช้ scale ฐาน 4/8 เช่น label→input 4–8px, field→field ในกลุ่ม 16px, กลุ่ม→กลุ่ม 32–48px | หลัก proximity (NN/g) + spacing scale ของ SKILL.md; ตัวเลขเป็นแนวปฏิบัติ ไม่ใช่ค่าจากงานวิจัย |
| ขนาดกลุ่มของช่องฟอร์ม | ตัวอย่าง 12 ช่อง → 3 กลุ่ม × 4 ช่อง | NN/g Harley 2020 (ตัวอย่าง ไม่ใช่เกณฑ์) |
| ลิงก์ในเนื้อความที่แยกด้วยสีอย่างเดียว | contrast ระหว่างสีลิงก์กับข้อความรอบๆ ≥ **3:1** (และข้อความต้องผ่าน 4.5:1 กับพื้นหลัง); ถ้าไม่ถึงต้องมี cue อื่นเช่นขีดเส้นใต้ | WCAG 2.2 SC 1.4.1 + technique G183 (W3C) |
| ลิงก์ที่ไม่ต่างจากข้อความรอบๆ เลย (ไม่ใช้สี) | ไม่ fail 1.4.1 แต่เสียเรื่อง usability (similarity ถูกใช้ผิด) | W3C Understanding 1.4.1 |
| สถานะ visited ที่ต่างกันด้วยสีอย่างเดียว | ได้รับการยกเว้นจาก 1.4.1 แต่ข้อความยังต้องผ่าน 4.5:1 | W3C Understanding 1.4.1 |
| Reflow: การจัดกลุ่มต้องไม่พังเมื่อแคบ | ใช้ได้ที่กว้าง **320 CSS px** (= viewport 1280px ที่ zoom 400%) โดยไม่ต้องเลื่อนสองมิติ | WCAG 2.2 SC 1.4.10 |
| ขอบเขตของ figure (องค์ประกอบ UI/ขอบ input) | ≥ 3:1 กับพื้นข้างเคียง | WCAG 1.4.11 (อ้างใน SKILL.md ข้อ 6) |

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. **เริ่มด้วย proximity ก่อนใส่กรอบ** ถามตัวเองว่าเว้นระยะอย่างเดียวพอไหม ถ้าพอ ไม่ต้องใส่กรอบ (NN/g: กรอบและบล็อกสีเยอะเกินทำให้รก และบล็อกสีเต็มความกว้างสร้าง "false floor" ให้ผู้ใช้หยุดเลื่อน)
2. ใช้ **common region** เมื่อระยะไม่พอ: ต้องรวมของหลายชนิดในที่เดียว, ปรับ whitespace ไม่ได้, หรือแต่ละหน่วยซ้ำกันเป็นรายการ (card ที่มีรูป ชื่อ ราคา ปุ่ม) กรณี Food Network tablet app ที่ NN/g ยกมา: whitespace ใต้ชื่อสูตรเยอะจนไม่รู้ว่า byline และ rating เป็นของสูตรไหน แก้ด้วย card
3. **Similarity = สัญญาณบอกหน้าที่** องค์ประกอบที่ทำงานเหมือนกันต้องหน้าตาเหมือนกัน และที่ทำงานต่างกันต้องต่างกัน: สีลิงก์ใช้กับของที่กดได้เท่านั้น ไม่ใช้กับคำสำคัญ หัวข้อ หรือ icon ตกแต่ง; ปุ่ม primary มีสีเฉพาะ ถ้าปุ่มทุกอันสีเดียวกัน (กรณี Synchrony Bank สีเขียวทุกปุ่ม) Submit จะจมไปกับ Cancel; ห้ามใช้ icon เกือบเหมือนกันกับหมวดที่ไม่เกี่ยวกัน (กรณี Makr app)
4. **Continuity:** จัดชิดแนวเดียวกันเพื่อให้สายตาไหลตามเส้นเดียว; แถว carousel ให้ card สุดท้ายโผล่ครึ่งใบตรงขอบ (closure + continuity บอกว่ามีต่อ); stepper/timeline ใช้เส้นต่อเนื่อง
5. **Closure:** icon เส้นหรือ skeleton ไม่ต้องวาดครบทุกเส้น แต่ icon ที่ขาดต้องอ่านออกจริง ทดสอบที่ขนาดเล็กสุดที่ใช้
6. **Figure-ground:** ทุกชั้นที่ลอยอยู่ (modal, popover, dropdown, toast) ต้องแยกจากพื้นหลังได้ชัดด้วย scrim, เงา/elevation หรือ contrast ของขอบ (UI boundary ≥ 3:1) และเมื่อเปิด modal ให้ลดความเด่นของพื้นหลัง
7. **Uniform connectedness:** ใช้เส้นหรือพื้นต่อเนื่องเชื่อม element ที่เป็นลำดับหรือเป็นชุดเดียวกัน เช่น เส้นระหว่าง step, tab กับ panel ที่ใช้พื้นเดียวกัน, segmented control
8. **ตรวจที่ทุกความกว้าง:** proximity พังได้เมื่อ layout เปลี่ยน NN/g ยกตัวอย่าง Transport for London ที่ลิงก์ ULEZ/LEZ ซึ่งวางเทียบกันบน desktop ถูก stack จนห่างกันบนมือถือ และ Wellington City Council ที่ช่องค้นหาไม่มีที่พอแยกจากเมนูบน tablet ให้เปิดดูที่ 320px (WCAG 1.4.10) ว่ากลุ่มยังเป็นกลุ่ม
9. **ตัวหนังสือเป็นหน่วยของ proximity ด้วย** หัวข้อต้องอยู่ใกล้เนื้อหาของตัวเองมากกว่าเนื้อหาก่อนหน้า (ข้อความไทยต้องคำนึง line-height 1.6–1.8 ที่เพิ่มระยะแนวตั้งในกลุ่ม ให้เพิ่มระยะระหว่างกลุ่มตาม)

**Web:** hover/focus ที่เปลี่ยน background ของทั้งแถวใช้ common region ช่วยบอกว่ากดได้ทั้งแถว
**Mobile:** เนื้อที่จำกัด ใช้ list + divider หรือ proximity แทน card ซ้อน card; sticky bar ด้านล่างแยกด้วย common region/เงาจากเนื้อหาที่เลื่อน (figure-ground)

## ตัวอย่างโค้ด
```css
/* Proximity: ระยะในกลุ่ม < ระยะระหว่างกลุ่ม */
.form-group { display: grid; gap: 16px; margin-block-end: 40px; }
.field      { display: grid; gap: 4px; }          /* label ชิด input */

/* Common region: เมื่อ whitespace ไม่พอ */
.card { background: var(--card); border: 1px solid var(--line); border-radius: 6px; padding: 16px; }

/* Similarity: ลิงก์ในเนื้อความต้องมี cue ที่ไม่ใช่สีอย่างเดียว */
.prose a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }

/* Figure-ground: modal แยกจากพื้นหลัง */
.scrim { position: fixed; inset: 0; background: rgb(0 0 0 / .5); }
.dialog { background: var(--card); border: 1px solid var(--line-strong); }

/* Uniform connectedness: เส้นเชื่อม step */
.step + .step::before { content: ""; display: block; width: 2px; height: 24px; background: var(--line-strong); margin-inline-start: 11px; }
```

## ข้อควรระวังและ myth
- **ไม่มี "กฎ Gestalt" ชุดเดียวที่ตกลงกันทั้งวงการ** Laws of UX ระบุว่ากฎจัดกลุ่มแบ่งเป็น 5 หมวด (proximity, similarity, continuity, closure, connectedness) แต่ NN/g แยก common region เป็นหลักการของ Palmer (1992) และ IxDF ใช้ชุดต่างออกไป ตอนอ้างอิงให้ระบุแหล่ง
- **อย่ามองว่าเป็นกฎที่พิสูจน์แล้วว่าใช้ได้กับ UI ทุกกรณี** งานต้นฉบับใช้รูปทรงนามธรรม (จุด เส้น) ในห้องทดลอง ส่วนการแปลงเป็นกฎ UI มาจากประสบการณ์และ usability test ของผู้เชี่ยวชาญ (NN/g) ทดสอบกับผู้ใช้จริงเสมอ
- **ใส่กรอบทุกอย่างไม่ได้ทำให้ชัดขึ้น** กรอบซ้อนกรอบเพิ่ม extraneous load (ดู millers-law-cognitive-load) ใช้ whitespace ก่อน
- **Similarity ใช้ผิดทำให้เข้าใจผิดได้ง่ายกว่าที่คิด** โฆษณา/วิดีโอที่หน้าตาเหมือนกันโดนมองข้าม (Martha Stewart ใน NN/g), icon ตกแต่งสีเดียวกับปุ่มโดนคิดว่ากดได้ (Tribute.co)
- **Closure ไม่ใช่ข้ออ้างให้ลดรายละเอียดจน icon ไม่อ่านออก** และ closure อาศัยประสบการณ์เดิมด้วย
- **ห้ามสื่อด้วยสี/similarity อย่างเดียว** (WCAG 1.4.1) ใช้ shape, ข้อความ หรือขีดเส้นใต้ร่วมด้วย
- **Zebra striping:** รวมแถวเป็นหน่วยเดียว (common region) แต่คอลัมน์ต้องแยกด้วยระยะหรือเส้น (NN/g)
- แหล่งภาษาไทยที่เป็นต้นฉบับหรือเชื่อถือได้สำหรับเรื่องนี้ **ยังหาไม่พบในการค้นรอบนี้** ผลค้นหาภาษาไทยคืนแต่แหล่งอังกฤษ หลักการนี้ไม่ขึ้นกับภาษา ยกเว้นเรื่องการเว้นระยะของข้อความไทยตามข้างบน

## เกี่ยวข้องกับ
- `millers-law-cognitive-load` (chunking, extraneous load)
- `visual-hierarchy` (similarity/figure-ground สร้างลำดับความสำคัญ)
- `spacing-grid` (ระยะใน < ระยะนอก, scale)
- `contrast-wcag`, `color-theory-ui` (figure-ground, ห้ามใช้สีอย่างเดียว)
- `hicks-law` (การจัดกลุ่มลดภาระการสแกนตัวเลือก)
- `jakobs-law` (convention ของหน้าตาที่ผู้ใช้เรียนรู้มาแล้ว)

## แหล่งอ้างอิง
1. Harley, A. (2020, Aug 2). *Proximity Principle in Visual Design.* Nielsen Norman Group. https://www.nngroup.com/articles/gestalt-proximity/ (เข้าถึง 2026-12-13)
2. Harley, A. (2020). *The Principle of Common Region: Containers Create Groupings.* Nielsen Norman Group. https://www.nngroup.com/articles/common-region/ (เข้าถึง 2026-12-13)
3. Harley, A. (2020, Sep 6). *Similarity Principle in Visual Design.* Nielsen Norman Group. https://www.nngroup.com/articles/gestalt-similarity/ (เข้าถึง 2026-12-13)
4. Gordon, K. (2020). *5 Principles of Visual Design in UX.* Nielsen Norman Group. https://www.nngroup.com/articles/principles-visual-design/ (เข้าถึง 2026-12-13)
5. Palmer, S. E., & Rock, I. (1994). Rethinking perceptual organization: The role of uniform connectedness. *Psychonomic Bulletin & Review, 1*(1), 29–55. DOI 10.3758/BF03200760 https://link.springer.com/content/pdf/10.3758/BF03200760.pdf (แหล่งปฐมภูมิ; อ่านจากสรุปในผลค้นหา ไม่ได้อ่านเต็มเล่ม) (เข้าถึง 2026-12-13)
6. W3C. (2023). *Understanding SC 1.4.1 Use of Color (WCAG 2.2).* https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (เข้าถึง 2026-12-13)
7. W3C. (2023). *Understanding SC 1.4.10 Reflow (WCAG 2.2).* https://www.w3.org/WAI/WCAG22/Understanding/reflow.html (เข้าถึง 2026-12-13)
8. Laws of UX. *Law of Proximity.* https://lawsofux.com/law-of-proximity/ (เข้าถึง 2026-12-13)
9. Interaction Design Foundation. (2016). *Gestalt Principles.* https://ixdf.org/literature/topics/gestalt-principles (เข้าถึง 2026-12-13)
10. Wikipedia. *Gestalt psychology.* https://en.wikipedia.org/wiki/Gestalt_psychology (แหล่งรอง ใช้ประกอบประวัติและคำวิจารณ์ เข้าถึง 2026-12-13)

หมายเหตุความขัดกันของแหล่ง: Laws of UX รวมกลุ่มเป็น 5 หมวด ไม่มี common region/figure-ground, NN/g ใช้คำว่า "continuation" ส่วน IxDF ใช้ "continuity"; Palmer & Rock (1994) ยกย่อง uniform connectedness แต่งานตามมาโต้แย้งความแรง
