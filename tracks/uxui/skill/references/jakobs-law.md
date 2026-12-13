# Jakob's Law
> ผู้ใช้ใช้เวลาส่วนใหญ่บนเว็บ/แอปอื่น จึงคาดหวังให้ของเราทำงานเหมือนที่เคยใช้ ให้ตาม convention กับองค์ประกอบพื้นฐาน (logo, search, cart, scroll, ปุ่ม) และ innovate ที่คุณค่าหลักของ product เมื่อดีกว่าชัดเจนเท่านั้น

## หลักการ
- Jakob Nielsen ตั้งกฎนี้ในปี 2000 (ตามที่ Nielsen เล่าเองใน Substack) ใจความ: "Users spend most of their time on other sites" จึง "expect your site to work like all the other sites they already know" (NN/g video; Nielsen 2000 *The End of Web Design*)
- กลไกคือ **mental model**: สิ่งที่ผู้ใช้เชื่อเกี่ยวกับระบบ ใช้ทำนายว่าระบบจะทำอะไร เป็นความเชื่อ ไม่ใช่ข้อเท็จจริง ต่างกันในแต่ละคน และเปลี่ยนตามประสบการณ์ (NN/g, Mental Models) mental model ฝังแน่น จึงควรระวังกับ interaction แบบใหม่
- เมื่อ design ตรงกับ mental model ผู้ใช้เอาแรงไปทำงานของตัวเอง ไม่ต้องเรียนรู้ใหม่ (Laws of UX) เมื่อไม่ตรง ผู้ใช้ผิดพลาด เช่น ตัวอย่างที่ NN/g ยกคือระบบเพิ่มของเข้าตะกร้าอัตโนมัติ หรือมีช่องค้นหาหลายช่องในหน้าเดียว
- เป็นส่วนหนึ่งของ usability heuristic ข้อ 4 "Consistency and Standards": "Follow platform and industry conventions" (NN/g, 10 Heuristics)
- Nielsen ตอนปี 2000 มองว่าเว็บที่ออกแบบเป็นมาตรฐานทำธุรกิจได้มากกว่า เพราะผู้เข้าชมครั้งแรกต้องเข้าใจเกือบทันที ("zero learning time or die")

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / ข้อเท็จจริง | แหล่ง |
|---|---|---|
| Logo ซ้ายบน vs กลาง | ผู้ใช้กลับหน้าแรกใน 1 คลิกสำเร็จมากกว่าเมื่อ logo ชิดซ้าย (p < 0.05) ผู้ใช้ล้มเหลวมากกว่าราว **6 เท่า** เมื่อ logo อยู่กลาง (เว็บแฟชั่น 14 เว็บ, ผู้ใช้ 50 คน) | NN/g, Centered Logos; NN/g, Homepage Links |
| สัดส่วนล้มเหลวในงานเดียวกัน | **24% (logo กลาง) vs 4% (logo ซ้าย)** ซึ่งสอดคล้องกับ 6 เท่า | Nielsen, Substack (ตัวเลขนี้อยู่ในแหล่งนี้แหล่งเดียว แต่ตรงกับ NN/g) |
| ผู้ใช้ที่ไม่รู้ว่า logo กดได้ | ยังพบแม้ใน logo ซ้าย โดยเฉพาะดีไซน์ flat จึงควรมีลิงก์ "Home" ด้วย | NN/g, Centered Logos; Homepage Links |
| Consistent Navigation | WCAG 2.2 SC 3.2.3 (Level AA): กลไกนำทางที่ซ้ำกันในหลายหน้า ต้องอยู่ลำดับสัมพัทธ์เดิมทุกครั้ง เว้นแต่ผู้ใช้เป็นคนเปลี่ยนเอง | W3C, Understanding SC 3.2.3 |
| "ดีกว่า 10% แต่รำคาญ 20%" | ตัวอย่างเชิงคิดของ Nielsen ว่าดีไซน์ใหม่ที่ดีกว่ามาตรฐานเล็กน้อยแต่สร้างภาระการเรียนรู้มากกว่า มักล้ม | Nielsen, Substack (เป็นข้อโต้แย้ง ไม่ใช่ผลทดลอง) |
| "เสียลูกค้า ~80%" | Nielsen อ้างว่าการละเมิดกฎอาจเสียฐานลูกค้าที่เป็นไปได้ราว 80% ไม่พบข้อมูลรองรับจากแหล่งอื่น **อย่านำไปอ้างเป็นตัวเลขจริง** | Nielsen, Substack (แหล่งเดียว ไม่ได้ตรวจไขว้) |

