# Touch target, gesture และ haptics ขั้นสูง
> ขนาดเป้าคิดจากนิ้วจริง (~1 cm) ไม่ใช่แค่ตัวเลข px, thumb zone เป็นแค่แนวคิดที่ผู้เขียนต้นฉบับถอนแผนภาพแล้ว, gesture ต้องมีทางเลือก single-pointer (WCAG 2.5.1/2.5.7) และ haptic เป็นของเสริมที่ปิดได้เสมอ

โน้ตนี้เสริมของเดิม ไม่เขียนซ้ำ: ขนาดเป้า/Fitts ดู `fitts-law.md`, gesture/safe area/sheet ดู `mobile-patterns-gestures.md`, thumb zone ดู `responsive-layout.md`

## หลักการ
- **เป้าต้องใหญ่กว่านิ้ว ไม่ใช่ใหญ่กว่าไอคอน** NN/g แนะนำ ≥ **1 cm x 1 cm** ตามขนาดจริงบนจอ (ไม่ใช่ px เพราะ density ต่างกัน) อ้างงาน Parhi, Karlson, Bederson (2006) เรื่องนิ้วโป้งมือเดียว และ MIT Touch Lab (ปลายนิ้วกว้าง 1.6-2 cm, พื้นที่สัมผัสของนิ้วโป้งเฉลี่ย ~2.5 cm)
- **ขนาดก่อน ระยะห่างทีหลัง** เว้นระยะอย่างเดียวไม่ช่วยถ้าเป้าเล็กเกิน (NN/g) ระยะห่างที่ NN/g อ้างคือราว 2 mm ส่วน Google/Material ใช้ 8dp
- **Thumb zone: ใช้เป็นแนวคิด ไม่ใช่แผนที่** ดูหัวข้อ myth ด้านล่าง
- **Gesture ที่ผู้เขียนเนื้อหากำหนดเอง ต้องมีทางเลือกที่ใช้นิ้วเดียวแตะได้** (WCAG 2.5.1, 2.5.7) gesture ของระบบ/เบราว์เซอร์/screen reader ไม่เข้าข่าย
- **ป้องกันกดพลาดตั้งแต่ระดับ event** (WCAG 2.5.2): action ไม่ควรทำงานที่ `pointerdown` ให้ทำที่ `up` และยกเลิกได้โดยลากนิ้วออกนอกเป้า
- **Haptic เป็นของเสริม** ต้องปิดได้ ต้องใช้งานได้โดยไม่มี haptic (Apple HIG) และเลือกไม่ใส่ดีกว่าใส่แบบ "buzzy" (Android)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| เป้ากดขั้นต่ำ (AA) | 24x24 CSS px; ผ่านถ้ามีสี่เหลี่ยม 24px ลงในเป้าได้ ข้อยกเว้น: spacing (วงกลม 24px กลางเป้าไม่ชนเป้าอื่น), equivalent (มีตัวควบคุมอื่นบนหน้าเดียวกันที่ผ่าน), inline (ลิงก์ในประโยค), user agent control, essential | WCAG 2.5.8 |
| เป้ากดแบบเข้ม (AAA) | 44x44 CSS px (2.5.5); WCAG แนะนำให้ตั้งเป้านี้กับลิงก์/ปุ่มสำคัญ ไม่บังคับ | WCAG 2.5.8 (Understanding) |
| ขนาดกายภาพ | ≥ 1x1 cm; ปุ่ม CTA หลักที่ใช้ขณะเคลื่อนที่ ~2x2 cm | NN/g Touch Target Size |
| Android | ≥ 48x48dp, เว้น ≥ 8dp; ไอคอนวาด 24dp ได้ถ้า padding รวมเป็น 48dp (`minWidth/minHeight`) | Android Accessibility Help |
| iOS | 44x44 pt (ตามที่ใช้ใน `fitts-law.md`) | Apple HIG (ผ่านโน้ตเดิม) |
| Swipe area | ≥ 45 px กว้างและสูง (ตัวเลขเดียวที่บทความให้) | Smashing 2016 (แหล่งรอง) |
| Pointer Gestures | multipoint (pinch, 2-3 นิ้ว) และ path-based (flick ที่ต้องตรงและเร็วพอ, วาดรูป) ต้องมีทางเลือก single-pointer แบบไม่ใช้ path ระดับ A; ยกเว้นเมื่อจำเป็นจริง (เช่นเซ็นลายเซ็น) | WCAG 2.5.1 |
| Dragging | ทุกอย่างที่ลากต้องมีทางเลือกแตะ/คลิกแบบไม่ลาก ระดับ AA; ยกเว้นเมื่อจำเป็นจริง หรือเป็น scroll/pull-to-refresh ของ UA ที่ไม่ได้แก้ | WCAG 2.5.7 |
| Pointer Cancellation | ต้องผ่านอย่างน้อย 1 ข้อ: ไม่ทำที่ down-event / abort หรือ undo ได้ / up กลับผล down / essential (ระดับ A) | WCAG 2.5.2 |
| Motion Actuation | เขย่า/เอียงเครื่องต้องมีปุ่มทางเลือก และปิดการตอบสนองต่อการเคลื่อนไหวได้ (ระดับ A); ยกเว้น essential (เช่นนับก้าว) | WCAG 2.5.4 |
| Grip (Hoober 2013) | สังเกต 1,333 คน, 780 คนแตะจอ: มือเดียว 49% / ประคอง 36% / สองมือ 15%; นิ้วโป้งมือเดียว ขวา 67% ซ้าย 33% | UXmatters 2013 |
| Vibration API | pattern ตัดเหลือ 10 รายการ, แต่ละค่า ≤ 10,000 ms; ต้องมี sticky user activation ไม่งั้น `vibrate()` คืน false; หน้าไม่ visible คืน false | W3C Vibration spec |
| Haptic คลิกที่ดี | สั้น 10-20 ms (ตัวขับอาจสั่นค้างต่ออีก 20-50 ms) จึงเลี่ยง one-shot ยาวๆ | Android Haptics principles |

