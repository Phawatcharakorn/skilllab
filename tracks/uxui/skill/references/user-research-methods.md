# วิธีทำ UX research
> เลือกวิธีตาม "คำถามที่ต้องตอบ" ไม่ใช่ตามความถนัด: interview/survey บอกสิ่งที่คนพูด, usability test/analytics บอกสิ่งที่คนทำ, และ "ทดสอบ 5 คน" เป็นกลยุทธ์ที่ต้องทำซ้ำหลายรอบ ไม่ใช่ตัวเลขที่รับประกันว่าเจอปัญหาครบ

## หลักการ
**แกนเลือกวิธี (NN/g, Rohrer 2022)** มี 3 มิติ
1. **Attitudinal vs behavioral:** "คนพูดอะไร" (survey, card sort, focus group, interview) เทียบ "คนทำอะไร" (A/B test, analytics, eye tracking); usability test และ field study อยู่ตรงกลางค่อนไปทางพฤติกรรม
2. **Qualitative vs quantitative:** qualitative ตอบ "ทำไม / แก้อย่างไร" (สังเกตหรือฟังตรงๆ ถามต่อได้), quantitative ตอบ "กี่คน / เท่าไร" (เก็บผ่านเครื่องมือ เช่น survey, analytics)
3. **บริบทการใช้งาน:** ใช้จริงตามธรรมชาติ (analytics, intercept survey), มีสคริปต์ (benchmark), จำกัด (card sort, tree test, concept test), ไม่ใช้ผลิตภัณฑ์เลย (brand perception)

**เลือกตามช่วงงาน:** Discover/Strategize (field study, interview, diary study) → Explore/Design (card sort, tree test, prototype test) → Test (qualitative usability test, heuristic eval, benchmark, A/B) → Listen/Assess (survey, analytics, search log, support call) (NN/g UX Research Cheat Sheet)

**say vs do:** NN/g "First Rule of Usability: Don't Listen to Users": ค่าสหสัมพันธ์ระหว่างความชอบที่ผู้ใช้บอกกับประสิทธิภาพจริงคือ 0.44 (PC application) และ 0.53 (เว็บ) (ความชอบอธิบายประสิทธิภาพได้ราว 1 ใน 4) สาเหตุที่คำพูดไม่ตรงกับการกระทำ: อยากตอบให้ผู้วิจัยพอใจ, จำรายละเอียด UI ไม่ได้, หาเหตุผลย้อนหลัง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| Qualitative usability test | ~5 คน/รอบ/กลุ่มผู้ใช้ และทำซ้ำหลายรอบ (NN/g แนะนำ 3 รอบ × 5 คน ดีกว่า 1 รอบ × 15 คน) | NN/g Why 5 Users, How Many Test Users |
| สูตร | ปัญหาที่เจอ = N(1−(1−L)^n), L เฉลี่ย 31%, n=5 → ~85% | Nielsen & Landauer 1993; NN/g 2000 |
| หลายกลุ่มผู้ใช้ | 2 กลุ่ม: 3–4 คน/กลุ่ม; ≥3 กลุ่ม: ≥3 คน/กลุ่ม | NN/g Why 5 Users |
| Quantitative usability study | ≥20 คน (ต้องการช่วงความเชื่อมั่นแคบกว่านี้ต้องเพิ่ม) | NN/g How Many Test Users |
| Card sorting | ≥15 คน/กลุ่มผู้ใช้ | NN/g How Many Test Users |
| Eye tracking (heatmap นิ่ง) | 39 คน | NN/g How Many Test Users |
| Faulkner 2003 (60 คน, สุ่ม 100 ชุดต่อขนาด) | 5 คน: เฉลี่ย ~85% แต่ **ต่ำสุด ~55%**; 10 คน ต่ำสุด ~80–82%; 15 คน ~90%; 20 คน ~95% | Faulkner 2003 ผ่านตารางใน Macefield 2009 (แหล่งรอง) |
| Interview | **ไม่มีเลขตายตัวใน NN/g**; ใช้ "ข้อมูลอิ่มตัว" (ไม่มีรูปแบบใหม่) เป็นเกณฑ์ | NN/g Interviewing Users |

**แหล่งขัดกัน/ไม่ตรงกัน:** ขั้นต่ำของ 10 คนใน Faulkner รายงาน 80% (แหล่งหนึ่ง) vs 82% (Macefield) ยังไม่ได้อ่านต้นฉบับ (PubMed ถูกบล็อก) จึงอ้างเป็น "~80–82%"

