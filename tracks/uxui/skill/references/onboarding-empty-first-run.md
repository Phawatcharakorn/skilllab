# Onboarding และ First-run
> ให้ผู้ใช้ได้ใช้งานจริงก่อน: ข้าม onboarding ถ้า UI เข้าใจได้เอง ถ้าจำเป็นให้สั้น ข้ามได้ ลงมือทำ และสอนตอนบริบทมาถึง ส่วน empty state คือหน้าสอนที่ดีที่สุดตอนยังไม่มีข้อมูล ต้องบอกสถานะ สอน และมีปุ่มไปต่อ

## หลักการ
1. **เริ่มจากไม่มี onboarding** NN/g (mobile app onboarding): ข้ามได้ก็ข้าม เพราะมี 3 ต้นทุน คือ interaction cost สูงขึ้น, ภาระความจำ, และอาจไม่ช่วยงานเลย (งานวิจัยของ NN/g เรื่อง deck-of-cards tutorial พบว่า "tutorials didn't improve task performance") ให้ทดสอบแอปโดยไม่มี onboarding ก่อน แล้วค่อยสร้างถ้าวัดได้ว่าช่วย (บทความไม่ให้จำนวนผู้ร่วมทดสอบ)
2. **เมื่อไหร่ที่ onboarding สมเหตุสมผล** (NN/g): ต้องใช้ข้อมูลผู้ใช้ก่อนเริ่ม (เช่นเปิดบัญชีธนาคาร), ฟังก์ชันขึ้นกับบริบทผู้ใช้ (แอปลดน้ำหนักต้องรู้น้ำหนักปัจจุบัน), หรือฟีเจอร์แปลกใหม่ที่คนไม่คุ้น
3. **คนไม่อ่านคู่มือ** Paradox of the Active User (Carroll & Rosson, 1987, *Interfacing Thought*, ตามที่ NN/g สรุป): ผู้ใช้อยากเริ่มงานทันที ไม่ยอมเสียเวลาเรียนก่อน แม้การเรียนจะคุ้มระยะยาว จึงต้องออกแบบให้ทำงานได้ทันทีและสอนระหว่างทำ ไม่ใช่สอนก่อนแล้วค่อยทำ (Fu & Gray 2004 ตั้งข้อสังเกตว่าพฤติกรรมนี้อาจเป็นเหตุผลระยะสั้น ไม่ใช่ความไร้เหตุผล ข้อนี้มาจากผลค้นหารอง)
4. **สอนด้วยการลงมือทำ** Apple HIG: คนเข้าใจและจำได้ดีกว่าเมื่อได้ทำจริงมากกว่าดูคำอธิบาย ให้มีที่ทดลองที่ปลอดภัย; ทางเลือกคือ tip ตามบริบทแทน flow เดียวยาวๆ ซึ่งช่วยให้โฟกัสทีละ action
5. **Empty state ไม่ใช่หน้าว่าง** NN/g (Kaplan, 2021) ให้ 3 แนวทาง: (1) บอกสถานะระบบ (กำลังโหลด / ล้มเหลว / ไม่มีข้อมูล ต่างกัน) (2) ให้ learning cue ตรงจุดที่ผู้ใช้อยู่ ("pull revelation": โผล่เมื่อผู้ใช้เข้าหา element นั้น ไม่บังคับ) (3) ให้ทางลัดไปทำงานหลัก ไม่ใช่แค่บอกว่าต้องทำอะไรโดยไม่บอกวิธี

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
เรื่องนี้ **แทบไม่มีตัวเลขตายตัว** (ไม่มี "กี่ขั้นถึงพอดี") ที่ตรวจได้จึงเป็นเกณฑ์เชิงพฤติกรรมมากกว่า

