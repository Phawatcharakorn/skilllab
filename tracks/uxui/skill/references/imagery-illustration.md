# ภาพและ Illustration
> ภาพต้องทำงานให้เนื้อหา (ภาพจริงของสินค้า/คนในที่ที่ต้องสร้างความเชื่อ, illustration กับแนวคิดนามธรรม) แล้วจอง aspect ratio, crop ตามจุดสนใจ และให้ชุดภาพมีกติกาเดียวกัน ไม่ใช่ใส่ภาพตกแต่งหรือภาพสำเร็จรูปหน้าตาเหมือนกันทุกเว็บ

## หลักการ

**1. เลือกชนิดภาพตามหน้าที่**
- NN/g (Nielsen, 2010; eyetracking): ผู้ใช้ **มองข้ามภาพตกแต่ง** แต่ **พิจารณาภาพที่ให้ข้อมูล** เช่น ภาพสินค้าและภาพพนักงานจริง ภาพ stock ของ "คนทั่วไป" ถูกมองเป็นของแต่งหน้า (ตัวอย่างหน้าสมัครเรียนของ Yale SOM)
- NN/g (Paul, 2024) "7 tips for memorable imagery": เลือกหรือสร้างภาพที่เกี่ยวข้อง, **เลี่ยง stock photo** (generic, คู่แข่งอาจใช้ภาพเดียวกัน ผู้ใช้จึงมองข้ามหรือจำไม่ได้), แสดงสินค้าในบริบทจริง (SaaS ใช้ screenshot จริง), วางภาพใกล้ข้อความที่เกี่ยว, อย่าใช้ภาพมากเกินไป, ใช้ภาพความละเอียดสูง
- **ภาพถ่าย = สิ่งเฉพาะเจาะจง / illustration = แนวคิดนามธรรม** (Adobe XD และ Smashing ตรงกัน; เป็นแนวปฏิบัติของผู้เชี่ยวชาญ ไม่ใช่ผลทดลอง)
- Illustration ไม่ใช่ทางลัดที่ปลอดภัยเสมอ: NN/g ยกตัวอย่าง illustration ของ Notion ที่ "lacked realism and required too much work to grasp the message" (ตัวอย่างเดียว ไม่ใช่ข้อสรุปทั่วไป)

**2. จอง aspect ratio และ crop อย่างตั้งใจ**
- `<img>` ไม่มี width/height จะกินที่ 0 จนโหลดพอรู้ขนาด เนื้อหาจึงกระโดด (layout shift; Archibald 2022)
- browser แปลง `width`/`height` attribute เป็น `aspect-ratio: auto w / h` ให้เอง (presentational hint ตาม HTML spec) จึงจองที่ได้ก่อนโหลด; ถ้า attribute ผิดสัดส่วนจะกระโดดตอนรูปโหลดเสร็จ
- `aspect-ratio` ใน CSS ใช้เมื่อ **ดีไซน์กำหนดสัดส่วน** ที่ต่างจากสัดส่วนจริงของไฟล์ (เช่น hero ต้อง 16:9) แล้วใช้ `object-fit` + `object-position` เลือกว่าตัดส่วนไหน

**3. Art direction ≠ resolution switching** (MDN)
- *Art direction* = ส่ง **crop/องค์ประกอบต่างกัน** ตามจอ (ภาพกว้างที่วัตถุเล็ก → ครอปชิดเป็นแนวตั้งบนมือถือ) ใช้ `<picture>` + `<source media>`
- *Resolution switching* = ภาพเดิม **ขนาดพิกเซลต่างกัน** ใช้ `srcset` + `sizes` (หรือ `x`) อย่าใช้ `media` ปนกับ `sizes`

