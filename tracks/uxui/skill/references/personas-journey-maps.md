# Persona, Journey map, Jobs-to-be-done
> Persona, journey map และ JTBD เป็นเครื่องมือ "สรุปงานวิจัย" ไม่ใช่เครื่องมือแต่งเรื่อง: ถ้าไม่มีข้อมูลจากผู้ใช้จริงรองรับ ให้ติดป้ายว่าเป็น assumption (proto) และห้ามใช้ตัดสินการออกแบบ

## หลักการ
- **Persona** = คำอธิบายสมมติแต่สมจริงของผู้ใช้ทั่วไป/เป้าหมายของผลิตภัณฑ์ รวมข้อมูลวิจัยไว้เป็นตัวละครเดียวเพื่อให้ทีมจำและเห็นอกเห็นใจ (NN/g, Dykes 2025) ต้องมาจากงานวิจัย (field study, survey, longitudinal, interview) ไม่ใช่ความรู้สึกของทีม
- วิธีสร้าง (NN/g): จัดกลุ่ม attribute ที่สังเกตได้ → รวมกลุ่มที่คล้ายกัน → ตัดกลุ่มที่เกี่ยวน้อย → ค่อยเติมรายละเอียด (ชื่อ รูป tagline ประสบการณ์ บริบทการใช้ เป้าหมาย ข้อกังวล คำพูดตัวอย่าง)
- **Persona types (NN/g, Laubheimer 2020):** proto (workshop 2–4 ชม. จากความรู้เดิม ไม่มีวิจัยใหม่ ใช้จุดประกายสมมติฐาน เสี่ยงเป็น echo chamber), qualitative (interview/usability test/field study ~5–30 คน ทีละ ~5 คนจนข้อมูลใหม่หมด คือ "sweet spot" ของคนส่วนใหญ่), statistical (survey + clustering ≥100 ดีที่สุด 500+ แพงและยังต้องทำ qualitative ก่อน)
- **Journey map** = ภาพของกระบวนการที่คนหนึ่งผ่านเพื่อบรรลุเป้าหมาย (NN/g): ไทม์ไลน์ของ action + thoughts + emotions เล่าเป็นเรื่อง องค์ประกอบ: actor (1 คนต่อ 1 map), scenario+expectations, phases, actions/mindsets/emotions, opportunities (มี owner และ metric)
- **JTBD** = งานคือ "ความก้าวหน้า" ที่คนพยายามทำในสถานการณ์หนึ่ง คน "จ้าง" ผลิตภัณฑ์มาทำงานนั้น มีมิติ functional/social/emotional (Christensen Institute); ตัวแปรที่อธิบายคือ circumstance ไม่ใช่ demographics (Christensen et al., HBR 2016)
- Ulwick/Strategyn: job คือ task/goal ที่ลูกค้าทำในสถานการณ์หนึ่ง งานคงที่ แต่ผลิตภัณฑ์เปลี่ยน; วัดความสำเร็จด้วย desired outcomes (ตลาดหนึ่งอาจมี >100 ข้อ)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| Proto persona workshop | ~2–4 ชั่วโมง | NN/g Persona Types |
| Qualitative persona | ~5–30 คน เพิ่มทีละ ~5 | NN/g Persona Types |
| Statistical persona | ≥100 คน ดีที่สุด 500+ | NN/g Persona Types |
| Actor ต่อ journey map | 1 คน (ห้ามรวมหลายกลุ่ม) | NN/g Journey Mapping 101 |
| Persona ความยาว | 1–2 หน้า + scenario | IxDF |
| ตัวเลขยืนยันความแม่นของ persona (เช่น "%") | **ไม่มีในแหล่งที่อ่าน** อย่าอ้างตัวเลขลอยๆ | NN/g Persona ไม่มีสถิติ |

