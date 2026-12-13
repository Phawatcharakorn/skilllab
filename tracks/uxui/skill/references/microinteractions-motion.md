# Microinteractions และ Motion
> Microinteraction คือช่วงเล็กๆ ที่มีงานเดียว ประกอบด้วย trigger, rules, feedback, loops/modes (Saffer) และ motion ที่ดีต้องสั้น (ส่วนใหญ่ 100–300 ms), ใช้ ease-out ตอนเข้า / ease-in ตอนออก, มีเหตุผลต่อผู้ใช้ และเคารพ `prefers-reduced-motion`

## หลักการ

### โครงสร้างของ Dan Saffer (Microinteractions, O'Reilly 2013/2014)
ทุก microinteraction มี 4 ส่วน (ยืนยันจากหลายแหล่งรอง; หนังสือต้นฉบับเข้าถึงเนื้อหาเต็มไม่ได้ในรอบนี้ หน้าหนังสือของ O'Reilly ตอบ 403)

| ส่วน | คืออะไร | ตัวอย่าง |
|---|---|---|
| **Trigger** | สิ่งที่เริ่ม: ผู้ใช้เริ่มเอง (แตะ, คลิก, พูด "Hey Siri") หรือระบบเริ่มเมื่อเงื่อนไขเป็นจริง (เมลใหม่เข้า, แบตใกล้หมด) | ปุ่ม Like, pull-to-refresh |
| **Rules** | ตรรกะว่าเกิดอะไรหลัง trigger และผู้ใช้ควบคุมอะไรได้ มักมองไม่เห็นโดยตรง ผู้ใช้เห็นแค่ feedback | กดซ้ำคือยกเลิก Like |
| **Feedback** | สิ่งที่บอกผลของ rules: ภาพ, เสียง, haptic | หัวใจเด้ง, ติ๊กเขียวหลังจ่ายเงิน, ขอบ input เขียว/แดง |
| **Loops และ modes** | "meta-rules": loop = เกิดครั้งเดียวหรือซ้ำ/นานแค่ไหน; mode = เงื่อนไขเปลี่ยนแล้วพฤติกรรมเปลี่ยน | โหมดห้ามรบกวน, ปุ่ม "ซื้ออีก" เมื่อเคยซื้อแล้ว |

นิยามกว้างของ Saffer: เป็นช่วงที่ "มีงานหลักเพียงงานเดียว" (single use case) และกว้างกว่า animation เพราะรวมเสียง, haptic, ตรรกะ ไม่ใช่แค่ภาพเคลื่อนไหว

### Motion ต้องทำหน้าที่
- ใช้ motion เพื่อ: บอกว่าระบบรับคำสั่งแล้ว, แสดงความสัมพันธ์ของ element (ออกมาจากไหน ไปไหน), นำสายตาไปจุดที่เปลี่ยน, บอกสถานะ
- ต้องอธิบายประโยชน์ต่อผู้ใช้ได้ทุกชิ้น ถ้าอธิบายไม่ได้ให้ตัด (คำแนะนำจากบล็อกรอง)
- ความถี่กำหนดความยาว: NN/g "ยิ่ง animation เกิดบ่อย ยิ่งต้องแผ่วและสั้น"

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

### ระยะเวลา (duration)
| เกณฑ์ | ค่า | แหล่ง |
|---|---|---|
| ช่วงทั่วไปของ animation ส่วนใหญ่ | 100–500 ms ตามความซับซ้อนและระยะเคลื่อน; ที่เหมาะส่วนมาก 100–400 ms | NN/g |
| feedback ง่ายๆ (checkbox, toggle) | ~100 ms | NN/g |
| เปลี่ยนส่วนใหญ่ของจอ (modal เข้า) | 200–300 ms | NN/g |
| ช้ามาก | 400 ms ใช้เฉพาะการเคลื่อนไกลบนจอใหญ่; ที่ 500 ms เริ่ม "รู้สึกลาก" | NN/g |
| เข้าช้ากว่าออกเล็กน้อย | popup เข้า ~300 ms, ออก 200–250 ms | NN/g |
| Material 1 (เก่า) mobile | ~300 ms, full-screen ซับซ้อน 375 ms, เข้า ~225, ออก ~195; เกิน 400 รู้สึกช้า | Material Design 1 |
| Material 1 desktop | 150–200 ms; tablet นานกว่า mobile ~30%; wearable สั้นกว่า ~30% | Material Design 1 |
| Material 3 tokens | short1–4 = 50/100/150/200; medium1–4 = 250/300/350/400; long1–4 = 450/500/550/600; extra-long1–4 = 700/800/900/1000 ms; "duration เพิ่มตามพื้นที่/ระยะ" | M3 (ผ่านเอกสาร material-components-android) |

**แหล่งขัดกัน / ต้องระวัง:**
- กฎ "100–300 ms" ที่พบทั่วไปเป็นการสรุปของบล็อก ไม่ใช่ตัวเลขต้นฉบับของ Saffer; NN/g (ปฐมภูมิของวงการ) ให้กรอบกว้างกว่า คือ 100–500 ms โดยตัวที่ใช้บ่อยคือ 100–400 ms
- บางเว็บอ้าง NN/g ว่า "200–500 ms" ซึ่งไม่ตรงกับต้นฉบับ (100–500) ให้อ้างตัวบทความ NN/g เอง
- ตัวเลขของ Material เป็นคนละระบบกัน (v1 vs M3) ใช้เป็นช่วงอ้างอิง ไม่ใช่กฎสากล NN/g เองก็บอกว่า 250 กับ 300 ms อาจรู้สึกต่างกันมาก ต้องลองจริง
- ที่ NN/g ย้ำ: "animation ยาวเกินไปพบบ่อยกว่าสั้นเกินไปมาก" ให้เริ่มจากสั้นแล้วค่อยเพิ่ม

### Easing
| ชนิด | CSS | ใช้กับ |
|---|---|---|
| `linear` | `cubic-bezier(0,0,1,1)` | ดูแข็ง ไม่เป็นธรรมชาติ ใช้เฉพาะ progress/loop ที่หมุนต่อเนื่อง, opacity ง่ายๆ |
| `ease-out` | `cubic-bezier(0,0,0.58,1)` (MDN) | **ค่าเริ่มต้นที่ดีที่สุด** สำหรับของที่เข้ามาหรือตอบ input เริ่มเร็วแล้วช้าลง (NN/g) |
| `ease-in` | `cubic-bezier(0.42,0,1,1)` | ของที่ออกจากจอ เร่งออกไป แต่ถ้าใช้กับ feedback จะรู้สึกอืด |
| `ease-in-out` | `cubic-bezier(0.42,0,0.58,1)` | ของที่ย้ายระหว่างสองตำแหน่งบนจอ |
| Material standard | `(0.2,0,0,1)` อยู่บนจอตลอด; decelerate `(0,0,0,1)` เข้า; accelerate `(0.3,0,1,1)` ออก | M3 utility |
| Material emphasized | decelerate `(0.05,0.7,0.1,1)` เข้า; accelerate `(0.3,0,0.8,0.15)` ออก; ตัว emphasized กลางเป็น path ไม่ใช่ cubic-bezier | M3 expressive |
| Material 1 | standard `(0.4,0,0.2,1)`, deceleration `(0,0,0.2,1)`, acceleration `(0.4,0,1,1)` | M1 |

- ค่า x ของ `cubic-bezier()` ต้องอยู่ 0–1 ส่วน y เกินช่วงได้ (overshoot/bounce) (MDN)
- CSS `linear(0, 1.2 50%, 0.75 80%, 1)` ใช้ทำ bounce/spring ได้ (MDN) ใช้เฉพาะจุดที่ต้องการความมีชีวิตจริงๆ

## วิธีนำไปใช้ใน UI
1. ระบุ 4 ส่วนก่อนทำ animation: trigger คืออะไร, rules ครอบคลุม edge case (ซ้ำ, ล้มเหลว, ย้อนกลับ), feedback ครบกี่ช่องทาง, loop/mode จบอย่างไร
2. feedback ของ action ที่ผู้ใช้กด ตอบภายใน ~100 ms (ดู `doherty-threshold-feedback`) แล้วค่อยเล่น animation ต่อให้จบ ห้ามให้ animation ถ่วงผลลัพธ์จริง
3. เลือกระยะเวลาตามขนาดและระยะเคลื่อน ไม่ใช้ค่าเดียวทั้งระบบ: ของเล็ก (toggle, hover, ripple) 100–150 ms; dropdown/tooltip 150–200 ms; modal/sheet/drawer 200–300 ms; การเคลื่อนทั้งหน้า ≤ 400 ms
4. ออกเร็วกว่าเข้า (เข้า 250–300, ออก 150–200)
5. แสดง/ซ่อนต้องมี state สุดท้ายที่ถูกต้อง แม้ animation ไม่เล่น (ใช้ `transitionend` อย่างระวัง เพราะ reduced motion อาจทำให้ไม่เกิด)
6. animate เฉพาะ `transform` และ `opacity` เมื่อทำได้ เพื่อไม่ให้ layout กระตุก ห้ามใช้ `transition: all`
7. ผู้ใช้ที่เจอ animation ซ้ำทุกวัน (ปุ่ม, แถวตาราง, แท็บ) ใช้แบบสั้นที่สุดหรือไม่ใช้
8. เสียงและ haptic เป็นส่วนเสริม ห้ามเป็นช่องทางเดียวของ feedback (ผู้ใช้ปิดเสียง/มีข้อจำกัดทางการได้ยิน)
9. **web:** hover เป็นแค่ส่วนเสริม ต้องมี `:focus-visible` ที่ตอบเท่ากัน; **mobile:** ไม่มี hover ให้ใช้ pressed state ทันที + haptic ตามแพลตฟอร์ม

## ตัวอย่างโค้ด

```css
:root {
  --dur-fast: 120ms;   /* toggle, hover, press */
  --dur-base: 200ms;   /* dropdown, tooltip */
  --dur-slow: 300ms;   /* modal, sheet */
  --ease-out: cubic-bezier(0, 0, 0.2, 1);   /* เข้า / ตอบ input */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);    /* ออก */
}

.btn { transition: transform var(--dur-fast) var(--ease-out),
                   background-color var(--dur-fast) var(--ease-out); }
.btn:active { transform: scale(0.97); }

.sheet { transform: translateY(100%); }
.sheet.open { transform: none; transition: transform var(--dur-slow) var(--ease-out); }
.sheet.closing { transition: transform var(--dur-base) var(--ease-in); }

/* reduce = ตัดการเคลื่อนที่ที่ไม่จำเป็น แต่คง feedback ด้วย opacity/สี */
@media (prefers-reduced-motion: reduce) {
  .sheet, .sheet.open, .sheet.closing { transition: opacity var(--dur-base) linear; transform: none; }
  .spinner { animation: none; }
}
```

รูปแบบที่ web.dev แนะนำ: ใส่ animation ใน `@media (prefers-reduced-motion: no-preference)` และให้ `reduce` เป็นทางเลือกปลอดภัย ซึ่งครอบคลุมเบราว์เซอร์ที่ไม่รองรับ query ด้วย

```js
// JS animation ไม่ตามค่าที่เปลี่ยนเองเหมือน CSS ต้องฟังเอง (วงเล็บบังคับ)
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduce = mq.matches;
mq.addEventListener('change', () => { reduce = mq.matches; /* หยุดหรือเริ่ม animation */ });
```

## ข้อควรระวังและ myth

### prefers-reduced-motion และ WCAG
- `reduce` = ผู้ใช้ขอให้ลดการเคลื่อนไหวที่ไม่จำเป็น; `no-preference` = ไม่ได้ระบุ (MDN) รองรับทุกเบราว์เซอร์หลักตั้งแต่ ม.ค. 2020 (MDN: Baseline widely available)
- **ลด ไม่ใช่ลบทุกอย่าง** (web.dev, MDN): feedback ที่จำเป็นคงไว้ได้ เช่น ตัวโหลด, สินค้าลงตะกร้า; ตัดก่อน: parallax, gradient เคลื่อนไหว, วิดีโอพื้นหลัง, reveal on scroll, zoom/pan ใหญ่ MDN แนะนำเปลี่ยนเป็น fade/dissolve แทนการหายไปทั้งหมด
- เหตุผล: การเคลื่อนไหวกระตุ้นอาการ vestibular (เวียนหัว, คลื่นไส้, ไมเกรน; รุนแรงถึงต้องนอนพัก ตาม W3C)
- **WCAG 2.3.3 Animation from Interactions (AAA):** motion ที่เกิดจากการโต้ตอบต้องปิดได้ ยกเว้นจำเป็นต่อฟังก์ชัน/ข้อมูล technique C39 (CSS query) และ SCR40 (JS); การเปลี่ยนสี/blur/opacity ที่ไม่เปลี่ยนขนาด รูปร่าง ตำแหน่ง **ไม่นับ**เป็น motion; scroll ตามปกติไม่ผิด แต่ effect เสริมระหว่าง scroll ต้องปิดได้ นี่เป็นระดับ AAA ไม่บังคับใน AA แต่แนะนำให้ทำเป็นพื้นฐาน
- **WCAG 2.2.2 Pause, Stop, Hide (Level A):** เนื้อหาที่เริ่มเอง ขยับ/กะพริบ/เลื่อน นานเกิน **5 วินาที** และอยู่ร่วมกับเนื้อหาอื่น ต้องมีวิธี pause/stop/hide (auto-updating ไม่มีเกณฑ์ 5 วินาที) loader ที่อยู่ลำพังไม่ต้องมีปุ่ม
- ร่างเก่าของ WG ที่เคยมีเกณฑ์ "3 วินาที / 1/3 ของ viewport" **ไม่ใช่ข้อความที่เผยแพร่จริง** อย่าอ้าง

### myth / ความเข้าใจผิด
- "microinteraction = animation เล็กๆ" ผิด Saffer นับ rules, เสียง, haptic, loops ด้วย
- "ยิ่งสนุกยิ่งดี" ของที่น่ารักครั้งแรกอาจน่ารำคาญเมื่อซ้ำร้อยครั้ง ให้ทดสอบกับการใช้ซ้ำ (Shopify สรุปจาก Saffer: "What seems fun the first time might become stressful after a while")
- "ทุกอย่างต้อง 300 ms" ไม่มีเลขเดียวใช้ได้ทุกกรณี ขึ้นกับระยะ ขนาด ความถี่ อุปกรณ์
- "animation ทำให้ UI เร็วขึ้น" มันแค่ปรับความรู้สึกเรื่องรอ ถ้าทำให้ผลช้าลงคือผิด
- spinner วนไม่รู้จบไม่บอกความคืบหน้า สำหรับงานนาน ให้ใช้ progress (ดู `states-feedback`)
- ออกแบบแต่ละส่วนแยกกัน ทำให้ trigger/rules/feedback ขัดกัน Shopify เตือนว่า "can do more harm than good"
- ไม่มีผลวิจัยเชิงปริมาณที่ยืนยันตัวเลข 100–300 ms ว่าเหมาะที่สุด ตัวเลขเป็นแนวปฏิบัติจากแนวทางของ NN/g และ design system
- **ไม่พบแหล่งภาษาไทยที่น่าเชื่อถือ** ที่อธิบายหัวข้อนี้ (ค้นแล้ว 2 ครั้ง ได้แต่บล็อกอังกฤษ) หลักการไม่ขึ้นกับภาษา ข้อความ feedback ควรเป็นไทยสั้นๆ ที่บอกผล เช่น "บันทึกแล้ว"
- Apple HIG (Motion): พยายามเข้าถึงแล้วได้เฉพาะหัวเรื่อง ไม่ได้อ้างเนื้อหา ถ้าทำ iOS ให้เปิดอ่านตรงเอง (Reduce Motion: `UIAccessibility.isReduceMotionEnabled`, SwiftUI `accessibilityReduceMotion`)

## เกี่ยวข้องกับ
`states-feedback`, `doherty-threshold-feedback`, `buttons-ctas`, `nielsen-10-heuristics` (visibility of system status), `contrast-wcag`

## แหล่งอ้างอิง
เข้าถึงเมื่อ 2026-12-13 ทั้งหมด
1. Nielsen Norman Group, "Executing UX Animations: Duration and Motion Characteristics" — https://www.nngroup.com/articles/animation-duration/ (ปฐมภูมิของแนวปฏิบัติ)
2. Material Design 3 token (เอกสาร Motion, material-components-android) — https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md (Google; หน้า m3.material.io ดึงเนื้อหาไม่ได้)
3. Material Design 1, "Duration & easing" — https://m1.material.io/motion/duration-easing.html (Google, 2014–2018; ระบบเก่า)
4. MDN, "prefers-reduced-motion" — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion (Mozilla)
5. MDN, "animation-timing-function" — https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function (Mozilla)
6. web.dev, "prefers-reduced-motion: Sometimes less movement is more" — https://web.dev/articles/prefers-reduced-motion (Google)
7. W3C WAI, "Understanding SC 2.3.3: Animation from Interactions (AAA)" — https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html (spec, ปฐมภูมิ)
8. W3C WAI, "Understanding SC 2.2.2: Pause, Stop, Hide (A)" — https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (spec, ปฐมภูมิ)
9. Dan Saffer, *Microinteractions: Designing with Details*, O'Reilly, 2013 (ฉบับ 2014) — https://www.oreilly.com/library/view/microinteractions/9781449342760/ (ปฐมภูมิ แต่เข้าถึงเนื้อหาเต็มไม่ได้ ใช้บรรณานุกรมจากผลค้นหา และสรุปจากแหล่งรอง)
10. Shopify Partners, "Microinteractions" — https://www.shopify.com/partners/blog/microinteractions (สรุปแนวคิด Saffer; แหล่งรอง)
11. บล็อก Medium ที่สรุป Saffer และแนว 100–300 ms (แหล่งรอง ใช้ตัวเลขเป็นแค่ข้อสังเกตเปรียบเทียบ) — ผลค้นหา "Micro-interactions and micro-animations", thuongthanhto.medium.com, https://thuongthanhto.medium.com/micro-interactions-and-micro-animations-88343702d3c6
