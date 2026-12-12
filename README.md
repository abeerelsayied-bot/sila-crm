# صلة CRM

[![Live Demo AR](https://img.shields.io/badge/Live_Demo-AR-087F69?style=for-the-badge)](https://abeer-elsayied-projects.bracedzebu8.chatgpt.site/sila-crm/) [![Live Demo EN](https://img.shields.io/badge/Live_Demo-EN-245791?style=for-the-badge)](https://abeer-elsayied-projects.bracedzebu8.chatgpt.site/sila-crm/en/)

[العربية](https://abeer-elsayied-projects.bracedzebu8.chatgpt.site/sila-crm/) · [English live demo](https://abeer-elsayied-projects.bracedzebu8.chatgpt.site/sila-crm/en/)

واجهة عربية لإدارة العملاء والصفقات. فيها لوحة متابعة للمبيعات، وبحث، وإضافة وتعديل وحذف للسجلات.

## التشغيل المحلي

المشروع HTML وCSS وJavaScript. من مجلد المشروع شغّل:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

افتح http://127.0.0.1:8000. فحص بناء جملة JavaScript:

```sh
node --check dist/app.js
```

## تعديل المشروع

- `dist/index.html` فيه هيكل الواجهة.
- `dist/style.css` فيه الألوان والتنسيق ودعم الموبايل.
- `dist/app.js` فيه الشاشات والبيانات التجريبية ومنطق الحفظ.
- `docs/wordpress.md` فيه موديولات التوسعة والخيارات وخطوات التسليم للأدمن والمطور.

النسخة الحالية بتخزن السجلات في `localStorage` تحت المفتاح `sila-crm-v1` لكل متصفح وعنوان موقع. لو فتحت الموقع من جهاز تاني، هتبدأ بالبيانات التجريبية. التعديلات في GitHub تحتاج نشر علشان تظهر في الموقع المستضاف.

## تسليم الشغل

المطور يشتغل على فرع ويفتح Pull Request. بعد المراجعة، المسؤول عن النشر يرفع محتويات `dist/` للاستضافة. أدمن الواجهة الحالية يقدر يدير العملاء والصفقات من الشاشات نفسها. خطوات إدارة WordPress تخص مرحلة التركيب المستقبلية.


## Languages · اللغات

Arabic (RTL) and English (LTR) are available in the browser. Use the language switch on each page.

- [العربية](dist/index.html)
- [English](dist/en/index.html)
