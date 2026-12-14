# สร้าง palette และ color tokens
> สร้างสีเป็นสเกลที่ตรึง lightness ต่อขั้น (OKLCH) แล้วผูกแต่ละขั้นกับหน้าที่และ token ตามบทบาท จากนั้น**ตรวจ contrast ทุกคู่ที่ใช้จริง** ไม่ใช่ตรวจแค่สีหลักสีเดียว

โน้ตนี้ต่อจาก `color-theory-ui.md` (เลือกบทบาทสี, 60-30-10, ทำไม OKLCH) และ `contrast-wcag.md` (เกณฑ์/เครื่องมือ) โฟกัสที่ **ขั้นตอนลงมือสร้างทั้งชุด** และ **วิธีทดสอบทั้งชุด** ค่าตัวเลขในส่วน "ตัวอย่างที่คำนวณจริง" ผู้เขียนคำนวณเองด้วยสคริปต์ (สูตร OKLCH→sRGB ของ Ottosson + สูตร luminance ของ WCAG) ไม่ใช่ค่าจากแหล่งอ้างอิง

## หลักการ

- **สเกลต้องมี "หน้าที่ต่อขั้น"** ไม่ใช่แค่ไล่เฉด: Radix กำหนด 12 ขั้น แบ่งเป็นพื้นหลัง (1–2), พื้น component (3–5: ปกติ/hover/pressed), เส้นขอบ (6–8), solid (9–10), ข้อความ (11–12) (Radix) Refactoring UI แนะนำ 9 ขั้นเลข 100–900 โดย 500 คือค่ากลางที่ใช้เป็นพื้นปุ่มได้ Tailwind ใช้ 11 ขั้น 50–950 ไม่มีจำนวนขั้นที่ "ถูก" เลือกตามเครื่องมือ
- **Tint/shade = เปลี่ยน lightness ภายใน hue เดียว** ใน OKLCH ทำได้ตรงๆ (ปรับ L คง h) ส่วน "tint = ผสมขาว / shade = ผสมดำ" แบบ HSL/RGB ทำให้ chroma และ hue ที่ตามองเห็นเพี้ยนไม่สม่ำเสมอ (Evil Martians) Refactoring UI เตือนไม่ให้สร้างเฉดสดด้วยฟังก์ชัน lighten/darken เพราะได้สีเกือบซ้ำจำนวนมาก ให้ **กำหนดชุดเฉดคงที่ล่วงหน้า**
- **ตรึง lightness ข้าม hue ทำให้ contrast คาดเดาได้:** เพราะ L ใน OKLCH ใกล้กับ lightness ที่ตามองเห็น ขั้นเดียวกันของคนละ hue จึงได้ contrast กับขาวใกล้กัน (ดูผลคำนวณด้านล่าง) นี่คือเหตุผลหลักที่ทีม design system ทำ scale ต่อ hue โดยใช้ "ตารางค่า L ร่วม" Material ใช้แนวเดียวกัน: tonal palette = hue+chroma เดิม เปลี่ยนเฉพาะ tone (lightness) และ role คู่ (container/on-container) ถูกกำหนดจาก tone ที่ให้ contrast ผ่านอยู่แล้ว (Android Developers)
- **ตรึง L ไม่ได้ = ผ่าน WCAG:** WCAG ใช้ relative luminance (0.2126R+0.7152G+0.0722B บนค่า linear sRGB) ไม่ใช่ L ของ OKLCH ดังนั้นต้องคำนวณ ratio จริงทุกคู่เสมอ
- **เครื่องมือแบบ contrast-first:** Adobe Leonardo สร้าง swatch จาก "contrast ratio เป้าหมาย" แทนการเลือก lightness ล่วงหน้า และ export เป็น CSS custom properties/design tokens ได้ ใช้เมื่ออยากให้ทั้งชุดรับประกัน ratio เทียบสีพื้นที่กำหนด

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ความหมาย | แหล่ง |
|---|---|---|
| ข้อความ ≥ 4.5:1, ข้อความใหญ่ (≥18pt หรือ ≥14pt ตัวหนา ≈ 24px / 18.5px) ≥ 3:1, ไม่ปัดเศษ (4.499 ไม่ผ่าน) | ข้อความทุกคู่ใน palette | W3C WCAG 2.2 SC 1.4.3 |
| UI component/state indicator/graphical object ≥ 3:1 กับสีข้างเคียง; disabled, hover ที่ผู้เขียนเพิ่ม, default UA, logo ยกเว้น; 2.999:1 ไม่ผ่าน | ขอบ input, ไอคอน, focus ring, ชิ้นส่วนกราฟ | W3C WCAG 2.2 SC 1.4.11 |
| oklch(): L 0–1 หรือ 0–100%, C ใช้จริงไม่เกิน ~0.5 (100% = 0.4), h 0–360° (ใน Oklab 0° คือ magenta ไม่ใช่แดงแบบ HSL) | ช่วงค่าเขียน CSS | MDN |
| ใน relative color `l` 0–1, `c` 0–0.4, `h` 0–360 เป็นตัวเลขไม่มีหน่วย ใช้ `calc(l + 0.1)` ไม่ใช่ `10%` | derive hover/disabled จากสีฐาน | MDN, Evil Martians |
| ค่า hue โดยประมาณ: แดง ~20–27, เหลือง ~90, เขียว ~140–150, น้ำเงิน ~220–260, ม่วง ~320 | จุดเริ่ม semantic hue | Evil Martians (ค่าประมาณ) |
| Tailwind: 50, 100…900, 950; ตัวอย่าง blue-50 `oklch(97% 0.014 254.604)`, blue-500 `oklch(62.3% 0.214 259.815)`, blue-950 `oklch(28.2% 0.091 267.935)` | ตัวอย่างสเกลจริง: chroma ต่ำที่ปลาย สูงที่กลาง | Tailwind docs |
| Radix: step 11 ได้ APCA Lc 60 และ step 12 ได้ Lc 90 เมื่อวางบน step 2 ของสเกลเดียวกัน; step 9 ส่วนมากออกแบบให้ใช้ตัวอักษรขาว ยกเว้น Sky, Mint, Lime, Yellow, Amber ที่ใช้ตัวอักษรเข้ม | ตัวอย่างการรับประกันเป็นคู่ | Radix docs (APCA ไม่ใช่เกณฑ์ WCAG 2.2) |
| ชุดจำนวนเฉด: grey 8–10, สี primary/accent อย่างละ 5–10 (ในบทความ ~9 ขั้น 100–900) | ขนาด palette ที่ใช้จริง | Refactoring UI (แนวปฏิบัติ ไม่ใช่มาตรฐาน) |
| P3 มีสีเห็นได้มากกว่า sRGB ราว 30% และ Chrome/Safari (ตามบทความ) ยัง clip สีนอก gamut ซึ่ง hue อาจเพี้ยน | ควรให้ค่า sRGB เป็นค่าตั้งต้น แล้วใส่ P3 ใน `@media (color-gamut: p3)` | Evil Martians |

