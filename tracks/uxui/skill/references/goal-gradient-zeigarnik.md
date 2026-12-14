# Goal-Gradient และ Zeigarnik Effect
> คนเร่งความพยายามเมื่อรู้สึกว่าใกล้เส้นชัย (Goal-Gradient, หลักฐานดี) และอยากกลับไปทำงานที่ค้างให้จบ (Ovsiankina, หลักฐานดี) แต่ "จำงานค้างได้ดีกว่า" (Zeigarnik ตามนิยามเดิม) หลักฐานรวมไม่รองรับ จึงออกแบบ progress ให้ **ตรงความจริง** และห้ามใช้เป็นเครื่องกดดัน

## หลักการ
- **Goal-Gradient:** แรงจูงใจและความเร็วเพิ่มขึ้นเมื่อระยะถึงเป้าลดลง ต้นทางคือ Hull (1930s) กับหนูในทางวิ่งตรง ที่วิ่งเร็วขึ้นเมื่อใกล้กล่องอาหาร (Chicago Booth Review ไม่ระบุปี; Hull 1932 มาจากความรู้ทั่วไป ไม่ได้ตรวจรอบนี้) มนุษย์ที่พิสูจน์ในสนามจริงคือ Kivetz, Urminsky & Zheng (2006)
- **Endowed Progress:** ให้ความคืบหน้า "เริ่มต้น" ที่มีเหตุผลรองรับ ทำให้คนพยายามต่อมากขึ้น ต่างจาก goal-gradient ตรงที่ระยะที่ต้องทำจริงเท่าเดิม (Nunes & Drèze 2006)
- **Zeigarnik (นิยามเดิม):** จำงานที่ถูกขัดจังหวะได้ดีกว่างานที่เสร็จ (Bluma Zeigarnik, ทศวรรษ 1920)
- **Ovsiankina:** แนวโน้มกลับไปทำงานที่ถูกขัดจังหวะต่อให้จบ นี่คือกลไกที่รองรับ "ปุ่ม Resume" และ draft ที่บันทึกไว้
- **Goal Visualization:** ยิ่งเห็นเป้าและความคืบหน้าง่าย ยิ่งทำต่อ (Cheema & Bagchi 2011: แถบที่เติมขึ้น vs นาฬิกาจับเวลา, ผลชะลอตัวน้อยกว่าเมื่อภาพเห็นง่าย) อ่านจาก press release ของ Virginia Tech ไม่ใช่ตัวบทความ

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | ที่มา / หมายเหตุ |
|---|---|
| ช่วงเวลาระหว่างซื้อกาแฟสั้นลง ~20% จากแสตมป์แรกถึงสุดท้าย (บัตรสะสม 10 ดวง ร้านในมหาวิทยาลัย) | Kivetz et al. 2006 ผ่านสรุปของ Chicago Booth Review และ Columbia Business School (อ่านตัว PDF ไม่ได้ ไม่ได้ตรวจขนาดตัวอย่าง) |
| บัตร 12 ช่อง แถมแสตมป์ 2 ดวง ต้องซื้อ 10 ครั้งเท่ากัน เสร็จเร็วกว่าบัตร 10 ช่อง: เฉลี่ย 12.7 vs 15.6 วัน | Chicago Booth Review (ค่าเฉลี่ย) |
| บัตรโปร่งใสที่นับยอดแต่ไม่มีรางวัล ไม่เกิดการเร่งซื้อ | Chicago Booth Review: ผลต้องมี reward ไม่ใช่แค่ตัวนับ |
| หลังรับรางวัล คนชะลอแล้วเร่งใหม่ในรอบถัดไป | Chicago Booth Review (รวมถึงทดลองให้คะแนนเพลงออนไลน์) |
| Car wash: บัตร 8 ช่อง vs บัตร 10 ช่องที่แถม 2 ดวง (ต้องล้าง 8 ครั้งเท่ากัน) กลุ่มแถมกลับมาล้างเสร็จมากกว่า ทดลอง 300 ราย | Nunes & Drèze 2006, JCR 32(4) 504-512 อ่านจากแหล่งรอง; ตัวเลข "82%" ที่เห็นในบล็อกตรวจไม่ได้ ห้ามอ้าง |
| progress indicator เมื่อรอ > ~1 วินาที; looped animation ราว 2-10 วินาที; percent-done เมื่อ ≥ 10 วินาที | NN/g Progress Indicators (ในบทความสรุปว่า 2-9 / ≥10) |
| ผู้ใช้ที่เห็นแถบ looped ยอมรอนานกว่าไม่มีตัวบอก "เฉลี่ย 3 เท่า" | NN/g อ้างงาน University of Nebraska-Lincoln (วัดความยอมรอ ไม่ใช่ความสำเร็จของงาน) |

