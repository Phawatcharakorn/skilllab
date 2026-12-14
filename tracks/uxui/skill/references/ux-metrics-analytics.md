# วัดผล UX: metrics และ analytics
> เลือกตัวชี้วัดจากเป้าหมาย (Goals → Signals → Metrics) ไม่ใช่จากสิ่งที่นับง่าย: ใช้ task success/เวลา/SUS ตอนทดสอบ, funnel/retention ตอนดูของจริง และ A/B test เมื่อมี hypothesis กับ traffic พอ แล้วจับคู่เชิงปริมาณกับเชิงคุณภาพเสมอ

ขอบเขต: วิธีทำ usability test และวิธีคิดคะแนน SUS ละเอียดอยู่ใน `usability-testing.md`; การเลือกวิธีวิจัย/จำนวนคนอยู่ใน `user-research-methods.md` ไม่เขียนซ้ำ โน้ตนี้เน้น "ตัวชี้วัดอะไร อ่านอย่างไร ระวังอะไร"

## หลักการ
- **Metric บอก "อะไร/เท่าไร" ไม่บอก "ทำไม"** ทั้ง funnel และ A/B (NN/g: A/B shows what changed but not why) ต้องจับคู่กับ qualitative (triangulation)
- **HEART** (Rodden, Hutchinson, Fu, CHI 2010 ของ Google): 5 มิติ Happiness, Engagement, Adoption, Retention, Task success; แต่ละมิติแตกเป็น **Goals → Signals → Metrics (GSM)**: goal = วัตถุประสงค์เชิงคุณภาพ, signal = พฤติกรรมผู้ใช้ที่สะท้อน goal, metric = ตัวเลขที่วัด signal นั้น
  - ไม่ต้องใช้ครบ 5 มิติ เลือกเฉพาะที่ตรงเป้าหมายของ feature/ผลิตภัณฑ์ (NN/g CASTLE; ผู้เขียนระบุว่าปรับใช้ได้)
  - HEART เกิดมาแทนตัวชี้วัดแบบ PULSE (page views, uptime, latency, 7-day actives, earnings) ที่เป็นตัวชี้วัดทางอ้อมและตีความได้หลายทาง (เช่น page views สูงอาจแปลว่าชอบ หรือหลงทาง) (Rodden)
