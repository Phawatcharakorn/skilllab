# Shadow, elevation และ depth
> เงาคือสัญญาณบอก "ชั้น" (อะไรลอยเหนืออะไร) ไม่ใช่ของตกแต่ง: ใช้ระบบ 4–5 ระดับจาก light source เดียว, เงาสมจริงมาจากหลายชั้นโปร่งใสต่ำ, และใน dark mode ให้พื้นผิวชั้นบนสว่างขึ้นแทนเงา

## หลักการ
1. **เงา = ความสัมพันธ์ของชั้น** ยิ่งลอยสูงจากพื้น เงายิ่งไกล (offset มาก) นุ่ม (blur มาก) และจางลง (opacity ต่ำ) (Comeau; Deutsch)
2. **light source เดียวทั้งระบบ** เงาทุกชิ้นทอดไปทางเดียวกัน (มักสมมติแสงอยู่บนซ้าย เงาลงล่างขวา) ทำด้วยการคงอัตราส่วน offset x:y เท่ากันทุกระดับ เช่น 1:2 (Comeau; Deutsch)
3. **เงาจริงมีสองส่วน:** contact/key shadow คมและใกล้ กับ ambient shadow นุ่มและกว้าง Tailwind `shadow-sm` ถึง `shadow-xl` ก็เป็นสองชั้นแบบนี้ ส่วน Material 2 อธิบายว่ามาจาก key light + ambient light (ข้อหลังยืนยันจากแหล่งรอง ดูหมายเหตุ)
4. **เงามีหน้าที่ ถ้าไม่มีหน้าที่ให้ตัด:** หน้าที่ที่ยืนยันได้คือ (ก) แยกชั้นที่ลอยจริง (dropdown, popover, modal, sticky bar, drag) (ข) เป็น signifier ว่ากดได้ (NN/g 2017: ชุดที่มี signifier แรง รวมเงา/ไล่เฉด/เส้นใต้ ให้หาเป้าเร็วกว่า ~22% และ fixation น้อยกว่า ~25%) แต่การทดลองไม่ได้แยกตัวแปรเงาเดี่ยวๆ จึงห้ามสรุปว่า "เงาทำให้กดง่ายขึ้นเท่านี้"
5. **ชั้นไม่จำเป็นต้องใช้เงาเสมอ:** พื้นผิวต่างสี เส้นขอบ 1px หรือ spacing ก็แยกชั้นได้ Apple ใช้ base/elevated background ใน dark mode, Material 3 เน้น tonal surface เป็นหลักและเงาเป็นตัวเสริม

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | แหล่ง / ระดับความมั่นใจ |
|---|---|
| offset x:y = 1:2 คงที่ทุกระดับ; ซ้อนชั้นโดยเพิ่ม offset เป็น 2 เท่า (1/2/4/8/16px) | Comeau 2021, Deutsch (เป็นหลักปฏิบัติ ไม่ใช่ spec) |
| เงาเดี่ยว `0 6px 6px rgb(0 0 0/.3)` เทียบกับ 5 ชั้นละ opacity 0.075 | Comeau (ตัวอย่างในบทความ) |
| เงา opacity บวกกัน: ยิ่งซ้อนหลายชั้นต้องลด opacity ต่อชั้น (ราว 5–10% ต่อชั้นบนพื้นสว่าง) | Comeau, Deutsch |
| ใช้ 4–5 ระดับ (เช่น rest / raised / dropdown / modal) ไม่เกิน 5–6 เพราะคนแยก 10 ระดับไม่ออก | แนวปฏิบัติจากแหล่งรอง (better-design, Toptal ใน dark-mode.md) ไม่ใช่ผลวิจัย |
| Material 3 มี 6 ระดับ 0/1/3/6/8/12 dp | แหล่งรองหลายแหล่งตรงกัน; ดึงหน้า m3.material.io ตรงไม่สำเร็จ ต้องตรวจซ้ำ |
| Material 2 dark: overlay ขาว 0% ที่ 0dp ถึง 16% ที่ 24dp (1dp ≈ 5%) | แหล่งรอง (Pegasus, UXKB); MDC docs ยืนยันแค่ว่า alpha คำนวณจากสมการตาม elevation และถูกแทนด้วย tonal surface แล้ว |
| Tailwind v4 `shadow-md` = `0 4px 6px -1px rgb(0 0 0/.1), 0 2px 4px -2px rgb(0 0 0/.1)` (spread ติดลบ ไม่ให้เงาเลยออกข้าง) | tailwindcss.com/docs/box-shadow |
| non-text contrast ของขอบที่ใช้ระบุ component ≥ **3:1** ไม่ปัดเศษ | WCAG 2.2 SC 1.4.11 (Understanding) |