**4. ชุดภาพต้องมีกติกาเดียว** (Smashing, Culbreth 2017)
- จำกัดชุดรูปทรงและสี, ใช้ illustration เดียวกันทั้งเว็บและแอป, เขียนกติกาเป็นเอกสาร, ทำเป็น vector, ตกลงสไตล์กับ stakeholder ก่อนลงแรง
- เริ่มที่จุดที่คุ้ม: error/404/onboarding/empty state ก่อนใส่ทั้งเว็บ
- ภาพที่ "แปะ" ไม่ผสานกับ layout เสียผล; หัวข้อละเอียดอ่อน (เช่น โรค) ใช้ตัวละครเรียบ ไม่มีสีหน้า แทนใบหน้าสมจริง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง

| ค่า | ที่มา / สถานะ |
|---|---|
| ผู้ใช้ใช้เวลากับรูปพนักงานจริง ~10% มากกว่าข้อความประวัติ ทั้งที่ข้อความกินพื้นที่มากกว่า 316% (หน้า staff ของ FreshBooks) | NN/g 2010 ตัวอย่างเดียว ไม่ควรอ้างเป็นกฎ |
| หน้า category ของ Amazon: ~18% ของเวลามองอยู่ที่ภาพ, 82% ที่ข้อความ | NN/g 2010 (ภาพสินค้าที่ไม่ช่วยแยกความต่างถูกใช้น้อย) |
| รูปขยายที่ผู้ใช้กดดูควรใหญ่ ≥ **2 เท่า** ของรูปเดิม ไม่ใช่ใหญ่ขึ้นแค่ ~20% | NN/g 2010 |
| สัดส่วนที่ใช้บ่อย: 1:1, 4:3, 3:2, 2:3 (portrait), 16:9 (video/embed) | web.dev aspect-ratio (16:9 = padding-top 56.25%, 4:3 = 75%, 3:2 = 66.67%) |
| `w` ใน `srcset` = ความกว้างพิกเซลจริงของไฟล์ ไม่ใช่ขนาดที่แสดง; ห้ามปน `w` กับ `x` ใน srcset เดียว | MDN, web.dev responsive images |
| `aspect-ratio` รองรับ Chrome/Edge 88, Firefox 89, Safari 15 | web.dev (ตัวเลขขัดกับบรรทัด "Firefox 87 experimental" ในบทความเดียวกัน และ Archibald ระบุ Safari 15 ปลายปี 2021 ตรงกัน) เวอร์ชันปัจจุบันตรวจที่ MDN/caniuse |
| `loading="lazy"` ภาพใต้ fold; ภาพ LCP/hero ใช้ `loading="eager" fetchpriority="high"` และใช้เท่าที่จำเป็น | web.dev |

ไม่มีเกณฑ์ตัวเลขสากลสำหรับ "สัดส่วนที่ดีที่สุด" หรือ "กี่ภาพต่อหน้า" ถือเป็นการตัดสินใจตามเนื้อหา

## วิธีนำไปใช้ใน UI

**เลือกภาพ (ถามตามลำดับ)**
1. ภาพนี้ให้ข้อมูลอะไรที่ข้อความให้ไม่ได้? ถ้าตอบไม่ได้ → ตัดออก (ภาพตกแต่งถูกมองข้าม และดีกว่าที่จะไม่มีภาพผิด)
2. ต้องสร้างความเชื่อ (ทีม, สินค้า, สถานที่, ผลงาน)? → ใช้ **ภาพจริง** ถ่ายเอง; SaaS ใช้ screenshot จริงในบริบท
3. อธิบายแนวคิดนามธรรม/บริการที่ถ่ายไม่ได้? → illustration ที่เป็นชุดเดียวกัน
4. ไม่มีงบถ่าย? ใช้ stock เฉพาะเมื่อไม่มีคนในภาพ ไม่แกล้งทำเป็นทีมของเรา และ crop/ปรับสีให้เข้าชุด

