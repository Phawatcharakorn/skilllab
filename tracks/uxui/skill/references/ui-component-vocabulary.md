# ชื่อ UI component 60 ชิ้น (คำศัพท์ไว้สั่ง AI และเลือกใช้ให้ถูก)
> สั่ง AI ด้วย "ชื่อมาตรฐาน + พฤติกรรม" (เช่น "modal ที่ trap focus ปิดด้วย Esc") แทนการบรรยายรูปร่าง และเลือก component จาก "งานของผู้ใช้" ไม่ใช่จากหน้าตา

ไอเดียรายการ 60 ชิ้นมาจากโพสต์ IG ของ breakfastz.dev ("ชื่อ UI 60 ชิ้นไว้สั่ง AI") เป็นแรงบันดาลใจเท่านั้น เนื้อหา นิยาม และคำเตือนในไฟล์นี้เขียนใหม่จากแหล่งด้านล่าง

## หลักการ
- ชื่อ component ไม่มีมาตรฐานกลางเดียว: component.gallery รวบรวมว่าแต่ละ design system เรียกต่างกัน (เช่น Toast = Snackbar, Modal = Dialog/Popup, Drawer = Tray/Flyout/Sheet) ให้สั่ง AI ด้วยชื่อหลัก แล้วใส่ aka ในวงเล็บถ้าเสี่ยงเข้าใจผิด
- ตัดสินใจจาก 4 คำถาม: (1) ขัดจังหวะงานผู้ใช้ไหม (2) ต้องตอบ/ตัดสินใจไหม (3) ข้อมูลหายเองได้ไหม (4) ผลมีผลทันทีหรือรอ submit
- ต้องระบุพฤติกรรมด้วย เพราะชื่อเดียวกันมีหลายแบบ: modal หรือ non-modal, ปิดเองหรือไม่, ใช้ที่มือถือต่างจาก desktop ไหม

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| รอ < 1 วินาที | ไม่ต้องมี spinner/skeleton | NN/g skeleton, NN/g progress |
| รอ ~2–10 วินาที | spinner หรือ skeleton | NN/g skeleton (2–10), NN/g progress (2–9) |
| รอ > 10 วินาที | progress bar แบบ percent-done + ให้หยุดได้ | NN/g skeleton, NN/g progress |
| carousel | ไม่เกิน 5 frame; auto-forward ควรเลี่ยงบนมือถือ; desktop ประมาณ 3 คำ/วินาที และวนต่อเนื่อง | NN/g carousels |
| animated ad ถูกมอง | 27% ของเวลา (เหตุผลที่ carousel เลื่อนเองถูกมองข้าม) | NN/g carousels (อ้าง eyetracking) |
| date picker ปฏิทิน | เหมาะกับวันที่ใกล้ปัจจุบัน (ภายในราว 1 ปี); วันไกล (วันเกิด) ให้พิมพ์ | NN/g date input |
| ลิสต์วันที่สั้นๆ | ใช้ไม่ดีเมื่อเกินราว 10 ตัวเลือก | NN/g date input |

หมายเหตุ: ตัวเลข 2–10 วินาทีของ NN/g บทความ skeleton กับ progress ให้ขอบบนต่างกันเล็กน้อย (10 vs 9) ถือเป็นแนวทางประมาณ ไม่ใช่ค่าตายตัว

## Glossary 60 ชิ้น (จัดตามหน้า)
รูปแบบ: **ชื่อ** (aka จาก component.gallery) = ความหมายไทย | ใช้เมื่อ / ไม่ควรใช้ | ARIA/APG
aka ที่ไม่มีหมายเหตุมาจาก component.gallery; ข้อที่เป็นความรู้ทั่วไปและไม่ได้ยืนยันจากแหล่งตรง ใส่ [ทั่วไป]