- **แยกประเภท:** attitudinal (SUS, CSAT, NPS = ผู้ใช้รู้สึก) vs behavioral (success, เวลา, funnel, retention = ผู้ใช้ทำ) และ qualitative vs quantitative ตัวเลขที่ดีต้องคู่กับเหตุผล
- **Metric ต้องมีเจ้าของคำถาม:** ก่อนวัดให้เขียนว่า "ถ้าเลขนี้เปลี่ยน เราจะตัดสินใจต่างไปอย่างไร" ถ้าตอบไม่ได้ อย่าวัด (vanity metric)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ตัวชี้วัด | วิธีคิด/ค่า | แหล่ง |
|---|---|---|
| Task success rate | ได้/ไม่ได้ (binary) รายงานเป็น % ของผู้ทดสอบ; "UX bottom line" | NN/g Success Rate |
| Partial success | แบ่งระดับ: สำเร็จสมบูรณ์ / สำเร็จแต่ติดปัญหาเล็ก / ติดปัญหาใหญ่ / ล้มเหลว รายงานแยกแต่ละระดับ **ห้ามให้เลขแล้วเฉลี่ย** (เป็น ordinal scale) | NN/g Success Rate |
| Confidence interval ของ success | รายงาน 95% CI แบบ Adjusted Wald; ตัวอย่าง NN/g: 20 จาก 100 คน → 13%–29% | NN/g Success Rate |
| Adjusted Wald | p' = (x + z²/2) / (n + z²), ช่วง = p' ± z·√(p'(1−p')/(n+z²)), z = 1.96 (ตรวจแล้วให้ 13.3%–28.9% ตรงกับตัวอย่างข้างบน) | NN/g (ชื่อวิธี); สูตรเป็นสถิติมาตรฐาน |
| Time on task | เวลาเป็นข้อมูล **เบ้ขวา** → ตัวอย่าง < 25 คนใช้ **geometric mean**, > 25 คนใช้ **median**; ทำ CI บน log ของเวลา; ไม่ทิ้งเวลาของ task ที่ล้มเหลว (แยกรายงาน: time to complete = เฉพาะสำเร็จ, time on task = ทุกคน) | MeasuringU Task Times |
| เวลา "ดี" | ไม่มีค่ากลางสากล ต้องเทียบรุ่นก่อน/คู่แข่ง/เป้าที่ตั้งเอง | MeasuringU |
| SUS | 10 ข้อ ได้ 0–100 (Brooke); ค่าเฉลี่ยราว **68** (Sauro & Lewis จากหลายร้อยงานศึกษา) ไม่ใช่ % ไม่ใช่เกณฑ์ผ่าน; Bangor เทียบคะแนนกับ adjective (เช่น OK ≈ 50.9, good ≈ 71.4, excellent ≈ 85.5 ตามสรุปแหล่งรอง) | Wikipedia; MeasuringU; `usability-testing.md` |
| A/B: ตัวอย่างคำนวณ | baseline click 3%, minimum detectable effect 20% (สัมพัทธ์), significance 95% → ราว **13,000 users**; ที่ ~1,000 คน/วัน ≈ 14 วัน | NN/g A/B Testing 101 |
| A/B: ระยะเวลา | อย่างน้อย 1–2 สัปดาห์ เพื่อครอบคลุมวัฏจักรพฤติกรรม | NN/g A/B Testing 101 |
| A/B: อัตราชนะ | ราว 1 ใน 7 ของ test เป็น winner (และต่ำกว่านี้ถ้า hypothesis ไม่อิงข้อมูล) | NN/g A/B Testing 101 |
| Funnel | open = ผู้ใช้เข้าที่ขั้นไหนก็ได้; closed = ต้องเริ่มที่ขั้น 1 (ตัวนับต่างกันได้มาก) | Google Analytics Help (GA4 Funnel exploration) |

**แหล่งขัดกัน/ไม่ตรงกัน**
- จำนวนงานศึกษาเบื้องหลัง SUS = 68 รายงานไม่ตรงกัน (~446 ถึง >500 studies; จำนวนผู้ตอบของ Bangor 964 vs ~1,000) → อ้างว่า "ราว 68 จากหลายร้อยงานศึกษา" ไม่ระบุตัวเลขเป๊ะ
- ตัวเลข 13,000 users ของ NN/g เป็น**ตัวอย่างเฉพาะ**ที่ baseline และ MDE ที่กำหนด ไม่ใช่ขั้นต่ำสากล
- หน้า MeasuringU (SUS, task times) เปิดตรงไม่ได้ในรอบนี้ (403) ข้อมูลส่วนนั้นมาจากสรุปผลค้นหา ควรตรวจกับต้นฉบับเมื่อจะอ้างตัวเลขจริง

## วิธีนำไปใช้ใน UI
**1) เลือกตัวชี้วัดด้วย GSM (ตัวอย่างหน้าสมัครสมาชิก)**
| มิติ | Goal | Signal | Metric |
|---|---|---|---|
| Task success | สมัครเสร็จโดยไม่ติด | ส่งฟอร์มได้ ไม่เจอ error ซ้ำ | % สมัครสำเร็จ, error rate ต่อฟิลด์, เวลา |
| Adoption | คนใหม่ใช้ฟีเจอร์หลัก | ทำ action แรกภายในครั้งแรก | % ผู้ใช้ใหม่ที่ทำ action แรก |
| Retention | กลับมาใช้ | เปิดซ้ำภายใน 7 วัน | % กลับมาใน 7 วัน (กำหนดช่วงเอง) |
| Happiness | พอใจ | ตอบแบบสอบถามหลังใช้ | SUS/CSAT (survey ส่งหลังเสร็จงาน) |