| เรื่อง | ค่า / เกณฑ์ | แหล่ง |
|---|---|---|
| allow rate ของ permission prompt บน desktop Chrome | ขอโดยไม่มีสัญญาณความตั้งใจของผู้ใช้ (77% ของ prompt) อนุญาตเพียง **12%**; ขอหลังผู้ใช้ interact อนุญาต **30%** | web.dev (Harbach & Steiner) อ้าง Chrome telemetry; เป็นข้อมูล Chrome desktop ไม่ใช่ทุกแพลตฟอร์ม และไม่ระบุปีในหน้า |
| deck-of-cards tutorial | ถ้าจะใช้: ปุ่ม Skip เห็นชัด, การ์ดน้อย, 1 แนวคิดต่อการ์ด (ไม่ได้ระบุจำนวนการ์ด) | NN/g |
| tutorial ที่ผู้ใช้ข้าม | ไม่แสดงซ้ำตอนเปิดครั้งถัดไป แต่หาดูภายหลังได้ (help/account/settings) | Apple HIG |
| splash screen | แสดงแค่พอให้อ่านรู้เรื่อง ไม่ให้รู้สึกว่าหน่วง | Apple HIG |
| ปุ่ม/ลิงก์ Skip และเป้ากด | ต้องกดได้จริง ≥ 24×24 px (WCAG 2.5.8) แนะนำ 44 px บนมือถือ | WCAG 2.2 / `fitts-law.md` |

ไม่มีแหล่งที่ยืนยันตัวเลขอย่าง "ผู้ใช้เลิกใช้ X% ใน 3 วันแรก" หรือ "onboarding ไม่เกิน N ขั้น" ที่ตรวจสอบได้ ถ้าเห็นตัวเลขแบบนี้ในบล็อกของ vendor ให้ถือเป็นข้อมูลการตลาดจนกว่าจะเห็นวิธีวัด

## วิธีนำไปใช้ใน UI
**ลำดับคิด (ทำตามนี้)**
1. ลบ gate ก่อนเห็นคุณค่า: ไม่บังคับสมัคร/ตั้งค่าครบก่อนใช้ ถ้าไม่จำเป็นต่อการทำงานแรก ใส่ค่า default ที่สมเหตุสมผล (Apple: ตั้งค่า/customization ที่ไม่จำเป็นให้เลื่อนไปทีหลัง)
2. ถามเฉพาะที่จำเป็นต่อ action แรก และบอกเหตุผลที่ถาม มีปุ่มข้าม (NN/g: content customization เช่นภาษาเหมาะกว่า visual customization เพราะคนมักอยู่กับ default)
3. ไม่โปรโมตฟีเจอร์ตอนเปิดครั้งแรก ใช้ contextual help เมื่อฟีเจอร์ใช้งานได้จริง (NN/g)
4. ถ้าต้องมี flow นำ: สั้น ข้ามได้ ลงมือทำ ไม่ต้องจำเยอะ (Apple) และเนื้อหาเกี่ยวกับแอปของเรา ไม่ใช่สอนใช้ระบบ/เครื่อง
5. ทำ empty state ให้ครบทุกจุดที่ผู้ใช้ใหม่เจอก่อนมีข้อมูล

**โครง empty state** (Carbon)
- รูป (ไม่บังคับ ไม่ใช่ interactive) → หัวข้อสั้นและเป็นบวกถ้าได้ ("เริ่มด้วยการเพิ่มรายการแรก") → เนื้อความบอกขั้นถัดไป (และเหตุที่ว่าง/ประโยชน์ถ้าจำเป็น) → ปุ่มหลัก 1 อัน → ลิงก์เสริม (เอกสาร)
- แยกชนิด: first-use / no data (บอกว่าข้อมูลจะหน้าตาแบบไหนและเพิ่มอย่างไร), user action (ค้นหาไม่เจอ, ทำเสร็จหมดแล้ว), error (บอกสาเหตุและวิธีแก้ ห้ามตลก)
- ทางเลือกแทนหน้าว่าง: **starter content** (ตัวอย่างลบ/แทนที่ได้ ควรมี empty state สำรองเมื่อผู้ใช้ลบหมด) (Material 1 / Carbon), **educational content** (อธิบายสั้นๆ ปิดได้) (Material 1), in-line documentation, onboarding ที่เปิดจาก empty state (Carbon), ปุ่มเลือกระหว่างเพิ่มข้อมูลจริงหรือเปิดข้อมูลตัวอย่าง (ตัวอย่าง Loggly ใน NN/g)
- อย่าแสดง "ไม่มีรายการ" ระหว่างกำลังโหลด (NN/g เจอกรณีแสดง "No records" ไม่กี่วินาทีก่อนข้อมูลมา ทำให้เข้าใจผิด) ใช้ skeleton/loading ก่อน แล้วค่อยตัดสินว่าว่าง (ดู `states-feedback.md`)

