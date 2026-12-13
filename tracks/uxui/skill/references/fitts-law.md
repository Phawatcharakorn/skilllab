# Fitts's Law
> เวลาที่ใช้ไปถึงเป้าหมายขึ้นกับอัตราส่วนระหว่างระยะทางกับขนาดเป้า: เป้าใหญ่และใกล้ถึงเร็วและพลาดน้อย

## หลักการ
- Paul Fitts (1954, *Journal of Experimental Psychology* 47(6) หน้า 381–391, "The information capacity of the human motor system in controlling the amplitude of movement") ทดลองให้คนแตะแท่งโลหะสลับสองฝั่ง แล้วเทียบกับทฤษฎีสารสนเทศ: ระยะทางเป็น "สัญญาณ" ความกว้างเป้าเป็น "สัญญาณรบกวน"
- ต้นฉบับกำหนด **ID = log2(2D/W)** (bits) และ **Index of Performance = ID / MT** (bits/s ปัจจุบันเรียก throughput)
- นักวิจัยรุ่นหลังทำเป็นสมการเส้นตรง **MT = a + b·log2(2D/W)** (NN/g ใช้รูปนี้) โดย a, b เป็นค่าคงที่ที่ต้องวัดต่อชนิดอุปกรณ์ (เมาส์ นิ้ว trackpad) ใช้เทียบอุปกรณ์ได้ (Card, English & Burr รายงานว่าเมาส์ดีกว่า joystick และปุ่มลูกศร)
- รูป **Shannon formulation** ของ MacKenzie: ID = log2(D/W + 1) เป็นรูปที่งาน HCI ใช้มากที่สุดและอยู่ใน ISO 9241 (ข้อดี: ID ไม่ติดลบ)
- D = ระยะจากจุดเริ่มถึงกลางเป้า, W = ความกว้างเป้าตามแนวการเคลื่อนที่ (เป้าสี่เหลี่ยมใน UI มักใช้ด้านที่สั้นกว่าแทน W)
- เพราะเป็น log: ระยะเพิ่มสองเท่า **ไม่ได้** ทำให้เวลาเพิ่มสองเท่า แต่การเพิ่ม W ช่วยได้เท่าๆ กับการลด D ลงเท่ากัน (ตามสูตร ratio D/W)
- เกิด speed-accuracy trade-off: เคลื่อนเร็วไปเป้าเล็กจะพลาดมากขึ้น (Laws of UX)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | ที่มา | หมายเหตุ |
|---|---|---|
| **24×24 CSS px** ขั้นต่ำ | WCAG 2.2 SC 2.5.8 (AA), W3C | ใช้กับ pointer ทุกชนิด ไม่ใช่แค่ touch |
| ยกเว้นถ้าเป้าเล็กกว่า 24 แต่ **วงกลมเส้นผ่านศูนย์กลาง 24px ที่กึ่งกลางเป้า ไม่ชนเป้าอื่น** | WCAG 2.5.8 | ตัวอย่างใน spec: 20×20 px เว้น 4 px ผ่าน ถ้าชิดกันไม่ผ่าน |
| ข้อยกเว้นอื่น: equivalent (มีตัวควบคุมอื่นทำหน้าที่เดียวกันที่ผ่าน), inline ในประโยค, user agent control, essential | WCAG 2.5.8 | |
| **44×44 CSS px** | WCAG 2.5.5 (AAA, Enhanced); Apple HIG ใช้ 44×44 pt | spec 2.5.8 แนะนำให้ลองถึง 44 สำหรับลิงก์/ปุ่มสำคัญ แต่ไม่บังคับ |
| **48×48 dp** และเว้น **8dp** | Material Design | ค่า 48 ตรงกับ web.dev |
| **48 px** (~9 mm) และเว้นประมาณ **8 px** | web.dev (Google) | icon 24px + padding จนถึง 48px |
| ≥ **1 cm × 1 cm** | NN/g อ้าง Parhi, Karlson & Bederson (2006) | NN/g ชี้ว่า px ไม่มีความหมายข้ามความหนาแน่นจอ ให้คิดเป็นขนาดจริง |
| ปลายนิ้วชี้กว้าง 16–20 mm (≈45–57 px), นิ้วโป้ง ≈ 25 mm (≈72 px) | MIT Touch Lab ผ่าน Smashing Magazine (2012) | แปลง px โดยบทความนั้น ใช้เป็นเหตุผลเชิงกายภาพ ไม่ใช่ spec |
| ช่องว่างระหว่างเป้า ≈ 2 mm | NN/g ("often-recommended minimum") | ไม่ช่วยถ้าตัวเป้าเล็กเกินไป |

