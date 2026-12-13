# Search และ Filter
> Search คือทางออกของคนที่หลงหรือรู้ว่าจะหาอะไร ส่วน filter/facet เปลี่ยนการค้นเป็นการเลือก (recognition แทน recall) ทั้งสองต้องมองเห็น ใช้คีย์บอร์ดได้ บอกจำนวนผล และไม่ทิ้งผู้ใช้ไว้ที่หน้า "ไม่พบ"

## หลักการ
- ช่องค้นหาต้องเป็นกล่องพิมพ์ ไม่ใช่ลิงก์ วางบนสุดของหน้า (มักขวาบน ซ้ายบนก็ใช้ได้) และมีทุกหน้า เพราะคนเปิดใช้ตอนหลง ซึ่งเดาไม่ได้ว่าจะหลงที่ไหน (NN/g)
- กว้างพอให้เห็น query ทั่วไปทั้งหมด NN/g ไม่ระบุค่า px/ตัวอักษรที่แน่นอน
- Facet ทำให้ search เป็น navigation: ช่วยคนที่ไม่รู้ศัพท์ของโดเมน เห็นว่ามีมิติอะไรให้เลือก (NN/g)
- Autocomplete ช่วยสร้าง query ไม่ใช่เป็นหน้าผลลัพธ์ย่อ
- ผลลัพธ์ที่ไม่ตรงทั้งหมดยังดีกว่าหน้าว่างเปล่า (NN/g: Autozone "wipers camry" ได้ 0 ผล)

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า | แหล่ง |
|---|---|---|
| ความถี่ autocomplete บนเว็บ e-commerce | 80% มี (72% ใน 2014) แต่มีเพียง 19% ที่ทำครบทุกรายละเอียด | Baymard |
| จำนวน suggestion | desktop ไม่เกิน ~10, mobile ~4–8 | Baymard (บทความ autocomplete) |
| ต้องวน list ด้วยคีย์บอร์ด | เมื่อ suggestion > ~5 | Baymard (ผลค้นเว็บ ไม่ได้เปิดอ่านหน้าต้นฉบับ) |
| ช่องค้นหาแบบกล่องแทนลิงก์ | การใช้ search เพิ่ม 91% (useit.com) เป็นกรณีเดียว | NN/g |
| search ที่ไม่ดี | 56% ของเว็บ e-commerce ไม่รองรับงานค้นหา; mediocre หรือแย่กว่า: desktop 46%, mobile 58%, app 64% | Baymard 2026 |
| ปัญหาตามชนิด query | non-product 66%, abbreviation/symbol 54%, compatibility 44%, use case 43%, exact 12% | Baymard 2026 |
| status message | SC 4.1.3 ระดับ AA: "18 results" / "No results" ต้องประกาศได้โดยไม่ย้าย focus | W3C |

หมายเหตุขัดกัน: Baymard เขียนว่า exact search มีปัญหา 12% แต่อีกประโยคว่าหนึ่งในสามของเว็บได้ "mediocre หรือแย่กว่า" ใน exact ซึ่งน่าจะวัดคนละอย่าง อย่าอ้างตัวเลขนี้เดี่ยวๆ

## วิธีนำไปใช้ใน UI
**Search box**
- `<form role="search">` + `<input type="search">` + label (ซ่อนด้วย visually-hidden ได้ แต่ placeholder ไม่ใช่ label) ปุ่มค้นหาเป็น icon + ชื่อ
- แสดง query เดิมในช่องหลังค้น แก้ต่อได้ มีปุ่มล้างที่ใหญ่ ≥ 24 px (WCAG 2.5.8)