## วิธีนำไปใช้ใน UI
**ขั้นตอนเลือกวิธี**
1. เขียนคำถามวิจัยก่อน แล้วจัดว่าเป็น "อะไรเกิดขึ้น" (what/how many) หรือ "ทำไม/แก้อย่างไร" (why/how to fix) และเป็นพฤติกรรมหรือทัศนคติ
2. ถ้าทำได้วิธีเดียวกับระบบที่มีอยู่แล้ว: qualitative usability test แบบ think-aloud (NN/g บอกว่าเป็นวิธีที่คุ้มสุดในการปรับปรุง usability)
3. ถ้าทดสอบกับผู้ใช้ไม่ได้: วิเคราะห์ข้อมูลที่มี (analytics, search log, support) แต่รู้ว่าบอกแค่ "อะไร" ไม่ใช่ "ทำไม"
4. ผสมวิธี (triangulate): analytics ชี้จุดที่คนหลุด → usability test หาสาเหตุ → A/B/survey วัดผลหลังแก้

**Usability test (think-aloud)**
- คัดผู้ใช้ตัวแทนและให้งานที่เป็นจริง; ให้พูดความคิดออกเสียงตลอด; ผู้ดำเนินการเงียบ ถามเท่าที่จำเป็นและเป็นกลาง; ตอนไหนที่แทรกจนอาจชี้นำให้ตัดทิ้ง (NN/g Thinking Aloud)
- ข้อจำกัดของ think-aloud: ไม่ธรรมชาติ, ผู้ใช้อาจกลั่นกรองก่อนพูด, ทำสถิติเชิงลึกไม่ได้
- ทดสอบทีละรอบเล็ก แก้ แล้วทดสอบซ้ำ; รอบหลังจะเจอปัญหาลึก (IA, task flow) ที่ปัญหาผิวบังไว้

**Interview (NN/g Interviewing Users)**
- ถามเรื่อง**ปัจจุบัน/อดีตใกล้** ไม่ถามอนาคต ("จะใช้ไหม" ใช้ตัดสินไม่ได้)
- ขอ**เหตุการณ์เฉพาะ** (ครั้งที่ยากที่สุด/ดีที่สุด) แทนคำถาม "ปกติทำอย่างไร" ที่ได้ภาพอุดมคติ
- ห้ามถามนำ; คนจะ "แต่งความเห็น" ให้แม้ไม่มี; คอมเมนต์ที่หลุดระหว่างทำงานจริงมีน้ำหนักกว่าความเห็นที่ถูกถาม
- ไม่ใช้ตอบคำถามออกแบบเฉพาะจุด (สีปุ่ม, ตำแหน่ง IA, ข้อความ help); ใช้ test เปรียบเทียบแทน
- คำขอฟีเจอร์ของผู้ใช้อาจหมายถึงฟีเจอร์ที่มีแล้วแต่หายาก
- ไม่แทน test: ถ้าทำได้อย่างเดียว ให้เลือก user test

**Survey (NN/g Survey Best Practices)**
- ใช้กับทัศนคติเชิงปริมาณ ไม่ใช้ตอบเรื่องพฤติกรรม; สั้น ถามเฉพาะที่ตอบคำถามวิจัย
- ถามพฤติกรรมช่วงที่เพิ่งผ่านมา ใช้ช่วงค่า ("ประมาณ") เพราะคนทำนายอนาคตและจำค่าเฉลี่ยไม่แม่น
- 1 ความคิดต่อ 1 คำถาม (ไม่ double-barreled), สเกลสมดุล มีจุดกลาง, ตัวเลือกครบไม่ทับซ้อน, มี "ไม่เกี่ยวข้อง/ไม่ขอตอบ" แยกกัน, ส่วนใหญ่ไม่บังคับตอบ, ปิดท้ายด้วยคำถามปลายเปิดกว้างข้อเดียว, ทดลองกับกลุ่มเป้าหมายก่อนส่ง
- ถามแรงจูงใจ ("วันนี้มาทำอะไร") ได้ดี; ถามความชอบ**หลัง**ที่ผู้ใช้ใช้งานแล้ว (survey ปิดท้าย test ได้ข้อมูลน่าเชื่อกว่า pop-up)

**Analytics**
- บอกได้: จุดที่อาจมีปัญหา, แนวโน้มตามเวลา, ตัวเลขสำหรับ ROI; บอกไม่ได้: สาเหตุ และไม่ได้บอกว่าการแก้ "ดีขึ้น" ถ้าไม่ได้นิยามความสำเร็จไว้ก่อน
- NN/g survey ของทีมวิจัย: analytics ใช้บ่อยพอๆ กับ usability test/interview (67% "บ่อย/บางครั้ง"); แต่ มีเพียง 24% ตรวจความสำเร็จด้วยทั้ง quant และ qual และ 18% บอกว่าไม่รู้ว่าการแก้ดีขึ้นหรือไม่
- ตัวเลขนับ page view/traffic อย่างเดียว (vanity) ได้คุณค่าน้อยกว่าติดตามระยะยาวหรือ triangulate

## ตัวอย่างโค้ด
สูตรคำนวณ (JS) ใช้ประเมินคร่าวๆ ว่าควรมีกี่คนต่อรอบ:
```js
const found = (n, L = 0.31) => 1 - Math.pow(1 - L, n); // found(5) ≈ 0.844
```
ค่า L = 0.31 เป็นค่าเฉลี่ยจากโครงการที่ Nielsen รวบรวม ไม่ใช่ค่าคงที่ของผลิตภัณฑ์ของคุณ

