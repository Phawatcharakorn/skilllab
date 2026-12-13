# Accessibility พื้นฐาน (WCAG 2.2)
> ใช้ HTML ที่มีความหมายก่อน (native element) แล้วให้คีย์บอร์ดใช้ได้ทั้งหน้า เห็น focus ตลอด เป้ากด ≥ 24×24 CSS px (WCAG AA) และมี alt/ชื่อให้ทุกสิ่งที่สื่อความหมาย ARIA เป็นตัวสุดท้าย ไม่ใช่ตัวแรก

## หลักการ
- **POUR** คือ 4 หลักการของ WCAG: Perceivable (รับรู้ได้), Operable (ใช้งานได้), Understandable (เข้าใจได้), Robust (รองรับ assistive technology และเครื่องมือในอนาคต) (W3C WAI; MDN) ใช้เป็นกรอบคิดตอนตรวจงาน ไม่ใช่รายการตรวจ: ตัวตัดสินจริงคือ success criterion (SC) แต่ละข้อ
- WCAG 2.2 เป็น W3C Recommendation เมื่อ **5 ตุลาคม 2023** เพิ่ม 9 SC ใหม่ และ**ลบ 4.1.1 Parsing** ที่เหลือเหมือน 2.1 (W3C "What's New in WCAG 2.2")
- ระดับ A/AA/AAA: โปรเจกต์ส่วนใหญ่ตั้งเป้า **AA** (A ต้องผ่านก่อน) AAA เป็นเป้าเสริมรายข้อ ไม่ใช่เป้าทั้งหน้า
- **เรียงความสำคัญของเครื่องมือ:** semantic HTML → CSS สำหรับ state/focus → ARIA เฉพาะที่ HTML ทำไม่ได้ เพราะ "A role is a promise": ใส่ role แล้วต้องเขียน keyboard/focus ให้ครบเอง ARIA ไม่เพิ่ม behavior ให้ (ARIA APG)
- **ARIA rule ข้อ 1** (W3C Using ARIA): ถ้ามี native element/attribute ที่มี semantics และ behavior ที่ต้องการอยู่แล้ว ให้ใช้ตัวนั้น อย่าเอา `<div>` มาใส่ `role` ข้ออื่นที่ spec เก็บไว้: อย่าเปลี่ยน native semantics โดยไม่จำเป็น, ARIA control ต้องใช้คีย์บอร์ดได้, ห้ามใส่ `role="presentation"`/`aria-hidden="true"` บนของที่ focus ได้
- เครื่องมืออัตโนมัติจับได้เพียงบางส่วน (contrast, alt หาย, label หาย) ส่วนลำดับ focus, ความเหมาะสมของ alt, ชื่อที่สื่อความ ต้องตรวจด้วยมือและใช้คีย์บอร์ดจริง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | เกณฑ์ | ระดับ | แหล่ง |
|---|---|---|---|
| 2.1.1 Keyboard | ทุกฟังก์ชันทำได้ด้วยคีย์บอร์ด (ยกเว้นงานที่ต้องใช้เส้นทางการเคลื่อนไหว เช่น วาดอิสระ) | A | W3C |
| 2.4.7 Focus Visible | มีโหมดที่เห็น keyboard focus indicator; spec ไม่กำหนดหน้าตา; indicator เป็น non-text จึงโดน 1.4.11 (≥ 3:1) ด้วย | AA | W3C |
| 2.4.11 Focus Not Obscured (Minimum) | ของที่ได้ focus ต้อง**ไม่ถูกบังหมด**โดยเนื้อหาที่ผู้เขียนสร้าง (sticky header/footer, non-modal dialog) บังบางส่วนได้ | AA | W3C |
| 2.4.12 Focus Not Obscured (Enhanced) | ห้ามบังแม้แต่ส่วนเดียว | AAA | W3C |
| 2.4.13 Focus Appearance | indicator พื้นที่ ≥ เส้นรอบวงหนา 2 CSS px ของ component และ contrast ก่อน/หลัง focus ≥ 3:1 | AAA | W3C |
| 2.5.8 Target Size (Minimum) | เป้าที่ใช้ pointer ≥ **24×24 CSS px** (สี่เหลี่ยม 24×24 วางในเป้าได้) | AA | W3C |
| 1.4.11 Non-text Contrast | ขอบ control, focus indicator, icon ที่จำเป็น ≥ 3:1 | AA | W3C |
| `tabindex` | `0` = เข้าลำดับ tab ตามตำแหน่ง DOM, `-1` = focus ด้วย JS ได้แต่ไม่อยู่ใน tab, **หลีกเลี่ยงค่าบวก** | | web.dev |
| ขนาดสัมผัส Apple | 44×44 pt (ดู `fitts-law` ไม่ได้ตรวจซ้ำจากหน้า HIG ในรอบนี้) | | อ้างจาก `fitts-law.md` |

