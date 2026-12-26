# إسماعيل عرابي

مصدر موقعي الشخصي: https://ismailorabi.pages.dev

- `v-05/`: النسخة المنشورة، بالإنجليزية على `/` والعربية على `/ar/`
- `v-01/` إلى `v-04/`: النسخ السابقة كما هي، وفي كل مجلد ملف `التغييرات.txt`
- `site/`: هيكل أقدم للموقع
- `fonts/`: خط ثمانية مشفّرًا

## البناء

    export THMANYAH_FONT_KEY=...
    node build.mjs

الناتج في `dist/`. رقم النسخة المنشورة في السطر الثالث من `build.mjs`

على Cloudflare Pages: كل دفع إلى `main` يُنشر، وكل فرع آخر يصير موقعًا فرعيًا مثل `example.ismailorabi.pages.dev`

## خط ثمانية

ترخيصه لا يسمح بنشر ملف الخط، فهو هنا مشفّر (AES-256-GCM)، ومفتاحه في متغير البيئة `THMANYAH_FONT_KEY`. بدونه لا يعمل البناء

## مصادر

صور الموز والليمون: Evan-Amos، ملك عام، Wikimedia Commons. المكتبة ثلاثية الأبعاد: three.js (MIT). خط STIX Two Text (OFL)
