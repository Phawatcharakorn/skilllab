# States: loading, empty, error, success
> ทุก component และทุกหน้าต้องออกแบบครบทั้ง state ของการโต้ตอบ (default/hover/focus-visible/active/disabled) และ state ของข้อมูล (loading/empty/error/success) โดยแต่ละ state ต้องบอกว่าระบบอยู่ตรงไหน และผู้ใช้ทำอะไรต่อได้

## หลักการ
- **สองชุด state ที่ต้องแยกกัน:** (1) *interaction states* ของ component เดียว: default, hover, focus-visible, active/pressed, disabled (2) *data states* ของหน้า/ส่วนข้อมูล: loading, empty, error, success (บางทีมเพิ่ม partial/stale)
- **Empty ไม่เท่ากับ loading ไม่เท่ากับ error:** NN/g (Kaplan 2021) ชี้ว่า container ว่างทำให้ผู้ใช้ไม่รู้ว่าระบบยังโหลดอยู่ พัง หรือไม่มีข้อมูล ตัวอย่างที่แย่คือขึ้น "No records" หลายวินาทีแล้วค่อยมีรายการมาแทน ซึ่งทำลายความเชื่อมั่น ดังนั้นห้ามแสดง empty ก่อนรู้ว่าโหลดเสร็จ
- **Empty state มี 3 หน้าที่ (NN/g):** (1) บอกสถานะระบบ (2) ให้ learning cue ตอนที่ผู้ใช้มาถึงจุดนั้น (เช่น "กดดาวที่รายการโปรดเพื่อให้มาอยู่ตรงนี้") (3) ให้ทางลัดทำงานหลักต่อ (ปุ่ม "สร้าง", ลิงก์ "เรียนรู้เพิ่ม", หรือโหลดข้อมูลตัวอย่าง) NN/g ระบุว่าข้อความที่บอกว่า "ต้องทำอะไร" แต่ไม่บอก "ทำอย่างไร" ยังไม่พอ
- **Error = ตรวจพบ + บอกว่าอะไร + บอกวิธีแก้:** WCAG 3.3.1 (Level A) ต้องระบุ item ที่ผิดและอธิบายเป็นข้อความ 3.3.3 (AA) ถ้าระบบรู้วิธีแก้ ต้องบอก (ยกเว้นกระทบความปลอดภัยหรือเจตนาของเนื้อหา เช่น ไม่บอกว่ารหัสผ่านผิดตรงไหน)
- **Success ไม่ควรขัดจังหวะ:** NN/g (Flaherty 2024) แยก *indicator* (passive), *validation* (ผูกกับ input ผู้ใช้ต้องแก้), *notification* (เหตุการณ์ของระบบ) ยืนยันที่ทำเป็นประจำควรเป็นแบบ passive ที่ไม่ต้องกดปิด

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | เกณฑ์ | แหล่ง |
|---|---|---|
| Focus ต้องมองเห็น | ทุก UI ที่ใช้คีย์บอร์ดได้ต้องมี focus indicator ที่มองเห็น (AA); ห้ามลบด้วย script/`outline:none` โดยไม่ทดแทน | WCAG 2.4.7 |
| Contrast ของ focus และ state | สิ่งที่ระบุ component/state (เช่น focus ring, selected) ≥ **3:1** กับสีข้างเคียง ไม่ปัดเศษ (2.999 ตก) | WCAG 1.4.11 |
| Disabled | ได้รับยกเว้นจาก 1.4.11 (inactive component) แต่ใช้ได้เฉพาะตัวที่ไม่ทำงานจริง | WCAG 1.4.11 |
| Hover | เป็นส่วนเสริม ไม่ต้องผ่าน 3:1 แต่ห้ามเป็นสัญญาณเดียวที่บอกว่ากดได้ (ไม่มี hover บนมือถือ) | WCAG 1.4.11 (hover supplemental) |
| `:focus-visible` | Baseline widely available ตั้งแต่ March 2022; แสดงเมื่อ UA เห็นว่าต้องบอกตำแหน่ง focus (คีย์บอร์ด, text input) ไม่แสดงตอนคลิกเมาส์บนปุ่ม | MDN |
| รอ < 1 s | ไม่ต้องมี skeleton/spinner | NN/g Skeleton 2023 |
| รอ < 10 s | skeleton (ทั้งหน้า) หรือ spinner (module เดียว เช่น card/วิดีโอ) | NN/g Skeleton 2023 |
| รอ > 10 s | progress bar + ประมาณเวลา | NN/g Skeleton 2023 |
| Status message | ต้อง programmatically determinable (`role="status"`, `role="alert"`, `role="log"`) โดยไม่ย้าย focus | WCAG 4.1.3 |
| ผู้มี color-vision deficiency | ~350 ล้านคนทั่วโลก (ตัวเลขที่ NN/g อ้าง) จึงห้ามใช้สีอย่างเดียว | NN/g Error-Message 2023 |