**ข้อขัดกันของแหล่ง:** (1) Material 3 บางแหล่งว่าเงาเป็นแค่ตัวเสริมของ tonal color แต่บาง repo บอกว่าเป็นทั้งเงาและ tonal ผสม; (2) แหล่งรองให้ระดับ 4–5 ของ M3 ใช้เฉพาะ hover/drag ไม่ตรงกันทุกแหล่ง จึงไม่ยึดเป็นกฎ; (3) WCAG ไม่ได้บอกว่าเงาใช้เป็นขอบที่ผ่าน 3:1 ได้ (ดูด้านล่าง)

## วิธีนำไปใช้ใน UI
**ระบบ elevation (ทำเป็น token ไม่เขียนเงาเฉพาะจุด)**
- ตั้งสเกลชื่อตามบทบาท: `--elev-0` (แบน), `--elev-1` (card/ปุ่มยก), `--elev-2` (dropdown/popover/sticky), `--elev-3` (modal/dialog) ทุกชิ้นของชนิดเดียวกันใช้ระดับเดียวกัน
- ระดับสูงขึ้น = เงาใหญ่/นุ่ม/จางลงตามอัตราส่วนเดิม และ z-index ของชั้นนั้นต้องสอดคล้อง (modal เงาแรงสุดและอยู่บนสุด)
- ใช้เงา**เฉพาะของที่ลอยหรือยกจริง** ของที่นอนบนพื้นใช้เส้นขอบหรือสีพื้นแยก (card ทั้งหน้าไม่ต้องมีเงาทุกใบ)
- hover ยกขึ้น 1 ระดับ (เช่น elev-1 → elev-2) เฉพาะของที่กดได้ และ active/pressed กลับลง; ห้ามให้ของที่กดไม่ได้ยกตอน hover

**เงาสมจริง**
- ซ้อน 2–5 ชั้น opacity ต่ำ (5–10% ต่อชั้น) แทนเงาเดี่ยวเข้มๆ; ถ้าเงาดูเป็นขอบดำ แปลว่า opacity สูงหรือ blur แคบไป
- เงาสีเดียวกับพื้นหลัง (hue เดียว ลด lightness) ดีกว่าดำโปร่งบนพื้นสี เพราะดำโปร่งทำให้พื้นดูหม่น แต่ถ้าเข้มหรืออิ่มเกินจะกลายเป็น glow (Comeau)
- `box-shadow` ใช้กับกล่อง/กล่องมน; รูปโปร่งใสหรือ shape แปลกใช้ `filter: drop-shadow()`

**Dark mode**
- เงาดำบนพื้นมืดแทบมองไม่เห็น ให้ชั้นสูงกว่ามีพื้นผิว**สว่างกว่า** (token `--surface-1..3`) ตาม Apple base vs elevated และ Material tonal surface; อาจเสริมเส้นบนสว่างบางๆ (inset highlight) หรือขอบ 1px ที่ผ่าน 3:1 ถ้าจำเป็น
- เงายังใส่ได้ถ้าช่วย (modal บน scrim) แต่ห้ามพึ่งเงาอย่างเดียว; ตรวจ contrast ข้อความบนชั้นสว่างสุดใหม่ (รายละเอียดใน `dark-mode.md`)

