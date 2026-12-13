# Navigation และ Information Architecture
> IA คือการจัดและตั้งชื่อเนื้อหาให้ตรงกับความคิดของผู้ใช้ (หาโครงด้วย card sorting, พิสูจน์ด้วย tree testing) แล้ว navigation คือหน้าตาของโครงนั้น: ถ้าเป็นไปได้ให้ทางหลักมองเห็นอยู่เสมอ ไม่ซ่อนหลัง hamburger

## หลักการ
- **IA ก่อน UI:** โครงสร้างและ label ผิด ต่อให้เมนูสวยก็หาของไม่เจอ ลำดับงาน: หาโครง (card sort) → ร่าง sitemap → ทดสอบโครง (tree test) → ค่อยออกแบบเมนู
- **Card sorting = ค้นพบ, tree testing = ประเมิน** (NN/g) อย่าใช้สลับกัน card sort ให้ไอเดียการจัดกลุ่มแต่ไม่พิสูจน์ว่า hierarchy ใช้ได้
  - open sort: ผู้เข้าร่วมสร้างกลุ่มและตั้งชื่อเอง (พบบ่อยสุด); closed sort: กำหนดกลุ่มไว้ก่อน (NN/g แนะนำ tree test แทนเมื่อจะตรวจเมนู); hybrid: NN/g ไม่แนะนำโดยทั่วไป เพราะกลุ่มที่กำหนดไว้ชักนำผล
  - ผลวิเคราะห์ด้วย similarity matrix (คู่การ์ดที่ถูกจัดด้วยกันบ่อยแค่ไหน) และ dendrogram
- **Tree test:** ให้ทำภารกิจหาของบนต้นไม้ข้อความล้วน ไม่มีสี ตำแหน่ง รูป วัด success, directness (ตรงเข้าเลยหรือลองหลายหมวดก่อน), time, และ "คำตอบผิดที่เลือกบ่อย" (ชี้ label ที่สับสน)
- **Information scent:** label ต้องบอกล่วงหน้าว่าข้างในมีอะไร ผู้ใช้ตัดสินใจกดจาก label ไม่ใช่จากโครงสร้างที่เราเห็น
- **Breadcrumb = ตำแหน่งในโครงสร้างเว็บ ไม่ใช่ประวัติการท่อง** และเป็นตัวเสริม ไม่แทน global/local navigation

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| ค่า | เกณฑ์ | แหล่ง |
|---|---|---|
| Card sort เชิงคุณภาพ | อย่างน้อย 15 คน (3 เท่าของ usability test ปกติ) | NN/g card sorting |
| Card sort เชิงปริมาณ | อย่างน้อย 30–50 คน | NN/g card sorting definition |
| Tree test เชิงคุณภาพ | คนน้อยพอเห็น insight; เชิงปริมาณต้องมากกว่า; เทียบหลายแบบใช้ between-subjects | NN/g tree testing |
| Hamburger vs เมนูที่เห็น (179 คน, 6 เว็บ) | มือถือ ใช้เมนู 57% (ซ่อน) vs 86% (combo); desktop 27% (ซ่อน) vs 48% (เห็น) vs 50% (combo); งานช้ากว่า ≥39% บน desktop, 15% บนมือถือ; ยากกว่า 21% (คะแนน 2.6 vs 2.1 จาก 7) | NN/g hamburger menus (2016) |
| จำนวนปลายทาง tab bar | ราว 3–5 รายการ เกิน 5 จะใส่ในขนาดแตะได้ลำบาก | NN/g mobile nav; Material 3 (3–5, จากสรุปหน้า) |
| Tap target ของ breadcrumb | ≥ 1×1 ซม. (NN/g) ซึ่งสอดคล้องกับเป้า 44 px ใน fitts-law | NN/g breadcrumbs |
| Breadcrumb ไม่จำเป็น | เว็บแบน 1–2 ระดับ หรือเว็บเชิงเส้น | NN/g breadcrumbs |
| จำนวน subcategory | เกิน ~10 รายการผู้ใช้เริ่มรู้สึกล้น; 51% ของ 180+ เว็บอีคอมเมิร์ซไม่แบ่งกลุ่ม | Baymard (2026) |
| Hover menu delay | 300–500 ms กัน flicker และกดผิดหมวด (62% ของเว็บไม่มี delay) | Baymard (2026) |
| WCAG 2.4.5 Multiple Ways (AA) | ต้องหาหน้าได้มากกว่า 1 วิธี (เช่น search + sitemap + เมนู) ยกเว้นหน้าที่เป็นขั้นตอนของ process | W3C |
| WCAG 3.2.3 Consistent Navigation (AA) | เมนูที่ซ้ำทุกหน้าต้องเรียงเหมือนเดิม เว้นแต่ผู้ใช้เป็นคนเปลี่ยน | W3C |