**Permission request** (Apple + web.dev)
- ขอตอนผู้ใช้เข้าถึงฟังก์ชันที่ต้องใช้ ไม่ขอตอนโหลดหน้า; Apple: ถ้าแอปทำงานไม่ได้เลยถ้าไม่มีสิทธิ์ จะรวมในช่วง onboarding ก็ได้เพื่ออธิบายประโยชน์
- ใช้ pre-prompt ของเราอธิบายก่อน เมื่อผู้ใช้ตอบรับค่อยเรียก prompt ของระบบ (ถ้าไม่รับ ซ่อนแล้วเคารพคำตอบ) เพราะถ้ากด block แล้วขอซ้ำไม่ได้ ต้องไปแก้ใน settings
- มีทางเลือกที่ไม่ต้องใช้สิทธิ์ (พิมพ์ที่อยู่แทนตำแหน่ง, อีเมลแทน push) และหน้าบอกวิธีปลด block
- ขอ rating/ซื้อ หลังผู้ใช้ได้ใช้จริง ไม่ใช่ตอนเปิดครั้งแรก (Apple)

**web vs mobile**
- mobile: ไม่มี hover จึงอย่าใช้ tooltip เป็นทางสอนเดียว; โหลดเนื้อหา onboarding มากับแอปเพื่อไม่ต้องรอดาวน์โหลด (Apple)
- web: หน้า marketing/สมัครรับหน้าที่ขายฟีเจอร์ ส่วนในแอปให้เข้างานเร็ว (NN/g: โปรโมตฟีเจอร์ที่ app store page ไม่ใช่ตอนเปิดแอป)

## ตัวอย่างโค้ด
```html
<section aria-labelledby="e-title" class="empty">
  <h2 id="e-title">ยังไม่มีโปรเจกต์</h2>
  <p>สร้างโปรเจกต์แรกเพื่อเริ่มเก็บงานไว้ที่เดียว หรือเปิดโปรเจกต์ตัวอย่างเพื่อดูว่าหน้านี้ทำอะไรได้</p>
  <button type="button" class="btn-primary">สร้างโปรเจกต์แรก</button>
  <a href="/sample">เปิดโปรเจกต์ตัวอย่าง</a>
</section>
<!-- รูปประกอบที่ตกแต่งล้วนๆ: <img alt="" ...> (Carbon: alt ว่าง) -->
<!-- ตารางว่าง: แทนทั้งตารางด้วย empty state ไม่ใช่ header ว่างๆ (Carbon) -->
```
```css
.empty { max-width: 40ch; padding: 32px 16px; }
.empty p { line-height: 1.7; }  /* ข้อความไทย */
```

