# Miller's Law และ Cognitive Load
> ความจำขณะทำงาน (working memory) จุของได้จำกัดและนับเป็น "chunk" ไม่ใช่ "รายการ" (Miller 1956 ราว 7, Cowan 2001 ราว 4) ดังนั้นงานของ UI คือลด extraneous load และจัดข้อมูลเป็น chunk ที่มีความหมาย ไม่ใช่จำกัดเมนูไว้ที่ 7 ข้อ

## หลักการ
- **Miller (1956, *Psychological Review* 63(2), 81–97)** รวมผลทดลอง 2 แบบ: (1) absolute judgment คือแยกสิ่งเร้ามิติเดียว เช่น ระดับเสียง ทำได้ราว 2–3 bits หรือประมาณ 4–8 ตัวเลือก (2) memory span คือทวนรายการตามลำดับ ได้ราว 7 รายการ แม้แต่ละรายการจะมีข้อมูลต่างกันมาก (เลขฐานสอง ~1 bit, เลขฐานสิบ ~3.32 bits, คำ ~10 bits)
- ข้อสรุปจริงของ Miller: ขีดจำกัดอยู่ที่จำนวน **chunk** (หน่วยที่มีความหมายสำหรับคนนั้น ขึ้นกับความรู้เดิม) ไม่ใช่จำนวน bits จึงเป็นที่มาของ **chunking**
- Miller เองมองว่าการที่เลข 7 โผล่ทั้งสองเรื่องเป็น "บังเอิญ" (ชื่อบทความ "magical" เป็นการเล่นคำ) และมีรายงานว่าเขาเรียกเลขนี้เป็น allegory ในบทความปี 1989 (อ้างโดย Walter 2026 ยังไม่ได้ตรวจกับต้นฉบับปี 1989)
- **Cowan (2001, *Behavioral and Brain Sciences* 24(1), 87–114)** ทบทวนงานวิจัยแล้วเสนอว่า เมื่อกัน rehearsal และการรวม chunk ออกแล้ว ความจุจริงของ focus of attention อยู่ที่ราว **4 chunk** (Cowan 2010: ช่วง 3–5 สำหรับผู้ใหญ่วัยหนุ่มสาว) ยังมีข้อโต้แย้ง เช่น Taatgen เสนอว่าเลข 4 อาจเกิดจากปฏิสัมพันธ์กับสภาพแวดล้อม ไม่ใช่ช่องเก็บคงที่
- **Cognitive Load Theory (Sweller)**: Sweller (1988, *Cognitive Science* 12(2), 257–285) ชี้ว่า problem solving แบบ means-ends กิน working memory จนขัดขวางการเรียนรู้ (schema) จึงเสนอ worked example; คำว่า extraneous load มาจาก Chandler & Sweller (1991); กรอบสามประเภทมาจาก Sweller, van Merriënboer & Paas (1998)

### สามประเภทของ cognitive load (ในมุม UI)
| ประเภท | ความหมาย | ทำอะไรได้ |
|---|---|---|
| Intrinsic | ความยากโดยธรรมชาติของงาน/เนื้อหา (ขึ้นกับ element interactivity และความรู้เดิมของผู้ใช้) | ลดไม่ได้ตรงๆ แต่แบ่งเป็นขั้นย่อยและสอนทีละส่วนได้ |
| Extraneous | ภาระที่เกิดจากวิธีนำเสนอ เช่น ตกแต่งไม่มีความหมาย, layout สับสน, ต้องมองสลับไปมา | **ผู้ออกแบบควบคุมได้ ให้ลดให้มากที่สุด** |
| Germane | ทรัพยากรที่ใช้สร้าง schema/ทำความเข้าใจเนื้อหาสำคัญ | ปล่อยให้ที่ว่างจากการลด extraneous ไปใช้กับตรงนี้ |

หมายเหตุสถานะทฤษฎี: Sweller (2010) ปรับกรอบใหม่ ให้ภาระรวมมาจาก intrinsic + extraneous เท่านั้น และมอง germane เป็นการจัดสรร working memory จาก extraneous ไปยัง intrinsic ไม่ใช่ภาระชนิดที่สามที่บวกแยก (ยืนยันซ้ำโดย Sweller et al. 2019) ยังมีการถกเถียงเรื่อง germane load อยู่ ส่วน NN/g อธิบายแค่ intrinsic กับ extraneous

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง / สถานะ |
|---|---|---|
| memory span ของ Miller | ~7 รายการ (±2) สำหรับรายการที่ต้องทวนจำ | Miller 1956 (งานวิจัย) |
| ความจุ focus of attention | ~4 chunk (3–5) | Cowan 2001, 2010 (งานวิจัย ยังถกเถียง) |
| จำนวนรายการเมนูที่ "ควรมี" | **ไม่มีตัวเลขจากงานวิจัยนี้** | เมนูที่เห็นอยู่คือ recognition ไม่ใช่ recall |
| ขนาด chunk | ขึ้นกับความรู้ผู้ใช้ ฝึกแล้ว chunk ใหญ่ขึ้นได้ | Miller 1956; Walter 2026 |
| ตัวเลขที่ต้องจำข้ามหน้า | พยายามให้เป็น 0 (ทำเป็นแสดงซ้ำ/auto-fill) | NN/g (หลัก offload work) |