### ตัวอย่างที่คำนวณจริง (ผู้เขียนคำนวณเอง)

ใช้ L ชุดเดียวกันทุก hue: 50=.97, 100=.93, 200=.87, 300=.79, 400=.70, 500=.62, 600=.54, 700=.46, 800=.38, 900=.30 โดย chroma ปรับต่อขั้น (ปลายสว่าง/มืดต่ำ) แล้วลด chroma จนอยู่ใน sRGB

| เช็ก | ผล |
|---|---|
| L=0.54 (ขั้น 600) ของ 5 hue (แดง/เหลืองอำพัน/เขียว/น้ำเงิน/ม่วง) บนขาว | 5.44, 5.14, 4.75, 5.12, 5.44 : ผ่าน 4.5 ทุก hue |
| L=0.62 (ขั้น 500) ของ 5 hue บนขาว | 3.91, 3.69, 3.43, 3.66, 3.90 : ใช้ได้กับ UI/ข้อความใหญ่ แต่ข้อความปกติตก |
| L=0.50 บนขาว | 5.61–6.50 |
| HSL `l`=50% เต็ม sat: แดง / เหลือง / เขียว / น้ำเงิน บนขาว | 4.00 / 1.07 / 1.37 / 8.59 : l เท่ากัน contrast ต่างกันถึง 8 เท่า |
| ผลสรุป | ใน OKLCH ที่ L เท่ากัน ratio ใกล้กันมาก (ที่ L=0.54 ต่างกันไม่เกิน ~0.7) แต่ยัง**ต้องวัดจริง**เพราะขอบ gamut และ hue ที่ chroma ถูก clamp (เช่น เขียว 4.75 vs แดง 5.44) |

