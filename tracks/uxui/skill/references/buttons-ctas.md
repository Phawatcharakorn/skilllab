# ปุ่มและ Call to Action
> ปุ่มต้องบอกลำดับความสำคัญด้วย "สไตล์" (ไม่ใช่ขนาด) มี primary เด่นหน้าละ 1 ตัว ป้ายเป็นกริยาที่บอกผลลัพธ์ ปุ่มยืนยัน/ยกเลิกวางตามแพลตฟอร์มแล้วคงที่ทั้งระบบ และปุ่มอันตรายต้องไม่เป็น primary และไม่ถูกกดพลาดง่าย

## หลักการ
- **ปุ่ม = action ทันที** (Apple HIG: "A button initiates an instantaneous action") ส่วนการไปหน้าอื่นคือลิงก์ ใช้ `<button>` กับ action และ `<a>` กับการไปที่อื่น (GOV.UK ให้ start button เป็นลิงก์เพราะไม่ได้ submit ข้อมูล)
- **ลำดับชั้น 3 ระดับ:** primary (เติมสี) = action ที่น่าจะเลือกที่สุด, secondary (outline/tonal) = ทางเลือกอื่น เช่น "ย้อนกลับ", tertiary (text/ghost) = ความสำคัญต่ำสุด ระดับเรียกชื่อต่างกันตามระบบ (Material: filled/tonal/outlined/text) แต่แนวคิดเดียวกัน
- **ใช้สไตล์ ไม่ใช่ขนาด แยกตัวเลือกหลัก:** HIG บอกว่าปุ่มขนาดเท่ากันสื่อว่าเป็นชุดตัวเลือกเดียวกัน ปุ่มคนละขนาดวางใกล้กันดูสับสน ให้ใช้ prominent style กับตัวที่เป็นตัวเลือกหลัก
- **primary หน้าละ 1 ตัว:** GOV.UK ("Avoid using multiple default buttons on a single page"), SAP Fiori ("only one primary action per view") ส่วน Apple ผ่อนเป็น "one or two per view" เพราะเขียนให้ view ที่อาจมีสองทางเลือกเท่ากัน ให้ถือ 1 เป็นค่าเริ่มต้น
- **ป้ายปุ่มบอกผลลัพธ์:** NN/g (UI copy) "ขึ้นต้นด้วยกริยา บอกว่าหลังกดจะเกิดอะไร" และให้ป้ายสะท้อนสถานะที่ระบบจะไปต่อ (ไม่ใช่สถานะปัจจุบัน)
- **ปุ่มที่ทำลายข้อมูลต้องไม่เป็น primary** (HIG Buttons: คนมัก "เลือกปุ่ม primary โดยไม่อ่าน") และต้องมีทางหนีที่ปลอดภัยเสมอ (Microsoft: ทุก dialog ต้องมีปุ่มปลอดภัยอย่างน้อย 1 ปุ่ม)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง / ระดับหลักฐาน |
|---|---|---|
| ขนาดเป้ากดขั้นต่ำ (WCAG) | 24×24 CSS px (2.5.8 AA) หรือมีระยะว่างพอ: วงกลม 24 px กลางเป้าไม่ชนเป้าอื่น | W3C Understanding 2.5.8 (spec) |
| ขนาดเป้ากดที่แนะนำ | 44×44 pt (Apple); 48 px + ห่างกัน ~8 px (web.dev) | HIG, web.dev. ตัวเลขสองแหล่งต่างกัน (44 vs 48) ใช้ ≥ 44 เป็นขั้นต่ำ ≥ 48 สำหรับ action หลักบนมือถือ |
| จำนวน primary | 1 ต่อหน้า/view (Apple: 1–2) | GOV.UK, SAP, HIG. เป็นแนวปฏิบัติ ไม่มีงานวิจัยตัวเลข |
| ความยาวป้าย | 2–4 คำ ตัด a/an/the | NN/g UI copy (อังกฤษ); Apple alerts "one- or two-word title" ไทยไม่มีตัวเลขทางการ ใช้เป็นแนวทาง |
| ขนาดตัวอักษรบนปุ่ม | 14–18 px น้ำหนัก ≥ Medium | LogRocket/tutsplus (แหล่งรอง ไม่ใช่ spec) ไทยควรไม่ต่ำกว่า 16 px ตาม typography-basics |
| contrast ข้อความบนปุ่ม | 4.5:1 (ปกติ) / 3:1 (ตัวใหญ่) ขอบปุ่มที่จำเป็นต่อการมองเห็น 3:1 | WCAG 1.4.3 / 1.4.11 |
| ปุ่ม disabled | **ไม่มี** ข้อกำหนด contrast | WCAG 1.4.3: ข้อความที่เป็นส่วนของ inactive component ไม่ต้องผ่าน (ยืนยันจากหน้า Understanding 1.4.3; 1.4.11 ใช้ถ้อยคำทำนองเดียวกัน แต่รอบนี้ไม่ได้เปิดตรวจ) |