**ข้อควรจำเรื่องหมายเลข:** ในสเปก 2.2 ฉบับสุดท้าย **2.4.11 คือ Focus Not Obscured (Minimum) ไม่ใช่ Focus Appearance** (Focus Appearance คือ 2.4.13, AAA) ร่างเก่าเคยใช้เลข 2.4.11 กับ Focus Appearance จึงมีบทความเก่าและแหล่งรองที่เขียนสับสนอยู่ ให้ยึดเลขจาก W3C

### Target size 2.5.8: ข้อยกเว้น (W3C)
1. **Spacing:** เป้าเล็กกว่า 24px ผ่านได้ถ้าวงกลมเส้นผ่านศูนย์กลาง 24px ที่จุดกึ่งกลางเป้า ไม่ทับเป้าอื่น (หรือวงของเป้าเล็กอื่น)
2. **Equivalent:** มี control อื่นในหน้าที่ทำหน้าที่เดียวกันและผ่านเกณฑ์
3. **Inline:** อยู่ในประโยค/ถูกจำกัดด้วย line-height เช่นลิงก์ในย่อหน้า
4. **User agent control:** browser กำหนดขนาดและผู้เขียนไม่ได้แก้
5. **Essential:** ขนาดเป็นส่วนของข้อมูล เช่น หมุดแผนที่หนาแน่น
- zoom ใช้แก้ไม่ได้ เพราะวัดเป็น CSS px
- **แหล่งไม่ขัดกัน แต่คนละเกณฑ์:** 24px = ขั้นต่ำ AA ของ WCAG ส่วน 44 pt (Apple) / 48 dp (Material) = คำแนะนำของแพลตฟอร์ม ให้ตั้งเป้า 44 บนจอสัมผัส ตามที่ SKILL.md ข้อ 1

### สถิติบริบท (WebAIM Million, หน้าแรก 1,000,000 เว็บ)
| ปัญหา | 2025 | 2026 |
|---|---|---|
| ข้อความ contrast ต่ำ | 79.1% | 83.9% |
| รูปไม่มี alt | 55.5% | 53.1% |
| ช่องฟอร์มไม่มี label | 48.2% | 51.0% |
| ลิงก์ว่าง (ไม่มีชื่อ) | 45.4% | 46.3% |
| ปุ่มว่าง | 29.6% | 30.6% |
| ไม่ระบุภาษาเอกสาร | 15.8% | 13.5% |
- เพจที่ใช้ ARIA: 79.4% (2025) → 82.7% (2026); เฉลี่ย error ของเพจที่มี ARIA **59.1 vs 42** ที่ไม่มี (2026), 57 vs 27 (2025) WebAIM เตือนว่านี่ไม่ได้แปลว่า ARIA ทำให้เกิด error (สัมพันธ์ ไม่ใช่เหตุและผล) แต่ตรงกับหลัก "ใช้ ARIA ให้น้อยและถูก"
- ตัวเลข 2025 กับ 2026 มาจากตารางเดียวบนหน้า WebAIM ที่อัปเดตแล้ว; แหล่งรองบางแห่งอ้างตัวเลขของปีอื่นปนกัน ให้ใช้หน้า WebAIM เป็นหลัก