**a11y**
- `forced-colors: active` บังคับ `box-shadow` และ `text-shadow` เป็น `none` (MDN) ดังนั้นของที่แยกด้วยเงาอย่างเดียวจะ "หายขอบ" ต้องมี `border`/`outline` สำรอง (เช่น `outline: 1px solid transparent` ซึ่งโผล่เฉพาะโหมดนี้ หรือ `border: 1px solid CanvasText` ใน `@media (forced-colors: active)`)
- WCAG 1.4.11: ถ้า component ต้องพึ่งขอบเพื่อให้รู้ว่าเป็นอะไร (เช่น ช่อง input ที่ไม่มีป้ายอื่นช่วย) ขอบนั้นต้อง ≥ 3:1 เงานุ่มๆ แทบไม่ผ่าน และ Understanding doc ระบุว่า drop-shadow ที่ไม่ช่วยระบุ component จะถูกนับรวมเข้ากับสีที่ใกล้ที่สุด จึงอย่าใช้เงาเป็นขอบของ input/ปุ่มที่จำเป็น
- focus ring ใช้ `outline` ไม่ใช้ `box-shadow` แทน (หายใน forced-colors)

**web vs mobile**
- web: เงาเป็น CSS token; ระวังประสิทธิภาพของเงาซ้อนหลายชั้นบนเครื่องเก่า
- mobile native: ใช้ระบบของแพลตฟอร์ม (iOS แยกชั้นด้วยสีพื้น/grouping/blur มากกว่าเงาหนัก, Android Material ใช้ elevation + tonal) อย่าเลียนเงา CSS เอง

## ตัวอย่างโค้ด
```css
:root {
  --shadow-rgb: 220 40% 20%;           /* hue เดียวกับพื้น ไม่ใช้ดำล้วน */
  --elev-0: none;
  --elev-1: 0 1px 1px hsl(var(--shadow-rgb) / .08),
            0 2px 2px hsl(var(--shadow-rgb) / .08);
  --elev-2: 0 2px 2px hsl(var(--shadow-rgb) / .07),
            0 4px 4px hsl(var(--shadow-rgb) / .07),
            0 8px 8px hsl(var(--shadow-rgb) / .07);
  --elev-3: 0 4px 4px hsl(var(--shadow-rgb) / .06),
            0 8px 8px hsl(var(--shadow-rgb) / .06),
            0 16px 16px hsl(var(--shadow-rgb) / .06),
            0 32px 32px hsl(var(--shadow-rgb) / .06);   /* y = 2x, ไม่มี x offset = แสงตรงบน */
}
.card  { box-shadow: var(--elev-1); outline: 1px solid transparent; }
.menu  { box-shadow: var(--elev-2); }
.modal { box-shadow: var(--elev-3); }

@media (prefers-color-scheme: dark) {
  :root { --surface-0:#121212; --surface-1:#1e1e1e; --surface-2:#242424; --surface-3:#2c2c2c; }
  .card  { background: var(--surface-1); box-shadow: none; }
  .menu  { background: var(--surface-2); }
  .modal { background: var(--surface-3); box-shadow: var(--elev-3); } /* scrim ช่วยแยกอีกชั้น */
}
@media (forced-colors: active) {
  .card, .menu, .modal { border: 1px solid CanvasText; }   /* box-shadow ถูกบังคับเป็น none */
}
/* animate: อย่าแอนิเมตเงาซ้อนหลายชั้นโดยตรง ให้ fade opacity ของ ::after ที่มีเงาปลายทาง */
```

