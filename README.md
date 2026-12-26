# إسماعيل عرابي

مصدر موقعي الشخصي.

- `v-01/`: أربع أفكار للواجهة، والعمل مستمر عليها
- `site/`: هيكل الموقع بالعربية والإنجليزية، وأداة المواقع الفرعية
- `fonts/`: خط ثمانية مشفّرًا

## خط ثمانية

ترخيصه لا يسمح بنشر ملف الخط، فهو هنا مشفّر (AES-256-GCM)، ومفتاحه في متغير البيئة `THMANYAH_FONT_KEY`. بدونه لا يعمل البناء.

البناء محليًا:

    export THMANYAH_FONT_KEY=...
    cd site && node build.mjs

على Cloudflare Pages: أمر البناء `cd site && node build.mjs`، ومجلد الإخراج `site/dist`، والمفتاح في Settings ثم Variables and Secrets.
