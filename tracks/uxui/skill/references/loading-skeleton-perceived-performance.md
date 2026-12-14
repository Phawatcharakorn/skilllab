# Loading, skeleton และ perceived performance
> ความเร็วที่ผู้ใช้รู้สึกมาจากการเลือก indicator ให้ตรงเวลารอ, ตอบรับทันที, และไม่ทำให้ layout ขยับ ส่วนความเร็วจริงวัดด้วย Core Web Vitals (LCP/INP/CLS) และ UI ที่ดีแทน optimize จริงไม่ได้

โน้ตนี้ต่อยอดจาก `doherty-threshold-feedback.md` (ช่วงเวลา 0.1/1/10 s, Doherty) และ `states-feedback.md` (state ครบชุด) เน้นส่วนที่ยังไม่มี: Core Web Vitals มุม UX, การกัน layout shift, หลักฐานของ skeleton และ progress bar

## หลักการ
- **Perceived performance คือเวลาที่ผู้ใช้รู้สึก ไม่ใช่เวลาที่ stopwatch วัด** UI แก้ความรู้สึกได้ (ตอบรับทันที, เห็นโครงหน้า, progress ที่ตรงจริง) แต่ไม่แทนการทำให้เร็วจริง (NN/g: skeleton "complement performance optimization but don't replace it")
- **สามชั้นที่ต้องแยก:** (1) feedback ทันทีว่าระบบรับ input แล้ว (2) loading indicator ระหว่างรอเนื้อหา (3) เสถียรภาพของ layout เมื่อเนื้อหามาถึง ชั้น (3) คือเหตุที่ skeleton ที่ดีต้อง "จองที่" ให้ตรงของจริง
- **Core Web Vitals เป็นภาษากลางของ perceived performance บนเว็บ:** LCP = เห็นเนื้อหาหลักเร็วแค่ไหน, INP = กดแล้วตอบเร็วแค่ไหน, CLS = หน้าขยับหนีนิ้วหรือไม่ ทั้งสามวัดที่ percentile ที่ 75 ของ field data แยก mobile/desktop

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เกณฑ์ | ค่า | แหล่ง |
|---|---|---|
| LCP | ดี ≤ **2.5 s**; แย่ > **4.0 s** (ที่ p75) | web.dev LCP |
| INP | ดี ≤ **200 ms**; แย่ > **500 ms**; ประกอบด้วย input delay + processing + presentation delay; แทน FID | web.dev INP |
| CLS | ดี ≤ **0.1**; แย่ > **0.25**; นับ session window ที่ใหญ่สุด (ห่างกัน < 1 s, ยาวสุด 5 s) | web.dev CLS |
| Layout shift ที่เกิดภายใน 500 ms หลัง tap/click/keypress | ไม่นับ (`hadRecentInput`) แต่ scroll/drag/pinch ไม่ได้รับยกเว้น | web.dev CLS |
| สัดส่วน LCP โดยประมาณ | TTFB ~40%, resource load delay < 10%, resource load duration ~40%, element render delay < 10% (แนวทาง ไม่ใช่ค่าตายตัว) | web.dev Optimize LCP |
| เลือก indicator | < 1 s ไม่มี; ~2–10 s skeleton (ทั้งหน้า) หรือ spinner (module เดียว); ≥ 10 s progress bar + ประมาณเวลา | NN/g Skeleton Screens 101; NN/g Progress Indicators |
| Progress bar ที่ออกแบบพิเศษ | ลดเวลาที่รู้สึกได้ ~11% (ribbing เคลื่อนถอยหลังและชะลอ) ในการทดลองของผู้เขียน | Harrison, Yeo & Hudson, CHI 2010 |
| หน่วยรอเมื่อมี looped indicator | ผู้ร่วมการทดลองยอมรอนานขึ้นราว 3 เท่าเทียบกับไม่มี indicator | NN/g Progress Indicators (UNL study) |

**ที่แหล่งขัดหรือต้องระวัง**
- Poor threshold ของ LCP (4.0 s) และ CLS (0.25) ไม่ได้เขียนเป็นประโยคในบทความ LCP/CLS ของ web.dev ที่ดึงมา แต่แสดงในกราฟ threshold; ค่า INP ระบุเป็นข้อความชัด
- NN/g Progress Indicators อ้างงานของ Nah (2004) ในรายการอ้างอิง แต่ตัวเลข "~3 เท่า" ในบทความระบุว่ามาจากงานของ University of Nebraska-Lincoln ไม่ใช่ Nah อย่าเขียนรวมเป็นแหล่งเดียว (โน้ตเก่า `doherty-threshold-feedback.md` ระบุ Nah 2004 ควรอ่านเป็น "NN/g อ้าง UNL")
- ตัวเลข 11% ของ Harrison มาจากบทคัดย่อ (ข่าวสรุปเป็น ~10%) ยังไม่ได้ตรวจเงื่อนไขการทดลองเต็มใน PDF ใช้เป็นแนวโน้ม