ข้อควรจำ: ผลวิจัยที่อ้างกันว่า "ปุ่มสีเขียว/แดง/ส้มได้ conversion สูงกว่า" เป็นผลของ A/B test เฉพาะเว็บ ไม่มีสีวิเศษ สิ่งที่ Baymard ย้ำคือ primary ต้อง**ต่างจากปุ่มอื่น** (สไตล์ ตำแหน่งคงที่ ป้ายบอกชัด) ไม่ใช่สีใดสีหนึ่ง

## วิธีนำไปใช้ใน UI

### 1. ลำดับชั้นปุ่ม
1. ระบุ action หลักของหน้าก่อน แล้วให้ปุ่มนั้นเป็น filled เพียงปุ่มเดียว ที่เหลือ outline หรือ text
2. ปุ่มทุกระดับขนาดและความสูงเท่ากัน ต่างที่สไตล์ (HIG)
3. ไม่ให้ปุ่มรองแย่งความสนใจ: ถ้ามีปุ่มมากเกินไปให้ลดหน้า/แบ่งหน้าก่อนเพิ่มปุ่ม (GOV.UK)
4. ปุ่มที่ต้องแข่งกับ primary ใน checkout (เช่น "ใช้โค้ด") อย่าทำให้ดูเหมือน primary: Baymard พบว่าผู้ใช้มักพลาดหรือเข้าใจผิดว่าเป็นปุ่มหลัก
5. กลุ่มปุ่มวางเป็น group เดียว ระยะห่างคงที่ (ดู spacing-grid) และ primary อยู่ในตำแหน่งเดียวกันทุกหน้า (Baymard: consistent placement)
6. ปุ่มกดแล้วใช้เวลา: เปลี่ยนป้ายเป็น "กำลังบันทึก…" + spinner ในปุ่มเดิม (HIG: "Checkout" -> "Checking out…") และกันกดซ้ำ

