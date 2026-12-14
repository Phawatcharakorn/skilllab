# Notification, toast และ banner
> เลือกรูปแบบแจ้งเตือนตามความเร่งด่วนและว่าผู้ใช้ต้องทำอะไรต่อ: toast ใช้แจ้งผลที่ไม่สำคัญและมีทางรู้ข้อมูลเดียวกันที่อื่น, error/ข้อมูลสำคัญต้องคงอยู่ใกล้จุดเกิดเหตุ, ประกาศผ่าน `role="status"` โดยไม่ย้าย focus, และ push ต้องขอสิทธิ์เมื่อพร้อม ส่งน้อย เกี่ยวข้อง และปิดได้ในแอป

## หลักการ
- **จับคู่ความรบกวนกับความเร่งด่วน** (NN/g): แจ้งเตือนแบบ passive (ไม่ต้องทำอะไร) ใช้ badge/popover เล็ก/toast ได้ ส่วนแบบ action-required ต้องคงอยู่จนจัดการ และเรื่องด่วนมากจึงค่อยใช้ modal (ดู `modals-dialogs-sheets.md`)
- **แยกจาก validation:** ข้อผิดพลาดของ input อยู่ข้างช่องและคงอยู่จนแก้ (ดู `validation-errors.md`) ไม่ใช่ toast
- **toast/passive ถูกพลาดได้เสมอ:** NN/g เตือนว่าผู้ใช้อาจไม่เห็น ถ้าเป็น error ที่หายไปเอง ผู้ใช้อาจติดค้าง; Roselli: "ยอมรับว่า toast จะถูกพลาดโดยผู้ใช้บางคน" จึงห้ามเป็นช่องทางเดียวของข้อมูลสำคัญ
- **เกี่ยวกับเป้าหมายปัจจุบัน** (NN/g): แจ้งเตือนที่ไม่เกี่ยวกับสิ่งที่กำลังทำถูกเมินหรือกวนใจ ข้อมูลในบริบทใช้ indicator แทน
- **Task-generated vs system-generated** (Carbon): ผลของ action ที่ผู้ใช้เพิ่งทำ แสดงในพื้นที่ที่กำลังทำงาน; เหตุการณ์เบื้องหลังต้องมีบริบทพอให้เข้าใจเอง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| WCAG 2.2.1 Timing Adjustable (A) | time limit ต้องมีอย่างใดอย่างหนึ่ง: ปิดได้, ปรับได้ (≥ 10 เท่าของค่าเริ่มต้น), หรือเตือนก่อนหมดและให้ขยายได้ ≥ 20 วินาที ขยายซ้ำได้ ≥ 10 ครั้ง | W3C Understanding 2.2.1 |
| ข้อยกเว้นของ toast | ถ้าผู้ใช้ได้ข้อมูลเดียวกันทางอื่น (เช่น อีเมลใหม่ขึ้นใน Inbox) การหายของ toast ไม่นับเป็น time limit ของข้อมูล ถ้าไม่มีทางอื่น toast นั้นต้องผ่าน 2.2.1 | W3C Understanding 2.2.1 |
| WCAG 2.2.2 Pause, Stop, Hide (A) | เนื้อหาที่เริ่มเอง เคลื่อนไหว > 5 วินาที และอยู่คู่เนื้อหาอื่น ต้องหยุด/ซ่อนได้ (เกณฑ์ 5 วิ ไม่ใช้กับ auto-updating) | W3C Understanding 2.2.2 |
| WCAG 4.1.3 Status Messages (AA) | ข้อความสถานะ (ผลสำเร็จ, สถานะรอ, ความคืบหน้า, error) ต้องประกาศผ่าน AT ได้โดยไม่ย้าย focus | W3C Understanding 4.1.3 |
| role ที่ใช้ | success/ผลลัพธ์ → `role="status"`; error/คำเตือนด่วน → `role="alert"`; ใช้ `alert`/`aria-live="assertive"` กับเรื่องไม่สำคัญ = failure | W3C 4.1.3 |
| `role="status"` | implicit `aria-live="polite"` + `aria-atomic="true"` ไม่ต้องใส่ซ้ำ; ห้ามย้าย focus ไปที่มัน | MDN |
| ระยะเวลา snackbar (Material) | หายเองหลังขั้นต่ำ 4 ถึงสูงสุด 10 วินาที, มี Undo ได้, แสดงทีละอัน | Material 3 (ผ่านผลค้นหา/ฉบับย่อ) |
| ค่าเริ่มต้นใน design system | ไม่มี action 5 วิ / มี action 10 วิ (Customer.io); 6 วิ / 10 วิ (WordPress); default 5 วิ และไม่ต่ำกว่า 2 วิ (ServiceTitan) | ผลค้นหา ไม่ได้เปิดต้นฉบับทุกเจ้า |
| ขนาดข้อความ (Carbon) | inline < 2 บรรทัด, toast ≤ 3 บรรทัด, actionable มี 1 action ป้าย ≤ 2 คำ, banner และ modal แสดงทีละอัน | Carbon |
| Push: รวมข้อความ | มี > 5 รายการพร้อมกันให้รวมเป็นอันเดียว | NN/g push |
| Apple interruption level | `passive` (เงียบ ไม่ปลุกจอ), `active` (ปกติ), `timeSensitive` (ทะลุ Focus ใช้น้อย), `critical` (ต้องมี entitlement) | Apple UserNotifications (ดูหมายเหตุขัดแย้ง) |

