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
- action หลักต้อง**ใหญ่และอยู่ใกล้**จุดที่สายตาหรือนิ้วอยู่ บนมือถือให้วางในโซนที่นิ้วโป้งเอื้อมถึง (ครึ่งล่างของจอ)
- ปุ่มอันตราย (ลบ, ยกเลิกคำสั่งซื้อ) ต้อง**ไม่อยู่ติด**ปุ่มที่กดบ่อย ให้เว้นระยะหรือแยกกลุ่ม
- ขอบจอและมุมจอบน desktop (เมาส์) เป็นเป้าที่ "กว้างไม่จำกัด" เหมาะกับเมนูที่ใช้บ่อย แต่**บนจอสัมผัสไม่ได้ผลแบบนี้** อย่าอาศัยขอบจอ
- เว้นระยะระหว่างเป้ากด ≥ 8 px (Material/web.dev) เป้าที่เล็กกว่า 24px จะผ่าน WCAG 2.5.8 ได้ก็ต่อเมื่อวงกลม 24px กลางเป้าไม่ชนเป้าอื่น ใช้ `@media (any-pointer: coarse)` ขยายเป้าให้อุปกรณ์สัมผัส
- ทั้งแถวของ list หรือ card ที่คลิกได้ ต้องกดได้ทั้งแถว ไม่ใช่แค่ตัวหนังสือ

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
- 1 หน้ามีจุดเด่นหลัก 1 จุด สร้างด้วยขนาด, น้ำหนักตัวอักษร, contrast และตำแหน่ง ไม่ใช่ใส่สีทุกอย่าง
- ทำ **squint test:** หรี่ตามองแล้วต้องเห็นลำดับ หัวข้อ → action หลัก → เนื้อหา
- ลดความเด่นของข้อความรองด้วยสีที่จางลง (แต่ยังผ่าน contrast) ไม่ใช่ลดขนาดจนอ่านไม่ออก
- ใช้ขนาด ~3 ระดับ และให้หลายสัญญาณ (ขนาด+contrast+whitespace) ชี้จุดเด่นเดียวกัน อย่าเน้นหลายจุดพร้อมกัน; สื่อความสำคัญด้วยสีอย่างเดียวไม่ได้
- หน้าเนื้อหาให้มี heading ที่บอกข้อมูล, bullet, bold คำสำคัญ (คนสแกนแบบ F เมื่อไม่มีสัญญาณนำสายตา) อย่าวางของตามรูป F/Z โดยอ้างว่ามีงานวิจัย (Z ไม่มี eye-tracking ยืนยัน)