**กันภาพ/illustration ดูเป็น AI template** (heuristic ของ skill นี้ อ้างอิงหลักเรื่อง generic ของ NN/g ไม่ใช่ผลวิจัยเฉพาะ AI)
- ทดสอบ "สลับโลโก้": ถ้าเอาภาพนี้ไปไว้บนเว็บคู่แข่งแล้วใช้ได้เหมือนกัน แปลว่า generic
- ภาพต้องอ้างถึงของเฉพาะของผลิตภัณฑ์/ผู้ใช้ (ข้อมูลจริง, UI จริง, สถานที่จริง, ภาษาไทยจริง)
- ชุด illustration: กำหนด stroke width, มุมโค้ง, palette ≤ 4–5 สี (จากสีแบรนด์), perspective, สัดส่วนตัวละคร ใช้ทั้งชุด; ไม่ผสมสไตล์สำเร็จรูปหลายแบบ
- ไม่ใช้ gradient ม่วง-น้ำเงิน, glow, ภาพ 3D blob ลอย, มือ/ใบหน้าที่ผิดสัดส่วน (ถ้าใช้ภาพที่เจนด้วย AI ต้องตรวจมือ ตัวอักษรในภาพ และแก้ก่อนใช้)
- ข้อความสำคัญ **ไม่อยู่ในรูป** (WCAG 1.4.5): ใช้ข้อความจริงทับภาพ

**Web**
- content image: ใส่ `width`/`height` ตามไฟล์จริง + `max-inline-size:100%; block-size:auto`
- ภาพที่ดีไซน์กำหนดสัดส่วน (card, hero): `aspect-ratio` + `object-fit: cover` + `object-position` ชี้ไปที่จุดสนใจ (ใบหน้า/สินค้า)
- ภาพที่ห้ามถูกตัด (โลโก้, screenshot, แผนภูมิ): `object-fit: contain`; `fill` (ค่าเริ่มต้น) ทำให้ภาพบิด ห้ามปล่อย
- จุดสนใจเปลี่ยนตามจอ → `<picture>` ส่ง crop ต่างกัน แต่ละ `<source>` ควรมี `width`/`height` ของตัวเอง
- วางภาพใกล้ข้อความที่อธิบาย และคงความใกล้บนทุกขนาดจอ
- บนจอ 320px ตรวจว่าตัวละคร/ใบหน้าไม่ถูก crop ขาด

**Mobile (native)**
- ใช้ vector/SF Symbols/asset หลาย scale; อย่าขยายบิตแมปเล็ก; รักษาสัดส่วน (scaleAspectFit) ของสำคัญอยู่ห่างขอบ/มุมโค้ง (หมายเหตุ: ไม่ได้อ่านหน้า Apple HIG เต็ม เป็นแนวปฏิบัติทั่วไปที่ต้องตรวจกับ HIG)

**Accessibility** (W3C WAI decision tree)
- ตกแต่งหรือซ้ำกับข้อความข้างๆ → `alt=""`; ให้ข้อมูล → alt สั้นบอกความหมายที่ภาพสื่อ; ภาพซับซ้อน (กราฟ) → ใส่ข้อมูลเทียบเท่าไว้ในหน้า; ภาพเป็นปุ่ม/ลิงก์ → alt บอกปลายทาง/การกระทำ; ภาพของข้อความ → alt ตรงกับข้อความ (หรือเลี่ยงไปใช้ข้อความจริง)

## ตัวอย่างโค้ด

```html
<!-- content image: จองที่ด้วยสัดส่วนจริงของไฟล์ -->
<img src="team.jpg" alt="ทีมสามคนหน้าเตาอบที่โรงงาน"
     width="1200" height="800" loading="lazy">

<!-- hero: art direction -->
<picture>
  <source media="(width < 800px)" srcset="hero-portrait.jpg" width="800" height="1000">
  <img src="hero-wide.jpg" alt="ช่างทำขนมกำลังตกแต่งเค้ก"
       width="1600" height="900" loading="eager" fetchpriority="high">
</picture>
```
```css
img { max-inline-size: 100%; block-size: auto; }
.card-media {
  inline-size: 100%;
  aspect-ratio: 4 / 3;          /* ดีไซน์กำหนด */
  object-fit: cover;            /* ไม่บิด ตัดส่วนเกิน */
  object-position: 50% 30%;     /* จุดสนใจ เช่นใบหน้า */
}
.logo-fit { object-fit: contain; }  /* ห้ามตัด */
```

