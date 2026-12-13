# Design tokens และ Design system
> Design token คือคู่ "ชื่อ + ค่า" ที่เป็นแหล่งความจริงเดียวของการตัดสินใจด้านภาพ จัดเป็น 3 ชั้น (primitive → semantic → component) เพื่อให้เปลี่ยนธีม/แบรนด์ได้โดยไม่แก้ component

## หลักการ
- **Token** = ชื่อที่คนอ่านรู้เรื่อง + ค่า (อาจมี description) ตาม DTCG: token คือ object ที่มี `$value` และ key ของมันคือชื่อ ชื่อ case-sensitive, ห้ามขึ้นต้นด้วย `$`, ห้ามมี `{ } .` (DTCG draft)
- **Design system** (NN/g, Fessenden): "living collection of assets and standards" ประกอบด้วย foundations (styles, tokens, usage guidelines) + components + patterns เข้าถึงผ่านไฟล์ออกแบบ, code library, เว็บเอกสาร
- **3 ชั้นของ token** (เป็นแนวปฏิบัติที่ Material ใช้ชัดที่สุด; ชื่อชั้นแต่ละระบบเรียกต่างกัน)
  1. **Primitive / reference**: ค่าดิบ เช่น `blue-600 = #1a56db`, `space-4 = 16px` ไม่บอกว่าใช้ทำอะไร
  2. **Semantic / system**: บอกบทบาท เช่น `color-action-primary`, `color-text-muted` ชี้ไป primitive ธีม (light/dark/แบรนด์) เปลี่ยนที่ชั้นนี้
  3. **Component**: ผูกกับชิ้นเดียว เช่น `button-primary-bg` ชี้ semantic (หรือค่าตรง) ใช้เมื่อต้อง override เฉพาะ component
- component ควรอ่านจากชั้น semantic/component เท่านั้น ไม่อ่าน primitive ตรงๆ ไม่งั้นเปลี่ยนธีมแล้วหลุด
- หลักตั้งชื่อ: ตั้งตาม**บทบาท/ความหมาย** ไม่ใช่ค่าที่เห็น (`color-text-danger` ไม่ใช่ `color-red`) เพราะใน dark mode ค่าเปลี่ยนแต่บทบาทเดิม

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า/กฎ | แหล่ง |
|---|---|---|
| DTCG ชนิด simple | color, dimension (`px`/`rem`), fontFamily, fontWeight (1–1000 หรือชื่อ), duration (`ms`/`s`), cubicBezier, number | DTCG draft |
| DTCG ชนิด composite | strokeStyle, border, transition, shadow, gradient, typography | DTCG draft |
| Alias | `{colors.blue}` ชี้ token ทั้งตัว; ต่อโซ่ได้; **วงกลมคือ error** | DTCG draft |
| ไฟล์ | `.tokens` / `.tokens.json`, media type `application/design-tokens+json` (ยอม `application/json`) | DTCG draft |
| Material Web | `--md-ref-*` (ref), `--md-sys-*` (system), component ใช้ชื่อ component เป็น prefix เช่น `--md-filled-button-container-color` **ไม่มี `--md-comp-*`** | Material Web docs |
| Carbon | 4 ธีม: White (default), Gray 10, Gray 90, Gray 100; token ตามบทบาท เช่น `$background`, `$layer-01`, `$text-primary`, `$border-strong`, `$interactive` (อ้าง `$blue-60`) | Carbon docs |
| Polaris | ชื่อ lowercase-hyphen หมวดนำหน้า (`color-bg`), CSS var prefix `--p-` เช่น `--p-color-bg-surface`; repo `polaris-react` ถูก archive แล้ว (ผู้ใช้ใหม่ควรดู Polaris รุ่นปัจจุบันของ Shopify) | polaris-tokens README |
| Contrast | คู่ token ข้อความ/พื้นต้อง 4.5:1, ขอบ/ไอคอน UI 3:1 ในทุกธีม | WCAG 1.4.3 / 1.4.11 |

