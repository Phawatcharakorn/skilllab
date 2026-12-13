# ทฤษฎีสีสำหรับ UI
> สี UI ที่ดีคือระบบ ไม่ใช่การเลือกสีสวย: neutral ที่มี tint เป็นพื้นหลักส่วนใหญ่ accent สีเดียวสำหรับ action หลัก semantic colors ที่ใช้คงที่ และ palette สเกล 50–900 ที่สร้างบน OKLCH เพราะ lightness คาดเดาได้กว่า HSL

## หลักการ

- **สีมี 3 บทบาท:** neutral (พื้นหลัง, ข้อความ, เส้น), accent (สิ่งที่อยากให้กด/มอง), semantic (สถานะ success/warning/error/info) ตัดสินใจทีละบทบาท อย่าหยิบสีมาผสมจนบทบาทปนกัน
- **ใช้สีน้อยเพื่อให้ hierarchy ชัด:** NN/g แนะนำให้จำกัด palette ราว 3 สี เพราะสีที่น้อยลงทำให้มีของแย่งสายตาน้อยลง เริ่มจาก color harmony แบบ monochromatic (สีเดียวหลาย tone) เป็นวิธีที่ง่ายสุด
- **สีต้องมีความหมายเดียว:** ถ้าสีหนึ่งหมายถึง CTA หรือ warning ห้ามเอาไปตกแต่ง (NN/g) และความหมายของสีขึ้นกับวัฒนธรรม ไม่ควรสมมติว่าสากล
- **สีไม่ใช่ช่องทางเดียว:** WCAG 1.4.1 ห้ามใช้สีเป็นวิธีเดียวในการสื่อข้อมูล ต้องมีข้อความ รูปร่าง หรือ icon คู่กัน
- **lightness สำคัญกว่า hue สำหรับการอ่าน:** contrast คือความต่างของ luminance ไม่ใช่ความต่างของสี ดังนั้น palette ที่ดีวางแผนจาก lightness ก่อน แล้วค่อยเลือก hue

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ใช้กับ | แหล่ง |
|---|---|---|
| ข้อความปกติ ≥ 4.5:1 | ข้อความทั่วไป | WCAG 2.2 SC 1.4.3 |
| ข้อความใหญ่ ≥ 3:1 | ≥ 18pt หรือ ≥ 14pt ตัวหนา (ประมาณ 24px / 18.5px) | WCAG 1.4.3 |
| UI component, state indicator, focus ≥ 3:1 | ขอบ input, icon, focus ring กับสีข้างเคียง | WCAG 1.4.11 |
| ลิงก์ในประโยคที่แยกด้วยสีอย่างเดียว ≥ 3:1 กับข้อความรอบๆ | inline link (หรือขีดเส้นใต้) | WCAG 1.4.1 (technique G183) |
| ไม่ปัดเศษ: 4.499:1 ไม่ผ่าน | ทุกเกณฑ์ข้างบน | WCAG 1.4.3 / 1.4.11 |
| สัดส่วน 60 / 30 / 10 | dominant (มักเป็น neutral) / secondary (การ์ด, panel, ข้อความ) / accent (ปุ่มหลัก, ลิงก์) | NN/g และบทความ UI ทั่วไป ที่มาจากงานตกแต่งภายใน เป็น heuristic ไม่มีงานวิจัยกำหนดตัวเลข |
| OKLCH: L 0–1 (หรือ 0–100%), C ปฏิบัติจริงไม่เกิน ~0.5 (100% = 0.4), h 0–360 | เขียนสีใน CSS | MDN |
| Tailwind: 11 ขั้น 50–950 นิยามด้วย OKLCH เช่น blue-500 = `oklch(62.3% 0.214 259.815)`, slate-50 = `oklch(98.4% 0.003 247.858)`, slate-900 = `oklch(20.8% 0.042 265.755)` | ตัวอย่างอ้างอิงของ palette ที่ใช้จริง | Tailwind docs |
| Radix: 12 ขั้น แต่ละขั้นมีหน้าที่ (1–2 พื้นหลัง, 3–5 component bg, 6–8 เส้น/focus, 9–10 solid, 11–12 ข้อความ) | เทียบกับสเกล 50–900 | Radix Colors docs |

