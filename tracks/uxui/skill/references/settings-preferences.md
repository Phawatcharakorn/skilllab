# หน้า Settings และ preferences
> Settings คือที่เก็บ preference ที่ "ตั้งครั้งเดียวแล้วไม่ค่อยแตะ" จึงต้องมีน้อย จัดกลุ่มตามงานของผู้ใช้ ตั้ง default ที่ดีที่สุดสำหรับคนส่วนใหญ่ และเลือก toggle/checkbox + save ทันที/ปุ่ม Save ให้ตรงกับ "ผลมีเมื่อไหร่"

## หลักการ
1. **ใส่เฉพาะสิ่งที่เปลี่ยนไม่บ่อย.** Apple: คนต้องหยุดงานเพื่อเปิด settings จึงควรมีเฉพาะ option ที่ไม่ต้องแก้ตลอด; Android: ห้ามใส่ action ที่ใช้บ่อย ให้ไปอยู่ใน context ของ feature นั้น (เช่น caption อยู่ที่ video player) ตัวเลือกเฉพาะ task (filter, เรียงลำดับ, ซ่อน/แสดง) ให้อยู่ในหน้าที่มันกระทบ
2. **มีให้น้อยที่สุด.** Apple: settings มากเกินไปทำให้แอปดูเข้าถึงยากและหาตัวที่ต้องการไม่เจอ อย่าถามข้อมูลที่ตรวจเองได้ (เช่น Dark Mode, controller ที่ต่ออยู่)
3. **เคารพ system settings.** อย่าทำสำเนาของค่าระดับระบบ (accessibility, scrolling, authentication) เพราะทำให้เข้าใจว่าแก้แล้วกระทบแอปอื่น Android: อย่า override ค่าระบบ เพราะบางค่าคือความต้องการด้าน accessibility ของคน
4. **Default คือการตัดสินใจออกแบบที่สำคัญที่สุดของหน้านี้.** NN/g: ให้วางแผนว่า "ผู้ใช้จะไม่เปลี่ยน default" งานของ Johnson & Goldstein (2003) แสดงว่า default ชี้ขาดผลลัพธ์ได้มากในบริบทตัดสินใจที่ผู้ใช้ไม่มีความเห็นแรง
5. **ผลของการเปลี่ยนต้องคาดเดาได้.** switch/checkbox ใน settings ต้องบอกชัดว่า "มีผลทันที" หรือ "ต้องกดบันทึก" และไม่ปนกันในหน้าเดียวกัน

## ตัวเลขและเกณฑ์ที่ใช้ได้จริง
| เรื่อง | ค่า / กฎ | แหล่ง |
|---|---|---|
| ตั้งแต่กี่ settings ควรแยก subscreen | **≥ 15 รายการ** → จัดกลุ่มลง subscreen; hierarchy ลึก/ซับซ้อน → เพิ่ม search | Android settings pattern (แหล่งเดียว ไม่ใช่งานวิจัย) |
| ขนาดเป้ากดขั้นต่ำ | 24×24 CSS px (WCAG 2.5.8 AA, มี exception เรื่องระยะ/inline/equivalent) แนะนำ 44×44 px (Apple) / 48 dp (Material) | W3C WCAG 2.5.8; ดู `fitts-law.md` |
| radio ในชุดเดียว | ประมาณ 2–5 ตัว เกินนี้ใช้ pop-up/select | Apple HIG Toggles (macOS) |
| default ที่ดี | เป็นค่าที่คนส่วนใหญ่เลือก, เป็นกลาง/เสี่ยงต่ำ, ประหยัดแบตและ data, รบกวนเฉพาะเรื่องสำคัญ | Android settings pattern |
| ผล default ต่อการตัดสินใจ | experiment: กลุ่มมี default ยอมรับ ~79–82% เทียบ ~42% เมื่อไม่มี default (รายงานผ่านแหล่งรอง ยังไม่ได้เปิด paper ต้นฉบับ) | Johnson & Goldstein 2003, Science |
| ตัวเลขอื่น (กี่ settings ต่อกลุ่ม, กี่ % ที่ไม่เปลี่ยน default) | **ไม่มีแหล่งยืนยัน อย่าอ้าง** "ผู้ใช้ 95% ไม่เปลี่ยน default" ตรวจแล้วไม่พบแหล่งต้นฉบับ | n/a |