**2) Funnel (web/mobile ใช้หลักเดียวกัน)**
- นิยามขั้นด้วย event ที่ตรวจได้ (เช่น view_cart → begin_checkout → purchase) ตรวจว่า event ยิงถูกก่อนเชื่อเลข เพราะ funnel แม่นเท่ากับ event ข้างใต้
- ดู conversion ระหว่าง**ขั้นติดกัน** หาขั้นที่ drop มากสุด แล้วไปหาเหตุผลด้วย session recording/usability test; funnel บอกที่ที่คนออก ไม่ใช่ทำไม
- ตายตัว (checkout/onboarding) ใช้ closed funnel; คนเข้ากลางทางได้ (มาจากโฆษณา) ดู open funnel เปรียบเทียบ

**3) A/B test เบื้องต้น (NN/g)**
1. เขียน hypothesis จากงานวิจัย ผูกกับเป้าหมาย
2. เปลี่ยน **องค์ประกอบเดียว**
3. เลือก primary metric + **guardrail metric** (เช่น เพิ่ม conversion แต่ retention/คืนสินค้าแย่ลงหรือไม่ ซึ่งอาจเป็นสัญญาณ deceptive pattern)
4. คำนวณขนาดตัวอย่างก่อน (baseline, MDE, 95%) แล้วรันตามนั้น ไม่เกี่ยว "ดูแล้วชนะ"
5. รัน **A/A test** ครั้งแรกเพื่อตรวจเครื่องมือ (ควรได้ผลไม่ต่าง)
6. ตัดสินด้วย practical significance ด้วย ไม่ใช่แค่ p < 0.05
- Kohavi et al.: ตรวจ **Sample Ratio Mismatch** (สัดส่วนผู้ใช้จริงต่อกลุ่มไม่ตรงที่ออกแบบ เช่น 50/50 แต่ได้ 49.8/50.2 ในจำนวนมาก) ก่อนอ่านผล: ถ้าเกิด SRM ผลไม่น่าเชื่อถือ ให้หาสาเหตุ; peeking ทำให้ false positive สูงขึ้น (multiple testing)

**4) ตอนทดสอบกับคนจริง:** รายงาน success + เวลา + SUS + quote ชุดเดียวกัน ตัวอย่างน้อย (4–5 คน/รอบ) ให้รายงานเป็น "x จาก n คน" ไม่ใช่ % โดดๆ (NN/g: การทดสอบ qualitative ขนาดเล็กไม่ให้ CI แคบ)

## ตัวอย่างโค้ด
Adjusted Wald (JS) สำหรับ CI ของ success rate:
```js
function adjWald(x, n, z = 1.96) {
  const nn = n + z * z, p = (x + z * z / 2) / nn;
  const m = z * Math.sqrt(p * (1 - p) / nn);
  return [Math.max(0, p - m), Math.min(1, p + m)];
}
adjWald(20, 100); // ≈ [0.133, 0.289]
```
Event ที่ funnel ต้องการ (ตัวอย่างรูปแบบ ไม่ผูกกับเครื่องมือ):
```js
track('checkout_step', { step: 2, name: 'shipping', session_id });
```