## วิธีนำไปใช้ใน UI
**Web**
1. **Semantic HTML:** `button` (action), `a href` (ไปที่อื่น), `label for`, `nav`/`main`/`header`/`footer`, heading `h1–h6` เรียงตามโครงเนื้อหา (ไม่ข้ามระดับเพื่อให้ตัวใหญ่ ใช้ CSS ปรับขนาดแทน), `ul/ol` สำหรับรายการ, `table` สำหรับข้อมูลตาราง, ตั้ง `lang` (ไทย `lang="th"`)
2. **คีย์บอร์ด (2.1.1):** ลอง Tab/Shift+Tab/Enter/Space/Esc ทั้งหน้าโดยไม่จับเมาส์ ลำดับ focus ตาม DOM ต้องตรงกับลำดับที่เห็น (web.dev) อย่าใช้ `tabindex` บวก, อย่าเปลี่ยนลำดับภาพด้วย CSS `order`/`flex-direction: row-reverse` โดยไม่ปรับ DOM
3. **Skip link:** ลิงก์ "ข้ามไปเนื้อหาหลัก" เป็น focusable ตัวแรก (web.dev)
4. **Focus visible (2.4.7):** ใช้ `:focus-visible` แต่งหน้าตา (browser ตัดสินเองว่าเมื่อไหร่ต้องโชว์: คลิกเมาส์บนปุ่มมักไม่โชว์ แต่คีย์บอร์ดโชว์เสมอ, Baseline widely available ตั้งแต่ มี.ค. 2022 ตาม MDN) ห้าม `outline: none` เฉยๆ ถ้าจะลบต้องมีของใหม่แทน ring ≥ 3:1 กับสีที่ติดกัน (1.4.11)
5. **ไม่ให้ focus ถูกบัง (2.4.11):** มี sticky header/footer ให้ตั้ง `scroll-padding-top/bottom` ≥ ความสูงของแถบ (W3C technique C43); banner/cookie bar ที่ลอยทับ ต้องไม่บังช่องที่ focus อยู่
6. **Target size (2.5.8):** ตั้ง `min-width/min-height: 24px` เป็นขั้นต่ำบน desktop และ 44px บนจอสัมผัส ขยายพื้นที่กดด้วย padding หรือ `::after` ไม่ใช่ขยาย icon
7. **Alt text:** ตัดสินจากหน้าที่ของรูปในบริบท ไม่ใช่เนื้อรูป (decision tree ของ W3C)
   | ชนิดรูป | alt |
   |---|---|
   | ตกแต่ง/ไม่ได้สื่อ | `alt=""` (ต้องมี attribute แต่ว่าง) |
   | ให้ข้อมูล | คำไม่กี่คำที่ให้ความหมายเทียบเท่า ในบริบทนั้น |
   | ฟังก์ชัน (รูปในลิงก์/ปุ่ม) | บอกปลายทางหรือการกระทำ ไม่ใช่รูปร่าง ("ค้นหา" ไม่ใช่ "แว่นขยาย") |
   | รูปที่เป็นข้อความ | ใส่ข้อความนั้นทั้งหมด ถ้าไม่มีที่อื่น; ถ้ามีข้อความเดียวกันอยู่ใกล้ๆ ใช้ `alt=""` |
   | ซับซ้อน (กราฟ, แผนภาพ) | alt สั้นบอกภาพรวม + คำอธิบาย/ตารางข้อมูลเต็มในหน้า |
8. **ชื่อของ control:** ปุ่ม icon ล้วนต้องมี accessible name (`aria-label` หรือข้อความที่ซ่อนด้วย visually-hidden class) ลิงก์/ปุ่มห้ามว่าง ช่องฟอร์มต้องมี `<label>` (ข้อผิดพลาดยอดนิยมใน WebAIM ด้านบน)
9. **ARIA:** ถาม 3 ข้อก่อนเขียน `role`/`aria-*`: (ก) มี element native ไหม (ข) ฉันจะเขียน keyboard + focus ให้ครบตาม ARIA APG pattern ไหม (ค) ทดสอบกับ screen reader แล้วไหม ถ้าตอบไม่ได้ทั้งสามข้อ ให้ใช้ native

**Mobile**
- เกณฑ์ WCAG ใช้กับเว็บบนมือถือเหมือนกัน (ผ่าน touch + VoiceOver/TalkBack) native app ให้ใช้ label ของระบบ (`accessibilityLabel`, `contentDescription`), รองรับ Dynamic Type/ขนาดตัวอักษรของระบบ, เป้า ≥ 44 pt/48 dp และให้ทุก action ทำได้ด้วย switch/voice control (สรุปจากแนวปฏิบัติทั่วไปของ Apple; ไม่ได้ตรวจเนื้อหาหน้า HIG โดยตรงในรอบนี้)