หมายเหตุเรื่อง "สเกล 50–900": ไม่มีมาตรฐานกลาง Tailwind ใช้ 50–950 (11 ขั้น), Radix ใช้ 12 ขั้น, Material 3 ใช้ tone 0–100 จึงเลือกตามเครื่องมือที่โปรเจกต์ใช้ ที่เหมือนกันคือ "ตัวเลขสูง = เข้มกว่า" และแต่ละขั้นต้องมีหน้าที่ชัด

### ทำไม OKLCH ไม่ใช่ HSL

- Oklab (Björn Ottosson, 23 ธ.ค. 2020) ออกแบบมาให้ทำนาย lightness, chroma, hue ได้ดี และแก้ปัญหา hue ของโทนน้ำเงินใน CIELAB; ตัวเลข error ในบทความคำนวณเทียบกับข้อมูลที่สร้างจาก CAM16 ไม่ใช่การทดลองกับคนโดยตรง
- HSL: ค่า `l` เท่ากันแต่ hue ต่างกันดูสว่างไม่เท่ากัน (เหลือง/ฟ้า/เขียวดูสว่างกว่าน้ำเงิน/ม่วงมาก) และ HSL สมมติว่าทุก hue ไปถึง saturation สูงสุดเท่ากัน (Evil Martians)
- ผลในงานจริง: เปลี่ยนแค่ hue ใน HSL (เช่น brand → error สีแดง) อาจทำให้ contrast เปลี่ยนจนข้อความอ่านไม่ออก ใน OKLCH lightness คงที่กว่ามาก
- **ข้อจำกัด:** L ใน OKLCH ไม่ใช่ตัววัด contrast ตามมาตรฐาน WCAG ต้องคำนวณ ratio จริงเสมอ (Evil Martians เองแนะนำ APCA ในการตรวจ) และ chroma สูงสุดต่างกันตาม hue/lightness สีบางคู่ (L, C, h) อยู่นอก sRGB ซึ่งเบราว์เซอร์จะ map ให้ใกล้ที่สุด
- ซัพพอร์ต: `oklch()` เป็น Baseline widely available ตั้งแต่ พ.ค. 2023 (MDN); relative color (`oklch(from var(--c) ...)`) เป็นของ CSS Color 5 ตรวจ compat ก่อนใช้

## วิธีนำไปใช้ใน UI

### 1) Neutral ที่มี tint
- neutral เทาสนิท (C = 0) มักดูเย็นและแยกจากสีหลัก ให้เติม chroma เล็กน้อย (ประมาณ 0.003–0.02) ใน hue เดียวกับ accent หรือ hue ที่ต้องการสร้างอารมณ์ (อุ่น = เหลือง/ส้ม ~60–90, เย็น = น้ำเงิน ~250–265)
- หลักฐาน: gray ทุกตัวของ Tailwind (slate, gray, zinc, neutral, stone) ต่างกันที่ tint ใต้พื้น และ slate-50 มี C ≈ 0.003 ขณะ slate-900 มี C ≈ 0.042 คือ chroma เพิ่มในขั้นเข้ม
- เปลี่ยน tint = เปลี่ยนบุคลิก (เทาเย็น vs เบจอุ่น) ตัดสินใจอย่างตั้งใจ และใช้ tint เดียวกันทั้งระบบ
- tint ทำให้ contrast เปลี่ยนเล็กน้อย: ตรวจ ratio หลังใส่ tint ทุกครั้ง