กฎมือที่ได้ (heuristic ของโปรเจกต์นี้ ตรวจแล้วกับ 5 hue ไม่ใช่มาตรฐาน): ข้อความขาวบน solid ใช้ **L ≤ 0.54** ถ้า L = 0.62 ใช้ได้เฉพาะ UI/ข้อความใหญ่

## วิธีนำไปใช้ใน UI

ลำดับสร้าง palette (ทำตามลำดับ)

1. **ตั้งตาราง L ร่วม** 10–11 ขั้น (ดูด้านบน) ใช้ทั้งระบบ แล้วเขียนว่าขั้นไหนไว้ทำอะไร: 50–100 พื้นหลังอ่อน/hover, 200–300 พื้น component/เส้นแบ่งบางๆ, 400–500 ไอคอน/เส้น/ขอบ input (ต้อง ≥3:1), 600–700 solid/ปุ่ม/ลิงก์ (ข้อความขาวบนปุ่ม ≥4.5), 800–900 ข้อความ
2. **Neutral ก่อน** ใช้ chroma ต่ำ (~0.005–0.02) hue เดียวกับ accent (ดู `color-theory-ui.md`) ปลายสว่างต้องเป็น off-white ไม่ใช่ขาวล้วน และปลายมืดเป็นเทาเข้มมี tint (Refactoring UI: เทาส่วนใหญ่ของ UI ขอบสุดมีความสำคัญ) สร้าง neutral ให้ครบก่อนสร้างสีสถานะ
3. **Accent 1 สี** ใช้ hue จากแบรนด์ ลด chroma ที่ขั้นสว่าง/มืด ตรวจขั้น 600 กับตัวอักษรขาวให้ผ่าน 4.5:1 ถ้าไม่ผ่านให้ลด L ไม่ใช่เพิ่มความหนาตัวอักษร
4. **Semantic 4 ชุด** (success, warning, error, info): ใช้ hue ตายตัว (แดง ~27, เหลืองอำพัน ~80, เขียว ~150, น้ำเงิน ~255 เป็นจุดเริ่ม ปรับแล้วตรวจ) ทำ 3 ขั้นต่อชุดก็พอ: **bg อ่อน (L ~0.96), border (L ~0.80), text เข้ม (L ~0.45)** และ **solid (L ~0.52) สำหรับปุ่ม/badge ตัวอักษรขาว** ผลคำนวณของผู้เขียน: text/bg = แดง 7.24, เขียว 6.30, เหลืองอำพัน 6.73, น้ำเงิน 6.76 และ solid บนตัวอักษรขาว = 6.10, 5.19, 5.56, 5.57 (เหลืองอำพันอ่านบนขาวเป็น **ข้อความ**ไม่ผ่านที่ L สูง จึงใช้พื้นอ่อน + ตัวเข้มเสมอ) ทุกชุดต้องมี icon/ข้อความคู่ (WCAG 1.4.1) และสีอื่นที่ใช้ซ้ำความหมายเดียวกัน Android guidance เตือนว่าตกแต่งด้วยสีสถานะหรือใช้สีสถานะไม่สม่ำเสมอทำให้ผู้ใช้สับสน
5. **จัดเป็น 3 ชั้น token** (ดู `design-tokens-systems.md`): primitive (`--blue-600`) → semantic (`--color-action`, `--color-text-danger`) → component (ถ้าจำเป็น) component อ่านเฉพาะ semantic โหมดมืดเปลี่ยนที่ชั้น semantic
6. **ทดสอบทั้งชุด** (ดูหัวข้อถัดไป) ก่อนส่ง และทดสอบซ้ำเมื่อเปลี่ยนสีใดสีหนึ่ง

### ทดสอบ contrast ทั้งชุด (matrix)

