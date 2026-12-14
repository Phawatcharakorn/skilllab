# Mobile patterns และ Gesture
> Gesture คือทางลัดที่มองไม่เห็น ต้องมีปุ่มหรือวิธีทางเลือกที่เห็นได้เสมอ (WCAG 2.5.1/2.5.7, Apple HIG) และต้องไม่ชนท่าทางของระบบ (back จากขอบ, home/bottom edge) หรือ safe area

## หลักการ
- **Gesture เป็นของเสริม ไม่ใช่ทางเดียว** Apple HIG: custom gesture ต้อง "ไม่ใช่วิธีเดียวที่ทำ action สำคัญ", ใช้ shortcut gesture เสริม standard ไม่ใช่แทน (ตัวอย่างของ Apple เอง: ปุ่ม Back ยังอยู่ แม้มีปัดจากขอบ) และให้คนใช้ voice/keyboard/Switch Control แทนได้
- **Gesture ถูกซ่อนเสมอ** (Smashing 2016: "always hidden", ค้นพบยาก) NN/g (iPhone X): gesture ที่ไม่มีเบาะแสถูกลืมง่าย เหมาะเป็น shortcut ของคนชำนาญ ส่วนฟังก์ชันจำเป็นต้องมีทางเข้าที่มองเห็น
- **ใช้ gesture มาตรฐานให้ตรงความหมาย** (Apple HIG): tap = เปิด/เลือก, swipe = เผย action / ปิด view / scroll, drag = ย้าย, touch-and-hold = เผยตัวเลือกเพิ่ม, double tap = zoom ห้ามเอา tap/swipe ไปทำสิ่งที่เฉพาะแอป และห้ามสร้าง gesture ใหม่แทนการ scroll หรือกดปุ่ม
- **gesture ไม่สม่ำเสมอข้ามแอป** (Smashing): ปัดซ้ายบนเมลที่ยังไม่อ่านเป็น delete ใน Apple Mail แต่เป็น mark unread ใน Gmail ผู้ใช้จึงเดาผลไม่ได้ ต้องมีป้ายหรือปุ่มกำกับ
- **บอกเมื่อ gesture ใช้ไม่ได้** (Apple HIG) เช่น วัตถุที่ล็อกอยู่ ถ้าเงียบ คนจะคิดว่าแอปค้าง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| Pointer Gestures (multipoint/path-based เช่น swipe, pinch) | ต้องมีทางใช้ด้วย pointer จุดเดียวที่ไม่ใช่ path-based (Level A) ตัวอย่าง: carousel ต้องมีปุ่มก่อนหน้า/ถัดไป, แผนที่ pinch ต้องมี +/- | WCAG 2.2 SC 2.5.1 |
| Dragging Movements | ต้องทำได้ด้วย single pointer โดยไม่ลาก (Level AA) เช่น แตะตำแหน่งบน track ของ slider, ปุ่มขึ้น/ลง; keyboard อย่างเดียวไม่พอสำหรับข้อนี้; ยกเว้นเมื่อ dragging จำเป็นจริง, scroll ของ browser | WCAG 2.2 SC 2.5.7 |
| ปุ่มทางเลือกของ swipe action | ≥ 24x24 CSS px ขั้นต่ำ WCAG 2.5.8; ตั้งเป้า 44-48 px ตาม HIG/Material (ดู `fitts-law.md`) ตั้งชื่อตามรายการ ใช้คีย์บอร์ดได้ | Chrome guide swipe-to-remove; `fitts-law.md` |
| Drag handle ของ bottom sheet (Android) | min 48x48 dp, เมื่อเปิด accessibility service handle ถูกทำให้กดได้และสลับ collapsed/expanded | Android BottomSheetDragHandleView docs |
| Sheet iOS | detent มาตรฐาน 2 แบบ: large (เต็ม) และ medium (ประมาณครึ่งของเต็ม); grabber แตะเพื่อวนระหว่าง detent ได้และทำงานกับ VoiceOver | Apple HIG: Sheets |
| ปัดลงปิด sheet | iOS: คนคาดว่าปัดแนวตั้งปิดได้ ถ้ามีข้อมูลยังไม่บันทึกให้ถามยืนยันด้วย action sheet | Apple HIG: Sheets |
| ปุ่มบน sheet | Cancel ซ้าย (leading), Done ขวา (trailing); ถ้ามี Done ต้องจับคู่ Cancel หรือ Back; ไม่แสดงทั้ง 3 พร้อมกัน; Back ใช้เดินขั้นหรือกลับ view แม่ ไม่ได้มีไว้ปิด sheet | Apple HIG: Sheets (อัปเดต 24 มี.ค. 2026) |
| Android edge back | ปัดเข้าจากขอบซ้าย/ขวา; ขอ opt-out บางพื้นที่ได้ด้วย `setSystemGestureExclusionRects()` (API 29+); `DrawerLayout` และ `SeekBar` รองรับอัตโนมัติ | Android Developers: gesture navigation |
| Android bottom edge (home / quick switch) | **opt-out ไม่ได้** ใช้ `getMandatorySystemGestureInsets()` เพื่อรู้โซน และเว้นพื้นที่ | Android Developers: gesture navigation |
| Android drawer | มีผู้ปัดเปิด drawer เพียง ~3-7% (แล้วแต่แอป Google) ที่เหลือกดปุ่ม hamburger; Back ถูกใช้มากกว่า Home ~50% จึงได้สิทธิ์ที่ขอบ | Android Developers Blog 2019 |
| ผู้ใช้ปรับตัวกับ gesture nav | เฉลี่ย 1-3 วัน | Android Developers Blog 2019 |
| Safe area | `safe-area-inset-top/right/bottom/left`; เป็น 0 ถ้าจอสี่เหลี่ยมและไม่มีแถบกินพื้นที่ มิฉะนั้นเป็น px > 0 | MDN `env()` |

