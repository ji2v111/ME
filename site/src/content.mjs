// كل نصوص الموقع هنا. عدّل ثم شغّل: node build.mjs
// الأسماء التي فيها | تتمدد عند العلامة (الكشيدة).
export const links = {
  linkedin: 'https://www.linkedin.com/in/ismail-orabi-587443290/',
  github: 'https://github.com/ji2v111',
  email: '', // فارغ = لا يظهر في الموقع
};

// المواقع الفرعية: أضف سطرًا لكل فرع تنشره ليظهر في الصفحة.
// { branch: 'example', en: ['Title', 'One line'], ar: ['العنوان', 'سطر واحد'] }
export const sites = [];

export const order = ['jadwal', 'smart', 'lamsa', 'paper'];

export const text = {
  ar: {
    lang: 'ar', dir: 'rtl', path: '/ar/', other: { href: '/', label: 'English', lang: 'en' },
    title: 'إسماعيل عرابي',
    desc: 'إسماعيل عرابي، طالب علم بيانات في الجامعة الإسلامية بالمدينة المنورة. تحليل أعمال وبيانات، وأدوات، وبحث في تعلم الآلة.',
    skip: 'انتقل إلى المحتوى', navLabel: 'أقسام الموقع',
    nav: [['top', 'الرئيسية'], ['projects', 'المشاريع'], ['experience', 'المسيرة'], ['skills', 'المهارات'], ['contact', 'تواصل']],
    intro: 'أدرس علم البيانات في المدينة المنورة. أحوّل احتياجات الأعمال إلى متطلبات وخرائط ولوحات واضحة، وأبني أدوات يستخدمها الناس، وأبحث في تعلم الآلة.',
    heads: { projects: 'المش|اريع', experience: 'المس|يرة', skills: 'المه|ارات', contact: 'تواص|ل' },
    more: 'التفاصيل', close: 'إغلاق', next: 'المشروع التالي', visit: 'افتح الموقع', code: 'الكود على GitHub',
    projects: {
      jadwal: {
        name: 'جدول', when: 'ديسمبر 2026',
        line: 'يرتّب لطلاب الجامعة الإسلامية أفضل جدول بلا تعارض، حسب ما يهمّ كل طالب.',
        stat: ['+273', 'من الطلاب استخدموه'],
        body: [
          ['المشكلة', 'لكل مقرر شعب كثيرة، والطالب يجرّبها يدويًا حتى يجد جدولًا يناسبه بلا تعارض.'],
          ['ما يفعله', 'يستورد المقررات من بوابة الجامعة، ويسأل الطالب عما يهمه: أيام أقل، فراغات أقل، ساعات أكثر، خروج مبكر أو دخول متأخر. ثم يعرض أفضل عشرة جداول في نحو ثلاث ثوانٍ، وإن لم يوجد جدول شرح السبب.'],
          ['كيف يبحث', 'خوارزمية Branch and bound تدمج الشعب المتشابهة، وتعمل على جهاز الطالب نفسه. ويمكن حفظ الجدول صورة أو إضافته إلى التقويم.'],
          ['دوري', 'بنيته ونشرته بنفسي.'],
        ],
        link: 'https://jadwalapp.pages.dev',
        alts: ['نتائج جدول: أفضل عشرة جداول مع أيام العطلة والساعات', 'الصفحة الرئيسية لجدول', 'اختيار المقررات والرغبات', 'الجدول المقترح على الجوال'],
      },
      smart: {
        name: 'Smart Shopper', when: 'أبريل 2026',
        line: 'صوّر أي منتج، ويعطيك اسمه وسعره الحالي بلغتك وعملتك.',
        stat: ['الأول', 'في مقرر هندسة البرمجيات'],
        body: [
          ['التقدير', 'المركز الأول في المقرر، واختير من أفضل مشاريع هندسة البرمجيات في الكلية.'],
          ['ما يفعله', 'يتعرّف على المنتج من صورته، ويبحث عن أسعاره الحية، ويرد بلغة المستخدم وعملته.'],
          ['الفكرة الأهم', 'ذاكرة بصرية تحفظ الإجابات السابقة. إن صوّر أحدهم منتجًا سبق أن رآه التطبيق، أعاد الإجابة المحفوظة ولم يدفع ثمن استدعاء جديد للنموذج. من هذه الفكرة بدأ بحثي.'],
          ['الأدوات', 'Python وFastAPI وFG-CLIP وFAISS وGemini.'],
        ],
        link: 'https://github.com/ji2v111/Smart-Shopper', code: true,
        alts: ['تسجيل الدخول في Smart Shopper', 'البحث بصورة المنتج', 'البحث في الوضع الداكن'],
      },
      lamsa: {
        name: 'لمسة', when: '',
        line: 'بطاقة على طاولة المتجر. يلمسها العميل بجواله، فيقيّم المكان أو يرسل ملاحظته للإدارة.',
        stat: ['NFC', 'بلا تطبيق ولا تسجيل'],
        body: [
          ['للعميل', 'يلمس البطاقة، فيختار: تقييم على خرائط Google، أو ملاحظة خاصة تصل إلى الإدارة مشفّرة.'],
          ['للتاجر', 'لوحة تجمع الملاحظات والفروع والبطاقات والاشتراك في مكان واحد.'],
          ['للمناديب', 'بوابة لتسجيل المتاجر في الميدان وتسليم البطاقات.'],
          ['الأدوات', 'Python وFastAPI وPostgreSQL. والواجهة بالعربية والإنجليزية.'],
        ],
        alts: ['ما يراه العميل بعد لمس البطاقة', 'نموذج الملاحظة الخاصة', 'لوحة التاجر ببيانات تجريبية'],
      },
      paper: {
        name: 'البحث', when: 'أكتوبر 2026',
        line: 'كيف يعرف النظام أن هذه الصورة لمنتج سبق أن رآه، فلا يدفع ثمن الإجابة مرتين؟',
        stat: ['SusTAIN 2026', 'قُبلت الورقة وقُدّمت'],
        chart: { t: 'على صور جوال حقيقية', a: 'منتجات متكررة تعرّف عليها', b: 'منتجات جديدة خلطها بغيرها' },
        body: [
          ['العنوان', 'Visual Semantic Caching for AI Cost Reduction in E-Commerce Using Metric Learning and Background Removal'],
          ['دوري', 'الباحث الأول.'],
          ['الطريقة', 'تُحذف خلفية الصورة، ثم يحوّلها نموذج مدرَّب إلى بصمة رقمية، وتُقارن ببصمات المنتجات المحفوظة.'],
          ['النتيجة', 'تعرّف النظام على 71.79% من المنتجات المتكررة في صور الجوال، مع خلط 0.36% فقط. وعلى مجموعة RPC المصوّرة في استوديو تعرّف على 86.01% مع خلط 1.00%.'],
        ],
        alts: [],
      },
    },
    smaller: ['وقبلها', 'Roadmap to Success', 'مشروع مقرر جامعي يرتّب دورات معروفة في أربعة مسارات لطلاب لا يعرفون من أين يبدؤون.', 'https://github.com/ji2v111/Web-Project'],
    now: 'الآن',
    timeline: [
      { t: 'علم البيانات', o: 'الجامعة الإسلامية بالمدينة المنورة', d: 'بكالوريوس. التخرج المتوقع 2028.', w: 'منذ يناير 2024', from: 0, to: 36, c: 'ink', open: true },
      { t: 'محلل بيانات مستقل', o: 'عن بُعد', d: 'أكثر من 40 مجموعة بيانات، و55 لوحة، و20 نظام موارد بشرية على Excel، باستخدام Power Query وPower BI.', w: 'منذ مايو 2024', from: 4, to: 36, c: 'smart', open: true },
      { t: 'متدرب تحليل أعمال', o: 'Nurve Partners', d: 'عملت على مشروع لشركة المياه الوطنية: وثائق متطلبات، وأكثر من 30 خريطة عمليات على Visio وLucidchart وdraw.io.', w: 'يونيو إلى أغسطس 2026', from: 29, to: 32, c: 'paper' },
    ],
    skills: [
      ['البيانات', ['Excel المتقدم', 'Power Query', 'Power BI', 'SQL']],
      ['تحليل الأعمال', ['جمع المتطلبات', 'وثائق BRD', 'رسم خرائط العمليات']],
      ['البرمجة', ['Python', 'SQL', 'FastAPI', 'Git', 'GitHub', 'Cloudflare']],
      ['تعلم الآلة', ['الرؤية الحاسوبية', 'Metric learning', 'CLIP', 'FG-CLIP', 'SigLIP', 'DINOv2', 'FAISS', 'U2-Net', 'Gemini API']],
      ['اللغات', ['العربية (لغتي الأم)', 'الإنجليزية (مستوى مهني)']],
    ],
    sites: 'مواقع أخرى', mail: 'البريد', bye: 'المدينة المنورة',
    nf: ['الصفحة غير موجودة', 'العودة إلى البداية'],
  },
  en: {
    lang: 'en', dir: 'ltr', path: '/', other: { href: '/ar/', label: 'العربية', lang: 'ar' },
    title: 'Ismail Orabi',
    desc: 'Ismail Orabi is a data science student at the Islamic University of Madinah. Business and data analysis, tools people use, and machine learning research.',
    skip: 'Skip to content', navLabel: 'Site sections',
    nav: [['top', 'Home'], ['projects', 'Projects'], ['experience', 'Study &amp; work'], ['skills', 'Skills'], ['contact', 'Contact']],
    intro: 'I study data science in Madinah. I turn business needs into clear requirements, process maps and dashboards, build tools people use, and do research in machine learning.',
    heads: { projects: 'Projects|', experience: 'Study &amp; work|', skills: 'Skills|', contact: 'Contact|' },
    more: 'Details', close: 'Close', next: 'Next project', visit: 'Open the site', code: 'Code on GitHub',
    projects: {
      jadwal: {
        name: 'Jadwal', when: 'December 2026',
        line: 'Builds the best clash-free timetable for students of the Islamic University, around what each one cares about.',
        stat: ['273+', 'students have used it'],
        body: [
          ['The problem', 'Every course has many sections, and students try them by hand until something fits without a clash.'],
          ['What it does', 'It imports courses from the university portal and asks what matters: fewer days, fewer gaps, more hours, an early finish or a late start. It then shows the ten best timetables in about three seconds. If none exists, it explains why.'],
          ['How it searches', 'A branch and bound search that merges similar sections and runs on the student’s own device. A timetable can be saved as an image or added to a calendar.'],
          ['My role', 'I built it and published it myself.'],
        ],
        link: 'https://jadwalapp.pages.dev',
        alts: ['Jadwal results: the ten best timetables with days off and hours', 'Jadwal home page', 'Choosing courses and wishes', 'A suggested timetable on a phone'],
      },
      smart: {
        name: 'Smart Shopper', when: 'April 2026',
        line: 'Photograph any product and get its name and current price, in your language and currency.',
        stat: ['First place', 'in the software engineering course'],
        body: [
          ['Recognition', 'First in the course, and chosen among the best software engineering projects in the college.'],
          ['What it does', 'It recognises a product from its photo, looks up live prices, and answers in the user’s language and currency.'],
          ['The idea that mattered', 'A visual memory of past answers. When someone photographs a product the app has already seen, it returns the saved answer and skips a new paid call to the model. My research grew out of this.'],
          ['Built with', 'Python, FastAPI, FG-CLIP, FAISS and Gemini.'],
        ],
        link: 'https://github.com/ji2v111/Smart-Shopper', code: true,
        alts: ['Smart Shopper sign-in', 'Search with a product photo', 'Search in dark mode'],
      },
      lamsa: {
        name: 'Lamsa', when: '',
        line: 'A card on the shop counter. Customers tap it with their phone to rate the place or send the owner a private note.',
        stat: ['NFC', 'no app, no sign-up'],
        body: [
          ['For customers', 'Tap the card, then choose: a review on Google Maps, or a private note that reaches the owner encrypted.'],
          ['For shop owners', 'One dashboard for notes, branches, cards and the subscription.'],
          ['For field agents', 'A portal to register shops on site and hand over their cards.'],
          ['Built with', 'Python, FastAPI and PostgreSQL. The interface is in Arabic and English.'],
        ],
        alts: ['What a customer sees after tapping the card', 'The private note form', 'The shop owner’s dashboard with sample data'],
      },
      paper: {
        name: 'Research', when: 'October 2026',
        line: 'How can a system tell that it has seen this product before, so the same answer is not paid for twice?',
        stat: ['SusTAIN 2026', 'paper accepted and presented'],
        chart: { t: 'On real phone photos', a: 'Repeat products recognised', b: 'New products confused with others' },
        body: [
          ['Title', 'Visual Semantic Caching for AI Cost Reduction in E-Commerce Using Metric Learning and Background Removal'],
          ['My role', 'First author.'],
          ['Method', 'The background is removed, a trained model turns the photo into a numeric fingerprint, and that is compared with the products already saved.'],
          ['Result', 'It recognised 71.79% of repeat products in phone photos while confusing only 0.36% of new ones. On RPC, a set photographed in a studio, it recognised 86.01% and confused 1.00%.'],
        ],
        alts: [],
      },
    },
    smaller: ['Before these', 'Roadmap to Success', 'A course project that puts well-known courses in order along four paths, for students who do not know where to start.', 'https://github.com/ji2v111/Web-Project'],
    now: 'Now',
    timeline: [
      { t: 'Data Science', o: 'Islamic University of Madinah', d: 'Bachelor’s degree. Expected graduation 2028.', w: 'Since January 2024', from: 0, to: 36, c: 'ink', open: true },
      { t: 'Freelance data analyst', o: 'Remote', d: 'More than 40 datasets, 55 dashboards and 20 HR systems in Excel, using Power Query and Power BI.', w: 'Since May 2024', from: 4, to: 36, c: 'smart', open: true },
      { t: 'Business analyst intern', o: 'Nurve Partners', d: 'Worked on a project for the National Water Company: requirements documents and more than 30 process maps in Visio, Lucidchart and draw.io.', w: 'June to August 2026', from: 29, to: 32, c: 'paper' },
    ],
    skills: [
      ['Data', ['Advanced Excel', 'Power Query', 'Power BI', 'SQL']],
      ['Business analysis', ['Requirements', 'BRDs', 'process mapping']],
      ['Programming', ['Python', 'SQL', 'FastAPI', 'Git', 'GitHub', 'Cloudflare']],
      ['Machine learning', ['Computer vision', 'metric learning', 'CLIP', 'FG-CLIP', 'SigLIP', 'DINOv2', 'FAISS', 'U2-Net', 'Gemini API']],
      ['Languages', ['Arabic (native)', 'English (professional)']],
    ],
    sites: 'Other sites', mail: 'Email', bye: 'Madinah',
    nf: ['That page does not exist', 'Back to the start'],
  },
};