**แหล่งขัดกัน:** ผลค้นหาแหล่งหนึ่งรายงานเวลาเสร็จของบัตร 10 vs 12 ช่องเป็น median 15 vs 10 วัน ขณะที่ Chicago Booth ให้ค่าเฉลี่ย 15.6 vs 12.7 วัน ทิศทางเหมือนกัน (บัตรที่แถมเสร็จเร็วกว่า) แต่ขนาดต่าง น่าจะเป็นสถิติคนละชนิด ให้อ้างเฉพาะทิศทาง ไม่ท่องตัวเลข

## วิธีนำไปใช้ใน UI
### Progress bar และ step indicator
- บอก "ขั้นที่ x จาก y" เป็นข้อความด้วย ไม่ให้แถบสีอย่างเดียว และให้ y คงที่ ถ้า flow แตกกิ่ง ให้บอกจำนวนจริงของกิ่งนั้น
- แถบต้องสะท้อนงานจริงที่เหลือ ห้ามเติมเร็วแล้วค้าง ห้ามถอยหลัง ห้ามค้างที่ 100% (NN/g เตือนว่าความเร็วเปลี่ยนกลางทางทำให้ผู้ใช้หงุดหงิด และเสียผลดีของการมี progress)
- ถ้าวัดไม่ได้ ใช้ indeterminate (spinner) อย่าแต่งตัวเลขขึ้นมา
- แบ่งงานใหญ่เป็นขั้นย่อย ขั้นแรกให้ง่ายและเสร็จเร็ว ให้เห็นความคืบหน้าทันที
- การคลิกกลับไปแก้ขั้นก่อนหน้าต้องได้โดยไม่เสียข้อมูล

### Checklist onboarding / profile completion
- แสดงรายการ 3-7 ข้อ พร้อมสถานะเสร็จ/ยังไม่เสร็จ (ตัวเลข 3-7 เป็นแนวปฏิบัติ ไม่ใช่ผลวิจัย) แต่ละข้อมีปุ่มพาไปทำเลย
- endowed progress ใช้ได้เมื่อ **เป็นความจริง**: ข้อ "สมัครสำเร็จ" ติ๊กไว้แล้วเพราะเสร็จจริง ไม่ใช่เติมแถบเพื่อหลอก
- ให้ **ข้ามได้ ซ่อนได้ และกลับมาดูได้** ไม่บล็อกการใช้งานหลัก
- ใช้ Ovsiankina อย่างดี: บันทึก draft อัตโนมัติ, ปุ่ม "ทำต่อ" ตรงจุดที่ค้าง, อีเมลเตือนครั้งเดียวที่มีประโยชน์ (ไม่ใช่เตือนถี่)
- จบแล้วให้ยอมรับว่าจบ: ซ่อนแถบเมื่อ 100% อย่าสร้างเป้าใหม่ที่ไม่มีวันครบเพื่อรั้งผู้ใช้

### Web vs mobile
- web: แถบบนหัวฟอร์ม/ในการ์ด onboarding; mobile: แถบหรือ "2/5" ติดบนสุด ไม่กินพื้นที่ปุ่มหลักด้านล่าง
- push notification เตือนงานค้าง: ผู้ใช้ปิดได้ และไม่ส่งซ้ำเมื่อยังไม่ทำ

## ตัวอย่างโค้ด
```html
<div class="steps" role="group" aria-label="ความคืบหน้าการตั้งค่า">
  <p id="lbl">ขั้นที่ 2 จาก 4: ข้อมูลร้าน</p>
  <progress max="4" value="2" aria-labelledby="lbl">2 จาก 4</progress>
</div>
```
```css
progress { width: 100%; height: 8px; accent-color: var(--accent); }
progress:not([value]) { opacity: .6; } /* indeterminate: ไม่มี value = ไม่อวดตัวเลข */
```
ใช้ `<progress>` จริง (determinate เมื่อมี `value`) ให้ screen reader อ่านค่า ดู `screen-readers-aria`