### Overlay
1. **Tooltip** (Toggletip) = ข้อความสั้นลอยเมื่อ hover/focus | ใช้อธิบาย icon ที่ไม่มี label หรือเหตุผลของ field แปลกๆ; ไม่ใช้กับข้อมูลที่ต้องรู้เพื่อทำงานให้เสร็จ, ข้อความยาว, ใส่ปุ่ม/ลิงก์ข้างใน, หรือ hover อย่างเดียว (ต้องขึ้นตอน keyboard focus ด้วย) | `role="tooltip"` + `aria-describedby` ที่ trigger, focus ไม่ย้ายเข้า tooltip, Esc ปิด (APG ยังเป็น work in progress)
2. **Popover** = กล่องลอยที่คลิกเปิด มีเนื้อหา/ปุ่มข้างในได้ | ใช้เมื่อต้องการรายละเอียดหรือ action เล็กๆ ที่ผูกกับ element; ไม่ใช้แทน modal เมื่อต้องบังคับตัดสินใจ | ถ้ามีของที่ focus ได้ APG แนะนำ non-modal dialog แทน tooltip; trigger ใช้ `aria-expanded`/`aria-controls` [ทั่วไป]
3. **Modal** (Dialog, Popup, Modal window) = หน้าต่างที่บล็อกหน้าหลักจนกว่าจะตอบ | ใช้กับคำเตือนก่อนเสียงานที่ย้อนไม่ได้, ขอข้อมูลที่จำเป็นต่อ flow ที่ผู้ใช้เริ่มเอง; ไม่ใช้กับข้อมูลไม่จำเป็น, ระหว่าง checkout, การตัดสินใจซับซ้อนที่ต้องดูข้อมูลหลังกล่อง (NN/g) | `role="dialog"` + `aria-modal="true"` + ชื่อด้วย `aria-labelledby`; focus เข้าใน dialog, Tab วนใน dialog, Esc ปิด, คืน focus ที่ปุ่มเปิด, ต้องมีปุ่มปิดที่เห็น
4. **Toast** (Snackbar) = ข้อความสั้นลอยแล้วหายเอง | ใช้ยืนยันผลที่ไม่ต้องตอบ ("บันทึกแล้ว") อาจมี Undo; ไม่ใช้กับ error ที่ผู้ใช้ต้องแก้, ข้อความสำคัญ (หายก่อนอ่านทัน) | ประกาศด้วย live region `role="status"` [ทั่วไป] APG alert ระบุว่า alert ไม่ควรหายเอง (WCAG 2.2.3) จึงอย่าใช้ toast หายเองกับข้อความสำคัญ

### แถบบน
5. **Navbar** (Navigation, Nav, Menu; Header) = แถบนำทางหลักบนสุด | ใช้กับลิงก์ระดับบนสุดไม่กี่อัน; ไม่ยัดทุกหน้า | `<nav>` landmark + `aria-label`, หน้าปัจจุบัน `aria-current="page"`
6. **Icon button** = ปุ่มที่มีแต่ icon | ใช้เมื่อ icon เป็นที่รู้จัก (search, close) และมีพื้นที่น้อย; ไม่ใช้ icon กำกวมโดยไม่มี label/tooltip | ต้องมี accessible name (`aria-label`), เป้ากด ≥ 44px (ดู buttons-ctas, iconography)
7. **Mega menu** = dropdown ใหญ่ที่แสดงหมวดจัดกลุ่มหลายคอลัมน์ | ใช้กับเว็บใหญ่ที่มีหลายระดับ ต้องจัดกลุ่มเป็นหัวข้อ; ไม่ใส่ widget ซับซ้อน (เช่น search) ข้างใน, ระวัง hover ไวเกินแล้วกระพริบ, ปัญหา a11y กับ low vision/ทัช/motor (NN/g) | ปุ่มเปิดเป็น disclosure (`aria-expanded`); อย่าใช้ `role="menu"` กับลิงก์นำทาง [ทั่วไป]

