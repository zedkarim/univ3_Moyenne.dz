// بيانات التطبيق الكاملة
const appData = {
    currentYear: null,
    currentBranch: null,
    currentSemester: null,
    currentSpecialization: null,
    grades: {},
    
    years: [
        { id: 1, name: 'السنة الأولى', code: 'Y1', isCommon: true },
        { id: 2, name: 'السنة الثانية', code: 'Y2', isCommon: false },
        { id: 3, name: 'السنة الثالثة', code: 'Y3', isCommon: false }
    ],
    
    branches: [
        { id: 1, name: 'جذع مشترك', code: 'COM' },
        { id: 2, name: 'علوم التسيير', code: 'MNG' },
        { id: 3, name: 'مالية ومحاسبة', code: 'FIN' },
        { id: 4, name: 'العلوم الاقتصادية', code: 'ECO' },
        { id: 5, name: 'العلوم التجارية', code: 'TRD' }
    ],

    specializations: {
        'MNG': [
            { id: 1, name: 'إدارة أعمال', code: 'MNG1' },
            { id: 2, name: 'إدارة إلكترونية', code: 'MNG2' },
            { id: 3, name: 'إدارة الموارد البشرية', code: 'MNG3' },
            { id: 4, name: 'إدارة مالية', code: 'MNG4' }
        ],
        'FIN': [
            { id: 1, name: 'تكنولوجيا مالية', code: 'FIN1' },
            { id: 2, name: 'مالية', code: 'FIN2' },
            { id: 3, name: 'محاسبة', code: 'FIN3' }
        ],
        'TRD': [
            { id: 1, name: 'التسويق', code: 'TRD1' },
            { id: 2, name: 'مالية وتجارة دولية', code: 'TRD2' }
        ],
        'ECO': [
            { id: 1, name: 'اقتصاد رقمي', code: 'ECO1' },
            { id: 2, name: 'اقتصاد كمي', code: 'ECO2' },
            { id: 3, name: 'اقتصاد نقدي ومالي', code: 'ECO3' },
            { id: 4, name: 'اقتصاد وتسيير المؤسسة', code: 'ECO4' },
        ]
    },

    modules: {
        /* ========== السنة الأولى - جذع مشترك ========== */
        'Y1_COM_S1': [
            {name: "إحصاء", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد جزئي", coeff: 3, hasTD: true, examPercent: 60},
            {name: "محاسبة مالية", coeff: 3, hasTD: true, examPercent: 60},
            {name: "رياضيات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة إنجليزية", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مدخل اقتصاد", coeff: 3, hasTD: true, examPercent: 60},
            {name: "مدخل قانون", coeff: 1, hasTD: false, examPercent: 100},
            {name: "علم اجتماع المنظمات", coeff: 1, hasTD: false, examPercent: 100}
        ],
        'Y1_COM_S2': [
            {name: "إحصاء 2", coeff: 3, hasTD: true, examPercent: 60},
            {name: "إعلام آلي", coeff: 1, hasTD: true, examPercent: 0},
            {name: "اقتصاد المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد جزئي 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "القانون التجاري", coeff: 1, hasTD: false, examPercent: 60},
            {name: "المحاسبة المالية 2", coeff: 3, hasTD: true, examPercent: 60},
            {name: "تاريخ الفكر اقتصادي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الرياضيات 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اللغة انجليزية 2", coeff: 1, hasTD: true, examPercent: 0}
        ],

        /* ========== السنة الثانية - علوم التسيير ========== */
        'Y2_MNG_S3': [
            {name: "إحصاء 3", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد كلي 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد نقدي", coeff: 1, hasTD: false, examPercent: 100},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المالية العامة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "محاسبة التسيير", coeff: 3, hasTD: true, examPercent: 60},
            {name: "مدخل إدارة الأعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إعلام آلي 2", coeff: 1, hasTD: true, examPercent: 0}
        ],
        'Y2_MNG_S4': [
            {name: "بحوث العمليات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إحصاء 4", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد كلي 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تسيير المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "أخلاقيات الأعمال", coeff: 1, hasTD: false, examPercent: 100},
            {name: "ريادة أعمال", coeff: 1, hasTD: true, examPercent: 0},
            {name: "التسويق", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الفرنسية III", coeff: 1, hasTD: false, examPercent: 100},
            {name: "نظم المعلومات الادارية", coeff: 3, hasTD: true, examPercent: 60},
        ],

        /* ========== السنة الثانية - مالية ومحاسبة ========== */
        'Y2_FIN_S3': [
            {name: "إحصاء 3", coeff: 3, hasTD: true, examPercent: 60},
            {name: "إعلام آلي 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "اقتصاد كلي 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد نقدي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المالية العامة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "محاسبة التسيير", coeff: 3, hasTD: true, examPercent: 60},
            {name: "مدخل إدارة الأعمال", coeff: 2, hasTD: false, examPercent: 100},
            {name: "منهجية", coeff: 2, hasTD: true, examPercent: 60},
        ],
        'Y2_FIN_S4': [
            {name: "أخلاقيات الأعمال", coeff: 1, hasTD: false, examPercent: 100},
            {name: "بحوث العمليات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إحصاء 4", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد كلي 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تسيير المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "ريادة أعمال", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الإنجليزية 3", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الفرنسية III", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مالية المؤسسة", coeff: 3, hasTD: true, examPercent: 60},
            {name: "معايير المحاسبة الدولية", coeff: 2, hasTD: true, examPercent: 60},
        ],

        /* ========== السنة الثانية - العلوم الاقتصادية ========== */
        'Y2_ECO_S3': [
            {name: "إحصاء 3", coeff: 3, hasTD: true, examPercent: 60},
            {name: "إعلام آلي 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "اقتصاد كلي 1", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد نقدي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تاريخ الوقائع الاقتصادية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المالية العامة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "منهجية البحث", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مدخل لادارة الاعمال", coeff: 2, hasTD: false, examPercent: 100},
            {name: "محاسبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
        ],
        'Y2_ECO_S4': [
            {name: "اقتصاد كلي 2", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد جزائري", coeff: 2, hasTD: true, examPercent: 60},
            {name: "احصاء 4", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اقتصاد دولي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "أخلاقيات الأعمال", coeff: 1, hasTD: false, examPercent: 100},
            {name: "اساسيات بحوث العمليات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإنجليزية 3", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الفرنسية III", coeff: 1, hasTD: true, examPercent: 0},
            {name: "تسيير مؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "ريادة الاعمال", coeff: 1, hasTD: true, examPercent: 0},
        ],

        /* ========== السنة الثانية - العلوم التجارية ========== */
        'Y2_TRD_S3': [
            {name: "إحصاء 3", coeff: 3, hasTD: true, examPercent: 60},
            {name: "إعلام آلي 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "اساسيات التسويق", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد كلي 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "محاسبة التسيير", coeff: 3, hasTD: true, examPercent: 60},
            {name: "مدخل لادارة الاعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "منهجية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد نقدي", coeff: 1, hasTD: false, examPercent: 100},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
        ],
        'Y2_TRD_S4': [ 
            {name: "أخلاقيات الأعمال", coeff: 1, hasTD: false, examPercent: 100},
            {name: "الإنجليزية 3", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الفرنسية III", coeff: 1, hasTD: true, examPercent: 0},
            {name: "احصاء 4", coeff: 3, hasTD: true, examPercent: 60},
            {name: "اساسيات بحوث العمليات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اساسيات التسويق 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد كلي 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تسيير مؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "ريادة الاعمال", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مالية و تجارة دولية", coeff: 3, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص التسويق ========== */
        'Y3_TRD1_S5': [
            {name: "بحوث التسويق", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات التسويقية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تسويق الخدمات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التسويق الرقمي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "سلوك المستهلك", coeff: 3, hasTD: true, examPercent: 60},
            {name: "قانون المنافسة وحماية المستهلك", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة ", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الاتصالات التسويقية المتكاملة", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_TRD1_S6': [
            {name: "التسويق الدولي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التسويق العملياتي", coeff: 3, hasTD: true, examPercent: 60},
            {name: "التفاوض التعاقدي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "بحوث التسويق 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "برمجيات إحصائية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة (تسويق 2)", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مشروع التخرج (النساني)", coeff: 2, hasTD: false, examPercent: 100},
            {name: "التسويق الاستراتيجي", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص إدارة أعمال ========== */
        'Y3_MNG1_S5': [
            {name: "إدارة الموارد البشرية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة تكنولوجيا المعلومات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات الاستقصاء", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الأعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "هياكل وتنظيم المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة المشاريع", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_MNG1_S6': [
            {name: "إدارة الانتاج والعمليات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة الجودة الشاملة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة سلسلة التوريد", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مراقبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع التخرج ليسانس", coeff: 2, hasTD: false, examPercent: 100},
            {name: "إدارة استراتيجية", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص إدارة إلكترونية ========== */
        'Y3_MNG2_S5': [
            {name: "إدارة تكنولوجيا المعلومات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة قواعد البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الأعمال الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تصميم وإدارة المنصات الرقمية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات الاستقصاء", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون التجارة الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة إنجليزية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "إدارة المشاريع", coeff: 2, hasTD: false, examPercent: 100}
        ],
        'Y3_MNG2_S6': [
            {name: "الإدارة الإلكترونية للموارد البشرية (E-HRM)", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة بالسيورات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الأمن السيبراني", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التجارة الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة إنجليزية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مشروع التخرج ليسانس", coeff: 2, hasTD: false, examPercent: 100},
            {name: "الإدارة الاستراتيجية", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص إدارة الموارد البشرية ========== */
        'Y3_MNG3_S5': [
            {name: "إدارة تكنولوجيات المعلومات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "أسس إدارة الموارد البشرية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الاتصال التنظيمي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة الاستراتيجية للموارد البشرية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة الاستراتيجية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات الاستقصاء", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون العمل", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة", coeff: 1, hasTD: true, examPercent: 0},
            {name: "إدارة المسارات المهنية", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_MNG3_S6': [
            {name: "الإدارة الإلكترونية للموارد البشرية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الصحة والسلامة المهنية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مراقبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع التخرج ليسانس", coeff: 2, hasTD: false, examPercent: 100},
            {name: "هندسة التكوين", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة الاستراتيجية للموارد البشرية", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص إدارة مالية ========== */
        'Y3_MNG4_S5': [
            {name: "إدارة الموارد البشرية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة المالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "النظرية المالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات الاستقصاء", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات الميزانية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الأعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "إدارة المشاريع", coeff: 2, hasTD: false, examPercent: 100}
        ],
        'Y3_MNG4_S6': [
            {name: "إدارة مصادر التمويل", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التدقيق المالي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مراقبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "ادارة المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشر-وع التخرج ليسانس", coeff: 2, hasTD: false, examPercent: 100},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الإدارة الاستراتيجية", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص تكنولوجيا مالية ========== */
        'Y3_FIN1_S5': [
            {name: "برمجيات مالية ومحاسبية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التكنولوجيا المالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون التجارة الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المحاسبة المالية المعمقة 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الهندسة المالية 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة ", coeff: 1, hasTD: true, examPercent: 0},
            {name: "التسيير المالي", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_FIN1_S6': [
            {name: "الشمول المالي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "برامج إلكترونية لإدارة المشاريع", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات بنكية", coeff: 2, hasTD: true, examPercent: 60},
            {name: " 2لغة أجنبية متخصصة", coeff: 1, hasTD: true, examPercent: 0},
            {name: "المحاسبة المالية المعمقة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الهندسة المالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الخوارزميات وتحليل البيانات", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص مالية ========== */
        'Y3_FIN2_S5': [
            {name: "التسيير المالي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقنيات بنكية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "جدارة المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الأعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة", coeff: 1, hasTD: true, examPercent: 0},
            {name: "المحاسبة المالية المعمقة", coeff: 1, hasTD: true, examPercent: 60},
            {name: "مراقبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
            {name: "أسواق مالية", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_FIN2_S6': [
            {name: "المحاسبة المالية المعمقة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "النظرية المالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تجارة ومالية دولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقييم المشاريع", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "التسيير المالي", coeff: 2, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص محاسبة ========== */
        'Y3_FIN3_S5': [
            {name: "تقنيات الاستقصاء", coeff: 2, hasTD: true, examPercent: 60},
            {name: "جدارة المؤسسة 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الشركات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "محاسبة الشركات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المحاسبة المالية المعمقة 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "نظرية المحاسبة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التسيير المالي", coeff: 2, hasTD: true, examPercent: 60}
        ],
        'Y3_FIN3_S6': [
            {name: "تحليل البيانات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تدقيق محاسبي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "جباية المؤسسة 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "محاسبة عمومية", coeff: 2, hasTD: false, examPercent: 100},
            {name: "مراقبة التسيير", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المحاسبة المالية المعمقة 2", coeff: 3, hasTD: true, examPercent: 60}
        ],

        /* ========== السنة الثالثة - تخصص مالية وتجارة دولية ========== */
        'Y3_TRD2_S5': [
            {name: "استراتيجيات الشركات المتعددة الجنسيات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الجغرافيا الاقتصادية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "تقنيات التجارة الدولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون التجارة الدولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "نظريات التجارة الدولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة الأعمال الدولية", coeff: 2, hasTD: true, examPercent: 60}],
        'Y3_TRD2_S6': [
            {name: "التجارة الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التسويق الدولي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "السياسات التجارية الدولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "برمجيات إحصائية 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "مالية دولية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع تخصص ليسانس", coeff: 2, hasTD: false, examPercent: 100},
            {name: "اقتصاد قياسي", coeff: 2, hasTD: true, examPercent: 60}
        ],
        /* ========== السنة الثالثة -اقتصاد رقمي ========== */
        'Y3_ECO1_S5': [
            {name: "الاقتصاد الصناعي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التحول الرقمي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "تكنولوجيا المعلومات	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون التجارة الإلكترونية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الإدارة الرقمية", coeff: 2, hasTD: true, examPercent: 60}],
        'Y3_ECO1_S6': [
            {name: "الاقتصاد الرقمي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد قياسي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التجارة الإلكترونية	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "الذكاء الاقتصادي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تصميم وإدارة المنصات الرقمية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع التخرج ليسانس", coeff: 2, hasTD: true, examPercent: 0},
            {name: "اقتصاد التجارة والخدمات", coeff: 2, hasTD: true, examPercent: 60}],
        'Y3_ECO2_S5': [
            {name: "بحوث العمليات 1	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "برمجيات إحصائية 1", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 2, hasTD: true, examPercent: 0},
            {name: "تحليل السلاسل الزمنية 1	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تقييم المشاريع", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الأعمال", coeff: 2, hasTD: true, examPercent: 60},
            {name: "اقتصاد قياسي 1", coeff: 3, hasTD: true, examPercent: 60}],
        'Y3_ECO2_S6': [
            {name: "بحوث العمليات 2	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "برمجيات إحصائية 2", coeff: 2, hasTD: true, examPercent: 60},
            {name: " 2 تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "تحليل السلاسل الزمنية 2	", coeff: 2, hasTD: true, examPercent: 60},
            {name: "محاسبة وطنية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع التخرج ليسانس", coeff: 2, hasTD: true, examPercent: 0},
            {name: "اقتصاد قياسي 2", coeff: 3, hasTD: true, examPercent: 60}],
        'Y3_ECO3_S5': [
            {name: "التسيير المالي", coeff: 3, hasTD: true, examPercent: 60},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "محاسبة البنوك والتأمينات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "نظريات وسياسات نقدية", coeff: 3, hasTD: true, examPercent: 60},
            {name: "قانون الأعمال", coeff: 1, hasTD: true, examPercent: 60},
            {name: "اقتصاد بنكي", coeff: 3, hasTD: true, examPercent: 60}],
            'Y3_ECO3_S6': [
            {name: "اقتصاد قياسي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "الصيرفة الإسلامية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "النظام المالي والبنكي الجزائري", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "تقنيات وأعمال البنوك", coeff: 2, hasTD: true, examPercent: 60},
            {name: "جباية المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع تخرج ليسانس", coeff: 2, hasTD: true, examPercent: 0},
            {name: "أسواق مالية", coeff: 2, hasTD: true, examPercent: 60}],

        'Y3_ECO4_S5': [
            {name: "إستراتيجية المؤسسة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "المحاسبة الوطنية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "تحليل البيانات ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 1", coeff: 1, hasTD: true, examPercent: 0},
            {name: "رياضيات مالية", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون الشركات", coeff: 2, hasTD: true, examPercent: 60},
            {name: "نظرية المنظمة", coeff: 2, hasTD: true, examPercent: 60},
            {name: "إدارة الإنتاج والعمليات	", coeff: 2, hasTD: true, examPercent: 60},
],
        'Y3_ECO4_S6': [
            {name: "الاقتصاد الصناعي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "االقتصاد القياسي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "التسويق", coeff: 2, hasTD: true, examPercent: 60},
            {name: "لغة أجنبية متخصصة 2", coeff: 1, hasTD: true, examPercent: 0},
            {name: "التسيير المالي", coeff: 2, hasTD: true, examPercent: 60},
            {name: "قانون المنافسة ", coeff: 2, hasTD: true, examPercent: 60},
            {name: "مشروع تخرج ليسانس", coeff: 2, hasTD: true, examPercent: 0},
            {name: "ادارة الموارد البشرية ", coeff: 2, hasTD: true, examPercent: 60}],
    }
};

// ========== الوظائف الرئيسية ==========

// تحميل صفحة مع إمكانية العودة
function loadPage(pageContent, backFunction = null) {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="page">
            ${pageContent}
            ${backFunction ? `<button class="btn btn-back" onclick="${backFunction}">العودة</button>` : ''}
        </div>
    `;
}

// تحميل الصفحة الرئيسية
function loadHomePage() {
    loadPage(`
        <div class="welcome-section">
            <h2>نظام حساب المعدل الفصلي</h2>
            <p>أهلاً بك في النظام الإلكتروني لحساب المعدل الفصلي لكلية العلوم الاقتصادية والتجارية وعلوم التسيير</p>
            <p>جامعة الجزائر 3 - كلية العلوم الاقتصادية</p>
            <button class="btn" onclick="loadYearSelection()">بدء حساب المعدل</button>
        </div>
    `);
}

// تحميل صفحة اختيار السنة
function loadYearSelection() {
    let buttons = appData.years.map(year => `
        <button class="btn" onclick="selectYear(${year.id})">${year.name}</button>
    `).join('');
    
    loadPage(`
        <h2>اختر السنة الدراسية</h2>
        ${buttons}
    `, 'loadHomePage()');
}

// اختيار السنة
function selectYear(yearId) {
    appData.currentYear = appData.years.find(y => y.id === yearId);
    
    if (appData.currentYear.isCommon) {
        loadSemesterSelection();
    } else {
        loadBranchSelection();
    }
}

// تحميل صفحة اختيار الشعبة
function loadBranchSelection() {
    let buttons = appData.branches
        .filter(b => b.id !== 1) // إخفاء الجذع المشترك لغير السنة الأولى
        .map(branch => `
            <button class="btn" onclick="selectBranch(${branch.id})">${branch.name}</button>
        `).join('');
    
    loadPage(`
        <h2>اختر شعبتك</h2>
        ${buttons}
    `, 'loadYearSelection()');
}

// اختيار الشعبة
function selectBranch(branchId) {
    appData.currentBranch = appData.branches.find(b => b.id === branchId);
    
    if (appData.currentYear.id === 3 && appData.specializations[appData.currentBranch.code].length > 0) {
        loadSpecializationSelection();
    } else {
        loadSemesterSelection();
    }
}

// تحميل صفحة اختيار التخصص
function loadSpecializationSelection() {
    const branchCode = appData.currentBranch.code;
    const specializations = appData.specializations[branchCode];
    
    let buttons = specializations.map(spec => `
        <button class="btn" onclick="selectSpecialization(${spec.id})">${spec.name}</button>
    `).join('');
    
    loadPage(`
        <h2>اختر التخصص</h2>
        ${buttons}
    `, 'loadBranchSelection()');
}

// اختيار التخصص
function selectSpecialization(specializationId) {
    const branchCode = appData.currentBranch.code;
    const specialization = appData.specializations[branchCode].find(s => s.id === specializationId);
    appData.currentSpecialization = specialization;
    loadSemesterSelection();
}

// تحميل صفحة اختيار السداسي
function loadSemesterSelection() {
    let semesters;
    
    if (appData.currentYear.id === 3) {
        semesters = [
            {id: 5, name: 'السداسي الخامس'},
            {id: 6, name: 'السداسي السادس'}
        ];
    } else if (appData.currentYear.id === 2) {
        // للسنة الثانية نعرض السداسي الثالث والرابع
        semesters = [
            {id: 3, name: 'السداسي الثالث'},
            {id: 4, name: 'السداسي الرابع'}
        ];
    } else {
        // للسنة الأولى نعرض السداسي الأول والثاني
        semesters = [
            {id: 1, name: 'السداسي الأول'},
            {id: 2, name: 'السداسي الثاني'}
        ];
    }
    
    let buttons = semesters.map(sem => `
        <button class="btn" onclick="selectSemester(${sem.id})">${sem.name}</button>
    `).join('');
    
    let backFunction;
    if (appData.currentYear.id === 3 && appData.specializations[appData.currentBranch.code].length > 0) {
        backFunction = 'loadSpecializationSelection()';
    } else if (appData.currentYear.isCommon) {
        backFunction = 'loadYearSelection()';
    } else {
        backFunction = 'loadBranchSelection()';
    }
    
    loadPage(`
        <h2>اختر السداسي</h2>
        ${buttons}
    `, backFunction);
}
// اختيار السداسي
function selectSemester(semesterId) {
    appData.currentSemester = semesterId;
    loadGradesForm();
}

// تحميل نموذج إدخال الدرجات
function loadGradesForm() {
    const yearCode = appData.currentYear.code;
    const branchCode = appData.currentBranch ? appData.currentBranch.code : 'COM';
    const specializationCode = appData.currentSpecialization ? appData.currentSpecialization.code : '';
    const semesterCode = `S${appData.currentSemester}`;
    
    const key = specializationCode ? 
        `${yearCode}_${specializationCode}_${semesterCode}` :
        `${yearCode}_${branchCode}_${semesterCode}`;
    
    console.log("المفتاح المستخدم:", key);
    
    const modules = appData.modules[key] || [];
    
    // تحديد اسم السداسي بناءً على رقمه
    let semesterName = '';
    switch(appData.currentSemester) {
        case 1:
            semesterName = 'الأول';
            break;
        case 2:
            semesterName = 'الثاني';
            break;
        case 3:
            semesterName = 'الثالث';
            break;
        case 4:
            semesterName = 'الرابع';
            break;
        case 5:
            semesterName = 'الخامس';
            break;
        case 6:
            semesterName = 'السادس';
            break;
        default:
            semesterName = '';
    }
    
    let tableRows = modules.map((module, index) => {
        const showExamInput = module.examPercent !== 0;
        return `
            <tr>
                <td>${module.name} (معامل ${module.coeff})</td>
                ${module.hasTD ? 
                    `<td><input type="number" id="td-${index}" min="0" max="20" step="0.01" placeholder="نقاط الأعمال" oninput="calculateModuleAverage(${index}, ${module.examPercent}, ${module.coeff}, ${module.hasTD})"></td>` : 
                    `<td>-</td>`
                }
                ${showExamInput ? 
                    `<td><input type="number" id="exam-${index}" min="0" max="20" step="0.01" placeholder="نقاط الامتحان" oninput="calculateModuleAverage(${index}, ${module.examPercent}, ${module.coeff}, ${module.hasTD})"></td>` : 
                    `<td>-</td>`
                }
                <td id="module-avg-${index}">-</td>
            </tr>
        `;
    }).join('');
    
    if (modules.length === 0) {
        tableRows = `<tr><td colspan="4">لا توجد مواد مسجلة لهذا السداسي</td></tr>`;
        console.error("لا توجد مواد للسداسي المحدد. المفتاح:", key);
    }
    
    loadPage(`
        <h2>إدخال درجات السداسي ${semesterName}</h2>
        <table>
            <thead>
                <tr>
                    <th>المادة</th>
                    <th>نقاط الأعمال الموجهة</th>
                    <th>نقاط الامتحان</th>
                    <th>معدل المادة</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
        ${modules.length > 0 ? '<button class="btn" onclick="calculateAverage()">حساب المعدل الفصلي</button>' : ''}
        <div id="result" class="result"></div>
    `, 'loadSemesterSelection()');
}

// حساب معدل المادة الواحدة
function calculateModuleAverage(index, examPercent, coeff, hasTD) {
    const avgCell = document.getElementById(`module-avg-${index}`);
    
    if (examPercent === 0) {
        const tdInput = document.getElementById(`td-${index}`);
        const tdGrade = parseFloat(tdInput.value);
        
        if (isNaN(tdGrade)) {
            avgCell.textContent = "-";
            avgCell.className = "";
            return;
        }
        
        avgCell.textContent = tdGrade.toFixed(2);
        avgCell.className = tdGrade >= 10 ? "passed" : "failed";
        return;
    }
    
    const examInput = document.getElementById(`exam-${index}`);
    const examGrade = parseFloat(examInput.value);
    
    if (isNaN(examGrade)) {
        avgCell.textContent = "-";
        avgCell.className = "";
        return;
    }
    
    if (hasTD) {
        const tdInput = document.getElementById(`td-${index}`);
        const tdGrade = parseFloat(tdInput.value);
        
        if (isNaN(tdGrade)) {
            avgCell.textContent = "-";
            avgCell.className = "";
            return;
        }
        
        const finalGrade = (tdGrade * (100 - examPercent) / 100) + 
                          (examGrade * examPercent / 100);
        avgCell.textContent = finalGrade.toFixed(2);
        avgCell.className = finalGrade >= 10 ? "passed" : "failed";
    } else {
        avgCell.textContent = examGrade.toFixed(2);
        avgCell.className = examGrade >= 10 ? "passed" : "failed";
    }
}

// حساب المعدل الفصلي
function calculateAverage() {
    const yearCode = appData.currentYear.code;
    const branchCode = appData.currentBranch ? appData.currentBranch.code : 'COM';
    const specializationCode = appData.currentSpecialization ? appData.currentSpecialization.code : '';
    const semesterCode = `S${appData.currentSemester}`;
    
    const key = specializationCode ? 
        `${yearCode}_${specializationCode}_${semesterCode}` :
        `${yearCode}_${branchCode}_${semesterCode}`;
    
    const modules = appData.modules[key] || [];
    
    let totalPoints = 0;
    let totalCoeff = 0;
    let allValid = true;
    
    modules.forEach((module, index) => {
        if (module.examPercent === 0) {
            const tdInput = document.getElementById(`td-${index}`);
            const tdGrade = parseFloat(tdInput.value);
            
            if (isNaN(tdGrade)) {
                allValid = false;
                tdInput.style.border = "2px solid red";
            } else {
                tdInput.style.border = "1px solid #FFA500";
                totalPoints += tdGrade * module.coeff;
                totalCoeff += module.coeff;
            }
            return;
        }
        
        const examInput = document.getElementById(`exam-${index}`);
        const examGrade = parseFloat(examInput.value);
        
        if (isNaN(examGrade)) {
            allValid = false;
            examInput.style.border = "2px solid red";
        } else {
            examInput.style.border = "1px solid #FFA500";
        }
        
        if (module.hasTD) {
            const tdInput = document.getElementById(`td-${index}`);
            const tdGrade = parseFloat(tdInput.value);
            
            if (isNaN(tdGrade)) {
                allValid = false;
                tdInput.style.border = "2px solid red";
            } else {
                tdInput.style.border = "1px solid #FFA500";
                
                const finalGrade = (tdGrade * (100 - module.examPercent) / 100) + 
                                  (examGrade * module.examPercent / 100);
                totalPoints += finalGrade * module.coeff;
                totalCoeff += module.coeff;
            }
        } else {
            totalPoints += examGrade * module.coeff;
            totalCoeff += module.coeff;
        }
    });
    
    if (!allValid) {
        document.getElementById("result").innerHTML = "الرجاء إدخال جميع الدرجات بشكل صحيح (بين 0 و 20)";
        return;
    }
    
    const average = totalPoints / totalCoeff;
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
        المعدل الفصلي: <strong class="${average >= 10 ? 'passed' : 'failed'}">${average.toFixed(2)}</strong><br>
        ${average >= 10 ? 
            '<span class="success">مبروك! لقد نجحت</span>' : 
            '<span class="fail">عذرًا، لم تحقق المعدل المطلوب</span>'}
    `;
}

// بدء التطبيق عند تحميل الصفحة
window.onload = loadHomePage;