## วิธีนำไปใช้ใน UI
**ทั้ง web และ mobile**
1. ตอบรับ input ทันทีก่อนเสมอ (pressed/disabled + label "กำลังบันทึก") แล้วค่อยเลือก indicator ของเนื้อหา อย่าใช้ข้อความ "อย่ากดซ้ำ" (NN/g)
2. **Skeleton ที่ดี:** ตรงโครงจริงของหน้า (จำนวนแถว, ขนาดภาพ, ความกว้างข้อความ) เป็นสีกลาง ไม่ใช่ "frame-only" ที่เหลือแค่ header/footer เพราะดูเหมือน spinner และผู้ใช้คิดว่าพัง (NN/g)
3. **Skeleton ใช้กับการโหลดเนื้อหาเท่านั้น** ไม่ใช้กับ upload/export/แปลงไฟล์ (ใช้ progress bar) (NN/g)
4. **Progress ต้องตรงความจริง:** วัดได้ใช้ determinate, วัดไม่ได้ใช้ indeterminate อย่าเริ่มเร็วแล้วค้างท้าย ให้เริ่มช้าและเร่งตอนท้ายถ้าต้องเลือก (NN/g) ถ้าประมาณเวลาแกว่ง ให้ลดเกณฑ์ 10 s ลงเพื่อใช้ percent-done เร็วขึ้น
5. **Progressive rendering:** แสดงส่วนที่พร้อมก่อน (ข้อความ > ภาพ > ของเสริม) แทนรอทั้งหมด และจอง slot ของส่วนที่ยังมาไม่ถึง
6. **Optimistic UI:** เฉพาะ action ที่คาดผลได้และย้อนได้ มี rollback + ข้อความสาเหตุ + ลองใหม่ (รายละเอียดใน `doherty-threshold-feedback.md`)
7. **Stale-while-revalidate:** แสดงข้อมูลเก่าที่แคชไว้ทันที แล้วอัปเดตเงียบๆ ดีกว่าหน้าว่าง + spinner ทุกครั้ง (ต้องบอกถ้าข้อมูลอาจเก่า)

**Web: Core Web Vitals มุม UX**
- **LCP:** ภาพ/หัวข้อหลักเหนือ fold ต้องมาเร็ว: ห้าม `loading="lazy"` กับภาพ LCP ("Never lazy-load your LCP image"), ใส่ `fetchpriority="high"` ได้ 1–2 ภาพ, ภาพนอกจอที่มาก่อนใน HTML ใส่ `fetchpriority="low"` เพราะ delay ที่ย้ายไปอยู่ subpart อื่นไม่ช่วย LCP
- **INP:** อย่าให้ main thread ค้างตอนผู้ใช้กด แตก long task, ทำงานหนักหลัง feedback แรก (paint ปุ่ม pressed ก่อน) INP ดูทุก interaction ตลอดการเข้าชม รายงานตัวที่แย่ที่สุด (ตัด outlier 1 ต่อ 50)
- **CLS:** ภาพ/วิดีโอมี `width` `height` หรือ `aspect-ratio`; โฆษณา/embed ใช้ `min-height` และไม่ยุบพื้นที่ถ้าไม่มีโฆษณา; ไม่แทรกแบนเนอร์เหนือเนื้อหา; animate ด้วย `transform`; ฟอนต์ใช้ `font-display: optional` หรือ fallback ที่ปรับ `size-adjust`; ให้หน้าเข้า bfcache ได้
- **Skeleton กับ CLS:** skeleton ที่ขนาดต่างจากของจริงสร้าง shift ตอนสลับ ให้ใช้ขนาดเดียวกัน (เช่น ภาพ `aspect-ratio` เท่าเดิม แถวข้อความ `min-height`)
- เมื่อผู้ใช้กดแล้วต้องรอเครือข่าย ให้จองพื้นที่และแสดง indicator เพื่อไม่ให้เนื้อหาที่มาทีหลังดันของเดิม (web.dev CLS)

**Mobile (native)**
- แสดงโครงหน้าและข้อมูลแคชทันทีที่เปิดแอป; pull-to-refresh ต้องมี indicator ชัด; เครือข่ายแกว่ง ใช้ข้อความสถานะที่บอกผลลัพธ์ (หมายเหตุ: หน้า Apple HIG "Loading" และ Material 3 progress indicators โหลดไม่ได้ในรอบนี้ จึงไม่ได้อ้างค่าจากสองแหล่งนั้น)

## ตัวอย่างโค้ด
```html
<!-- จองที่ให้ภาพ + skeleton ขนาดเท่าของจริง = ไม่มี CLS -->
<img src="hero.avif" width="1200" height="630" fetchpriority="high" alt="...">
<article class="card" aria-busy="true">
  <div class="sk sk-thumb"></div><div class="sk sk-line"></div><div class="sk sk-line short"></div>
</article>
```
```css
.sk { background: #e5e0d4; border-radius: 4px; }
.sk-thumb { aspect-ratio: 16 / 9; }          /* เท่ากับภาพจริง */
.sk-line  { height: 1.5rem; margin-block: .5rem; }  /* เท่ากับ line-height ข้อความจริง */
.sk-line.short { width: 60%; }
@media (prefers-reduced-motion: no-preference) {
  .sk { animation: pulse 1.2s ease-in-out infinite alternate; }
  @keyframes pulse { to { opacity: .55; } }
}
```
```js
// หน่วงการแสดง indicator กันวาบ (ค่า 300 ms เป็นข้อเสนอเชิงปฏิบัติ ไม่ใช่ตัวเลขจากแหล่งตรวจไขว้)
const t = setTimeout(() => box.setAttribute('aria-busy','true'), 300);
data.then(() => { clearTimeout(t); box.removeAttribute('aria-busy'); });
```