### นำทาง / โปรโมต
8. **Breadcrumbs** (Breadcrumb trail) = เส้นทางลำดับชั้นไปหน้าปัจจุบัน | ใช้กับเว็บลึกหลายระดับ; ไม่ใช้เป็นประวัติการเข้าชม | `<nav aria-label="Breadcrumb">` + ลิสต์, หน้าปัจจุบัน `aria-current="page"` (APG Breadcrumb)
9. **Carousel** (Content slider) = สไลด์หมุนหลายชิ้น | ใช้ได้เมื่อมีหลายข้อความแย่งพื้นที่บนสุดและไม่เกิน 5 frame ปุ่มใหญ่อยู่ในตัว carousel และมีตำแหน่งบอก; ระวัง: ผู้ใช้เลื่อนข้ามภาพใหญ่, บางคนเห็นแค่ frame แรก, auto-forward ถูกมองเหมือนโฆษณา, ข้อมูลสำคัญต้องมีที่อื่นด้วย (NN/g) | APG Carousel: ปุ่ม previous/next/pause, หยุดเมื่อ focus/hover
10. **Tabs** (Tabbed interface) = สลับเนื้อหาในที่เดิม ครั้งละ 1 panel | ใช้กับเนื้อหาพี่น้องที่ดูทีละอัน; ไม่ใช้เป็นขั้นตอนตามลำดับ (ใช้ stepper), ไม่ใช้กับ action | `tablist`/`tab`/`tabpanel`, `aria-selected`, ลูกศรซ้ายขวาสลับ, Home/End; ถ้าโหลด panel ช้าให้ใช้ manual activation (APG)
11. **Slider** (Range input) = เลือกค่าในช่วงด้วยการลาก | ใช้เมื่อค่าประมาณก็พอ (ช่วงราคา, ความดัง); ไม่ใช้เมื่อต้องค่าเป๊ะ (ให้ number input คู่กัน) | `role="slider"` + `aria-valuemin/max/now`, ลูกศรปรับ, Home/End; มี multi-thumb แยก pattern (APG)

### การ์ด
12. **Card** (Tile) = กล่องรวมข้อมูลของ 1 รายการ | ใช้กับรายการที่เป็นหน่วยอิสระ (สินค้า, บทความ); ไม่ซ้อน card ใน card, ไม่ใช้กรอบกับทุกอย่าง | ถ้ากดได้ทั้งใบ ให้ลิงก์หลักเป็นตัวเดียว (ดู fitts-law)
13. **Badge** (Tag, Label, Chip) = ป้ายเล็กบอกสถานะ/จำนวน | ใช้บอกสถานะอ่านอย่างเดียว ("ใหม่", "3"); ไม่ใช้เป็นปุ่ม | ต้องไม่พึ่งสีอย่างเดียว; จำนวนต้องอ่านออกเสียงได้ (ซ่อนตัวเลขลอยด้วย text จริง) [ทั่วไป]
14. **Button** = สั่งให้เกิด action | ใช้กับ action (ส่งฟอร์ม, เปิด dialog); ไม่ใช้ไปหน้าอื่น (ใช้ link) | `<button>`; APG Button

### ท้ายหน้า
15. **Accordion** (Collapse, Disclosure, Expander, Details) = หัวข้อพับ/ขยายได้ | ใช้กับ FAQ หรือเนื้อหายาวที่ผู้ใช้อ่านเลือกบางส่วน; ไม่ซ่อนข้อมูลที่ทุกคนต้องอ่าน | ปุ่มหัวข้อมี `aria-expanded` + `aria-controls`, หรือ `<details>` (APG Accordion/Disclosure)
16. **Footer** = ส่วนท้ายหน้า | ใช้วางลิงก์รอง/กฎหมาย/ติดต่อ; ไม่ซ่อน action หลักไว้ | `<footer>` = landmark contentinfo

### หน้าแรก
17. **Hero** (Jumbotron, Banner) = พื้นที่เด่นสุดบนหน้าแรก | ใช้บอกคุณค่าหลัก + CTA เดียว; ไม่ใช้ carousel ที่ซ่อนข้อความสำคัญ | `<h1>` อยู่ใน hero ได้; ภาพพื้นหลังที่ใส่ข้อความต้องผ่าน contrast
18. **Lightbox** = ดูภาพ/วิดีโอขยายทับหน้า | ใช้ดูภาพสินค้าใหญ่/แกลเลอรี; ไม่ใช้กับข้อความหรือฟอร์ม | ทำตาม modal dialog (focus trap, Esc, คืน focus) [ทั่วไป]