**แหล่งที่ขัดกันหรือยืนยันไม่ได้**
- "tab bar 5 รายการ" และ "3–5 ปลายทาง" ของ Apple HIG / Material 3 มาจากสรุปหน้า/ความรู้ทั่วไป ไม่ได้อ่านข้อความต้นฉบับครบ (fetch คืนเฉพาะหัวข้อ) ให้เปิดหน้าจริงก่อนอ้างตรงตัว
- NN/g บอกว่า tree test ไม่มี visual context (ตำแหน่ง สี รูป) ผลจึงแม่นเรื่องโครงสร้างและ label แต่ไม่ครอบคลุมเรื่อง mega menu หรือ layout
- Baymard เป็นข้อมูลอีคอมเมิร์ซ (มี สัดส่วนผลสำรวจเว็บ ไม่ใช่การทดลองกับผู้ใช้ทั่วไปทุกประเภท)

## วิธีนำไปใช้ใน UI
**ทุกแพลตฟอร์ม**
- ตั้ง label ด้วยคำที่ผู้ใช้ใช้ (ได้จาก open card sort) ไม่ใช้ชื่อแผนกหรือชื่อ feature ภายใน; label เฉพาะเจาะจง ไม่ใช้ "บริการ/ข้อมูล/อื่นๆ" เป็นถังรวม; ไม่ใช้คำเดียวกันกับสองหมวด
- Item เดียวอยู่หลายที่ได้ผ่านลิงก์ แต่ breadcrumb แสดง canonical path เดียว
- ทำ tree test ก่อนลงมือ UI: 6–10 ภารกิจ มี warm-up 1 งาน, ไม่ใช้คำใน label ตรงๆ ในโจทย์ (priming), นิยามคำตอบที่ถูกก่อน, pilot กับคน 2–3 คนก่อนรันจริง
- ให้บอกตำแหน่งปัจจุบัน (หน้าปัจจุบันเน้นด้วยมากกว่าสีอย่างเดียว + `aria-current`) และมีอย่างน้อย 2 ทางหาหน้า (search + เมนู)

**Web (desktop)**
- เมนูหลักที่เห็นตลอด; breadcrumb ใต้ global nav, ตัวแรกคือหน้าแรก, หน้าปัจจุบันเป็นตัวสุดท้ายไม่ใช่ลิงก์, ใช้ ">" (หรือ "/"), ลิงก์เฉพาะหน้าที่มีจริง
- Dropdown หัวหมวดต้องกดได้ (Baymard: 31% ปล่อยเป็นข้อความ) และเน้นหมวดปัจจุบัน

**Mobile**
- ปลายทางหลัก 3–5 ที่ใช้บ่อย: **tab bar/navigation bar ที่เห็นตลอด** ไม่ซ่อน, ใส่ label ข้อความคู่ icon, ใช้สำหรับนำทางเท่านั้น ไม่ใช่ action
- Hamburger เหมาะกับเว็บเนื้อหามากแบบท่องดู (news) หรือรายการรองที่เปิดนานๆ ครั้ง; ถ้าใช้ ให้ใช้ป้าย "เมนู" คู่ icon และเก็บทางหลักไว้นอกเมนู
- Breadcrumb มือถือ: แสดงแค่ 1–2 ระดับสุดท้าย (เช่น ลิงก์ "← หมวดแม่") อย่าให้ขึ้นหลายบรรทัด ไม่ย่อลิงก์จนแตะยาก