หมายเหตุ: ความถี่/จำนวน token "ที่เหมาะสม" **ไม่มีงานวิจัยหรือมาตรฐานรองรับ** อย่าอ้างเลขเช่น "ไม่เกิน 100 token"

## วิธีนำไปใช้ใน UI
**เริ่มจากเล็ก**
1. ไล่ค่าที่ใช้จริงในหน้า (สี, ขนาด, spacing, radius, เงา) รวมค่าที่เกือบเท่ากันให้เหลือ scale เดียว (ดู `spacing-grid`, `color-theory-ui`)
2. ทำ primitive scale → ตั้ง semantic ตามบทบาท (surface, text, border, action, feedback) → ค่อยทำ component token เฉพาะที่ต้อง override
3. ธีมใหม่ (dark) = ชุด semantic ใหม่ที่ชี้ primitive อื่น ไม่ใช่ component ใหม่ (ดู `dark-mode`)
4. ตรวจ contrast ของ**คู่** semantic (เช่น `text-on-primary` บน `action-primary`) ในทุกธีม ทุกครั้งที่เปลี่ยน primitive
5. มี owner และกติกาการเพิ่ม/ลบ token (deprecate ก่อนลบ; DTCG มี `$deprecated`) เพราะ NN/g ย้ำว่าระบบต้องมีทีมดูแลต่อเนื่อง ไม่งั้น design กับ code drift

**Web vs mobile**: web ส่งออกเป็น CSS custom properties; native ใช้ build tool แปลงจากไฟล์ token เดียวกัน (DTCG ออกแบบให้เป็นกลางต่อเครื่องมือ) ชื่อใช้ชุดเดียวทุกแพลตฟอร์มเพื่อให้ designer/dev คุยกันรู้เรื่อง

**ควรทำ design system เมื่อไหร่**: หลายหน้าจอ/หลายคน/หลายผลิตภัณฑ์ NN/g บอกว่าโปรโตไทป์หรืองานครั้งเดียวอาจไม่คุ้ม; ทางเลือก = ใช้ของที่มี (เร็ว แต่แบรนด์ไม่แตกต่าง) / ปรับของที่มี (ทางกลางที่พบบ่อย) / สร้างเอง (แพงที่สุด คุมได้มากที่สุด)

## ตัวอย่างโค้ด
```css
/* 1) primitive: ค่าดิบ ไม่บอกบทบาท */
:root {
  --blue-600: #1a56db;
  --blue-300: #8fb4ff;
  --gray-900: #1d1b16;
  --gray-50:  #f6f3ec;
  --space-2: 8px;  --space-4: 16px;
  --radius-2: 6px;
}

/* 2) semantic: บทบาท (ธีมเปลี่ยนที่ชั้นนี้) */
:root {
  --color-surface: var(--gray-50);
  --color-text: var(--gray-900);
  --color-action: var(--blue-600);
  --color-on-action: #fff;
  --space-inset: var(--space-4);
}
@media (prefers-color-scheme: dark) {
  :root {
    --color-surface: #121212;
    --color-text: #e6e6e6;
    --color-action: var(--blue-300);   /* อ่อนลงบนพื้นมืด */
    --color-on-action: #121212;        /* ตัวอักษรบนปุ่มต้องสลับด้วย */
  }
}

/* 3) component: ชี้ semantic */
.btn-primary {
  --btn-bg: var(--color-action);
  --btn-fg: var(--color-on-action);
  background: var(--btn-bg);
  color: var(--btn-fg);
  padding: var(--space-2) var(--space-inset);
  border-radius: var(--radius-2);
}
/* override เฉพาะที่: แก้ token ไม่ต้องเขียน rule ใหม่ */
.btn-primary.danger { --btn-bg: var(--color-danger); }
```
```json
{ "color": { "$type": "color",
    "blue": { "600": { "$value": "#1a56db" } },
    "action": { "$value": "{color.blue.600}" } } }
```
ข้อเท็จจริง CSS (MDN): custom property inherit ตาม cascade และคำนวณ ณ จุดที่ใช้; `var(--x, fallback)` ใช้ fallback เมื่อไม่ได้นิยามหรือไม่ถูกต้อง; ค่าที่ผิดชนิดจะ "invalid at computed-value time" แล้วตกไปใช้ค่า inherited/initial เงียบๆ ใช้ `@property` กำหนด `syntax`/`initial-value` เพื่อได้ fallback ที่คาดเดาได้; `var()` ใช้ใน media/container query ไม่ได้ (ธีมจึงสลับด้วยการ override ตัวแปร ไม่ใช่ใส่ตัวแปรใน query)

