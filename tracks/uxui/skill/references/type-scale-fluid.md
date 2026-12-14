# Type scale และ fluid typography
> type scale คือชุดขนาดที่คูณด้วยอัตราส่วนคงที่ ส่วน fluid type คือให้แต่ละ step ขยับต่อเนื่องระหว่างจอเล็ก-จอใหญ่ด้วย `clamp()` แต่ต้องใช้ `rem` เป็นขอบและให้ส่วน `vw` เล็ก เพื่อไม่ให้ผู้ใช้ซูมแล้วตัวอักษรไม่โต (WCAG 1.4.4)

โน้ตนี้ต่อยอดจาก `typography-basics.md` (ตารางขนาดฐาน 16px, ratio 1.2/1.25/1.333 อยู่ที่นั่นแล้ว ไม่เขียนซ้ำ) และ `responsive-layout.md` (สูตร clamp ฉบับย่อ) เน้นส่วนที่ยังขาด: fluid scale ทั้งชุด, ที่มาของตัวเลขใน `clamp()`, variable fonts, ตัวเลขในตาราง, ข้อมูลมือถือ

## หลักการ
1. **Modular scale:** ขนาด step n = base × ratio^n (CSS ไม่มีฟังก์ชันยกกำลัง จึงต้องคำนวณล่วงหน้าหรือใช้ generator เช่น Utopia) ประโยชน์คือทีมใช้คำศัพท์เดียวกัน (`step-0`, `step-1`) แทนการเลือกขนาดตามความรู้สึกทีละจุด
2. **ratio ต้องเข้ากับความหนาแน่น:** ratio เล็ก (1.2) เหมาะ UI หนาแน่น/แอปข้อมูล ratio ใหญ่ (1.333+) เหมาะหน้าบรรณาธิการ/landing ที่อยากให้หัวข้อเด่น ratio ที่ไม่ใช่ "สูตรศักดิ์สิทธิ์" ชื่อตามดนตรีเป็นแค่ชื่อเรียก
3. **Fluid type = interpolate เชิงเส้น:** ขนาดเปลี่ยนตามความกว้าง viewport ระหว่างจุดต่ำ (x₁,y₁) กับจุดสูง (x₂,y₂) นอกช่วงนั้นถูก clamp ไว้ ไม่มี "กระโดด" ที่ breakpoint
4. **Fluid scale แบบ Utopia:** ให้ scale จอเล็กกับจอใหญ่ใช้ ratio ต่างกันได้ (ตัวอย่างของผู้เขียน: ฐาน 17px→20px, ratio 1.2→1.333, viewport 320→1500) แล้ว interpolate ทุก step แยกกัน ผลคือหัวข้อโตเร็วกว่า body (step 2: 24.5px→35.4px ตามที่บทความคำนวณ ส่วน body โต 17→20)
5. **ต้องเคารพการตั้งค่าของผู้ใช้:** ขอบ min/max เป็น `rem`/`em` และ viewport term ต้องเล็ก เพราะ `vw` ไม่ขยายตามการซูมตัวอักษรของเบราว์เซอร์

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | ตัวเลข | แหล่ง |
|---|---|---|
| ตัวอย่าง step 0 fluid จาก 1rem@320px ถึง 2rem@1440px | `clamp(1rem, 0.7143rem + 1.4286vw, 2rem)` | Utopia (ตรวจเองด้วยสูตร ตรงกัน) |
| ตัวอย่าง h1 36px@600 → 52px@1400 | `clamp(2.25rem, 2vw + 1.5rem, 3.25rem)` | Smashing (Bece 2022); ตรวจเอง: 600×2%+24=36, 1400×2%+24=52 |
| ตัวอย่าง body fluid เล็กน้อย | `clamp(1em, 17px + 0.24vw, 1.125em)` (17→~20px) | web.dev |
| เพดาน/พื้นของ clamp เพื่อไม่ตกการซูม | web.dev: max ≤ 2.5 × min; MDN: ขอบเป็นหน่วยสัมพัทธ์และทดสอบซูมให้ได้ 200% | web.dev, MDN, WCAG 1.4.4 |
| ผลของ vw ต่อการซูม | `calc(17px + 2.5vw)`: ซูม 500% ที่ viewport 2040px ได้ขยายจริงเพียง ~200% | web.dev |
| การซูมที่ต้องรองรับ | 200% ไม่เสียเนื้อหา/ฟังก์ชัน (AA) โดย F94 = ล้มเหลวถ้าใช้หน่วย viewport ผิดวิธีกับตัวอักษร | W3C Understanding 1.4.4 |
| จำนวน step ที่พอเพียง | ไม่มีตัวเลขจากแหล่งปฐมภูมิ (heuristic: 5–7 step; ดู `typography-basics.md`) | ไม่ได้ยืนยัน |