### Toggle (switch) vs checkbox vs radio
คำถามชี้ขาดข้อเดียว: **"ผลเกิดเมื่อไหร่"** (NN/g; Microsoft Learn; Apple)
| สถานการณ์ | ใช้ |
|---|---|
| เปิด/ปิดแล้วมีผลทันที (Wi-Fi, notifications, dark mode) | **toggle switch** |
| ต้องกด Save/Submit/Next ถึงมีผล | **checkbox** (NN/g, Microsoft: switch จะกำกวมว่า "ตอนนี้เปิดอยู่หรือต้องติ๊กเพื่อเปิด") |
| เลือกได้หลายข้อที่เกี่ยวกับ feature เดียว / "nice to have" | checkbox group |
| เลือกได้ข้อเดียวจากหลายค่า (>2) | radio (≤ ~5) หรือ select |
| ช่วงค่า / ไม่ต้องแม่น | slider (Android) |
| hierarchy ของ settings (ตัวแม่คุมตัวลูก) | Apple macOS: ใช้ checkbox + indent, mixed state เมื่อลูกต่างกัน; Android: parent switch ปิดแล้ว disable ลูก วางลูกไว้ใต้แม่พร้อมเหตุผลที่ใช้ไม่ได้ |
| single setting บน/ปิด บน Android | ใช้ switch หรือ checkbox ก็ได้ (Android: ห้ามใช้ radio เดี่ยว); Apple macOS: single on/off prefer checkbox |

**ข้อขัดกันของแหล่ง:** Android ชอบ switch สำหรับ mobile settings, Apple บน macOS บอกว่า "โดยทั่วไปอย่าแทน checkbox ด้วย switch" และ switch เน้นหนักกว่า (เหมาะกับกลุ่ม settings) ดังนั้นให้ตามแพลตฟอร์มที่ใช้ ไม่มี "ผู้ชนะ" ข้ามแพลตฟอร์ม; NN/g เองบอกว่า toggle กับ checkbox เดี่ยวมีโครงเดียวกัน (1 option, 2 สถานะ, มี default) ต่างกันที่ timing

### Save ทันที (autosave) vs ปุ่ม Save
- **Autosave** เหมาะกับ control แบบ imperative: toggle, segmented control, single-select dropdown ที่ไม่ใช่ form (GitHub Primer)
- **Explicit save** สำหรับ text input, checkbox/radio group, multi-select, และ form ที่มีหลายช่องเกี่ยวกัน เพราะ autosave อาจส่งค่าครึ่งๆ กลางๆ และสับสนกับ screen reader (Primer)
- **ห้ามปนสองแบบในฟอร์มเดียว** (Primer; NN/g: ห้ามวาง toggle ปนกับช่องที่ต้อง submit ถ้าจำเป็นให้แยกกลุ่มให้ชัด)
- ถ้า toggle ทำให้เกิดผลทันทีไม่ได้ (ต้อง validate/เรียก server ที่ช้า/มีผลเสี่ยง) ให้เปลี่ยนเป็น checkbox + ปุ่มบันทึก (NN/g)
- Primer เรียกว่า "one save button per form, enabled เสมอ" ส่วนแนวปฏิบัติอื่นที่ค้นเจอ (บทความ/issue tracker) แนะให้ disable จนกว่าจะมีการแก้ → **แหล่งขัดกัน** Primer ให้เหตุผลว่าปุ่มที่ disable ไม่บอกว่าทำไม ตัดสินใจตามระบบของโปรเจกต์