## ข้อควรระวังและ myth
- **ไม่มีจำนวนชั้นที่ "ถูก"**: 3 ชั้นเป็น convention ของ Material; Carbon เน้น token ตามบทบาทข้ามธีมและให้ token อ้าง token ได้ (เช่น `$interactive` → `$blue-60`) แหล่งต่างกันที่ชื่อและความละเอียด ไม่ใช่มาตรฐานกลาง
- **DTCG ยังเป็น Community Group Report ไม่ใช่ W3C Standard**; draft ที่อ่านระบุว่าอย่า implement เวอร์ชัน preview และเวอร์ชันเผยแพร่ล่าสุดคือ 2025.10 ใช้เป็นทิศทางของรูปแบบไฟล์ ไม่ใช่สัญญา
- token ไม่ทำให้ผลิตภัณฑ์ accessible เอง (NN/g: ระบบรับประกันไม่ได้) ต้องตรวจ contrast/focus/target ที่ระดับ semantic + component
- token มากเกินไปหรือชื่อตามค่า (`gray-3-lighter`) คือหนี้: ทีมเลี่ยงใช้แล้ว hard-code ค่ากลับ
- ชั้น component token ไม่จำเป็นกับทุกชิ้น สร้างเมื่อมีการ override จริง
- ตัวเลข "ลดเวลาพัฒนา X%" จากบทความ vendor ไม่ใช่งานวิจัยอิสระ ไม่ยกมา
- Carbon: หน้าเอกสารที่อ่านให้ชื่อ Sass token (`$background`) ไม่ได้ยืนยันชื่อ CSS custom property (`--cds-*`) จึงไม่ระบุ; ไม่พบแหล่งภาษาไทยทางการเรื่องนี้ ไม่ได้อ่านเอกสาร Material 3 หน้าหลัก (ดึงเนื้อหาไม่ได้) ใช้ docs ของ Material Web แทน

## เกี่ยวข้องกับ
`color-theory-ui`, `dark-mode`, `spacing-grid`, `typography-basics`, `contrast-wcag`, `microinteractions-motion`, `buttons-ctas`

## แหล่งอ้างอิง
1. Design Tokens Community Group, "Design Tokens Format Module" (Draft Community Group Report, 2026-09-08; รุ่นเผยแพร่ล่าสุด 2025.10) https://www.designtokens.org/tr/drafts/format/ (เข้าถึง 2026-12-13)
2. Material Web (Google), "Theming" https://github.com/material-components/material-web/blob/main/docs/theming/README.md (เข้าถึง 2026-12-13)
3. Carbon Design System (IBM), "Themes" https://carbondesignsystem.com/elements/themes/overview/ (เข้าถึง 2026-12-13)
4. Carbon Design System (IBM), "@carbon/themes Sass docs" https://github.com/carbon-design-system/carbon/blob/main/packages/themes/docs/sass.md (เข้าถึง 2026-12-13)
5. Shopify, "polaris-tokens README" https://github.com/Shopify/polaris/blob/main/polaris-tokens/README.md (เข้าถึง 2026-12-13)
6. Therese Fessenden, Nielsen Norman Group, "Design Systems 101" 2026 https://www.nngroup.com/articles/design-systems-101/ (เข้าถึง 2026-12-13)
7. MDN, "Using CSS custom properties" https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties (เข้าถึง 2026-12-13)
8. W3C, "Understanding SC 1.4.11 Non-text Contrast" (WCAG 2.2) https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (เข้าถึง 2026-12-13)