**ตัวเลขที่ขัดกัน:** ไม่มี spec ใดกำหนดวินาทีของ toast; ค่า 4–10 / 5 / 6 / 10 วิ เป็นค่าตามแต่ละ design system และ W3C ไม่ได้ระบุเลขนี้ Roselli ก็ไม่ให้ช่วง 4–10 วิ แต่ชี้ว่า toast ที่หายเองอาจผิด 2.2.1 ต้องให้ผู้ใช้ปรับ/ขยายหรือมีข้อมูลที่อื่น ดังนั้นอย่าอ้างว่า "4–10 วิผ่าน WCAG"
**หมายเหตุแหล่ง:** หน้า Apple HIG ดึงได้เฉพาะชื่อ ข้อมูล interruption level มาจากความรู้ของ UserNotifications API ที่ผู้ช่วยสรุปให้ ยังไม่ยืนยันกับหน้า HIG; WCAG 2.2.4 Interruptions (AAA) เปิดหน้า Understanding ไม่ได้ (404) อ้างผ่าน Carbon เท่านั้น

## วิธีนำไปใช้ใน UI
**เลือกรูปแบบ**
| สถานการณ์ | ใช้ | คงอยู่ไหม |
|---|---|---|
| ยืนยันผล action เบาๆ ("บันทึกแล้ว") | `role="status"` ใกล้จุดที่กด หรือ toast | หายเองได้ ถ้าข้อมูลอยู่ที่อื่นด้วย |
| ลบ/ย้าย ที่ย้อนได้ | toast/snackbar + ปุ่ม Undo | นานพอกดทัน และมีทางอื่นกู้ได้ |
| Error ของฟอร์ม/ช่อง | inline ข้างช่อง | จนแก้ |
| Error ระดับระบบ/ล้มเหลวที่ต้องแก้ | inline หรือ banner + ปุ่มลองใหม่ | จนปิดหรือแก้ |
| ประกาศทั้งหน้า/ทั้งระบบ (ปิดปรับปรุง, ครบกำหนด) | banner ใต้ header ทีละอัน ไม่ sticky | จนผู้ใช้ปิด |
| ต้องตัดสินใจก่อนไปต่อ | modal/alertdialog | จนตอบ |
| เหตุการณ์ตอนไม่ได้เปิดแอป | push | ผู้ใช้จัดการได้ |