## ข้อควรระวังและ myth
- **myth "5 คนเจอปัญหา 85% ของทั้งหมด":** 85% คือค่าเฉลี่ยภายใต้ L=31% และอิงปัญหาที่ผู้ทดสอบ*เจอได้ง่าย*; Faulkner พบชุด 5 คนบางชุดเจอแค่ ~55%; ผลต่างกันตามงาน/ผู้ใช้/ระบบ (ผู้วิจารณ์: L ไม่คงที่) ดังนั้นไม่ใช่การรับประกัน
- 5 คนเป็น**ต่อรอบและต่อกลุ่มผู้ใช้** และตั้งสมมติฐานว่าจะแก้แล้วทดสอบซ้ำ ไม่ใช่การทดสอบครั้งเดียวจบ (NN/g How Many Test Users)
- ไม่ใช้กับการวัดเชิงปริมาณ (เวลา, completion rate) ซึ่งต้อง ≥20 คน; ขนาด sample ขึ้นกับความแปรปรวน ไม่ใช่ขนาดประชากรผู้ใช้
- ไม่พบหลักฐานว่า "ผู้ใช้ไม่รู้ว่าต้องการอะไร" แปลว่าไม่ต้องฟังเลย: NN/g ให้ถามเรื่องแรงจูงใจและบริบทได้ แต่ห้ามใช้เป็นคำตัดสินการออกแบบ
- ความเห็นผู้ใช้ที่ไม่เคยใช้ดีไซน์ตัดสินจากผิวนอก (โลโก้หมุน ฯลฯ); คำตอบ survey สมมติ ("สนใจดู 3D ไหม") ไม่แสดงว่าจะใช้จริง
- ตัวเลข 15–23 คนสำหรับ interview saturation มาจากสรุปบล็อกรอง ไม่ได้ตรวจต้นฉบับ อย่าใช้เป็น benchmark
- ไม่พบแหล่งไทยที่เป็นทางการหรือเชื่อถือได้ที่เจาะเรื่องนี้ (ผลค้นหาเป็นภาษาอังกฤษทั้งหมด); ยังไม่ได้ตรวจเรื่องจริยธรรมการวิจัย/ความยินยอมตาม PDPA ของผู้ร่วมทดสอบ (ดู dark-patterns-ethics สำหรับ consent ทั่วไป)

## เกี่ยวข้องกับ
`nielsen-10-heuristics`, `personas-journey-maps`, `navigation-ia`, `validation-errors`, `dark-patterns-ethics`, `form-design`

## แหล่งอ้างอิง
1. Jakob Nielsen, "Why You Only Need to Test with 5 Users", NN/g, 2000 — https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ (เข้าถึง 2026-12-13)
2. Jakob Nielsen, "How Many Test Users in a Usability Study?", NN/g, 2012 — https://www.nngroup.com/articles/how-many-test-users/ (เข้าถึง 2026-12-13)
3. Christian Rohrer, "When to Use Which User-Experience Research Methods", NN/g — https://www.nngroup.com/articles/which-ux-research-methods/ (เข้าถึง 2026-12-13)
4. NN/g, "Interviewing Users" — https://www.nngroup.com/articles/interviewing-users/ (เข้าถึง 2026-12-13)
5. NN/g, "Survey Design Best Practices" — https://www.nngroup.com/articles/survey-best-practices/ (เข้าถึง 2026-12-13)
6. Jakob Nielsen, "First Rule of Usability? Don't Listen to Users", NN/g, 2001 — https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/ (เข้าถึง 2026-12-13)
7. NN/g, "UX Research Cheat Sheet" — https://www.nngroup.com/articles/ux-research-cheat-sheet/ (เข้าถึง 2026-12-13)
8. NN/g, "Quant Research in Practice" (ผลสำรวจ UX researcher) — https://www.nngroup.com/articles/quant-research-practice/ (เข้าถึง 2026-12-13)
9. Jakob Nielsen, "Thinking Aloud: The #1 Usability Tool", NN/g, 2012 — https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/ (เข้าถึง 2026-12-13)
10. Nielsen & Landauer, "A Mathematical Model of the Finding of Usability Problems", INTERCHI '93, ACM, 1993, pp. 206–213 — https://dl.acm.org/doi/10.1145/169059.169166 (ยืนยันผ่านผลค้นหา ไม่ได้อ่านเต็ม; เข้าถึง 2026-12-13)
11. Laura Faulkner, "Beyond the five-user assumption: benefits of increased sample sizes in usability testing", Behavior Research Methods, Instruments, & Computers 35(3), 2003, 379–383 — https://pubmed.ncbi.nlm.nih.gov/14587545/ (อ่านจากสรุปแหล่งรอง: Macefield 2009, JUS, https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUS_Macefield_Nov2009.pdf; เข้าถึง 2026-12-13)
