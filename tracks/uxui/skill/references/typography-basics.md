# Typography พื้นฐานสำหรับจอ
> body ≥ 16px, line-height ≥ 1.5 (unitless), measure ราว 45–75 ตัวอักษร (ไม่เกิน 80), type scale อัตราส่วนคงที่ 1.2–1.333 ไม่เกิน 5–6 ขนาด, weight ไม่บางเกินไปสำหรับ body, ใช้ฟอนต์น้อยแต่ให้ต่างกันชัด และทุกอย่างต้องปรับตามผู้ใช้ได้ (rem, zoom, text spacing)

## หลักการ
- **ขนาดเริ่มจากค่าของผู้ใช้:** 16px คือค่า default ของเบราว์เซอร์ (Smashing 2011) และ `rem` อิงขนาดของ root element ซึ่งผู้ใช้เปลี่ยนได้ (MDN) ดังนั้นตั้ง `html { font-size: 100% }` แล้วใช้ `rem` ไม่ฝัง px ที่ root (web.dev)
- **ผู้อ่านไม่เท่ากัน:** แสงที่ถึงเรตินาที่อายุ 40 เหลือราวครึ่งหนึ่งของอายุ 20 (Smashing อ้างอิงจากบทความ ไม่ใช่งานวิจัยต้นฉบับ) ODPHP จึงแนะนำ 16px เป็นขั้นต่ำ และ 19px ขึ้นไปสำหรับผู้สูงอายุหรือสายตาไม่ดี
- **Measure (ความยาวบรรทัด):** บรรทัดยาวไป ตาหาจุดเริ่มบรรทัดถัดไปยาก บรรทัดสั้นไป ตากลับบ่อยจนจังหวะอ่านขาด (Baymard) Baymard ใช้ช่วง 50–75 ตัวอักษรรวมช่องว่าง (Emil Ruder เสนอ 50–60) WCAG 1.4.8 (AAA) กำหนดเพดาน 80 (CJK 40)
- **Line-height:** ช่องว่างระหว่างบรรทัดช่วยให้ตามบรรทัดต่อไปได้ ผู้ใช้สายตาเลือนรางและ dyslexia ได้ประโยชน์ (MDN) ใช้ตัวเลขไม่มีหน่วยเพื่อให้สเกลตาม font-size ของแต่ละ element
- **Type scale:** ขนาดที่คูณด้วยอัตราส่วนคงที่ทำให้ลำดับชั้นสม่ำเสมอ แต่เป็นเครื่องมือ ไม่ใช่กฎ Tim Brown ผู้เสนอ modular scale บอกเองว่าปัดค่าหรือออกนอกสเกลได้ (A List Apart)
- **Weight:** น้ำหนักบางมากอ่านยากโดยเฉพาะขนาดเล็กหรือ contrast ต่ำ (Apple HIG) ใช้ Regular/Medium สำหรับ body และ Semibold ขึ้นไปสำหรับเน้นและหัวข้อ
- **จับคู่ฟอนต์:** ต้องมีความต่างที่ชัด (หมวดฟอนต์ น้ำหนัก ขนาด) ไม่ใช่ต่างนิดเดียว (แหล่งรอง: Adobe, Toptal, Smashing จากผลค้นหา)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง / สถานะ |
|---|---|---|
| ขนาด body บนเว็บ | ≥ 16px (12pt) | ODPHP; Smashing 2011 (เห็นด้วยกัน แต่ทั้งสองเป็นแนวปฏิบัติ ไม่ใช่ spec) |
| ขนาด body ผู้สูงอายุ/สายตาไม่ดี | ≥ 19px (14pt) | ODPHP (Smashing ใช้ 19px ในบทความของตัวเอง) |
| iOS body (Dynamic Type default) | 17pt, ขั้นต่ำที่แนะนำ 11pt | Apple HIG (ดูหมายเหตุขัดกัน/ความไม่แน่นอนด้านล่าง) |
| line-height ของ paragraph | ≥ 1.5 | MDN (อ้าง WCAG 1.4.8: "space-and-a-half") |
| line-height ที่ ODPHP แนะนำ | 130–150% | ODPHP (ต่ำกว่า MDN/WCAG ที่ 1.5) |
| ความยาวบรรทัด | 50–75 ตัวอักษร (Baymard), เพดาน 80 (WCAG 1.4.8 AAA), CJK 40 | Baymard, W3C |
| ระยะห่างย่อหน้า (AAA 1.4.8) | ≥ 1.5 เท่าของ line spacing | W3C Understanding 1.4.8 |
| ต้องไม่พังเมื่อผู้ใช้ override (AA 1.4.12) | line-height 1.5, paragraph 2, letter 0.12, word 0.16 เท่าของ font-size | W3C Understanding 1.4.12 |
| ขยายตัวอักษร | ถึง 200% โดยไม่เสียเนื้อหา (1.4.4); fluid type max ≤ 2.5 × min | W3C ผ่าน web.dev |