**แหล่งขัดกันที่ควรรู้**
- NN/g ให้ขนาดกายภาพ 1 cm (ไม่มี px) ส่วน WCAG/Apple/Google ให้เป็น CSS px/pt/dp (24 / 44 / 48) ตัวเลขเหล่านี้เป็นคนละมาตรฐาน ไม่ใช่ค่าเดียวกัน: 1 cm ≈ 38 CSS px ที่ 96 dpi แต่ CSS px ไม่ผูกกับ cm จริงบนทุกเครื่อง จึงใช้เป็นทิศทาง
- Safari 18 release notes ระบุ haptic ของ `<input type=checkbox switch>` บน iOS เป็นฟีเจอร์ใหม่ของ Safari 18 (16 ก.ย. 2024) แต่บางแหล่งอื่นเขียนว่าเริ่มที่ 17.4 (ตัว `switch` attribute มาใน 17.4) ใช้ตาม release notes ต้นฉบับ

## วิธีนำไปใช้ใน UI
**Touch target**
1. ตั้งเป้า 44-48 px สำหรับปุ่มหลัก ส่วน 24px เป็นขั้นต่ำสุดที่ยอมได้ ไม่ใช่เป้าหมาย
2. ขยายพื้นที่กดด้วย padding หรือ pseudo-element ไม่ต้องขยายไอคอน
3. ปุ่มที่ตรงข้ามกัน (ลบ vs แก้ไข, dismiss vs follow) แยกให้ห่าง ดีกว่าวางชิดกัน (NN/g)
4. เป้าที่ต้องกดแม่นใช้ตอนเดิน/ถือของ ทำใหญ่กว่าปกติ
5. ระวังขอบจอ: ปุ่มชิดขอบ/มุมกดพลาดง่ายกว่ากลางจอ (ดูข้อมูลใน myth)

