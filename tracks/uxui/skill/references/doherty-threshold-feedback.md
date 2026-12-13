# Doherty Threshold และ Response Time
> ระบบที่ตอบสนองเร็วพอจนผู้ใช้กับเครื่องไม่ต้องรอกันและกัน (Doherty ~400 ms; Nielsen 0.1 / 1 / 10 วินาที) ทำให้งานลื่นขึ้น ถ้าเร็วไม่ได้ให้ "ตอบรับทันที แล้วแสดงความคืบหน้าตามความยาวของการรอ" และตัวเลขเหล่านี้เป็นแนวทางเชิงปฏิบัติ ไม่ใช่ค่าคงที่ของจิตวิทยา

## หลักการ
- **Doherty Threshold:** Walter J. Doherty และ Ahrvind J. Thadani (IBM, 1982) รายงานว่าเมื่อคอมพิวเตอร์ตอบภายใน **~400 ms** (แทนมาตรฐานเดิมราว 2 วินาที) ผู้ใช้ทำงานได้ต่อเนื่องและผลิตภาพเพิ่มขึ้นมาก (Laws of UX) ต้นฉบับที่ยืนยันได้จากการค้นรอบนี้คือรายงาน IBM "The Economic Value of Rapid Response Time" (form GE20-0752) แต่เข้าถึงเนื้อหาเต็มไม่ได้ ตัวเลขในโน้ตนี้จึงมาจากแหล่งรอง (Laws of UX)
- **Nielsen 3 limits** (Usability Engineering, 1993; ย้ำใน NN/g ปรับปรุง 2014 ว่าใช้กับเว็บเหมือนเดิม; NN/g ระบุว่าที่มาคือ Miller 1968 และ Card et al. 1991):
  - **0.1 วินาที:** ผู้ใช้รู้สึกว่าระบบตอบสนองทันที ไม่ต้องมี feedback พิเศษนอกจากแสดงผลลัพธ์
  - **1 วินาที:** ขีดจำกัดที่ความคิดไม่ขาดตอน ผู้ใช้สังเกตเห็นการหน่วง แต่ flow ยังอยู่ ควรบอกว่าระบบกำลังทำงานเมื่อเกิน 1 วินาที
  - **10 วินาที:** ขีดจำกัดของการคงความสนใจไว้กับหน้าจอ เกินนี้ผู้ใช้ไปทำอย่างอื่น ต้องมี percent-done และให้ยกเลิกได้
- **ความต่างของสองกรอบ:** Doherty วัดผลิตภาพของงานที่โต้ตอบถี่ๆ (ระดับ ms) ส่วน Nielsen แบ่งช่วงการรับรู้เพื่อเลือกประเภท feedback ใช้คู่กันได้: 400 ms เป็นเป้าสำหรับ "ตอบรับ" และ 0.1/1/10 วินาทีเป็นตัวเลือกว่าจะแสดงอะไร
- **Perceived performance:** ความเร็วที่ "รู้สึก" แก้ได้ด้วย UI แม้เวลาจริงไม่เปลี่ยน (animation, progress bar, skeleton, optimistic UI) แต่ไม่ใช่ข้ออ้างให้ไม่ optimize ของจริง

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เกณฑ์ | ค่า | ทำอะไร | แหล่ง |
|---|---|---|---|
| ตอบสนองต่อ input | ≤ **100 ms** ให้ดูทันที; ประมวลผล event ภายใน 50 ms | กดแล้วต้องเห็น state เปลี่ยน (pressed/disabled/optimistic) | NN/g 1993; web.dev RAIL |
| จังหวะที่ผู้ใช้กับระบบไม่รอกัน | **< 400 ms** | ถ้า backend ช้ากว่านี้ ให้ตอบรับก่อนในกรอบนี้ | Laws of UX (Doherty & Thadani 1982) |
| ความคิดไม่ขาด | ≤ **1 s** | ไม่ต้องมี indicator ถ้าเสร็จก่อน 1 s; เกินให้บอกว่ากำลังทำงาน | NN/g 1993/2014; NN/g progress indicators |
| Looped indicator (spinner) | ~**2–10 s** (NN/g ระบุ 2–9 s ในสรุป) | ใส่ข้อความ เช่น "กำลังโหลดความคิดเห็น" | NN/g progress indicators; NN/g skeleton |
| Percent-done / progress bar | **≥ 10 s** | บอกความคืบหน้า ประมาณเวลา และให้ยกเลิกได้ | NN/g 1993/2014; NN/g progress indicators |
| Skeleton | โหลดทั้งหน้า ~2–10 s | placeholder ตามโครงจริง | NN/g skeleton screens |
| INP (Core Web Vitals) | ดี ≤ **200 ms**, ต้องปรับปรุง ≤ 500 ms, แย่ > 500 ms (percentile ที่ 75 ของ field data) | วัดความไวของ interaction จริง | web.dev INP |
| ผู้ใช้รอนานขึ้นเมื่อมี progress bar | ~**3 เท่า** เมื่อเทียบกับไม่มี indicator และพึงพอใจกว่า | | Nah 2004 (อ้างใน NN/g progress indicators) |