## ตัวอย่างโค้ด
```html
<nav aria-label="Breadcrumb">
  <ol class="crumbs">
    <li><a href="/">หน้าแรก</a></li>
    <li><a href="/shoes/">รองเท้า</a></li>
    <li><a href="/shoes/running/" aria-current="page">รองเท้าวิ่ง</a></li>
  </ol>
</nav>
<style>
  .crumbs { display: flex; flex-wrap: wrap; gap: .25rem; list-style: none; padding: 0; }
  .crumbs li + li::before { content: ">"; margin-right: .25rem; }
  .crumbs a { display: inline-block; min-height: 44px; line-height: 44px; }
</style>
```
(markup ตาม ARIA APG: nav + label + `aria-current="page"`; `<ol>` เป็นแนวปฏิบัติทั่วไป ไม่ได้อยู่ในหน้า APG; ตัวคั่นผ่าน CSS ไม่ถูกอ่านซ้ำ)

## ข้อควรระวังและ myth
- **myth: "ทุกอย่างต้องไม่เกิน 3 คลิก"** ไม่มีงานที่ยืนยันกฎนี้ในแหล่งที่ตรวจ สิ่งที่สำคัญคือ label ชัดและหาแล้วรู้ว่ากำลังใกล้ (scent)
- **myth: "hamburger ผิดเสมอ"** NN/g ชี้ว่าเป็น pattern ที่ discoverability ต่ำที่สุดและเหมาะกับบางเว็บ ผลวัดมาจาก 6 เว็บ ไม่ใช่กฎตายตัว (เปรียบเทียบ tab bar บนมือถือไม่ได้ทดสอบ visible-only)
- **myth: card sort บอกเมนูสำเร็จรูป** ผลของผู้เข้าร่วมมักไม่ตรงกัน ผู้ออกแบบต้องใช้วิจารณญาณแล้วตรวจต่อด้วย tree test
- **breadcrumb ไม่ใช่ประวัติ** อย่าทำเป็น "path ที่ผู้ใช้เดินมา"
- **Tree test ให้คำตอบถูกเฉพาะใบ (leaf)** ส่วนหมวดแม่ที่มีหน้าของตัวเองตรวจไม่ได้ และเลี่ยงการใช้คำในโจทย์เหมือน label
- **ไม่พบแหล่งภาษาไทยที่น่าเชื่อถือ** ตัวเลขทั้งหมดมาจากงานภาษาอังกฤษ กับผู้ใช้ไทยให้ทำ card sort ด้วยคำไทยเอง (คำทับศัพท์ vs คำไทยต่างกันได้)

## เกี่ยวข้องกับ
`jakobs-law`, `hicks-law`, `millers-law-cognitive-load`, `fitts-law`, `buttons-ctas`, `ux-writing`, `responsive-layout`, `nielsen-10-heuristics`, `accessibility-foundations`

## แหล่งอ้างอิง
เข้าถึงเมื่อ 2026-12-13 (เนื้อหาอ่านผ่านเครื่องมือสรุปหน้า)
1. Nielsen Norman Group, "Card Sorting: Definition" — https://www.nngroup.com/articles/card-sorting-definition/
2. NN/g, "Card Sorting vs. Tree Testing: Differences" — https://www.nngroup.com/articles/card-sorting-tree-testing-differences/ (อ่านจากผลค้น)
3. NN/g, "Tree Testing" — https://www.nngroup.com/articles/tree-testing/
4. NN/g, "Mobile-Navigation Patterns" — https://www.nngroup.com/articles/mobile-navigation-patterns/
5. NN/g (Pernice, Budiu), "Hamburger Menus and Hidden Navigation Hurt UX Metrics", 2016 — https://www.nngroup.com/articles/hamburger-menus/
6. NN/g, "Breadcrumbs: 11 Design Guidelines" — https://www.nngroup.com/articles/breadcrumbs/
7. W3C WAI, ARIA Authoring Practices, Breadcrumb Pattern — https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/
8. W3C, Understanding SC 2.4.5 Multiple Ways (WCAG 2.2) — https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html
9. W3C, Understanding SC 3.2.3 Consistent Navigation (WCAG 2.2) — https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html
10. Baymard Institute, Homepage & Category Navigation (2026) — https://baymard.com/blog/ecommerce-navigation-best-practice
- ไม่ได้ตรวจเนื้อหา (fetch ได้แค่หัวข้อ): Apple HIG Tab bars — https://developer.apple.com/design/human-interface-guidelines/tab-bars ; Material 3 Navigation bar — https://m3.material.io/components/navigation-bar/overview