## ข้อควรระวังและ myth
- **myth: "skeleton เร็วกว่า spinner เสมอ"** NN/g อ้างอิงงานเดียว (Mejtoft et al. 2018) และไม่ได้อธิบายผลในบทความ ข้อดีที่พูดกัน (เห็นโครง ลดภาระคิด) เป็นเหตุผลเชิงออกแบบ บล็อกรองบางแห่งอ้างงานของ LinkedIn แต่ยังไม่ได้ตรวจต้นฉบับ อย่าอ้างเป็นตัวเลข
- **ผลของ skeleton ลดลงเมื่อรอนาน** (บล็อกรอง) ถ้าเกินช่วงที่ใช้ได้ ผู้ใช้ยังรอเหมือนเดิม เร่งของจริงก่อน
- **shimmer อาจรบกวน/มีปัญหา accessibility** (NN/g) เคารพ `prefers-reduced-motion`
- **indicator < 1 s ทำให้กระตุก** (NN/g) ใช้หน่วงเริ่มแสดง
- **"CLS = 0 แปลว่าไม่มีอะไรขยับ" ไม่จริง:** shift ภายใน 500 ms หลัง input ไม่นับ และ animation ด้วย `transform` ไม่นับ แต่ผู้ใช้ยังรู้สึกถ้าของกระโดดหลังกด
- **ผ่าน Core Web Vitals ไม่ได้แปลว่า UX ดี** มันวัดความเร็ว/ความนิ่ง ไม่ได้วัดว่าผู้ใช้ทำงานสำเร็จ
- **ไม่พบแหล่งภาษาไทยที่น่าเชื่อถือ** ผลค้นหาเป็นอังกฤษทั้งหมด (ค้นแล้ว 2026-12-13/14) หลักการเป็นสากล ข้อความสถานะเขียนเป็นไทยสั้นๆ บอกผลลัพธ์ เช่น "กำลังโหลดรายการสั่งซื้อ"
- **View Transitions API** (Chrome 111+ same-document, 126+ cross-document) ช่วยให้การเปลี่ยนหน้าลื่นขึ้น แต่เป็น progressive enhancement ไม่แทน skeleton

## เกี่ยวข้องกับ
`doherty-threshold-feedback`, `states-feedback`, `microinteractions-motion`, `goal-gradient-zeigarnik`, `imagery-illustration`, `landing-pages`, `responsive-layout`

## แหล่งอ้างอิง
1. web.dev (Google), "Largest Contentful Paint (LCP)" — https://web.dev/articles/lcp (เข้าถึง 2026-12-14)
2. web.dev (Google), "Cumulative Layout Shift (CLS)" — https://web.dev/articles/cls (เข้าถึง 2026-12-14)
3. web.dev (Google), "Optimize Cumulative Layout Shift" — https://web.dev/articles/optimize-cls (เข้าถึง 2026-12-14)
4. web.dev (Google), "Optimize Largest Contentful Paint" — https://web.dev/articles/optimize-lcp (เข้าถึง 2026-12-14)
5. web.dev (Google), "Interaction to Next Paint (INP)" — https://web.dev/articles/inp (เข้าถึง 2026-12-14)
6. Nielsen Norman Group, "Skeleton Screens 101" — https://www.nngroup.com/articles/skeleton-screens/ (เข้าถึง 2026-12-14; อ้าง Mejtoft et al. 2018)
7. Nielsen Norman Group, "Progress Indicators Make a Slow System Less Insufferable" — https://www.nngroup.com/articles/progress-indicators/ (เข้าถึง 2026-12-14)
8. Harrison, Yeo, Hudson, "Faster Progress Bars: Manipulating Perceived Duration with Visual Augmentations", CHI 2010, DOI 10.1145/1753326.1753556 — https://www.chrisharrison.net/index.php/Research/ProgressBars2 (เข้าถึง 2026-12-14; เห็นเฉพาะหน้าโครงการ/บทคัดย่อผ่านผลค้นหา)
9. Chrome for Developers, "View Transition API" — https://developer.chrome.com/docs/web-platform/view-transitions (เข้าถึง 2026-12-14)
10. Skeleton screens (บล็อกรอง: Ramotion/HubSpot/LogRocket ผ่านผลค้นหา ใช้เฉพาะประวัติคำ "skeleton screen" ของ Luke Wroblewski 2013 และข้อสังเกตเรื่องผลลดลงเมื่อรอนาน; ยังไม่ได้ตรวจต้นฉบับ) — https://blog.logrocket.com/ux-design/past-present-skeleton-screen/ (เข้าถึง 2026-12-14)