**Gesture**
1. ทุก swipe-to-reveal, pinch, drag-to-reorder, shake/tilt ต้องมีปุ่มหรือเมนูที่ **เห็นอยู่ตลอด** เป็นทางเลือก เช่น carousel มี prev/next, แผนที่มี +/-, list เรียงลำดับมีปุ่มขึ้น/ลง, slider แตะที่ track ได้
2. ทำ action ตอน `pointerup`/`click` ไม่ใช่ `pointerdown` เว้นแต่เป็น keypad หรือเกม (essential)
3. gesture เป็นทางลัดของคนชำนาญ ไม่ใช่ทางเดียว และต้องมีเบาะแสให้ค้นพบ (peek, hint ครั้งแรก)
4. ผู้ใช้ที่นิ้วสั่นหรือใช้ switch/pointer จุดเดียวต้องทำงานได้ครบโดยไม่ลาก

**Haptics**
1. ใช้ pattern ตามความหมายมาตรฐานเท่านั้น: success/warning/error = ผลของงาน, impact = ชนหรือ snap เข้าที่, selection = ค่ากำลังเปลี่ยนตาม picker (Apple HIG) อย่านำ pattern ไปใช้ผิดความหมาย
2. ความถี่ต่ำ-ความสำคัญสูงจึงแรง: submit/refresh แรงกว่า toggle/scroll (Android)
3. สั้นและเป็นเหตุการณ์แยก ไม่สั่นยาวระหว่างทำงาน (Apple HIG)
4. ต้องคู่กับ visual (และเสียงถ้ามี) ให้ intensity ตรงกัน ถ้า haptic ไม่ตรงกับภาพ ผู้ใช้จะนึกว่ามอเตอร์เสีย (Android)
5. มีสวิตช์ปิด haptic ในแอป และเคารพการตั้งค่าของระบบ
6. ห้ามใช้ haptic เป็นช่องทางเดียวบอกสถานะ (error ต้องมีข้อความ/สีด้วย)

## ตัวอย่างโค้ด
```css
/* ขยายพื้นที่กดโดยไม่เปลี่ยนขนาดไอคอน */
.icon-btn { position: relative; inline-size: 24px; block-size: 24px; }
.icon-btn::after { content: ""; position: absolute; inset: -12px; } /* รวม 48px */
@media (any-pointer: coarse) { .link-list a { min-block-size: 44px; display: inline-flex; align-items: center; } }
```
```js
// haptic แบบ progressive enhancement: ไม่พังถ้าไม่รองรับ และเคารพการตั้งค่าของผู้ใช้
const canVibrate = 'vibrate' in navigator;
let hapticsOn = localStorage.getItem('haptics') !== 'off';
function tick() { if (canVibrate && hapticsOn) navigator.vibrate(10); }
// เรียกจาก click handler เท่านั้น (ต้องมี user activation); iOS Safari ไม่มี navigator.vibrate
// ทางอ้อมบน iOS 18: click ใส่ <label> ของ <input type="checkbox" switch> เป็นพฤติกรรมไม่เป็นมาตรฐาน อาจถูกถอนได้
```
```js
// carousel: gesture + ปุ่มทางเลือก, ทำงานตอน click
prev.addEventListener('click', () => go(-1));
next.addEventListener('click', () => go(+1));
track.addEventListener('pointerup', onSwipeEnd); // swipe เป็นส่วนเสริม
```