### 2) 60-30-10 และ accent สีเดียว
- 60 = พื้นหลัง/พื้นที่กว้าง (neutral อ่อน), 30 = การ์ด, panel, ข้อความ, เส้น, 10 = accent สำหรับ action หลักและลิงก์
- accent สีเดียวต่อ action หลัก 1 อย่างต่อหน้า (สอดคล้องกับ visual-hierarchy) ปุ่มรองใช้ neutral/outline ไม่ใช้ accent ซ้ำ
- สัดส่วนเป็นแนวทางประมาณ ไม่ใช่ตัวคูณที่ต้องวัด: UI จริงต้องมีสีสถานะเพิ่มและบางแหล่งยอมให้สลับบทบาท dominant/secondary ตราบที่ contrast ชัด
- dark mode: กลับ lightness ของ scale ไม่ใช่สลับสีมั่วๆ, ไม่ใช้ #000/#fff สนิท (ดู SKILL ข้อ 6)

### 3) Semantic colors
- ชุดมาตรฐาน: success (เขียว), warning (เหลือง/อำพัน), error (แดง), info (น้ำเงิน) ใช้ hue เดียวต่อความหมายทั้งระบบ
- ต้องมี icon + ข้อความคู่เสมอ (WCAG 1.4.1) อย่าพึ่งแดง/เขียวอย่างเดียว (ผู้ใช้ที่ไม่เห็นความต่างแดง-เขียวพบบ่อย)
- สีเหลือง/warning ผ่าน contrast กับขาวยากมาก ให้ใช้พื้นเหลืองอ่อน + ข้อความเข้ม แทนข้อความเหลืองบนขาว
- ถ้า brand เป็นสีแดง ต้องแยก error ออกด้วย icon/ตำแหน่ง หรือเลือก hue ต่างจาก brand อย่างชัดเจน

### 4) สร้างสเกล 50–900 จากสีเดียว (สูตรที่เสนอเอง ไม่ใช่มาตรฐาน)
1. เลือก hue (h) จาก brand/accent และ chroma สูงสุดที่ใช้ได้ที่ขั้น 500–600
2. ตรึง **lightness** ต่อขั้น (ใช้ทุก hue ร่วมกัน): 50 ≈ 0.97, 100 ≈ 0.93, 200 ≈ 0.87, 300 ≈ 0.79, 400 ≈ 0.70, 500 ≈ 0.62, 600 ≈ 0.54, 700 ≈ 0.46, 800 ≈ 0.38, 900 ≈ 0.30 (ค่าเริ่มต้นให้ปรับ: แหล่งที่พบเห็นต่างกัน และบางแหล่งแนะนำให้ขั้นกลางถี่กว่าขั้นปลาย)
3. ลด chroma ที่ปลายสว่างและปลายมืด (ปลายสว่างใช้ ~20–30% ของค่ากลาง) เพื่อไม่ให้สีเค้นเกิน gamut
4. ผูกหน้าที่กับขั้น: 50–100 พื้นหลังอ่อน/hover, 200–300 เส้นและ background ของ component, 500–600 ปุ่ม solid, 700–900 ข้อความและ hover เข้ม
5. **ตรวจ contrast จริง** (ตัวอย่างเช่น 600 กับตัวหนังสือขาวมักประมาณ 4.5–5.5:1 แต่ขึ้นกับ hue, ห้ามเดา)

## ตัวอย่างโค้ด

```css
:root {
  --hue: 255;                           /* accent hue */
  /* neutral มี tint ตาม hue ของ accent */
  --n-50:  oklch(98% 0.004 var(--hue));
  --n-200: oklch(90% 0.008 var(--hue));
  --n-600: oklch(48% 0.02  var(--hue));
  --n-900: oklch(22% 0.025 var(--hue));
  /* accent */
  --a-100: oklch(93% 0.04 var(--hue));
  --a-600: oklch(54% 0.19 var(--hue));
  --a-700: oklch(46% 0.17 var(--hue));
  /* semantic: hue ตายตัว ไม่ตามแบรนด์ */
  --ok: oklch(52% 0.13 150);
  --warn-bg: oklch(95% 0.06 90);  --warn-fg: oklch(38% 0.09 70);
  --bad: oklch(52% 0.19 27);
}
.btn-primary { background: var(--a-600); color: #fff; }
.btn-primary:hover { background: var(--a-700); }
.field-error { color: var(--bad); }  /* ต้องมี icon/ข้อความคู่ */
/* ตรวจ ratio ด้วยเครื่องมือ: ค่าในตัวอย่างเป็นจุดเริ่ม ไม่ได้รับรอง */
```