## ข้อควรระวังและ myth
- myth "ใส่เงาแล้วดูมีมิติ/พรีเมียม": เงาทุกใบทำให้ไม่มีลำดับ ของที่เน้นไม่เด่น (ขัดกับ Von Restorff); เงาไม่ใช่ตัวแทนของ hierarchy ที่เกิดจากขนาด/contrast/spacing
- myth "flat design ผิด ต้องมี 3D": NN/g ระบุว่า flat ใช้ได้ถ้า component ดูกดได้ (สี/ขอบ/ตำแหน่ง/เส้นใต้) และการศึกษา 2017 ไม่แยกผลของเงา; 3 จาก 9 หน้าที่มีเนื้อหาน้อย layout ปกติ contrast สูง ไม่ต่างกัน
- เงาบน glass/blur ซ้อนทุกจุดคือลักษณะ AI template (ดู unslop และหมวด 6)
- เงาขนาดใหญ่ต้องเผื่อ margin เพราะไม่กระทบ layout และอาจถูกตัดด้วย `overflow: hidden` ของ parent
- ลำดับหลายเงา: ตัวแรกอยู่บนสุด; แอนิเมตเงาจะ interpolate ทีละคู่ ถ้าจำนวนชั้นไม่เท่ากันจะเติมชั้น transparent ท้ายรายการ และถ้าสลับ `inset` กับไม่ inset จะไม่แอนิเมต (MDN)
- ตัวเลขใน Comeau/Deutsch เป็นหลักปฏิบัติของผู้เชี่ยวชาญ ไม่ใช่ผลวิจัย; ตัวเลข overlay/dp ของ Material บางค่าอยู่ในแหล่งรอง ต้องตรวจซ้ำก่อนอ้างเป็นข้อกำหนด
- ยังไม่พบแหล่งภาษาไทยเฉพาะเรื่องนี้ที่เชื่อถือได้ (ผลค้นเป็นภาษาอังกฤษทั้งหมด) ศัพท์ให้คงเป็นอังกฤษ

## เกี่ยวข้องกับ
`dark-mode`, `visual-hierarchy`, `von-restorff-aesthetic-usability`, `gestalt-principles` (figure-ground), `design-tokens-systems`, `modals-dialogs-sheets`, `cards-lists-content-layout`, `contrast-wcag`, `accessibility-foundations`, `microinteractions-motion`

## แหล่งอ้างอิง
1. Comeau, J. W. *Designing Beautiful Shadows in CSS* (2021). https://www.joshwcomeau.com/css/designing-shadows/ — เข้าถึง 2026-12-14 (ผ่านตัวสรุป; ตัวเลขชั้นเงาและสีเงามาจากบทความ)
2. Deutsch, A. *Great UI shadows imitate real shadows*. https://allandeutsch.com/notes/ui-shadows — เข้าถึง 2026-12-14 (แหล่งรอง ผู้เชี่ยวชาญ)
3. MDN Web Docs. *box-shadow*. https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow — Mozilla, เข้าถึง 2026-12-14 (อ่านได้ ~100k จาก 139k ตัวอักษร; ส่วน performance/a11y ท้ายหน้าไม่ได้อ่าน)
4. MDN Web Docs. *forced-colors media feature*. https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors — Mozilla, เข้าถึง 2026-12-14
5. W3C. *Understanding SC 1.4.11 Non-text Contrast* (WCAG 2.2). https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html — เข้าถึง 2026-12-14 (แหล่งปฐมภูมิ)
6. Moran, K. *Flat UI Elements Attract Less Attention and Cause Uncertainty*. Nielsen Norman Group, 3 ก.ย. 2017. https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/ — เข้าถึง 2026-12-14 (eyetracking 71 คน)
7. Apple. *Human Interface Guidelines: Dark Mode*. https://developer.apple.com/design/human-interface-guidelines/dark-mode — เข้าถึง 2026-12-14 (แหล่งปฐมภูมิ แต่ดึงเนื้อหาหน้าตรงไม่สำเร็จ ใช้ตัวสรุปการค้นหาที่อ้างหน้านี้เรื่อง base/elevated; ยืนยันซ้ำใน `dark-mode.md`)
8. Material Components Android. *Dark theme* (elevation overlays → tonal surface). https://github.com/material-components/material-components-android/blob/master/docs/theming/Dark.md — Google, เข้าถึง 2026-12-14
9. Tailwind Labs. *Box Shadow*. https://tailwindcss.com/docs/box-shadow — เข้าถึง 2026-12-14 (ค่า shadow ของ v4)
10. Google. *Material Design 3: Elevation*. https://m3.material.io/styles/elevation/overview — ดึงตรงไม่สำเร็จ ใช้แหล่งรองยืนยันระดับ 0/1/3/6/8/12 dp (ยังไม่ยืนยันจาก spec)