### 2. ป้ายปุ่ม (label)
1. **กริยา + (ถ้าจำเป็น) นาม:** "บันทึกโปรเจกต์", "ส่งรหัสยืนยัน", "ลบโปรเจกต์" ไม่ใช่ "ตกลง", "OK", "Submit", "Yes/No" (HIG alerts, NN/g, Microsoft)
2. กริยาเฉพาะดีกว่ากริยากลาง: "ไปหน้าชำระเงิน" ดีกว่า "ถัดไป" (NN/g: Continue to Billing ดีกว่า Next)
3. ป้ายต้องตรงกับสิ่งที่เกิดจริง (ดู ux-writing) และเป็นคำเดียวกันกับที่ใช้ในเมนู/หัวข้อ dialog: ใช้ "ลบ" ทั้งระบบ ไม่สลับ "นำออก"
4. ปุ่มที่เปิดหน้าต่าง/ขั้นตอนที่ต้องกรอกเพิ่ม ใช้ "…" ต่อท้ายได้ (HIG macOS, NN/g) เช่น "แชร์…" ใน desktop; บนเว็บมือถือใช้น้อย
5. ปุ่ม icon อย่างเดียว: `aria-label` + tooltip ที่บอกผลลัพธ์ (NN/g) และเป้า ≥ 44 px
6. ไทย: ไม่มีตัวพิมพ์เล็ก/ใหญ่ ไม่ใช้ title-case (กฎของ Apple เป็นของอังกฤษ) ไม่ปรับ letter-spacing ป้ายยาวกว่าอังกฤษมักตัดบรรทัดไม่ได้ ให้ออกแบบให้ปุ่มขยายตามข้อความ (`min-width` + padding ไม่ใช่ `width` ตายตัว) และอย่าให้ข้อความสองบรรทัดชนวรรณยุกต์ (ดู thai-typography)
7. **ไม่พบแนวทางปุ่มภาษาไทยทางการ** ที่เป็นแหล่งปฐมภูมิ (ตรวจแล้ว 3 ชุดคำค้น ได้แต่ภาษาอังกฤษ) ให้ถือเป็นหลักสากลที่ปรับใช้ และเลือกคำไทยชุดเดียวทั้งระบบ เช่น "ยืนยัน/ยกเลิก/บันทึก/ลบ"

### 3. ตำแหน่งปุ่มยืนยัน / ยกเลิก
**แหล่งขัดกันโดยตรง ไม่มีคำตอบเดียว:**

| ระบบ | ปุ่มยืนยัน (do it) | ปุ่มยกเลิก |
|---|---|---|
| Apple HIG (alerts) | **ขวา** (trailing) หรือบนสุดเมื่อเรียงแนวตั้ง | ซ้าย (leading) หรือล่างสุดเมื่อเรียงแนวตั้ง |
| Microsoft (WinUI ContentDialog) | **ซ้าย** | ขวา |
| NN/g | "ไม่ค่อยสำคัญ" ให้ตามแพลตฟอร์มของผู้ใช้หมู่มาก ถ้าไม่ทราบให้ OK ก่อน Cancel (ซ้ายไปขวา) | ตามกัน |

- NN/g ไม่มีข้อมูลทดลองรองรับ (เป็นการให้เหตุผล) ใจความคือ **ความสม่ำเสมอ** สำคัญกว่าลำดับใดลำดับหนึ่ง
- เว็บ: ผู้ใช้ไทยส่วนมากใช้ทั้ง Windows และมือถือ ไม่มีค่าทางการ ให้เลือกแบบเดียวทั้งผลิตภัณฑ์ และอ้างอิงแพลตฟอร์มที่ผู้ใช้หลักใช้ (ตรวจ log) เช่น เว็บที่ผู้ใช้ส่วนมากอยู่บน iOS/Android ใช้แบบ Apple/Material (ยืนยันขวา)
- **มือถือ:** เรียงแนวตั้ง primary บน ยกเลิกล่าง (HIG) หรือปุ่มเต็มความกว้าง primary อยู่ใกล้นิ้วโป้ง (ดู fitts-law)
- ลำดับ tab ต้องตรงกับลำดับที่เห็น (WCAG 2.4.3) ถ้าใช้ CSS `order`/`flex-direction: row-reverse` ต้องตรวจ DOM order
- ทุก dialog: `Esc` = ยกเลิก (ปลอดภัย) ไม่ใช่ confirm; การปิด dialog ต้องไม่ทำ destructive
- Enter กดปุ่ม default: Apple แนะนำให้ default เป็นปุ่ม primary ที่ไม่ destructive; ถ้าเตือนเพราะอันตราย ไม่ตั้ง default ใดเลยก็ได้ (HIG alerts) NN/g (confirmation dialog) ก็แนะนำไม่ pre-select