### หน้าสินค้า
19. **Rating** = ให้/แสดงคะแนน (ดาว) | ใช้แสดงค่าเฉลี่ย+จำนวนรีวิว หรือรับคะแนน; ไม่ใช้ดาวอย่างเดียวโดยไม่มีตัวเลข | อินพุตเป็น radio group; แสดงผลเป็นข้อความ "4.5 จาก 5" [ทั่วไป]
20. **Segmented control** (Toggle button group) = กลุ่มปุ่มติดกันเลือก 1 ใน 2–5 ที่มีผลทันที | ใช้สลับมุมมอง/โหมด (รายการ/กริด, รายเดือน/รายปี); ไม่ใช้นำทางหลายหน้า | ใช้ radio group หรือ toggle button group + `aria-pressed` [ทั่วไป]
21. **Radio button** (Radio group) = เลือกได้ 1 จากตัวเลือกที่เห็นพร้อมกัน | ใช้เมื่อเลือก 1 เท่านั้น มี default; ไม่ใช้เลือกหลายอัน, NN/g แนะนำ radio มากกว่า dropdown เมื่อตัวเลือกน้อยเพราะเห็นครบ | `role="radiogroup"` + label กลุ่ม, ลูกศรเลื่อน, Tab เข้าตัวที่เลือก
22. **Checkbox** = เปิด/ปิดอิสระ เลือกได้หลายอัน | ใช้เลือกหลายรายการหรือ opt-in เดี่ยว (ไม่ติ๊กไว้ก่อน), label เชิงบวก; ไม่ใช้เมื่อมีผลทันทีแบบ setting (ใช้ switch) | `<input type=checkbox>`, mixed state สำหรับเลือกบางส่วน
23. **Textarea** (Textbox) = ช่องพิมพ์หลายบรรทัด | ใช้กับข้อความยาว (ความเห็น); ไม่ใช้กับค่าสั้นบรรทัดเดียว | label จริง, ไม่ใช้ placeholder แทน label (ดู form-design)
24. **Quantity stepper** (Stepper, Nudger, Counter) = ปุ่ม − และ + ปรับจำนวน | ใช้กับจำนวนเต็มช่วงเล็ก; ไม่ใช้ค่าช่วงกว้าง (ให้พิมพ์ได้) อย่าสับสนกับ progress stepper | `role="spinbutton"` (APG Spinbutton) หรือ input number + ปุ่มที่มี label
25. **Video** (Video player) = ตัวเล่นวิดีโอ | ใช้เมื่อวิดีโอสื่อได้ดีกว่าข้อความ; ไม่เล่นเองพร้อมเสียง | ต้องมี controls ใช้คีย์บอร์ดได้ + คำบรรยาย [ทั่วไป]
26. **Chip** = ก้อนเล็กที่โต้ตอบได้: filter, input, suggestion | ใช้แสดง filter ที่เลือกอยู่/ค่าที่ป้อนแล้ว ลบได้; ไม่ใช้เป็นป้ายอ่านอย่างเดียว (นั่นคือ badge/tag) | ปุ่มลบมี label; ชื่อ chip/badge/tag ปนกันในแต่ละระบบ ดูตารางคู่สับสน
27. **List** = รายการแนวตั้งของ item แบบเดียวกัน | ใช้กับรายการสั้น สแกนง่าย; ถ้ามีหลายคอลัมน์ให้ใช้ table | `<ul>/<ol>`; list ที่เลือกได้ = listbox (APG Listbox)
28. **Separator** (Divider, Horizontal rule) = เส้นแบ่งเนื้อหา | ใช้แบ่งกลุ่มคนละเรื่อง; ไม่ใช้เส้นแทน spacing ทุกที่ (ดู gestalt-principles) | `<hr>`/`role="separator"`; ตกแต่งล้วนซ่อนจาก AT
29. **Link** (Anchor, Hyperlink) = พาไปหน้า/ตำแหน่งอื่น | ใช้นำทาง; ไม่ใช้สั่ง action (ใช้ button) | `<a href>`; ต้องไม่ใช่ `<div onclick>`
30. **Back to top** = ปุ่มกลับบนสุดของหน้ายาว | ใช้กับหน้ายาว/infinite scroll; ไม่ใช้กับหน้าสั้น | เป็น link ไป `#top` ที่มี label