### สูตรหา clamp() (ตรงกัน 2 แหล่ง)
```
slope  = (maxSize − minSize) / (maxWidth − minWidth)      # Utopia
yInter = −minWidth × slope + minSize                      # หน่วย px แล้วหาร 16 เป็น rem
font-size: clamp(minSize, yInter + slope × 100vw, maxSize)
```
สูตรของ Smashing ให้ผลเดียวกัน (v = 100·(y₂−y₁)/(x₂−x₁), r = (x₁y₂−x₂y₁)/(x₁−x₂)) เช่น 16px@320 → 32px@1440: slope = 1.4286vw, intercept = 11.43px = 0.7143rem

## วิธีนำไปใช้ใน UI
**Web**
- ตั้ง scale เป็น custom properties 1 ชุด (`--step--1 … --step-5`) แล้วทุกขนาดอ้างจากชุดนี้ ห้ามเขียน `font-size` ลอยๆ
- **fluid เฉพาะที่ได้ประโยชน์:** หัวข้อใหญ่/display ที่ min กับ max ต่างกันมาก ส่วน body ต่างกันแค่ 1–3px (Smashing บอกว่าได้ประโยชน์น้อย) จะ fix ที่ `1rem` หรือใช้ช่วงแคบก็ได้
- ขอบ min/max เป็น `rem` ทั้งคู่ viewport term เล็ก และ **ทดสอบซูม 200% + ตั้ง font size เบราว์เซอร์เป็น "large"** ว่าข้อความไม่ล้น/ไม่ถูกตัด
- ถ้าซูมแล้วไม่โตพอ ให้ลดสัดส่วน `vw` หรือถอยไปใช้ breakpoint (Smashing: อย่าพึ่ง JavaScript ตรวจ zoom เพราะ Visual Viewport scale ไม่น่าเชื่อถือ)
- ใส่ `font-size` ธรรมดาก่อนบรรทัด `clamp()` เป็น fallback (เบราว์เซอร์ที่ไม่รองรับจะทิ้งทั้ง declaration)
- elements ที่ต้องโตไปด้วยกัน (หัวข้อ + spacing) ใช้ v และ r ชุดเดียวกัน ไม่งั้น scale จะเพี้ยนห่างกัน
- **line-height และ measure ต้องตามด้วย:** หัวข้อใหญ่ใช้ line-height ต่ำกว่า body (1.1–1.3) ภาษาไทยห้ามต่ำจนวรรณยุกต์ชน (`thai-typography.md`); `max-width: 65ch` ใช้หน่วยที่อิงฟอนต์จึงขยายตามไปเอง
- **Container-based:** ถ้าใช้ component ในหลาย layout สามารถใช้ `cqi` แทน `vw` ได้ (ไม่ได้ค้นยืนยันในรอบนี้ ให้ตรวจ browser support ก่อน)

**Mobile**
- iOS: ใช้ text styles + Dynamic Type ไม่ต้อง fluid เอง ค่าที่ Apple ใช้ที่ Large (จาก fetch ซึ่งสรุปจากความรู้ ไม่ใช่ข้อความหน้า HIG; **ยังไม่ยืนยัน**): Large Title 34, Title 1 28, Title 2 22, Title 3 20, Body/Headline 17, Callout 16, Subheadline 15, Footnote 13, Caption 12/11
- Android/Material 3: scale เป็น role (Display/Headline/Title/Body/Label) หน่วย sp ตัวเลขที่ยืนยันจากเอกสาร Compose: displayLarge 57/64; Body Large 16, Label Small 11 (line-height อื่นยังไม่ยืนยัน) ใช้ sp เพื่อตามการตั้งค่าระบบ
- มือถือไม่ใช้ `clamp` แต่ใช้ระบบ scale ของ OS แทน; ทดสอบที่ขนาดตัวอักษรสูงสุดของระบบ