หมายเหตุ: ไม่มีค่า px/ms ตายตัวของกฎนี้ เป็นกฎเชิงคุณภาพ ตัวเลขทดลองที่ตรวจได้มีเฉพาะเรื่อง logo

## วิธีนำไปใช้ใน UI
**Web (คงตาม convention):**
- Logo ซ้ายบน (สำหรับภาษาที่อ่านซ้ายไปขวา) กดแล้วกลับหน้าแรก และหน้าตาต่างจากหัวข้อ/ลิงก์ในเมนู ใส่ลิงก์ "Home" เพิ่มเมื่อกลุ่มผู้ใช้หลากหลาย (NN/g)
- ช่องค้นหาเป็น text box เปิดอยู่ มุมบน ไอคอนแว่นขยาย = ค้นหา รถเข็น = ตะกร้า (Nielsen; LogRocket: binocular อาจทำให้สับสน)
- scroll ทำงานตามปกติ ไม่ทำ scrolljacking ลิงก์ดูเป็นลิงก์ ปุ่ม CTA เห็นชัด (Nielsen, Substack)
- เมนูหลักอยู่บนหรือซ้าย ลำดับเมนูซ้ำเหมือนเดิมทุกหน้า (WCAG 3.2.3)
- control ฟอร์มใช้ของ native (checkbox, radio, select) ที่ผู้ใช้รู้วิธีใช้อยู่แล้ว
- อย่าใช้ "Home" ทั้งใน breadcrumb และเมนูหลักพร้อมกัน (NN/g, Homepage Links ถือเป็น navigation technique ที่เสี่ยง)

**Mobile:** ใช้ pattern ของแพลตฟอร์ม (tab bar, back gesture, share sheet, pull-to-refresh) ผู้ใช้ iOS/Android มี mental model ของแต่ละแพลตฟอร์ม ต่างจากกันได้ถ้าตามแพลตฟอร์มนั้น (ข้อนี้เป็นข้อสรุปจากหลักการ ไม่ได้ตรวจกับ Apple HIG / Material โดยตรงในรอบนี้)

**เมื่อไหร่ควร innovate:**
1. ทำที่ **คุณค่าหลักของ product** ไม่ใช่ navigation หรือ control พื้นฐาน
2. ต้อง "ดีกว่าอย่างชัดเจน" หรือตอบความต้องการใหม่ได้ดี ไม่ใช่แค่ต่าง (Nielsen: ระวังความมั่นใจเกินว่าไอเดียใหม่ดีพอจะล้มนิสัยผู้ใช้)
3. ทดสอบกับผู้ใช้จริง และอธิบาย pattern ใหม่ในจุดที่ใช้ (ผู้ใช้มักไม่อ่านคำแนะนำ)
4. ปล่อยทีละน้อย ให้ผู้ใช้ย้อนกลับไปเวอร์ชันเดิมได้ช่วงหนึ่ง (Laws of UX: ตัวอย่าง YouTube 2017 ให้ลอง Material Design แล้วสลับกลับได้)
5. ถ้า convention ผูกกับข้อจำกัดของเทคโนโลยีเก่า เลิกได้เมื่อได้ประโยชน์มาก (Nielsen) ส่วน interface ใหม่ (voice, AR/VR, AI) ให้เฝ้าดูว่าอะไรเริ่มเป็นมาตรฐานแล้วตามไป
6. brand ของตัวเองมีได้ (สี ฟอนต์ น้ำเสียง) ตราบที่องค์ประกอบยังจำได้ (LogRocket)