ตัวเลขทั้ง 7 และ 4 ยืนยันได้จากงานต้นฉบับ (Miller, Cowan) และจากแหล่งรอง (Laws of UX, Walter) ไม่มีค่า px/ms ในหัวข้อนี้

## วิธีนำไปใช้ใน UI
**ใช้เมื่อผู้ใช้ต้องจำ (recall)**
- ข้อมูลที่ต้องอ่านแล้วพิมพ์ตามหรือจำข้ามหน้า: แบ่งเป็น chunk เช่น เบอร์โทร 08x-xxx-xxxx, เลขบัตรเครดิต 4-4-4-4, เลขบัตรประชาชน 13 หลักแบ่ง x-xxxx-xxxxx-xx-x, รหัส OTP/PIN แบ่งกลุ่มสั้นๆ
- อย่าให้ผู้ใช้จำข้อมูลจากหน้าก่อนหน้า: แสดงซ้ำ สรุปค่าที่เลือก (ตะกร้า, หน้ายืนยัน) หรือ auto-fill
- ฟอร์มยาวแบ่งเป็นขั้นที่มีหัวข้อชัด และแสดง progress ให้รู้ว่าอยู่ตรงไหน
- รับ input ทั้งแบบมีและไม่มีขีด แล้ว format ให้เองขณะแสดงผล (ไม่ force user พิมพ์ขีด)

**ลด extraneous load**
- ตัดสิ่งตกแต่งที่ไม่สื่อความหมาย, ลิงก์ซ้ำ, รูปที่ไม่เกี่ยว (NN/g)
- ใช้ pattern ที่ผู้ใช้คุ้นเคย (mental model) แทนของใหม่ที่ต้องเรียนรู้ (ดู jakobs-law)
- วาง label ติดกับสิ่งที่อธิบาย ไม่ให้ต้องมองสลับไปมา (split attention, Chandler & Sweller)
- ใช้ default ที่ฉลาดและ progressive disclosure เพื่อลดการอ่าน จำ และตัดสินใจ (ดู hicks-law)

**ที่ทำไม่ได้/ไม่ต้องทำ**
- เมนู/แท็บ/การ์ดที่มองเห็นอยู่ ไม่ต้องจำกัดที่ 7 ให้ใช้ grouping, ลำดับ และ label ที่ชัดแทน

ต่างกันระหว่าง web/mobile: mobile มีพื้นที่น้อย มักบังคับให้แบ่งขั้นอยู่แล้ว ระวังอย่าให้ข้อมูลที่ต้องเทียบกันอยู่คนละหน้าจอ (ผู้ใช้ต้องจำข้ามหน้า)

## ตัวอย่างโค้ด
```html
<!-- chunk เบอร์โทร: จัดรูปแบบแสดงผล แต่รับ input ยืดหยุ่น -->
<label for="tel">เบอร์โทรศัพท์</label>
<input id="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="กรอกเบอร์ 10 หลัก">
<!-- แสดงผล: 081-234-5678  ใช้ font-variant-numeric: tabular-nums -->
```
```css
.chunked { font-variant-numeric: tabular-nums; letter-spacing: 0; } /* แยกกลุ่มด้วยขีด/ช่องว่างจริง ไม่ใช้ letter-spacing */
```