## วิธีนำไปใช้ใน UI
**โครงหน้า**
- แถวละ 1 setting: label + คำอธิบายสั้น (ใต้ label) + control ชิดขวา หรือ switch ท้ายแถว (Apple iOS: switch ใช้ใน list row เท่านั้น นอก list ใช้ปุ่ม toggle)
- จัดกลุ่มด้วยหัวข้อและ containment (Android) ตามงานของผู้ใช้ (Notifications, Privacy, Display) ไม่ตามโครงสร้างโค้ด; ตั้งชื่อ subscreen ให้ตรงกับ label ที่เปิดมัน
- เรียงตามความสำคัญ/ความถี่ จากบนลงล่าง; ค่าอันตรายหรือย้อนไม่ได้ (ลบบัญชี) แยกไว้ท้ายสุด/โซนเฉพาะ และต้องยืนยัน
- ปุ่มแอปกับ settings: ชื่อเมนูใช้คำว่า "Settings" (Android: ไม่ใช้ synonym อย่าง Options/Preferences) ใน web ภาษาไทยใช้ "การตั้งค่า" คำเดียวทั้งแอป; macOS เปิดด้วย Cmd+, (Apple)
- แสดงค่าปัจจุบันของแต่ละ setting ในรายการ overview โดยไม่ต้องเข้าไปดู (Android)
- มี settings เข้าถึงได้แม้ยังไม่ login ถ้ารวมกับ Account (Android)
- หน้า settings ไม่ควรกว้างเต็มจอบน desktop ตั้ง max-width (Android)

**Label และข้อความ** (NN/g, Android, Microsoft)
- ขึ้นต้นด้วยคำสำคัญ สั้น เป็นนามหรือ 1–2 คำ ("Wi-Fi", "การแจ้งเตือน")
- label ควรอธิบายสิ่งที่เกิดเมื่อ **เปิด** ทดสอบโดยอ่านต่อท้ายว่า "เปิด/ปิด"
- เลี่ยงคำปฏิเสธ ("ห้าม...", "ไม่...") และคำกว้างๆ (Set, Change, Manage, Use) และไม่ซ้ำคำจากหัวข้อกลุ่ม
- label **ห้ามเปลี่ยนตามสถานะ** ("Mute"→"Unmute") เพราะ screen reader จะอ่านสถานะซ้ำ (ARIA APG)
- ใช้ secondary text บอกสถานะ ไม่ใช่คำอธิบายยาว; ถ้ายาวให้ไปหน้าที่สอง (Android)

**สถานะ**
- สถานะ on/off ต้องเห็นชัดโดยไม่พึ่งสีอย่างเดียว (Apple: เพิ่ม/ลด fill, ติ๊ก/จุด; NN/g: สีที่ contrast สูง + ระวังความหมายสี เช่น แดง=หยุด); ขอบ/พื้น control ต้องผ่าน non-text contrast 3:1 (WCAG 1.4.11 ดู `contrast-wcag.md`)
- ถ้าเปลี่ยนทันที ต้องมี feedback ว่าบันทึกแล้ว: Primer ใช้ inline message ใกล้ control ไม่พึ่ง toast (มีปัญหา accessibility) ทำให้ผู้ใช้ screen reader รู้ผ่าน `role="status"` (WCAG 4.1.3)
- ถ้าบันทึกไม่สำเร็จ: คืน control กลับค่าเดิม (หรือคงค่าที่ผู้ใช้กรอก) บอกว่าผิดอะไร และไม่ให้ UI โกหก (ดู `validation-errors.md`)
- ปิดใช้งาน setting ที่ขึ้นกับตัวอื่น/ระบบ: ขึ้นเหตุผลและลิงก์ไปแก้ที่ต้นทาง (Android) อย่าซ่อนเฉยๆ