**ค่าที่ยืนยันไม่ครบ:** Material 3 ใช้ state layer (hover ≈ 8%, focus/pressed ≈ 10–12%, disabled ≈ 38% ของ content) ตัวเลขนี้มาจากความรู้เดิม หน้า M3 ที่ fetch ได้ในรอบนี้ไม่มีตัวเลข จึง**ถือเป็นตัวอย่างไม่ใช่มาตรฐาน** ให้ตรวจที่ m3.material.io ก่อนอ้างอิง

**แหล่งขัดหรือเป็นช่องว่าง**
- NN/g Skeleton ให้ "< 10 s ใช้ได้ทั้งสองแบบ" ส่วนโน้ต `doherty-threshold-feedback` สรุปช่วง 2–10 s ที่มาจากบทความ progress indicators ไม่ขัดกัน แต่ขอบล่างต่างกันเล็กน้อย (1 s vs 2 s) ให้ใช้ 1 s เป็นจุดเริ่มพิจารณา
- NN/g Error-Message แนะนำไม่ flag field เร็วเกินไปเมื่อแค่ blur แต่ real-time feedback ใช้ได้กับ input ที่พลาดง่าย เช่น เงื่อนไขรหัสผ่าน
- ระยะเวลาที่ toast ควรค้าง: **ไม่มีแหล่งให้ตัวเลข** NN/g (2024) บอกแค่ว่าผู้ใช้พลาด error ที่หายไปใน 5 วินาที จึงไม่ควรใช้ toast กับ error

## วิธีนำไปใช้ใน UI
**Interaction states ของ component (ทำให้ครบทุกตัวที่กดได้)**
1. **default:** บอก affordance ได้ด้วยตัวเอง ไม่พึ่ง hover
2. **hover:** เปลี่ยนเล็กน้อย (พื้น/ขอบ) เป็นแค่ส่วนเสริม เฉพาะ `@media (hover: hover)`
3. **focus-visible:** ring ชัด contrast ≥ 3:1 กับพื้น มี offset ไม่โดนตัด (`overflow:hidden` ของ parent) ใช้ `:focus-visible` ไม่ใช่ `:focus` ล้วน
4. **active/pressed:** เปลี่ยนทันที (ตอบรับ ≤ 100 ms ดู `doherty-threshold-feedback`) เช่น เข้มขึ้น/ยุบเล็กน้อย
5. **disabled:** ลดความเด่นได้ (ยกเว้น 1.4.11) แต่ควรบอกเหตุผลใกล้ปุ่ม และพิจารณา `aria-disabled` ถ้าต้องให้ focus/อธิบายได้ (ดู `buttons-ctas`)
6. **loading (ของปุ่ม):** ล็อกการกดซ้ำ ใส่ label เช่น "กำลังบันทึก" ขนาดปุ่มคงเดิมไม่ให้ layout กระโดด

**Data states ของหน้า/ส่วนข้อมูล**
- **Loading:** เลือกตามเวลารอ (ตารางข้างบน) skeleton ต้องตรงโครงจริง ไม่ใช่แค่ header/footer; ประกาศผ่าน `aria-busy` หรือ `role="status"`
- **Empty:** แยก 3 กรณีให้ข้อความต่างกัน
  - *ยังไม่เคยมีข้อมูล* (first-use): บอกว่าที่นี่จะมีอะไร + ปุ่มสร้างอันแรก
  - *ค้นหา/กรองแล้วไม่พบ:* บอกเงื่อนไขที่ใช้ + ปุ่ม "ล้างตัวกรอง"
  - *ล้างครบแล้ว* (inbox zero): ยืนยันความสำเร็จสั้นๆ ไม่ต้องมีปุ่มบังคับ
- **Error:** ระบุตำแหน่ง (inline ใกล้ field, banner สำหรับทั้งหน้า, modal เฉพาะรุนแรง) ใช้ข้อความ + icon + สี ไม่ใช้สีอย่างเดียว ถ้าเป็น network/server error ให้มีปุ่ม "ลองใหม่" และเก็บ input เดิมไว้ ไม่ให้พิมพ์ใหม่ทั้งหมด
- **Success:** ใกล้จุดที่กด, passive, ไม่ต้องกดปิด สำหรับ action ที่ย้อนได้ให้มี "เลิกทำ" ประกาศด้วย `role="status"`
- **Partial/stale** (ถ้ามี): แสดงข้อมูลเก่า + ป้ายเวลา ดีกว่าเคลียร์เป็น error ทั้งหน้า