## ข้อควรระวังและ myth
- **myth: "Zeigarnik effect พิสูจน์แล้วว่าคนจำงานค้างได้ดีกว่า"** Ghibellini & Meier (2025, Humanities & Social Sciences Communications, meta-analysis) รายงานว่าไม่พบข้อได้เปรียบด้านความจำของงานที่ยังไม่เสร็จ แต่พบแนวโน้มกลับไปทำต่อ (Ovsiankina) จึงห้ามเขียนในงานว่า "Zeigarnik พิสูจน์ว่า…" ให้อ้างเป็นแนวโน้มการกลับไปทำต่อ ตัวเลข 59 งานวิจัยมาจากบทสรุปรอง ตรวจกับตัวบทก่อนอ้าง (ดึงตัวบทเต็มไม่ได้)
- Laws of UX และ NN/g ยังสอนในรูปเดิม ("unfinished tasks are more memorable") ถือเป็นแนวทางออกแบบ ไม่ใช่หลักฐานล่าสุด และแหล่ง NN/g เป็นวิดีโอสรุปสั้น ไม่มีรายละเอียด
- ผลของ goal-gradient วัดจากบัตรสะสมแต้มที่มีรางวัลจริง ไม่ได้แปลว่าแถบความคืบหน้าทุกแบบเพิ่ม conversion อย่างไรก็ตาม ทดสอบกับ flow ของคุณเอง (A/B หรือ usability test)
- คนไม่ได้เร่งเสมอ: หลังรับรางวัลมักชะลอ และ endowed progress ที่ไม่น่าเชื่อถืออาจเสียความไว้ใจ
- **dark pattern:** progress ปลอม (แถบเริ่มที่ 60% โดยไม่มีเหตุผล, ขยับเร็วแล้วรีเซ็ต, "ข้อมูลโปรไฟล์ 80%" ที่ไม่มีวันถึง 100%), checklist ที่ปิด/ข้ามไม่ได้, การเตือนซ้ำๆ (nagging) ล้วนอยู่ในกลุ่ม deceptive pattern ดู `dark-patterns-ethics` (Mathur et al. 2019; deceptive.design: Nagging, Forced action, Preselection) บทวิจารณ์ LinkedIn ใน uxdesign.cc เป็นความเห็น ไม่ใช่ผลวิจัย (ดึงเต็มไม่ได้) และข้อกล่าวหาเรื่องจุดบนแถบของ LinkedIn มาจากผู้ใช้ในฟอรัม ไม่ยืนยัน
- เกณฑ์ตรวจ 3 ข้อ: (1) ตัวเลขตรงความจริงไหม (2) ผู้ใช้ปิด/ข้าม/ย้อนได้ไหม (3) ถ้าผู้ใช้รู้กลไกนี้แล้วจะยังโอเคไหม ถ้าข้อใดตอบไม่ ให้เลิกใช้
- ไม่พบแหล่งภาษาไทยเรื่องนี้ ผลค้นหาไทยได้แต่บทความอังกฤษ

## เกี่ยวข้องกับ
`onboarding-empty-first-run`, `dark-patterns-ethics`, `doherty-threshold-feedback`, `peak-end-serial-position`, `states-feedback`, `screen-readers-aria`

## แหล่งอ้างอิง
(เข้าถึงเมื่อ 2026-12-14 ผ่านเครื่องมือค้นหา/ดึงหน้า ตัวเลขจากแหล่งที่ระบุว่า "สรุปรอง" ไม่ได้อ่านจากต้นฉบับโดยตรง)
1. Kivetz, R., Urminsky, O., Zheng, Y. (2006). The Goal-Gradient Hypothesis Resurrected. Journal of Marketing Research 43, 39-58. https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf (PDF อ่านไม่ได้; ใช้หน้าสรุป https://business.columbia.edu/faculty/research/goal-gradient-hypothesis-resurrected-purchase-acceleration-illusionary-goal)
2. Chicago Booth Review. Going for the Goal. https://www.chicagobooth.edu/review/going-goal
3. Nunes, J. C., Drèze, X. (2006). The Endowed Progress Effect. Journal of Consumer Research 32(4), 504-512. https://ideas.repec.org/a/oup/jconrs/v32y2006i4p504-512.html (ข้อมูลบรรณานุกรม; รายละเอียดจากแหล่งรอง)
4. Ghibellini, R., Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects. Humanities & Social Sciences Communications. DOI 10.1057/s41599-025-05000-w (อ่านจากบทสรุปในผลค้นหา)
5. Nielsen Norman Group. Progress Indicators Make a Slow System Less Insufferable. https://www.nngroup.com/articles/progress-indicators/
6. Feifei Liu, Nielsen Norman Group (2024-03-27). How to Use the Zeigarnik Effect in UX (วิดีโอ). https://www.nngroup.com/videos/zeigarnik-effect/
7. Laws of UX. Zeigarnik Effect. https://lawsofux.com/zeigarnik-effect/
8. Cheema, A., Bagchi, R. (2011). Goal Visualization and Goal Pursuit. Journal of Marketing 75, 109-123. ผ่าน https://news.vt.edu/content/news_vt_edu/en/articles/2011/08/082311-research-goalvisualization.html