## วิธีนำไปใช้ใน UI
**Persona (ใช้แบบอิงข้อมูล)**
1. ระบุแหล่งข้อมูลของทุกฟิลด์ (interview #, survey, analytics) ฟิลด์ที่ไม่มีที่มา = ติดป้าย "assumption"
2. เก็บเฉพาะรายละเอียดที่เปลี่ยนการตัดสินใจออกแบบ: ถ้าไม่มีผลต่อการออกแบบให้ตัด (NN/g)
3. ใส่ goals, context (อุปกรณ์/สภาพแวดล้อม/ข้อจำกัด accessibility), pain points, คำพูดจริงจากผู้ใช้
4. ใช้ persona ร่วมกับ scenario (IxDF: persona ไม่มีค่าในตัวเอง) และทบทวนเมื่อข้อมูลเก่า
5. ไม่ใช้แทน user testing (NN/g)

**Journey map**
1. เลือก actor จาก persona + scenario + expectations ที่มีข้อมูลรองรับ; scenario ที่คาดการณ์ให้ติดป้าย assumption
2. phases ระดับสูง (เช่น ค้นหา → ตัดสินใจ → ใช้ → ขอความช่วยเหลือ)
3. แต่ละ phase: action สำคัญ (ไม่ใช่ log ละเอียด), mindset เป็นคำพูดจริง, เส้นอารมณ์เส้นเดียว
4. จบด้วย opportunities ที่มี owner + metric
5. ใช้กับสถานการณ์ที่ขยายตามเวลา/หลายขั้น ถ้าเป็นงานเดี่ยวสั้นๆ ใช้ user flow

**JTBD statement**
- รูปแบบที่ Christensen Institute ให้: ประโยคบุรุษที่หนึ่งขึ้นต้น "Help me ..." (เช่น "Help me relieve stress with an easy-to-hold snack")
- รูปแบบ "When [situation], I want to [motivation], so I can [outcome]" เป็นที่นิยมในแหล่งทุติยภูมิ (job story) **แต่ไม่ได้ยืนยันว่ามาจาก Christensen/Ulwick** ให้ใช้เป็น template ทีม ไม่ใช่นิยามต้นฉบับ
- เขียนให้ไม่มีชื่อ solution/feature/อุปกรณ์ ("ใช้แอป..." ผิด) และไม่ใส่ demographics เป็นตัวอธิบาย
- เก็บ circumstance เฉพาะ (เวลา ที่ อุปสรรค) เพราะ milkshake ตอนเช้า/บ่ายเป็นคนละงาน

## ตัวอย่างโค้ด
ไม่เกี่ยวกับ CSS โดยตรง ตัวอย่างเทมเพลตเอกสาร:
```
Persona: <ชื่อ> | ที่มา: interview P1–P8, survey n=… | assumption: …
Job: When <สถานการณ์>, I want to <แรงจูงใจ>, so I can <ผลลัพธ์>
Journey: actor | scenario | phase | action | mindset(quote) | emotion(-2..+2) | opportunity(owner, metric)
```

## ข้อควรระวังและ myth
- **Persona แต่งขึ้น** (fictional/assumption-based) ใช้ได้เป็นร่างแรก ไม่ควรเป็นฐานตัดสินใจ (IxDF)
- Persona ไม่ใช่ segment ตลาด: NN/g แยกจาก analytics segments; demographics อย่างเดียวอธิบาย "ทำไม" ไม่ได้ (ข้ออ้างว่า NN/g เตือนเรื่อง analytics-only มาจากแหล่งรองเท่านั้น ยืนยันจากหน้าต้นฉบับไม่ได้)
- รายละเอียดเยอะ (งานอดิเรก สัตว์เลี้ยง) ไม่ช่วยให้แม่นขึ้น; tagline เล่นคำเกินไปทำให้ดูไม่จริงจัง
- Journey map ที่เติมอารมณ์จาก AI/ความรู้สึกทีม ต้องตรวจกับข้อมูลจริง (NN/g)
- Journey map ไม่ใช่ experience map (กว้าง ไม่ผูกกับผลิตภัณฑ์), service blueprint (เพิ่ม back-end), user flow (งานเดียว), story map (วางแผน)
- JTBD ไม่ใช่ persona ใหม่ และไม่ใช่ feature list; job ไม่ใช่ solution
- ตัวเลข 5–30 คนเป็นช่วงของ NN/g ไม่ใช่สูตร จำนวนจริงดูจากจุดอิ่มตัวของข้อมูล
- ขัดกันเล็กน้อยของรูปแบบ JTBD: Christensen Institute ใช้ "Help me…" ส่วนแหล่งปฏิบัติใช้ "When… I want… so I can…"; Ulwick ใช้ job + desired outcomes (ไม่ได้ยืนยัน template ของเขาจากหน้าที่อ่าน)
- ไม่พบแหล่งไทยเชิงปฐมภูมิ: บทความ Upskill UX (Medium) อ่านเต็มไม่ได้ (403) ใช้เฉพาะสรุปจากผลค้นหา: เริ่มจาก persona แล้วกำหนดสถานการณ์/เป้าหมาย

## เกี่ยวข้องกับ
user-research-methods, nielsen-10-heuristics, navigation-ia, form-design, accessibility-foundations

## แหล่งอ้างอิง
1. https://www.nngroup.com/articles/persona/ — Taylor Dykes, NN/g, 2025-10-03 (เข้าถึง 2026-12-13)
2. https://www.nngroup.com/articles/persona-types/ — Page Laubheimer, NN/g, 2020-06-21 (2026-12-13)
3. https://www.nngroup.com/articles/personas-study-guide/ — NN/g (2026-12-13) อ่านเฉพาะรายการลิงก์
4. https://www.nngroup.com/articles/journey-mapping-101/ — Huei-Hsin Wang & Sarah Gibbons, NN/g, หน้าระบุ 2026-11-13 (2026-12-13)
5. https://ixdf.org/literature/article/personas-why-and-how-you-should-use-them — Rikke Friis Dam & Yu Siang Teo, IxDF, 2016 (วันที่แก้ไขในหน้าไม่ตรงกัน) (2026-12-13)
6. https://www.christenseninstitute.org/theory/jobs-to-be-done/ — Christensen Institute (2026-12-13)
7. https://hbr.org/2016/09/know-your-customers-jobs-to-be-done — Christensen, Hall, Dillon, Duncan, HBR ก.ย. 2016 (อ่านได้แค่บทนำ) (2026-12-13)
8. https://strategyn.com/jobs-to-be-done/ — Tony Ulwick, Strategyn, ไม่ระบุปี (2026-12-13)
9. https://medium.com/upskill-ux/journey-mapping-... (Upskill UX, "Journey Mapping คืออะไร?") — แหล่งไทย อ่านผ่านผลค้นหาเท่านั้น (2026-12-13)
