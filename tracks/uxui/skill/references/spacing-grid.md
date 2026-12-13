# Spacing system และ Grid
> ใช้ scale ฐาน 4/8 ที่เลือกไว้ชุดเดียว, ให้ระยะในกลุ่ม < ระยะระหว่างกลุ่ม (proximity), ใช้ CSS Grid + `gap` สร้างคอลัมน์ และจำไว้ว่า "12 คอลัมน์" กับ "8pt" เป็น convention ไม่ใช่มาตรฐาน

## หลักการ
1. **Spacing scale = ชุดค่าจำกัด.** แทนที่จะเลือกระยะทีละจุด ให้ตกลงชุดค่าไว้ก่อน (เช่น 4, 8, 12, 16, 24, 32, 48, 64) ข้อดีที่ spec.fm (Bryn Jackson) ระบุคือ ตัดตัวเลือกส่วนใหญ่ทิ้ง ลดการ "ขยับเล่น" และเขียนโค้ดเร็วขึ้น
2. **8pt เป็นฐาน, 4pt เป็นครึ่งขั้น.** แหล่งทั่วไปแนะนำใช้ 8 กับ layout และ 4 กับของเล็ก (ไอคอนกับป้าย, padding ใน chip/badge) ไม่ต้องบังคับให้ทุกขนาดหารด้วย 8 ลงตัว
3. **Internal ≤ External.** ช่องว่างภายในองค์ประกอบ (padding) ไม่ควรมากกว่าช่องว่างรอบนอก (margin/gap) เพราะมาจาก Gestalt proximity: ของที่อยู่ใกล้กันถูกอ่านเป็นกลุ่มเดียวกัน (NN/g) ถ้า padding ใหญ่กว่า gap ภายนอก ขอบเขตกลุ่มจะพร่า
4. **Grid คือโครงให้ alignment ไม่ใช่เป้าหมาย.** คอลัมน์ + gutter + margin ช่วยให้ของจัดชิดเส้นร่วมกัน (ดู SKILL ข้อ alignment) ส่วน whitespace คือสัญญาณจัดกลุ่มและเน้น: ของที่มีที่ว่างรอบมากถูกมองเป็นกลุ่มแยกและได้ความสนใจมากขึ้น (NN/g Visual Hierarchy)
5. **Baseline grid** (จัดบรรทัดข้อความให้ตกบนเส้นทุก 4px) ทำให้เกิด vertical rhythm ได้ แต่ spec.fm เองบอกว่าข้อความเป็นข้อยกเว้นของการ snap พิกเซล ในเว็บจริงมักใช้แค่ line-height เป็นผลคูณของ 4 ก็พอ

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ความหมาย | แหล่ง / ระดับความเชื่อถือ |
|---|---|---|
| 8 (ฐาน), 4 (ครึ่งขั้น) | scale ฐานของ UI ทั่วไป | spec.fm, Cieden: ทั้งคู่เป็น convention ของผู้เขียน ไม่ใช่ spec |
| 4, 8, 12, 16, 24, 32, 48, 64 | scale ตัวอย่าง (ตรงกับ `--s1`..`--s8` ใน site.css) | ตัวอย่างปฏิบัติ ไม่มีมาตรฐานกำหนดเลขชุดนี้ |
| 4dp base grid; 4–24dp ใน component, 8–24dp ระหว่าง component, 24–48dp ระหว่าง section | คำแนะนำสไตล์ Material 3 | **แหล่งรอง** (GitHub สรุป) หน้า m3.material.io เป็น JS ดึงไม่ได้ ตรวจกับหน้าจริงก่อนอ้างเป็นตัวเลขทางการ |
| Compact <600dp: 4 คอลัมน์; Medium 600–839: 8; Expanded ≥840: 12 | column ตาม window size class ของ Material | ตรงกันในหลายแหล่งรอง; Android Developers ยืนยัน breakpoint 600/840 ผ่านแนวคิด window size class |
| margin 16dp (compact) / 24dp (medium+) | Material | หลายแหล่งรองตรงกัน |
| **gutter ขัดกัน:** 8/16/24dp (GitHub สรุป) vs 16/24dp (อีกแหล่ง) | Material | **แหล่งขัดแย้ง** อย่าอ้างตัวเลขเดียว ตรวจกับ spec ทางการ |
| 12 คอลัมน์, gutter 1.5rem (24px) | Bootstrap 5.3 `$grid-columns: 12`, `$grid-gutter-width: 1.5rem` | เอกสารทางการของ Bootstrap (แหล่งปฐมภูมิของ Bootstrap เท่านั้น ไม่ใช่มาตรฐานเว็บ) |
| breakpoint 576/768/992/1200/1400px; container 540/720/960/1140/1320px | Bootstrap 5.3 | เอกสารทางการ Bootstrap |
| line-height ≥ 1.5, ระยะหลังย่อหน้า ≥ 2× font size, letter-spacing ≥ 0.12×, word-spacing ≥ 0.16× | ค่าที่ผู้ใช้อาจ override แล้วเนื้อหาต้องไม่พัง | **WCAG 2.2 SC 1.4.12 (AA)** แหล่งปฐมภูมิ; ผู้เขียนไม่จำเป็นต้องใช้ค่าเหล่านี้เอง |
| reflow ที่ 320 CSS px (= 400% zoom บนจอ 1280) ไม่เลื่อนสองมิติ | SC 1.4.10 (AA) | WCAG ผ่านแหล่งรอง (หน้า Understanding ไม่ได้ดึงมาโดยตรง) |