## ข้อควรระวังและ myth
- myth: "ภาพช่วยทุกหน้า ใส่ยิ่งเยอะยิ่งดี" ขัดกับ NN/g (ภาพตกแต่งถูกมองข้าม, อย่าใช้เกิน)
- myth: "illustration ดีกว่า stock เสมอ" ไม่จริง: illustration สำเร็จรูปที่ทุกเว็บใช้ก็ generic เท่ากัน และอาจสื่อสารช้ากว่าภาพจริง
- ข้อมูล eyetracking ของ NN/g ปี 2010 เป็นกรณีศึกษาไม่กี่หน้า ไม่ใช่การทดลองควบคุม; อย่าอ้างเป็นตัวเลขทั่วไป
- อย่าตั้ง `width`/`height` ที่ไม่ตรงสัดส่วนไฟล์ (กระโดดตอนโหลด); Firefox เคยใช้ขนาดของ `<img>` แทน source ที่เลือกใน `<picture>` เมื่อสัดส่วนต่างกัน (Archibald 2022; ตรวจสถานะปัจจุบันก่อนอ้าง)
- `object-fit` ใช้กับ replaced element (img, video) เท่านั้น ไม่มีผลกับ iframe/embed
- ไม่พบการศึกษาของ NN/g เรื่องภาพที่สร้างด้วย AI หรือสไตล์ "Corporate Memphis" โดยตรง ส่วนนั้นเป็น heuristic
- ไม่พบแหล่งภาษาไทยที่น่าเชื่อถือพอเรื่องหัวข้อนี้ (ผลค้นหาไทยได้แต่บทความอังกฤษ) ใช้หลักเดียวกัน แต่ภาพที่มีข้อความไทยต้องตรวจ alt และเลี่ยงตัวอักษรไทยในรูป

## เกี่ยวข้องกับ
`visual-hierarchy`, `accessibility-foundations`, `responsive-layout`, `color-theory-ui`, `states-feedback` (illustration ของ empty/error), `ux-writing`, `peak-end-serial-position` (หน้าจบ)

## แหล่งอ้างอิง
(เข้าถึงทั้งหมดเมื่อ 2026-12-13)
1. Nielsen, J. (2010; reviewed 2026). Photos as Web Content. Nielsen Norman Group. https://www.nngroup.com/articles/photos-as-web-content/
2. Paul, S. (2024). 7 Tips for Memorable Imagery. Nielsen Norman Group. https://www.nngroup.com/articles/7-tips-memorable-imagery/
3. Culbreth, B. (2017). Make 'Em Shine: How To Use Illustrations To Elicit Emotions. Smashing Magazine. https://www.smashingmagazine.com/2017/05/emotional-design-illustrations/
4. web.dev. The CSS aspect-ratio property. https://web.dev/articles/aspect-ratio
5. web.dev. Responsive images (Learn Design). https://web.dev/learn/design/responsive-images
6. MDN. object-fit. https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit
7. MDN. Responsive images (art direction vs resolution switching). https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
8. Archibald, J. (2022). Avoiding <img> layout shifts: aspect-ratio vs width & height attributes. https://jakearchibald.com/2022/img-aspect-ratio/
9. W3C WAI. Image Tutorial: Decision tree. https://www.w3.org/WAI/tutorials/images/decision-tree/
10. W3C. Understanding SC 1.4.5 Images of Text (WCAG 2.2, ต้นฉบับ). https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html
11. Adobe XD (via ผลค้นหา, ไม่ได้อ่านเต็ม). Effective use of images and graphics in UX design. https://xd.adobe.com/ideas/process/ui-design/effective-use-images-graphics-ux-design