### 4. disabled vs ไม่แสดง vs ปล่อยให้กดได้
คำถามตัดสินใจ (Smashing, อ้าง Sam Solomon): **"ผู้ใช้คนนี้จะมีโอกาสใช้ element นี้ไหม?"**
- **ไม่ ตลอดไป** (สิทธิ์ admin, ฟีเจอร์ที่ไม่มีให้บัญชีนี้) -> **ไม่แสดง**
- **ใช่ แต่ยังไม่พร้อมชั่วคราว** (ฟอร์มยังไม่ครบ, กำลังโหลด) -> เลือก:
  1. **ปล่อยให้กดได้ แล้ว validate ตอน submit และบอกว่าขาดอะไร** (ทางเลือกที่ NN/g และ GOV.UK แนะนำ "avoid disabled buttons") ใช้เป็นค่าเริ่มต้น
  2. ถ้าต้อง disable: **บอกเหตุผลเป็นข้อความข้างปุ่ม** (ไม่ซ่อนใน tooltip ซึ่งมือถือไม่มี hover) และบอกวิธีปลดล็อก (NN/g: "explain why")
- **กำลังทำงาน (loading/processing)** เป็นกรณีที่ disable สมเหตุสมผล เพราะเหตุผลชัดเจนอยู่แล้ว (Smashing, Vonage)
- **การเข้าถึง:** HTML `disabled` เอาปุ่มออกจากลำดับ Tab; `aria-disabled="true"` ยังโฟกัสได้ APG: ใช้ `disabled` เมื่อผู้ใช้เดาได้ว่ามีปุ่มจากองค์ประกอบข้างเคียง ใช้ `aria-disabled` เมื่อปุ่มต้องค้นพบได้ (ผู้ใช้ screen reader ค้นหาด้วยการโฟกัส) แต่ต้องกัน click เองใน JS และไม่ปล่อยให้ submit
- WCAG ไม่บังคับ contrast ของ inactive component แต่ปุ่ม disabled ที่จางมากทำให้ผู้ใช้อ่านเหตุผลไม่ออก ให้ข้อความอธิบายอยู่นอกปุ่มและผ่าน 4.5:1
- Jakob Nielsen (UX Tigers) รายงานผลทดสอบทีมเดียวว่า muted primary color ดีกว่าเทาแบน เป็นหลักฐานอ่อน ไม่ควรอ้างเป็นกฎ

### 5. ปุ่มอันตราย (destructive)
1. **ถามก่อนว่าต้องมี confirm ไหม:** NN/g: อย่าใช้ confirmation กับ action ประจำ ("if you warn people too much, they stop paying attention") Apple: ไม่ต้อง alert กับ action ทำลายที่ทำบ่อยและ undo ได้ (เช่นลบอีเมล) -> ใช้ **undo (toast ~ หลายวินาที)** แทน; ใช้ dialog เฉพาะ action หายาก/ย้อนไม่ได้/เสียเงินมาก (ตัวเลข "กี่วินาที" ไม่มีใน spec ให้ ≥ 5–10 วินาที เป็น heuristic)
2. ใน dialog: หัวข้อบอกสิ่งที่จะถูกกระทำและผลที่ตามมา ("ลบโปรเจกต์ 'ร้านกาแฟ' ถาวร?") ปุ่มสรุปผลแต่ละทาง ("ลบโปรเจกต์" / "เก็บไว้") ไม่ใช้ ใช่/ไม่ใช่ (NN/g, HIG)
3. **สไตล์:** destructive มักเป็นสีแดง (HIG: system red) แต่ GOV.UK เตือน**อย่าพึ่งสีแดงอย่างเดียว** ป้ายและบริบทต้องบอกชัด; ไม่ใช้สีแดงกับ CTA ปกติ
4. **อย่าให้ destructive เป็น primary/default** (HIG Buttons) และไม่ให้ Cancel เป็น default ถ้าต้องการให้คนอ่านก่อนกด (HIG alerts). ข้อยกเว้นของ Apple: ถ้าผู้ใช้เลือก action นั้นเองโดยตั้งใจ (เช่น Empty Trash) ปุ่มยืนยันไม่ต้องใส่ destructive style เพราะ Return สะดวกกว่า -> ขัดกับข้อ 3 ในบางกรณี ให้ตัดสินจากว่า dialog นั้น "เตือน" หรือ "ยืนยันเจตนา"
5. แยกปุ่มอันตรายจากปุ่มที่กดบ่อย (ระยะ ≥ 8 px และจัดกลุ่มต่างหาก ดู fitts-law) อย่าวางติดปุ่ม "บันทึก"
6. ลำดับสองชั้นสำหรับของอันตรายมาก (GOV.UK): ปุ่มแรกเป็นปุ่มปกติเปิดหน้ายืนยัน แล้วปุ่มสุดท้ายเป็น warning button; หรือให้พิมพ์ชื่อเพื่อยืนยัน (NN/g: เก็บไว้ใช้กับของอันตรายและหายากที่สุด)
7. ปุ่มปลอดภัย (ยกเลิก/เก็บไว้) ต้องมีเสมอ และ `Esc`/คลิกนอก dialog ไม่ทำ destructive