**Default** (ใช้ได้กับ preference, consent, การแจ้งเตือน)
- ตั้ง default ที่ดีสำหรับคนส่วนใหญ่ เป็นกลาง เสี่ยงต่ำ ไม่ดูดแบต/data รบกวนเฉพาะเรื่องสำคัญ (Android; Apple: "best experience to the largest number of people")
- **Consent ห้าม pre-check:** GDPR Recital 32 ระบุ "silence, pre-ticked boxes or inactivity should not constitute consent" ต้องมี "clear affirmative act" ฝั่งไทย PDPA ต้องการความยินยอมชัดแจ้ง (Deloitte Thailand สรุปว่าต้องมี express statement) แต่ **ยังไม่พบข้อความใน PDPA หรือแนวปฏิบัติ สคส. ที่พูดเรื่องช่องติ๊กไว้ล่วงหน้าโดยตรง** ให้ตรวจกับฝ่ายกฎหมาย ห้ามอ้างมาตราเอง
- ทำให้การ "รีเซ็ตเป็นค่าเริ่มต้น" หาเจอเมื่อมี setting จำนวนมาก (เป็นข้อเสนอจากหลักการ ไม่มีแหล่งกำหนดตายตัว)
- ค่า default ที่เป็นประโยชน์ธุรกิจมากกว่าผู้ใช้ (ติ๊ก newsletter ไว้ก่อน, เปิดแชร์ข้อมูล) เป็น dark pattern ดู `dark-patterns-ethics.md`

**Web vs mobile**
- mobile: list ที่มี switch ท้ายแถว กดได้ทั้งแถวก็ต่อเมื่อไม่ทำให้เกิด action อื่น; tap target ≥ 44/48 px
- desktop: จัดเป็น pane/tab ด้านซ้าย + เนื้อหาด้านขวา (list-detail, Android adaptive layout; macOS ใช้ toolbar แบบ pane, จำ pane ล่าสุด)

## ตัวอย่างโค้ด
```html
<!-- switch ที่มีผลทันที: native checkbox + role=switch (ARIA APG) -->
<div class="row">
  <input type="checkbox" role="switch" id="notif" aria-describedby="notif-d">
  <label for="notif">การแจ้งเตือนทางอีเมล</label>
  <p id="notif-d" class="help">ส่งสรุปรายสัปดาห์ ปิดได้ทุกเมื่อ</p>
  <p role="status" class="saved" hidden>บันทึกแล้ว</p>
</div>
<fieldset> <!-- กลุ่ม switch ต้องมี legend -->
  <legend>การแจ้งเตือน</legend> ...
</fieldset>
```
```js
// autosave: optimistic + rollback
sw.addEventListener('change', async () => {
  try { await save({notif: sw.checked}); status.hidden = false; status.textContent = 'บันทึกแล้ว'; }
  catch { sw.checked = !sw.checked; status.textContent = 'บันทึกไม่สำเร็จ ลองใหม่'; }
});
```
```css
/* hit area ≥ 44px แม้ตัว switch เล็กกว่า */
.setting-row { display:flex; align-items:center; gap:12px; min-height:48px; padding-block:8px; }
input[role="switch"]:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
```
Keyboard (ARIA APG): Space สลับ; Enter ไม่บังคับ; native checkbox ใช้ `checked` ไม่ใช่ `aria-checked`

