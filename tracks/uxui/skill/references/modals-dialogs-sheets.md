# Modal, dialog และ bottom sheet
> Modal คือการขัดจังหวะที่มีต้นทุน ใช้เฉพาะเมื่อผู้ใช้ต้องตอบก่อนไปต่อ ส่วนที่เหลือใช้ non-modal, inline หรือหน้าใหม่ และถ้าทำ modal ให้ใช้ `<dialog>` + `showModal()` เพื่อได้ focus, Esc, inert ฟรี

## หลักการ
- **Modal** = เนื้อหาหลักถูกปิด จนกว่าผู้ใช้จะตอบ; **non-modal (modeless)** = เนื้อหาหลักยังใช้ได้ (NN/g)
- ต้นทุนของ modal (NN/g, Carbon): ขัดงานที่ทำอยู่, ต้องกู้ context กลับ, เพิ่ม cognitive load, เพิ่มขั้นตอนปิด, บังข้อมูลที่อาจต้องใช้ตอบ, ใช้พร่ำเพรื่อแล้วผู้ใช้จะเรียนรู้ที่จะปิดทิ้งทุกครั้ง
- **ใช้ modal เมื่อ** (NN/g, Carbon): (1) เตือนสิ่งที่ย้อนกลับไม่ได้หรืองานจะหาย (2) ขาดข้อมูลที่ process ที่ผู้ใช้เริ่มเองต้องใช้ต่อ (เช่น login เพื่อบันทึก) (3) ขั้นตอนสั้นที่แยกจากหน้าหลักได้ (4) ยืนยันการตัดสินใจ
- **ไม่ควรใช้ modal เมื่อ** (NN/g, Carbon): เนื้อหาไม่จำเป็น (newsletter), flow เสี่ยงสูงอย่าง checkout, การตัดสินใจที่ต้องดูข้อมูลหลังม่านบัง, error ที่แก้ inline ได้ (ใต้ช่อง), เนื้อหายาว/ซับซ้อน (Carbon: "ไม่ใช่ทางเลือกแทนหน้า"), modal ซ้อน modal
- **เลือก non-modal** (Carbon) เมื่อเนื้อหาช่วยงานแต่ไม่ได้ขวางงาน: เทียบกับข้อมูลในหน้า, งานเสริมอย่าง find/replace, help ตามบริบท (ตัวอย่าง NN/g: หน้าต่าง compose ของ Gmail) แต่ NN/g เตือนว่า non-modal อาจกลายเป็น modal บนจอเล็ก ต้องทดสอบ responsive
- **Bottom sheet** (NN/g) = overlay ชิดล่างบนมือถือ เป็น progressive disclosure ที่ยังเห็นพื้นหลังบางส่วน; modal sheet มี scrim และบล็อกพื้นหลัง, non-modal sheet ให้แตะพื้นหลังต่อได้ (เช่น แผนที่แสดงรายละเอียดปลายทางแล้วยังลากแผนที่ได้); sheet ที่ขยายได้มักเป็น non-modal ตอนย่อ และกลายเป็น modal ตอนขยายเต็มจอ

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| Esc | ปิด modal `<dialog>`; ถ้าเปิดหลายชั้น ปิดเฉพาะชั้นบนสุด; non-modal ไม่ปิดด้วย Esc เอง | MDN, web.dev |
| `closedby` | `any` (คลิกนอก + Esc + ปุ่ม), `closerequest` (Esc/back + ปุ่ม), `none` (ปุ่มเท่านั้น); ถ้าไม่ตั้ง: `showModal()` = `closerequest`, อย่างอื่น = `none` | MDN |
| Tab | วนใน dialog: ตัวสุดท้าย → ตัวแรก, Shift+Tab ตัวแรก → ตัวสุดท้าย | APG |
| เปิด | focus ย้ายเข้า dialog; ปิด focus กลับที่ตัวที่เปิด (ยกเว้นตัวนั้นหายไป หรือ task จบแล้วมีขั้นถัดไปชัด) | APG, web.dev |
| ชื่อ | `aria-labelledby` ชี้หัวข้อที่มองเห็น (APG ชอบแบบนี้กว่า `aria-label`) | APG |
| WCAG 2.1.2 (A) | modal ขังโฟกัสได้ **ถ้าออกได้** ด้วยวิธีมาตรฐาน (ปุ่ม Cancel/OK หรือ Esc) | WCAG Understanding |
| WCAG 2.4.11 (AA) | modal ที่ย้าย focus เข้าตัวเองและบล็อกข้างนอกผ่านข้อนี้; overlay ที่ไม่รับ focus แต่บังของที่โฟกัสได้ เสี่ยงตก | WCAG Understanding |
| ปุ่ม | Cancel ซ้ายสุด, primary เดียวขวาสุด; ป้ายเป็นกริยาเฉพาะ (Add, Delete, Save) ไม่ใช้ OK/Done ลอยๆ | Carbon |
| Animation modal/sheet | 200–300 ms (ดู `microinteractions-motion.md`) | ของโปรเจกต์นี้ |

