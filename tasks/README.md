# موقع المهام الخاص

- الرابط: https://tasks.ismailorabi.pages.dev (فرع `tasks`، مقفول بـ Cloudflare Access لإيميل إسماعيل فقط)
- الواجهة: `tasks/public` (إنجليزي افتراضيًا، وزر للعربي)
- الـ API: `functions/api/[[route]].js`، يتأكد من توكن Access قبل أي قراءة أو كتابة
- البيانات: قاعدة D1 اسمها `ismail-tasks` (جدول `docs`: مسار `tasks/<id>` أو `meta/info`، والبيانات JSON)
- Claude يحدّث المهام مباشرة في D1، والصفحة تجيب الجديد كل 15 ثانية