### จ่ายเงิน
31. **Progress indicator / Stepper** (Progress tracker, Steps, Timeline, Meter) = แสดงขั้นที่อยู่ใน flow หลายขั้น | ใช้กับ checkout/wizard บอกขั้นปัจจุบัน/ทั้งหมด; ไม่ใช้บอกความคืบหน้าการโหลด | `aria-current="step"` บนขั้นปัจจุบัน, ลิสต์ลำดับ `<ol>` [ทั่วไป]
32. **Alert** (Notification, Banner, Callout, Message) = ข้อความสำคัญที่แทรกในหน้า ไม่บล็อก | ใช้บอกสถานะ/คำเตือนที่ผู้ใช้ต้องเห็น คงอยู่จนปิด/แก้; ไม่ใช้ขัดจังหวะต้องตอบ (นั่นคือ alert dialog/modal) | `role="alert"` ประกาศอัตโนมัติ, ห้ามย้าย focus, ไม่ควรหายเอง (APG Alert)
33. **Text input** = ช่องพิมพ์บรรทัดเดียว | ใช้กับค่าสั้น; ใช้ type ที่ตรง (email, tel) | label จริง + `autocomplete` (ดู form-design)
34. **Error message** = ข้อความบอกว่าผิดอะไรและแก้อย่างไร | ใช้ติดกับ field พร้อมวิธีแก้, ไม่พึ่งสีอย่างเดียว; ไม่ใช้ toast แทน | `aria-describedby` ชี้ error, `aria-invalid="true"` (ดู validation-errors)
35. **Time picker** = เลือกเวลา | ใช้เมื่อเลือกจากช่วงจำกัด (เช่น slot นัดหมาย); ถ้าพิมพ์ได้เร็วกว่าให้ input | ควรพิมพ์ได้ [ทั่วไป]
36. **Spinner** (Loader, Loading) = วงหมุนบอกกำลังโหลด | ใช้กับการรอประมาณ 2–10 วินาที ส่วนเดียว (โมดูล, ปุ่ม) + ข้อความ; ไม่ใช้เมื่อ < 1 วินาที หรือ > 10 วินาที (ต้อง progress bar) | `role="status"`/`aria-busy` [ทั่วไป]

### ค้นหา / โหลด
37. **Combobox** (Autocomplete, Autosuggest) = ช่องพิมพ์ + รายการแนะนำ | ใช้เมื่อตัวเลือกเยอะต้องพิมพ์กรอง; ไม่ใช้เมื่อมีตัวเลือกน้อย | `role="combobox"` + `aria-expanded`/`aria-controls`/`aria-activedescendant`, popup เป็น listbox, Esc ปิดโดยไม่เปลี่ยนค่า, focus อยู่ที่ input (APG)
38. **Empty state** = หน้าจอตอนไม่มีข้อมูล | ใช้บอกสถานะ + ทางไปต่อ; ไม่โชว์ระหว่างโหลด (ดู onboarding-empty-first-run)
39. **Skeleton** (Skeleton loader) = โครงสีเทาแทนเนื้อหาที่กำลังโหลด | ใช้กับโหลดทั้งหน้า (ลด cognitive load); ไม่ใช้กับงานที่เป็นกระบวนการ (อัปโหลด/แปลงไฟล์) และไม่ใช้เมื่อ < 1 วินาที (NN/g) | ซ่อนจาก AT + ประกาศสถานะโหลดแยก [ทั่วไป]