ตัวเลขขนาดจริง (เช่น max-width sheet 640dp, มุมโค้ง 28dp, ความสูง detent) พบในเอกสาร implementation รอง **แต่รอบนี้เปิดหน้า Material 3 และ Apple HIG โดยตรงไม่ได้ (ได้แค่ title)** จึงไม่ยืนยันเป็นค่ามาตรฐาน ให้ตรวจกับต้นฉบับก่อนอ้าง

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. ถามก่อน: ผู้ใช้ต้องตอบตอนนี้จริงไหม? ถ้าไม่ → inline / non-modal / หน้าใหม่ / toast + undo
2. ทุก dialog มีปุ่มปิดที่มองเห็น (APG, MDN, NN/g) ไม่พึ่ง Esc หรือการคลิกนอกอย่างเดียว เพราะไม่ใช่ทุกคนมีคีย์บอร์ดหรือรู้ท่าทาง
3. ปิดด้วยอะไรได้บ้าง ตามความเสี่ยง: dialog ที่มีฟอร์มกรอกอยู่ **ไม่ควรปิดด้วยคลิกนอก** (ข้อมูลหายโดยไม่ตั้งใจ; ข้อนี้เป็น heuristic ของเรา ไม่ใช่ spec) ให้ใช้ `closedby="closerequest"` หรือถามยืนยันก่อนทิ้งข้อมูลที่แก้ไว้; dialog ข้อมูล/ยืนยันเบาๆ ใช้ `any` ได้
4. **initial focus** (APG): ปกติตัวแรกที่โฟกัสได้; การกระทำย้อนกลับไม่ได้ → โฟกัสปุ่มที่ทำลายน้อยสุด (Cancel); เนื้อหายาว/มีโครงสร้าง → โฟกัสหัวข้อ (`tabindex="-1"`) เพื่อไม่ให้เลื่อนข้ามต้นเรื่อง; dialog แจ้งอย่างเดียว → โฟกัสปุ่มที่น่าจะกด
5. ห้ามเปิดเองโดยไม่มีการกระทำของผู้ใช้ (ถ้าจำเป็น ต้องคืน focus ให้ที่เดิมตอนปิด: web.dev)
6. ยืนยันการลบ: ใช้ `role="alertdialog"` + ป้ายปุ่มระบุสิ่งที่ลบ (ดู `buttons-ctas.md`); ถ้าทำ undo ได้ ใช้ undo ดีกว่าถาม

**Web**
- ใช้ `<dialog>` + `showModal()` ทุกครั้ง: ได้ top layer, `::backdrop`, inert พื้นหลัง, Esc, focus เข้า/คืน และ implicit `aria-modal` (MDN) อย่าเปิดด้วย attribute `open` เพราะจะได้ non-modal
- ทำ modal เองจาก `div` ต้องทำเองทั้งหมด: `role="dialog"`, `aria-modal="true"`, inert พื้นหลัง, focus trap, Esc, คืน focus (MDN, APG) APG เตือนให้ใส่ `aria-modal="true"` เฉพาะเมื่อโค้ดบล็อกพื้นหลังจริง ไม่งั้นผู้ใช้ AT เข้าถึงเนื้อหาที่ไม่ inert ไม่ได้
- ห้ามใส่ `tabindex` บน `<dialog>` เอง (MDN, web.dev); ใช้ `autofocus` บนตัวที่ต้องการ โดยรู้ว่ามันข้ามตัวที่มาก่อนใน tab order
- `inert` ทำให้ไม่ได้ click/focus/find-in-page/อยู่นอก accessibility tree แต่ **ไม่มี visual cue ในตัว** ต้องทำ scrim เอง (MDN)
- ปิดแบบไม่ต้องใช้ JS: `<form method="dialog">` + ปุ่ม; `returnValue` = value ของปุ่มที่กด (MDN, web.dev)

**Mobile**
- ใช้ sheet เมื่อเป็นข้อมูล/ตัวควบคุมสั้นๆ ตามบริบท หรือขัดจังหวะสั้นๆ ไม่ใช่แทนหน้า (หน้าสินค้า, อ่านยาว) (NN/g)
- รองรับปุ่ม/ท่า Back ของระบบ (sheet เต็มจอดูเหมือนหน้า) และมีปุ่ม Close (X) ที่มองเห็น เพราะ handle ถูกมองข้ามง่าย และการปัดใกล้ขอบบนอาจเปิด notification panel แทน (NN/g)
- ไม่ซ้อน sheet: ผู้ใช้ไม่รู้ว่าปิดชั้นเดียวหรือทั้งกอง (NN/g; Carbon ก็ห้ามซ้อน modal)
- เก็บ interaction ให้สั้น เพราะปัดปิดโดยบังเอิญเกิดบ่อย; ถ้ามีข้อมูลที่กรอกอยู่ให้ถามก่อนทิ้ง
- ข้อควรรู้: ความเชื่อว่า bottom sheet "เอื้อมถึงง่ายกว่า" NN/g ว่า **ส่วนใหญ่ไม่จริง** กลางจอเอื้อมง่ายที่สุด ดังนั้นอย่าอ้าง thumb zone เป็นเหตุผลเดียว (ดู `responsive-layout.md`)