ทำตารางคู่ **ที่ใช้จริง** ไม่ใช่ทุกคู่ที่เป็นไปได้ แล้วตั้งเกณฑ์ตามชนิดคู่

| ชนิดคู่ | เกณฑ์ | ตัวอย่างที่ผู้เขียนคำนวณจริง (neutral/accent hue 255) |
|---|---|---|
| text หลัก / พื้นหน้า | ≥ 4.5:1 | n900 `#141b24` บน n50 `#f5f9fe` = 16.39 |
| text รอง (n700, n600) / พื้น | ≥ 4.5:1 | n700 = 8.73, n600 = 6.19 |
| text จางสุดที่ยังเป็นข้อความ (n500) / n50 | ≥ 4.5:1 | n500 `#767b81` = **4.04 ไม่ผ่าน** (ผ่านเฉพาะเป็นขอบ/ไอคอน ≥3:1 และ 4.27 บนขาว) |
| ไอคอน/ขอบ input / พื้น | ≥ 3:1 | n300 `#c2c8cf` บนขาว = **1.69 ไม่ผ่าน** → ใช้ n500 |
| ตัวอักษรขาว / ปุ่ม accent-600 | ≥ 4.5:1 | `#ffffff` บน `#046cd1` = 5.16 |
| ลิงก์ accent-600 / พื้น n50 | ≥ 4.5:1 | 4.88 |
| ข้อความบน tint ของตัวเอง (b700 บน b100) | ≥ 4.5:1 | 5.91 |
| semantic text / semantic bg | ≥ 4.5:1 | ดูส่วนบน 6.3–7.2 |
| focus ring / พื้นหลังที่ติดกัน | ≥ 3:1 (1.4.11) | ใช้ขั้น 600+ ของ accent บนพื้นสว่าง |

ขั้นตอนทำให้เป็นอัตโนมัติ: เขียนสคริปต์/test ที่อ่านรายการคู่ (fg, bg, เกณฑ์) แล้ว fail เมื่อ ratio ต่ำกว่าเกณฑ์ (ไม่ปัดเศษ) รันทั้งธีมสว่างและมืด (dark mode ต้องวัดซ้ำ ดู `dark-mode.md`) ตรวจผ่าน DevTools ได้เช่นกัน แต่ตารางที่ commit ไว้ใน repo ดีกว่าเพราะ regress ได้ง่ายเมื่อปรับ palette

## ตัวอย่างโค้ด

```css
:root {
  --h: 255;
  /* neutral มี tint */
  --n-50:  oklch(98% 0.010 var(--h));
  --n-500: oklch(58% 0.012 var(--h));   /* ใช้เป็นขอบ/ไอคอน ไม่ใช้เป็นข้อความ */
  --n-900: oklch(22% 0.020 var(--h));
  /* accent: ตรึง L ตามตาราง */
  --a-100: oklch(93% 0.033 var(--h));
  --a-600: oklch(54% 0.176 var(--h));
  --a-700: oklch(46% 0.151 var(--h));
  /* semantic hue ตายตัว */
  --err-bg: oklch(96% 0.025 27);  --err-fg: oklch(45% 0.18 27);  --err-solid: oklch(52% 0.20 27);
  /* ชั้น semantic: component อ่านที่นี่ */
  --color-bg: var(--n-50);
  --color-text: var(--n-900);
  --color-action: var(--a-600);
  --color-action-hover: var(--a-700);
  --color-on-action: #fff;
  --color-border-input: var(--n-500);
}
/* derive จากฐานด้วย relative color (ใช้ตัวเลข 0.1 ไม่ใช่ 10%) */
.btn:hover { background: oklch(from var(--color-action) calc(l - 0.08) c h); }
/* ค่าที่ chroma สูงใน P3 ให้ sRGB เป็นหลัก */
@media (color-gamut: p3) { :root { --a-600: oklch(54% 0.2 var(--h)); } }
```

หมายเหตุ: ต้องตรวจผลลัพธ์ของ `from … calc(l - 0.08)` ด้วย ratio จริงเสมอ และ fallback ค่า hex ถ้าต้องรองรับเบราว์เซอร์เก่า (MDN: relative color อาจต่างกันตามเบราว์เซอร์ ต้องเช็ก compat)

## ข้อควรระวังและ myth

