# Dark Mode
> Dark mode คือ "ธีมแสงน้อย" ที่ออกแบบแยกต่างหาก ไม่ใช่การกลับสี: พื้นเทาเข้มไม่ใช่ดำสนิท, ความลึกบอกด้วยพื้นที่สว่างขึ้น, accent ลด saturation และ map ด้วย semantic token สองชุดที่ผ่าน contrast ทั้งคู่

## หลักการ
1. **ไม่ใช่การ invert** Apple HIG: palette ของ Dark Mode "ไม่จำเป็นต้องเป็นการกลับสีของโหมดสว่าง" บางสีกลับ บางสีไม่กลับ ดังนั้นต้องออกแบบค่าแยกต่อ token
2. **พื้นหลังเทาเข้ม ไม่ใช่ #000** Material แนะนำ surface `#121212`; Toptal: เก็บ #000 ไว้กับชิ้นเล็กหรือ bezel เหตุผลที่แหล่งต่างๆ ให้: เงาและการแยกชั้นทำไม่ได้บนดำสนิท, ขาวบนดำสนิทจ้า, OLED เกิด black smearing ตอน scroll (Superhuman) **ข้อสังเกต:** Apple HIG ไม่ได้ห้ามดำสนิท พื้น base ของ iOS เป็นดำ (ภาพในหน้า HIG) และบอกว่าเลือกใช้ dark-only ได้ในแอปดูสื่อ ดังนั้น "ห้าม #000" เป็นแนวปฏิบัติของ Material/เว็บ ไม่ใช่กฎสากล
3. **Elevation = ความสว่างของพื้นผิว** เงาดำมองไม่เห็นบนพื้นมืด ชั้นที่ "สูงกว่า" จึงสว่างกว่า Apple ใช้ชุดสี *base* (dimmer, ถอยหลัง) และ *elevated* (brighter, เด้งขึ้น) เปลี่ยนอัตโนมัติเมื่อเป็น popover/modal; Material ใช้ overlay สีขาวโปร่งใสเพิ่มตาม dp
4. **ลด saturation ของ accent** สีอิ่มจัดบนพื้นมืด "สั่น" และล้าตา (Toptal, Material) Material baseline ใช้โทน 200 ของสีหลักซึ่งสว่างและอิ่มน้อยกว่าโทน 500 ที่ใช้ในโหมดสว่าง
5. **ข้อความไม่ใช่ขาวสนิท** ลดความสว่างตามลำดับความสำคัญ (Material: 87% / 60% / 38% ของขาว สำหรับ high / medium / disabled)
6. **Token สองโหมด** ตั้งชื่อตามบทบาท (`--surface`, `--text`, `--accent`) ไม่ตามสี (`--yellow`) เพราะ "yellow" อาจไม่ใช่เหลืองในโหมดมืด (web.dev)
7. **ผู้ใช้ควรเลือกได้ และไม่ควรเป็น default สำหรับทุกคน** NN/g (Moran & Pernice): ผู้ที่มองเห็นปกติอ่านโหมดสว่างได้ดีกว่า (positive polarity) แต่บางคน (เช่น ตาขุ่น/ต้อกระจก) อ่านโหมดมืดได้เร็วกว่า → ใช้ค่าจากระบบ (prefers-color-scheme) และให้สลับได้

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | ที่มา / สถานะ |
|---|---|
| Surface พื้นฐาน `#121212` | Material (codelab + อ้างโดย Toptal) ตัวอย่างที่ใช้กันทั่วไป ไม่ใช่ข้อบังคับ; Figma `#1E1E1E`, YouTube `#181818` ตามบทความ LogRocket (แหล่งรอง) |
| Overlay ขาวตาม elevation: 0dp=0%, 1dp=5%, … 24dp=16% | Material dark theme (ตารางยืนยันผ่านสรุปค้นหาของ m2.material.io; เปิดหน้า spec ตรงไม่ได้ในรอบนี้) |
| สูตร overlay ของ Android: α = (4.5·ln(elev+1) + 2)/100 | Flutter commit ของ Material widget (แหล่งรอง; ให้ ~16.5% ที่ 24dp ใกล้กับตาราง 16%) |
| ข้อความ 87% / 60% / 38% (สูง/กลาง/disabled) | Material codelab "Design a dark theme" (ขาวบน #121212) |
| ข้อความ ≥ 4.5:1, ใหญ่ ≥ 3:1; UI ≥ 3:1 | WCAG 2.2 SC 1.4.3 / 1.4.11 (ใช้เหมือนกันทั้งสองโหมด; dark theme ที่เขียนใน CSS ของเรา เราต้องรับผิดชอบ) |
| Apple: ≥ 4.5:1 ขั้นต่ำ และ 7:1 สำหรับสีที่กำหนดเองโดยเฉพาะข้อความเล็ก | Apple HIG Dark Mode |
| Toptal: ขาวบน surface ต้องมืดพอถึง 15.8:1 ไม่งั้นชั้นสว่างสุดอาจตก 4.5:1 | Toptal (แหล่งรอง) ที่มาของ 15.8 มาจาก Material แต่ยืนยันจาก spec ตรงไม่ได้ ใช้เป็นแนวคิดว่าชั้นสูงสุดคือจุดเสี่ยง |
| ระดับ elevation ที่ใช้ 3–4 ระดับ ไม่เกิน 4–5 | Toptal (heuristic) |

**ค่าที่คำนวณเอง (WCAG formula, ตรวจซ้ำได้):**
- ขาว #fff บน #121212 = 18.73:1; ขาวบนดำ #000 = 21:1
- Overlay ขาว 16% บน #121212 → ~#383838; ขาวบนพื้นนี้ = 11.73:1
- ข้อความ 87% (#e0e0e0) บน #121212 = 14.19:1; 60% (#a0a0a0) = 7.16:1; 38% (#6c6c6c) = 3.57:1
- **60% (#a0a0a0) บนพื้น 24dp (#383838) = 4.48:1 → ตก 4.5 เฉียดฉิว** ตัวอย่างว่าทำไมต้องวัดจริงทุกชั้น
- ตัวอย่าง accent: #b03f17 (accent โหมดสว่างของ SkillLab) บน #121212 = 3.18:1 **ตกสำหรับข้อความ**; #e8855f = 7.09:1 ผ่าน
- ปุ่มพื้น #e8855f: ตัวอักษรขาวได้ 2.64:1 (ตก) ต้องใช้ตัวอักษรเข้ม #121212 (7.09:1) → "accent สว่างขึ้น = on-accent ต้องกลับเป็นสีเข้ม"
- เส้นขอบ #3a3a3a บน #121212 = 1.65:1 ใช้แยกชั้นเฉยๆ ได้ แต่ **ขอบ input ต้อง ≥ 3:1** (#6b6b6b = 3.52:1)

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
- กำหนด token ตามบทบาท แล้ว map ค่าต่อโหมดในที่เดียว ไม่ hard-code hex ในคอมโพเนนต์
- surface 3–4 ชั้น (page → card → raised/menu → modal) แต่ละชั้นสว่างขึ้นทีละน้อย; ชั้นที่ซ้อนกันต้องต่างกันพอเห็นได้ (ไม่ต้องมีเงา)
- ข้อความ: primary ≈ 87%, secondary ≈ 60% ตรวจ ratio บน **ชั้นสว่างสุดที่ข้อความนั้นอยู่จริง**
- accent/semantic color: เลือกโทนสว่างและอิ่มน้อยกว่าเดิม (เช่น OKLCH L ~0.7–0.8, chroma ลดลง) แล้วสลับสีตัวอักษรบนปุ่มให้เข้ม ตรวจ 4.5:1
- semantic (error/success) ยังต้องมี icon/ข้อความคู่ (WCAG 1.4.1)
- รูป/ภาพประกอบพื้นขาวจะ "เรืองแสง": ทำให้มืดลงเล็กน้อยหรือทำ asset แยก (Apple); ไอคอนบางแบบต้องมีขอบ (Apple); ภาพถ่ายอาจลด brightness/ใช้ filter เฉพาะโหมดมืด (web.dev)
- ทดสอบร่วมกับ Increase Contrast / forced-colors: Apple เตือนว่าข้อความเข้มบนพื้นเข้มอาจอ่านยากลงเมื่อเปิดบางตัวเลือก
- ภาษาไทย: ตัวบางและมี mark เล็ก ข้อความ secondary 60% ที่ขนาดเล็กเสี่ยงกว่าภาษาละติน ให้ใช้น้ำหนัก ≥ 400 และ ratio เผื่อเกิน 4.5 (ข้อสังเกตของผู้เขียน ไม่ใช่ค่าจาก spec)

**Web**
- `color-scheme: light dark` บน `:root` ให้ form control, scrollbar, canvas ปรับเอง (MDN, Baseline widely available ตั้งแต่ ม.ค. 2022) และใส่ `<meta name="color-scheme" content="light dark">` ก่อน CSS เพื่อกัน flash
- ตรวจค่าระบบด้วย `prefers-color-scheme`; ถ้ามีปุ่มสลับ ให้เก็บค่าใน localStorage (ครอบด้วย try/catch) และตั้ง attribute บน `<html>` ด้วย script inline ก่อน render
- ใช้ `currentColor` กับ SVG inline; รูปหลายโหมดใช้ `<picture>` + `<source media="(prefers-color-scheme: dark)">`

**Mobile (iOS/Android)**
- iOS: ใช้ semantic/system background (base/elevated เปลี่ยนเองเมื่อมี modal) และ Color Set ใน asset catalog (variant สว่าง/มืด/high contrast); Apple แนะนำ**ไม่**ทำตัวเลือก appearance เฉพาะแอป ให้ตามระบบ
- Android/Material: ใช้ธีม DayNight + `colorSurface`/`colorOnSurface` และเปิด elevation overlay แทนการคำนวณเอง

## ตัวอย่างโค้ด
```html
<meta name="color-scheme" content="light dark">
```
```css
:root {
  color-scheme: light dark;
  --surface-0: #f6f3ec;  --surface-1: #fffdf8;
  --text: #1d1b16;       --text-2: #4f4a40;
  --accent: #b03f17;     --on-accent: #fff;
  --border-ui: #8f8676;  /* >= 3:1 */
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --surface-0: #121212;  --surface-1: #1e1e1e;   /* +~5% white */
    --text: #e0e0e0;       --text-2: #a0a0a0;
    --accent: #e8855f;     --on-accent: #121212;    /* ตัวอักษรเข้มบนปุ่มสว่าง */
    --border-ui: #6b6b6b;
  }
}
:root[data-theme="dark"] { /* ชุดเดียวกับด้านบน */ }
body { background: var(--surface-0); color: var(--text); }
.card { background: var(--surface-1); }          /* ไม่ใช้ box-shadow เป็นตัวบอกชั้น */
```
อย่าลืมวัด ratio ของทุกคู่ที่ใช้จริง (text/surface-1, text-2/surface ชั้นสูงสุด, border/surface, accent/surface, on-accent/accent)

## ข้อควรระวังและ myth
- **myth: dark mode ถนอมสายตากว่าเสมอ** NN/g รวมงานวิจัย: คนสายตาปกติทำงานอ่าน/proofread ได้ดีกว่าในโหมดสว่าง ยิ่งตัวเล็กยิ่งต่างมาก และคนไม่รู้สึกถึงความต่างนั้น (Piepenbrock et al., 2013); ตอนกลางวันจำลอง polarity ไม่มีผล แต่กลางคืนโหมดสว่างยัง glanceable-read ได้ดีกว่า (Dobres et al., 2017); ผลเรื่องสายตาสั้น (Aleman et al., 2018) มีผู้ร่วมแค่ 7 คน อย่าอ้างเป็นข้อสรุป
- **myth: dark mode ประหยัดแบตเสมอ** ได้ผลเฉพาะจอ OLED/AMOLED ส่วน LCD แทบไม่ต่าง (แหล่งรองที่ไม่ใช่วิจัยต้นฉบับ ควรตรวจก่อนอ้างตัวเลข)
- ความเห็นต่างของแหล่ง: Material/Toptal/Superhuman บอกเลี่ยงดำสนิท, Apple ยอมให้ base เป็นดำบน OLED และ WCAG ไม่พูดเรื่องนี้เลย ใช้เป็นแนวปฏิบัติ ไม่ใช่เกณฑ์ผ่าน/ไม่ผ่าน
- สีที่ผ่านในโหมดสว่างไม่ผ่านในโหมดมืดอัตโนมัติ (ตัวอย่าง accent ข้างบน) ต้องวัดซ้ำ
- สูง elevation มากเกินไปทำให้ชั้นบนสว่างจนข้อความรองตก 4.5:1
- ห้ามใช้ `filter: invert()` ทั้งหน้าเป็นวิธีหลัก (รูปและสีเพี้ยน); เบราว์เซอร์ auto dark theme ปิดได้ด้วย `color-scheme: only light` แต่ต้องมีเหตุผล
- WCAG ยกเว้นการเปลี่ยนสีที่เบราว์เซอร์ทำเอง แต่ dark theme ที่เราเขียนใน CSS ต้องผ่านเอง (Understanding 1.4.3)
- ไม่พบแหล่งภาษาไทยที่เป็นแนวทางทางการหรืองานวิจัยเรื่อง dark mode ในรอบนี้ (ผลค้นหามีแต่ภาษาอังกฤษ) เนื้อหาไทยในโน้ตนี้เป็นการแปลสรุปจากแหล่งข้างล่าง

## เกี่ยวข้องกับ
`color-theory-ui`, `contrast-wcag`, `accessibility-foundations`, `typography-basics`, `thai-typography`, `states-feedback`

## แหล่งอ้างอิง
เข้าถึงทุกแหล่งเมื่อ 2026-12-13
1. Apple. *Dark Mode*, Human Interface Guidelines. https://developer.apple.com/design/human-interface-guidelines/dark-mode (อ่านผ่านรุ่น .md) — แหล่งปฐมภูมิ, base/elevated, 4.5:1/7:1, ไม่ invert, semantic colors
2. Google. *Dark theme*, Material Design 2. https://m2.material.io/design/color/dark-theme — แหล่งปฐมภูมิ; หน้าโหลดเนื้อหาไม่ได้ผ่านเครื่องมือ ยืนยันตารางเปอร์เซ็นต์และโทน 200 ผ่านผลค้นหา ไม่ได้อ่านข้อความเต็ม
3. Google. *Design a dark theme with Material and Figma* (codelab). https://codelabs.developers.google.com/codelabs/design-material-darktheme/ — #121212, 87/60/38%
4. Google. *ElevationOverlayProvider*, Android reference. https://developer.android.com/reference/com/google/android/material/elevation/ElevationOverlayProvider — ยืนยันว่า alpha ของ overlay คำนวณจากสูตรตาม elevation (ไม่ระบุสูตรในหน้า)
5. Moran, K. & Pernice, K. (NN/g). *Dark Mode vs. Light Mode: Which Is Better?* https://www.nngroup.com/articles/dark-mode/ — สรุปงานวิจัย polarity (Piepenbrock 2013, Dobres 2017, Legge 1985, Aleman 2018)
6. W3C. *Understanding SC 1.4.3 Contrast (Minimum)* WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html — 4.5:1, 3:1, ไม่ปัดเศษ, ขอบเขตของ dark theme
7. Google (web.dev). *Improve the user experience of your dark mode site / prefers-color-scheme*. https://web.dev/articles/prefers-color-scheme — color-scheme, semantic token, รูปและ filter, กัน FOUC
8. MDN. *color-scheme*. https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme — syntax, สิ่งที่เปลี่ยน, meta tag, Baseline
9. Philips, M. (Toptal). *The Principles of Dark UI Design* (อัปเดต 10 ก.ค. 2024). https://www.toptal.com/designers/ui/dark-ui-design — แหล่งรอง: ไม่ใช้ #000, desaturate, 3–4 ระดับ elevation, 15.8:1
10. LogRocket / Superhuman (ผลค้นหา). https://blog.logrocket.com/ux-design/dark-mode-ui-design-best-practices-and-examples/ ; https://blog.superhuman.com/how-to-design-delightful-dark-themes-7b3da644ff1f — แหล่งรอง (เหตุผล OLED smearing, ค่า Figma/YouTube) ยืนยันจากสรุปค้นหา ไม่ได้อ่านเต็ม