### Variable fonts
- ไฟล์เดียวมีแกนต่อเนื่อง; registered axes ทั้ง 5 (MDN): `wght` 1–1000, `wdth` (ปกติ 75–125%), `ital` 0–1, `slnt` −90–90°, `opsz` (เช่น 8–144)
- ใช้ property มาตรฐานก่อน (`font-weight`, `font-stretch`, `font-style`, `font-optical-sizing`) ใช้ `font-variation-settings` เฉพาะ custom axis (ตัวพิมพ์ใหญ่ เช่น `"GRAD"`) และต้องใส่ทุกแกนในประกาศเดียวกัน (ใช้ CSS variables ช่วย)
- `@font-face` ต้องระบุช่วง: `font-weight: 125 950; font-stretch: 75% 125%;` ไม่ใส่ช่วงเบราว์เซอร์จะ clamp ค่าตามที่ประกาศ
- **ขนาดไฟล์:** ไฟล์ variable ใหญ่กว่า static 1 ไฟล์ แต่ MDN ว่าโดยทั่วไปใกล้เคียงชุด 4 ไฟล์ (regular/italic/bold/bold italic) ที่ body ใช้ คุ้มเมื่อใช้ ≥ 3–4 weight หรือใช้ axis อื่น; ถ้าใช้ weight เดียว static เล็กกว่าได้ (ข้อสรุปนี้เป็นการตีความ)
- ประโยชน์ต่อ fluid type: ปรับ `wght` ตามขนาด (หัวข้อใหญ่ใช้เส้นบางลงได้) และ `opsz` ตามขนาดอัตโนมัติด้วย `font-optical-sizing: auto`
- **ฟอนต์ไทย:** Noto Sans Thai เป็น variable มีแกน `wght` 100–900 และ `wdth` (Fontsource); Anuphan มีแกน `wght` เดียว (Fontsource ระบุช่วง 100–700 แหล่งรองให้ตรวจที่ Google Fonts ก่อนใช้) ตรวจเสมอว่าฟอนต์ที่เลือกมี glyph ไทยใน variable file จริง (หลายฟอนต์มีแกนเฉพาะละติน)

### ตัวเลขในตาราง
- `font-variant-numeric: tabular-nums` (OpenType `tnum`) ให้ทุกหลักกว้างเท่ากัน คอลัมน์จึงตรงกัน ต้องมี feature นี้ในฟอนต์ ถ้าไม่มีจะไม่เห็นผล ตรวจด้วยการเทียบ `1111` กับ `0000`
- ค่าอื่น: `proportional-nums` (ค่าเริ่มต้นของหลายฟอนต์), `lining-nums`/`oldstyle-nums` (ชุดนี้สลับกันไม่ได้พร้อมกัน), `slashed-zero` แยก 0 จาก O (เหมาะ ID/โค้ด)
- ใช้กับตัวเลขที่เปลี่ยนค่า (ตัวนับ, ราคา, timer) เพื่อกันตัวเลขขยับกว้างแคบ และชิดขวาในตารางเชิงปริมาณ (`data-tables-dashboards.md`)
- เลขไทย (๑๒๓) ตรวจว่าฟอนต์มี `tnum` ของชุดนั้นหรือไม่ (ไม่ได้ตรวจในรอบนี้)

## ตัวอย่างโค้ด
```css
:root {
  /* 16px@320 -> 18px@1280 : body เปลี่ยนเล็กน้อย */
  --step-0: clamp(1rem, 0.9583rem + 0.2083vw, 1.125rem);
  /* h1 ratio ใหญ่ขึ้นบนจอกว้าง: 2.25rem@600 -> 3.25rem@1400 */
  --step-4: clamp(2.25rem, 1.5rem + 2vw, 3.25rem);
}
body { font-size: var(--step-0); line-height: 1.6; }
h1   { font-size: var(--step-4); line-height: 1.2; max-width: 20ch; }
.num { font-variant-numeric: tabular-nums; }
@font-face {
  font-family: "Brand Var";
  src: url("brand-var.woff2") format("woff2");
  font-weight: 100 900;
}
```
(ค่า `--step-0` คำนวณเอง: slope = 0.125rem/960px → 0.2083vw; intercept = 16 − 320×(2/960) = 15.33px = 0.9583rem; ตรวจ: 1280px → 15.33+2.67 = 18px ส่วน `--step-4` คือตัวอย่าง 36px@600 → 52px@1400 ของ Smashing)