## 6. สีและ contrast: `references/color-theory-ui.md`, `references/contrast-wcag.md`
- ข้อความปกติต้องมี contrast **≥ 4.5:1** ข้อความใหญ่ (≥ 24px หรือ ≥ 18.66px ตัวหนา) ต้อง **≥ 3:1** ขอบ input, icon และ focus ring ต้อง **≥ 3:1** กับพื้นหลัง
- ratio **ไม่ปัดเศษ** (#777 บนขาว = 4.478 ไม่ผ่าน, #767676 ผ่าน) ข้อยกเว้นเฉพาะ disabled, ตกแต่งล้วน, logo; placeholder/hover/focus text ต้อง 4.5:1; ลด alpha ลด contrast; gradient/รูปพื้นหลังให้วัดจุดต่ำสุด; ใช้ WCAG 2.2 ตัดสินผ่าน/ไม่ผ่าน (APCA/Lc ยังไม่ใช่มาตรฐาน, WCAG 3 ยังไม่เลือก algorithm)
- ลิงก์ในเนื้อความ: ขีดเส้นใต้ หรือต่างจากข้อความรอบ ≥ 3:1 และ ≥ 4.5:1 กับพื้น; ขอบ input ขอบ #ccc บนขาว (1.6:1) ไม่ผ่าน
- **ห้ามสื่อความหมายด้วยสีอย่างเดียว** (error ต้องมีข้อความหรือ icon ด้วย กราฟต้องมี label หรือ pattern)
- ใช้สี accent **สีเดียว**กับ action หลัก, neutral ควรมี tint อ่อนๆ ของสีหลัก (OKLCH chroma ~0.003–0.02, hue เดียวกันทั้งระบบ) และสัดส่วนประมาณ 60-30-10 (heuristic ไม่ใช่กฎวัดได้)
- semantic colors (success/warning/error/info) ต้องสม่ำเสมอทั้งระบบ hue ตายตัวไม่ตามแบรนด์ ไม่ใช้ตกแต่ง และต้องมี icon/ข้อความคู่เสมอ (WCAG 1.4.1)
- สร้างสเกล 50–900 ด้วย OKLCH: ตรึง L ต่อขั้น (50≈0.97 … 900≈0.30) ลด chroma ที่ปลายสว่าง/มืด แล้ว**ตรวจ ratio จริงทุกคู่** (L ไม่ใช่ตัววัด WCAG); HSL ใช้ `l` เท่ากันไม่ได้แปลว่าสว่างเท่ากัน
- ข้อความเหลือง/warning บนขาวผ่าน 4.5:1 ยาก ให้ใช้พื้นอ่อน + ตัวอักษรเข้ม
- dark mode ไม่ใช้ดำสนิท #000 กับขาวสนิท ให้ใช้พื้นเทาเข้ม และแสดงระดับความลึก (elevation) ด้วยความสว่าง ไม่ใช้เงา
- ลักษณะที่ทำให้ดูเป็นงาน AI template ห้ามใช้: gradient ม่วง-น้ำเงิน, ข้อความ gradient, glow, glassmorphism ทุกจุด (ดู unslop)

## 7. Typography: `references/typography-basics.md`, `references/thai-typography.md`
- body text บนจอขนาด **16px ขึ้นไป** ความยาวบรรทัด (measure) ประมาณ **45–75 ตัวอักษร**
- type scale ใช้อัตราส่วนคงที่ (1.2–1.333) และใช้ไม่เกิน 5–6 ขนาดต่อหน้า
- ขนาดเป็น `rem` (root 100%) ไม่ล็อก px/`vw` ล้วน; line-height เป็นเลขไม่มีหน่วย ≥ 1.5; เพดาน measure 80 (`max-width: 65ch`); ห้ามใช้ weight บาง (≤300) กับ body; กล่องข้อความต้องไม่พังเมื่อผู้ใช้ปรับ text spacing (WCAG 1.4.12)
- line-height: ภาษาอังกฤษประมาณ 1.5 ส่วน**ภาษาไทยใช้ 1.6–1.8** เพราะสระบน สระล่าง และวรรณยุกต์ซ้อนกันได้ หัวข้อใช้ค่าต่ำกว่า body ได้ แต่ต้องไม่ทำให้วรรณยุกต์ชนกัน
- **ห้ามใส่ letter-spacing กับข้อความไทย** และห้ามใช้ uppercase หรือ tracked label กับข้อความไทย
- ฟอนต์ไทยที่ใช้ได้ดี: IBM Plex Sans Thai, Noto Sans Thai, Anuphan, LINE Seed Sans TH, Sarabun ถ้าต้องอ่านยาวหรือผู้ใช้สูงอายุ ให้ใช้แบบมีหัว (looped)
- ตัวเลขในตารางใช้ `font-variant-numeric: tabular-nums` และชิดขวา
- ไทย: ตั้ง `lang="th"`, ห้าม `word-break: break-all` กับข้อความไทย (ตัดกลางคำ), จุดที่ต้องตัดเองใช้ `<wbr>`/ZWSP, ใช้ `text-align: start` ไม่ justify, ห้าม `height` ตายตัว/`line-height:1` กับกล่องข้อความไทย (วรรณยุกต์ถูกตัด); ค่า 1.6–1.8 เป็น heuristic ให้ทดสอบกับ "ปั้ ขึ้ ผู้"

## 8. Spacing และ layout: `references/spacing-grid.md`, `references/responsive-layout.md`
- ใช้ spacing scale ฐาน 4 หรือ 8 (4, 8, 12, 16, 24, 32, 48, 64) ห้ามใช้ค่าสุ่ม
- กฎ internal ≤ external: padding ภายในกล่องต้องไม่มากกว่าระยะห่างระหว่างกล่อง
- ออกแบบ mobile-first ตั้ง breakpoint ตามจุดที่เนื้อหาเริ่มพัง ไม่ใช่ตามรุ่นมือถือ
- จัด alignment ให้ตรงกันทั้งหน้า ใช้แนวซ้ายร่วมกันน้อยเส้นที่สุด

## 9. States และ feedback: `references/states-feedback.md`, `references/doherty-threshold-feedback.md`
- component ต้องครบทุก state: default, hover, **focus-visible**, active, disabled, loading
- ทุกหน้ามี **empty state** (บอกว่าทำไมว่าง และปุ่มทำต่อ), **error state** (บอกว่าผิดอะไรและแก้อย่างไร) และ **loading state**
- ตอบรับ input ภายใน ~100ms (pressed/disabled/optimistic) ให้ดูทันที ตั้งเป้าให้ผู้ใช้กับระบบไม่รอกันที่ < ~400ms (Doherty เป็นแนวทาง ไม่ใช่ค่าตายตัว) INP ดี ≤ 200ms
- เลือก indicator ตามเวลารอ: < 1s ไม่ต้องมี, ~2–10s ใช้ skeleton (ทั้งหน้า/รายการ) หรือ spinner + ข้อความ (ส่วนเดียว), ≥ 10s ใช้ progress bar แบบ determinate + ประมาณเวลา + ปุ่มยกเลิก ไม่แสดง "Loading…" ลอยๆ
- optimistic UI ใช้เฉพาะ action ที่คาดผลได้และย้อนได้ ต้อง rollback + บอกสาเหตุ + ให้ลองใหม่ ห้ามใช้กับจ่ายเงินหรือลบถาวร แจ้งสถานะให้ screen reader ด้วย `role="status"` / `aria-busy` (WCAG 4.1.3)
- action ที่ย้อนกลับไม่ได้ต้องให้ยืนยัน หรือดีกว่านั้นคือให้ **undo** ได้
- motion ใช้ 150–300ms, ease-out สำหรับสิ่งที่เข้ามา และต้องรองรับ `prefers-reduced-motion`

## 10. ฟอร์ม: `references/form-design.md`, `references/validation-errors.md`
- **label อยู่เหนือช่อง**เสมอ ห้ามใช้ placeholder แทน label
- **placeholder ต้องเป็นคำสั่งหรือคำแนะนำ** เช่น "กรอกชื่อจริง" ห้ามใส่ข้อมูลตัวอย่าง เช่น "สมชาย" (กฎของเจ้าของ)
- ฟอร์มใช้คอลัมน์เดียว จัดกลุ่มช่องที่เกี่ยวข้อง และทำเครื่องหมายช่องที่ **ไม่บังคับ** (ถ้าช่องส่วนใหญ่บังคับ)
- ใช้ `type`, `inputmode` และ `autocomplete` ให้ถูก (email, tel, one-time-code, postal-code)
- validate ตอน blur หรือตอน submit ไม่ใช่ทุกครั้งที่พิมพ์ ข้อความ error อยู่ใต้ช่องนั้น บอกวิธีแก้ และไม่โทษผู้ใช้
- รับ input แบบยืดหยุ่น (เบอร์มีขีดหรือไม่มีขีดก็ได้) แล้วค่อย normalize เอง (Postel's law)

## 11. Accessibility: `references/accessibility-foundations.md`
- ใช้ semantic HTML ก่อน (`button`, `a`, `label`, `nav`, `main`, `h1–h6` เรียงลำดับ) ใช้ ARIA เฉพาะตอนที่ HTML ทำไม่ได้
- ใช้คีย์บอร์ดได้ทั้งหน้า ลำดับ tab ต้องตรงกับลำดับที่มองเห็น และห้ามลบ focus ring ถ้าไม่มีแบบใหม่แทน
- รูปที่มีความหมายต้องมี alt รูปตกแต่งใส่ `alt=""`
- ปุ่มที่มีแต่ icon ต้องมี accessible name (`aria-label`)

## 12. UX writing: `references/ux-writing.md`
- ข้อความบนปุ่มให้บอกผลลัพธ์เป็นคำกริยา เช่น "บันทึกการเปลี่ยนแปลง" หรือ "ส่งคำขอ" ไม่ใช้ "ตกลง" หรือ "Submit"
- ใช้ภาษาไทยที่เป็นธรรมชาติ ไม่แปลตรงตัวจากอังกฤษ สั้น ชัด และใช้ศัพท์เดียวกันทั้งระบบ
- ไม่ใช้ emoji เป็นป้ายหรือ icon

## 13. ตรวจงานด้วย Nielsen's 10 heuristics: `references/nielsen-10-heuristics.md`
- ก่อนส่งงานหรือรีวิวหน้าเดิม ไล่ 10 ข้อกับ flow หลัก: status, ภาษาผู้ใช้, undo/ทางออก, consistency, ป้องกัน error, recognition, shortcut, minimalism, error ที่บอกวิธีแก้, help
- จดผลเป็น `ข้อที่ฝ่าฝืน / ที่ไหน / severity 0–4 / ข้อเสนอแก้` เรียงงานแก้ตาม severity (4 ต้องแก้ก่อนปล่อย)
- เป็น rules of thumb ไม่ใช่ pass/fail: ฝ่าฝืนโดยมีเหตุผลได้ (เช่น hamburger บนมือถือ) แต่ต้องบอกเหตุผล และไม่แทน usability test
- ถ้ารีวิวจริงให้ใช้ผู้ตรวจ 3–5 คนแยกกัน อย่าอ้างว่า "5 คนหาได้ 85%" กับ HE (ตัวเลขนั้นเป็นของ test user)

## 14. ตารางข้อมูลและ Dashboard: `references/data-tables-dashboards.md`
- ใช้ `<table>` จริง มี `caption` และ `th scope` ตัวเลขเชิงปริมาณชิดขวา (หัวคอลัมน์ด้วย) + `tabular-nums` + ทศนิยมเท่ากัน ส่วน ID/เบอร์โทร/รหัสไปรษณีย์ชิดซ้ายได้
- sort = `button` ในหัวคอลัมน์ + `aria-sort` เฉพาะคอลัมน์ที่ sort; แยก sort / filter / hide ออกจากกัน filter ต้องเห็นและบอกจำนวนผล + ล้างได้
- ให้สลับ density (ตัวอย่าง 40/48/56 px ไม่ใช่มาตรฐาน) จำค่าที่เลือก บนจอสัมผัสแถวที่กดได้ ≥ 44 px; ใช้ `role="grid"` เฉพาะตารางที่โต้ตอบระดับเซลล์
- KPI card = ป้าย → ค่า → บริบท (เทียบช่วงก่อน/เป้า) แนวขึ้น/ลงไม่ใช้สีอย่างเดียว
- กราฟเริ่มจาก bar/line/scatter (position/length); เลี่ยง pie/donut/gauge/3D ใน dashboard; อย่าใช้สีบอกขนาด

## Final pass (ตรวจก่อนส่งงาน)
- [ ] action หลักเด่นที่สุดและมีแค่ 1 อย่าง และ squint test ผ่าน
- [ ] เป้ากด ≥ 44px บนมือถือ และปุ่มอันตรายแยกออกจากปุ่มอื่น
- [ ] contrast ผ่าน (ข้อความ 4.5:1, UI 3:1) และไม่มีจุดไหนสื่อด้วยสีอย่างเดียว
- [ ] spacing มาจาก scale เดียวกัน และระยะในกลุ่ม < ระยะระหว่างกลุ่ม
- [ ] ข้อความไทยไม่มี letter-spacing, line-height ≥ 1.6 และวรรณยุกต์ไม่ชนกัน
- [ ] ครบทุก state: empty, loading, error, focus-visible
- [ ] ฟอร์มมี label, placeholder เป็นคำสั่ง และ error บอกวิธีแก้
- [ ] ใช้คีย์บอร์ดได้ทั้งหน้า และ `prefers-reduced-motion` ใช้งานได้
- [ ] ตารางตัวเลข: ชิดขวา + tabular-nums, sort/filter ใช้คีย์บอร์ดได้, KPI มีบริบท
- [ ] ไล่ Nielsen 10 heuristics กับ flow หลักแล้วไม่มีปัญหา severity ≥ 3
- [ ] ไม่มีลักษณะของ AI template (ดู unslop)

## References
ดัชนีโน้ตทั้งหมดอยู่ที่ `references/INDEX.md` (agent กลางคืนอัปเดตไฟล์นี้)
