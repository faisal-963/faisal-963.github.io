// Everything the site says, in both languages. Edit this file, then run `npm run build`.

export const site = {
    url: 'https://faisal-963.github.io',
    email: 'faisal.ghazi.s15@gmail.com',
    linkedin: 'https://www.linkedin.com/in/faisal-al-atasi-413907227/',
    github: 'https://github.com/faisal-963',
    whatsapp: '963980979521',
    phone: '+963 980 979 521',
    cv: 'Faisal_Al-Atasi_Software_Engineer_CV.pdf',
};

// Set `published` to true once the repository is public: until then no dead "Source code" link is shown.
export const repos = {
    inventory: { name: 'inventory-accounting-api', published: true },
    hr: { name: 'hr-payroll', published: true },
    crm: { name: 'sales-crm', published: true },
    cutting: { name: 'linear-cutting-optimizer', published: true },
};

// Width and height of src/images/<id>.jpg, so the page keeps the space free while a picture loads.
export const shots = { inventory: [1286, 864], hr: [1280, 800], crm: [1280, 800], cutting: [1440, 1000] };

export const languages = {
    en: {
        dir: 'ltr',
        path: '',
        title: 'Faisal Al-Atasi | Software Engineer, ERP & Business Systems',
        description: 'Software engineer building ERP and business systems that are accurate, fast and easy to use: inventory, accounting, payroll, sales and production.',
        skip: 'Skip to content',
        other: { code: 'ar', label: 'العربية' },
        theme: 'Switch between light and dark',
        nav: { work: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
        hero: {
            name: 'Software Engineer | ERP & Business Systems',
            headline: 'Business systems that are accurate, fast and easy to use.',
            intro: 'I am a software engineer who builds ERP and business systems: stock, accounting, payroll, sales and production planning. People work in these systems all day, so I keep every task short, every page quick and every number right.',
            email: 'Email me',
            cv: 'Download CV (PDF)',
        },
        bar: {
            caption: 'Four projects, cut from one bar',
            offcut: 'Room for the next one',
        },
        work: {
            title: 'Projects',
            intro: 'My company work is private, so I built these to show how I think. Each one is written from scratch with fictional data, and has tests and documentation.',
            hard: 'The hard part',
            source: 'Source code',
            items: [
                {
                    id: 'inventory', short: 'Inventory', name: 'Inventory & Accounting',
                    summary: 'Warehouse stock and double-entry bookkeeping in one system: receipts, issues, transfers, stock counts, a chart of accounts and reports.',
                    hard: 'Stock value and the ledger must never disagree. Each issue uses up the oldest batches first (FIFO) and posts its journal entry in the same database transaction, so the Inventory account always equals the value on the shelves.',
                    points: ['Exact cost of every issue, traceable to the original receipts', 'Four roles with hierarchical permissions, enforced on every route', 'Movements are never edited: mistakes are corrected with a new entry', 'Products are found as you type, just as quickly among thousands'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'MySQL', 'PHPUnit', 'Docker'],
                    alt: 'Stock movement screen: an issue of 15 units consumes two batches at different costs and shows the journal entry it posted.',
                },
                {
                    id: 'hr', short: 'HR & Payroll', name: 'HR & Payroll',
                    summary: 'Fingerprint files go in and payslips come out. In between: employees, documents, recruitment, shifts, leave, overtime and salary advances.',
                    hard: 'A small mistake in attendance becomes a wrong salary. Every rule is a small calculation tested on its own, amounts are whole cents, and once a month is closed nothing it was built on can change.',
                    points: ['Reads fingerprint files in different formats, and shows what is in them before saving', 'Night shifts, flexible hours and steps for lateness', 'Requests go to the right manager by themselves, following the structure', 'Employees see their own attendance, leave balance and PDF payslips'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'mPDF', 'PHPUnit', 'Docker'],
                    alt: 'Attendance of all employees in one month as a grid: present, late, absent and on leave.',
                },
                {
                    id: 'crm', short: 'Sales CRM', name: 'Sales CRM',
                    summary: 'Clients, pipeline, follow-ups and quotes for any line of work. Stages, types and fields are set up on screen, without code.',
                    hard: 'A rep must not see another rep’s clients, or even learn that they exist. One ownership rule decides access for every list, page and id sent to the API, and a test matrix checks each role against each endpoint.',
                    points: ['Ready-made setups for real estate, clinics, contracting, training and agencies', 'Drag-and-drop pipeline with a full history of every deal', 'Quotes with discount limits per role and manager approval', 'Handing over a client moves the open work and keeps past sales credited'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'mPDF', 'PHPUnit', 'Docker'],
                    alt: 'Sales pipeline as a board with deals in columns from new to won.',
                },
                {
                    id: 'cutting', short: 'Cutting', name: 'Linear Cutting Optimizer',
                    summary: 'Plans how to cut PVC, aluminium, timber or steel lengths with as little waste as possible. The bar above is its idea in miniature.',
                    hard: 'A perfect cutting plan is too slow to compute for real jobs. The app runs two heuristics, accounts for saw width, end trim and leftovers already in stock, and keeps the plan with fewer bars and less waste.',
                    points: ['Core algorithm in plain PHP, tested without the framework', 'Leftovers in stock are used before a new bar is opened', 'Every bar drawn to scale, ready for the workshop', 'Paste the cut list from Excel, undo any change, and find your work again after a refresh'],
                    stack: ['Laravel 13', 'Vue 3', 'Strategy pattern', 'PHPUnit', 'Docker'],
                    alt: 'Cutting plan with every bar drawn to scale: pieces, saw cuts, reusable leftovers and scrap.',
                },
            ],
        },
        experience: {
            title: 'Experience',
            role: 'Backend Developer',
            company: 'Bayer-Solution',
            companyNote: 'Software division of SYRIAN UPVC WORKS',
            period: '2024 – present',
            place: 'Egypt, then remote from Syria',
            points: [
                'Build and maintain a client company’s ERP: HR and payroll, sales, accounting and inventory.',
                'Batch-based stock with FIFO costing, connected to a hierarchical chart of accounts and automatic postings.',
                'Secure REST APIs for Vue.js frontends, with tenant isolation and role-based permissions.',
                'Payments with Stripe, QNB and e-wallets, real-time notifications, WhatsApp and SMS, and faster reports through better queries and indexes.',
            ],
            education: 'Bachelor’s degree in Computer Science, 2024',
            school: 'Higher Institute for Computer Science and Information Systems, 6th of October City, Egypt',
        },
        skills: {
            title: 'Skills',
            groups: [
                ['Backend', 'PHP, Laravel, REST APIs, Eloquent, service classes, dependency injection'],
                ['Data', 'MySQL, relational design, indexing, query optimization, transactions'],
                ['Security', 'Sanctum tokens, role-based access control, multi-tenancy'],
                ['Frontend', 'JavaScript, Vue.js, Blade, HTML, CSS, Bootstrap, basic React'],
                ['Delivery', 'Git, GitHub Actions, Docker, SSH, PHPUnit (basic), API testing'],
                ['Always learning', 'I pick the right tool for the job, and if it is new to me, I learn it.'],
            ],
        },
        contact: {
            title: 'Contact',
            text: 'Have an ERP to build, or one that needs fixing? Write to me in English or Arabic.',
            email: 'Email', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', github: 'GitHub', cv: 'CV (PDF)',
        },
        footer: 'Built by hand: no framework, no tracking.',
    },

    ar: {
        dir: 'rtl',
        path: 'ar/',
        title: 'فيصل الأتاسي | مهندس برمجيات، أنظمة ERP والأعمال',
        description: 'مهندس برمجيات يبني أنظمة ERP وأنظمة أعمال دقيقة وسريعة وسهلة الاستخدام: المخزون والمحاسبة والرواتب والمبيعات والإنتاج.',
        skip: 'انتقل إلى المحتوى',
        other: { code: 'en', label: 'English' },
        theme: 'التبديل بين الوضع الفاتح والداكن',
        nav: { work: 'المشاريع', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' },
        hero: {
            name: 'فيصل الأتاسي، مهندس برمجيات | أنظمة ERP والأعمال',
            headline: 'أنظمة أعمال دقيقة وسريعة، سهلة على من يستخدمها.',
            intro: 'أنا مهندس برمجيات أبني أنظمة ERP وأنظمة الأعمال: المخزون والمحاسبة والرواتب والمبيعات وتخطيط الإنتاج. يعمل الناس على هذه الأنظمة طوال يومهم، لذلك أحرص على أن تكون كل مهمة قصيرة، وكل صفحة سريعة، وكل رقم صحيحاً.',
            email: 'راسلني',
            cv: 'تنزيل السيرة الذاتية (PDF)',
        },
        bar: {
            caption: 'أربعة مشاريع من بروفيل واحد',
            offcut: 'مكان للمشروع القادم',
        },
        work: {
            title: 'المشاريع',
            intro: 'عملي في الشركة خاص ولا يمكن نشره، لذلك بنيت هذه المشاريع لأبيّن طريقة تفكيري. كُتب كل منها من الصفر ببيانات وهمية، ومعه اختبارات وتوثيق.',
            hard: 'الجزء الصعب',
            source: 'الكود المصدري',
            items: [
                {
                    id: 'inventory', short: 'المخزون', name: 'المخزون والمحاسبة',
                    summary: 'مخزون المستودعات والقيد المزدوج في نظام واحد: استلام وصرف وتحويل وجرد، مع شجرة حسابات وتقارير.',
                    hard: 'يجب ألا تختلف قيمة المخزون عن دفتر الأستاذ أبداً. كل عملية صرف تستهلك أقدم الدفعات أولاً (FIFO) وتسجّل قيدها المحاسبي في معاملة قاعدة البيانات نفسها، فيبقى رصيد حساب المخزون مساوياً لقيمة البضاعة على الرفوف.',
                    points: ['تكلفة دقيقة لكل عملية صرف يمكن تتبعها إلى فواتير الاستلام', 'أربعة أدوار بصلاحيات هرمية مطبّقة على كل مسار', 'الحركات لا تُعدَّل: يُصحَّح الخطأ بقيد جديد', 'البحث عن المنتج أثناء الكتابة، بالسرعة نفسها بين آلاف المنتجات'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'MySQL', 'PHPUnit', 'Docker'],
                    alt: 'شاشة حركات المخزون: صرف 15 وحدة من دفعتين بتكلفتين مختلفتين مع القيد المحاسبي الناتج.',
                },
                {
                    id: 'hr', short: 'الموارد البشرية', name: 'الموارد البشرية والرواتب',
                    summary: 'تدخل ملفات البصمة وتخرج قسائم الرواتب. وبينهما: الموظفون والوثائق والتوظيف والورديات والإجازات والعمل الإضافي والسلف.',
                    hard: 'خطأ صغير في الدوام يصبح راتباً خاطئاً. لذلك كل قاعدة عملية حسابية صغيرة لها اختباراتها، والمبالغ محسوبة بأصغر وحدة نقدية، وبعد إغلاق الشهر لا يتغير شيء مما بُني عليه.',
                    points: ['يقرأ ملفات البصمة بصيغ مختلفة، ويعرض محتواها قبل الحفظ', 'ورديات ليلية ودوام مرن وشرائح للتأخير', 'تصل الطلبات إلى المدير المناسب تلقائياً حسب الهيكل التنظيمي', 'يرى الموظف دوامه ورصيد إجازاته وقسائم راتبه بصيغة PDF'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'mPDF', 'PHPUnit', 'Docker'],
                    alt: 'دوام جميع الموظفين في شهر واحد على شكل شبكة: حاضر ومتأخر وغائب وفي إجازة.',
                },
                {
                    id: 'crm', short: 'إدارة المبيعات', name: 'إدارة المبيعات CRM',
                    summary: 'عملاء وصفقات ومتابعات وعروض أسعار لأي مجال عمل. تُضبط المراحل والأنواع والحقول من الشاشة دون كود.',
                    hard: 'يجب ألا يرى المندوب عملاء مندوب آخر، ولا أن يعرف بوجودهم أصلاً. قاعدة ملكية واحدة تحدد الوصول إلى كل قائمة وصفحة ورقم يُرسل إلى الـ API، ومصفوفة اختبارات تفحص كل دور مع كل مسار.',
                    points: ['إعدادات جاهزة للعقارات والعيادات والمقاولات والتدريب والوكالات', 'لوحة صفقات بالسحب والإفلات مع سجل كامل لكل صفقة', 'عروض أسعار بحدود خصم لكل دور وموافقة المدير', 'تسليم العميل ينقل العمل المفتوح ويحفظ المبيعات السابقة لصاحبها'],
                    stack: ['Laravel 13', 'Vue 3', 'Sanctum', 'mPDF', 'PHPUnit', 'Docker'],
                    alt: 'لوحة مراحل البيع وفيها الصفقات موزعة على أعمدة من الجديدة إلى الرابحة.',
                },
                {
                    id: 'cutting', short: 'التقطيع', name: 'تحسين تقطيع الأطوال',
                    summary: 'يخطط لتقطيع أطوال الـ PVC والألمنيوم والخشب والحديد بأقل هدر ممكن. البروفيل المرسوم في الأعلى هو فكرته مصغّرة.',
                    hard: 'حساب خطة التقطيع المثالية بطيء جداً في الطلبات الحقيقية. يشغّل التطبيق خوارزميتين تقريبيتين، ويحسب عرض المنشار وقص الأطراف والبواقي الموجودة في المستودع، ثم يختار الخطة ذات البروفيلات الأقل والهدر الأقل.',
                    points: ['الخوارزمية مكتوبة بلغة PHP وحدها ومختبرة دون إطار العمل', 'تُستعمل البواقي قبل فتح بروفيل جديد', 'كل بروفيل مرسوم بمقياس صحيح وجاهز للورشة', 'الصق قائمة القطع من Excel، وتراجع عن أي تعديل، ويبقى عملك محفوظاً بعد تحديث الصفحة'],
                    stack: ['Laravel 13', 'Vue 3', 'Strategy pattern', 'PHPUnit', 'Docker'],
                    alt: 'خطة تقطيع مرسومة بمقياس صحيح: القطع وعرض المنشار والبواقي الصالحة والهدر.',
                },
            ],
        },
        experience: {
            title: 'الخبرة',
            role: 'مطوّر Backend',
            company: 'Bayer-Solution',
            companyNote: 'قسم البرمجيات في SYRIAN UPVC WORKS',
            period: '2024 – حتى الآن',
            place: 'مصر، ثم عن بُعد من سوريا',
            points: [
                'بناء وصيانة نظام ERP لشركة عميلة: الموارد البشرية والرواتب والمبيعات والمحاسبة والمخزون.',
                'مخزون بالدفعات وتكلفة FIFO، مرتبط بشجرة حسابات هرمية وقيود تلقائية.',
                'واجهات REST آمنة لتطبيقات Vue.js، مع عزل بيانات كل شركة وصلاحيات حسب الدور.',
                'الدفع عبر Stripe وQNB والمحافظ الإلكترونية، وإشعارات فورية ورسائل واتساب وSMS، وتسريع التقارير بتحسين الاستعلامات والفهارس.',
            ],
            education: 'بكالوريوس في علوم الحاسوب، 2024',
            school: 'المعهد العالي لعلوم الحاسب ونظم المعلومات، مدينة السادس من أكتوبر، مصر',
        },
        skills: {
            title: 'المهارات',
            groups: [
                ['الخادم', 'PHP وLaravel وREST APIs وEloquent وService Classes وDependency Injection'],
                ['البيانات', 'MySQL وتصميم قواعد البيانات والفهارس وتحسين الاستعلامات والمعاملات'],
                ['الأمان', 'Sanctum والصلاحيات حسب الدور وتعدد الشركات (Multi-tenancy)'],
                ['الواجهات', 'JavaScript وVue.js وBlade وHTML وCSS وBootstrap وأساسيات React'],
                ['التسليم', 'Git وGitHub Actions وDocker وSSH وأساسيات PHPUnit واختبار الـ APIs'],
                ['التعلّم', 'جزء من عملي: أختار الأداة المناسبة للمشروع، وإذا كانت جديدة عليّ أتعلّمها.'],
            ],
        },
        contact: {
            title: 'تواصل',
            text: 'لديك نظام ERP تريد بناءه، أو نظام يحتاج إلى إصلاح؟ راسلني بالعربية أو الإنكليزية.',
            email: 'البريد الإلكتروني', whatsapp: 'واتساب', linkedin: 'LinkedIn', github: 'GitHub', cv: 'السيرة الذاتية (PDF)',
        },
        footer: 'مبني يدوياً دون إطار عمل ودون تتبّع.',
    },
};