กฎมือ internal/external ที่พบบ่อย: ระยะในกลุ่มเทียบระยะระหว่างกลุ่มควรต่างกันชัด (มีแหล่งหนึ่งเสนอ 1.5–2×) แต่นี่เป็น **heuristic ของผู้เขียนคนเดียว** ไม่มีงานวิจัยยืนยันตัวคูณ

## วิธีนำไปใช้ใน UI
- ประกาศ spacing เป็น token ครั้งเดียว (CSS custom properties) และใช้เฉพาะ token ไม่เขียน `13px`/`22px` ลอยๆ
- จัดลำดับ 3 ชั้น: ในกลุ่ม (4–8) < ระหว่างกลุ่มใน section (16–24) < ระหว่าง section (32–64) แล้วดูว่าเห็นกลุ่มโดยไม่ต้องมีเส้น
- Heading ชิดเนื้อหาที่มันนำ มากกว่าชิดย่อหน้าก่อนหน้า (NN/g: ระยะแน่นระหว่างหัวข้อกับเนื้อหาคือสัญญาณว่าเกี่ยวกัน)
- Padding ของปุ่ม/ช่อง input ให้อยู่บน scale (เช่น 8×16 หรือ 12×16 ไม่ใช่ 6×10)
- ถ้า padding ใน card = 24 ต้องให้ gap ระหว่าง card ≥ 24
- **Web:** ใช้ `rem` หรือ token ที่อิงฟอนต์ เพื่อให้ขยายตามการตั้งค่าฟอนต์ผู้ใช้; `gap` แทน margin ซ้อนกัน
- **Mobile:** margin ขอบจอ 16 (compact) เป็นจุดเริ่มต้น, เคารพ safe area, ใช้ผลคูณ 4 ของ dp/pt; คอลัมน์ 4 บนจอแคบ
- ปล่อยให้บล็อกยืดดูดซับส่วนที่เหลือบนจอที่ไม่หาร 8 ลงตัว (spec.fm) แทนการบีบ padding ให้ไม่เท่ากัน
- ที่ว่างไม่ใช่ของฟุ่มเฟือย แต่ที่ว่างมากเกินไปจนกลุ่มที่เกี่ยวกันหลุดจากกันก็ผิด (ไม่มีเลข "whitespace เท่าไรดี")

## ตัวอย่างโค้ด
```css
:root {
  --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px;
  --s5: 24px; --s6: 32px; --s7: 48px; --s8: 64px;
}
.card { padding: var(--s4); }            /* internal 16 */
.cards { display: grid; gap: var(--s5); } /* external 24 >= 16 */

/* คอลัมน์ responsive ไม่ต้องใช้ media query (MDN) */
.cards { grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }

/* 12-column แบบ explicit */
.grid12 { display: grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--s5); }
.span-8 { grid-column: span 8; }
.span-4 { grid-column: span 4; }
@media (max-width: 40rem) { .span-8, .span-4 { grid-column: 1 / -1; } }

/* ให้ลูกใช้เส้น track ของแม่ (subgrid) และ gap ถูกสืบทอด */
.item { display: grid; grid-template-rows: subgrid; grid-row: span 3; }
```
หมายเหตุ MDN: `gap` รับความยาว/เปอร์เซ็นต์ ไม่รับหน่วย `fr`; `fr` แบ่งเฉพาะ "พื้นที่ว่างที่เหลือ" ไม่ใช่ทั้งหมด; `auto-fit` ใช้คู่ `minmax()` เพื่อกำหนดความกว้างขั้นต่ำต่อคอลัมน์