## ตัวอย่างโค้ด
```html
<div class="actions">
  <button type="submit" class="btn btn-primary">บันทึกการเปลี่ยนแปลง</button>
  <button type="button" class="btn btn-secondary">ยกเลิก</button>
</div>
```
```css
.btn { min-height: 44px; padding: 0 var(--s5); font-weight: 600;
       border-radius: 6px; border: 1px solid transparent; }
.btn-primary   { background: var(--accent); color: #fff; }           /* ตรวจ ≥ 4.5:1 */
.btn-secondary { background: transparent; color: var(--ink);
                 border-color: var(--line-strong); }                  /* ขอบ ≥ 3:1 */
.btn-danger    { background: var(--bad); color: #fff; }
.btn:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.actions { display: flex; gap: var(--s3); flex-wrap: wrap; }
@media (max-width: 480px) { .actions { flex-direction: column-reverse; }
  .btn { width: 100%; } }   /* primary ไว้บนสุดต้องแก้ DOM order ไม่ใช่ column-reverse ถ้า DOM ผิดลำดับ tab */
```
```html
<!-- ปุ่มที่ยังโฟกัสได้ แต่กดไม่ทำงาน พร้อมเหตุผล -->
<button type="submit" aria-disabled="true" aria-describedby="why">ส่งคำขอ</button>
<p id="why">กรอกอีเมลก่อนจึงจะส่งได้</p>
<script>
form.addEventListener('submit', e => {
  if (btn.getAttribute('aria-disabled') === 'true') e.preventDefault();
});
</script>
```
หมายเหตุโค้ดมือถือ: ถ้าต้องการ primary อยู่บนในมือถือโดยที่ DOM เรียง "ยกเลิก, ยืนยัน" ต้องระวัง `column-reverse` เพราะ tab order ตาม DOM ไม่ตามที่เห็น

## ข้อควรระวังและ myth
- **myth: "ปุ่มสี X ได้ conversion สูงสุด"** ผลเป็นของ A/B test เฉพาะบริบท สิ่งที่ยืนยันได้คือ contrast กับพื้นรอบข้าง และความแตกต่างจากปุ่มอื่น
- **myth: "ปุ่มต้องมีสไตล์ 3 ระดับเสมอ"** หน้าง่ายๆ มี primary + text link ก็พอ
- **myth: "disabled ปุ่มช่วยกัน error"** ผู้ใช้ไม่รู้ว่าขาดอะไร (NN/g, GOV.UK) validate + บอกจุดที่ขาดมักดีกว่า ไม่ใช่ว่าห้ามใช้เลย
- **myth: "ปุ่ม OK ขวาเสมอ"** ไม่ใช่ Windows กับ Apple ต่างกัน (ตารางข้างบน)
- "primary ใหญ่กว่า" ไม่จำเป็นและ HIG ไม่แนะนำให้ใช้ขนาดแยก; เว้นแต่ปุ่มเต็มความกว้างบนมือถือที่เป็นรูปแบบปกติ
- CTA การตลาด (landing page) ยอมให้ป้ายสร้างสรรค์กว่าได้ แต่ปุ่มใน product UI ให้ clarity ก่อน (ไม่ใช้ "Get started" ลอยๆ ถ้าไม่บอกว่าเริ่มอะไร)
- Baymard: ตัวเลข "เกือบครึ่งของเว็บอีคอมเมิร์ซแยก primary ไม่ชัด" พบเฉพาะบทความรอง ยืนยันกับหน้าต้นฉบับไม่ได้ อย่าอ้าง; ตัวเลข "62% ซ่อน guest checkout" เป็นของ Baymard จริงแต่เกี่ยวกับตัวเลือก guest ไม่ใช่ปุ่มทั่วไป
- ยืนยันแล้วไม่ได้: ตัวเลขวินาทีของ undo toast, ค่า contrast ของปุ่ม disabled ที่ "ควร" มี, แนวทางภาษาไทยทางการ