## ข้อควรระวังและ myth
- **Myth: "ครึ่งล่างของจอ = โซนเขียว"** ผู้เขียนต้นฉบับ (Hoober) ระบุว่าแผนภาพโซนสี "approximate" วาดจากภาพของเพื่อนร่วมงานกลุ่มเล็ก และในคอมเมนต์ปี 2017 ขอให้เพิกเฉยแผนภาพ ส่วน Smashing 2016 ยังใช้แนวเดียวกัน (แหล่งรองที่ไม่ได้ตรวจกับต้นทางใหม่) สิ่งที่มีหลักฐานคือสัดส่วนการจับเครื่อง (49/36/15) ไม่ใช่ขอบเขตโซน
- ข้อมูล grip เป็น**การสังเกตในที่สาธารณะ** ไม่มีข้อมูลประชากร/รุ่นเครื่อง และคนเปลี่ยนท่าจับบ่อย (บางครั้งทุกไม่กี่วินาที) ห้ามอ้างเป็นสัดส่วนของผู้ใช้ทั้งหมด
- ข้ออ้าง "กลางจอแตะเร็วและแม่นกว่าขอบ" มาจากคอมเมนต์ผู้เขียนและบทความรอง ไม่ได้ยืนยันจากงานต้นทางในรอบนี้ ใช้เป็นข้อควรระวัง (อย่าพึ่งขอบจอ) ไม่ใช่ตัวเลข
- **Touch target 44px "ไม่ใช่กฎของ WCAG AA"** AA ตั้งไว้ 24px; 44 อยู่ที่ AAA (2.5.5) และ HIG
- **Haptic บนเว็บ iOS:** `navigator.vibrate` ไม่รองรับใน Safari/iOS (Firefox ถอนออกใน 129; WebKit ประกาศคัดค้าน) จึงเป็นของเสริมสำหรับ Android/Chrome เท่านั้น อย่าให้ฟังก์ชันพึ่ง
- ใส่ haptic ทุกอย่าง = ชาและน่ารำคาญ ผู้ใช้ปิดทั้งหมด (Android: "less is more")
- ไม่พบแหล่งภาษาไทยที่วัดพฤติกรรมการถือมือถือของคนไทยโดยตรงในรอบนี้ ใช้ผลทั่วไปเป็นจุดตั้งต้นและทดสอบกับผู้ใช้จริง; บริบทไทย (มือถือ Android ราคาประหยัด, จอเล็ก) ดู `thai-ux-context.md`

## เกี่ยวข้องกับ
`fitts-law`, `mobile-patterns-gestures`, `responsive-layout`, `accessibility-foundations`, `buttons-ctas`, `microinteractions-motion`, `states-feedback`, `modals-dialogs-sheets`, `thai-ux-context`

## แหล่งอ้างอิง
1. W3C, WCAG 2.2 Understanding SC 2.5.1 Pointer Gestures — https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html (เข้าถึง 2026-12-14)
2. W3C, WCAG 2.2 Understanding SC 2.5.8 Target Size (Minimum) — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (เข้าถึง 2026-12-14)
3. W3C, WCAG 2.2 Understanding SC 2.5.7 Dragging Movements — https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html (เข้าถึง 2026-12-14)
4. W3C, WCAG 2.2 Understanding SC 2.5.2 Pointer Cancellation — https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html (เข้าถึง 2026-12-14)
5. W3C, WCAG 2.2 Understanding SC 2.5.4 Motion Actuation — https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html (เข้าถึง 2026-12-14)
6. Hoober, Steven, "How Do Users Really Hold Mobile Devices?", UXmatters, 2013 — https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php (เข้าถึง 2026-12-14)
7. Nielsen Norman Group, "Touch Target Size" — https://www.nngroup.com/articles/touch-target-size/ (เข้าถึง 2026-12-14; ไม่ระบุปีบนหน้า)
8. Google, Android Accessibility Help: Touch target size — https://support.google.com/accessibility/android/answer/7101858 (เข้าถึง 2026-12-14; ผ่านผลค้นหา)
9. Apple, Human Interface Guidelines: Playing haptics — https://developer.apple.com/design/human-interface-guidelines/playing-haptics (อัปเดตล่าสุด May 2024, เข้าถึง 2026-12-14)
10. Android Developers, Haptics design principles — https://developer.android.com/develop/ui/views/haptics/haptics-principles (เข้าถึง 2026-12-14)
11. W3C, Vibration API (Working Draft) — https://w3c.github.io/vibration/ (เข้าถึง 2026-12-14)
12. MDN, Vibration API — https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API (เข้าถึง 2026-12-14)
13. Apple, Safari 18 Release Notes (Forms: haptic feedback for `input type=checkbox switch`) — https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes (2024, เข้าถึง 2026-12-14)
14. Smashing Magazine, "The Thumb Zone: Designing For Mobile Users", 2016 — https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users (เข้าถึง 2026-12-14; แหล่งรอง)