ความขัดกันของแหล่ง: Apple HIG เรื่อง sheet ไม่ให้ตัวเลขความสูงของ detent เกิน "large/medium (~ครึ่ง)" ส่วนตัวเลข dp/px ของ Material sheet (มุมโค้ง, max width) ไม่ได้ยืนยันรอบนี้ เพราะหน้า m3.material.io โหลดได้แค่ title ดูหมายเหตุใน `modals-dialogs-sheets.md`

## Apple HIG vs Material (ที่ยืนยันจากต้นฉบับได้)
| ประเด็น | Apple HIG | Android / Material |
|---|---|---|
| Back | ปุ่ม Back ใน toolbar + ปัดจากขอบเป็น shortcut เสริม | back เป็น system gesture ปัดเข้าจากขอบ (และ predictive back ตั้งแต่ Android 13) |
| Bottom sheet | มี modal/nonmodal, detent large/medium, grabber, Cancel/Done | sheet standard/modal + drag handle (ไม่ได้ยืนยันสเปกจากหน้า M3 โดยตรง) handle 48dp, กดสลับสถานะได้ |
| ปิด sheet | ปัดลง + Cancel/Done | ปัดลง/แตะนอก/ปุ่มปิด ตามแต่ implementation |
| ขอบหน้าจอ | หลีกเลี่ยงชน system edge gesture; override ได้เฉพาะเกม/immersive และใช้เท่าที่จำเป็น | ขอบซ้าย/ขวา exclude ได้จำกัด, ขอบล่างห้ามชน |

## วิธีนำไปใช้ใน UI
**ทุก gesture ต้องมีคู่ที่มองเห็น**
- swipe-to-delete/archive บนแถวลิสต์ → ปุ่มต่อแถว (หรือเมนู "..."), หรือ long-press แล้วเปิด sheet ของ action (Buffer ทำแบบนี้ + ประกาศ action ให้ screen reader) และทางเข้าไปหน้ารายละเอียดที่มี action เดียวกัน
- swipe carousel → ปุ่มก่อนหน้า/ถัดไป + ตัวบอกตำแหน่ง
- pinch zoom → ปุ่ม +/-; drag-to-reorder → ปุ่มขึ้น/ลงหรือโหมด "จัดเรียง"; slider → แตะบน track หรือกรอกตัวเลข
- pull-to-refresh → ปุ่ม refresh หรือ auto-update; ห้ามเป็นทางเดียว
- ปัดเพื่อเผย action ที่เป็น destructive ต้องมี undo (toast) หรือยืนยัน
- มี action ที่ผู้ใช้ทำซ้ำเยอะ → swipe ยังเป็น shortcut ได้ แต่ปุ่มต้องยังอยู่