## ข้อควรระวังและ myth

- **"60-30-10 เป็นกฎ":** เป็น heuristic จากงานตกแต่งภายใน ไม่มีงานวิจัย UI ที่กำหนดสัดส่วนนี้ ใช้เพื่อป้องกัน accent ล้นหน้า ไม่ใช่เพื่อวัดพื้นที่เป็นเปอร์เซ็นต์ (ข้ออ้างที่ว่าแบรนด์ใดใช้ตามสัดส่วนเป๊ะ ยืนยันไม่ได้จากแหล่งที่พบ)
- **"OKLCH ทำให้ contrast ผ่านเอง":** ไม่จริง L ช่วยคาดการณ์ แต่ต้องคำนวณ WCAG ratio (หรือ APCA ถ้าทีมเลือก) ทุกคู่
- **"perceptually uniform สมบูรณ์":** Oklab ดีกว่า HSL/CIELAB ในงาน lightness/hue แต่ยังไม่สมบูรณ์ และตัวเลขความแม่นยำที่ผู้สร้างรายงานมาจาก CAM16 ไม่ใช่การทดลองกับคน
- **"ขั้น 500 ต้องเป็นสีหลัก":** ไม่ใช่กฎ Radix ใช้ขั้น 9 เป็นสี solid ที่บริสุทธิ์ที่สุด Tailwind ใช้ 500–600 สำหรับ solid แล้วแต่ hue
- **"ใช้เทาสนิทปลอดภัยสุด":** เทาสนิทผ่านได้แต่มักดูแยกจากระบบ tint ช่วยให้ชุดสีเข้ากัน (หลักการออกแบบ ไม่ใช่ข้อบังคับ)
- **ความหมายของสีในบริบทไทย:** ไม่ได้ตรวจสอบจากแหล่งที่เชื่อถือได้ในรอบนี้ (แหล่งไทยที่หาได้เป็นบทความทั่วไป/เว็บเรียนภาษา และเข้าถึงต้นฉบับไม่ได้) จึงไม่ระบุความหมายตายตัว ให้ทดสอบกับผู้ใช้จริงตามคำแนะนำ NN/g
- **ลิงก์ visited vs unvisited:** WCAG ยกเว้นความต่างของสีสองสถานะนี้ แต่ลิงก์ยังต้องผ่าน 4.5:1 กับพื้น
- **gradient/glow สีสด:** ขัดกับกฎ unslop ของโปรเจกต์

## เกี่ยวข้องกับ

- `contrast-wcag` (ยังไม่มีโน้ต; มี SKILL ข้อ 6), `visual-hierarchy`, `gestalt-principles` (similarity), `accessibility-foundations`, `states-feedback` (semantic colors กับสถานะ)

## แหล่งอ้างอิง

เข้าถึงเมื่อ 2026-12-13 ทั้งหมด
1. W3C, "Understanding SC 1.4.1 Use of Color (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (แหล่งปฐมภูมิ)
2. W3C, "Understanding SC 1.4.3 Contrast (Minimum) (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (แหล่งปฐมภูมิ)
3. W3C, "Understanding SC 1.4.11 Non-text Contrast (WCAG 2.2)", https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (แหล่งปฐมภูมิ)
4. W3C, "CSS Color Module Level 4", https://www.w3.org/TR/css-color-4/ (spec; อ่านเฉพาะส่วน oklab/oklch และ hue ต่างกันตาม color space)
5. Björn Ottosson, "A perceptual color space for image processing" (Oklab), 2020, https://bottosson.github.io/posts/oklab/ (แหล่งต้นฉบับ)
6. MDN, "oklch()", https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
7. Evil Martians, "OKLCH in CSS: why we moved from RGB and HSL", https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl
8. Radix UI, "Understanding the scale", https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
9. Tailwind CSS, "Colors", https://tailwindcss.com/docs/colors
10. Nielsen Norman Group, "Using Color to Enhance Your Design", https://www.nngroup.com/articles/color-enhance-design/
