import type { Language } from '@/lib/i18n'
import type { Project } from '@/lib/projects-data'

const arabicProjectTranslations: Record<
  string,
  {
    title: string
    category: string
    location?: string
    year?: string
    shortDescription: string
    introduction?: string
    collection?: { title: string; description: string }
    sections?: { id: string; title: string; description: string; meta?: string }[]
    images: { title: string; description: string; section?: string }[]
  }
> = {
  'architectural-bim-3d-modeling': {
    title: 'نمذجة معلومات البناء والتصميم ثلاثي الأبعاد',
    category: 'خبرة مهنية',
    location: 'Sharjah Engineering Consultants',
    year: 'مايو 2024 – مايو 2026',
    shortDescription:
      'مجموعة من أعمال النمذجة والإظهار المعماري الاحترافية المطوّرة باستخدام منهجيات نمذجة معلومات البناء. تشمل الأعمال النمذجة ثلاثية الأبعاد وتطوير الواجهات وتنسيق الخامات والإضاءة المعمارية المدمجة وإنتاج عروض بصرية عالية الجودة. تتضمن المجموعة أيضًا دراسة إظهار معماري مدعومة بالذكاء الاصطناعي تستكشف الكتل السكنية المعاصرة والتكوينات الانسيابية للواجهات.',
    sections: [
      {
        id: 'bim',
        title: 'نمذجة الفيلا وإظهارها باستخدام BIM',
        description:
          'فيلا معاصرة تم تطويرها من خلال النمذجة والإظهار المعماري، مع التركيز على تكوين الواجهات وتناسق الخامات والإضاءة المدمجة وتفاصيل المداخل.',
      },
      {
        id: 'ai',
        title: 'إظهار معماري مدعوم بالذكاء الاصطناعي',
        description:
          'دراسة استكشافية لإظهار مبنى سكني يتميز بخطوط الشرفات الانسيابية وطبقات الواجهة والخامات الدافئة والواجهات الزجاجية المعاصرة. تركز الدراسة على تطوير التصور البصري والأجواء المعمارية.',
      },
      {
        id: 'residential-building-bim',
        title: 'النمذجة والتوثيق المعماري لمبنى سكني',
        meta: 'مبنى سكني • نمذجة وتوثيق BIM • الشارقة، الإمارات العربية المتحدة',
        description:
          'مشروع متكامل للنمذجة والتوثيق المعماري باستخدام تقنية BIM لمبنى سكني متعدد الطوابق في الشارقة. يشمل العمل المساقط المعمارية المنسقة، والواجهات، والمقاطع، وتطوير تصميم الواجهة، بالإضافة إلى مناظير BIM ثلاثية الأبعاد توضح تكوين المبنى. يعرض المشروع انتقال المخططات الفنية إلى نموذج معماري متكامل وواضح بصريًا.',
      },
      {
        id: 'high-rise-residential-tower',
        title: 'نمذجة وتوثيق BIM لبرج سكني مرتفع',
        meta: 'برج سكني • نمذجة وتوثيق BIM • حي النهضة، الشارقة، الإمارات العربية المتحدة',
        description:
          'مشروع متكامل للنمذجة والتوثيق المعماري باستخدام تقنية BIM لبرج سكني مرتفع يقع في حي النهضة بمدينة الشارقة. يتألف المبنى من طابق أرضي وستة طوابق لمواقف السيارات وثمانية عشر طابقًا سكنيًا نموذجيًا. يشمل العمل المساقط المعمارية المنسقة، وواجهات البرج، والمقاطع، وتفاصيل الحركة الرأسية، بالإضافة إلى مناظير BIM ثلاثية الأبعاد توضح تطور المبنى من القاعدة وحتى الطوابق السكنية العليا.',
      },
    ],
    images: [
      {
        title: 'الواجهة الرئيسية للفيلا — منظور أمامي',
        description: 'الواجهة الرئيسية للفيلا — منظور أمامي',
        section: 'bim',
      },
      {
        title: 'منظور جانبي — المدخل والمرآب',
        description: 'منظور جانبي — المدخل والمرآب',
        section: 'bim',
      },
      {
        title: 'المدخل الرئيسي وتكوين الواجهة',
        description: 'المدخل الرئيسي وتكوين الواجهة',
        section: 'bim',
      },
      { title: 'الواجهة الخلفية والاتصال بالمساحة الخارجية', description: 'الواجهة الخلفية والاتصال بالمساحة الخارجية', section: 'bim' },
      { title: 'تفاصيل خامات الواجهة والإضاءة', description: 'تفاصيل خامات الواجهة والإضاءة', section: 'bim' },
      { title: 'درجات المدخل والإضاءة المدمجة', description: 'درجات المدخل والإضاءة المدمجة', section: 'bim' },
      { title: 'التفاصيل المعمارية والتقاء الخامات', description: 'التفاصيل المعمارية والتقاء الخامات', section: 'bim' },
      { title: 'مخطط تطوير موقع الفيلا ومعلومات المشروع', description: 'مخطط تطوير موقع الفيلا ومعلومات المشروع', section: 'bim' },
      { title: 'مسقط الطابق الأرضي', description: 'مسقط الطابق الأرضي', section: 'bim' },
      { title: 'مسقط الطابق الأول', description: 'مسقط الطابق الأول', section: 'bim' },
      { title: 'مسقط طابق السطح', description: 'مسقط طابق السطح', section: 'bim' },
      { title: 'مسقط السطح العلوي', description: 'مسقط السطح العلوي', section: 'bim' },
      { title: 'الواجهتان الأمامية والجانبية', description: 'الواجهتان الأمامية والجانبية', section: 'bim' },
      { title: 'الواجهتان الخلفية والجانبية', description: 'الواجهتان الخلفية والجانبية', section: 'bim' },
      { title: 'المقاطع المعمارية والعلاقات بين المستويات', description: 'المقاطع المعمارية والعلاقات بين المستويات', section: 'bim' },
      { title: 'منظور BIM إيزومتري — الواجهتان الأمامية والجانبية', description: 'منظور BIM إيزومتري — الواجهتان الأمامية والجانبية', section: 'bim' },
      { title: 'منظور BIM إيزومتري — الواجهة الخلفية', description: 'منظور BIM إيزومتري — الواجهة الخلفية', section: 'bim' },
      { title: 'منظور BIM إيزومتري — كتلة الفيلا والموقع', description: 'منظور BIM إيزومتري — كتلة الفيلا والموقع', section: 'bim' },
      { title: 'منظور BIM إيزومتري — المدخل الرئيسي والواجهة', description: 'منظور BIM إيزومتري — المدخل الرئيسي والواجهة', section: 'bim' },
      { title: 'مخطط سور الفيلا وواجهاته وتفاصيله', description: 'مخطط سور الفيلا وواجهاته وتفاصيله', section: 'bim' },
      { title: 'التصور السكني الرئيسي — منظور عمراني', description: 'التصور السكني الرئيسي — منظور عمراني', section: 'ai' },
      { title: 'الواجهة الرئيسية — منظور أمامي', description: 'الواجهة الرئيسية — منظور أمامي', section: 'ai' },
      { title: 'تكوين الواجهة والمدخل الرئيسي', description: 'تكوين الواجهة والمدخل الرئيسي', section: 'ai' },
      { title: 'الواجهة السكنية وقت الغروب', description: 'الواجهة السكنية وقت الغروب', section: 'ai' },
      { title: 'منظور مرتفع — الشرفات وعلاقة المبنى بالموقع', description: 'منظور مرتفع — الشرفات وعلاقة المبنى بالموقع', section: 'ai' },
      { title: 'منظور منخفض — خطوط الشرفات المنحنية', description: 'منظور منخفض — خطوط الشرفات المنحنية', section: 'ai' },
      { title: 'تفاصيل الزجاج والخامات والشرفات', description: 'تفاصيل الزجاج والخامات والشرفات', section: 'ai' },
      { title: 'الواجهة المنحنية وطبقات الشرفات', description: 'الواجهة المنحنية وطبقات الشرفات', section: 'ai' },
      { title: 'تفاصيل المدخل والواجهة', description: 'تفاصيل المدخل والواجهة', section: 'ai' },
      { title: 'دراسة خامات الواجهة والشرفات', description: 'دراسة خامات الواجهة والشرفات', section: 'ai' },
      { title: 'العناصر المنحنية ودراسة التفاصيل', description: 'العناصر المنحنية ودراسة التفاصيل', section: 'ai' },
      {
        title: 'تفاصيل الزجاج والتشجير والمدخل',
        description: 'تفاصيل الزجاج والتشجير والمدخل',
        section: 'ai',
      },
      {
        title: 'التصور الخارجي النهائي',
        description: 'التصور الخارجي النهائي للمبنى، ويُظهر التكوين العام للكتلة المعمارية ومعالجة الواجهات والشرفات والخامات.',
        section: 'residential-building-bim',
      },
      {
        title: 'مخطط الطابق الأرضي',
        description: 'مخطط الطابق الأرضي موضحًا تنظيم المدخل والحركة الداخلية وتوزيع الفراغات والخدمات.',
        section: 'residential-building-bim',
      },
      {
        title: 'مخطط الطابق النموذجي',
        description: 'مخطط الطابق النموذجي موضحًا توزيع الوحدات السكنية وعلاقتها بنواة الحركة الرأسية.',
        section: 'residential-building-bim',
      },
      {
        title: 'مخطط الطابق الخامس',
        description: 'مخطط الطابق الخامس ومعالجة الفراغات والتراجعات المعمارية في المستويات العلوية للمبنى.',
        section: 'residential-building-bim',
      },
      {
        title: 'مخطط السطح',
        description: 'مخطط السطح موضحًا عناصر الخدمات والحركة والتكوين النهائي للمستوى العلوي.',
        section: 'residential-building-bim',
      },
      {
        title: 'الواجهة الأمامية',
        description: 'الواجهة الأمامية للمبنى موضحةً توزيع الفتحات والشرفات والإيقاع الرأسي والأفقي لعناصر الواجهة.',
        section: 'residential-building-bim',
      },
      {
        title: 'الواجهة الخلفية',
        description: 'الواجهة الخلفية للمبنى وتفاصيل توزيع الفتحات والعناصر المعمارية على مختلف الطوابق.',
        section: 'residential-building-bim',
      },
      {
        title: 'الواجهة الجانبية',
        description: 'الواجهة الجانبية موضحةً تناسب الكتلة المعمارية والعلاقة بين مستويات المبنى المختلفة.',
        section: 'residential-building-bim',
      },
      {
        title: 'المقطع المعماري A-A',
        description: 'المقطع المعماري A-A موضحًا الارتفاعات الداخلية وعلاقة الطوابق ونظام الحركة الرأسية.',
        section: 'residential-building-bim',
      },
      {
        title: 'المقطع المعماري B-B',
        description: 'المقطع المعماري B-B موضحًا التكوين الداخلي للمبنى والعلاقة بين الفراغات والمستويات المختلفة.',
        section: 'residential-building-bim',
      },
      {
        title: 'منظور BIM ثلاثي الأبعاد',
        description: 'منظور BIM ثلاثي الأبعاد يوضح تنظيم الطوابق والوحدات وعناصر الواجهة ضمن نموذج معماري متكامل.',
        section: 'residential-building-bim',
      },
      {
        title: 'منظور BIM علوي متكامل',
        description: 'منظور BIM علوي متكامل يوضح التكوين الكامل للمبنى وتنسيق عناصره المعمارية من الطابق الأرضي حتى السطح.',
        section: 'residential-building-bim',
      },
      {
        title: 'التصور الخارجي الرئيسي',
        description: 'التصور الخارجي الرئيسي للبرج السكني في حي النهضة بالشارقة، موضحًا التكوين الرأسي للمبنى ومعالجة الواجهات والعلاقة بين القاعدة والطوابق السكنية العليا.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'مخطط الطابق الأرضي',
        description: 'مخطط الطابق الأرضي موضحًا المداخل والفراغات الخدمية ونواة الحركة الرأسية للبرج.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'مخطط طابق مواقف السيارات',
        description: 'مخطط أحد طوابق مواقف السيارات موضحًا مسارات حركة المركبات وتوزيع المواقف والارتباط بنواة البرج.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'مخطط الطابق السكني النموذجي',
        description: 'مخطط الطابق السكني النموذجي موضحًا توزيع الوحدات السكنية وتنظيمها حول نواة الحركة والخدمات.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'مخطط السطح',
        description: 'مخطط السطح موضحًا تنظيم المستوى العلوي والعناصر الخدمية المرتبطة بالبرج.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'الواجهتان الأمامية والخلفية',
        description: 'الواجهتان الأمامية والخلفية للبرج، وتوضحان الإيقاع الرأسي للفتحات والتكوين المعماري للقاعدة والطوابق العليا.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'الواجهتان الجانبيتان',
        description: 'الواجهتان الجانبيتان للبرج موضحتين تناسب الكتلة المرتفعة ومعالجة الواجهات على كامل ارتفاع المبنى.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'المقاطع المعمارية للبرج',
        description: 'مقاطع معمارية للبرج توضح العلاقة بين القاعدة وطوابق المواقف والطوابق السكنية ونواة الحركة الرأسية.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'منظور BIM للطابق الأرضي',
        description: 'منظور BIM ثلاثي الأبعاد للطابق الأرضي، موضحًا توزيع الفراغات والعناصر المعمارية الأساسية.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'منظور BIM لقاعدة البرج',
        description: 'منظور BIM يوضح تكوين قاعدة البرج وتطور النموذج المعماري خلال الطوابق السفلية.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'منظور BIM للطوابق السكنية',
        description: 'منظور BIM متكامل يوضح تنظيم الطوابق السكنية وتكرار الوحدات حول النواة المركزية للبرج.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'نموذج BIM كامل للبرج',
        description: 'نموذج BIM كامل للبرج يوضح التكوين النهائي للمبنى والعلاقة بين القاعدة والكتلة السكنية المرتفعة.',
        section: 'high-rise-residential-tower',
      },
      {
        title: 'المنظور المعماري التقني',
        description: 'منظور معماري تقني للبرج يوضح التكوين النهائي للكتلة والعلاقة بين القاعدة والطوابق المتكررة ضمن نموذج BIM متكامل.',
        section: 'high-rise-residential-tower',
      },
    ],
  },
  'environmental-research-center': {
    title: 'مركز الأبحاث البيئية',
    category: 'مشروع معماري أكاديمي',
    location: 'إعادة توظيف مصنع زجاج قديم',
    year: 'مشروع أكاديمي',
    shortDescription:
      'مشروع لإعادة توظيف مصنع زجاج قديم وتحويله إلى مركز بيئي للبحث والتعليم.',
    introduction:
      'مركز الأبحاث البيئية هو مقترح لإعادة توظيف مصنع زجاج قديم يقع ضمن منطقة صناعية تاريخية. يحافظ المشروع على الهوية الصناعية للمنشأة القائمة، مع إضافة تدخلات معمارية معاصرة وأنظمة مستدامة ومساحات تعليمية ومرافق مخصصة للأبحاث البيئية.',
    sections: [
      {
        id: 'environmental-exhibition',
        title: 'المعرض البيئي',
        description: 'يشكّل المعرض البيئي عنصرًا أساسيًا ضمن مركز الأبحاث. يجمع تصميمه بين مساحات العرض المفتوحة ومسارات الحركة المترابطة والعناصر الإنشائية الشفافة وأنظمة الأسقف المنحنية المميزة. يوفّر المعرض بيئة تفاعلية لعرض الأبحاث البيئية والتقنيات المستدامة والمحتوى التعليمي.',
      },
      {
        id: 'agricultural-research-academy',
        title: 'أكاديمية الأبحاث الزراعية',
        description: 'تُعد أكاديمية الأبحاث الزراعية مكوّنًا تعليميًا وبحثيًا ضمن مركز الأبحاث البيئية. ينظم التصميم المختبرات والمساحات التعليمية والمرافق البحثية والساحات المشتركة حول نظام حركة واضح. تحافظ الأكاديمية على الطابع الصناعي للمجمع المعاد توظيفه، مع إضافة مساحات أكاديمية مرنة وعناصر إنشائية شفافة وإضاءة طبيعية وروابط بصرية بين المستويات المختلفة.',
      },
    ],
    images: [
      { title: 'الهيكل الرئيسي للمعرض — منظور خارجي', description: 'الهيكل الرئيسي للمعرض — منظور خارجي', section: 'environmental-exhibition' },
      { title: 'المدخل الرئيسي وهيكل السقف المنحني', description: 'المدخل الرئيسي وهيكل السقف المنحني', section: 'environmental-exhibition' },
      { title: 'مساحة العرض الداخلية والهيكل الإنشائي للسقف', description: 'مساحة العرض الداخلية والهيكل الإنشائي للسقف', section: 'environmental-exhibition' },
      { title: 'منطقة العرض التفاعلية والحركة العمودية', description: 'منطقة العرض التفاعلية والحركة العمودية', section: 'environmental-exhibition' },
      { title: 'الساحة الداخلية ومسارات الحركة في المعرض', description: 'الساحة الداخلية ومسارات الحركة في المعرض', section: 'environmental-exhibition' },
      { title: 'منظور داخلي عبر مستويات المعرض', description: 'منظور داخلي عبر مستويات المعرض', section: 'environmental-exhibition' },
      { title: 'التكوين العام لكتلة المعرض', description: 'التكوين العام لكتلة المعرض', section: 'environmental-exhibition' },
      { title: 'مبنى المعرض — منظور عام', description: 'مبنى المعرض — منظور عام', section: 'environmental-exhibition' },
      { title: 'النظام الإنشائي وفكرة مسارات الحركة', description: 'النظام الإنشائي وفكرة مسارات الحركة', section: 'environmental-exhibition' },
      { title: 'المسقط الرئيسي وتنظيم مساحات المعرض', description: 'المسقط الرئيسي وتنظيم مساحات المعرض', section: 'environmental-exhibition' },
      { title: 'مسقط المستوى العلوي والتوزيع الفراغي', description: 'مسقط المستوى العلوي والتوزيع الفراغي', section: 'environmental-exhibition' },
      { title: 'علاقة المشروع بالموقع ومخطط الحركة', description: 'علاقة المشروع بالموقع ومخطط الحركة', section: 'environmental-exhibition' },
      { title: 'مقطع عبر قاعات المعرض المنحنية', description: 'مقطع عبر قاعات المعرض المنحنية', section: 'environmental-exhibition' },
      { title: 'مقطع طولي وترابط المستويات', description: 'مقطع طولي وترابط المستويات', section: 'environmental-exhibition' },
      { title: 'الواجهة الرئيسية للمعرض', description: 'الواجهة الرئيسية للمعرض', section: 'environmental-exhibition' },
      { title: 'الواجهة الثانوية وتشكيل السقف', description: 'الواجهة الثانوية وتشكيل السقف', section: 'environmental-exhibition' },
      { title: 'منظور متفجر — التنظيم الفراغي الرئيسي', description: 'منظور متفجر — التنظيم الفراغي الرئيسي', section: 'environmental-exhibition' },
      { title: 'مستويات المعرض وعناصر الحركة', description: 'مستويات المعرض وعناصر الحركة', section: 'environmental-exhibition' },
      { title: 'المكونات الإنشائية والفراغية', description: 'المكونات الإنشائية والفراغية', section: 'environmental-exhibition' },
      { title: 'البلاطات وتنظيم مساحات العرض', description: 'البلاطات وتنظيم مساحات العرض', section: 'environmental-exhibition' },
      { title: 'المنظور المتفجر الكامل لطبقات المشروع', description: 'المنظور المتفجر الكامل لطبقات المشروع', section: 'environmental-exhibition' },
      { title: 'الفراغ الداخلي الرئيسي — الدرج المركزي ومسارات الحركة', description: 'الفراغ الداخلي الرئيسي — الدرج المركزي ومسارات الحركة', section: 'agricultural-research-academy' },
      { title: 'اتصال الساحة والممرات العلوية', description: 'اتصال الساحة والممرات العلوية', section: 'agricultural-research-academy' },
      { title: 'التكوين العام للأكاديمية وهيكل السقف', description: 'التكوين العام للأكاديمية وهيكل السقف', section: 'agricultural-research-academy' },
      { title: 'منظور خارجي وتنظيم الهيكل الإنشائي', description: 'منظور خارجي وتنظيم الهيكل الإنشائي', section: 'agricultural-research-academy' },
      { title: 'منظور المستوى العلوي والترابط البصري', description: 'منظور المستوى العلوي والترابط البصري', section: 'agricultural-research-academy' },
      { title: 'مسقط الطابق الأرضي — المختبرات والساحات المشتركة', description: 'مسقط الطابق الأرضي — المختبرات والساحات المشتركة', section: 'agricultural-research-academy' },
      { title: 'مسقط الطابق العلوي — المساحات التعليمية والبحثية', description: 'مسقط الطابق العلوي — المساحات التعليمية والبحثية', section: 'agricultural-research-academy' },
      { title: 'مقطع طولي والحركة الداخلية', description: 'مقطع طولي والحركة الداخلية', section: 'agricultural-research-academy' },
      { title: 'مقطع عرضي عبر الفراغ المركزي', description: 'مقطع عرضي عبر الفراغ المركزي', section: 'agricultural-research-academy' },
      { title: 'الواجهة الرئيسية للأكاديمية', description: 'الواجهة الرئيسية للأكاديمية', section: 'agricultural-research-academy' },
      { title: 'واجهة طولية واتصال المدخل', description: 'واجهة طولية واتصال المدخل', section: 'agricultural-research-academy' },
      { title: 'واجهة المدخل والتعبير الإنشائي', description: 'واجهة المدخل والتعبير الإنشائي', section: 'agricultural-research-academy' },
      { title: 'الواجهة الثانوية للأكاديمية', description: 'الواجهة الثانوية للأكاديمية', section: 'agricultural-research-academy' },
      { title: 'الواجهة الجانبية وإيقاع الواجهة', description: 'الواجهة الجانبية وإيقاع الواجهة', section: 'agricultural-research-academy' },
      { title: 'التنظيم الفراغي للمستوى الأرضي', description: 'التنظيم الفراغي للمستوى الأرضي', section: 'agricultural-research-academy' },
      { title: 'المساحات الأكاديمية في المستوى العلوي', description: 'المساحات الأكاديمية في المستوى العلوي', section: 'agricultural-research-academy' },
      { title: 'البلاطات والعلاقات الفراغية', description: 'البلاطات والعلاقات الفراغية', section: 'agricultural-research-academy' },
      { title: 'المنظور المتفجر الكامل — الهيكل والسقف والمساحات', description: 'المنظور المتفجر الكامل — الهيكل والسقف والمساحات', section: 'agricultural-research-academy' },
    ],
  },
  'five-star-hotel-design': {
    title: 'تصميم وتخطيط فندق خمس نجوم',
    category: 'تصميم معماري وتنسيق مواقع',
    location: 'أرض الحمّام — القرماني',
    year: 'مشروع ضمن البورتفوليو',
    shortDescription:
      'تصميم فندق خمس نجوم مقترح في أرض الحمّام بمنطقة القرماني، وهي منطقة تتميز بطابعها التاريخي والثقافي. يجمع المشروع بين التصميم المعماري للفندق وتنسيق المساحات الخارجية والتخطيط المتكامل للموقع، بهدف إنشاء وجهة ضيافة راقية. يوازن التصميم بين التفاصيل الكلاسيكية للواجهات والمتطلبات الوظيفية الحديثة، بينما تعزز الحدائق والممرات ومناطق الجلوس والعناصر المائية تجربة الزوار وترابط المبنى مع محيطه.',
    images: [
      {
        title: 'الواجهة الرئيسية ومدخل الفندق',
        description: 'الواجهة الرئيسية ومدخل الفندق',
        section: 'التصميم المعماري للفندق',
      },
      {
        title: 'منظور زاوية وحضور المبنى على الشارع',
        description: 'منظور زاوية وحضور المبنى على الشارع',
        section: 'التصميم المعماري للفندق',
      },
      {
        title: 'واجهة المدخل والساحة الخارجية المنسّقة',
        description: 'واجهة المدخل والساحة الخارجية المنسّقة',
        section: 'التصميم المعماري للفندق',
      },
      {
        title: 'تفاصيل الواجهة والممر الداخلي',
        description: 'تفاصيل الواجهة والممر الداخلي',
        section: 'التصميم المعماري للفندق',
      },
      {
        title: 'المشهد العام لتنسيق الموقع',
        description: 'المشهد العام لتنسيق الموقع',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'الحديقة المركزية ومنطقة التجمع الرئيسية',
        description: 'الحديقة المركزية ومنطقة التجمع الرئيسية',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'منظور مرتفع للساحة والعناصر المائية',
        description: 'منظور مرتفع للساحة والعناصر المائية',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'ممر المشاة والساحة المنسّقة',
        description: 'ممر المشاة والساحة المنسّقة',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'الممر المقنطر ومدخل الحديقة',
        description: 'الممر المقنطر ومدخل الحديقة',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'منظر الحديقة عبر القوس الرئيسي',
        description: 'منظر الحديقة عبر القوس الرئيسي',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'الرواق المغطى وحركة المشاة',
        description: 'الرواق المغطى وحركة المشاة',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'إطلالة المساحات الخضراء عبر الأقواس',
        description: 'إطلالة المساحات الخضراء عبر الأقواس',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'الساحة ومناطق الجلوس والعناصر المائية',
        description: 'الساحة ومناطق الجلوس والعناصر المائية',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'منظور علوي — تنسيق الموقع وتنظيم المساحات',
        description: 'منظور علوي — تنسيق الموقع وتنظيم المساحات',
        section: 'تنسيق الموقع والمساحات الخارجية',
      },
      {
        title: 'التكوين العام للكتل المعمارية وعلاقتها بالموقع',
        description: 'التكوين العام للكتل المعمارية وعلاقتها بالموقع',
        section: 'تطوير الفكرة التصميمية',
      },
      {
        title: 'تطوير الكتل التصورية وتشكيل الساحة',
        description: 'تطوير الكتل التصورية وتشكيل الساحة',
        section: 'تطوير الفكرة التصميمية',
      },
    ],
  },
  'commercial-building-facade': {
    title: 'تصميم واجهة مبنى تجاري',
    category: 'عمل حر — تصميم واجهات',
    location: 'واجهة تجارية',
    year: 'Freelance',
    shortDescription:
      'تصميم معاصر لواجهة مبنى تجاري يعتمد على تكوين من الكتل البارزة والتشطيبات ذات الألوان الدافئة والفتحات الزجاجية المؤطرة والإضاءة المدمجة بعناية. يمنح التصميم المبنى حضورًا واضحًا على الشارع، مع الحفاظ على الشفافية البصرية وتوازن النسب وارتباط مرحّب مع المحيط العمراني.',
    images: [
      {
        title: 'الواجهة الرئيسية — منظور أمامي',
        description: 'الواجهة الرئيسية — منظور أمامي',
      },
      {
        title: 'منظور جانبي — المبنى وعلاقته بالمحيط العمراني',
        description: 'منظور جانبي — المبنى وعلاقته بالمحيط العمراني',
      },
      {
        title: 'منظور زاوي — الكتل وتفاصيل الواجهة',
        description: 'منظور زاوي — الكتل وتفاصيل الواجهة',
      },
    ],
  },
  'apartment-building-facade': {
    title: 'تصميم وتنفيذ واجهة مبنى سكني في حي الزاهرة – دمشق',
    category: 'تصميم واجهات وتنفيذ',
    location: 'حي الزاهرة، دمشق',
    year: 'تصميم وتنفيذ',
    shortDescription:
      'مشروع تصميم وتنفيذ واجهة مبنى سكني في حي الزاهرة بمدينة دمشق، يجمع بين المعالجة المعمارية المعاصرة والتفاصيل العملية القابلة للتنفيذ. شمل العمل تطوير التكوين البصري للواجهة، واختيار الخامات والألوان، ومتابعة ترجمة التصميم إلى واقع أثناء مراحل التنفيذ.',
    images: [
      {
        title: 'التصور النهائي للواجهة الأمامية',
        description: 'التصور النهائي للواجهة الأمامية، ويُظهر التكوين المعماري المقترح وتوزيع الشرفات والخامات والألوان.',
      },
      {
        title: 'الواجهة الأمامية خلال التنفيذ',
        description: 'الواجهة الأمامية للمبنى خلال مرحلة التنفيذ، وتُظهر تطبيق العناصر المعمارية والخامات وفق التصميم المقترح.',
      },
      {
        title: 'منظور جانبي للتصميم النهائي',
        description: 'منظور جانبي للتصميم النهائي يوضح علاقة الواجهة بالمحيط العمراني وتكامل الكتل المعمارية من زاوية الشارع.',
      },
      {
        title: 'لقطة جانبية أثناء التنفيذ',
        description: 'لقطة جانبية للمبنى أثناء التنفيذ، توثق تقدم أعمال الواجهة ومطابقتها للتصور المعماري المقترح.',
      },
    ],
  },
  'living-salon-decor': {
    title: 'تصميم داخلي لغرفة معيشة',
    category: 'عمل حر — تصميم داخلي',
    location: 'تصميم داخلي',
    year: 'Freelance',
    shortDescription:
      'تصميم داخلي معاصر لغرفة معيشة يوازن بين الأناقة والراحة والدفء البصري. تجمع المساحة بين الألواح الخشبية الطبيعية والجدار الرخامي المميز والأثاث الراقي واللمسات المعدنية والإضاءة النحتية. يوفّر توزيع الأثاث منطقة اجتماعية مريحة ومرحبة، مع الحفاظ على سهولة الحركة وهوية بصرية متناسقة.',
    images: [
      {
        title: 'المنظور الرئيسي — التصميم الداخلي المعاصر لغرفة المعيشة',
        description: 'المنظور الرئيسي — التصميم الداخلي المعاصر لغرفة المعيشة',
      },
      {
        title: 'تفاصيل الأثاث والخامات والعناصر الزخرفية',
        description: 'تفاصيل الأثاث والخامات والعناصر الزخرفية',
      },
      {
        title: 'منظور علوي — توزيع الأثاث وتنظيم المساحة',
        description: 'منظور علوي — توزيع الأثاث وتنظيم المساحة',
      },
    ],
  },
  'nursery-room-decor': {
    title: 'تصميم داخلي لحضانة أطفال',
    category: 'عمل حر — تصميم داخلي',
    location: 'تصميم داخلي لحضانة أطفال',
    year: 'Freelance',
    shortDescription:
      'تصميم داخلي دافئ ومرح لحضانة أطفال، يعتمد على الأشكال الانسيابية والأثاث المصمم خصيصًا والإضاءة المتكاملة ومناطق النشاط المناسبة للأطفال. يوفّر التصميم بيئة آمنة ومريحة ومحفزة تشجع على اللعب والإبداع والتفاعل.',
    images: [
      {
        title: 'منطقة اللعب والجلوس — منظور داخلي واسع',
        description: 'منطقة اللعب والجلوس — منظور داخلي واسع',
      },
      {
        title: 'الأثاث المصمم خصيصًا ومنطقة الترفيه',
        description: 'الأثاث المصمم خصيصًا ومنطقة الترفيه',
      },
      {
        title: 'المنظور الرئيسي — التصميم الداخلي للحضانة',
        description: 'المنظور الرئيسي — التصميم الداخلي للحضانة',
      },
      {
        title: 'ركن القراءة وجلسات مناسبة للأطفال',
        description: 'ركن القراءة وجلسات مناسبة للأطفال',
      },
      {
        title: 'تفاصيل وحدات التخزين المدمجة ومنطقة اللعب',
        description: 'تفاصيل وحدات التخزين المدمجة ومنطقة اللعب',
      },
    ],
  },
}

export function localizeProject(project: Project, language: Language): Project {
  if (language === 'en') return project

  const translated = arabicProjectTranslations[project.slug]
  if (!translated) return project

  return {
    ...project,
    title: translated.title,
    category: translated.category,
    location: translated.location ?? project.location,
    year: translated.year ?? project.year,
    shortDescription: translated.shortDescription,
    introduction: translated.introduction ?? project.introduction,
    collection: project.collection
      ? {
          ...project.collection,
          ...translated.collection,
        }
      : undefined,
    sections: project.sections?.map((section) => {
      const localizedSection = translated.sections?.find((item) => item.id === section.id)
      return localizedSection ? { ...section, ...localizedSection } : section
    }),
    images: project.images.map((image, index) => ({
      ...image,
      title: translated.images[index]?.title ?? image.title,
      description: translated.images[index]?.description ?? image.description,
      section: translated.images[index]?.section ?? image.section,
    })),
    nextProject: project.nextProject
      ? {
          ...project.nextProject,
          title:
            arabicProjectTranslations[project.nextProject.slug]?.title ?? project.nextProject.title,
          category:
            arabicProjectTranslations[project.nextProject.slug]?.category ?? project.nextProject.category,
        }
      : null,
  }
}