**Bottom sheet**
- มี handle + ปุ่มปิด (X/Done) ที่เห็น + รองรับ Back ของระบบ (ดู `modals-dialogs-sheets.md`)
- อย่าวางเนื้อหาสำคัญหรือปุ่มชิดขอบล่างสุด: ขอบล่างเป็น home/quick-switch ของระบบ ให้เว้นด้วย safe-area
- sheet ที่เลื่อนได้: `overscroll-behavior: contain` ที่ตัวเลื่อนในเนื้อหา และ `touch-action: none` เฉพาะ handle (ส่วนที่ลาก) ไม่ใช่ทั้งเนื้อหา เพื่อให้เลื่อนแบบ native ได้
- ไม่ซ้อน sheet (Apple HIG: แสดงทีละอัน)

**Safe area**
- ใส่ `viewport-fit=cover` เมื่ออยากวางแบบ edge-to-edge แล้วต้องจัดการ inset เอง ไม่เช่นนั้น Safari จะ inset ให้และเติมพื้นด้วยสีพื้น (WebKit)
- ใช้ `max(ระยะปกติ, env(...))` เพราะ inset เป็น 0 ใน portrait ส่วนใหญ่ ไม่แทนที่ margin ปกติ
- แถบล่างแบบ sticky/tab bar/ปุ่มหลัก: padding-bottom ต้องบวก `env(safe-area-inset-bottom)`; landscape ต้องเผื่อซ้าย/ขวา (notch)
- ชื่อ `env()` แยกตัวพิมพ์เล็ก/ใหญ่; ถ้าไม่รองรับใช้ค่า fallback ตัวที่สอง

**ขอบจอ**
- อย่าตั้ง swipe-from-edge ของแอปเองที่ขอบซ้าย/ขวา (ชน back ทั้ง iOS และ Android) ใช้ปุ่มเมนู/hamburger เป็นทางหลัก
- แถว swipe ในแนวนอน: ใช้ `overscroll-behavior-x: none` กัน back navigation จากการปัดสุดขอบ (Chrome guide)

## ตัวอย่างโค้ด
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```
```css
/* แถบล่าง: เผื่อ home indicator และ notch ตอนแนวนอน */
.bottom-bar {
  position: sticky; bottom: 0;
  padding: 12px max(16px, env(safe-area-inset-right))
           max(12px, env(safe-area-inset-bottom))
           max(16px, env(safe-area-inset-left));
}
/* sheet: เลื่อนเนื้อหาไม่ลามไปหน้าหลัง; ลากเฉพาะ handle */
.sheet-body   { overflow-y: auto; overscroll-behavior: contain; }
.sheet-handle { touch-action: none; min-width: 48px; min-height: 48px; }
/* carousel: ปัดแนวนอน native, เลื่อนแนวตั้งยังใช้ได้ */
.track { overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; }
```
```html
<!-- swipe row: ปุ่มต่อแถวเป็นทางหลักที่เข้าถึงได้ ปัดเป็นทางลัด -->
<li><span>อีเมล A</span>
  <button type="button" aria-label="ลบ: อีเมล A">ลบ</button></li>