### Type scale: ฐาน 16px (คำนวณเอง จากสูตร base × ratio^n ตรงกับตัวอย่าง 1.25 ที่พบในผลค้นหา)
| step | 1.2 (minor third) | 1.25 (major third) | 1.333 (perfect fourth) |
|---|---|---|---|
| 0 body | 16 | 16 | 16 |
| +1 | 19.2 | 20 | 21.3 |
| +2 | 23.0 | 25 | 28.4 |
| +3 | 27.6 | 31.25 | 37.9 |
| +4 | 33.2 | 39.06 | 50.5 |
| -1 | 13.3 | 12.8 | 12.0 |
- แหล่งที่ค้นพบสอดคล้องกันที่ค่า ratio (1.2/1.25/1.333) และเสนอตรงกันว่า ratio เล็กเหมาะ UI หนาแน่น ratio ใหญ่เหมาะ editorial/display แต่เป็นคำแนะนำของผู้เขียน ไม่ใช่งานวิจัย
- **ไม่มีแหล่งปฐมภูมิที่ระบุ "ไม่เกิน 5–6 ขนาด"** ใน SKILL.md ให้ถือเป็น heuristic ไม่ใช่ข้อเท็จจริง
- ขนาดเล็กกว่า 16 (caption 12–14px) ใช้ได้กับข้อความรอง แต่ต้องผ่าน contrast 4.5:1 และไม่ใช้กับเนื้อหาหลักที่ต้องอ่านยาว

## วิธีนำไปใช้ใน UI
**Web**
- `html { font-size: 100% }`, body `1rem`, ขนาดอื่นเป็น `rem` จาก scale เดียว
- `line-height: 1.5` ขึ้นไปสำหรับ body (ไทยดู `thai-typography`: 1.6–1.8), หัวข้อ 1.1–1.35 ได้
- กล่องข้อความอ่านยาว `max-width: 65ch` (ค่ากลางของ 50–75) ต้องทดสอบกับฟอนต์จริง เพราะ `ch` คือความกว้างของเลข 0 ในฟอนต์นั้น (MDN) ไม่ใช่ความกว้างตัวอักษรเฉลี่ย
- Fluid type: ผูกกับค่าของผู้ใช้ เช่น `clamp(1em, 17px + 0.24vw, 1.125em)` ห้ามใช้ `vw` ล้วน และ max ≤ 2.5 × min (web.dev)
- ต้องทนต่อ user override ของ 1.4.12: อย่าใช้ `height` ตายตัวกับกล่องข้อความ, อย่าตัดข้อความด้วย `overflow: hidden`
- ใช้ `font-variant-numeric: tabular-nums` กับตัวเลขในตาราง
- จับคู่ฟอนต์: ไม่เกิน 2 family (ODPHP ว่าไม่เกิน 3) ให้ต่างกันชัดที่หมวด/น้ำหนัก หรือใช้ family เดียวหลายน้ำหนัก (superfamily) เป็นค่าเริ่มต้นที่ปลอดภัย
**Mobile**
- iOS ใช้ text styles + Dynamic Type และ `adjustsFontForContentSizeCategory`; ทดสอบที่ขนาดสูงสุดว่า layout ขยายได้ (Apple HIG)
- Android/Flutter ใช้หน่วย sp / ค่า textScaleFactor ตามระบบ ไม่ล็อกขนาด (ไม่ได้ตรวจกับแหล่งปฐมภูมิในรอบนี้ ให้ตรวจ Material 3 ก่อนอ้าง)

## ตัวอย่างโค้ด
```css
:root {
  --step--1: .8rem;   /* 12.8px */
  --step-0: 1rem;     /* 16px   */
  --step-1: 1.25rem;  /* 20px   */
  --step-2: 1.5625rem;/* 25px   */
  --step-3: 1.953rem; /* 31.25px */
}
html { font-size: 100%; }
body { font: 400 var(--step-0)/1.6 system-ui, sans-serif; }
.prose { max-width: 65ch; }
.prose p + p { margin-top: 1em; }
h1 { font-size: clamp(var(--step-2), 1.2rem + 1.5vw, var(--step-3)); line-height: 1.2; }
```