### หลังร้าน (admin/dashboard)
40. **Sidebar** = เมนูนำทางแนวตั้งถาวรข้างจอ | ใช้กับแอปที่มีหมวดเยอะ; ไม่ใช้บนมือถือแคบ (เปลี่ยนเป็น drawer) | `<nav>` + `aria-current`
41. **Avatar** = รูป/อักษรย่อแทนผู้ใช้ | ใช้ระบุตัวตน; ถ้ากดได้ต้องมี label | `alt` ชื่อ หรือซ่อนถ้าซ้ำกับชื่อข้างๆ
42. **Stat card** (KPI card) = การ์ดตัวเลขเด่น + ป้ายเทียบ | ใช้สรุปตัวเลขสำคัญ 1 ตัว/การ์ด; ไม่ยัดหลายสิบใบ (ดู data-tables-dashboards) | ทำเป็นข้อความจริง ไม่ใช่รูป
43. **Switch** (Toggle, Toggle button, Lightswitch) = เปิด/ปิดทันที | ใช้ setting ที่มีผลทันที ไม่ต้องกดบันทึก (Apple HIG toggle: ผลทันที [ทั่วไป ดึงหน้าตรงไม่ได้]); ไม่ใช้ในฟอร์มที่ submit ทีหลัง (ใช้ checkbox) | `role="switch"` + `aria-checked`, Space สลับ, label ไม่เปลี่ยนตามสถานะ (APG)
44. **Progress bar** (Progress) = แถบความคืบหน้าแบบ % | ใช้กับงานนาน ≥ 10 วินาที/อัปโหลด/ดาวน์โหลด มีตัวนับและปุ่มหยุด (NN/g); ไม่ใช้แสดงขั้นของ flow | `role="progressbar"` + `aria-valuenow`
45. **Search input** (Search) = ช่องค้นหา | วางบนสุด มี label และ `role="search"` (ดู search-filter)
46. **Data table** (Table) = ตารางข้อมูลเรียง/กรองได้ | ใช้เปรียบเทียบหลายแอตทริบิวต์; ไม่ใช้จัด layout | `<table>` + `<th scope>`; ตารางโต้ตอบหนักใช้ Grid (APG Table/Grid)
47. **Dropdown menu** (Menu button, Select menu) = ปุ่มเปิดรายการ action | ใช้กับชุด action ("แก้ไข, ลบ, ทำซ้ำ"); ไม่ใช้เก็บค่าของฟอร์ม (นั่นคือ select) | APG Menu Button: `aria-haspopup="menu"`, `role="menu"`/`menuitem`, ลูกศร, Esc
48. **Pagination** = แบ่งหน้าผลลัพธ์ | ใช้กับรายการที่ต้องเปรียบเทียบ/กลับมาหาตำแหน่งเดิม; ไม่เหมาะกับ feed ที่เลื่อนไปเรื่อยๆ | `<nav aria-label>` + `aria-current="page"`
49. **Command palette** = กล่องค้นหาคำสั่งเรียกด้วยคีย์ลัด (Ctrl/Cmd+K) | ใช้กับ power user ที่มี action เยอะ; ไม่ใช้เป็นทางเดียว (ต้องมีเมนูปกติด้วย) | มักเป็น modal + combobox/listbox [ทั่วไป]
50. **Select** (Dropdown, Select input) = เลือก 1 จากรายการที่พับอยู่ | ใช้เมื่อตัวเลือกมากแต่ไม่ต้องพิมพ์ หรือพื้นที่จำกัด; NN/g: ถ้าทำได้ให้ใช้ radio เพราะเห็นตัวเลือกครบ | `<select>` native ก่อน; custom ใช้ select-only combobox
51. **Date picker** (Calendar, Datetime picker) = เลือกวันจากปฏิทิน | ใช้กับวันใกล้ปัจจุบัน/ช่วงวัน (จองโรงแรม); ไม่ใช้กับวันเกิด/วันไกล (NN/g: พิมพ์เร็วกว่า) | combobox/dialog + grid (APG Date Picker Dialog [ทั่วไป])
52. **Tree view** = รายการลำดับชั้นพับ/ขยายได้ | ใช้กับโฟลเดอร์/หมวดลึก; ไม่ใช้กับข้อมูลแบน | `role="tree"`/`treeitem`, ลูกศรเปิด/ปิด (APG Tree View)
53. **Date input** = ช่องพิมพ์วันที่แยก วัน/เดือน/ปี | ใช้กับวันที่รู้อยู่แล้ว (วันเกิด) พิมพ์เร็ว; NN/g ให้พิมพ์ได้เสมอแม้มีตัวเลือกอื่น, รับ separator หลายแบบ, ไม่ใช้ dropdown แยกวัน-เดือน-ปี, ระวัง ค.ศ./พ.ศ. [ทั่วไป]
54. **Rich text editor** (RTE, WYSIWYG) = ตัวแก้ข้อความมีรูปแบบ | ใช้เมื่อผู้ใช้ต้องจัดรูปแบบจริง; ไม่ใช้ถ้า textarea พอ | toolbar `role="toolbar"` (APG Toolbar), ควรมีคีย์ลัด
55. **File upload** (File input, Dropzone) = อัปโหลดไฟล์ | ใช้ปุ่มเลือกไฟล์ + dropzone เป็นทางเสริม; ไม่ให้ drag-drop เป็นทางเดียว | `<input type=file>` + progress bar และ error ต่อไฟล์
56. **Kanban board** = คอลัมน์สถานะที่ลากการ์ดย้ายได้ | ใช้ติดตามงานตามสถานะ; ไม่ใช้กับข้อมูลที่ต้องเรียง/กรองละเอียด (ใช้ table) | ต้องมีทางย้ายด้วยคีย์บอร์ดนอกจากลาก (WCAG 2.5.7 [ทั่วไป])
57. **Chart** = กราฟแสดงข้อมูล | ใช้ดูแนวโน้ม/เปรียบเทียบ; ไม่ใช้เมื่อตัวเลขเดียวพอ (stat card) | มี text alternative/ตารางข้อมูล, ไม่พึ่งสีอย่างเดียว
58. **Timeline** (ใน component.gallery อยู่ใต้ Progress indicator) = ลำดับเหตุการณ์ตามเวลา | ใช้แสดงประวัติ (สถานะพัสดุ, activity log); ไม่ใช้เป็น stepper ของ flow | `<ol>` พร้อมเวลาแบบ `<time>`