## ข้อควรระวังและ myth
- **"ทุกอย่างต้องหารด้วย 8 ลงตัว" เป็น myth.** แหล่งรองหลายแหล่งยอมรับครึ่งขั้น 4 และข้อความ/ไอคอนเป็นข้อยกเว้น เป้าหมายคือความคาดเดาได้ของความสัมพันธ์ระหว่างระยะ ไม่ใช่การบังคับทุกพิกเซล
- **8pt ไม่ใช่มาตรฐานของ Apple หรือ Google อย่างเข้มงวด.** บางแหล่งเขียนว่า "ทั้งสองแนะนำ" แต่ Material 3 ระบุ 4dp base (ผ่านแหล่งรอง) และ spec.fm เองบอกว่า iOS ใช้ soft grid เพราะ element ระบบไม่อยู่บนตารางเสมอ
- **12 คอลัมน์ไม่ใช่กฎ.** เป็นค่าตั้งต้นของ Bootstrap (หารด้วย 2, 3, 4, 6 ลงตัว) ส่วน Material ใช้ 4/8/12 ตามขนาดหน้าต่าง; ถ้าเนื้อหาไม่ต้องการ ใช้ `auto-fit` ได้
- **"internal ≤ external" ใช้ ≤ หรือ <?** แหล่งต่างกัน (≤ ของ Cieden, < ของอีกแหล่ง) ถือเป็น convention; ข้อสำคัญคือกลุ่มต้องแยกได้ด้วยตา ถ้า gap เท่ากับ padding ให้เพิ่ม gap หรือใช้ common region (พื้นหลัง/เส้น)
- ตัวคูณ "1.5–2×" ระหว่างในกลุ่มกับนอกกลุ่ม และตัวเลข "เพิ่ม whitespace 20% ทำให้อ่านดีขึ้น" ยืนยันจากงานวิจัยปฐมภูมิไม่ได้ อย่าอ้างเป็นข้อเท็จจริง
- กล่องที่มี `height` ตายตัวพังเมื่อผู้ใช้ปรับ text spacing (SC 1.4.12) และ Thai ต้องการ line-height มากกว่าละติน (ดู `thai-typography`) ใช้ `min-height`/padding แทน
- ไม่พบแหล่งภาษาไทยที่เป็นต้นฉบับเรื่องนี้ (ผลค้นเป็นภาษาอังกฤษทั้งหมด) จึงไม่มีตัวเลขเฉพาะบริบทไทย

## เกี่ยวข้องกับ
`gestalt-principles`, `visual-hierarchy`, `responsive-layout`, `typography-basics`, `thai-typography`, `fitts-law`, `data-tables-dashboards`

## แหล่งอ้างอิง
เข้าถึงทั้งหมดเมื่อ 2026-12-13
1. W3C. WCAG 2.2 Understanding SC 1.4.12 Text Spacing, 2023. https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html (ปฐมภูมิ)
2. W3C. How to Meet WCAG 2.2 (Quickref, รวม 1.4.10 Reflow), 2023. https://www.w3.org/WAI/WCAG22/quickref/ (ปฐมภูมิ; ตัวเลข 320px ยืนยันผ่านแหล่งรอง)
3. MDN Web Docs. CSS grid layout (Learn web development), Mozilla. https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids
4. MDN Web Docs. Subgrid, Mozilla. https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid
5. Bootstrap. Grid system v5.3, Bootstrap team, 2023. https://getbootstrap.com/docs/5.3/layout/grid/ (ปฐมภูมิของ Bootstrap)
6. Bryn Jackson. The 8-pt grid, spec.fm. https://spec.fm/specifics/8-pt-grid
7. Cieden. Spacing best practices (8pt grid, internal ≤ external rule), Sub-atomic design book. https://cieden.com/book/sub-atomic/spacing/spacing-best-practices
8. Nielsen Norman Group. 5 Principles of Visual Design in UX. https://www.nngroup.com/articles/principles-visual-design/
9. Nielsen Norman Group. Visual Hierarchy in UX: Definition. https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
10. Android Developers. Support different display sizes / window size classes, Google. https://developer.android.com/develop/ui/compose/layouts/adaptive/support-different-display-sizes
11. hamen. material-3-skill: layout-and-responsive.md (สรุป Material 3 columns/margins/gutters), GitHub. https://github.com/hamen/material-3-skill/blob/master/skills/material-3/references/layout-and-responsive.md (แหล่งรอง; ขัดกับแหล่งอื่นเรื่อง gutter)