## ข้อควรระวังและ myth
- **myth: "ทุกแอปต้องมี product tour"** NN/g ไม่แนะนำ tutorial แบบ deck-of-cards และบอกว่าอาจไม่ช่วยงาน; ทัวร์ที่ขึ้นเองบังหน้าคือสิ่งที่ผู้ใช้ปิดทิ้ง (Paradox of the Active User ชี้ว่าคนอยากเริ่มทำเลย)
- **ข้อจำกัดของหลักฐาน:** NN/g ไม่ได้ให้ขนาดตัวอย่างหรือ effect size; หลักฐานส่วนมากเป็นแนวทางจาก NN/g และ design system ไม่ใช่การทดลองควบคุม; บทความ empty state ใน Smashing (Babich, 2017) เป็นบทความที่ Adobe สนับสนุน ใช้เป็นแหล่งตัวอย่าง ไม่ใช่หลักฐาน
- **เรื่อง empty state ของ NN/g กับ Material ไม่ขัดกัน** แต่ Material 1 เป็นเวอร์ชันเก่า (ไม่พบหน้า M3 ที่ตรงเรื่อง) ใช้เป็นแนวคิด
- **ข้อนี้ไม่ใช่ข้ออ้างให้ไม่อธิบายอะไรเลย:** งานที่ต้องใช้ข้อมูลก่อนเริ่ม (บัญชีธนาคาร) หรือฟีเจอร์ใหม่ที่ไม่คุ้น ควรมี onboarding
- **ระวัง dark pattern:** ปุ่ม Skip ซ่อน/เล็ก, บังคับสมัครก่อนดู, ติ๊ก opt-in ล่วงหน้าใน flow ตั้งค่า (ดู `dark-patterns-ethics.md`)
- **ภาพที่เป็นตัวปุ่ม:** Material บอกอย่าใช้ภาพสว่างจนคนคิดว่ากดได้ ภาพ empty state ต้องดูไม่ใช่ปุ่ม
- **"ไม่ล้อเล่นตอน error":** Carbon บอกให้เลี่ยงมุกในสถานการณ์ error
- **ภาษาไทย:** ไม่พบแหล่งไทยที่เจาะเรื่องนี้ (ผลค้นหาเป็นภาษาอังกฤษทั้งหมด) ใช้หลักเขียนไทยใน `ux-writing.md`: ป้ายปุ่มเป็นกริยา ข้อความไม่ราชการ และ line-height ≥ 1.6 (`thai-typography.md`)

## เกี่ยวข้องกับ
`states-feedback`, `ux-writing`, `buttons-ctas`, `form-design`, `dark-patterns-ethics`, `peak-end-serial-position`, `navigation-ia`, `fitts-law`, `personas-journey-maps`

## แหล่งอ้างอิง
1. Nielsen Norman Group, "Mobile-App Onboarding: An Analysis of Components and Techniques" (ผู้เขียนตามหน้า NN/g, ไม่ระบุปีในส่วนที่ดึงได้) https://www.nngroup.com/articles/mobile-app-onboarding/ (เข้าถึง 2026-12-13)
2. Kate Kaplan, Nielsen Norman Group, "Designing Empty States in Complex Applications: 3 Guidelines", 19 ก.ย. 2021 https://nngroup.com/articles/empty-state-interface-design (เข้าถึง 2026-12-13)
3. Apple, Human Interface Guidelines: Onboarding (อัปเดตล่าสุดตาม change log 10 มิ.ย. 2024) https://developer.apple.com/design/human-interface-guidelines/onboarding (เข้าถึง 2026-12-13)
4. Nielsen Norman Group, "The Paradox of the Active User" (สรุป Carroll & Rosson 1987) https://www.nngroup.com/articles/paradox-of-the-active-user/ (เข้าถึง 2026-12-13); ตัวงานต้นฉบับอ่านไม่ได้ ใช้ผ่านสรุปของ NN/g
5. IBM Carbon Design System, "Empty states pattern" https://carbondesignsystem.com/patterns/empty-states-pattern/ (เข้าถึง 2026-12-13)
6. Google Material Design (เวอร์ชัน 1), "Empty states" https://m1.material.io/patterns/empty-states.html (เข้าถึง 2026-12-13)
7. Marian Harbach และ Thomas Steiner, web.dev, "Web permissions best practices" https://web.dev/articles/permissions-best-practices (เข้าถึง 2026-12-13; ไม่ระบุปีในหน้า)
8. Nick Babich, Smashing Magazine, "The Role Of Empty States In User Onboarding", 8 ก.พ. 2017 https://smashingmagazine.com/2017/02/user-onboarding-empty-states-mobile-apps (เข้าถึง 2026-12-13; บทความที่ Adobe สนับสนุน)
