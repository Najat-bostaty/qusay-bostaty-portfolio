export type Language = 'en' | 'ar'

export const siteContent = {
  en: {
    brand: {
      role: 'Architect',
      footerRole: 'Architectural BIM Modeler & 3D Visualizer',
    },
    nav: {
      home: 'Home',
      about: 'About Me',
      services: 'Skills',
      projects: 'Portfolio',
      resume: 'Experience',
      contact: 'Contact',
      downloadCv: 'Resume',
    },
    hero: {
      label: 'Architecture · BIM Modeling · Visualization',
      line1: 'Architectural',
      line2: 'BIM Modeler &',
      accent: '3D Visualizer',
      subtitle:
        'Architecture graduate specializing in BIM modeling, technical documentation, interior design, and architectural visualization, with a focus on precision, clarity, and buildable design solutions.',
      primaryButton: 'View Projects',
      secondaryButton: 'Contact Me',
      portraitAlt: 'Qusay Ghiath Bastaty — Architectural BIM Modeler',
      stats: ['Selected Projects', 'Years of Experience', 'Core Skills', 'Attention to Detail'],
      statValues: ['7', '7+', '8', '100%'],
    },
    about: {
      label: 'About Me',
      headlineBeforePurpose: 'Design with',
      purpose: 'precision.',
      headlineBeforePassion: 'Build with',
      passion: 'purpose.',
      paragraph1:
        'Hello, I’m Qusay Ghiath Bastaty, an architecture graduate with a strong academic foundation and a passion for sustainable design, urban thinking, and contemporary architectural expression.',
      paragraph2:
        'My work brings together technical precision and visual storytelling through BIM modeling, Revit documentation, interior design, and architectural visualization—transforming ideas into coherent, refined, and buildable spaces.',
      signatureName: 'Qusay Ghiath Bastaty',
      role: 'Architectural BIM Modeler & 3D Visualizer',
      sketchAlt: 'Architectural sketch illustration',
      contact: [
        { label: 'Email', value: 'Qousay2022@outlook.com' },
        { label: 'Mobile', value: '0964575610' },
        { label: 'Education', value: 'Bachelor’s Degree\nin Architecture' },
        { label: 'Languages', value: 'Arabic\nEnglish' },
      ],
    },
    services: {
      label: 'Top Skills',
      items: [
        {
          title: 'Project Management',
          description: 'Well-organized coordination of tasks, priorities, and architectural workflow stages.',
        },
        {
          title: 'Design Skills',
          description: 'Concept creation, layout planning, and balanced architectural composition.',
        },
        {
          title: 'Technical Skills',
          description: 'Accurate modeling, documentation, and BIM-driven technical production.',
        },
        {
          title: 'Communication Skills',
          description: 'Clear communication of design ideas, requirements, and technical intent.',
        },
        {
          title: 'Problem-Solving Skills',
          description: 'Practical architectural solutions for modeling, detailing, and design development.',
        },
        {
          title: 'Visualization Skills',
          description: 'Strong visual presentation for interiors, facades, and architectural concepts.',
        },
        {
          title: 'Attention to Detail',
          description: 'High precision in architectural elements, coordination, and final output quality.',
        },
        {
          title: 'Teamwork',
          description: 'Collaborative mindset suited to design teams and BIM production environments.',
        },
      ],
    },
    projects: {
      label: 'Featured Projects',
      viewAll: 'View All Projects',
    },
    tools: {
      label: 'Software Skills',
    },
    cta: {
      label: 'Contact',
      heading: 'Let’s Build',
      accent: 'Together',
      text: 'If you are looking for BIM modeling, Revit support, interior design, or facade visualization, I would be happy to discuss your project.',
      button: 'Chat on WhatsApp',
      imageAlt: 'Architectural sketch composition',
    },
    resume: {
      experienceLabel: 'Experience',
      educationLabel: 'Education',
      experience: [
        {
          period: 'June 2019 – May 2024',
          title: 'Interior Designer - Revit Technician',
          company: 'Freelance',
          desc:
            'Handled freelance interior design and Revit-based technical drafting, supporting concept presentation, modeling, and detailed architectural output.',
        },
        {
          period: 'May 2024 – May 2026',
          title: 'Architectural BIM Modeler',
          company: 'Sharjah Engineering Consultants',
          desc:
            'Developed comprehensive 3D architectural models from 2D drawings using Autodesk Revit, with strong focus on spatial coordination, detailing accuracy, and parametric family development.',
        },
      ],
      education: [
        {
          period: 'March 2018 – August 2023',
          title: 'Bachelor’s Degree, Architecture',
          institution: 'International University for Science and Technology - Syria',
          desc:
            'Academic background in architectural design, sustainable thinking, urban planning, technical drawing, and architectural problem solving.',
        },
      ],
    },
    projectDetail: {
      notFound: 'Project not found.',
      back: 'Back to Projects',
      imageDescription: 'Image Description',
      nextProject: 'Next Project',
      fullscreen: 'View fullscreen',
      previous: 'Previous image',
      next: 'Next image',
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      close: 'Close lightbox',
      viewImage: 'View',
    },
    footer: {
      rights: '© 2026 Qusay Ghiath Bastaty. All rights reserved.',
    },
  },
  ar: {
    brand: {
      role: 'مهندس معماري',
      footerRole: 'مصمم معماري ومتخصص في النمذجة والإظهار البصري',
    },
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      services: 'المهارات',
      projects: 'الأعمال',
      resume: 'الخبرات',
      contact: 'تواصل',
      downloadCv: 'السيرة الذاتية',
    },
    hero: {
      label: 'العمارة · النمذجة المعمارية · الإظهار البصري',
      line1: 'مصمم معماري',
      line2: 'ومتخصص في النمذجة',
      accent: 'والإظهار ثلاثي الأبعاد',
      subtitle:
        'خريج هندسة معمارية متخصص في النمذجة المعمارية، وإعداد الوثائق الفنية، والتصميم الداخلي، والإظهار البصري، مع اهتمام بالدقة والوضوح وتطوير حلول تصميمية قابلة للتنفيذ.',
      primaryButton: 'استعرض المشاريع',
      secondaryButton: 'تواصل معي',
      portraitAlt: 'قصي غياث بسطاطي — مصمم معماري ومتخصص في النمذجة',
      stats: ['مشاريع مختارة', 'سنوات من الخبرة', 'مهارات أساسية', 'عناية بالتفاصيل'],
      statValues: ['7', 'أكثر من 7', '8', '100%'],
    },
    about: {
      label: 'نبذة عني',
      headlineBeforePurpose: 'أصمّم',
      purpose: 'بدقة،',
      headlineBeforePassion: 'وأحوّل الأفكار إلى',
      passion: 'مساحات متكاملة.',
      paragraph1:
        'مرحبًا، أنا قصي غياث بسطاطي، خريج هندسة معمارية أمتلك أساسًا أكاديميًا متينًا وشغفًا بالتصميم المستدام، والتفكير الحضري، والتعبير المعماري المعاصر.',
      paragraph2:
        'يجمع عملي بين الدقة التقنية والحس البصري، من خلال النمذجة المعمارية، وإعداد الوثائق التنفيذية، والتصميم الداخلي، والإظهار المعماري؛ لتحويل الأفكار إلى مساحات متكاملة ومدروسة وقابلة للتنفيذ.',
      signatureName: 'قصي غياث بسطاطي',
      role: 'مصمم معماري ومتخصص في النمذجة والإظهار البصري',
      sketchAlt: 'رسم معماري توضيحي',
      contact: [
        { label: 'البريد الإلكتروني', value: 'Qousay2022@outlook.com' },
        { label: 'رقم الهاتف', value: '0964575610' },
        { label: 'المؤهل العلمي', value: 'بكالوريوس في\nالهندسة المعمارية' },
        { label: 'اللغات', value: 'العربية\nالإنجليزية' },
      ],
    },
    services: {
      label: 'أبرز المهارات',
      items: [
        {
          title: 'إدارة المشاريع',
          description: 'تنظيم مراحل العمل وتنسيق المهام المعمارية بما يضمن وضوح المسار وسلاسة التنفيذ.',
        },
        {
          title: 'المهارات التصميمية',
          description: 'صياغة الأفكار المعمارية وتطوير التكوين العام وتوزيع الفراغات بطريقة متوازنة.',
        },
        {
          title: 'المهارات التقنية',
          description: 'إنتاج نماذج دقيقة ورسومات تنفيذية بالاعتماد على أدوات النمذجة المعمارية وبيئات العمل الرقمية.',
        },
        {
          title: 'مهارات التواصل',
          description: 'عرض الفكرة التصميمية وشرح المتطلبات الفنية بصورة واضحة ومقنعة.',
        },
        {
          title: 'حل المشكلات',
          description: 'معالجة التحديات التصميمية والتنفيذية بحلول عملية مدروسة تدعم تطور المشروع.',
        },
        {
          title: 'التصور المعماري',
          description: 'إنتاج عروض بصرية قوية للفراغات الداخلية والواجهات والمقترحات المعمارية.',
        },
        {
          title: 'الاهتمام بالتفاصيل',
          description: 'حرص كبير على دقة العناصر المعمارية وجودة التنسيق والإخراج النهائي.',
        },
        {
          title: 'العمل ضمن فريق',
          description: 'قدرة على التعاون الفعال داخل فرق التصميم والإنتاج المعماري وبيئات النمذجة الرقمية.',
        },
      ],
    },
    projects: {
      label: 'مشاريع مختارة',
      viewAll: 'عرض جميع المشاريع',
    },
    tools: {
      label: 'البرامج التي أجيدها',
    },
    cta: {
      label: 'تواصل',
      heading: 'لنصنع',
      accent: 'شيئاً مميزاً',
      text: 'إذا كنت تبحث عن دعم في النمذجة المعمارية أو إعداد الوثائق الفنية أو التصميم الداخلي أو تطوير الواجهات، يسعدني مناقشة مشروعك معك مباشرة.',
      button: 'تواصل عبر واتساب',
      imageAlt: 'تكوين معماري تخطيطي',
    },
    resume: {
      experienceLabel: 'الخبرات',
      educationLabel: 'التعليم',
      experience: [
        {
          period: 'يونيو 2019 – مايو 2024',
          title: 'مصمم داخلي وفني توثيق معماري',
          company: 'عمل حر',
          desc:
            'قدّمت أعمالًا حرة في التصميم الداخلي والرسم التقني، شملت إعداد التصورات والنمذجة وإخراج التفاصيل المعمارية بصورة احترافية.',
        },
        {
          period: 'مايو 2024 – مايو 2026',
          title: 'متخصص في النمذجة المعمارية',
          company: 'Sharjah Engineering Consultants',
          desc:
            'عملت على تطوير نماذج معمارية ثلاثية الأبعاد انطلاقًا من مخططات ثنائية الأبعاد، مع التركيز على دقة التفاصيل والتنسيق المكاني وتطوير العناصر الذكية وتحسين سير العمل.',
        },
      ],
      education: [
        {
          period: 'مارس 2018 – أغسطس 2023',
          title: 'بكالوريوس في الهندسة المعمارية',
          institution: 'International University for Science and Technology - Syria',
          desc:
            'تأسيس أكاديمي في التصميم المعماري ومبادئ الاستدامة والتخطيط العمراني والرسم التقني ومنهجيات تحليل وحل المشكلات المعمارية.',
        },
      ],
    },
    projectDetail: {
      notFound: 'المشروع غير متوفر.',
      back: 'العودة إلى المشاريع',
      imageDescription: 'وصف الصورة',
      nextProject: 'المشروع التالي',
      fullscreen: 'عرض بالحجم الكامل',
      previous: 'الصورة السابقة',
      next: 'الصورة التالية',
      zoomOut: 'تصغير',
      zoomIn: 'تكبير',
      close: 'إغلاق المعرض',
      viewImage: 'عرض',
    },
    footer: {
      rights: '© 2026 قصي غياث بسطاطي. جميع الحقوق محفوظة.',
    },
  },
} as const