**ขัดกัน/ต่างกัน:** 24 (WCAG AA) vs 44 (Apple, WCAG AAA) vs 48 (Material, web.dev) vs 1 cm (NN/g) ไม่ใช่ความผิดพลาด แต่เป็นเกณฑ์คนละระดับ: 24 = ขั้นต่ำเพื่อผ่านมาตรฐาน, 44–48 = ค่าแนะนำเพื่อใช้งานจริง ในงานนี้ใช้ **ขั้นต่ำ 24 (ต้องผ่าน), เป้าหมาย 44–48 บนมือถือ**
**หมายเหตุ:** ตัวเลข 44 ของ Apple HIG ยืนยันจากหน้า HIG ได้ไม่เต็มตอนค้นคว้า (หน้าโหลดด้วย JS) แต่ตรงกับ Smashing Magazine และ WCAG 2.5.5 ซึ่งอ้างได้

## วิธีนำไปใช้ใน UI
**ทั้งสองแพลตฟอร์ม**
- ทำให้ **พื้นที่กดทั้งหมด** ใหญ่ ไม่ใช่แค่ icon (NN/g: การเพิ่ม label ข้าง icon ช่วยก็ต่อเมื่อกดได้ทั้งก้อน) และทั้งแถวของ list/card กดได้
- ขยายพื้นที่กดด้วย padding หรือ pseudo-element ไม่ใช่ขยาย icon
- วางปุ่มที่ต้องกดต่อเนื่องไว้ใกล้กัน (ลด D) เช่น ปุ่ม Submit ใกล้ช่องสุดท้าย เมนูบริบทขึ้นใกล้จุดที่กด (NN/g)
- เรียงรายการเมนูตามความถี่ใช้ ตัวที่ใช้บ่อยอยู่ใกล้จุดเริ่ม
- ปุ่มอันตราย (ลบ, ยกเลิกคำสั่งซื้อ) ห่างจากปุ่มที่กดบ่อย อย่างน้อยเท่าช่องว่างมาตรฐาน (8 px ขึ้นไป) หรือแยกกลุ่ม และให้ undo/ยืนยัน
- padding ที่มองไม่เห็นช่วยได้น้อยกว่าที่คิด ถ้าผู้ใช้ไม่รู้ว่าพื้นที่ใหญ่ขึ้น เขาจะยังชะลอเข้าหาส่วนที่มองเห็น (NN/g) ให้ทำ hover/active state ที่ครอบทั้งพื้นที่กด

**Desktop (mouse)**
- ขอบจอและมุมจอเป็นเป้า "กว้างไม่จำกัด" เพราะเคอร์เซอร์หยุดที่ขอบ (macOS menu bar, Windows taskbar, magic corners) ใช้กับเมนูที่ใช้บ่อย **เฉพาะเมื่อ UI ชิดขอบจริง** ปุ่มใน web ที่ห่างขอบ browser เล็กน้อยไม่ได้สิทธิ์นี้ (เว้นโหมด fullscreen และ sticky bar ชิดขอบ viewport)

**Mobile / touch**
- เป้าหลัก ≥ 44–48 px, เว้น ≥ 8 px, action หลักอยู่ในโซนนิ้วโป้งเอื้อม (ครึ่งล่างของจอ) แต่ระวังไม่ให้ชิดขอบล่างจนชนท่าทาง gesture ของ OS
- ขอบจอบนจอสัมผัส **ไม่ได้** ช่วยเหมือนเมาส์: Avrahami (อ้างโดย NN/g) พบว่าเป้าติดขอบบนจอสัมผัสใช้เวลานานกว่า อาจเพราะนิ้วเลยขอบได้
- ผู้สูงอายุ เด็ก หรือใช้ขณะเดิน/ขับ ควรใหญ่กว่าปกติ (NN/g)
- ใช้ `@media (any-pointer: coarse)` ขยายเป้าสำหรับทุกอุปกรณ์ที่มีจอสัมผัส แทนการเดาจากความกว้างจอ (web.dev)

