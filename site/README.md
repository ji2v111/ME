# ismailorabi.pages.dev

موقع ثابت بلا مكتبات. يحتاج Node 18 أو أحدث للبناء فقط.

    node build.mjs      # يبني dist/

- `src/content.mjs`: كل النصوص بالعربية والإنجليزية، والروابط، وترتيب المشاريع، وقائمة المواقع الفرعية
- `src/style.css` و`src/app.js`: التصميم والحركة
- `src/name.js`: رسم الاسم بالعربية والإنجليزية. كل حرف مسار، والقلم له عرض وسُمك وزاوية
- `build.mjs`: هيكل الصفحة، وأي صورة تظهر في أي مشروع
- `static/img/`: لقطات من جدول وSmart Shopper ولمسة وهي تعمل ببيانات تجريبية

## المواقع الفرعية

كل فرع في هذا المستودع يصير موقعًا مستقلًا على `<الفرع>.ismailorabi.pages.dev`:

    scripts/new-site.sh example
    git -C ../ismailorabi-example push -u origin example

ثم أضف سطره في `sites` داخل `src/content.mjs` ليظهر في الصفحة الرئيسية.

Cloudflare يمنع محركات البحث من فهرسة نطاقات الفروع افتراضيًا (ترويسة `X-Robots-Tag: noindex`).