**ที่แหล่งขัดหรือไม่ตรงกัน**
- ช่วงของ spinner: NN/g บทความ skeleton ใช้ "2–10 s", บทความ progress indicators สรุป "2–9 s" ถือเป็นช่วงเดียวกัน (ขอบ 10 s คือจุดเปลี่ยนไป percent-done)
- ขอบล่าง: บทความ progress indicators ให้แสดง indicator เมื่อ **> 1 s** แต่ให้ "ตอบรับทันที" (เช่น ปุ่มถูกกด) เสมอ บทความ skeleton บอกว่า < 1 s ไม่ต้องมี skeleton/spinner (วาบเดียวทำให้รู้สึกกระตุก) สองข้อนี้ไม่ขัดกัน: feedback ทันทีกับ loading indicator เป็นคนละชั้น
- 400 ms กับ 100 ms/1 s ไม่ใช่ค่าเดียวกัน: 400 ms อยู่ระหว่าง "ทันที" กับ "flow ไม่ขาด" อย่าเอามาแทนกัน
- RAIL (web.dev) ระบุ "โหลด interactive ≤ 5 s บนมือถือกลางๆ + 3G ช้า" และบอกว่า Core Web Vitals เป็นวิธีแนะนำสำหรับตั้งเป้าแทน RAIL (thresholds ต่างกัน) ส่วน 1000 ms ใน RAIL เป็นจุดที่ผู้ใช้เริ่มหลุดโฟกัส ไม่ใช่เป้าการโหลด

## วิธีนำไปใช้ใน UI
**ทุกแพลตฟอร์ม**
1. **ตอบรับภายใน ~100 ms เสมอ:** ปุ่มเปลี่ยน state (pressed, disabled ชั่วคราว + label เช่น "กำลังบันทึก"), ไม่ใช้คำเตือน "อย่ากดซ้ำ" แต่แสดงให้เห็นว่าคลิกแรกสำเร็จ (NN/g)
2. **เลือก indicator ตามเวลารอ:**
   - < 1 s: ไม่ต้องมี (แค่ feedback ของการกด)
   - 1–2 s: เปลี่ยน state ของปุ่ม/พื้นที่ที่เกี่ยวข้อง หรือ inline indicator เล็กๆ
   - 2–10 s: **skeleton** (ทั้งหน้า/รายการ ที่รู้โครงสร้าง) หรือ **spinner + ข้อความ** (ส่วนเดียว เช่น card, วิดีโอ)
   - ≥ 10 s หรือเป็น process (upload, export, แปลงไฟล์): **progress bar แบบ determinate** + ประมาณเวลา + ปุ่มยกเลิก
3. **Skeleton vs spinner:** skeleton ให้ผู้ใช้เห็นโครงหน้าล่วงหน้า ลดภาระคิด เหมาะกับ full-page/list ส่วน spinner เหมาะกับ module เดียว ห้ามใช้ skeleton กับ process ที่ไม่ใช่การโหลดเนื้อหา (NN/g) หลีกเลี่ยงแบบ "frame-only" (เหลือแค่ header/footer) เพราะรอนานแล้วดูเหมือนพัง
4. **Determinate vs indeterminate:** ใช้ determinate เมื่อวัดความคืบหน้าได้จริง ถ้าไม่รู้ ให้ใช้ indeterminate อย่าทำแถบปลอมที่ไม่ตรงความจริง (Android/Material) เริ่มช้าแล้วเร่งตอนท้าย อย่าค้างที่ 99% (NN/g)
5. **Optimistic UI:** ใช้กับ action ที่ **คาดเดาผลได้และพลาดแล้วย้อนได้** (like, ติ๊ก todo, ลบรายการที่ undo ได้) แสดงผลทันที แล้วส่ง request ถ้าล้มเหลวต้อง **rollback + บอกสาเหตุ + ให้ลองใหม่** อย่าใช้กับการจ่ายเงิน, การลบถาวร, หรือผลที่ server เป็นคนตัดสิน
   - TanStack Query: snapshot ใน `onMutate`, ยกเลิก query ที่กำลังดึงก่อน, rollback ใน `onError`, invalidate ใน `onSettled`; Apollo rollback ให้เองเมื่อ mutation ล้มเหลว