- **"ใช้ L เท่ากัน = ผ่าน contrast เท่ากัน":** ใกล้เคียงแต่ไม่เท่า (ผลคำนวณเขียว 4.75 vs แดง 5.44 ที่ L=0.54) และขอบ gamut ทำให้ chroma ถูกตัด ตรวจจริงเสมอ
- **"HSL lightness 50% = สว่างเท่ากัน":** เท็จ (เหลือง 1.07 vs น้ำเงิน 8.59 ในผลคำนวณ) HSL ไม่เหมาะสร้างสเกลที่หวัง contrast
- **"ต้อง 50–900 พอดี หรือ 500 คือสีหลัก":** ไม่ใช่มาตรฐาน; Radix ใช้ step 9 เป็นสี solid บริสุทธิ์ที่สุด Tailwind/Refactoring UI ใช้ 500–600
- **ตัวเลข tone ต่างกัน 40/50/70 = ratio 3/4.5/7:** พบเฉพาะบนเว็บ design system ของบุคคลที่สาม ไม่พบในเอกสารของ Google ที่อ่านได้ ถ้าจะใช้ต้องตรวจกับ ratio จริง; ที่ Google ยืนยัน: tone คือ lightness ใน HCT และสีที่ tone เท่ากันไม่ accessible ในบางบริบท (Android Developers)
- **APCA Lc:** Radix อ้าง Lc 60/90 สำหรับ step 11/12 แต่ APCA ยังไม่ใช่เกณฑ์ผ่าน/ไม่ผ่าน WCAG 2.2 ใช้ ratio ตัดสินแล้วใช้ APCA เป็นข้อมูลเสริมได้
- **เครื่องมือ generate ทำให้ผ่านเอง:** Leonardo ช่วยเรื่อง ratio ที่ตั้งเป้าไว้เท่านั้น ยังต้องตรวจ non-text, state, dark mode และการใช้จริงในหน้า
- **ใช้สีสถานะเดียวกับแบรนด์:** ถ้าแบรนด์เป็นแดง error จะแยกไม่ออก ใช้ icon/ตำแหน่ง/ข้อความเสริมหรือเลือก hue ต่างกัน
- **สีไทย/วัฒนธรรม:** ไม่ได้ครอบคลุมในโน้ตนี้ ดู `color-psychology-culture.md` ข้อมูลเฉพาะ palette-building ที่อิงบริบทไทยไม่พบแหล่งที่เชื่อถือได้เพิ่มเติมในรอบนี้ (ใช้หลักสากลของ WCAG)

## เกี่ยวข้องกับ

`color-theory-ui`, `contrast-wcag`, `design-tokens-systems`, `dark-mode`, `color-blindness`, `color-psychology-culture`, `states-feedback`, `buttons-ctas`

## แหล่งอ้างอิง

เข้าถึงเมื่อ 2026-12-14 ทั้งหมด
1. W3C, "Understanding SC 1.4.3 Contrast (Minimum) (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (แหล่งปฐมภูมิ)
2. W3C, "Understanding SC 1.4.11 Non-text Contrast (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (แหล่งปฐมภูมิ)
3. MDN, "oklch()", https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
4. Evil Martians, "OKLCH in CSS: why we moved from RGB and HSL", https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl (อัปเดต 2024)
5. Radix UI, "Understanding the scale", https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
6. Tailwind CSS, "Colors", https://tailwindcss.com/docs/colors
7. Adobe, "Leonardo: contrast-based color generator", https://leonardocolor.io/
8. Adam Wathan & Steve Schoger, "Building your color palette" (Refactoring UI preview), https://www.refactoringui.com/previews/building-your-color-palette
9. Android Developers (Google), "Android color for mobile design" (Material 3: HCT, tonal palettes, semantic/surface), https://developer.android.com/design/ui/mobile/guides/styles/color
10. ตัวเลขใน "ตัวอย่างที่คำนวณจริง" และตาราง matrix: คำนวณเองโดยผู้เขียนโน้ตด้วยสูตร OKLab (Ottosson, https://bottosson.github.io/posts/oklab/) และสูตร relative luminance ใน WCAG (ไม่นับเป็นแหล่งอ้างอิงอิสระ)
