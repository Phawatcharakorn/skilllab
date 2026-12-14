---
name: uxui
description: UX/UI rules to apply on every UI task. Use whenever designing, building, reviewing, restyling or fixing any screen, page, component, form, dashboard, landing page, poster-like web page or app layout, in any framework (HTML/CSS, React, Tailwind, Flutter, etc.), even when the request only says "make a page" or "fix the layout". Covers targets and motor effort (Fitts), choices (Hick), familiarity (Jakob), Gestalt grouping, hierarchy, color and contrast (WCAG), typography including Thai text, spacing, states and feedback, forms, accessibility and UX writing. Works together with the unslop skill for visual character.
---

# UX/UI skill

กฎในไฟล์นี้เป็น **checklist ที่ใช้งานได้ทันที** รายละเอียด ที่มา และแหล่งอ้างอิงของแต่ละหัวข้ออยู่ใน `references/<slug>.md`
ให้เปิดอ่านเฉพาะไฟล์ที่เกี่ยวกับงานตรงหน้า ไม่ต้องโหลดทั้งหมด

## วิธีใช้

1. **ก่อนออกแบบ:** ระบุว่าใครใช้ ทำงานอะไรบนหน้านี้ และ action หลักคืออะไร (ควรมีแค่ 1 อย่างต่อหน้า)
2. **ระหว่างทำ:** ไล่ตามหมวดด้านล่าง หมวดที่ไม่เกี่ยวข้องข้ามได้
3. **ก่อนส่งงาน:** ตรวจตาม "Final pass" ท้ายไฟล์ แล้วแก้ตามลำดับ spacing → color → type → อื่นๆ (ลำดับเดียวกับ unslop)
4. ถ้ากฎในนี้ขัดกับ design system หรือ style guide ของโปรเจกต์ ให้ทำตามของโปรเจกต์ และบอกเจ้าของว่าขัดกันตรงไหน

## 1. เป้ากดและแรงที่ใช้ (Fitts's Law): `references/fitts-law.md`
- เป้ากดบนจอสัมผัสต้องมีขนาด **อย่างน้อย 44×44 px** (Apple) หรือ 48×48 dp (Material) ขั้นต่ำของ WCAG 2.5.8 คือ 24×24 px ให้ขยายพื้นที่กดด้วย padding แทนการขยาย icon
- action หลักต้อง**ใหญ่และอยู่ใกล้**จุดที่สายตาหรือนิ้วอยู่ บนมือถือคนใช้มือเดียวบ่อย (Hoober 49%) อย่าวาง action หลักไว้มุมบนสุดที่เดียว แต่**อย่าอ้างโซนเขียว "ครึ่งล่าง" เป็นกฎ** (ผู้เขียนถอนแผนภาพแล้ว) และกลางจอแตะง่ายกว่าขอบ/มุม ดู `references/touch-gestures-haptics.md`
- ปุ่มอันตราย (ลบ, ยกเลิกคำสั่งซื้อ) ต้อง**ไม่อยู่ติด**ปุ่มที่กดบ่อย ให้เว้นระยะหรือแยกกลุ่ม ขอบจอ/มุมจอเป็นเป้า "กว้างไม่จำกัด" เฉพาะเมาส์ **จอสัมผัสไม่ได้ผล** อย่าอาศัยขอบ
- เว้นระยะระหว่างเป้ากด ≥ 8 px (Material/web.dev) เป้าที่เล็กกว่า 24px จะผ่าน WCAG 2.5.8 ได้ก็ต่อเมื่อวงกลม 24px กลางเป้าไม่ชนเป้าอื่น ใช้ `@media (any-pointer: coarse)` ขยายเป้าให้อุปกรณ์สัมผัส ทั้งแถวของ list/card ที่คลิกได้ต้องกดได้ทั้งแถว

## 2. จำนวนตัวเลือก (Hick's Law): `references/hicks-law.md`
- ยิ่งมีตัวเลือกให้ตัดสินใจมาก ยิ่งใช้เวลานาน ให้ลดตัวเลือกที่เห็นพร้อมกัน ด้วย **progressive disclosure**, ค่า default ที่ดี และการจัดกลุ่ม
- ไม่ต้องลดสิ่งที่ผู้ใช้ "ค้นหา" แบบรู้อยู่แล้วว่าจะหาอะไร (เช่น รายชื่อประเทศเรียง A–Z) เพราะกฎนี้ใช้กับการ "ตัดสินใจ"
- 1 หน้าควรมี primary action 1 อย่าง ที่เหลือเป็น secondary หรือ tertiary
- progressive disclosure ใช้ไม่เกิน **2 ระดับ** (ระดับ 3 ขึ้นไปทำให้ผู้ใช้หลง) ทางไปตัวเลือกรองต้องเห็นชัดและมี label บอกว่าข้างในมีอะไร
- ตั้ง default และไฮไลต์ตัวเลือกแนะนำ อย่าอ้างเลข "7 ตัวเลือก" (นั่นคือ Miller ไม่ใช่ Hick) รายการยาวที่ต้องสแกนให้เรียงลำดับ/จัดกลุ่มแทนการตัดทิ้ง

## 3. ความคุ้นเคย (Jakob's Law): `references/jakobs-law.md`
- ผู้ใช้คาดหวังให้หน้าเว็บทำงานเหมือนเว็บอื่นที่เคยใช้ อย่าแหก convention ของ logo (กลับหน้าแรก), ตะกร้า, ช่องค้นหา, การ login หรือลิงก์ขีดเส้นใต้ เพียงเพื่อให้ดู "แปลกใหม่"
- logo ชิดซ้ายบนและกดกลับหน้าแรกได้ (logo กลางทำให้กลับหน้าแรกใน 1 คลิกล้มเหลวมากกว่าราว 6 เท่า, NN/g) ควรมีลิงก์ "Home" ด้วย ลำดับเมนูซ้ำต้องคงเดิมทุกหน้า (WCAG 3.2.3) ใช้ control native และห้ามทำ scrolljacking
- ถ้าจะ innovate ให้ทำที่คุณค่าหลักของ product ไม่ใช่ที่ navigation และต้องดีกว่าชัดเจน ทดสอบกับผู้ใช้ และเปลี่ยนทีละน้อย (ให้ย้อนกลับได้ชั่วคราว) ดูเงื่อนไขใน reference

## 4. ภาระทางความคิดและการจัดกลุ่ม: `references/millers-law-cognitive-load.md`, `references/gestalt-principles.md`
- ข้อมูลยาวให้แบ่งเป็น chunk (เบอร์โทร 08x-xxx-xxxx, ฟอร์มยาวแบ่งเป็นขั้น)
- **ห้ามอ้าง 7±2 จำกัดจำนวนเมนู/แท็บ/การ์ด** Miller วัดความจำของรายการที่ต้องจำ (Cowan: ~4 chunk) ของที่มองเห็นอยู่คือ recognition ใช้ chunk กับสิ่งที่ผู้ใช้ต้องจำหรือพิมพ์ตาม และลด extraneous load (ตกแต่งที่ไม่สื่อความหมาย, ต้องมองสลับไปมา) โดยไม่ตัด intrinsic load ที่งานต้องใช้
- **Proximity:** ของที่เกี่ยวข้องกันต้องอยู่ใกล้กันมากกว่าของที่ไม่เกี่ยวข้อง (ระยะห่างภายในกลุ่ม < ระยะห่างระหว่างกลุ่ม)
- **Similarity:** ของที่ทำหน้าที่เหมือนกันต้องหน้าตาเหมือนกัน ถ้าทำหน้าที่ต่างกันต้องหน้าตาต่างกัน
- **Common region:** ใช้กรอบหรือพื้นหลังเพื่อจัดกลุ่ม เมื่อระยะห่างอย่างเดียวไม่พอ
- ลองใช้ระยะห่างก่อนใส่กรอบ กรอบซ้อนกรอบและบล็อกสีเต็มความกว้างเพิ่มความรก (NN/g) กรอบและระยะ override similarity ได้ ให้ทุกสัญญาณชี้ไปทางเดียวกัน
- **Similarity:** สีลิงก์ใช้กับของที่กดได้เท่านั้น ปุ่ม primary ต้องต่างจากปุ่มอื่น ห้ามใช้ icon เกือบเหมือนกันกับหมวดที่ไม่เกี่ยวกัน ลิงก์ในเนื้อความที่ต่างด้วยสีอย่างเดียวต้อง ≥ 3:1 กับข้อความรอบๆ หรือขีดเส้นใต้ (WCAG 1.4.1)
- **Figure-ground / continuity / closure:** modal, popover, toast ต้องแยกจากพื้นหลังได้ชัด (scrim หรือขอบ ≥ 3:1) card ที่โผล่ครึ่งใบตรงขอบบอกว่าเลื่อนต่อได้ ใช้เส้นเชื่อม step (uniform connectedness)
- ตรวจการจัดกลุ่มที่ 320px ด้วย (stack แล้วกลุ่มอาจห่างกันจนพัง)
- อย่าให้ผู้ใช้ต้องจำข้อมูลข้ามหน้า (recognition rather than recall)

## 5. ลำดับความสำคัญทางสายตา: `references/visual-hierarchy.md`
- 1 หน้ามีจุดเด่นหลัก 1 จุด สร้างด้วยขนาด, น้ำหนักตัวอักษร, contrast และตำแหน่ง ไม่ใช่ใส่สีทุกอย่าง | ทำ **squint test:** หรี่ตามองแล้วต้องเห็นลำดับ หัวข้อ → action หลัก → เนื้อหา
- ลดความเด่นของข้อความรองด้วยสีที่จางลง (แต่ยังผ่าน contrast) ไม่ใช่ลดขนาดจนอ่านไม่ออก | ใช้ขนาด ~3 ระดับ และให้หลายสัญญาณ (ขนาด+contrast+whitespace) ชี้จุดเด่นเดียวกัน อย่าเน้นหลายจุดพร้อมกัน; สื่อความสำคัญด้วยสีอย่างเดียวไม่ได้
- หน้าเนื้อหาให้มี heading ที่บอกข้อมูล, bullet, bold คำสำคัญ (คนสแกนแบบ F เมื่อไม่มีสัญญาณนำสายตา) อย่าวางของตามรูป F/Z โดยอ้างว่ามีงานวิจัย (Z ไม่มี eye-tracking ยืนยัน)