## เกี่ยวข้องกับ
`fitts-law` (ขนาดเป้า ระยะปุ่มอันตราย), `ux-writing` (ป้ายปุ่ม error), `visual-hierarchy` (primary เด่น), `hicks-law` (1 primary), `doherty-threshold-feedback` (ปุ่มระหว่างรอ), `contrast-wcag` (ปุ่มและขอบ), `nielsen-10-heuristics` (undo, ป้องกัน error), `spacing-grid` (ระยะกลุ่มปุ่ม)

## แหล่งอ้างอิง
เข้าถึงทุกแหล่งเมื่อ 2026-12-13
1. Apple, "Buttons", Human Interface Guidelines, 2025 (แก้ล่าสุด 16 ธ.ค. 2025): https://developer.apple.com/design/human-interface-guidelines/buttons
2. Apple, "Alerts", Human Interface Guidelines, 2024: https://developer.apple.com/design/human-interface-guidelines/alerts
3. Nielsen Norman Group, "Understanding UI Copy" (UI copy / button labels): https://www.nngroup.com/articles/ui-copy/
4. Nielsen Norman Group, "OK-Cancel or Cancel-OK?", Jakob Nielsen: https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/
5. Nielsen Norman Group, "Confirmation Dialogs Can Prevent User Errors (If Not Overused)": https://www.nngroup.com/articles/confirmation-dialog/
6. Nielsen Norman Group, "Why Disabled Buttons Hurt UX (and How to Fix Them)" (วิดีโอ, Huei-Hsin Wang): https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/ (หน้าให้แค่สรุป 3 ข้อ)
7. GOV.UK Design System, "Button": https://design-system.service.gov.uk/components/button/
8. W3C, "Understanding SC 2.5.8: Target Size (Minimum)", WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
9. W3C, "Understanding SC 1.4.3: Contrast (Minimum)", WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
10. W3C WAI, "Developing a Keyboard Interface" (ARIA Authoring Practices Guide), disabled vs aria-disabled: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
11. Smashing Magazine, "Hidden vs. Disabled In UX", 2024: https://smashingmagazine.com/2024/05/hidden-vs-disabled-ux/
12. web.dev (Google), "Accessible tap targets": https://web.dev/articles/accessible-tap-targets
13. Microsoft Learn, "Dialog controls - Windows apps": https://learn.microsoft.com/en-us/windows/apps/design/controls/dialogs-and-flyouts/dialogs
14. Baymard Institute, "Button Design: Best Practices": https://baymard.com/blog/button-design (อ่านเฉพาะ excerpt จากผลค้นหา ไม่ได้เปิดทั้งหน้า)
ไม่ได้นับ: Material Design 3 buttons/dialogs (เปิดหน้าไม่ได้ ได้แต่ชื่อหน้า) และแหล่งรองที่ใช้อ้างเสริม (UX Tigers, SAP Fiori, UX Movement, GNOME HIG) ผ่านสรุปผลค้นหาเท่านั้น
