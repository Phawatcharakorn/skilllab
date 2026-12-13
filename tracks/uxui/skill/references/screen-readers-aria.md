# Screen reader และ ARIA
> ARIA ไม่เพิ่มพฤติกรรม มันแค่เปลี่ยนสิ่งที่ screen reader "พูด" ดังนั้นให้ใช้ HTML ที่มีความหมายก่อน แล้วใช้ ARIA เฉพาะส่วนที่ HTML ทำไม่ได้ และต้องทดสอบด้วย screen reader จริง

## หลักการ

**กฎของ ARIA** (W3C, Using ARIA — มี 4 ข้อ ไม่ใช่ 5)
1. ถ้าใช้ element หรือ attribute ของ HTML ที่มีความหมายและพฤติกรรมที่ต้องการอยู่แล้วได้ ให้ใช้ตัวนั้น
2. อย่าเปลี่ยน native semantics เว้นแต่จำเป็นจริงๆ
3. control แบบ interactive ของ ARIA ทุกตัวต้องใช้คีย์บอร์ดได้
4. ห้ามใส่ `role="presentation"` หรือ `aria-hidden="true"` บน element ที่ focus ได้

APG (Read Me First): "No ARIA is better than Bad ARIA" และ **role คือคำสัญญา** — ใส่ `role="button"` บน `<div>` แปลว่าคุณต้องเขียน Enter/Space เอง เพราะ "ARIA roles do not cause browsers to provide keyboard behaviors or styling" ARIA ทั้ง "บัง" (override ความหมายเดิม เช่นใส่ `role="menuitem"` บนลิงก์) และ "เสริม" (เช่น `aria-pressed` บนปุ่ม) ได้

**Accessibility tree:** browser แปลง DOM เป็นต้นไม้ที่ screen reader อ่าน แต่ละ node มี role, name, state/property, (description) ผู้ใช้ได้ยินเรียงประมาณ ชื่อ → role → state → description (APG: บาง screen reader ไม่อ่าน description เป็นค่าเริ่มต้น)

**Accessible name** — ลำดับการคำนวณตาม Accname 1.2 (§4.3.2): hidden node → `aria-labelledby` → embedded control → `aria-label` → label ของ host language (`<label>`, `alt`, `<legend>`) → name from content (เมื่อ role อนุญาต) → `title` (ที่สุดท้าย) ผลที่ตามมา: `aria-labelledby` ชนะ `aria-label`; `aria-label` บน element ที่ได้ชื่อจากเนื้อหา (button, link, heading, tab) จะ **แทนที่** ข้อความข้างใน

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| ชื่อ (accessible name) | สั้น ~1–3 คำ บอกจุดประสงค์และแยกจากตัวอื่นได้ ไม่ซ้ำ role ("ปิด" ไม่ใช่ "ปุ่มปิด") | APG Names and Descriptions |
| `<main>` | 1 ต่อหน้า (should) | APG Landmark Regions |
| `banner`, `contentinfo` | ได้อย่างละ 1 ต่อหน้า | APG Landmark Regions |
| `navigation`, `complementary`, `region`, `search`, `form` | ซ้ำได้ ถ้าแต่ละอันมี label ไม่ซ้ำ | APG Landmark Regions |
| `header`/`footer` เป็น landmark | เฉพาะเมื่ออยู่ใน context ของ `body` | APG Landmark Regions |
| `section` เป็น `region`, `form` เป็น `form` | ต้องมี accessible name จึงเป็น landmark | APG Landmark Regions |
| `aria-live` ค่า | `polite` (ปกติ), `assertive` (เร่งด่วนจริง ขัดจังหวะ), `off` (ไม่ได้แปลว่า "ไม่ประกาศ" ถ้า focus อยู่ในนั้นยังประกาศ) | MDN Live regions |
| `aria-atomic` | ค่าเริ่มต้น `false` (อ่านเฉพาะส่วนที่เปลี่ยน) | MDN |
| `aria-relevant` | ค่าเริ่มต้น `additions text` | MDN |
| โมดัล | `role="dialog"` + `aria-modal="true"` + ชื่อจาก `aria-labelledby`/`aria-label` | APG Dialog (Modal) |