## ข้อควรระวังและ myth
- **"Toggle ดูทันสมัยกว่า checkbox เสมอ"** ไม่จริง ถ้าต้องกดบันทึกก่อนมีผล toggle ทำให้ผู้ใช้เข้าใจผิดว่าเปลี่ยนไปแล้ว (Microsoft, NN/g)
- **"ใส่ settings ให้ผู้ใช้ปรับได้ทุกอย่าง = ผู้ใช้ควบคุมได้"** ไม่ใช่ (Apple: มากเกินทำให้ยาก; NN/g: ผู้ใช้ไม่เปลี่ยน default) การมี setting ไม่ได้ลบความรับผิดชอบเรื่อง default
- **ตัวเลข "ผู้ใช้ไม่เปลี่ยน default กี่ %"** ที่ลอยอยู่ในบทความ ส่วนมากไม่มีที่มา อย่าอ้างโดยไม่ตรวจ
- **82%/79%/42%** ของ Johnson & Goldstein เป็นผล experiment เรื่อง organ donation ไม่ใช่ UI settings ใช้ได้แค่เป็นหลักฐานว่า default ชี้นำการตัดสินใจ ไม่ควรเอาไปคาดอัตราใน app ของเรา
- **Toast ยืนยัน autosave เพียงอย่างเดียว** อาจไม่ถูกอ่านโดย screen reader ใช้ inline status/`role="status"`; Primer ยังเลี่ยง toast ในบริบทนี้
- **ทำ toggle ที่ไม่มี state ที่สอง** (เช่น "Show"/"Hide" เป็น label ที่เปลี่ยนตามสถานะ) จะสับสนว่าแสดงสถานะปัจจุบันหรือผลของการกด Microsoft: ใช้ On/Off ปกติ ถ้าไม่เหมาะให้เปลี่ยน control
- ข้อจำกัดของโน้ตนี้: ไม่ได้ตรวจ Material 3 Switch spec (หน้าเว็บโหลดแบบไม่มีเนื้อหา) จึงไม่ระบุขนาด switch เป็น dp; ไม่พบแหล่งภาษาไทยที่เป็นปฐมภูมิเรื่อง settings UX

## เกี่ยวข้องกับ
`form-design`, `validation-errors`, `states-feedback`, `ui-component-vocabulary`, `dark-patterns-ethics`, `fitts-law`, `hicks-law`, `teslers-law-postel`, `screen-readers-aria`, `notifications-toasts`, `modals-dialogs-sheets`, `onboarding-empty-first-run`, `navigation-ia`

## แหล่งอ้างอิง (เข้าถึง 2026-12-14)
1. Nielsen Norman Group, "Toggle Switch: Definition" (toggle-switch-guidelines) — https://www.nngroup.com/articles/toggle-switch-guidelines/
2. Apple, Human Interface Guidelines: Toggles — https://developer.apple.com/design/human-interface-guidelines/toggles
3. Apple, Human Interface Guidelines: Settings (อัปเดต 2024-06) — https://developer.apple.com/design/human-interface-guidelines/settings
4. Google, Android Developers: Settings pattern — https://developer.android.com/design/ui/mobile/guides/patterns/settings
5. Microsoft Learn, "Guidelines for toggle switch controls" (2026) — https://learn.microsoft.com/en-us/windows/apps/design/controls/toggles
6. W3C, WAI-ARIA Authoring Practices Guide: Switch pattern — https://www.w3.org/WAI/ARIA/apg/patterns/switch/
7. W3C, WCAG 2.2 Understanding SC 2.5.8 Target Size (Minimum) — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
8. GitHub Primer, "Saving" UI pattern — https://primer.style/ui-patterns/saving
9. Nielsen Norman Group, "The Danger of Defaults" (video; ได้อ่านเฉพาะ summary ไม่ได้ดูวิดีโอ) — https://www.nngroup.com/videos/the-danger-of-defaults/
10. Johnson, E. J. & Goldstein, D., "Do Defaults Save Lives?", Science, 2003 (ตัวเลขผ่านแหล่งรอง AMA Journal of Ethics 2005: https://journalofethics.ama-assn.org/article/does-how-we-ask-organs-determine-whether-people-decide-donate/2005-09 ; ยังไม่ได้เปิดต้นฉบับ)
11. GDPR Recital 32 (gdpr-info.eu) — https://gdpr-info.eu/recitals/no-32/
12. Deloitte Thailand, PDPA alert (2022) — https://www2.deloitte.com/content/dam/Deloitte/th/Documents/tax/th-pdpa-alert-nov2022.pdf (อ่านจากสรุปผลค้นหา: ต้องมี express statement)