**Autocomplete (ตาม ARIA APG combobox)**
- input `role="combobox"`, popup `role="listbox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, focus อยู่ที่ input ตลอด ใช้ `aria-activedescendant` ชี้ option ที่ active
- Down เปิด/ย้ายไป option ถัดไป, Up ย้ายขึ้น (APG: Up ไปตัวสุดท้าย), Escape ปิด popup, Enter รับ suggestion
- Baymard: เมื่อเลือก suggestion ให้คัดลอกข้อความลงช่อง (แก้ต่อได้), ไฮไลต์ส่วนที่ "ทำนายเพิ่ม" ไม่ใช่ส่วนที่พิมพ์แล้ว, ไม่ใช้ scrollbar บน desktop, scope เช่น "ใน เฟอร์นิเจอร์" ใช้สไตล์ต่างจาก query, แยก auto-results ออกจาก query suggestion
- เสนอ suggestion ที่ทนคำสะกดผิดใกล้เคียง (Baymard: 69% ของเว็บที่ทดสอบไม่ทำ ตามผลค้นรอง)

**Filter / facet**
- แสดงตัวกรองที่ใช้อยู่เป็น chip เห็นตลอด + "ล้างทั้งหมด" + จำนวนผลลัพธ์ที่อัปเดต (`role="status"`)
- แสดงจำนวนผลต่อ option ถ้าคำนวณได้ และปิด option ที่ได้ 0 ผลแทนที่จะให้กดแล้วว่าง
- Mobile: ปุ่ม "กรอง" เปิด sheet เต็มจอ ปุ่ม "ดู N รายการ" ติดล่าง ไม่ต้องรีโหลดทุกครั้งที่ติ๊ก
- sort กับ filter แยกกัน (ดู data-tables-dashboards)

**No-results**
- บอก query ที่ค้น, ปุ่มล้างตัวกรอง/ลองคำที่ใกล้เคียง/ตัวสะกดที่แก้แล้ว ("แสดงผลของ X แทน"), ลิงก์ไป category/ติดต่อ ไม่ใช่แค่ "ไม่พบ"
- ถ้า filter ทำให้ 0 ผล ให้ชี้ว่าตัวกรองไหนทำให้ว่าง
- loading ต้องไม่โชว์ "ไม่พบ" ก่อนโหลดเสร็จ (states-feedback)

**ภาษาไทย**
- ไทยไม่เว้นวรรคระหว่างคำ ค้นด้วย substring ล้วนหรือแยกด้วยช่องว่างจะพลาด ฝั่ง backend ใช้ tokenizer ที่แยกคำได้: Elasticsearch ICU tokenizer (dictionary-based ตามเอกสาร 5.1; ยืนยันกับเวอร์ชันปัจจุบัน) หรือ Thai tokenizer (พึ่ง Java, Elastic แนะนำ ICU ถ้าต้อง portable); PyThaiNLP `newmm` (maximum matching) เป็นค่าเริ่มต้นฝั่ง Python
- ทำ normalize ก่อน index/ค้น: ตัดอักขระศูนย์ความกว้าง, จัดลำดับสระ/วรรณยุกต์ซ้ำ, พิมพ์เลขไทย/อารบิกให้ค้นเจอกัน, ตัวพิมพ์เล็ก/ใหญ่ของอังกฤษ (แนวปฏิบัติ ไม่พบแหล่งต้นฉบับเฉพาะ)
- สะกดผิดไทย: วรรณยุกต์/การันต์ผิดตรวจยากเพราะไม่มีช่องว่าง (งาน ThaiEditBench AACL 2026 ตามสรุปจากผลค้น) ใช้ fuzzy match ระดับตัวอักษร + synonym list + เก็บ query ที่ได้ 0 ผลมาปรับ
- ค้นปนไทย-อังกฤษ/ทับศัพท์ ("ไอโฟน"/"iPhone") ต้องมี synonym ไม่งั้นพลาด
- ตัดคำฝั่ง client ใช้ `Intl.Segmenter('th', {granularity:'word'})` ได้ในเบราว์เซอร์สมัยใหม่ (ยังไม่ได้ตรวจ MDN ในรอบนี้)

## ตัวอย่างโค้ด
```html
<form role="search">
  <label for="q">ค้นหาสินค้า</label>
  <input id="q" type="search" role="combobox" aria-expanded="false"
         aria-controls="sug" aria-autocomplete="list" autocomplete="off">
  <ul id="sug" role="listbox" hidden>
    <li id="o1" role="option">เสื้อ<b>ยืด</b>คอกลม</li>
  </ul>
  <button type="submit">ค้นหา</button>
</form>
<p role="status">พบ 18 รายการ</p>
```
```js
const seg = new Intl.Segmenter('th', { granularity: 'word' });
const words = [...seg.segment('เสื้อยืดคอกลม')].filter(s => s.isWordLike).map(s => s.segment);
```

## ข้อควรระวังและ myth
- ผลลัพธ์ในรายการไม่ใช่ status message (WCAG); แต่ข้อความสรุปจำนวนใช่
- placeholder ไม่แทน label
- "ใส่ autocomplete แล้วพอ" ไม่จริง: 81% ทำไม่ครบรายละเอียด (Baymard) autocomplete ที่ยัดสินค้า รูป และ trending ทำให้รก
- "ไม่พบผล = ผู้ใช้ผิด" ผิด: ระบบมักพลาด เช่น Home Depot ได้ 0 ผลทั้งที่มี 45 รายการตรงเมื่อใช้ 2 attribute (Baymard) ผู้ใช้สรุปว่าร้านไม่มีของ
- ตัวเลข 91% และ 43% ของ NN/g เป็นกรณีศึกษาเก่าเฉพาะบริบท อย่าอ้างเป็นกฎทั่วไป
- ไม่พบแหล่งปฐมภูมิไทยด้าน UX ของ search; ข้อมูล Elastic 5.1/ผลค้นรองยังไม่ตรวจกับเวอร์ชันล่าสุด

## เกี่ยวข้องกับ
states-feedback, onboarding-empty-first-run, data-tables-dashboards, screen-readers-aria, navigation-ia, thai-typography, ux-writing, hicks-law, doherty-threshold-feedback

## แหล่งอ้างอิง
1. Baymard Institute, "9 UX Best Practice Design Patterns for Autocomplete Suggestions" https://baymard.com/blog/autocomplete-design (เข้าถึง 2026-12-13)
2. W3C WAI, ARIA Authoring Practices Guide: Combobox Pattern https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ (เข้าถึง 2026-12-13)
3. Nielsen Norman Group, Jakob Nielsen, "Search: Visible and Simple" https://www.nngroup.com/articles/search-visible-and-simple/ (เข้าถึง 2026-12-13)
4. Baymard Institute, "Ecommerce Search UX Best Practices 2026" https://baymard.com/blog/ecommerce-search-query-types (เข้าถึง 2026-12-13)
5. W3C, Understanding SC 4.1.3 Status Messages (WCAG 2.2) https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (เข้าถึง 2026-12-13)
6. Nielsen Norman Group, "Search Is Not Enough: Synergy Between Search and Browsing" https://www.nngroup.com/articles/search-not-enough/ (เข้าถึง 2026-12-13)
7. Elastic, ICU tokenizer / Thai tokenizer docs https://www.elastic.co/guide/en/elasticsearch/plugins/current/analysis-icu-tokenizer.html (เข้าถึง 2026-12-13, อ่านจากสรุปผลค้น)
8. PyThaiNLP: Thai NLP in Python (NLPOSS 2023) https://arxiv.org/abs/2312.04649 (เข้าถึง 2026-12-13, อ่านจากสรุปผลค้น)