**Toast**
1. ห้ามใช้เป็นที่เดียวของ error หรือข้อมูลที่ต้องใช้ต่อ (NN/g, Carbon, Roselli)
2. ถ้าหายเอง ต้องมีทางรู้ผลเดียวกันที่อื่น (รายการอัปเดต, สถานะในหน้า) เพื่อพ้น 2.2.1; ถ้าไม่มี → ให้ปิดเอง/ผู้ใช้ตั้งเวลา/มีปุ่มขยาย
3. มี action (Undo) → ให้เวลานานขึ้นกว่าแบบไม่มี (ตัวอย่าง 10 วิ) และ pause เมื่อ hover/focus อยู่ (heuristic ของเรา ไม่ใช่ spec) ปุ่มต้องใช้คีย์บอร์ดถึงได้ ถ้า toast หายเร็วคีย์บอร์ดจะเข้าไม่ทัน (Roselli) จึงต้องมีทางทำซ้ำ เช่น เมนูย้อนกลับ
4. แสดงทีละอัน ข้อความ ≤ 3 บรรทัด ไม่ซ้อนทับของที่โฟกัสอยู่ (WCAG 2.4.11)
5. ชนิดสถานะแยกด้วยไอคอน+ข้อความ ไม่ใช่สีอย่างเดียว (ดู `color-blindness.md`)
6. toast ที่มี action ใน Carbon "อยู่จนปิด" ไม่หายเอง ซึ่งเป็นทางออกที่ปลอดภัยกว่า

**Banner**: ทีละอัน, ปิดได้, ใต้ header, ไม่ sticky บังเนื้อหา; ข้อความบอกสิ่งที่เกิด + สิ่งที่ทำได้ + ปุ่มเดียว

**Push (mobile/web)**
- ให้ผู้ใช้ลองใช้ก่อนแล้วจึงขอสิทธิ์ ขอตามบริบทพร้อมบอกว่าจะได้อะไร (NN/g; ดู `onboarding-empty-first-run.md`)
- ส่งเฉพาะที่เกี่ยวกับผู้ใช้คนนั้น รวมกลุ่มเมื่อมีหลายรายการ ส่งน้อยแต่มีความหมาย
- มีหน้าตั้งค่าในแอป (แยกหมวด/ความถี่) ไม่ส่งไปแก้ที่ settings ของเครื่อง และไม่ซ่อนปุ่มปิด
- ใช้ระดับ passive เป็นค่าตั้งต้นของเรื่องไม่เร่ง; timeSensitive/critical เฉพาะของที่พลาดแล้วเสียหายจริง
- ถ้าผู้ใช้ปฏิเสธ ต้องมีทางสำรองในแอป ห้ามถามซ้ำรัวๆ (dark pattern ดู `dark-patterns-ethics.md`)

**Web ARIA**
- render container `role="status"` ว่างไว้ตั้งแต่โหลดหน้า แล้วค่อยเติมข้อความ (live region ที่สร้างพร้อมข้อความอาจไม่ถูกประกาศ: Roselli, MDN แนะนำ)
- toast ที่ซ้อน link/list จะถูก flatten ใน live region; ถ้าต้องมีของให้โต้ตอบมากกว่า Undo ให้ใช้ dialog/inline แทน
- วางโซน toast ท้าย DOM ทำให้คีย์บอร์ดเข้ายาก ถ้ามี action ให้พิจารณาลำดับ DOM หรือทางลัด

## ตัวอย่างโค้ด
```html
<!-- ใส่ไว้ตั้งแต่โหลดหน้า ว่างๆ -->
<div id="toasts" role="status"></div>
<div id="errs" role="alert"></div> <!-- ใช้เฉพาะ error ที่ต้องรู้ทันที -->

<script>
let timer;
function toast(msg, undo) {
  const box = document.getElementById('toasts');
  clearTimeout(timer);
  box.replaceChildren();
  const p = document.createElement('p'); p.textContent = msg;
  box.append(p);
  if (undo) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'ย้อนกลับ';
    b.onclick = () => { undo(); box.replaceChildren(); };
    box.append(b);
  }
  // มี action นานกว่า; ข้อมูลต้องมีที่อื่นด้วย
  timer = setTimeout(() => box.replaceChildren(), undo ? 10000 : 5000);
}
</script>
```
```css
#toasts:not(:empty){ max-width:28rem; padding:.75rem 1rem; }
@media (prefers-reduced-motion: reduce){ #toasts{ transition:none } }
```