**ข้อมูลการใช้งานจริง** (WebAIM Screen Reader User Survey #10, ธ.ค. 2023–ม.ค. 2024, n=1,539, ตอบได้หลายข้อ)
- Desktop ที่ใช้เป็นหลัก: JAWS 40.5%, NVDA 37.7%, VoiceOver 9.7% (ใช้เป็นประจำ: NVDA 65.6%, JAWS 60.5%, VoiceOver 43.9%)
- Mobile: VoiceOver 70.6%, TalkBack 34.7%
- คู่ที่นิยมสุด: JAWS+Chrome 24.7%, NVDA+Chrome 21.3%, JAWS+Edge 11.4%, NVDA+Firefox 10.0%, VoiceOver+Safari 7.0%
- ข้อจำกัด: ผู้ตอบเป็นกลุ่ม self-selected ที่เข้าถึงผ่านเครือข่ายของ WebAIM ไม่ใช่ตัวแทนประชากรทั่วไป และไม่พบข้อมูลของผู้ใช้ในไทย

**ARIA บนเว็บจริง** (WebAIM Million, ก.พ. 2026, 1 ล้านหน้าแรก): 82.7% ใช้ ARIA (79.4% ในปี 2025); หน้าที่มี ARIA มี error เฉลี่ย 59.1 เทียบกับ 42 ในหน้าที่ไม่มี — WebAIM เองระบุว่าเป็น correlation ไม่ใช่เหตุและผล (หน้า ARIA เยอะมักซับซ้อนกว่า) แต่สอดคล้องกับกฎข้อ 1

## วิธีนำไปใช้ใน UI

### Web

**1. Landmarks** — ทุกเนื้อหาที่มองเห็นควรอยู่ใน landmark (APG) ยกเว้นเนื้อหาใน modal dialog
- โครงพื้นฐาน: `<header>` `<nav aria-label="…">` `<main>` `<footer>` (+ `<aside>`, `<search>` เมื่อมี)
- หลาย `nav` ต้องมี label ต่างกัน ถ้าหน้าเริ่มด้วย heading ใช้ `aria-labelledby` ถ้าไม่มีใช้ `aria-label`
- **อย่าใส่ชื่อ role ใน label:** `aria-label="เมนูหลัก"` ไม่ใช่ "เมนูหลัก navigation" (APG: จะอ่านซ้ำเป็น "Site Navigation Navigation")
- ผู้ใช้ nav ด้วย landmark/heading list จึงไม่จำเป็นต้องใส่ landmark ทุกกล่อง ใช้กับบริเวณหลักเท่านั้น

**2. Accessible name**
- ใช้ข้อความที่มองเห็นเป็นชื่อก่อน (`<label>`, ข้อความในปุ่ม) ใช้ `aria-label` เมื่อไม่มีข้อความให้เห็น เช่น ปุ่ม icon
- ชื่อที่ได้ยินต้อง **ตรงหรือมีคำจากป้ายที่เห็น** (เพื่อให้ผู้ใช้ voice control พูดชื่อที่เห็นแล้วสั่งได้ — WCAG 2.5.3 Label in Name)
- ห้ามพึ่ง `title`/`placeholder` เป็นชื่อ (APG: ผลลัพธ์อ่อน)
- `aria-label` ไม่ถูกแปลอัตโนมัติ ต้องแปลพร้อม UI (APG)
- อย่าใส่ `aria-label` บน element ที่ไม่มี role ที่ตั้งชื่อได้ (`div`, `span` ธรรมดา — APG ระบุ generic เป็น prohibited) ต้องมี role ที่เหมาะก่อน

**3. Live regions (ประกาศการเปลี่ยนแปลงโดยไม่ย้าย focus)**
- ข้อความสถานะทั่วไป (บันทึกแล้ว, ผลค้นหา 12 รายการ): `role="status"` (+ `aria-live="polite"` ซ้ำเพื่อ compat ตาม MDN)
- error/คำเตือนด่วน: `role="alert"` ใช้น้อยที่สุด เพราะขัดจังหวะ
- **สร้าง region ให้อยู่ใน DOM ก่อน แล้วค่อยเปลี่ยนข้อความ** (MDN) ที่ปลอดภัยสุดคือใส่ใน HTML ตั้งต้นให้ว่างไว้; ถ้าสร้างด้วย JS ให้เลื่อนการใส่ข้อความไป task ถัดไป (`setTimeout`)
- อย่าใส่ทั้ง `aria-live` และ `role="alert"` ซ้อนกัน: MDN รายงานว่าพูดซ้ำใน VoiceOver iOS
- ใช้ `aria-atomic="true"` เมื่อต้องอ่านทั้งก้อน (เช่นเวลา), `aria-relevant="additions removals"` สำหรับรายการที่มีทั้งเพิ่มและลบ
- อย่าเปลี่ยนข้อความถี่ๆ (เช่น ตัวนับพิมพ์ทุกตัวอักษร) ผู้ใช้จะถูกกวนตลอด

**4. Pattern ของ widget ให้ตาม ARIA APG** (ไม่คิด keyboard เอง) ตัวอย่าง modal dialog (APG): ตอนเปิดย้าย focus เข้าไปใน dialog; Tab วนอยู่ใน dialog; Esc ปิด; ปิดแล้วคืน focus ให้ element ที่เรียก; ตั้ง `aria-modal="true"` เฉพาะเมื่อบล็อกเนื้อหาข้างนอกจริง ปัจจุบัน `<dialog>` + `showModal()` ให้ส่วนใหญ่ฟรี
- APG เตือนว่า pattern ไม่ได้รวม workaround ของช่องว่างใน browser/AT: "Testing assistive technology interoperability is essential"

**5. ซ่อนจากทุกคน vs ซ่อนจาก screen reader**
- `display:none`/`hidden` ซ่อนจากทุกคน; `aria-hidden="true"` ซ่อนจาก AT อย่างเดียว (ห้ามใช้บน element ที่ focus ได้ — กฎข้อ 4)
- ข้อความ "เฉพาะ screen reader" ใช้คลาส visually-hidden (ดูโค้ดด้านล่าง) ไม่ใช่ `display:none`

### Mobile
- iOS ใช้ VoiceOver, Android ใช้ TalkBack: ปัดซ้าย/ขวาเพื่อเดินทีละ element, แตะหนึ่งครั้งเพื่ออ่านตำแหน่งที่แตะ, แตะสองครั้งเพื่อกด (Android Developers)
- ชื่อ element ต้องบอกจุดประสงค์สั้นๆ ไม่ยืดยาว (Android Developers: "Are announcements succinct?")
- ข้อความชั่วคราว (toast/snackbar) ต้องถูกอ่านออกเสียง — เป็น 1 ในรายการตรวจของ Android
- เว็บบนมือถือใช้กฎ ARIA เดียวกัน; native app ใช้ API ของ platform (`contentDescription`, `accessibilityLabel`) ไม่ใช่ ARIA

## วิธีทดสอบ

**NVDA (Windows, ฟรี)** — ทดสอบกับ Firefox และ Chrome
- ตัวปรับ (modifier) ค่าเริ่มต้นคือ Insert (Caps Lock เลือกได้)
- ใน browse mode: `D` = landmark ถัดไป, `H` = heading, `F` = form field; `NVDA+F7` = รายการ elements (links/headings/landmarks)
- NVDA มี Speech Viewer (Tools) ใช้ดูข้อความที่พูดโดยไม่ต้องฟัง
- เช็กอย่างน้อย: (1) Tab ผ่านทุก control ได้ยินชื่อ+role+state ถูก (2) ไล่ด้วย `D` และ `H` โครงหน้าสมเหตุสมผล (3) ทำ flow หลักด้วยคีย์บอร์ดอย่างเดียว (4) live region พูดตอนที่ควรพูด

**TalkBack (Android)** — Settings → Accessibility → TalkBack → On
- ปัดไล่ทุก element: อ่านถูก, เข้าถึงได้ครบ, flow หลักทำได้, ข้อความชั่วคราวถูกอ่าน
- เปิด Developer settings → "Display speech output" เพื่อดูข้อความที่พูดบนจอ (Android Developers)

**VoiceOver (macOS/iOS)** ครอบคลุมผู้ใช้มือถือ 70.6% (WebAIM) ควรทดสอบอย่างน้อย 1 รอบกับ Safari ถ้ามีเครื่อง

**เครื่องมืออัตโนมัติ (axe, Lighthouse)** จับได้เฉพาะส่วนหนึ่ง (เช่น ไม่มี name, role ผิด) แต่บอกไม่ได้ว่า "ได้ยินแล้วเข้าใจไหม" ต้องมีทดสอบด้วยมือคู่กัน (ตัวเลข % ที่จับได้ ผมไม่ได้ตรวจสอบกับแหล่งในรอบนี้ จึงไม่ระบุ)

## ตัวอย่างโค้ด

```html
<!-- โครงหน้า + landmark ที่มี label -->
<header>…</header>
<nav aria-label="หลัก">…</nav>
<main id="main">
  <h1>ตะกร้าสินค้า</h1>
  <section aria-labelledby="sum-h"><h2 id="sum-h">สรุปคำสั่งซื้อ</h2>…</section>
</main>
<nav aria-label="หน้าอื่นในรายการ">…</nav>  <!-- label ต่างจาก nav แรก -->
<footer>…</footer>

<!-- ปุ่ม icon: ชื่อมาจาก aria-label, icon ซ่อนจาก AT -->
<button type="button" aria-label="ปิด">
  <svg aria-hidden="true" focusable="false" width="20" height="20">…</svg>
</button>

<!-- Live region: อยู่ใน HTML ตั้งแต่แรก ว่างไว้ แล้วค่อยใส่ข้อความ -->
<p id="status" role="status" aria-live="polite"></p>
<script>
  document.getElementById('status').textContent = 'บันทึกแล้ว';
</script>

<!-- ปุ่มสลับ: บอก state ด้วย aria-pressed, ชื่อคงที่ ไม่เปลี่ยนตาม state -->
<button type="button" aria-pressed="false">รายการโปรด</button>
```

```css
/* ข้อความที่มีแค่ screen reader เห็น (ไม่ใช้ display:none) */
.visually-hidden {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
```

## ข้อควรระวังและ myth

- **"ใส่ ARIA เยอะ = เข้าถึงได้มากขึ้น"** ไม่จริง ตัวเลข WebAIM Million (59.1 vs 42 error) ไม่ได้พิสูจน์เหตุและผล แต่บอกว่า ARIA ไม่ใช่ทางลัด
- **"`aria-label` แก้ได้ทุกอย่าง"** ไม่จริง มันแทนที่ข้อความข้างใน, ไม่ถูกแปล, ไม่มีผลกับ element ที่ไม่มี role รองรับ, และคนที่ไม่ได้ใช้ AT มองไม่เห็นจึงเสี่ยงให้ชื่อกับข้อความที่เห็นไม่ตรงกัน
- **"role=button บน div ก็เท่ากับ button"** ไม่จริง ต้องเพิ่ม `tabindex="0"`, Enter/Space, และสไตล์ focus เอง ใช้ `<button>` จะง่ายกว่า
- **`aria-live="off"` ไม่ได้หมายถึงห้ามประกาศ** (MDN)
- **`aria-hidden` บน element ที่ focus ได้** ทำให้ focus ไปติดตำแหน่งที่ "ไม่มีอยู่" (กฎข้อ 4)
- **ผล screen reader ต่างกันตามคู่ AT+browser** (WebAIM: คู่ยอดนิยมมี 5+ ชุด) ผลทดสอบเก่าใช้ไม่ได้ตลอด (เช่นข้อมูล NVDA+Firefox ปี 2011–2012 ใน W3C wiki ไม่ควรใช้) ผล PowerMapper ล่าสุดระบุว่าลิงก์ที่ใช้ `aria-label` แทนข้อความทำงานถูกใน NVDA+Chrome ตั้งแต่ 2018.4 ถึง 2025.3 แต่ก็ย้ำว่าเปลี่ยนข้อความในลิงก์เองเชื่อถือได้กว่า
- **ภาษาไทย:** ใส่ `lang="th"` ที่ `<html>` เพื่อให้ screen reader เลือกเสียงถูก (WCAG 3.1.1) ไม่พบแหล่งภาษาไทยทางการเรื่อง ARIA/screen reader ในรอบนี้ (ค้นแล้วได้เฉพาะภาษาอังกฤษ) และไม่มีข้อมูลสัดส่วนผู้ใช้ screen reader ในไทย; คุณภาพการอ่านข้อความไทยของแต่ละ AT ไม่ได้ตรวจในรอบนี้ ควรทดสอบเอง
- ข้อความ UI เปลี่ยนภาษาในหน้า (ชื่อแบรนด์อังกฤษในประโยคไทย) ใส่ `lang` ที่ช่วงนั้นถ้าเสียงอ่านผิด (เป็นข้อเสนอจากหลัก WCAG 3.1.2 ไม่ได้ทดสอบกับ AT ในรอบนี้)

## เกี่ยวข้องกับ
`accessibility-foundations`, `validation-errors` (aria-describedby/aria-invalid, role=alert), `states-feedback` (role=status), `form-design` (label, fieldset), `data-tables-dashboards` (aria-sort, grid), `navigation-ia` (landmark, breadcrumb), `contrast-wcag`

## แหล่งอ้างอิง
เข้าถึงทั้งหมดเมื่อ 2026-12-13
1. W3C WAI, "Read Me First" (ARIA APG) — https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (ปฐมภูมิ)
2. W3C, "Using ARIA" (Note) — https://www.w3.org/TR/using-aria/ (ปฐมภูมิ)
3. W3C, "Accessible Name and Description Computation 1.2" — https://www.w3.org/TR/accname-1.2/ (ปฐมภูมิ)
4. W3C WAI, APG "Landmark Regions" — https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/ (ปฐมภูมิ)
5. W3C WAI, APG "Providing Accessible Names and Descriptions" — https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/ (ปฐมภูมิ)
6. W3C WAI, APG "Dialog (Modal) Pattern" — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (ปฐมภูมิ)
7. MDN Web Docs, "ARIA live regions" — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions
8. WebAIM, "Screen Reader User Survey #10 Results" (2024) — https://webaim.org/projects/screenreadersurvey10/
9. WebAIM, "The WebAIM Million" (2026) — https://webaim.org/projects/million/
10. Android Developers, "Test your app's accessibility" (TalkBack) — https://developer.android.com/guide/topics/ui/accessibility/testing
11. NV Access, "NVDA User Guide" — https://download.nvaccess.org/documentation/userGuide.html
12. PowerMapper, "Link text replaced by aria-label attribute" (ผลทดสอบ NVDA 2018.4–2025.3; เห็นผ่านผลค้นหา ไม่ได้เปิดหน้าเต็ม) — https://www.powermapper.com/tests/screen-readers/labelling/a-aria-label/