## ตัวอย่างโค้ด
```css
/* ปุ่ม icon: ตัว icon 24px แต่พื้นที่กด 44px */
.icon-btn {
  display: inline-grid; place-items: center;
  min-width: 44px; min-height: 44px;
}
.icon-btn svg { width: 24px; height: 24px; }

/* ลิงก์เล็กใน list: ขยายพื้นที่กดด้วย pseudo-element */
.row-link { position: relative; }
.row-link::after { content: ""; position: absolute; inset: -10px 0; }

/* ขยายเฉพาะอุปกรณ์สัมผัส */
@media (any-pointer: coarse) {
  .btn { min-height: 48px; padding-inline: 20px; }
  .btn + .btn { margin-inline-start: 8px; }
}

/* ปุ่มอันตรายแยกกลุ่ม */
.actions { display: flex; gap: 8px; }
.actions .danger { margin-inline-start: auto; } /* ผลักไปอีกฝั่ง */
```

## ข้อควรระวังและ myth
- **myth: "ปุ่มยิ่งใหญ่ยิ่งดีเสมอ"** ใหญ่เกินไปทำให้ลำดับความสำคัญสายตาพัง และเปลืองที่ ขนาดตามความสำคัญ/ความถี่ ผลดีจะอิ่มตัว: NN/g บอกว่าขนาดแนะนำอยู่ที่จุดที่อัตราผิดพลาด "ราบลง"
- **myth: "44px เป็นตัวเลขวิทยาศาสตร์ตายตัว"** มันเป็นแนวปฏิบัติของแพลตฟอร์ม ส่วนงานวิจัยพูดเป็น mm ตามขนาดนิ้ว (NN/g) และ px เปลี่ยนความหมายตามจอ
- **myth: "ใส่ 24px แล้วผ่าน accessibility จบ"** 24 คือขั้นต่ำ AA เท่านั้น และมีข้อยกเว้นเรื่องระยะห่าง ต้องตรวจจริง
- สูตรสมมติเป้านิ่งและเคลื่อนที่แบบ ballistic ในมิติเดียว ไม่ครอบคลุมการอ่านเมนู การตัดสินใจ (นั่นคือ Hick) หรือการลากเส้นตามทาง (Steering law)
- ข้อจำกัดของแบบจำลอง: ทำนายแย่ลงเมื่อ D และ W เปลี่ยนช่วงกว้างมาก และเพราะ ID ขึ้นกับ ratio จึงสื่อว่า "ขยายทั้งระยะและขนาดเท่ากันเวลาไม่เปลี่ยน" ซึ่งเป็นไปไม่ได้จริง (Wikipedia)
- ค่า a, b ไม่ใช่ค่าสากล ต้องวัดเอง demo ในบทเรียนใช้เป็นการสาธิตความรู้สึก ไม่ใช่การทดลองที่เชื่อถือได้
- การเว้นระยะอย่างเดียวไม่พอ ถ้าเป้าเล็ก (NN/g) ต้องแก้ทั้งขนาดและระยะ

## เกี่ยวข้องกับ
hicks-law, visual-hierarchy, states-feedback, accessibility-foundations, responsive-layout

## แหล่งอ้างอิง
(เข้าถึงเมื่อ 2026-12-13 ทุกแหล่ง)
1. Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. *J. Experimental Psychology*, 47(6), 381–391. https://doi.org/10.1037/h0055392 (แหล่งปฐมภูมิ; ตรวจรายละเอียดผ่านสรุปใน Wikipedia และ NN/g เพราะหน้า PsycNet โหลดไม่ได้)
2. W3C. Understanding SC 2.5.8 Target Size (Minimum), WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
3. Nielsen Norman Group. Fitts's Law and Its Applications in UX. https://www.nngroup.com/articles/fitts-law/
4. Nielsen Norman Group. Touch Target Size. https://www.nngroup.com/articles/touch-target-size/ (อ้าง Parhi, Karlson & Bederson, MobileHCI 2006)
5. Laws of UX. Fitts's Law. https://lawsofux.com/fittss-law/
6. Wikipedia. Fitts's law (สูตร Shannon, effective width, ข้อจำกัด). https://en.wikipedia.org/wiki/Fitts%27s_law
7. Google web.dev. Accessible tap targets. https://web.dev/articles/accessible-tap-targets
8. Google Material Design 3. Accessibility / touch target 48dp, spacing 8dp. https://m3.material.io/foundations/designing/structure
9. Apple. Human Interface Guidelines, Accessibility (44×44 pt). https://developer.apple.com/design/human-interface-guidelines/accessibility
10. Smashing Magazine (2012). Finger-Friendly Design: Ideal Mobile Touchscreen Target Sizes. https://www.smashingmagazine.com/2012/02/finger-friendly-design-ideal-mobile-touchscreen-target-sizes/
(ไม่พบแหล่งภาษาไทยที่ละเอียดพอจะอ้าง ผลค้นหาไทยได้แต่บทสรุปจากต่างประเทศ)