## ข้อควรระวังและ myth
- **"16px ตายตัว":** ไม่ใช่ spec แต่เป็นแนวปฏิบัติที่ตรงกับ default ของเบราว์เซอร์ ความอ่านง่ายขึ้นกับ x-height และฟอนต์ด้วย (ฟอนต์ที่ตัวเล็กอาจต้อง 17–18px) บทความ Smashing ปี 2011 เป็นความเห็นผู้เขียน ตัวเลขประชากรสายตาบกพร่องเป็นของสหรัฐฯ
- **"1.5 คือ default ที่ WCAG บังคับ":** ผิด 1.4.12 (AA) บังคับให้เนื้อหา**ไม่พัง**เมื่อผู้ใช้ตั้งค่า 1.5/2/0.12/0.16 เอง ไม่ได้บังคับให้ต้องตั้งค่าเหล่านั้นเป็น default (W3C) ส่วน 1.4.8 (AAA) ให้ผู้ใช้ปรับได้ ไม่ได้บังคับค่าที่ผู้เขียน
- **ข้อขัดกันของแหล่ง:** ODPHP แนะนำ line-height 130–150% แต่ MDN/WCAG 1.4.8 ใช้ ≥ 1.5 และ Thai ต้องสูงกว่านั้น ให้ใช้ 1.5 เป็นขั้นต่ำของ body
- **Measure 45–75:** ช่วง 45 มักถูกอ้างกันต่อๆ ไป แต่แหล่งที่ตรวจได้ใช้ 50–75 (Baymard) และ 80 (WCAG) สำหรับภาษาที่มีช่องว่างระหว่างคำ ตัวเลขนี้**ใช้กับภาษาไทยตรงๆ ไม่ได้** เพราะไทยไม่เว้นวรรคระหว่างคำและไม่มีแหล่งปฐมภูมิที่พบ ให้ทดสอบด้วยข้อความจริง
- **Type scale ไม่ใช่สูตรศักดิ์สิทธิ์:** อัตราส่วนตามดนตรี (minor third ฯลฯ) เป็นที่มาเชิงสุนทรียะ ไม่มีงานวิจัยว่าอัตราส่วนใดอ่านง่ายกว่า (Brown เอง)
- **Serif vs sans:** ODPHP บอกว่างานวิจัยไม่ชัด (inconclusive) แต่ยังแนะนำ sans บนเว็บ อย่าอ้างว่า sans อ่านง่ายกว่าเป็นข้อเท็จจริง
- **ข้อมูล Apple HIG:** ค่า 17pt / 11pt / รายชื่อ text style ได้มาจากการสรุปของเครื่องมือดึงหน้าเว็บที่ยืนยันว่าเนื้อหาที่ได้ไม่ครบ ควรตรวจกับหน้า HIG จริงก่อนอ้างตัวเลข
- **Material 3 type scale:** ดึงหน้าแล้วไม่ได้ตัวเลข ยังไม่ได้ยืนยัน

## เกี่ยวข้องกับ
`thai-typography` (line-height และฟอนต์ไทย), `contrast-wcag` (ข้อความรองต้อง 4.5:1), `visual-hierarchy` (ขนาด/น้ำหนักสร้างลำดับ), `spacing-grid`, `responsive-layout`

## แหล่งอ้างอิง (เข้าถึงทั้งหมดเมื่อ 2026-12-13)
1. W3C WAI. Understanding SC 1.4.12 Text Spacing (WCAG 2.2). https://www.w3.org/WAI/WCAG22/Understanding/text-spacing (ปฐมภูมิ)
2. W3C WAI. Understanding SC 1.4.8 Visual Presentation (WCAG 2.2). https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation (ปฐมภูมิ)
3. MDN Web Docs. line-height. https://developer.mozilla.org/en-US/docs/Web/CSS/line-height
4. MDN Web Docs. CSS length (ch, rem). https://developer.mozilla.org/en-US/docs/Web/CSS/length
5. web.dev (Google). Fluid and responsive type in Baseline. https://web.dev/articles/baseline-in-action-fluid-type
6. Baymard Institute. Readability: the optimal line length. https://baymard.com/blog/line-length-readability
7. ODPHP (U.S. HHS). Health Literacy Online 5.3: Use a readable font that's at least 16 pixels. https://odphp.health.gov/healthliteracyonline/design-easy-scanning/use-readable-font-thats-least-16-pixels
8. Smashing Magazine, Oliver Reichenstein/Smashing editors. 16 Pixels Font Size: For Body Copy. 2011. https://www.smashingmagazine.com/2011/10/07/16-pixels-body-copy-anything-less-costly-mistake/
9. A List Apart, Tim Brown. More Meaningful Typography. https://alistapart.com/article/more-meaningful-typography/
10. Apple. Human Interface Guidelines: Typography. https://developer.apple.com/design/human-interface-guidelines/typography (ตัวเลขยังไม่ยืนยันครบ)
11. Made Good Designs. Thai Font Pairings: Google Fonts Duos for Looped and Loopless Thai. https://madegooddesigns.com/?p=192327 (แหล่งรอง ภาษาไทย/บริบทไทย)