## ตัวอย่างโค้ด
```html
<!-- ผิด: div ปลอมเป็นปุ่ม ต้องเขียน key/focus/role เองทั้งหมด -->
<div class="btn" onclick="save()">บันทึก</div>

<!-- ถูก: native ได้ keyboard, focus, role, Enter/Space ฟรี -->
<button type="button" class="btn">บันทึกการเปลี่ยนแปลง</button>

<!-- ปุ่ม icon: ชื่อต้องมี, icon เป็นของตกแต่ง -->
<button type="button" aria-label="ปิดหน้าต่าง">
  <svg aria-hidden="true" focusable="false">...</svg>
</button>

<!-- รูปในลิงก์: alt บอกปลายทาง -->
<a href="/"><img src="logo.svg" alt="SkillLab หน้าแรก"></a>
<img src="divider.svg" alt="">
```
```css
/* ปุ่ม/ลิงก์ที่กดได้: ขั้นต่ำ 24 (AA) ยก 44 บนจอสัมผัส */
.icon-btn { min-width: 24px; min-height: 24px; padding: 8px; }
@media (any-pointer: coarse) { .icon-btn { min-width: 44px; min-height: 44px; } }

/* focus ที่เห็นชัด (≥ 3:1) ไม่ใช่ outline:none เปล่าๆ */
:focus-visible { outline: 3px solid #0b57d0; outline-offset: 2px; }

/* sticky header ไม่บัง focus (C43) */
html { scroll-padding-top: 72px; }

.visually-hidden {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
```
(ค่า #0b57d0 บนขาว = 6.39:1 ตาม `contrast-wcag.md`)

## ข้อควรระวังและ myth
- **"ใส่ ARIA เยอะๆ ยิ่งเข้าถึงง่าย":** ตรงข้าม: "No ARIA is better than bad ARIA" (APG) และเพจที่มี ARIA มี error เฉลี่ยมากกว่า (WebAIM; สัมพันธ์ ไม่ใช่เหตุและผล) เช่น `role="menu"` พบใน 5.7% ของเพจ และ 22% ของกลุ่มนั้นสร้างอุปสรรค (WebAIM 2026)
- **"`aria-label` ทำให้ div กดได้":** ไม่ ARIA ไม่ให้ behavior (APG)
- **"alt ยาวๆ ดีกว่า / ใส่คีย์เวิร์ดช่วย SEO":** WebAIM แนะนำสั้น (มักไม่กี่คำ) และไม่ใส่ข้อมูลเกินรูป; ไม่มีเลขจำกัด 125 ตัวอักษรใน WebAIM (อย่าอ้างเป็นกฎ) อย่าขึ้นต้น "รูปของ…"
- **"รูปตกแต่งไม่ต้องใส่ alt เลย":** ต้องใส่เป็น `alt=""` ถ้าไม่มี attribute screen reader อาจอ่านชื่อไฟล์
- **"`outline: none` ได้ถ้าเราชอบ":** ได้เฉพาะเมื่อมี focus indicator ใหม่ที่เห็น ≥ 3:1 (MDN, web.dev)
- **"focus ring โผล่ตอนคลิกน่ารำคาญ ใช้ `:focus {outline:none}`":** ใช้ `:focus-visible` แทน ได้ผลลัพธ์ที่ต้องการโดยไม่ทิ้งคนใช้คีย์บอร์ด
- **"24px ผ่าน AA แล้วพอ":** เป็นขั้นต่ำทางกฎหมาย/มาตรฐาน ไม่ใช่เป้าที่ใช้งานง่าย บนจอสัมผัสตั้ง 44
- **"ผ่านเครื่องมืออัตโนมัติ = เข้าถึงได้":** ไม่ ต้องทดสอบคีย์บอร์ดและ screen reader เอง
- **WCAG เวอร์ชันของไทย:** มาตรฐานเว็บไซต์ภาครัฐของ DGA ที่ค้นเจอสรุปว่าใช้ WCAG **2.1** (ผลค้นหา ไม่ได้อ่านฉบับเต็มได้ เพราะไฟล์ PDF แปลงข้อความไม่ได้) ขณะที่แนวปฏิบัติของบางมหาวิทยาลัยอ้าง 2.2 → ยืนยันเวอร์ชันและระดับที่บังคับไม่ได้ ให้ตรวจประกาศล่าสุดก่อนอ้าง ถ้าเขียนตาม 2.2 AA ก็ครอบคลุม 2.1 AA อยู่แล้ว (2.2 เพิ่ม ลบแค่ 4.1.1)
- **ข้อจำกัดของโน้ตนี้:** ไม่ได้อ่านเต็ม NN/g (หน้าที่ลองเปิด 404), HIG ของ Apple เปิดอ่านไม่ได้, ข้อความ spec 2.5.8 ตรวจจากหน้า Understanding ไม่ใช่ normative text เต็ม, ไม่ครอบคลุม screen reader testing, ARIA live region, modal/dialog focus management (ดู `states-feedback`)

## เกี่ยวข้องกับ
`contrast-wcag`, `color-blindness`, `fitts-law`, `states-feedback`, `form-design`, `validation-errors`, `buttons-ctas`, `microinteractions-motion`, `thai-typography` (lang, 1.4.12), `responsive-layout` (reflow, zoom)

## แหล่งอ้างอิง
1. W3C WAI, "Understanding SC 2.5.8 Target Size (Minimum) (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (ปฐมภูมิ) เข้าถึง 2026-12-13
2. W3C WAI, "Understanding SC 2.4.11 Focus Not Obscured (Minimum)", https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html (ปฐมภูมิ) เข้าถึง 2026-12-13
3. W3C WAI, "Understanding SC 2.4.12 Focus Not Obscured (Enhanced)", https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html (ปฐมภูมิ) เข้าถึง 2026-12-13
4. W3C WAI, "Understanding SC 2.4.7 Focus Visible", https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html (ปฐมภูมิ) เข้าถึง 2026-12-13
5. W3C WAI, "Understanding SC 2.4.13 Focus Appearance", https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html (ปฐมภูมิ) เข้าถึง 2026-12-13
6. W3C WAI, "What's New in WCAG 2.2", https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ (ปฐมภูมิ) เข้าถึง 2026-12-13
7. W3C, "Web Content Accessibility Guidelines (WCAG) 2.2" (Recommendation 5 ต.ค. 2023), https://www.w3.org/TR/WCAG22/ (ปฐมภูมิ; อ่านส่วนต้นของเอกสาร) เข้าถึง 2026-12-13
8. W3C, "Using ARIA", https://www.w3.org/TR/using-aria/ (ปฐมภูมิ) เข้าถึง 2026-12-13
9. W3C WAI, "ARIA Authoring Practices Guide: Read Me First", https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (ปฐมภูมิ) เข้าถึง 2026-12-13
10. W3C WAI, "Images Tutorial: Decision Tree", https://www.w3.org/WAI/tutorials/images/decision-tree/ (ปฐมภูมิ) เข้าถึง 2026-12-13
11. W3C WAI, "Understanding SC 2.1.1 Keyboard", https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html (ปฐมภูมิ) เข้าถึง 2026-12-13
12. W3C WAI, "Accessibility Principles", https://www.w3.org/WAI/fundamentals/accessibility-principles/ เข้าถึง 2026-12-13
13. WebAIM, "Alternative Text", https://webaim.org/techniques/alttext/ เข้าถึง 2026-12-13
14. WebAIM, "The WebAIM Million" (2025 และ 2026), https://webaim.org/projects/million/ เข้าถึง 2026-12-13
15. MDN, "Understanding WCAG: Perceivable", https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable เข้าถึง 2026-12-13
16. MDN, ":focus-visible", https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible เข้าถึง 2026-12-13
17. web.dev Learn Accessibility, "Focus", https://web.dev/learn/accessibility/focus เข้าถึง 2026-12-13
18. Thai PBS, "ทำความรู้จัก และเปิดเบื้องหลังงานประกาศรางวัล เว็บไซต์ที่ทุกคนเข้าถึงได้ตามมาตรฐาน WCAG" (สดช.), https://www.thaipbs.or.th/now/content/563212 (แหล่งไทย; ไม่ระบุเวอร์ชัน/ระดับ WCAG) เข้าถึง 2026-12-13