6. **เมื่อมีหลายขั้นตอน ให้แสดงของที่พร้อมก่อน** (progressive rendering) แทนรอทุกอย่างพร้อมกัน และคง layout ไว้ไม่ให้ขยับ (ไม่ให้เกิด layout shift)
7. **ความแปรปรวน:** ถ้าเวลาตอบแกว่งมาก feedback ยิ่งสำคัญ และ NN/g แนะนำให้ลดเกณฑ์ percent-done ลงเมื่อการประมาณเวลากระจายกว้าง

**Web vs mobile**
- Web: วัดด้วย INP จากข้อมูลจริง (field), ใช้ `content-visibility`/lazy ตามเหมาะ, อย่าให้ main thread ค้างจนเกิน 50 ms ต่อ task ที่เกี่ยวกับ input
- Mobile: เครือข่ายแกว่ง ให้คง state ที่เคยโหลดไว้ (stale-while-revalidate) แล้วแสดงทันที ดีกว่าหน้าว่าง + spinner ทุกครั้ง; pull-to-refresh ต้องมี indicator ชัดเจน

## ตัวอย่างโค้ด
```html
<!-- ปุ่มตอบรับทันที + แจ้งสถานะให้ screen reader โดยไม่ย้าย focus (WCAG 4.1.3) -->
<button id="save" type="button">บันทึกการเปลี่ยนแปลง</button>
<p id="status" role="status" class="small"></p>
```
```js
save.addEventListener('click', async () => {
  save.disabled = true; save.textContent = 'กำลังบันทึก';   // < 100 ms
  status.textContent = 'กำลังบันทึก';
  try { await fetch('/api/save', { method: 'POST' }); status.textContent = 'บันทึกแล้ว'; }
  catch { status.textContent = 'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง'; }
  finally { save.disabled = false; save.textContent = 'บันทึกการเปลี่ยนแปลง'; }
});
```
```html
<!-- skeleton: บอก AT ว่ากำลังโหลดแล้วปิดเมื่อเสร็จ (MDN aria-busy) -->
<section id="results" aria-live="polite" aria-busy="true">
  <div class="sk"></div><div class="sk"></div>
</section>
```
```css
.sk { height: 1rem; margin-block: .75rem; background: #e5e0d4; border-radius: 4px; }
@media (prefers-reduced-motion: no-preference) {
  .sk { animation: pulse 1.2s ease-in-out infinite alternate; }
  @keyframes pulse { to { opacity: .55; } }
}
```