### มือถือ
59. **Hamburger menu** = ปุ่ม ☰ เปิดเมนูที่ซ่อนไว้ | ใช้เมื่อจอแคบจริง; บน desktop ที่ที่พอ ให้โชว์เมนูตรงๆ [ทั่วไป; NN/g มีบทความ hamburger ที่ไม่ได้ดึงมา] | ปุ่มมี `aria-label` + `aria-expanded`
60. **Drawer** (Tray, Flyout, Sheet) = แผงที่เลื่อนออกจากขอบจอ | ใช้เป็นเมนู/ตัวกรองบนมือถือ; เมื่อบังหน้าหลักทำตามกฎ modal (focus trap, Esc) | ถ้า modal ใช้ `role="dialog"` + `aria-modal`

## วิธีนำไปใช้ใน UI: เลือกคู่ที่สับสน
| คู่ | เลือกอย่างไร |
|---|---|
| tooltip / popover / toast / alert / modal | ข้อมูลช่วยสั้นๆ ผูก element = tooltip (hover+focus, ไม่มีปุ่มข้างใน) · รายละเอียด/action เล็กๆ คลิกเปิด = popover · ยืนยันผลแล้วหายเอง = toast · ข้อความสำคัญคงอยู่ไม่ขัดงาน = alert (ไม่ย้าย focus) · ต้องตัดสินใจก่อนไปต่อ = modal (หรือ alert dialog) |
| select / combobox / dropdown menu | เลือกค่าจากรายการ = select (ตัวเลือกน้อยลองใช้ radio ก่อน) · เยอะและต้องพิมพ์กรอง = combobox · รายการ action ไม่ใช่ค่า = dropdown menu |
| radio / segmented control / tabs | เลือก 1 ค่าในฟอร์ม (ส่งทีหลัง) = radio · สลับมุมมอง/โหมดทันที = segmented control · สลับ panel เนื้อหาพี่น้อง = tabs (มี tabpanel) |
| checkbox / switch | ฟอร์มที่กด submit/บันทึก หรือเลือกหลายอัน = checkbox · setting ที่มีผลทันที = switch (APG: ทำงานแทนกันได้ทางเทคนิค เลือกตามวิธีใช้คำและผล) |
| spinner / skeleton / progress bar / progress indicator | < 1 วินาที = ไม่ต้องมี · ~2–10 วินาที ส่วนเดียว = spinner · โหลดทั้งหน้า = skeleton · งานนาน ≥ 10 วินาที/อัปโหลด = progress bar % · flow หลายขั้น (checkout) = progress indicator/stepper |
| chip / badge / tag | โต้ตอบได้ (เลือก/ลบ filter) = chip · ป้ายสถานะอ่านอย่างเดียว/จำนวน = badge · ป้ายหมวดคำอธิบาย = tag; component.gallery บันทึก Badge ว่า aka Tag/Label/Chip จึงควรระบุว่า "กดได้หรือไม่" ในคำสั่ง |
| drawer / modal / sidebar | แผงถาวรนำทาง desktop = sidebar · แผงเลื่อนชั่วคราว (เมนู/ตัวกรอง) = drawer · บังคับตอบ = modal |
| date picker / date input | วันใกล้/ช่วงวัน = date picker · วันไกล/ที่ผู้ใช้รู้ = พิมพ์ (date input) และให้พิมพ์ได้เสมอ (NN/g) |
| link / button | ไปที่อื่น = link (`<a>`) · ทำอะไร = button (`<button>`) |
| carousel | ใช้เมื่อจำเป็น ≤ 5 frame, ไม่ auto-forward บนมือถือ, ข้อมูลสำคัญมีที่อื่น (NN/g) |