## ข้อควรระวังและ myth
- myth: "toast หายใน 4–10 วิถือว่าผ่าน WCAG" → ไม่จริง ค่านั้นเป็นแนวทาง Material ไม่ใช่ WCAG; ต้องดูว่ามีข้อมูลที่อื่นหรือไม่ (Understanding 2.2.1)
- myth: "ใช้ `role="alert"` เพื่อให้แน่ใจว่าได้ยิน" → ใช้กับเรื่องไม่สำคัญคือ failure และขัดจังหวะ screen reader
- toast ถูกพลาดได้จาก magnifier, สมาธิ, JS ล้มเหลว (Roselli) จึงต้อง "ยอมรับว่าพลาด" และไม่ผูกงานสำคัญไว้
- alert fatigue: แจ้งบ่อยหรือไม่เกี่ยวข้อง ผู้ใช้เลิกสนใจหรือปิดทั้งหมด (Carbon, NN/g push)
- "ผู้ใช้ปิดได้อยู่แล้ว" ไม่ใช่ข้ออ้างให้ส่ง push ไม่เกี่ยวข้อง เพราะส่วนใหญ่ไม่เปลี่ยนค่าเริ่มต้น (NN/g push)
- แหล่งไทยที่พบมีน้อย: Lemon8 ของ creatifyxth เป็นโพสต์แปลอัตโนมัติ น้ำหนักต่ำ ใช้เฉพาะยืนยันว่าแนวทางทั่วไป (ข้อความ error บอกทางแก้, toast แสดงไม่กี่วิน) ตรงกัน
- ยังไม่ได้ทดสอบ screen reader จริงรายตัว (NVDA/VoiceOver) รอบนี้เป็นการอ่าน spec/บทความ

## เกี่ยวข้องกับ
`states-feedback`, `validation-errors`, `modals-dialogs-sheets`, `screen-readers-aria`, `accessibility-foundations`, `ux-writing`, `dark-patterns-ethics`, `onboarding-empty-first-run`, `ui-component-vocabulary`, `microinteractions-motion`

## แหล่งอ้างอิง
1. W3C, Understanding SC 2.2.1 Timing Adjustable, 2023 — https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html (เข้าถึง 2026-12-14)
2. W3C, Understanding SC 2.2.2 Pause, Stop, Hide, 2023 — https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (2026-12-14)
3. W3C, Understanding SC 4.1.3 Status Messages, 2023 — https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (2026-12-14)
4. MDN, ARIA status role — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role (2026-12-14)
5. Adrian Roselli, Defining "toast" messages, 2020 — https://adrianroselli.com/2020/01/defining-toast-messages.html (2026-12-14)
6. Nielsen Norman Group, Indicators, Validations, and Notifications — https://www.nngroup.com/articles/indicators-validations-notifications/ (2026-12-14)
7. IBM Carbon Design System, Notification pattern — https://carbondesignsystem.com/patterns/notification-pattern/ (2026-12-14)
8. Nielsen Norman Group, Push Notification (mobile guidelines) — https://www.nngroup.com/articles/push-notification/ (2026-12-14)
9. Material Design 3, Snackbar guidelines — https://m3.material.io/components/snackbar/guidelines (ได้ฉบับย่อ, 2026-12-14)
10. Customer.io Design System, Snackbar — https://design.customer.io/components/snackbar (ผ่านผลค้นหา, 2026-12-14)
11. WordPress Block Editor Handbook, Snackbar — https://developer.wordpress.org/block-editor/reference-guides/components/snackbar/ (ผ่านผลค้นหา, 2026-12-14)
12. ServiceTitan Anvil, Snackbar — https://anvil.servicetitan.com/components/snackbar (ผ่านผลค้นหา, 2026-12-14)
13. Apple, User Notifications / HIG Notifications — https://developer.apple.com/design/human-interface-guidelines/notifications (ดึงได้เฉพาะชื่อ รายละเอียดยังไม่ยืนยัน, 2026-12-14)
14. creatifyxth (Lemon8), รวม Notification ใน UX/UI (แหล่งไทย แปลอัตโนมัติ) — https://www.lemon8-app.com/@creatifyxth/7664050405004870152 (2026-12-14)