## ข้อควรระวังและ myth
- **ขัดกันระหว่างแหล่ง:** web.dev (อ้าง Barvian) ว่า max ≤ 2.5× min เพื่อให้ผ่าน 1.4.4 แต่ MDN ว่าให้ max ≥ 2× min เมื่อใช้หน่วยสัมพัทธ์ ทั้งสองมุ่งให้ซูม 200% ได้ ใช้ได้ทั้งคู่ในช่วง 2–2.5 และสรุปปลายทางคือ **ทดสอบซูมจริง** ไม่พึ่งอัตราส่วนอย่างเดียว
- **"ใช้ `vw` ล้วนได้":** ไม่ได้ ซูมแล้วไม่โต web.dev เรียก "hostile to the user", WCAG มี F94
- **"clamp() ทำให้ responsive ครบ":** ไม่ แก้แค่ขนาดตัวอักษร layout ยังต้องการ breakpoint/container (Smashing ว่า fluid ไม่ใช่ทดแทน responsive ทุกกรณี)
- **Adrian Roselli เตือน** clamp อาจกระทบเพดานขนาดเมื่อผู้ใช้ตั้ง text zoom (อ้างผ่าน Utopia ไม่ได้อ่านต้นฉบับ)
- **fluid ไม่รับประกันขนาด px ที่ viewport หนึ่งๆ** ทีมที่ต้อง pixel-perfect จะขัดกับแนวคิดนี้ (Utopia ยอมรับ trade-off)
- **ratio "ต้องตามดนตรี":** ไม่จำเป็น เลือกให้เข้ากับเนื้อหาและฟอนต์จริง; ฟอนต์ไทยดูเล็กกว่าละตินที่ px เท่ากัน จึงมักต้องเพิ่ม 1–2px (ข้อสังเกตทั่วไป ดู `thai-typography.md`) ทดสอบกับข้อความจริง
- Variable font ไม่ได้ "เล็กกว่าเสมอ" และ `font-variation-settings` ไม่ถูกจำกัดช่วงด้วย `@font-face`
- ตัวเลขของ Apple/Material ในโน้ตนี้ยังไม่ได้ยืนยันจากหน้าปฐมภูมิ (หน้าเป็น JS) อย่าอ้างเป็นข้อเท็จจริงสุดท้าย

## เกี่ยวข้องกับ
`typography-basics`, `thai-typography`, `responsive-layout`, `spacing-grid`, `visual-hierarchy`, `data-tables-dashboards`, `design-tokens-systems`, `accessibility-foundations`

## แหล่งอ้างอิง
1. Trys Mudford, James Gilyead (Utopia). CSS-only fluid modular type scales, https://utopia.fyi/blog/css-modular-scales/ เข้าถึง 2026-12-14
2. Utopia. Fluid type with clamp() (blog/clamp), https://utopia.fyi/blog/clamp/ เข้าถึง 2026-12-14
3. web.dev (Google). Responsive and fluid typography with Baseline CSS features, https://web.dev/articles/baseline-in-action-fluid-type เข้าถึง 2026-12-14
4. W3C. Understanding SC 1.4.4 Resize Text (WCAG 2.2), https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html เข้าถึง 2026-12-14 (แหล่งปฐมภูมิ)
5. MDN. clamp(), https://developer.mozilla.org/en-US/docs/Web/CSS/clamp เข้าถึง 2026-12-14
6. MDN. Variable fonts guide, https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide เข้าถึง 2026-12-14
7. MDN. font-variant-numeric, https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric เข้าถึง 2026-12-14
8. Adrian Bece, Smashing Magazine, 2022. Modern Fluid Typography Using CSS Clamp, https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/ เข้าถึง 2026-12-14
9. Fontsource. Noto Sans Thai (variable axes), https://fontsource.org/fonts/noto-sans-thai/install เข้าถึง 2026-12-14 (ผ่านผลค้นหา; แหล่งไทย/ฟอนต์ไทย)
10. Android Developers. Material 3 Typography (Compose), https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography เข้าถึง 2026-12-14 (ผ่านผลค้นหา)
11. Apple. Human Interface Guidelines: Typography, https://developer.apple.com/design/human-interface-guidelines/typography (ดึงเนื้อหาไม่ได้ ตัวเลข text styles ยังไม่ยืนยัน)