## ตัวอย่างโค้ด
```html
<button type="button" id="open">ลบโปรเจกต์</button>
<dialog id="dlg" aria-labelledby="dlg-t" closedby="closerequest">
  <form method="dialog">
    <h2 id="dlg-t">ลบโปรเจกต์ "ร้านกาแฟ"?</h2>
    <p>ไฟล์ทั้งหมดจะถูกลบ และกู้คืนไม่ได้</p>
    <button value="cancel" autofocus>ยกเลิก</button>
    <button value="delete">ลบโปรเจกต์</button>
  </form>
</dialog>
```
```js
const dlg = document.getElementById('dlg');
document.getElementById('open').addEventListener('click', () => dlg.showModal());
dlg.addEventListener('close', () => { if (dlg.returnValue === 'delete') removeProject(); });
```
```css
dialog { max-width: min(32rem, calc(100vw - 2rem)); border: 1px solid var(--line); border-radius: 8px; }
dialog::backdrop { background: rgb(0 0 0 / .4); }          /* scrim ให้เห็นว่าข้างหลังใช้ไม่ได้ */
dialog[open] { animation: in .2s ease-out; }                /* 200-300ms */
@media (prefers-reduced-motion: reduce) { dialog[open] { animation: none; } }
body:has(dialog[open]) { overflow: hidden; }                /* กันเลื่อนพื้นหลัง */
@media (max-width: 40rem) {                                 /* sheet บนมือถือ */
  dialog.sheet { margin: auto 0 0; width: 100%; max-width: none; border-radius: 16px 16px 0 0; max-height: 85dvh; }
}
```

## ข้อควรระวังและ myth
- **"focus trap = ผิด WCAG"**: ไม่จริง WCAG 2.1.2 ห้าม trap ที่ *ออกไม่ได้*; modal ที่ขังโฟกัสแต่มีปุ่ม/Esc ปิดได้ ผ่าน (Understanding 2.1.2)
- **"ใส่ aria-modal แล้วพื้นหลังถูกบล็อกเอง"**: ไม่จริง `aria-modal` เป็นแค่สัญญา ต้อง inert จริง (APG)
- **"ทุก modal ต้องปิดด้วยคลิกนอกได้"**: ไม่ใช่ spec; `closedby` ปกติของ `showModal()` คือ Esc ไม่ใช่คลิกนอก ตัดสินตามความเสี่ยงข้อมูลหาย
- **"ไม่ใส่ปุ่มปิดก็ได้เพราะมี Esc"**: ผิด คนใช้ทัชสกรีนไม่มี Esc (MDN/APG ให้มีปุ่มเสมอ)
- ความเห็นแหล่งที่ต่างกัน: บทความ UX ทั่วไปบอก "ให้ปิดได้ด้วย close/Esc/คลิกนอกเสมอ" ขณะที่ APG ระบุ Esc + ปุ่มที่มองเห็น ไม่พูดถึงคลิกนอก เราจึงถือ Esc + ปุ่มเป็นขั้นต่ำ
- ข้อมูลที่ยังไม่ได้ยืนยันรอบนี้: ท่าทางของ Material 3 / Apple HIG (detent, grabber, ปุ่ม Cancel/Done) และตัวเลขขนาด sheet; แหล่งไทยเฉพาะเรื่องนี้ไม่พบ (ผลค้นเป็นภาษาอังกฤษทั้งหมด)

## เกี่ยวข้องกับ
`accessibility-foundations`, `screen-readers-aria`, `buttons-ctas`, `states-feedback`, `microinteractions-motion`, `dark-patterns-ethics` (modal ขัดจังหวะ/ปิดยาก), `form-design`, `responsive-layout`, `ux-writing`

## แหล่งอ้างอิง
1. W3C WAI, "Dialog (Modal) Pattern", ARIA Authoring Practices Guide — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (เข้าถึง 2026-12-14)
2. MDN Web Docs, "<dialog>: The Dialog element" — https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog (เข้าถึง 2026-12-14)
3. web.dev (Google), "Learn HTML: Dialog" — https://web.dev/learn/html/dialog (เข้าถึง 2026-12-14)
4. MDN Web Docs, "inert global attribute" — https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert (เข้าถึง 2026-12-14)
5. W3C, "Understanding SC 2.4.11 Focus Not Obscured (Minimum)", WCAG 2.2 — https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html (เข้าถึง 2026-12-14)
6. W3C, "Understanding SC 2.1.2 No Keyboard Trap", WCAG 2.2 — https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html (เข้าถึง 2026-12-14)
7. Nielsen Norman Group, บทความเรื่อง modal vs nonmodal dialog — https://www.nngroup.com/articles/modal-nonmodal-dialog/ (เข้าถึง 2026-12-14)
8. Nielsen Norman Group, บทความเรื่อง bottom sheet — https://www.nngroup.com/articles/bottom-sheet/ (เข้าถึง 2026-12-14)
9. IBM Carbon Design System, "Dialog pattern" — https://carbondesignsystem.com/patterns/dialog-pattern (เข้าถึง 2026-12-14)