## ข้อควรระวังและ myth
- **myth: "เมนูต้องมีไม่เกิน 7±2 ข้อ"** Miller วัดความจำชั่วคราวของรายการที่ต้องทวนจำ ส่วนเมนูที่มองเห็นอยู่คือ recognition ผู้ใช้ไม่ต้องจำ (Walter 2026, UX blog ฯลฯ) หมายเหตุ: ข้อโต้แย้งเรื่อง recognition vs recall ส่วนใหญ่มาจากการวิเคราะห์ ไม่ใช่การทดลองเรื่องขนาดเมนูโดยตรง ค้นไม่พบงานทดลองตรง; NN/g มี mega menu ที่ได้ผลดีเมื่อจัดกลุ่มดี (ดู hicks-law)
- **myth: "ความจุคือ 7 เสมอ"** Laws of UX เองบอกว่า 7±2 เป็นค่าเฉลี่ย ขึ้นกับความรู้เดิมและบริบท งานรุ่นหลังให้ ~4 chunk
- **myth: "Miller's law = Hick's law"** Hick คือเวลาตัดสินใจเมื่อมีตัวเลือก (log) Miller คือที่เก็บชั่วคราว
- **myth: "ลดภาระ = ทำให้น้อยที่สุด"** intrinsic load ไม่ควรตัด (ผู้ใช้มาเพื่อเรียนรู้/ทำงานนั้น) ตัดเฉพาะ extraneous; ถ้าตัดจนไม่รู้ว่ากดแล้วเกิดอะไรก็เพิ่มภาระ
- ข้อถกเถียงปัจจุบัน: ขนาดที่แน่นอนของความจุ (3–5 หรือ ~4) และสถานะของ germane load ยังไม่เป็นเอกฉันท์ อย่าอ้างเป็นตัวเลขเดียวตายตัว
- Cognitive load ในที่นี้เป็นกรอบจาก education research (Sweller) นำมาใช้กับ UI แบบเทียบเคียง ไม่ใช่ผลทดลองบน UI โดยตรงทั้งหมด
- ค้นแล้วไม่พบแหล่งภาษาไทยที่น่าเชื่อถือสำหรับหัวข้อนี้ในรอบนี้ (ผลค้นเป็นภาษาอังกฤษทั้งหมด) การ chunk เลขบัตรประชาชน/เบอร์โทรไทยข้างต้นเป็นรูปแบบที่ใช้กันทั่วไป ไม่ได้อ้างงานวิจัย

## เกี่ยวข้องกับ
hicks-law, gestalt-principles, form-design, progressive-disclosure, visual-hierarchy, jakobs-law

## แหล่งอ้างอิง
(เข้าถึงเมื่อ 2026-12-13; แหล่ง 3, 4 อ่านจากสรุปของ Wikipedia ไม่ใช่ PDF ต้นฉบับ)
1. Miller, G. A. (1956). The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information. *Psychological Review* 63(2), 81–97. https://doi.org/10.1037/h0043158 (ต้นฉบับ; สรุปผ่าน https://en.wikipedia.org/wiki/The_Magical_Number_Seven,_Plus_or_Minus_Two)
2. Cowan, N. (2001). The magical number 4 in short-term memory. *Behavioral and Brain Sciences* 24(1), 87–114. https://doi.org/10.1017/S0140525X01003922 (ต้นฉบับ)
3. Cowan, N. (2010). The Magical Mystery Four: How Is Working Memory Capacity Limited, and Why? *Current Directions in Psychological Science* 19(1), 51–57. https://doi.org/10.1177/0963721409359277 (อ่านเฉพาะ abstract/ผลค้น)
4. Sweller, J. (1988). Cognitive Load During Problem Solving: Effects on Learning. *Cognitive Science* 12(2), 257–285. https://doi.org/10.1207/s15516709cog1202_4 (ต้นฉบับ; อ่านผ่านสรุป)
5. Sweller, J., van Merriënboer, J. J. G., & Paas, F. (1998). Cognitive Architecture and Instructional Design. *Educational Psychology Review* 10(3), 251–296. https://doi.org/10.1023/A:1022193728205 (อ่านผ่านสรุป)
6. Sweller, J. (2010). Element Interactivity and Intrinsic, Extraneous, and Germane Cognitive Load. *Educational Psychology Review* 22(2), 123–138. https://doi.org/10.1007/s10648-010-9128-5
7. Sweller, J., van Merriënboer, J. J. G., & Paas, F. (2019). Cognitive Architecture and Instructional Design: 20 Years Later. *Educational Psychology Review* 31(2), 261–292. https://doi.org/10.1007/s10648-019-09465-5
8. Laws of UX. Miller's Law. https://lawsofux.com/millers-law/
9. Nielsen Norman Group. Minimize Cognitive Load to Maximize Usability. https://www.nngroup.com/articles/minimize-cognitive-load/
10. Walter, S. (2026-03-07). Your navigation menu doesn't need Miller's 7±2 rule. https://stephaniewalter.design/blog/your-menu-doesnt-need-millers-7±2-rule/
11. Wikipedia. Cognitive load. https://en.wikipedia.org/wiki/Cognitive_load (อ้างถึง Chandler & Sweller 1991 *Cognition and Instruction* 8(4), 293–332)
12. Smashing Magazine (2016). Reducing Cognitive Overload For A Better User Experience. https://www.smashingmagazine.com/2016/09/reducing-cognitive-overload-for-a-better-user-experience/ (ปรากฏในผลค้น ไม่ได้เปิดอ่านเต็ม)