## ตัวอย่างโค้ด
```html
<header class="site-header">
  <a class="logo" href="/" aria-label="ชื่อร้าน หน้าแรก"><img src="logo.svg" alt="ชื่อร้าน"></a>
  <nav aria-label="เมนูหลัก">
    <a href="/">หน้าแรก</a> <a href="/products">สินค้า</a>
  </nav>
  <form role="search" action="/search">
    <label for="q" class="visually-hidden">ค้นหา</label>
    <input id="q" type="search" name="q">
    <button type="submit" aria-label="ค้นหา"><svg><!-- แว่นขยาย --></svg></button>
  </form>
  <a href="/cart" aria-label="ตะกร้า"><svg><!-- รถเข็น --></svg></a>
</header>
```
ใช้ element native (`a`, `button`, `type=search`) เพื่อให้พฤติกรรมตรงกับที่ผู้ใช้และ assistive tech คาดไว้

## ข้อควรระวังและ myth
- **myth: ทุกเว็บต้องหน้าตาเหมือนกัน** ไม่จริง กฎพูดถึงพฤติกรรมและตำแหน่งของ pattern พื้นฐาน ไม่ใช่ visual identity (Nielsen ปี 2000 ก็ว่า task analysis, content, feature ยังต้องออกแบบเฉพาะ)
- **myth: ห้าม innovate** ไม่จริง แต่ต้องคุ้มกับภาระการเรียนรู้
- convention เปลี่ยนตามเวลา สิ่งที่เคยเป็นมาตรฐาน (เช่น skeuomorphism) เคยถูกแทนที่ ต้องตรวจกับผู้ใช้กลุ่มจริง (LogRocket)
- convention ผูกกับภาษา/วัฒนธรรม: "logo ซ้ายบน" ใช้กับภาษาซ้ายไปขวา (NN/g) ภาษาไทยอ่านซ้ายไปขวา จึงใช้ได้ แต่ไม่มีงานวิจัยไทยยืนยัน
- ตัวเลข 6 เท่า มาจากเว็บแฟชั่น/ผู้ใช้ 50 คน ไม่ควรขยายความเป็นตัวเลขทั่วไปของทุกเว็บ
- ผู้ใช้บางคน โดยเฉพาะที่ไม่ถนัดเทคโนโลยี ไม่รู้ว่า logo กดได้ จึงควรมีทางเลือกที่ชัดกว่า
- ค้นแล้วไม่พบแหล่งภาษาไทยที่น่าเชื่อถือในรอบนี้ (ผลเป็นภาษาอังกฤษทั้งหมด)

## เกี่ยวข้องกับ
hicks-law, fitts-law, millers-law-cognitive-load, accessibility-foundations, visual-hierarchy

## แหล่งอ้างอิง
1. NN/g, "Jakob's Law of Internet User Experience" (video) https://www.nngroup.com/videos/jakobs-law-internet-ux/ (เข้าถึง 2026-12-13)
2. Jakob Nielsen, "Jakob's Law of the Internet User Experience" (Substack) https://jakobnielsenphd.substack.com/p/jakobs-law (เข้าถึง 2026-12-13)
3. Jakob Nielsen, "The End of Web Design", NN/g, 2000 https://www.nngroup.com/articles/end-of-web-design/ (เข้าถึง 2026-12-13)
4. NN/g, "Centered Logos Hurt Website Navigation" https://www.nngroup.com/articles/centered-logos/ (เข้าถึง 2026-12-13)
5. NN/g, "Homepage links" https://www.nngroup.com/articles/homepage-links/ (2017, ทบทวน 2024; เข้าถึง 2026-12-13)
6. NN/g, "Mental Models" https://www.nngroup.com/articles/mental-models/ (เข้าถึง 2026-12-13)
7. NN/g, "10 Usability Heuristics for User Interface Design" https://www.nngroup.com/articles/ten-usability-heuristics/ (เข้าถึง 2026-12-13)
8. Laws of UX, "Jakob's Law" https://lawsofux.com/jakobs-law/ (เข้าถึง 2026-12-13)
9. W3C, "Understanding SC 3.2.3: Consistent Navigation (WCAG 2.2)" https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html (เข้าถึง 2026-12-13)
10. LogRocket Blog, "Jakob's Law: creating user-centric interfaces" https://blog.logrocket.com/ux-design/jakobs-law-creating-user-centric-interfaces (เข้าถึง 2026-12-13)