```
- `touch-action` กับ `overscroll-behavior` ในตัวอย่างเป็นการใช้งานทั่วไป MDN `overscroll-behavior` ยืนยัน contain/none; `touch-action: none` บน handle เป็นแนวปฏิบัติทั่วไป (ไม่ใช่ข้อกำหนดจาก spec ใดโดยตรง)
- ถ้าทำ swipe เอง Chrome แนะให้ใช้ CSS scroll snap แทน pointer events + transform เพื่อได้ momentum/keyboard; ก่อนลบแถวที่มี focus ให้ย้าย focus และประกาศ "ลบแล้ว" ผ่าน `role="status"`

## ข้อควรระวังและ myth
- myth: "gesture ทำให้ UI สะอาดกว่า จึงดีกว่า" → ได้พื้นที่แต่เสียการค้นพบ (NN/g, Smashing) ใช้เป็นทางลัดเท่านั้น
- myth: "ผู้ใช้เรียนรู้ swipe เองได้" → Android วัดว่ามีแค่ ~3-7% ปัดเปิด drawer ที่เหลือใช้ปุ่ม
- myth: "มีคีย์บอร์ดรองรับแล้วถือว่าผ่าน" → WCAG 2.5.1/2.5.7 ต้องมีทางเลือกด้วย pointer จุดเดียวแยกจากคีย์บอร์ด
- ข้อยกเว้น WCAG: gesture ที่ essential (เช่นเซ็นลายเซ็น), gesture ของ OS/browser/AT, scroll ของ browser (เสียข้อยกเว้นถ้าทำ scroll เอง)
- ระวัง custom `touch-action` ทั้งหน้า: ปิด native scroll ทำให้ต้องเขียนเอง และอาจทำให้ผู้ใช้ที่พึ่ง browser scroll เสียสิทธิ์ข้อยกเว้นของ 2.5.7
- ห้ามอ้าง "เอื้อมนิ้วโป้งง่าย" เป็นเหตุผลเดียวของ bottom sheet (ดู `modals-dialogs-sheets.md`)
- ที่ยังไม่ยืนยัน: สเปกอย่างเป็นทางการของ Material 3 (gestures/bottom sheets) เพราะโหลดหน้าไม่ได้; แหล่งภาษาไทยเฉพาะเรื่องนี้ไม่พบ (ผลค้นเป็นอังกฤษทั้งหมด); NN/g ไม่มีบทความเฉพาะ hidden-swipe ในผลค้น ใช้บทความ iPhone X

## เกี่ยวข้องกับ
`modals-dialogs-sheets`, `fitts-law`, `responsive-layout`, `navigation-ia`, `screen-readers-aria`, `microinteractions-motion`, `accessibility-foundations`

## แหล่งอ้างอิง
1. Apple, Human Interface Guidelines: Gestures — https://developer.apple.com/design/human-interface-guidelines/gestures (เข้าถึง 2026-12-14, ผ่านเวอร์ชัน .md)
2. Apple, Human Interface Guidelines: Sheets — https://developer.apple.com/design/human-interface-guidelines/sheets (เข้าถึง 2026-12-14)
3. W3C, WCAG 2.2 Understanding SC 2.5.1 Pointer Gestures — https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html (เข้าถึง 2026-12-14)
4. W3C, WCAG 2.2 Understanding SC 2.5.7 Dragging Movements — https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html (เข้าถึง 2026-12-14)
5. Android Developers, Gesture navigation — https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav (เข้าถึง 2026-12-14)
6. Android Developers Blog, "Gesture navigation backstory", 2019 — https://android-developers.googleblog.com/2019/08/gesture-navigation-backstory.html (เข้าถึง 2026-12-14)
7. MDN, `env()` / safe-area-inset-* — https://developer.mozilla.org/en-US/docs/Web/CSS/env (เข้าถึง 2026-12-14)
8. WebKit Blog, Timothy Horton, "Designing Websites for iPhone X", 2017 — https://webkit.org/blog/7929/designing-websites-for-iphone-x/ (เข้าถึง 2026-12-14)
9. MDN, overscroll-behavior — https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior (เข้าถึง 2026-12-14)
10. Chrome for Developers, Swipe to remove (modern web guidance) — https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/swipe-to-remove.md.txt (เข้าถึง 2026-12-14)
11. Nielsen Norman Group, บทความเรื่อง iPhone X (ส่วน Home line/gesture) — https://www.nngroup.com/articles/iphone-x/ (เข้าถึง 2026-12-14)
12. Smashing Magazine, Nick Babich, "In-App Gestures And Mobile App User Experience", 2016 — https://www.smashingmagazine.com/2016/10/in-app-gestures-and-mobile-app-user-experience (เข้าถึง 2026-12-14)
13. Android Developers, BottomSheetDragHandleView (ได้จากผลค้นหา ไม่ได้เปิดหน้าเต็ม) — https://developer.android.com/reference/com/google/android/material/bottomsheet/BottomSheetDragHandleView (เข้าถึง 2026-12-14)