## ตัวอย่างโค้ด: ประโยคสั่ง AI
```
สร้างหน้า checkout: progress indicator 3 ขั้น (aria-current="step"),
text input พร้อม error message ใต้ field (aria-describedby),
alert สรุปข้อผิดพลาดบนสุด (role="alert", ไม่หายเอง),
ปุ่มชำระเงิน 1 ปุ่ม; ห้ามใช้ modal ระหว่าง checkout; ใช้ spinner ในปุ่มเมื่อรอ 2–10 วินาที
```

## ข้อควรระวังและ myth
- ชื่อเรียกต่างกันตามระบบ: ใน Material "Snackbar" = Toast, ใน component.gallery Drawer = Sheet ขณะที่ Apple ใช้ "sheet" กับ modal ที่เลื่อนขึ้น [ทั่วไป] ใส่ aka เสมอเมื่อสั่ง AI
- "ซ่อนใน tooltip/hamburger/accordion" ไม่ได้ทำให้หน้าสะอาดขึ้นเสมอ ถ้าเป็นข้อมูลจำเป็น tooltip ห้ามใช้ (NN/g)
- toast/alert ที่หายเองขัดกับ WCAG 2.2.3 ที่ APG อ้าง จึงห้ามใช้กับ error ที่ต้องแก้
- carousel ไม่ได้ "ห้ามใช้" แต่มีเงื่อนไข (NN/g)
- กฎ "switch ผลทันที / checkbox รอ submit" เป็น convention (Apple HIG) ไม่ใช่กฎบังคับของ APG ซึ่งบอกว่าใช้แทนกันได้ทางเทคนิค
- ข้อจำกัดการค้นคว้า: หน้า Material 3 และ Apple HIG โหลดด้วย JS ดึงเนื้อหาไม่ได้ ข้อที่อ้าง Apple/Material จึงเป็นความรู้ทั่วไป ควรเช็คหน้าจริงก่อนอ้างอิงเป็นทางการ; ไม่พบแหล่งไทยที่เป็นคำศัพท์ component; โพสต์ IG ไม่ได้อ่าน/ไม่ได้คัดลอก; APG tooltip ยังเป็น work in progress

## เกี่ยวข้องกับ
buttons-ctas, form-design, validation-errors, states-feedback, search-filter, navigation-ia, screen-readers-aria, onboarding-empty-first-run, data-tables-dashboards, iconography

## แหล่งอ้างอิง (เข้าถึง 2026-12-14)
1. component.gallery, Components (รายชื่อ+aka) https://component.gallery/components/
2. NN/g, Designing Effective Carousels https://www.nngroup.com/articles/designing-effective-carousels/
3. W3C ARIA APG, Patterns index https://www.w3.org/WAI/ARIA/apg/patterns/
4. W3C APG Combobox https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
5. W3C APG Alert https://www.w3.org/WAI/ARIA/apg/patterns/alert/
6. W3C APG Tooltip https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/
7. W3C APG Dialog (Modal) https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
8. W3C APG Switch https://www.w3.org/WAI/ARIA/apg/patterns/switch/
9. W3C APG Tabs https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
10. NN/g, Checkboxes vs. Radio Buttons https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/
11. NN/g, Skeleton Screens 101 https://www.nngroup.com/articles/skeleton-screens/
12. NN/g, Modal & Nonmodal Dialogs https://www.nngroup.com/articles/modal-nonmodal-dialog/
13. NN/g, Tooltip Guidelines https://www.nngroup.com/articles/tooltip-guidelines/
14. NN/g, Progress Indicators Make a Slow System Less Insufferable https://www.nngroup.com/articles/progress-indicators/
15. NN/g, Date-Input Form Fields https://www.nngroup.com/articles/date-input/
16. NN/g, Mega Menus Work Well https://www.nngroup.com/articles/mega-menus-work-well/
แรงบันดาลใจ (ไม่นับเป็นแหล่ง): โพสต์ IG breakfastz.dev "ชื่อ UI 60 ชิ้นไว้สั่ง AI"