## ตัวอย่างโค้ด
```css
/* focus ที่เห็นชัดและไม่ขึ้นตอนคลิกเมาส์ */
.btn { outline: none; }                       /* ลบได้ก็ต่อเมื่อมี :focus-visible ทดแทน */
.btn:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
@media (hover: hover) { .btn:hover { background: var(--hover); } }
.btn:active { transform: translateY(1px); }
.btn[aria-disabled="true"] { opacity: .6; cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { .btn { transition: none; } }
```
```html
<!-- status โดยไม่ย้าย focus -->
<div role="status" aria-live="polite">บันทึกแล้ว <button>เลิกทำ</button></div>
<p role="alert">ชำระเงินไม่สำเร็จ บัตรหมดอายุ ลองใช้บัตรใบอื่น</p>

<section aria-busy="true"><!-- skeleton --></section>

<div class="empty">
  <h2>ยังไม่มีโปรเจกต์</h2>
  <p>โปรเจกต์ที่คุณสร้างจะแสดงที่นี่ เริ่มจากอันแรกได้เลย</p>
  <button>สร้างโปรเจกต์</button> <a href="#">ดูตัวอย่าง</a>
</div>
```
หมายเหตุ: WCAG 4.1.3 ระบุว่า `role="alert"` ใช้เมื่อไม่มีการเปลี่ยน context และ failure คือใช้ alert/assertive กับเนื้อหาที่ไม่สำคัญหรือไม่เร่งด่วน ใช้ `role="status"` เป็นค่าเริ่มต้น

## ข้อควรระวังและ myth
- **"ลบ outline ได้เพราะไม่สวย"** ผิด: เป็นความล้มเหลวของ 2.4.7 ถ้าไม่มีตัวทดแทน
- **"Empty state คือภาพประกอบน่ารัก"** NN/g ไม่ได้พูดถึงภาพ งานของมันคือสถานะ + learning cue + ทางไปต่อ ภาพเป็นเรื่องรอง
- **"Disabled ไม่ต้องสนใจ contrast"** ยกเว้นได้ แต่ถ้าผู้ใช้ต้องอ่านเหตุผลหรือป้าย ข้อความนั้นยังต้องอ่านออก และปุ่มที่ disabled โดยไม่บอกเหตุผลสร้างทางตัน
- **Toast สำหรับ error** ไม่เหมาะ (หายเร็ว, ผู้ใช้พลาดได้) NN/g 2024 ชี้ว่าเหมาะกับ passive feedback
- **ห้ามมุกใน error** โดยเฉพาะเรื่องเงิน/ข้อมูลหาย NN/g ระบุว่ามุกเก่าเร็วเมื่อเจอซ้ำ (ยกเว้นกรณีระบบล่มทั้งระบบที่หายาก)
- **ไม่พบแหล่งไทยทางการ** เรื่อง state/empty/error ข้อความไทยให้ใช้หลัก `ux-writing` และ `thai-typography`
- Success state ที่เป็น "หน้าขอบคุณเต็มจอ" ไม่จำเป็นเสมอไป ถ้าผู้ใช้ทำงานต่อเนื่องให้ใช้ inline

## เกี่ยวข้องกับ
`doherty-threshold-feedback`, `buttons-ctas`, `ux-writing`, `nielsen-10-heuristics` (ข้อ 1 status, ข้อ 9 error), `contrast-wcag`, `data-tables-dashboards`, `dark-mode` (focus ring ต้องผ่าน 3:1 ทั้งสองโหมด)

## แหล่งอ้างอิง
เข้าถึงทั้งหมดเมื่อ 2026-12-13
1. Kate Kaplan, "Designing Empty States in Complex Applications: 3 Guidelines", NN/g, 2021-09-19 — https://www.nngroup.com/articles/empty-state-interface-design/
2. Tim Neusesser, Evan Sunwall, "Error-Message Guidelines", NN/g, 2023-05-14 — https://www.nngroup.com/articles/error-message-guidelines/
3. Samhita Tankala, "Skeleton Screens 101", NN/g, 2023-06-04 — https://www.nngroup.com/articles/skeleton-screens/
4. Kim Flaherty, "Indicators, Validations, and Notifications", NN/g, 2024-01-17 — https://www.nngroup.com/articles/indicators-validations-notifications/
5. W3C, WCAG 2.2 Understanding SC 3.3.1 Error Identification — https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
6. W3C, WCAG 2.2 Understanding SC 3.3.3 Error Suggestion — https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
7. W3C, WCAG 2.2 Understanding SC 2.4.7 Focus Visible — https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
8. W3C, WCAG 2.2 Understanding SC 1.4.11 Non-text Contrast — https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
9. W3C, WCAG 2.2 Understanding SC 4.1.3 Status Messages — https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
10. MDN, ":focus-visible" — https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
- ไม่ผ่านการยืนยัน: Material 3 States (m3.material.io/foundations/interaction/states) และ Apple HIG Loading — fetch ได้แต่ไม่มีเนื้อหา จึงไม่ได้ใช้เป็นแหล่งอ้างอิง