## 6. สีและ contrast: `references/color-theory-ui.md`, `references/contrast-wcag.md`, `references/color-palette-building.md`
- ข้อความปกติต้องมี contrast **≥ 4.5:1** ข้อความใหญ่ (≥ 24px หรือ ≥ 18.66px ตัวหนา) ต้อง **≥ 3:1** ขอบ input, icon และ focus ring ต้อง **≥ 3:1** กับพื้นหลัง
- ratio **ไม่ปัดเศษ** (#777 บนขาว = 4.478 ไม่ผ่าน, #767676 ผ่าน) ข้อยกเว้นเฉพาะ disabled, ตกแต่งล้วน, logo; placeholder/hover/focus text ต้อง 4.5:1; ลด alpha ลด contrast; gradient/รูปพื้นหลังให้วัดจุดต่ำสุด; ใช้ WCAG 2.2 ตัดสินผ่าน/ไม่ผ่าน (APCA/Lc ยังไม่ใช่มาตรฐาน, WCAG 3 ยังไม่เลือก algorithm)
- ลิงก์ในเนื้อความ: ขีดเส้นใต้ หรือต่างจากข้อความรอบ ≥ 3:1 และ ≥ 4.5:1 กับพื้น; ขอบ input ขอบ #ccc บนขาว (1.6:1) ไม่ผ่าน
- **ห้ามสื่อความหมายด้วยสีอย่างเดียว** (error ต้องมีข้อความหรือ icon ด้วย กราฟต้องมี label หรือ pattern)
- **ตาบอดสี** (`references/color-blindness.md`): ชาย ~4–8% หญิง ~0.5% สับสนแดง/เขียว/น้ำตาล/ส้มที่ lightness ใกล้กัน; สถานะใช้ **รูปทรงต่างกัน + ข้อความ + สี**, กราฟใช้ direct label/marker/dash, categorical ใช้ Okabe-Ito หรือ Tol (ไม่ผสม/ไม่ interpolate) แล้วเช็ก contrast แยก (เหลือง/ส้ม/ฟ้าบนขาวตก 3:1), ก่อนส่งทดสอบด้วย DevTools Rendering > Emulate vision deficiencies + grayscale
- ใช้สี accent **สีเดียว**กับ action หลัก, neutral ควรมี tint อ่อนๆ ของสีหลัก (OKLCH chroma ~0.003–0.02, hue เดียวกันทั้งระบบ) และสัดส่วนประมาณ 60-30-10 (heuristic ไม่ใช่กฎวัดได้)
- semantic colors (success/warning/error/info) ต้องสม่ำเสมอทั้งระบบ hue ตายตัวไม่ตามแบรนด์ ไม่ใช้ตกแต่ง และต้องมี icon/ข้อความคู่เสมอ (WCAG 1.4.1)
- สร้าง palette (`references/color-palette-building.md`): ตรึงตาราง L ร่วมทุก hue (50≈.97 … 600≈.54 … 900≈.30) ลด chroma ปลายสว่าง/มืด, เฉดชุดเดียวคงที่ ไม่ lighten/darken สด; ตัวอักษรขาวบน solid ใช้ L ≤ ~0.54 (ผ่าน 4.5 ใน 5 hue ที่คำนวณ), semantic = bg อ่อน + text เข้ม + solid; **ตรวจ ratio จริงเป็นตารางคู่ที่ใช้ทั้งชุด ทั้งสว่าง/มืด** (L ไม่ใช่ WCAG; ขอบ n300 บนขาว 1.69 ไม่ผ่าน) | HSL `l` เท่ากันไม่เท่ากันสว่าง | ข้อความเหลือง/warning บนขาวผ่านยาก ใช้พื้นอ่อน + ตัวเข้ม
- **Dark mode** (`references/dark-mode.md`): ออกแบบแยก ไม่ invert; พื้นเทาเข้ม (เช่น #121212) ไม่ใช้ #000/#fff สนิทกับข้อความ; elevation = พื้นชั้นบนสว่างขึ้น (3–4 ชั้น) ไม่พึ่งเงา; accent ใช้โทนสว่างและอิ่มน้อยลง และสลับสีตัวอักษรบนปุ่มเป็นสีเข้ม; ข้อความหลัก ~87%/รอง ~60% ของขาว แล้ว**วัดซ้ำทุกคู่ในโหมดมืด** (ชั้นสว่างสุด, ขอบ input ≥ 3:1); map token ตามบทบาท (`--surface`, `--text`) สองชุด + `color-scheme: light dark`; ตามค่าระบบและให้ผู้ใช้สลับได้ | ลักษณะที่ทำให้ดูเป็นงาน AI template ห้ามใช้: gradient ม่วง-น้ำเงิน, ข้อความ gradient, glow, glassmorphism ทุกจุด (ดู unslop)

## 7. Typography: `references/typography-basics.md`, `references/thai-typography.md`, `references/type-scale-fluid.md`
- body text บนจอขนาด **16px ขึ้นไป** ความยาวบรรทัด (measure) ประมาณ **45–75 ตัวอักษร**
- type scale ใช้อัตราส่วนคงที่ (1.2–1.333) ไม่เกิน 5–6 ขนาดต่อหน้า; fluid type ใช้เฉพาะหัวข้อใหญ่ `clamp(<min>rem, <rem> + <vw>, <max>rem)` ขอบเป็น rem ห้าม `vw` ล้วน (F94) ทดสอบซูม 200% (max ≤ ~2.5× min); variable font ระบุช่วงใน `@font-face`
- ขนาดเป็น `rem` (root 100%) ไม่ล็อก px/`vw` ล้วน; line-height เป็นเลขไม่มีหน่วย ≥ 1.5; เพดาน measure 80 (`max-width: 65ch`); ห้ามใช้ weight บาง (≤300) กับ body; กล่องข้อความต้องไม่พังเมื่อผู้ใช้ปรับ text spacing (WCAG 1.4.12)
- line-height: ภาษาอังกฤษประมาณ 1.5 ส่วน**ภาษาไทยใช้ 1.6–1.8** เพราะสระบน สระล่าง และวรรณยุกต์ซ้อนกันได้ หัวข้อใช้ค่าต่ำกว่า body ได้ แต่ต้องไม่ทำให้วรรณยุกต์ชนกัน
- **ห้ามใส่ letter-spacing กับข้อความไทย** และห้ามใช้ uppercase หรือ tracked label กับข้อความไทย
- ฟอนต์ไทยที่ใช้ได้ดี: IBM Plex Sans Thai, Noto Sans Thai, Anuphan, LINE Seed Sans TH, Sarabun ถ้าต้องอ่านยาวหรือผู้ใช้สูงอายุ ให้ใช้แบบมีหัว (looped)
- ตัวเลขในตารางใช้ `font-variant-numeric: tabular-nums` และชิดขวา
- ไทย: ตั้ง `lang="th"`, ห้าม `word-break: break-all` กับข้อความไทย (ตัดกลางคำ), จุดที่ต้องตัดเองใช้ `<wbr>`/ZWSP, ใช้ `text-align: start` ไม่ justify, ห้าม `height` ตายตัว/`line-height:1` กับกล่องข้อความไทย (วรรณยุกต์ถูกตัด); ค่า 1.6–1.8 เป็น heuristic ให้ทดสอบกับ "ปั้ ขึ้ ผู้"

## 8. Spacing และ layout: `references/spacing-grid.md`, `references/responsive-layout.md`
- ใช้ spacing scale ฐาน 4 หรือ 8 (4, 8, 12, 16, 24, 32, 48, 64) ห้ามใช้ค่าสุ่ม
- กฎ internal ≤ external: padding ภายในกล่องต้องไม่มากกว่าระยะห่างระหว่างกล่อง (ระยะในกลุ่ม < ในกลุ่มย่อย < ระหว่าง section ให้เห็นชั้นชัด) เป็น convention จาก proximity ไม่ใช่ spec
- ประกาศ spacing เป็น token (`--s1..--s8`) ใช้ครึ่งขั้น 4 เฉพาะของเล็ก (chip, icon gap); ปุ่ม/input padding อยู่บน scale (เช่น 8×16 ไม่ใช่ 6×10); ไม่ต้องบังคับให้ทุกขนาดหาร 8 ลงตัว
- คอลัมน์ใช้ CSS Grid + `gap` (ไม่ใช้ margin ซ้อน): `repeat(auto-fit, minmax(min(100%, 240px), 1fr))`; 12 คอลัมน์/gutter 24px เป็นค่าตั้งต้นของ Bootstrap ไม่ใช่กฎ; กล่องข้อความใช้ `min-height` ไม่ล็อก `height` (WCAG 1.4.12)
- ออกแบบ mobile-first: base CSS = จอเล็ก แล้วเพิ่ม `min-width` ตั้ง breakpoint ตามจุดที่เนื้อหาเริ่มพัง (ลากหน้าต่างดู) ไม่ใช่ตามรุ่นมือถือ; ใส่ `<meta name="viewport" content="width=device-width, initial-scale=1">` และห้าม `user-scalable=no`/`maximum-scale`
- ต้องไม่เลื่อนสองมิติที่ 320 CSS px / zoom 400% (WCAG 1.4.10) และข้อความขยายถึง 200% (1.4.4); ห้ามซ่อนเนื้อหาสำคัญบนจอเล็ก | component ที่ย้ายที่วางได้ (card, widget) ใช้ container query (`container-type: inline-size` + `@container`) ส่วน layout ระดับหน้าใช้ media query
- fluid type `clamp()` ใช้กับหัวข้อใหญ่เท่านั้น ขอบและพจน์ในเป็น rem (ห้าม `vw` ล้วน) body ไม่ fluid และต้องทดสอบ zoom 200% | thumb zone: ห้ามอ้างแผนภาพโซนเป็นข้อเท็จจริง (Hoober เองขอให้เพิกเฉย) คนจับเครื่องเปลี่ยนบ่อย ให้เป้าใหญ่พอและไม่พึ่งมุมบนเพียงจุดเดียว

## 9. States และ feedback: `references/states-feedback.md`, `references/doherty-threshold-feedback.md`, `references/microinteractions-motion.md`
- component ต้องครบทุก state: default, hover, **focus-visible**, active, disabled, loading
- ทุกหน้ามี **empty state** (บอกว่าทำไมว่าง และปุ่มทำต่อ), **error state** (บอกว่าผิดอะไรและแก้อย่างไร) และ **loading state**
- focus-visible ต้องเห็นชัด ring ≥ 3:1 กับพื้น ห้าม `outline:none` โดยไม่ทดแทน (WCAG 2.4.7/1.4.11) hover เป็นส่วนเสริม ห้ามเป็นสัญญาณเดียว disabled ต้องมีเหตุผลบอก
- ห้ามแสดง empty ก่อนโหลดเสร็จ แยก empty 3 แบบ: ยังไม่มีข้อมูล (ปุ่มสร้างอันแรก), ค้นหา/กรองไม่พบ (ปุ่มล้างตัวกรอง), ล้างครบ (ยืนยันสั้นๆ) error ฝั่งระบบต้องมี "ลองใหม่" และเก็บ input เดิม success แบบ passive ใกล้จุดที่กด (`role="status"`) ไม่ใช้ toast กับ error
- ตอบรับ input ภายใน ~100ms (pressed/disabled/optimistic) ให้ดูทันที ตั้งเป้าให้ผู้ใช้กับระบบไม่รอกันที่ < ~400ms (Doherty เป็นแนวทาง ไม่ใช่ค่าตายตัว) INP ดี ≤ 200ms (การเลือก indicator/optimistic/CWV: หมวด 32)
- action ที่ย้อนกลับไม่ได้ต้องให้ยืนยัน หรือดีกว่านั้นคือให้ **undo** ได้
- **Microinteraction/motion** (`references/microinteractions-motion.md`): ก่อนทำ animation ระบุ trigger → rules → feedback → loop/mode และตอบได้ว่ามันช่วยผู้ใช้อย่างไร ถ้าตอบไม่ได้ให้ตัด | ระยะเวลา: toggle/hover/press ~100–150ms, dropdown/tooltip 150–200ms, modal/sheet 200–300ms, ไม่เกิน 400ms (NN/g: 100–500ms, 500 รู้สึกลาก) ของที่เกิดบ่อยให้สั้นกว่า ออกเร็วกว่าเข้า ไม่ใช้ค่าเดียวทั้งระบบ
- easing: ease-out ตอนเข้า/ตอบ input, ease-in ตอนออก ห้าม `linear` ยกเว้น progress/loop; animate เฉพาะ `transform`/`opacity` ห้าม `transition: all`
- ต้องมี `@media (prefers-reduced-motion: reduce)` ตัด parallax/slide/zoom/autoplay แต่**คง feedback** (fade/สี) ไม่ลบทั้งหมด; JS animation ต้องฟัง `matchMedia(...).change`; เคลื่อนไหวที่เริ่มเอง > 5 วินาทีต้องมี pause/stop (WCAG 2.2.2)

## 10. ฟอร์ม: `references/form-design.md`, `references/validation-errors.md`
- **label อยู่เหนือช่อง**เสมอ ห้ามใช้ placeholder แทน label
- **placeholder ต้องเป็นคำสั่งหรือคำแนะนำ** เช่น "กรอกชื่อจริง" ห้ามใส่ข้อมูลตัวอย่าง เช่น "สมชาย" (กฎของเจ้าของ)
- ฟอร์มใช้คอลัมน์เดียว จัดกลุ่มช่องที่เกี่ยวข้อง และทำเครื่องหมายช่องที่ **ไม่บังคับ** (ถ้าช่องส่วนใหญ่บังคับ)
- ช่องสั้นที่สัมพันธ์กันจริง (วัน/เดือน/ปี, จังหวัด/รหัสไปรษณีย์) อยู่แถวเดียวกันได้ แต่ห้ามแบ่งทั้งฟอร์มเป็น 2 คอลัมน์ ชุด radio/checkbox ใช้ `fieldset` + `legend` รูปแบบที่ต้องเห็นตลอดเขียนเป็น hint นอกช่อง (`aria-describedby`)
- ใช้ `type`, `inputmode` และ `autocomplete` ให้ถูก (email, tel, one-time-code, postal-code) เลขบัตร/บัญชี/รหัสไปรษณีย์ใช้ text + `inputmode="numeric"` ไม่ใช้ `type="number"`
- validate ตอน blur หรือ submit ไม่ใช่ทุก keystroke และไม่ flag ตอน focus (เมื่อ error ค้างอยู่ตรวจซ้ำทุก keystroke ให้หายทันทีที่ถูก) server ต้องตรวจซ้ำเสมอ
- error อยู่**ใต้ช่องนั้น**เป็นข้อความ (ไม่ใช่สี/tooltip อย่างเดียว) ผูกด้วย `aria-describedby` + `aria-invalid="true"` เฉพาะหลังตรวจแล้วผิด และไม่ล้างค่าที่กรอก (WCAG 3.3.1)
- ฟอร์มยาว/หลายข้อ: เพิ่ม error summary บนสุดที่ลิงก์ไปแต่ละช่อง ข้อความตรงกับ inline แล้วย้าย focus ไป summary หรือช่องแรกที่ผิด (เลือกแบบเดียวทั้งระบบ) ไม่ disable ปุ่มส่งทั้งที่ยังไม่บอกว่าผิดอะไร
- ข้อความ error = เกิดอะไร + แก้อย่างไร (3.3.3) ใช้คำเดียวกับ label ไม่ใช้ "invalid/ไม่ถูกต้อง" ไม่โทษผู้ใช้ ธุรกรรมเงิน/ลบข้อมูลต้อง undo, ตรวจทาน หรือยืนยันได้ (3.3.4)

## 11. Accessibility: `references/accessibility-foundations.md`, `references/screen-readers-aria.md`
- เป้าหมาย WCAG 2.2 **AA**; POUR เป็นกรอบคิด ตัดสินด้วย success criterion แต่ละข้อ
- ใช้ semantic HTML ก่อน (`button`, `a href`, `label`, `nav`, `main`, `h1–h6` เรียงลำดับ, `lang="th"`) **ARIA rule 1:** มี native element ที่ทำได้อยู่แล้วให้ใช้ตัวนั้น; ใส่ `role` แล้วต้องเขียน keyboard/focus เอง (ARIA ไม่เพิ่ม behavior) ห้าม `role="presentation"`/`aria-hidden` บนของที่ focus ได้
- ใช้คีย์บอร์ดได้ทั้งหน้า (2.1.1) ลำดับ tab ตรงกับที่เห็น ไม่ใช้ `tabindex` บวก มี skip link
- focus เห็นชัด (2.4.7) ใช้ `:focus-visible` ring ≥ 3:1 ห้ามลบ outline โดยไม่มีของใหม่แทน; **2.4.11 Focus Not Obscured (AA):** sticky header/footer/banner ห้ามบัง element ที่ focus จนมองไม่เห็นเลย ใช้ `scroll-padding` (อย่าสับกับ Focus Appearance = 2.4.13 AAA)
- เป้ากด ≥ **24×24 CSS px** (2.5.8 AA; เล็กกว่าต้องผ่านข้อยกเว้น spacing/inline/equivalent) และตั้ง 44 บนจอสัมผัส
- alt ตามหน้าที่ของรูป: ตกแต่ง `alt=""`, ให้ข้อมูล = ไม่กี่คำเทียบเท่า, รูปในลิงก์/ปุ่ม = บอกปลายทาง/การกระทำ, กราฟซับซ้อน = alt สั้น + คำอธิบาย/ตารางในหน้า
- ปุ่ม icon, ลิงก์, ช่องฟอร์มต้องมี accessible name (`aria-label` / `label`) ห้ามว่าง; ชื่อต้องมีคำเดียวกับป้ายที่เห็น (2.5.3) ไม่ใส่ role ในชื่อ
- landmark: `main` 1 ตัว/หน้า, `nav`/`section`/`form` ที่ซ้ำหรือเป็น region ต้องมี `aria-label` ไม่ซ้ำกันและไม่ใส่คำว่า "navigation" ในชื่อ
- ข้อความสถานะ/ผลลัพธ์ที่ไม่ย้าย focus ใช้ `role="status"` (error ด่วนเท่านั้นที่ใช้ `role="alert"`) และ region ต้องอยู่ใน DOM ก่อนเติมข้อความ; widget ซับซ้อน (dialog, tabs, menu) ทำตาม ARIA APG
- ทดสอบด้วยคีย์บอร์ดจริงและ screen reader (NVDA+Chrome/Firefox ปุ่ม D/H/F และ TalkBack/VoiceOver) อย่างน้อยหนึ่งรอบ เครื่องมืออัตโนมัติจับได้ไม่ครบ

## 12. UX writing: `references/ux-writing.md`
- ข้อความบนปุ่มให้บอกผลลัพธ์เป็นคำกริยา เช่น "บันทึกการเปลี่ยนแปลง" หรือ "ส่งคำขอ" ไม่ใช้ "ตกลง" หรือ "Submit"
- ใช้ภาษาไทยที่เป็นธรรมชาติ ไม่แปลตรงตัวจากอังกฤษ สั้น ชัด และใช้ศัพท์เดียวกันทั้งระบบ
- กล่องยืนยันที่เสี่ยงให้ปุ่มบอกผลแต่ละทาง ("ออกจากหน้านี้" / "อยู่ต่อ") ไม่ใช้ "ใช่/ไม่ใช่" ป้ายต้องตรงกับสิ่งที่เกิดจริง (ยังไม่ได้จอง ห้ามเขียน "จองเลย") ลิงก์ไม่ใช้ "คลิกที่นี่"
- Error = เกิดอะไร + ทำอย่างไรต่อ วางใกล้จุดที่ผิด ไม่โทษผู้ใช้ ไม่ใช้ "ไม่ถูกต้อง/invalid" หรือ code เปล่าๆ ไม่เปิดด้วย "อุ๊ปส์" และไม่ใส่มุกในเรื่องเงินหรือข้อมูลหาย (WCAG 3.3.3 ถ้าระบบรู้วิธีแก้ต้องบอก)
- Empty state ต้องบอกทางต่อพร้อมปุ่ม ไม่ใช่ "ไม่มีข้อมูล" เรื่องเงิน/ข้อมูลส่วนตัว/ค่าธรรมเนียมต้องเห็นทันที ไม่ซ่อนใน tooltip
- voice คงที่ tone ตามบริบท (จริงจังตอนเงิน/ความปลอดภัย อุ่นตอนสำเร็จ) ไม่สลับ "ฉัน/คุณ" เลี่ยง "เรา" ใน error เลือกระดับสุภาพ (ลงท้ายค่ะ/ครับ หรือไม่ใช้) แล้วคงที่ทั้งแอป
- ไม่ใช้ emoji เป็นป้ายหรือ icon

## 13. ตรวจงานด้วย Nielsen's 10 heuristics: `references/nielsen-10-heuristics.md`, `references/design-critique-checklist.md` และรีวิวงานดีไซน์ `design-critique-checklist.md`
- ก่อนส่งงานหรือรีวิวหน้าเดิม ไล่ 10 ข้อกับ flow หลัก: status, ภาษาผู้ใช้, undo/ทางออก, consistency, ป้องกัน error, recognition, shortcut, minimalism, error ที่บอกวิธีแก้, help
- จดผลเป็น `ข้อที่ฝ่าฝืน / ที่ไหน / severity 0–4 / ข้อเสนอแก้` เรียงงานแก้ตาม severity (4 ต้องแก้ก่อนปล่อย)
- เป็น rules of thumb ไม่ใช่ pass/fail: ฝ่าฝืนโดยมีเหตุผลได้ (เช่น hamburger บนมือถือ) แต่ต้องบอกเหตุผล ไม่แทน usability test | รีวิวจริงใช้ผู้ตรวจ 3–5 คนแยกกัน อย่าอ้าง "5 คนหาได้ 85%" กับ HE (เป็นของ test user)
- รีวิวงานดีไซน์ (`design-critique-checklist.md`): วัดกับเป้าหมาย/ผู้ใช้ที่ตกลงไว้ ไม่ใช่ "ชอบ/ไม่ชอบ"; ความเห็นเขียนเป็น `ที่ไหน → เป้าหมาย → ผลต่อผู้ใช้ → ทิศทาง` ห้ามคำคลุมเครือ (clean/pop); ลำดับแก้: เป้าหมาย/โครง → hierarchy → spacing → สี → type → รายละเอียด (a11y/ข้อมูลหายแก้ก่อนเสมอ)

## 14. ตารางข้อมูล, Dashboard และกราฟ: `references/data-tables-dashboards.md`, `references/charts-data-viz-ux.md`
- ใช้ `<table>` จริง มี `caption` และ `th scope` ตัวเลขเชิงปริมาณชิดขวา (หัวคอลัมน์ด้วย) + `tabular-nums` + ทศนิยมเท่ากัน ส่วน ID/เบอร์โทร/รหัสไปรษณีย์ชิดซ้ายได้
- sort = `button` ในหัวคอลัมน์ + `aria-sort` เฉพาะคอลัมน์ที่ sort; แยก sort / filter / hide ออกจากกัน filter ต้องเห็นและบอกจำนวนผล + ล้างได้
- ให้สลับ density (ตัวอย่าง 40/48/56 px ไม่ใช่มาตรฐาน) จำค่าที่เลือก บนจอสัมผัสแถวที่กดได้ ≥ 44 px; ใช้ `role="grid"` เฉพาะตารางที่โต้ตอบระดับเซลล์
- KPI card = ป้าย → ค่า → บริบท (เทียบช่วงก่อน/เป้า) แนวขึ้น/ลงไม่ใช้สีอย่างเดียว
- กราฟ: เลือกจากคำถามผู้ใช้ เริ่มที่ bar/line/scatter (position/length) เลี่ยง pie/donut/gauge/3D/stacked | สี: category=hue+lightness ต่าง, ลำดับ=ไล่ lightness, diverging เมื่อมีจุดกลางจริง, ไม่ใช้สีบอกขนาด/ไม่ใช้ rainbow | label ที่เส้น/แท่งแทน legend | ส่วนจำเป็น ≥3:1 มี alt สั้น+ยาว+ตาราง, tooltip เกิดตอน focus

## 15. ปุ่มและ CTA: `references/buttons-ctas.md`
- ปุ่ม = action, ลิงก์ = ไปที่อื่น; primary (เติมสี) **1 ตัวต่อหน้า/dialog** ที่เหลือ secondary (outline) / tertiary (text) แยกด้วย**สไตล์ ไม่ใช่ขนาด** ตำแหน่ง primary เหมือนกันทุกหน้า
- ป้ายปุ่ม = กริยา + ผลลัพธ์ 2–4 คำ ("ลบโปรเจกต์" ไม่ใช่ "ตกลง"); กริยาเฉพาะดีกว่า "ถัดไป"; ใช้คำเดียวกับ action เดียวกันทั้งระบบ
- ยืนยัน/ยกเลิก: **แหล่งขัดกัน** (Apple ยืนยันขวา, Microsoft ซ้าย) เลือกตามแพลตฟอร์มหลักของผู้ใช้แล้ว**คงที่ทั้งระบบ**; มือถือเรียงแนวตั้ง primary บน; DOM/tab order ต้องตรงกับที่เห็น; `Esc` = ยกเลิก
- disabled: ค่าเริ่มต้นคือปล่อยให้กดได้แล้ว validate + บอกว่าขาดอะไร; ถ้าต้อง disable ให้มีข้อความเหตุผลที่เห็นตลอด (ไม่ซ่อนใน tooltip) และใช้ `aria-disabled` ถ้าปุ่มต้องค้นเจอด้วยคีย์บอร์ด; ไม่มีสิทธิ์ตลอดไป = ไม่แสดง
- destructive: ห้ามเป็น primary/default, ไม่พึ่งสีแดงอย่างเดียว, ป้ายระบุสิ่งที่ลบ ("ลบโปรเจกต์"/"เก็บไว้"); action ที่ทำบ่อยและ undo ได้ใช้ undo แทน confirm, dialog เฉพาะของย้อนไม่ได้/หายาก

## 16. Navigation และ IA: `references/navigation-ia.md`
- ทำ IA ก่อน UI: open card sort หาการจัดกลุ่ม/ชื่อ (≥15 คน) แล้ว tree test พิสูจน์โครง; card sort ไม่ใช่การพิสูจน์ hierarchy
- label ใช้คำของผู้ใช้ เฉพาะเจาะจง ไม่ใช้ถังรวม ("อื่นๆ/บริการ") ไม่ซ้ำกันข้ามหมวด
- มือถือ: ปลายทางหลัก 3–5 ใส่ tab bar ที่เห็นตลอด + label ข้อความ; อย่าซ่อนทางหลักใน hamburger (NN/g: ใช้เมนูลดลง งานช้าลง) ถ้าใช้ให้มีป้าย "เมนู"
- breadcrumb = ตำแหน่งในโครงสร้าง (ไม่ใช่ประวัติ) ใช้ `nav aria-label` + `aria-current="page"` ไม่ทำบนเว็บ 1–2 ระดับ; มือถือแสดง 1–2 ระดับท้าย
- บอกตำแหน่งปัจจุบันด้วยมากกว่าสี; เมนูซ้ำเรียงเหมือนเดิมทุกหน้า (WCAG 3.2.3) และหาหน้าได้ ≥ 2 วิธี (2.4.5)

## 17. จุดพีค จุดจบ และตำแหน่งในลิสต์ (Peak-End / Serial Position): `references/peak-end-serial-position.md`
- ผู้ใช้จำ flow จากจุดที่อารมณ์สุดและตอนจบ ไม่ใช่ค่าเฉลี่ย: แก้ friction/error ที่ขั้นท้ายและจุดเจ็บที่สุดก่อน แล้วค่อยแต่งความสวย
- หน้าจบ (ยืนยันคำสั่งซื้อ, onboarding เสร็จ) ต้องบอกผลชัด + next action 1 อย่าง ไม่ปิดด้วย upsell, exit pop-up หรือฟอร์มยาว
- ข้อความตอนระบบพัง: บอกว่าเกิดอะไร คาดว่าแก้เมื่อไร ไม่โทษผู้ใช้; ห้ามหน่วงเวลาเทียมเพื่อให้ดูทำงานหนัก
- เมนู/ลิสต์/tab bar: ของสำคัญสุดไว้ต้นและท้าย ของรองไว้กลาง แต่นี่คือข้อสรุปจากงานจำคำ ไม่ใช่ผลทดสอบเมนู ใช้เป็นแนวทางและทดสอบกับผู้ใช้จริง

## 18. Persona, Journey map, JTBD: `references/personas-journey-maps.md`
- persona ต้องมาจากวิจัยจริง (interview/survey/field study) ทุกฟิลด์มีที่มา ไม่มีที่มา = ติดป้าย "assumption"; เก็บเฉพาะรายละเอียดที่เปลี่ยนการออกแบบ ไม่แทน user testing
- journey map: 1 actor ต่อ 1 map + scenario ที่มีข้อมูลรองรับ, phases → action สำคัญ → mindset (คำพูดจริง) → อารมณ์ → opportunity ที่มี owner/metric
- JTBD statement = งานในสถานการณ์เฉพาะ ไม่มีชื่อ solution/อุปกรณ์/demographics ("Help me…" หรือ "When…, I want to…, so I can…")

## 19. ความต่างที่เด่นและความสวย (Von Restorff / Aesthetic-Usability): `references/von-restorff-aesthetic-usability.md`
- ในกลุ่มของที่เหมือนกัน ให้ของ "ต่าง" แค่ 1 อย่าง (ปกติคือ primary action) ที่เหลือเงียบและสม่ำเสมอ ถ้าเน้นหลายจุดจะแย่งกันเอง
- ความต่างต้องมีมากกว่าสีอย่างเดียว (พื้น+น้ำหนัก+ป้าย, WCAG 1.4.1) และห้ามหน้าตาเหมือนโฆษณา (กล่องสีสด, animation, ตำแหน่ง banner/right rail) เพราะถูกข้าม (banner blindness)
- ความสวยทำให้ผู้ใช้ให้อภัยปัญหา**เล็ก**เท่านั้น ห้ามใช้เป็นข้ออ้างข้าม usability test และตอนทดสอบให้ดูสิ่งที่ผู้ใช้ทำ ไม่ใช่แค่คำชม

## 20. ภาพและ Illustration: `references/imagery-illustration.md`
- ภาพต้องให้ข้อมูลที่ข้อความให้ไม่ได้ ไม่งั้นตัดออก (NN/g: ภาพตกแต่งและ stock คนทั่วไปถูกมองข้าม); ที่ต้องสร้างความเชื่อ (ทีม, สินค้า) ใช้ภาพจริง/screenshot จริง; illustration ใช้กับแนวคิดนามธรรม
- ทดสอบ generic: เอาภาพไปไว้บนเว็บคู่แข่งแล้วใช้ได้เหมือนกัน = ไม่ผ่าน; ชุด illustration ต้องมีกติกาเดียว (stroke, มุม, palette ≤ 4–5 สี, สัดส่วน)
- `<img>` ใส่ `width`/`height` ตามไฟล์จริง + `height:auto` กัน layout shift; ภาพที่ดีไซน์กำหนดสัดส่วนใช้ `aspect-ratio` + `object-fit: cover` + `object-position` ชี้จุดสนใจ; โลโก้/screenshot/กราฟใช้ `contain` ห้ามปล่อย `fill` (บิด)
- จุดสนใจเปลี่ยนตามจอ = art direction ใช้ `<picture>`+`media`; ภาพเดิมคนละขนาดใช้ `srcset`+`sizes` (อย่าปนกัน)
- ข้อความสำคัญไม่ฝังในรูป (WCAG 1.4.5); alt ตามหน้าที่ (ตกแต่ง `alt=""`) และตรวจที่ 320px ว่าใบหน้า/ของสำคัญไม่ถูก crop

## 21. Dark patterns และจริยธรรม: `references/dark-patterns-ethics.md`, `references/cognitive-biases-ux.md`
- ห้ามใช้ deceptive pattern (Brignull/deceptive.design 18 ประเภท): confirmshaming, preselection, hidden costs/subscription, fake urgency/scarcity/social proof, disguised ads, nagging, trick wording; โน้มน้าวได้เมื่อข้อมูลจริงและผู้ใช้เลือกได้อย่างเต็มใจ; bias (anchoring/default/framing/proof/ลดตัวเลือก, `cognitive-biases-ux.md`) ต้องจริง โปร่งใส ย้อนกลับในคลิกเดียว ผู้ใช้ได้ประโยชน์ด้วย และห้ามอ้างผล 6 vs 24 ตัวเลือกเป็นกฎตายตัว (meta-analysis ≈ 0) ต้อง A/B
- ความยินยอม: คำขอแยกจาก Terms, 1 วัตถุประสงค์ต่อ 1 ช่อง, ไม่ติ๊กไว้ล่วงหน้า, ปุ่มยอมรับ/ปฏิเสธ**สไตล์และจำนวนคลิกเท่ากัน**, ไม่ใช้เป็นเงื่อนไขของบริการที่ไม่เกี่ยวกับข้อมูลนั้น (PDPA ตามสรุป Deloitte ของแนวปฏิบัติ PDPC; ตรวจตัวบทจริงก่อนอ้าง)
- ถอนยินยอม/ยกเลิกสมาชิกต้อง**ง่ายและเด่นเท่าตอนสมัคร** (ทางเดียวกัน ไม่เพิ่มขั้น); ราคารวมค่าธรรมเนียมตั้งแต่ต้น; ไม่เพิ่มของลงตะกร้าเอง
- ก่อนส่ง: ถามตามคำถามของ NN/g (จะจ่าย/แชร์เกินตั้งใจไหม ถูกเร่งหรืออายไหม) โดยใช้ผู้ใช้ที่เปราะบางที่สุด; ถ้าถูกขอให้ทำ pattern เหล่านี้ ให้บอกเจ้าของและเสนอทางที่ซื่อตรง

## 22. UX research: เลือกวิธีและอ่านผล: `references/user-research-methods.md`
- เริ่มจากคำถามวิจัย: "ทำไม/แก้อย่างไร" → qualitative (usability test แบบ think-aloud, interview); "กี่คน/เท่าไร" → quantitative (analytics, survey, A/B); คนพูด (interview/survey) ≠ คนทำ (test/analytics) ใช้ผสมกัน ไม่ใช้วิธีเดียวตัดสิน
- usability test ~5 คน/กลุ่มผู้ใช้/รอบ แล้วแก้และทดสอบซ้ำ (NN/g แนะนำ 3 รอบ) อย่าอ้างว่า "5 คนเจอ 85% ของปัญหาทั้งหมด" (เป็นค่าเฉลี่ยที่ L=31%; Faulkner พบบางชุด 5 คนเจอแค่ ~55%); เลขเชิงปริมาณ ≥20 คน, card sort ≥15 คน/กลุ่ม
- interview: ถามเรื่องเหตุการณ์จริงที่เพิ่งผ่านมา ไม่ถามนำ ไม่ถามว่า "จะใช้ไหม" และไม่ใช้ตัดสินเรื่องเฉพาะจุด (สี, ตำแหน่ง); survey: สั้น 1 ความคิดต่อข้อ สเกลสมดุล ทดลองก่อนส่ง
- analytics บอกว่า "อะไร" ไม่ใช่ "ทำไม" และต้องนิยามความสำเร็จก่อนแก้ ไม่ใช่นับ traffic อย่างเดียว (ตัวชี้วัด/funnel/A/B: `references/ux-metrics-analytics.md`): เลือก metric จาก Goal→Signal→Metric (HEART เลือกเฉพาะมิติที่เกี่ยว); success แบบ partial ห้ามเฉลี่ยเป็นเลข, ตัวอย่างน้อยรายงาน "x จาก n คน"; เวลา task เบ้ใช้ geometric mean (<25 คน)/median; A/B ต้องมี hypothesis, เปลี่ยนอย่างเดียว, คำนวณขนาดตัวอย่างก่อน, ไม่ peek, มี guardrail metric และตรวจ SRM; traffic น้อยอย่าทำ A/B

## 23. Usability testing ลงมือทำ: `references/usability-testing.md` (เลือกวิธี/จำนวนคนดู `user-research-methods.md`)
- task = สถานการณ์จริง + ให้ "ลงมือทำ" + ไม่ใส่ชื่อเมนู/ปุ่ม/ขั้นตอน แต่ให้ข้อมูลที่ต้องใช้ครบ; กำหนดเกณฑ์สำเร็จก่อนทดสอบ และ pilot 1–2 รอบก่อนรอบจริง; think-aloud: ผู้ดำเนินการเงียบ ไม่ช่วย ไม่ถามนำ พูดได้แค่ "ตอนนี้คิดอะไรอยู่"; ถ้าเผลอชี้นำให้จดและตัดส่วนนั้นออก; ทดสอบ "ระบบ" ไม่ใช่ตัวผู้ใช้; SUS (10 ข้อ ไม่แก้คำ/ลำดับ): ข้อคี่ −1, ข้อคู่ 5−คะแนน, รวม ×2.5; 68 = ค่าเฉลี่ย ไม่ใช่เกณฑ์ผ่าน และไม่ใช่ %; น้อยกว่า ~20 คนห้ามชูตัวเลข; SUS ไม่บอกว่าแก้อะไร ต้องคู่กับ task success และ quote
- สรุปปัญหาเป็นข้อเท็จจริง (n/N คนเจอ) ให้ severity 0–4 (ความถี่, ผลกระทบ, ความถาวร) โดย ≥2–3 คนให้คะแนนแยกกัน; severity 4 แก้ก่อนปล่อย

## 24. Design tokens และ Design system: `references/design-tokens-systems.md` (สี/dark `color-theory-ui.md`, `dark-mode.md`)
- แยก 3 ชั้น: primitive (ค่าดิบ) → semantic (บทบาท เช่น `color-text`, `color-action`) → component (เฉพาะที่ต้อง override); component อ่านจาก semantic ไม่อ่าน primitive ตรงๆ; ธีม/dark เปลี่ยนที่ชั้น semantic
- ตั้งชื่อตามบทบาท ไม่ตั้งตามค่า (`color-text-danger` ไม่ใช่ `color-red`); ไม่มีเลขจำนวน token ที่ "ถูก" และ 3 ชั้นเป็น convention (Material) ไม่ใช่มาตรฐาน
- ใช้ CSS custom properties: นิยามที่ `:root` สลับธีมด้วยการ override ตัวแปร (var() ใช้ใน media query ไม่ได้), ค่าผิดชนิดตกเงียบๆ ใช้ `@property` ถ้าต้องการ fallback; ตรวจ contrast ของคู่ token ทุกธีม
- DTCG ยังเป็น draft ของ Community Group; design system ต้องมี owner/governance และไม่รับประกัน accessibility เอง

## 25. Icon และ Iconography: `references/iconography.md` (ปุ่ม `buttons-ctas.md`, contrast `contrast-wcag.md`)
- ค่าเริ่มต้นคือ **icon + label ที่เห็นตลอด** ไม่ซ่อนใน hover/tooltip (NN/g); icon เดี่ยวใช้เฉพาะความหมายเกือบสากล (home, search, print, close) และมีชื่อ; คิด icon ไม่ออกใน 5 วินาที หรือความหมายนามธรรม/อันตราย = ใช้ข้อความ
- ใช้ชุดเดียว: ขนาด (เช่น 16/20/24), stroke, มุม, outline/filled เหมือนกันทั้งระบบ; `stroke: currentColor` ให้สีตามข้อความ; จัดกึ่งกลางแนวตั้งกับข้อความ ไม่ใช่ baseline
- icon ที่จำเป็นต่อความเข้าใจ contrast ≥ 3:1 (WCAG 1.4.11); เป้ากด ≥ 24px (WCAG 2.5.8) แนะนำ 44px บนมือถือ เติมด้วย padding
- ปุ่ม icon อย่างเดียวมี accessible name บอกหน้าที่ (`aria-label`); icon ตกแต่งคู่ label ใส่ `aria-hidden="true"` (ห้ามใส่กับ element ที่ focus ได้); accessible name ต้องมีข้อความที่เห็น (2.5.3)
- ห้ามใช้ emoji แทน icon (ขนาด/สไตล์/contrast คุมไม่ได้ ต้องมี text alternative) ใช้ SVG ชุดเดียว

## 26. Onboarding และ First-run: `references/onboarding-empty-first-run.md` (states `states-feedback.md`, ปุ่ม `buttons-ctas.md`, dark pattern `dark-patterns-ethics.md`)
- ค่าเริ่มต้นคือ**ไม่มี onboarding**: ให้ทำ action แรกได้ทันที ไม่บังคับสมัคร/ตั้งค่าก่อนเห็นคุณค่า ใส่ default ที่สมเหตุสมผล เลื่อน setup ที่ไม่จำเป็น (NN/g, Apple); ใช้ onboarding เฉพาะเมื่อต้องมีข้อมูลก่อนเริ่ม, ขึ้นกับบริบทผู้ใช้ หรือฟีเจอร์แปลกใหม่
- ถ้ามี flow นำ: สั้น ข้ามได้ (Skip เห็นชัด ไม่แสดงซ้ำ หาดูทีหลังได้), ให้ลงมือทำ, 1 แนวคิดต่อขั้น; สอนด้วย tip ตามบริบทตอนฟีเจอร์ใช้ได้จริง แทน tutorial ยาวตอนเปิดครั้งแรก
- empty state ต้องมี 3 อย่าง: บอกสถานะ (ว่าง ≠ กำลังโหลด ≠ error), สอนว่าข้อมูลจะมาจากไหน/หน้าตาแบบไหน, และปุ่มหลัก 1 อันที่พาไปทำ; ห้ามเป็นหน้าว่างหรือเป็นทางตัน และอย่าโชว์ "ไม่มีรายการ" ระหว่างโหลด
- ขอ permission ตอนผู้ใช้เรียกฟังก์ชันที่ต้องใช้ พร้อมอธิบายประโยชน์ (pre-prompt ก่อน prompt ระบบ) และมีทางเลือกที่ไม่ต้องให้สิทธิ์; ขอ rating/ซื้อหลังได้ใช้จริง
- ตัวเลขตายตัว (กี่ขั้น/กี่วินาที) ไม่มีแหล่งยืนยัน อย่าอ้าง; ตรวจด้วยการทดสอบกับคนใหม่ว่าทำงานแรกได้โดยไม่ใช้ tutorial

## 27. Search และ Filter: `references/search-filter.md` (states `states-feedback.md`, ARIA `screen-readers-aria.md`, ภาษาไทย `thai-typography.md`)
- ช่องค้นหาเป็นกล่องพิมพ์ใน `<form role="search">` มี label จริง (ไม่ใช่ placeholder) วางบนสุดและมีทุกหน้า
- autocomplete = ARIA combobox: focus อยู่ที่ input, `aria-expanded`/`aria-controls`/`aria-activedescendant`, Down/Up/Esc/Enter; แสดง ≤ ~10 (desktop) / 4–8 (mobile), เลือกแล้วคัดลอกลงช่อง, ไม่ยัดสินค้า/รูปปน
- filter: chip ของตัวที่ใช้อยู่ + ล้างทั้งหมด + จำนวนผลใน `role="status"` (WCAG 4.1.3); option ที่ได้ 0 ผลให้ปิด/บอก
- no-results: บอก query, ชี้ตัวกรองที่ทำให้ว่าง, เสนอทางต่อ (ล้างตัวกรอง/แก้สะกด/คำใกล้เคียง) ห้ามขึ้นก่อนโหลดเสร็จ
- ค้นไทย: ไม่มีช่องว่างระหว่างคำ ต้องตัดคำ (ICU/newmm/`Intl.Segmenter`) + normalize + synonym ทับศัพท์ และเก็บ query ที่ได้ 0 ผลมาปรับ

## 28. เลือก component ให้ถูก: `references/ui-component-vocabulary.md` (glossary 60 ชิ้นเต็มอยู่ใน reference)
- สั่ง/เขียนด้วยชื่อมาตรฐาน + พฤติกรรม (modal หรือไม่, หายเองไหม) ใส่ aka เมื่อชื่อกำกวม (toast=snackbar, drawer=sheet)
- tooltip = ข้อความสั้น hover+focus ไม่มีปุ่มข้างใน ห้ามใส่ข้อมูลจำเป็น; popover = คลิกเปิด มี action ได้; toast = ยืนยันแล้วหายเอง ห้ามใช้กับ error; alert = ข้อความคงอยู่ไม่ขัดงาน ไม่ย้าย focus; modal = บังคับตัดสินใจ ไม่ใช้ใน checkout
- select = เลือกค่า (น้อยกว่า ~5 ใช้ radio); combobox = ต้องพิมพ์กรอง; dropdown menu = รายการ action ไม่ใช่ค่า | radio = เลือก 1 ในฟอร์ม; segmented control = สลับโหมดทันที; tabs = สลับ panel เนื้อหา | checkbox = รอ submit/เลือกหลายอัน; switch = มีผลทันที
- โหลด: ดูหมวด 32; flow หลายขั้น = stepper
- chip = กดได้ (filter/input); badge = ป้ายอ่านอย่างเดียว | sidebar = นำทางถาวร; drawer = แผงชั่วคราว; modal = บังคับตอบ | date picker = วันใกล้/ช่วงวัน; วันไกล พิมพ์ได้เสมอ | link = ไปที่อื่น (`<a>`); button = ทำ action (`<button>`)
- carousel: ≤ 5 frame, ไม่ auto-forward บนมือถือ, ข้อมูลสำคัญต้องมีที่อื่นด้วย (NN/g)

## 29. Modal, dialog และ bottom sheet: `references/modals-dialogs-sheets.md` (a11y `screen-readers-aria.md`, ปุ่ม `buttons-ctas.md`, motion `microinteractions-motion.md`)
- ใช้ modal เฉพาะเมื่อผู้ใช้ต้องตอบก่อนไปต่อ (เตือนย้อนไม่ได้, ขาดข้อมูลที่ flow ต้องใช้, ยืนยัน) error ที่แก้ inline ได้, เนื้อหายาว, checkout, ข้อมูลที่ต้องดูพื้นหลัง → inline / non-modal / หน้าใหม่; ห้ามซ้อน modal/sheet
- web ใช้ `<dialog>` + `showModal()` (ได้ inert, Esc, focus เข้า/คืน) ไม่เปิดด้วย `open`; ทำเองต้องมี `role="dialog"`, `aria-labelledby` ชี้หัวข้อ, inert พื้นหลัง, Tab วนใน dialog, คืน focus ไปที่ปุ่มที่เปิด
- ทุก dialog มี**ปุ่มปิดที่มองเห็น** ไม่พึ่ง Esc/คลิกนอกอย่างเดียว; dialog ที่มีฟอร์มค้างอยู่ไม่ปิดด้วยคลิกนอก (`closedby="closerequest"`) หรือถามก่อนทิ้ง
- initial focus: ย้อนกลับไม่ได้ → โฟกัส Cancel; เนื้อหายาว → โฟกัสหัวข้อ; Cancel ซ้าย / primary เดียวขวา ป้ายเป็นกริยา (ไม่ใช่ OK ลอยๆ)
- sheet มือถือ: มีปุ่ม X + รองรับ Back, ไม่ใช้แทนหน้า, ห้ามอ้างว่า "เอื้อมง่าย" เป็นเหตุผล (NN/g: ส่วนใหญ่ไม่จริง)

## 30. Landing page และ Marketing page: `references/landing-pages.md` (ปุ่ม `buttons-ctas.md`, ภาพ `imagery-illustration.md`, dark pattern `dark-patterns-ethics.md`)
- hero ต้องตอบ 3 ข้อโดยไม่เลื่อน: คืออะไร / ทำไมเลือก / ทำอะไรต่อ (headline = สิ่งที่ทำ+ผลลัพธ์, ไม่ใช่ "ยินดีต้อนรับ"/คำคม); CTA หลัก 1 ปุ่ม ป้ายเป็นกริยา; ทดสอบด้วยคนที่ไม่รู้จักแบรนด์ 5 วินาที (เป็นวิธีทดสอบ ไม่ใช่ผลวิจัย; ตัวเลขที่มีต้นทางคือ 10 วิ, Nielsen 2011)
- ภาพ hero = ผลิตภัณฑ์/screenshot จริง, ไม่ `loading="lazy"` ที่ภาพ LCP, ใส่ width/height, LCP ≤ 2.5 วิ (web.dev)
- section ละประเด็นเดียว หัวข้อขึ้นต้นด้วยคำที่มีข้อมูล; ลำดับตั้งต้น hero → proof → ประโยชน์/วิธีทำงาน → proof เต็ม → ราคา → FAQ → CTA (แนวปฏิบัติ ไม่ใช่กฎ)
- social proof ต้องจริง เจาะจง ตรวจสอบได้ (ชื่อ+ผลลัพธ์ หรือลิงก์แพลตฟอร์มภายนอก) วางใกล้จุดตัดสินใจ; ห้าม placeholder/รีวิวปลอม/ตัวเลขแต่ง ไม่มีของจริงให้ตัด section ทิ้ง
- ตรวจ AI template: gradient ม่วง→น้ำเงินเป็นค่าเริ่มต้น, ฟอนต์เดียวทั้งหน้า, การ์ด 3 ใบเท่ากัน, ทุก section จัดกลางเหมือนกัน, headline คลุมเครือ; แก้ด้วย token ของแบรนด์ + ให้ 1 ชิ้นเด่น + เนื้อหาจริง

## 31. Notification, toast และ banner: `references/notifications-toasts.md` (status `states-feedback.md`, ARIA `screen-readers-aria.md`, modal `modals-dialogs-sheets.md`)
- เลือกตามความเร่งด่วน: ผลเบาๆ → `role="status"`/toast; error → inline/banner คงอยู่จนแก้ (ห้าม toast เป็นที่เดียว); ต้องตัดสินใจ → modal; banner ทีละอัน ปิดได้ ไม่ sticky
- toast หายเองได้เมื่อผู้ใช้รู้ข้อมูลเดียวกันทางอื่น (WCAG 2.2.1); ไม่งั้นต้องปิดเอง/ขยายเวลาได้ ไม่มี spec กำหนดวินาที (Material 4–10 วิ ไม่ใช่เกณฑ์ WCAG) แบบมี Undo ให้นานกว่า, ≤ 3 บรรทัด, ทีละอัน, ใช้คีย์บอร์ดถึง
- ประกาศด้วย region `role="status"` ที่อยู่ใน DOM ตั้งแต่โหลดและไม่ย้าย focus; `role="alert"` เฉพาะ error ด่วน (ใช้กับเรื่องไม่สำคัญ = failure 4.1.3)
- push: ขอสิทธิ์หลังผู้ใช้เห็นคุณค่า + บอกว่าจะส่งอะไร, รวมกลุ่มเมื่อมีหลายอัน, ส่งเฉพาะที่เกี่ยวข้อง, ตั้งค่า/ปิดได้ในแอป

## 32. Mobile gesture และ safe area: `references/mobile-patterns-gestures.md`, `references/touch-gestures-haptics.md` (sheet `modals-dialogs-sheets.md`, เป้ากด `fitts-law.md`)
- ทุก swipe/drag/pinch ต้องมีปุ่ม/วิธี single-pointer ที่เห็นได้ (WCAG 2.5.1/2.5.7); destructive ต้อง undo; ไม่แย่งปัดจากขอบจอ (ชน back); safe area: `viewport-fit=cover` + `max(ระยะปกติ, env(safe-area-inset-*))`; sheet: `overscroll-behavior: contain`, grabber + ปัดลงปิด (HIG)
- Pointer Cancellation (2.5.2 A): ห้ามทำ action ตอน `pointerdown` ทำตอน up/click และยกเลิกได้; เขย่า/เอียงต้องมีปุ่มและปิดได้ (2.5.4); เป้า 24px = AA, 44px = AAA/HIG (ไม่ใช่ AA); NN/g แนะนำ ≥ 1 cm จริง
- Haptic: เสริมเท่านั้น (ปิดได้, ไม่เป็นช่องทางเดียว), สั้นเป็นเหตุการณ์แยก, ความหมายตรง pattern (success/error/selection), ตรงกับภาพ; เว็บ `navigator.vibrate` ไม่มีบน iOS Safari ต้องเรียกจาก user activation

## 33. Loading, skeleton และ perceived performance: `references/loading-skeleton-perceived-performance.md` (เวลา/feedback `doherty-threshold-feedback.md`, state `states-feedback.md`)
- เลือกตามเวลารอ: < 1s ไม่ต้องมี; ~2–10s skeleton (ทั้งหน้า ตรงโครงจริง ไม่ใช่แค่ header/footer) หรือ spinner + ข้อความ (module เดียว); ≥ 10s/upload progress bar + ประมาณเวลา + ยกเลิก; ห้าม "Loading…" ลอยๆ; skeleton ไม่ใช่กับ process และไม่แทนการ optimize จริง; shimmer เคารพ `prefers-reduced-motion`
- optimistic UI เฉพาะ action ที่คาดผลได้และย้อนได้ (like, ติ๊ก todo): rollback + บอกสาเหตุ + ลองใหม่ ห้ามกับจ่ายเงิน/ลบถาวร; แจ้ง SR ด้วย `role="status"`/`aria-busy` (WCAG 4.1.3)
- Core Web Vitals (p75 field): LCP ≤ 2.5s (แย่ > 4s) ภาพ LCP ห้าม `loading="lazy"` ใส่ `fetchpriority="high"` 1-2 ภาพ; INP ≤ 200ms (แย่ > 500ms); CLS ≤ 0.1 (แย่ > 0.25)
- กัน CLS: ภาพ/วิดีโอใส่ `width`/`height` หรือ `aspect-ratio`; skeleton/slot โฆษณาจองขนาดเท่าของจริง (`min-height`); ไม่แทรกแบนเนอร์เหนือเนื้อหาที่อ่านอยู่; animate ด้วย `transform`; ฟอนต์ใช้ fallback ใกล้เคียง + `size-adjust`

## 34. บริบทผู้ใช้ไทย: `references/thai-ux-context.md` (ฟอร์ม `form-design.md`, ตัวอักษร `thai-typography.md`) — ปุ่ม LINE Login ใช้ template ทางการ #06C755; เก็บ ISO/E.164 แสดง พ.ศ.(ค.ศ.+543)/เบอร์ไทย; เลขบัตร 13 หลัก `inputmode=numeric` ตรวจ checksum ไม่ใช่ `type=number`; เดาที่อยู่จากรหัสไปรษณีย์ไม่ได้ ใช้ตาราง; QR จ่ายเงินมีเวลาหมดอายุ+สถานะ+ปุ่มเปิดแอปธนาคาร

## 35. Card, list และการจัดวางเนื้อหา: `references/cards-lists-content-layout.md` (ตาราง `data-tables-dashboards.md`, type `typography-basics.md`, ไทย `thai-typography.md`)
- เลือกตามงาน: เปรียบเทียบ/ค้นหา/สแกนค่าเดียวกัน → list หรือ table; เรียกดู + เนื้อหาต่างชนิด/ต่างปริมาณ → card; รายการเหมือนกัน (ภาพ/สินค้า) → grid ธรรมดา ไม่ห่อ card ทีละใบ (NN/g)
- card = 1 แนวคิด, กดได้ทั้งใบ (1 ลิงก์หลัก), action รองแยกด้วย divider/เป็นปุ่มของตัวเอง, สัญญาณว่ากดได้ (ขอบ/พื้น/เงา); ของสำคัญไว้บน-ซ้าย (LTR) | ใช้ heading ชัด + bullet + ย่อหน้าสั้นให้สแกนแบบ layer-cake; F-pattern คือผลของหน้าที่ไม่มี heading/bullet ไม่ใช่เป้าหมาย; "Z-pattern" ไม่พบงานวิจัยรองรับ; เนื้อความ `max-width: ~65–75ch` (WCAG 1.4.8 ≤ 80 ตัวอักษร) line-height ≥ 1.5 และทนต่อ text spacing (1.4.12)

## 36. Alignment, rhythm และ whitespace: `references/visual-rhythm-alignment.md` (ระยะ `spacing-grid.md`, Gestalt `gestalt-principles.md`, ไทย `thai-typography.md`)
- ของที่เกี่ยวกันชิดเส้นร่วมเส้นเดียว (เส้นซ้ายหลัก 1-2 เส้น/หน้า) ตัวเลขชิดขวา ไม่กึ่งกลางย่อหน้ายาว; heading ชิดเนื้อหาที่นำมากกว่าย่อหน้าก่อนหน้า; ระยะตั้งชื่อตามบทบาท (ในกลุ่ม < ระหว่างกลุ่ม < section) จาก scale เดียว ใช้ `lh` เป็นหน่วยจังหวะได้ | optical alignment: play/สามเหลี่ยมเลื่อนเข้าหาศูนย์ถ่วง วงกลมขยายเล็กน้อย icon จัดตาม cap/x-height ปรับด้วยตา+blur test ไม่ใช่สูตร; `text-box-trim` เพิ่งเป็น Baseline ต้องมี fallback, `line-height-step`/`block-step` ยังเป็นร่าง ห้ามใช้ production; ไม่มีเลข whitespace "ที่เหมาะ" และไม่บังคับ baseline grid ทุกพิกเซล

## 37. Shadow, elevation และ depth: `references/shadow-elevation-depth.md` (dark `dark-mode.md`, token `design-tokens-systems.md`, modal `modals-dialogs-sheets.md`)
- เงา = บอกชั้นที่ลอยจริง (dropdown, modal, sticky, drag) ไม่ใช่ของตกแต่ง; ของที่นอนบนพื้นใช้เส้นขอบ/สีพื้นแทน ไม่ใส่เงาทุก card | ทำเป็น token 4–5 ระดับตามบทบาท (`--elev-1..3`) ไม่เขียนเงาเฉพาะจุด; สูงขึ้น = offset/blur มากขึ้น opacity ต่ำลง; hover ยกได้ 1 ระดับเฉพาะของที่กดได้ | เงาสมจริง: light source เดียว (offset x:y คงที่ เช่น 1:2), ซ้อน 2–5 ชั้น opacity ~5–10% ต่อชั้น แทนเงาดำเดี่ยวเข้ม, สีเงา hue เดียวกับพื้น (ดำโปร่งทำพื้นหม่น), เงาดูเป็นขอบดำ = opacity สูง/blur แคบ; อย่าแอนิเมตเงาซ้อนหลายชั้นตรงๆ | dark mode ชั้นบนสว่างกว่าแทนเงา | `forced-colors` บังคับ `box-shadow: none` ต้องมี border/outline สำรอง; ห้ามใช้เงาเป็นขอบ input/ปุ่มที่จำเป็น (WCAG 1.4.11 ต้อง 3:1), focus ring ใช้ outline ไม่ใช้ shadow; NN/g ยืนยันว่า signifier กดได้ช่วยจริง แต่ไม่แยกผลของเงาเดี่ยว

## 38. จิตวิทยาสีและวัฒนธรรม: `references/color-psychology-culture.md` (สี `color-theory-ui.md`, ตาบอดสี `color-blindness.md`) — สีสื่อความหมายคู่ข้อความ/icon เสมอ (WCAG 1.4.1); ห้ามอ้างว่า "แดงทำให้สอบแย่" (meta-analysis ≈ 0 หลังแก้ bias) หรือ "แดงเพิ่มยอดขาย" (ขึ้นกับความลึกส่วนลด) ต้อง A/B; สีประจำวันไทยเป็นธรรมเนียม ไม่ใช่สี status; สี sale แยกจาก error ด้วยข้อความ/รูปทรง
## 39. Tesler และ Postel: `references/teslers-law-postel.md` (ฟอร์ม `form-design.md`, error `validation-errors.md`) — ย้ายภาระจากผู้ใช้ไประบบ (default/autocomplete/auto-detect) แต่ไม่ซ่อนข้อมูลสำคัญ; รับ input กว้าง (เบอร์/เลขบัตรมีขีด เว้นวรรค +66 ได้) แล้ว normalize เก็บ E.164 แสดงรูปเดียว ยืนยันค่าที่ตีความ เดาเจตนาไม่ได้ให้ถาม และ server ตรวจซ้ำเสมอ ไม่ใช่ "รับทุกอย่าง" (RFC 9413)
## 40. Progress, checklist และเป้าหมาย (Goal-Gradient / Zeigarnik): `references/goal-gradient-zeigarnik.md`
- progress bar/step ต้อง**ตรงความจริง** บอก "ขั้นที่ x จาก y" เป็นข้อความ ใช้ `<progress>` + label; ห้ามเติมเร็วแล้วค้าง, ถอยหลัง, ค้างที่ 100% ถ้าวัดไม่ได้ใช้ indeterminate | checklist onboarding 3-7 ข้อ (แนวปฏิบัติ) แต่ละข้อมีปุ่มพาไปทำ, ข้าม/ซ่อน/กลับมาดูได้ ไม่บล็อกงานหลัก; ซ่อนเมื่อครบ | ให้ความคืบหน้าเริ่มต้น (endowed progress) ได้เฉพาะที่ **เสร็จจริง** ห้ามแต่งแถบ | ห้ามอ้างว่า Zeigarnik "พิสูจน์ว่าจำงานค้างได้ดีกว่า" (meta-analysis 2025 ไม่พบ) ใช้ Ovsiankina: บันทึก draft + ปุ่ม "ทำต่อ"; ห้าม nag, แถบปลอม, เป้าที่ไม่มีวันครบ (dark pattern ดูหมวด 21)
## 41. Checkout และ payment: `references/checkout-payment-ux.md` (ฟอร์ม `form-design.md`, ไทย `thai-ux-context.md`, dark pattern `dark-patterns-ethics.md`) — guest checkout เป็นทางที่เห็นชัดสุด ชวนสมัครหลังสั่งเสร็จ; ค่าส่ง/ภาษี/ยอดรวมเห็นก่อนกรอกที่อยู่ (ไม่โผล่ที่ review); วันที่ส่งถึงแทนจำนวนวัน; ไม่ถามซ้ำ (WCAG 3.3.7: ที่อยู่บิล=ที่ส่ง เป็น checkbox), `autocomplete` shipping/billing/cc-*, เลขบัตร text+`inputmode=numeric`; OTP ต้อง paste/autofill ได้ (3.3.8); ครอบช่องบัตรด้วยกรอบเฉพาะ+โลโก้ 1-2 อัน (ไม่ใช่ badge มั่ว); PromptPay QR แสดงยอด+ผู้รับ+เวลาหมดอายุ+สถานะ+ปุ่มเปิดแอป; ตัวเลข Baymard เป็นผลสำรวจ US กำลังทดสอบใหม่ ไม่ใช่กฎตายตัว
## 42. Login, sign-up และ authentication: `references/auth-login-signup.md` (ฟอร์ม `form-design.md`, a11y `accessibility-foundations.md`, ไทย `thai-ux-context.md`) — WCAG 3.3.8 (AA): ห้ามบล็อก paste/autofill (`current-password`/`new-password`/`one-time-code`, ห้าม `autocomplete=off`), OTP ช่องเดียวรับ paste ทั้งชุด, ต้องมีทางที่ไม่ต้องจำ/พิมพ์ถอดรหัสทุกขั้นรวม recovery | รหัสผ่านตาม NIST 800-63B-4: ยาว (เดี่ยว ≥15, รับ ≥64), ห้ามบังคับตัวใหญ่/สัญลักษณ์/เปลี่ยนตามรอบ, ตรวจ blocklist+บอกเหตุผล, ให้ paste+แสดงรหัส, แสดงกฎก่อนพิมพ์ | passkey: `autocomplete="username webauthn"` + conditional UI, ชวนสร้างตอนสมัคร/กู้บัญชี/ตั้งค่า ไม่ใช่ตอนซื้อของ, มี fallback เสมอ | ไม่ให้พิมพ์อีเมล/รหัสซ้ำ, ไม่มี login wall ก่อนเห็นคุณค่า
## 43. Inclusive design และผู้ใช้สูงอายุ: `references/inclusive-design-older-users.md` (เป้ากด `fitts-law.md`, ภาษา `ux-writing.md`, ฟอร์ม `form-design.md`) — ออกแบบตามความสามารถ ไม่ใช่อายุ; WCAG 2.2 AA เป็นฐาน เป้ากด 44px, body ไทย ≥16–18px ขยายได้ 200%; ภาษาง่าย ประโยคสั้น ไม่มีคำปฏิเสธซ้อน; ฟอร์มรับหลายรูปแบบ ไม่ถามซ้ำ (3.3.7) ไม่บังคับจำรหัส (3.3.8) เตือนก่อนหมดเวลา (2.2.1) ช่องทางช่วยเหลืออยู่ที่เดิม+มีคนจริง (3.2.6); COGA เป็น Note ไม่ใช่ conformance; ตัวเลข NN/g มาจากผู้ใช้ตะวันตก ปี 2013 ใช้เป็นทิศทาง
## 44. Settings และ preferences: `references/settings-preferences.md` (ฟอร์ม `form-design.md`, component `ui-component-vocabulary.md`, dark pattern `dark-patterns-ethics.md`, ARIA `screen-readers-aria.md`)
- ใส่ใน settings เฉพาะสิ่งที่เปลี่ยนไม่บ่อย ของที่ใช้บ่อยหรือเฉพาะ task อยู่ใกล้ feature นั้น; มีให้น้อย จัดกลุ่มตามงานผู้ใช้ (Android: ≥15 รายการ → subscreen + search) ไม่ทำซ้ำค่าระบบ; แสดงค่าปัจจุบันในรายการ; ใช้คำว่า "การตั้งค่า" คำเดียว
- ถาม "ผลเกิดเมื่อไหร่": **toggle = มีผลทันที ไม่มีปุ่ม Save**, ต้องกด Save/Next = checkbox, หลายตัวเลือกเลือก 1 = radio ≤~5, ห้ามปน toggle กับช่องที่ต้อง submit; autosave เฉพาะ toggle/segmented มี inline `role="status"` + rollback เมื่อพลาด; label อธิบายตอน "เปิด" ห้ามเปลี่ยนตามสถานะ `role="switch"` + Space
- default = ค่าที่คนส่วนใหญ่เลือก เป็นกลาง เสี่ยงต่ำ (ผู้ใช้ไม่ค่อยเปลี่ยน แต่ห้ามอ้าง % ที่ไม่มีแหล่ง); consent/marketing ห้าม pre-check (GDPR Recital 32); มีทางรีเซ็ต/ย้อนค่า

## Final pass (ตรวจก่อนส่งงาน)
- [ ] action หลักเด่นที่สุดและมีแค่ 1 อย่าง และ squint test ผ่าน | เป้ากด ≥ 44px บนมือถือ และปุ่มอันตรายแยกออกจากปุ่มอื่น
- [ ] contrast ผ่าน (ข้อความ 4.5:1, UI 3:1) และไม่มีจุดไหนสื่อด้วยสีอย่างเดียว, ทดสอบ vision deficiency emulation แล้ว (ถ้ามี dark mode: ตรวจทั้งสองโหมด)
- [ ] spacing มาจาก scale เดียวกัน และระยะในกลุ่ม < ระยะระหว่างกลุ่ม และเส้นซ้าย/ชิดขอบของที่เกี่ยวกันตรงกัน (หมวด 36)
- [ ] ข้อความไทยไม่มี letter-spacing, line-height ≥ 1.6 และวรรณยุกต์ไม่ชนกัน
- [ ] ครบทุก state: empty, loading, error, focus-visible; โหลด: ไม่มี layout shift, ภาพ LCP ไม่ lazy (หมวด 32)
- [ ] ฟอร์มมี label, placeholder เป็นคำสั่ง และ error บอกวิธีแก้ | settings: toggle=ผลทันที/checkbox=ต้อง Save ไม่ปนในฟอร์มเดียว, default เป็นกลาง, consent ไม่ติ๊กไว้ก่อน (หมวด 41)
- [ ] a11y: ใช้คีย์บอร์ดได้ทั้งหน้า เห็น focus ไม่ถูกบัง เป้ากด ≥ 24px, alt/ชื่อ control ครบ, `prefers-reduced-motion` ใช้งานได้; ไล่ screen reader แล้ว: landmark ครบ, control มีชื่อ+role+state, status ถูกประกาศ
- [ ] ตารางตัวเลข: ชิดขวา + tabular-nums, sort/filter ใช้คีย์บอร์ดได้, KPI มีบริบท | ปุ่ม: primary มี 1 ตัว ป้ายเป็นกริยา ลำดับยืนยัน/ยกเลิกคงที่ destructive ไม่เป็น primary และ disabled มีเหตุผลบอก | navigation: ทางหลักเห็นตลอด, label เฉพาะเจาะจง, รู้ตำแหน่งปัจจุบัน, เมนูเรียงคงที่
- [ ] ของที่เน้นมี 1 จุดต่อกลุ่ม ต่างด้วยหลายสัญญาณ ไม่ใช่สีอย่างเดียว และไม่เหมือนโฆษณา; ภาพทุกภาพมีหน้าที่ มี width/height หรือ aspect-ratio, ครอปไม่ตัดจุดสนใจ และผ่านทดสอบ generic
- [ ] ไม่มี deceptive pattern: ตัวเลือกยินยอม/ปฏิเสธเท่ากัน ไม่ติ๊กไว้ก่อน ถอน/ยกเลิกง่ายเท่าสมัคร ราคาไม่ซ่อน | ไล่ Nielsen 10 heuristics กับ flow หลักแล้วไม่มีปัญหา severity ≥ 3
- [ ] usability test: task ไม่มีคำใบ้, มี pilot, ปัญหามี severity จากหลายคน, SUS ไม่ถูกอ่านเป็น % | การตัดสินใจจาก research: ตรงกับคำถาม (say vs do), test ทำซ้ำหลังแก้, ไม่อ้าง "5 คน = 85%" เป็นการรับประกัน
- [ ] ค่าสี/spacing/radius มาจาก token ตามบทบาท ไม่ hard-code และคู่ token ผ่าน contrast ทุกธีม | icon: ชุดเดียว ขนาด/stroke สม่ำเสมอ, มี label เห็นตลอด (หรือเป็น icon สากลที่มีชื่อ), contrast 3:1, ปุ่ม icon มี aria-label, ไม่ใช้ emoji แทน icon
- [ ] first-run: ทำ action แรกได้โดยไม่ต้องสมัคร/tutorial, flow นำ (ถ้ามี) ข้ามได้, empty state มีสถานะ + คำสอน + ปุ่มหลัก 1 อัน, permission ขอตามบริบท | search/filter: label จริง, combobox ใช้คีย์บอร์ดได้, จำนวนผลประกาศได้, no-results มีทางไปต่อ, ค้นไทยตัดคำได้
- [ ] component: ใช้ชื่อ/ชนิดตามกฎคู่สับสนในหมวด 28 (ไม่ใช้ tooltip/toast กับข้อมูลจำเป็น, link/button ถูกชนิด) | modal/sheet: จำเป็นจริง, ใช้ `showModal()`/inert, มีปุ่มปิด+Esc, focus เข้า/คืนถูก, ไม่ซ้อน; gesture มีปุ่มคู่ + เผื่อ safe area
- [ ] landing: hero ผ่าน 5 วินาที, CTA หลัก 1 ปุ่ม, proof จริง, ภาพ hero ไม่ lazy, LCP ≤ 2.5 วิ; notification: error ไม่อยู่แค่ใน toast, toast หายเองมีข้อมูลซ้ำ/ขยายเวลาได้, ประกาศผ่าน `role="status"`, push ปิดได้ | card/list/layout: เลือก list/table เมื่อเปรียบเทียบ-ค้นหา, card เมื่อเนื้อหาไม่เหมือนกัน, card กดได้ทั้งใบ, บรรทัดเนื้อความ ≤ ~75ch, ไม่ออกแบบตามเดา F/Z | เงา: ใช้เฉพาะของที่ลอยจริงจาก token 4–5 ระดับ light source เดียว ไม่พึ่งเงาอย่างเดียวใน dark mode/forced-colors (หมวด 37) | checkout: guest ชัด, ค่าส่ง/ภาษีเห็นก่อนกรอกที่อยู่, ไม่มีค่าใหม่ที่หน้า review, autocomplete ครบ, QR มีเวลาหมดอายุ+สถานะ (หมวด 41)
- [ ] ไม่มีลักษณะของ AI template (ดู unslop)

**References:** ดัชนีโน้ตทั้งหมดอยู่ที่ `references/INDEX.md` (agent กลางคืนอัปเดตไฟล์นี้)