## ข้อควรระวังและ myth
- **"NPS/SUS สูง = UX ดี"**: SUS เป็นคะแนนรวมความรู้สึก ไม่บอกว่าแก้อะไร; 68 คือค่ากลาง ไม่ใช่ 68%
- **"ผ่าน/ไม่ผ่านด้วยเวลาเดียว"**: ไม่มีเวลามาตรฐาน; think-aloud ยังทำให้เวลาผิดเพี้ยน (NN/g) ถ้าจะวัดเวลาจริงให้ใช้ unmoderated/ไม่ให้พูด
- **เฉลี่ยระดับ partial success เป็นเลข**: ผิดชนิดข้อมูล
- **Engagement สูง ≠ ดี**: เวลาในหน้านานอาจแปลว่าหลง (ปัญหาแบบ PULSE); ต้องมี goal ว่า "ดี" คืออะไร
- **Retention ใช้ไม่ได้ทุกที่**: เครื่องมือที่ผู้ใช้ต้องใช้เพราะงาน (enterprise) ไม่มีทางเลือกจะไม่กลับ → retention ไม่สะท้อน UX (NN/g CASTLE)
- **Peeking/หยุดเร็ว**, **ไม่มี hypothesis**, **metric เดียว**, **ตาม significant โดยไม่ดู effect size** (NN/g) และ traffic น้อย (หลักพัน/สัปดาห์) ทำ A/B ไม่ได้: ใช้ usability test แทน
- Metric ที่ optimize ตรงๆ จะถูกบิดเบือน (Goodhart's law, หลักทั่วไป ไม่ใช่ผลงานวิจัย UX) → ใช้ guardrail
- ข้อมูลพฤติกรรมผู้ใช้เป็นข้อมูลส่วนบุคคล: เก็บเท่าที่จำเป็น แจ้งและขอความยินยอมตาม PDPA (ดู `dark-patterns-ethics.md`; ตรวจตัวบทจริงก่อนอ้าง)

## เกี่ยวข้องกับ
`usability-testing`, `user-research-methods`, `dark-patterns-ethics`, `cognitive-biases-ux`, `onboarding-empty-first-run`, `goal-gradient-zeigarnik`, `charts-data-viz-ux`, `data-tables-dashboards`

## แหล่งอ้างอิง (เข้าถึง 2026-12-14)
1. Rodden, K., Hutchinson, H., Fu, X. (2010). Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications. CHI 2010, Google Research. https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/ (ปฐมภูมิ; หน้า abstract ไม่ได้ลงรายละเอียด 5 มิติ ส่วนนั้นยืนยันจากแหล่ง 2)
2. Rodden, K. The HEART framework for UX metrics (ผู้เขียนต้นฉบับ). https://kerryrodden.com/heart/ (ยืนยันผ่านผลค้นหา)
3. Nielsen Norman Group. Success Rate: The Simplest Usability Metric. https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/
4. Nielsen Norman Group. A/B Testing 101. https://www.nngroup.com/articles/ab-testing/
5. Nielsen Norman Group. CASTLE Framework for Workplace Applications UX. https://www.nngroup.com/articles/castle-framework/ (ผ่านผลค้นหา)
6. MeasuringU (Sauro). 10 Things To Know About Task Times. https://measuringu.com/task-times/ และ 5 Ways to Interpret a SUS Score https://measuringu.com/interpret-sus-score/ (เปิดตรงไม่ได้ ใช้สรุปผลค้นหา)
7. Google. [GA4] Funnel exploration, Analytics Help. https://support.google.com/analytics/answer/9327974
8. Kohavi, R., Tang, D., Xu, Y. (2020). Trustworthy Online Controlled Experiments, Cambridge University Press (บท SRM: https://www.cambridge.org/core/books/abs/trustworthy-online-controlled-experiments/sample-ratio-mismatch-and-other-trustrelated-guardrail-metrics/8DBB0F59AC7729D7BC6B94690DB9CCD5) (อ้างผ่านสรุป ไม่ได้อ่านเนื้อหาเต็ม)
9. Wikipedia. System usability scale (Brooke 1996; Bangor; Sauro & Lewis). https://en.wikipedia.org/wiki/System_usability_scale
10. Designil. UX KPIs ปูพื้นฐานการวัดผลด้าน UX (แหล่งไทย; เนื้อหาสั้น ใช้ยืนยันนิยาม HEART/Retention เท่านั้น). https://www.designil.com/ux-kpis/