## ข้อควรระวังและ myth
- **myth: "400 ms คือค่าวิทยาศาสตร์ที่ความสนใจเริ่มหลุด"** ไม่มีงานวิจัยที่ระบุว่าความสนใจหลุดที่ 400 ms พอดี Kent Beck เรียกว่า "practically motivated threshold" งาน IBM 1982 มีจริง แต่ตัวเลขเป็นแนวทางเชิงปฏิบัติ
- **myth: "ต่ำกว่า 400 ms ผู้ใช้จะ 'ติด' (addicting)"** เป็นสำนวนที่ถูกเล่าต่อ (Laws of UX อ้างคำนี้จากงานต้นทาง) อย่าใช้เป็นหลักฐานเชิงปริมาณ
- **Nielsen 0.1/1/10 ไม่ได้ถูกวัดบนเว็บสมัยใหม่โดยตรง:** เป็นหลักการที่ Nielsen รวบรวมจากงานเก่า (Miller 1968, Card et al. 1991) และระบุว่าใช้ได้เท่าเดิมถึงปี 2014 ใช้เป็นขอบการตัดสินใจ ไม่ใช่ค่าแม่นยำ
- **skeleton ไม่ได้เร็วกว่าเสมอไป:** NN/g ไม่ได้สรุปผลวิจัยว่า skeleton ชนะ spinner ข้อดีในบทความเป็นเหตุผลเชิงออกแบบ ผลวิจัยที่ว่าผู้ใช้ "รู้สึกว่าเร็วกว่า" ที่ปรากฏตามบล็อกรองควรตรวจต้นฉบับก่อนอ้าง และ skeleton ไม่แทนการ optimize จริง
- **animation มีผลข้างเคียง:** shimmer/pulse อาจรบกวนบางคน ต้องเคารพ `prefers-reduced-motion`
- **ความหน่วงที่ตั้งใจ:** Laws of UX กล่าวว่า delay ที่จงใจทำให้กระบวนการดูมีคุณค่าขึ้นได้ ใช้อย่างระวัง อย่าหลอกผู้ใช้ และอย่าหน่วงเกินจำเป็น
- **loading indicator < 1 s:** วาบสั้นๆ ทำให้รู้สึกกระตุก ใส่หน่วงเริ่มแสดง (เช่น 300–500 ms) หรือคงไว้อย่างน้อยช่วงหนึ่งเมื่อแสดงแล้ว (เป็นข้อเสนอแนะเชิงปฏิบัติ ไม่ใช่ตัวเลขจากแหล่งที่ตรวจไขว้)
- **optimistic UI โกหกได้:** ถ้า rollback บ่อยหรือเงียบ ผู้ใช้จะเสียความเชื่อใจ
- **แหล่งไทย:** ค้นแล้วไม่พบแหล่งภาษาไทยที่น่าเชื่อถือสำหรับหัวข้อนี้ หลักการเป็นสากล ไม่ขึ้นกับภาษา แต่ข้อความสถานะต้องเขียนเป็นภาษาไทยที่สั้นและบอกผลลัพธ์ เช่น "กำลังบันทึก" "บันทึกแล้ว"

## เกี่ยวข้องกับ
`states-feedback`, `accessibility-foundations`, `fitts-law`, `hicks-law`, `ux-writing`

## แหล่งอ้างอิง
1. Jakob Nielsen, "Response Times: The 3 Important Limits", Nielsen Norman Group, 1993 (ปรับปรุง 2014) — https://www.nngroup.com/articles/response-times-3-important-limits/ (เข้าถึง 2026-12-13)
2. Laws of UX, "Doherty Threshold" (Jon Yablonski) — https://lawsofux.com/doherty-threshold/ (เข้าถึง 2026-12-13)
3. IBM, "The Economic Value of Rapid Response Time" (Doherty & Thadani), GE20-0752, 1982 — https://www.vm.ibm.com/devpages/jelliott/evrrt1.html (เห็นเฉพาะชื่อ/รหัสเอกสารจากผลค้นหา เนื้อหาเต็มเข้าไม่ได้ 2026-12-13)
4. Nielsen Norman Group, "Progress Indicators Make a Slow System Less Insufferable" — https://www.nngroup.com/articles/progress-indicators/ (เข้าถึง 2026-12-13; อ้าง Nah 2004)
5. Nielsen Norman Group, "Skeleton Screens 101" (เลือก skeleton/spinner/progress bar) — https://www.nngroup.com/articles/skeleton-screens/ (เข้าถึง 2026-12-13)
6. web.dev (Google), "Measure performance with the RAIL model" — https://web.dev/articles/rail (เข้าถึง 2026-12-13)
7. web.dev (Google), "Interaction to Next Paint (INP)" — https://web.dev/articles/inp (เข้าถึง 2026-12-13)
8. Kent Beck, "The Precious Eyeblink", Software Design: Tidy First? newsletter — https://newsletter.kentbeck.com/p/the-precious-eyeblink (เข้าถึง 2026-12-13)
9. TanStack Query, "Optimistic Updates" — https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates (ข้อมูลจากผลค้นหา 2026-12-13)
10. Android Developers / Material Design, "Progress indicators" — https://developer.android.com/develop/ui/compose/components/progress (ข้อมูลจากผลค้นหา 2026-12-13)
11. W3C, "Understanding SC 4.1.3: Status Messages" (WCAG 2.2) — https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (เข้าถึง 2026-12-13)
12. MDN, "aria-busy" — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy (เข้าถึง 2026-12-13)
