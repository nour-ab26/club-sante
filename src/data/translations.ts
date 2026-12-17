import { Language } from '../types/club';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  institutionalBanner: {
    eyebrow: string;
    logoPlaceholderTag: string;
  };
  nav: {
    home: string;
    about: string;
    objectives: string;
    activities: string;
    calculator: string;
    awareness: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    ctaDiscover: string;
    ctaCalculator: string;
    stripInstitutionLabel: string;
    stripSupervisorLabel: string;
    stripContextLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    leadQuote: string;
    paragraphs: string[];
    figureCaption: string;
    detailsTitle: string;
    labelInstitution: string;
    labelClub: string;
    labelSupervisor: string;
    labelFocus: string;
    focusValue: string;
  };
  objectives: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  activities: {
    kicker: string;
    title: string;
    subtitle: string;
    sampleNoticeTitle: string;
    sampleNoticeBody: string;
    addActivityBtn: string;
    announcementsTitle: string;
    galleryTitle: string;
    gallerySubtitle: string;
    sampleLabel: string;
    archiveLabel: string;
    loadMoreBtn: string;
    exportJsonBtn: string;
    emptyCategory: string;
    closeModal: string;
    formTitle: string;
    formName: string;
    formCategory: string;
    formDate: string;
    formDesc: string;
    formImage: string;
    formSubmit: string;
  };
  calculator: {
    kicker: string;
    title: string;
    intro1: string;
    intro2: string;
    introInvite: string;
    stepLabel: string;
    ofLabel: string;
    prevBtn: string;
    nextBtn: string;
    calculateBtn: string;
    methodologyBtn: string;
    methodologyTitle: string;
    methodologyItems: { title: string; body: string }[];
    resultsTitle: string;
    resultsSubtitle: string;
    kpiCarbonLabel: string;
    kpiCarbonUnit: string;
    kpiCarbonCompare: string;
    kpiGhaLabel: string;
    kpiGhaUnit: string;
    kpiGhaScope: string;
    kpiWaterLabel: string;
    kpiWaterUnit: string;
    kpiWaterScope: string;
    kpiOverallLabel: string;
    impactLevels: {
      low: string;
      moderate: string;
      high: string;
    };
    categoryNames: {
      transportation: string;
      energy: string;
      food: string;
      water: string;
      consumption: string;
      digital: string;
    };
    categoryUnits: {
      indicativeScore: string;
      kgCo2Year: string;
      litersDay: string;
      ghaUnsupported: string;
    };
    chartTitle: string;
    chartScoreLabel: string;
    reduceTitle: string;
    recalculateBtn: string;
    shareBtn: string;
    shareCopied: string;
    backToSite: string;
    startTestBtn: string;
    openAssessmentBtn: string;
    assessmentInviteTitle: string;
    assessmentInviteSubtitle: string;
    unansweredError: string;
    answeredLabel: string;
    introDefinitionTitle: string;
    introDimensionsTitle: string;
    savedNotice: string;
    savingNotice: string;
    statsTitle: string;
    statsSubtitle: string;
    statsParticipants: string;
    statsAvgImpact: string;
    statsAvgCarbon: string;
    statsAvgGha: string;
    statsAvgWater: string;
    statsTopCategory: string;
    statsCategoryChartTitle: string;
    statsDistributionTitle: string;
    noStatsYet: string;
  };
  awareness: {
    kicker: string;
    title: string;
    subtitle: string;
    keyFactLabel: string;
    localContextLabel: string;
    douzFeatureKicker: string;
    douzFeatureTitle: string;
    douzFeatureBody1: string;
    douzFeatureBody2: string;
    douzPillars: { label: string; detail: string }[];
  };
  footer: {
    closingMessage: string;
    clubIdentity: string;
    institutionLine: string;
    supervisorLine: string;
    contactHeading: string;
    linksHeading: string;
    architectureNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ar: {
    meta: {
      title: 'نادي الصحة والبيئة | معهد الامتياز بدوز',
      description:
        'الموقع الرسمي لنادي الصحة والبيئة بمعهد الامتياز بدوز: مبادرات طلابية للتوعية الصحية والبيئية وحاسبة تفاعلية للبصمة البيئية.',
    },
    institutionalBanner: {
      eyebrow: 'الهيكل المؤسسي والتربوي',
      logoPlaceholderTag: 'شعار رسمي',
    },
    nav: {
      home: 'الرئيسية',
      about: 'عن النادي',
      objectives: 'أهدافنا',
      activities: 'أنشطتنا',
      calculator: 'البصمة البيئية',
      awareness: 'بيئتنا مسؤوليتنا',
      contact: 'تواصل معنا',
    },
    hero: {
      eyebrow: 'نادي الصحة والبيئة · معهد الامتياز بدوز',
      headline: 'نحو وعي صحي وبيئي... من أجل مستقبل مستدام',
      supporting:
        'مبادرة طلابية تربوية تهدف إلى ترسيخ الوعي الصحي والمسؤولية البيئية والممارسات المستدامة عبر التثقيف والمشاركة الفاعلة والعمل المجتمعي في دوز.',
      ctaDiscover: 'اكتشف النادي',
      ctaCalculator: 'احسب بصمتك البيئية',
      stripInstitutionLabel: 'المؤسسة',
      stripSupervisorLabel: 'الإشراف التربوي',
      stripContextLabel: 'الرسالة',
    },
    about: {
      kicker: 'التعريف بالنادي',
      title: 'صحة الإنسان وصحة البيئة مسار واحد لا ينفصل',
      leadQuote:
        'حماية البيئة لا تقتصر على حماية الطبيعة فحسب، بل تبدأ بتغيير القرارات اليومية التي تصنع مستقبلنا.',
      paragraphs: [
        'يُعد نادي الصحة والبيئة بمعهد الامتياز بدوز فضاءً طلابيًا تربويًا يجمع التلاميذ حول قضايا الصحة الوقائية وحماية المحيط البيئي في قلب الجنوب التونسي.',
        'يرتكز النادي على رسالة واضحة: تشجيع التلاميذ على أن يكونوا مواطنين واعين ومسؤولين، يربطون بين جودة الحياة وصحة أجسامهم وعقولهم من جهة، وسلامة الهواء والماء والتربة والواحة من جهة أخرى.',
        'من خلال الأنشطة التطبيقية والورشات العلمية والأدوات الرقمية التفاعلية، يسعى النادي إلى تحويل المعرفة النظرية إلى سلوك يومي ملموس داخل المعهد وفي المحيط العائلي والمحلي.',
      ],
      figureCaption: 'نشاط طلابي ميداني لغرس النباتات والعناية بالمحيط الأخضر داخل الفضاء المدرسي (صورة توضيحية).',
      detailsTitle: 'البطاقة المؤسسية للنادي',
      labelInstitution: 'المؤسسة التربوية',
      labelClub: 'النادي',
      labelSupervisor: 'الأستاذة المشرفة',
      labelFocus: 'المحور الرئيسي',
      focusValue: 'التربية الصحية، حماية الواحة والمحيط، والرقمنة المستدامة',
    },
    objectives: {
      kicker: 'الرؤية والأهداف',
      title: 'ست ركائز لبناء مواطنة صحية وبيئية مسؤولة',
      subtitle:
        'يعمل النادي وفق مقاربة شاملة تربط بين الوقاية الصحية، حماية الموارد الطبيعية، والوعي الرقمي في البيئة المدرسية.',
    },
    activities: {
      kicker: 'الأنشطة والمبادرات',
      title: 'مبادرات ميدانية ومعرض صور توضيحي',
      subtitle:
        'عرض لنماذج الأنشطة والمشاريع التي ينظمها النادي في مجالات الصحة والبيئة وإعادة التدوير والرقمنة المسؤولة.',
      sampleNoticeTitle: 'محتوى نموذجي قابل للتحديث',
      sampleNoticeBody:
        'الأنشطة والصور المعروضة حاليًا هي نماذج أولية للتوضيح. يمكن لإدارة النادي إضافة الأنشطة الحقيقية والتواريخ والصور الرسمية بسهولة لاحقًا.',
      addActivityBtn: 'إضافة نشاط (معاينة)',
      announcementsTitle: 'مستجدات وإعلانات النادي',
      galleryTitle: 'معرض صور المبادرات',
      gallerySubtitle: 'تصفّح الصور التوضيحية لمجالات عمل النادي في دوز ومعهد الامتياز.',
      sampleLabel: 'نموذج نشاط',
      archiveLabel: 'توثيق النادي',
      loadMoreBtn: 'عرض المزيد من الأنشطة',
      exportJsonBtn: 'تصدير بيانات الأنشطة (JSON)',
      emptyCategory: 'لا توجد أنشطة في هذا التصنيف حاليًا.',
      closeModal: 'إغلاق',
      formTitle: 'إضافة نشاط جديد (حفظ محلي تجريبي)',
      formName: 'عنوان النشاط',
      formCategory: 'التصنيف',
      formDate: 'التاريخ',
      formDesc: 'وصف موجز للنشاط',
      formImage: 'صورة النشاط (اختياري)',
      formSubmit: 'حفظ النشاط في القائمة',
    },
    calculator: {
      kicker: 'الأداة التفاعلية الرئيسية',
      title: 'حاسبة البصمة البيئية والكربونية',
      intro1:
        'تقيس البصمة البيئية حجم الطلب الذي تفرضه أنشطتنا البشرية على موارد الأرض الطبيعية وأنظمتها البيئية.',
      intro2:
        'تؤثر اختياراتنا اليومية في التنقل والغذاء والطاقة والمياه والاستهلاك والخدمات الرقمية بشكل مباشر على أثرنا البيئي.',
      introInvite:
        'أجب عن هذا الاستبيان المكوّن من خمس خطوات لتقدير بصمتك واكتشاف خطوات عملية لتقليلها.',
      stepLabel: 'الخطوة',
      ofLabel: 'من',
      prevBtn: 'السابق',
      nextBtn: 'التالي',
      calculateBtn: 'عرض النتائج والتوصيات',
      methodologyBtn: 'منهجية التقدير والشفافية العلمية',
      methodologyTitle: 'منهجية الحساب والحدود العلمية',
      methodologyItems: [
        {
          title: 'التمييز بين البصمة الكربونية والبصمة البيئية (gha)',
          body: 'نحسب الانبعاثات الكربونية التقديرية بـ (kg CO₂e/سنة) استنادًا إلى معاملات مرجعية موثقة (ADEME، وIEA/STEG لكهرباء تونس ~0.46 كغ CO₂e/ك.و.س، ومعايير FAO للغذاء).',
        },
        {
          title: 'نطاق الهكتار العالمي (gha)',
          body: 'نُقدّر الهكتار العالمي (gha) فقط للفئات ذات المعاملات المدعومة علميًا (أرض امتصاص الكربون وفق شبكة البصمة العالمية GFN، وأراضي المحاصيل والرعي للغذاء).',
        },
        {
          title: 'عدم اختلاق تحويلات غير علمية للمياه والرقمنة',
          body: 'لا نبتكر رقم gha مصطنعًا لاستهلاك المياه أو العادات الرقمية، بل نعرض استهلاك المياه بـ (لتر/يوم) ومؤشرًا إرشاديًا للأثر البيئي من 0 إلى 100.',
        },
        {
          title: 'المرجع التونسي والعالمي للمقارنة',
          body: 'تُقارن النتيجة بمتوسط مرجعي تقريبي في تونس (~3,000 كغ CO₂e/سنة لاستهلاك الفرد الحضري والطاقة، و~1.8 gha) مقابل القدرة البيولوجية المستدامة عالميًا (~1.6 gha).',
        },
      ],
      resultsTitle: 'لوحة نتائج بصمتك البيئية التقديرية',
      resultsSubtitle: 'تقدير تعليمي مبني على إجاباتك مع تفصيل حسب كل مجال استهلاك.',
      kpiCarbonLabel: 'البصمة الكربونية التقديرية',
      kpiCarbonUnit: 'كغ CO₂e / سنة',
      kpiCarbonCompare: 'المرجع التونسي التقريبي: 3,000 كغ',
      kpiGhaLabel: 'البصمة البيئية (نطاق الكربون والغذاء)',
      kpiGhaUnit: 'هكتار عالمي (gha)',
      kpiGhaScope: 'القدرة البيولوجية المستدامة: 1.6 gha',
      kpiWaterLabel: 'استهلاك المياه المقدر',
      kpiWaterUnit: 'لتر / يوم',
      kpiWaterScope: 'مُقاس بالحجم المائي دون تحويل gha مصطنع',
      kpiOverallLabel: 'التقييم العام للأثر',
      impactLevels: {
        low: 'أثر منخفض ومتوازن',
        moderate: 'أثر متوسط قابل للتحسين',
        high: 'أثر مرتفع يحتاج ترشيدًا',
      },
      categoryNames: {
        transportation: 'التنقل والمواصلات',
        energy: 'استهلاك الطاقة',
        food: 'الغذاء',
        water: 'استهلاك المياه',
        consumption: 'الاستهلاك والمشتريات',
        digital: 'العادات الرقمية',
      },
      categoryUnits: {
        indicativeScore: 'مؤشر الأثر (من 100)',
        kgCo2Year: 'كغ CO₂e/سنة',
        litersDay: 'لتر/يوم',
        ghaUnsupported: 'مؤشر إرشادي (دون gha)',
      },
      chartTitle: 'مقارنة الأثر النسبي حسب الفئة (الأقل أفضل)',
      chartScoreLabel: 'مؤشر الأثر (0–100)',
      reduceTitle: 'كيف يمكنني تقليل بصمتي البيئية؟',
      recalculateBtn: 'إعادة الحساب',
      shareBtn: 'شارك نتيجتك',
      shareCopied: 'تم نسخ ملخص النتيجة للمشاركة',
      backToSite: 'العودة إلى صفحة النادي',
      startTestBtn: 'ابدأ الاختبار الآن',
      openAssessmentBtn: 'ابدأ التقييم التفاعلي',
      assessmentInviteTitle: 'اكتشف بصمتك البيئية في 5 خطوات موجهة',
      assessmentInviteSubtitle:
        'تقييم تفاعلي مستقل يشرح مفهوم البصمة البيئية ثم يقيس أثرك في التنقل والطاقة والغذاء والمياه والرقمنة مع حفظ النتائج مجهولًا لعرض إحصائيات النادي.',
      unansweredError: 'يرجى الإجابة عن جميع الأسئلة في هذه الخطوة قبل الانتقال إلى المرحلة التالية.',
      answeredLabel: 'تمت الإجابة عن',
      introDefinitionTitle: 'ما هي البصمة البيئية؟',
      introDimensionsTitle: 'المجالات الخمسة التي يقيسها التقييم',
      savedNotice: 'تم حفظ إجاباتك ونتيجتك مجهولًا في قاعدة بيانات النادي برقم مرجعي:',
      savingNotice: 'جارٍ حفظ نتيجتك في الإحصائيات الجماعية...',
      statsTitle: 'الإحصائيات الجماعية لمشاركات النادي',
      statsSubtitle:
        'تُجمع كل الإجابات والنتائج بشكل مجهول لإبراز التوجهات العامة والوعي البيئي بين التلاميذ والزوار.',
      statsParticipants: 'إجمالي المشاركين',
      statsAvgImpact: 'متوسط مؤشر الأثر',
      statsAvgCarbon: 'متوسط الكربون',
      statsAvgGha: 'متوسط gha',
      statsAvgWater: 'متوسط المياه',
      statsTopCategory: 'المجال الأعلى أثرًا',
      statsCategoryChartTitle: 'متوسط مؤشر الأثر حسب الفئة لجميع المشاركين',
      statsDistributionTitle: 'توزيع مستويات البصمة البيئية',
      noStatsYet: 'لا توجد مشاركات مسجلة بعد — كن أول من يُكمل التقييم!',
    },
    awareness: {
      kicker: 'التثقيف البيئي',
      title: 'بيئتنا مسؤوليتنا',
      subtitle:
        'فهم التحديات البيئية العالمية والمحلية في تونس والجنوب التونسي هو الخطوة الأولى نحو التغيير الإيجابي.',
      keyFactLabel: 'معطى علمي',
      localContextLabel: 'في دوز وتونس',
      douzFeatureKicker: 'السياق التونسي والواحات الصحراوية',
      douzFeatureTitle: 'دوز، بوابة الصحراء: توازن هش بين الواحة والمناخ',
      douzFeatureBody1:
        'تُجسّد واحات دوز وقبلي نموذجًا فريدًا للتعايش بين الإنسان والطبيعة في بيئة قاحلة. غير أن تغير المناخ، وتراجع الموائد المائية العميقة، وزحف الرمال، وتزايد النفايات البلاستيكية تهدد هذا التراث الحيوي.',
      douzFeatureBody2:
        'الحفاظ على الواحة يعني الاقتصاد في كل قطرة ماء، حماية التنوع النباتي والتربة من التملح، استثمار الطاقة الشمسية الوفيرة، وغرس ثقافة الاستدامة لدى الأجيال الصاعدة.',
      douzPillars: [
        { label: 'حماية الموائد المائية', detail: 'ترشيد الري والاستهلاك المنزلي' },
        { label: 'مقاومة التصحر', detail: 'التشجير وتثبيت الكثبان بالغطاء النباتي' },
        { label: 'الطاقة الشمسية', detail: 'تثمين الإشعاع الشمسي المرتفع بالجنوب' },
      ],
    },
    footer: {
      closingMessage: 'كل تغيير يبدأ بخطوة... فلنجعل خطواتنا أكثر استدامة.',
      clubIdentity: 'نادي الصحة والبيئة بمعهد الامتياز بدوز',
      institutionLine: 'المؤسسة: معهد الامتياز بدوز — المندوبية الجهوية للتربية بقبلي',
      supervisorLine: 'الأستاذة المشرفة: الأستاذة سامية عبد الحفيظ',
      contactHeading: 'بيانات التواصل',
      linksHeading: 'روابط سريعة',
      architectureNote:
        'بنية معيارية مفتوحة لتسهيل تحديث محتوى النادي ومتابعة إحصائيات البصمة البيئية.',
      copyright: '© 2026 نادي الصحة والبيئة – معهد الامتياز بدوز.',
    },
  },
  en: {
    meta: {
      title: 'Health & Environment Club | Institut Al Imtiez, Douz',
      description:
        'Official platform of the Health & Environment Club at Institut Al Imtiez, Douz: discover our mission, environmental initiatives, and interactive ecological footprint calculator.',
    },
    institutionalBanner: {
      eyebrow: 'Institutional Affiliation',
      logoPlaceholderTag: 'Official Logo',
    },
    nav: {
      home: 'Home',
      about: 'About',
      objectives: 'Our Mission',
      activities: 'Activities',
      calculator: 'Ecological Footprint',
      awareness: 'Our Environment',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Health & Environment Club · Institut Al Imtiez, Douz',
      headline: 'Building Health and Environmental Awareness for a Sustainable Future',
      supporting:
        'A student-led educational initiative promoting health awareness, environmental stewardship, and sustainable everyday habits through learning, action, and community engagement in Douz.',
      ctaDiscover: 'Discover the Club',
      ctaCalculator: 'Calculate Your Footprint',
      stripInstitutionLabel: 'Institution',
      stripSupervisorLabel: 'Supervision',
      stripContextLabel: 'Core Message',
    },
    about: {
      kicker: 'About the Club',
      title: 'Human Health and Environmental Health Are Deeply Connected',
      leadQuote:
        'Protecting the environment is not only about protecting nature; it is about changing the everyday decisions that shape our future.',
      paragraphs: [
        'The Health & Environment Club at Institut Al Imtiez in Douz is a student educational space dedicated to preventive health, environmental protection, and sustainable citizenship in southern Tunisia.',
        'Our mission empowers students to become informed, active contributors to society—understanding that physical and mental well-being depend directly on clean air, safe water, healthy food, and resilient ecosystems.',
        'Through practical workshops, awareness campaigns, and interactive tools like our Ecological Footprint Calculator, the club translates scientific awareness into concrete everyday actions.',
      ],
      figureCaption: 'Students and supervising teacher nurturing greenery in the school courtyard (illustrative visual).',
      detailsTitle: 'Official Club Profile',
      labelInstitution: 'Institution',
      labelClub: 'Club',
      labelSupervisor: 'Supervising Teacher',
      labelFocus: 'Core Focus',
      focusValue: 'Preventive Health, Oasis & Environmental Care, Sustainable Digital Habits',
    },
    objectives: {
      kicker: 'Mission & Objectives',
      title: 'Six Pillars Guiding Our Educational Action',
      subtitle:
        'A balanced framework connecting personal well-being, local ecosystem stewardship, and responsible use of technology.',
    },
    activities: {
      kicker: 'Activities & Initiatives',
      title: 'Club Initiatives & Visual Gallery',
      subtitle:
        'Illustrative templates showcasing the club’s thematic areas across health, recycling, oasis care, and digital sustainability.',
      sampleNoticeTitle: 'Editable Sample Templates',
      sampleNoticeBody:
        'The entries and photos shown below serve as structured samples. The club administration can add real activities, dates, descriptions, and official photographs at any time.',
      addActivityBtn: 'Add Activity (Preview)',
      announcementsTitle: 'News & Announcements',
      galleryTitle: 'Initiatives Photo Gallery',
      gallerySubtitle: 'Browse illustrative scenes reflecting our club’s action themes in Douz.',
      sampleLabel: 'Sample Activity',
      archiveLabel: 'Club Archive',
      loadMoreBtn: 'Show More Activities',
      exportJsonBtn: 'Export Activities (JSON)',
      emptyCategory: 'No activities currently listed in this category.',
      closeModal: 'Close',
      formTitle: 'Add New Activity (Local Preview)',
      formName: 'Activity Title',
      formCategory: 'Category',
      formDate: 'Date',
      formDesc: 'Short Description',
      formImage: 'Activity Photo (optional)',
      formSubmit: 'Add to Activities',
    },
    calculator: {
      kicker: 'Interactive Assessment',
      title: 'Ecological & Carbon Footprint Calculator',
      intro1:
        'An ecological footprint measures the demand that human activities place on Earth’s natural resources and ecosystems.',
      intro2:
        'Our daily choices concerning transportation, food, energy, water, consumption, and digital habits all shape our environmental impact.',
      introInvite:
        'Answer this five-step questionnaire to estimate your footprint and discover tailored steps toward sustainability.',
      stepLabel: 'Step',
      ofLabel: 'of',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      calculateBtn: 'View Results & Recommendations',
      methodologyBtn: 'Estimation Methodology & Scientific Scope',
      methodologyTitle: 'Transparent Estimation Methodology',
      methodologyItems: [
        {
          title: 'Distinguishing Carbon Footprint & Ecological Footprint (gha)',
          body: 'We estimate annual carbon emissions (kg CO₂e/year) using documented benchmarks (ADEME transport/goods factors, IEA/STEG Tunisia grid ~0.46 kg CO₂e/kWh, and FAO/Poore & Nemecek food data).',
        },
        {
          title: 'Validated Global Hectares (gha) Scope',
          body: 'We report global hectares (gha) only where Global Footprint Network (GFN) conversion logic applies: carbon-uptake forest land and dietary cropland/grazing land.',
        },
        {
          title: 'No Fabricated GHA for Water or Digital Habits',
          body: 'We do not invent unvalidated gha conversions for water or digital usage. Instead, water is reported in liters/day and all six dimensions include a transparent 0–100 indicative impact score.',
        },
        {
          title: 'Reference Benchmarks',
          body: 'Results are contextualized against an indicative Tunisia reference (~3,000 kg CO₂e/year lifestyle & energy benchmark; ~1.8 gha) and global sustainable biocapacity (~1.6 gha/person).',
        },
      ],
      resultsTitle: 'Your Estimated Footprint Dashboard',
      resultsSubtitle: 'An educational breakdown across all six lifestyle categories.',
      kpiCarbonLabel: 'Estimated Carbon Footprint',
      kpiCarbonUnit: 'kg CO₂e / year',
      kpiCarbonCompare: 'Indicative Tunisia ref: 3,000 kg',
      kpiGhaLabel: 'Ecological Footprint (Carbon + Food Scope)',
      kpiGhaUnit: 'global hectares (gha)',
      kpiGhaScope: 'Global sustainable biocapacity: 1.6 gha',
      kpiWaterLabel: 'Estimated Water Use',
      kpiWaterUnit: 'liters / day',
      kpiWaterScope: 'Reported in liters (no fabricated gha)',
      kpiOverallLabel: 'Overall Impact Profile',
      impactLevels: {
        low: 'Low & Balanced Impact',
        moderate: 'Moderate Impact',
        high: 'Elevated Impact',
      },
      categoryNames: {
        transportation: 'Transportation',
        energy: 'Energy',
        food: 'Food',
        water: 'Water',
        consumption: 'Consumption',
        digital: 'Digital Habits',
      },
      categoryUnits: {
        indicativeScore: 'Indicative Score (/100)',
        kgCo2Year: 'kg CO₂e/yr',
        litersDay: 'L/day',
        ghaUnsupported: 'Indicative score (no gha)',
      },
      chartTitle: 'Category Impact Comparison (Lower is Lighter)',
      chartScoreLabel: 'Impact Score (0–100)',
      reduceTitle: 'How Can I Reduce My Ecological Footprint?',
      recalculateBtn: 'Calculate Again',
      shareBtn: 'Share Your Results',
      shareCopied: 'Result summary copied to clipboard',
      backToSite: 'Back to Club Home',
      startTestBtn: 'Start the Assessment',
      openAssessmentBtn: 'Launch Guided Assessment',
      assessmentInviteTitle: 'Estimate Your Ecological Footprint in 5 Guided Steps',
      assessmentInviteSubtitle:
        'Open our dedicated assessment page to learn what an ecological footprint means, answer five focused steps, and explore collective club statistics.',
      unansweredError: 'Please answer every question in this step before continuing.',
      answeredLabel: 'Answered',
      introDefinitionTitle: 'What Is an Ecological Footprint?',
      introDimensionsTitle: 'Five Everyday Dimensions Covered',
      savedNotice: 'Your anonymous answers and scores have been saved to club statistics with ID:',
      savingNotice: 'Saving your assessment to collective club statistics...',
      statsTitle: 'Collective Club Statistics',
      statsSubtitle:
        'Every completed assessment anonymously contributes answers and scores to highlight community patterns.',
      statsParticipants: 'Participants',
      statsAvgImpact: 'Avg. Impact Score',
      statsAvgCarbon: 'Avg. Carbon',
      statsAvgGha: 'Avg. GHA',
      statsAvgWater: 'Avg. Water',
      statsTopCategory: 'Highest Impact Area',
      statsCategoryChartTitle: 'Average Impact Score by Category Across Participants',
      statsDistributionTitle: 'Footprint Profile Distribution',
      noStatsYet: 'No assessments recorded yet—be the first to complete the test!',
    },
    awareness: {
      kicker: 'Environmental Education',
      title: 'Our Environment, Our Responsibility',
      subtitle:
        'Understanding global ecological challenges and how they manifest in Tunisia’s arid south.',
      keyFactLabel: 'Scientific Context',
      localContextLabel: 'Douz & Tunisia Context',
      douzFeatureKicker: 'Tunisian Arid Regions & Oases',
      douzFeatureTitle: 'Douz: Protecting Fragile Oasis Ecosystems in an Arid Climate',
      douzFeatureBody1:
        'Douz’s palm oases represent centuries of harmony between water, shade, and desert life. Today, rising summer heat, declining deep aquifers, wind-blown sand encroachment, and plastic litter threaten this delicate balance.',
      douzFeatureBody2:
        'Caring for our local environment means conserving every liter of water, protecting oasis soils, embracing abundant southern solar energy, and turning everyday school habits into climate resilience.',
      douzPillars: [
        { label: 'Aquifer Stewardship', detail: 'Mindful domestic & oasis water use' },
        { label: 'Anti-Desertification', detail: 'Green windbreaks & adapted planting' },
        { label: 'Solar Transition', detail: 'Clean energy efficiency in sunny south' },
      ],
    },
    footer: {
      closingMessage: 'Every change starts with a step. Let’s make our steps more sustainable.',
      clubIdentity: 'Health & Environment Club – Institut Al Imtiez, Douz',
      institutionLine: 'Institut Al Imtiez, Douz — Regional Directorate of Education, Kebili',
      supervisorLine: 'Supervising Teacher: Prof. Samia Abdelhafidh',
      contactHeading: 'Contact & Location',
      linksHeading: 'Navigation',
      architectureNote:
        'Modular multilingual platform designed for club updates and collective footprint statistics.',
      copyright: '© 2026 Health & Environment Club – Institut Al Imtiez, Douz.',
    },
  },
  fr: {
    meta: {
      title: 'Club Santé et Environnement | Lycée Al Imtiez, Douz',
      description:
        'Plateforme officielle du Club Santé et Environnement du Lycée Al Imtiez à Douz : mission, actions éducatives et calculateur interactif d’empreinte écologique.',
    },
    institutionalBanner: {
      eyebrow: 'Tutelle institutionnelle',
      logoPlaceholderTag: 'Logo officiel',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      objectives: 'Nos objectifs',
      activities: 'Nos activités',
      calculator: 'Empreinte écologique',
      awareness: 'Notre environnement',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Club Santé et Environnement · Lycée Al Imtiez, Douz',
      headline: 'Ensemble pour une conscience sanitaire et environnementale, vers un avenir durable.',
      supporting:
        'Une initiative étudiante qui promeut la sensibilisation à la santé, la responsabilité écologique et les gestes durables par l’éducation, la participation et l’engagement local à Douz.',
      ctaDiscover: 'Découvrir le club',
      ctaCalculator: 'Calculer mon empreinte',
      stripInstitutionLabel: 'Établissement',
      stripSupervisorLabel: 'Encadrement',
      stripContextLabel: 'Engagement',
    },
    about: {
      kicker: 'À propos du club',
      title: 'Santé humaine et santé des écosystèmes forment un tout indissociable',
      leadQuote:
        'Protéger l’environnement ne consiste pas seulement à préserver la nature, mais à transformer les décisions quotidiennes qui façonnent notre avenir.',
      paragraphs: [
        'Le Club Santé et Environnement du Lycée Al Imtiez à Douz est un espace éducatif qui mobilise les élèves autour de la prévention sanitaire et de la protection du milieu naturel dans le Sud tunisien.',
        'Notre mission encourage les jeunes à devenir des citoyens actifs et responsables, conscients que notre bien-être physique et mental dépend directement de la qualité de l’air, de l’eau, des sols et des oasis.',
        'Par des ateliers pratiques, des campagnes de sensibilisation et des outils numériques interactifs, le club aide chacun à passer de la prise de conscience à l’action concrète.',
      ],
      figureCaption: 'Élèves et enseignante encadrante lors d’une action de plantation scolaire (visuel d’illustration).',
      detailsTitle: 'Fiche institutionnelle du club',
      labelInstitution: 'Établissement',
      labelClub: 'Club',
      labelSupervisor: 'Enseignante encadrante',
      labelFocus: 'Axes majeurs',
      focusValue: 'Prévention santé, préservation oasienne et numérique responsable',
    },
    objectives: {
      kicker: 'Mission et objectifs',
      title: 'Six piliers pour une citoyenneté sanitaire et écologique',
      subtitle:
        'Une démarche éducative reliant prévention santé, préservation des ressources et sobriété numérique.',
    },
    activities: {
      kicker: 'Activités et initiatives',
      title: 'Initiatives du club et galerie visuelle',
      subtitle:
        'Modèles d’actions illustrant les domaines d’intervention du club entre santé, recyclage, oasis et numérique.',
      sampleNoticeTitle: 'Contenu modèle évolutif',
      sampleNoticeBody:
        'Les activités et photographies présentées ici sont des exemples d’illustration. L’administration du club pourra y publier ses événements, dates et photos réelles.',
      addActivityBtn: 'Ajouter une activité (aperçu)',
      announcementsTitle: 'Actualités et annonces',
      galleryTitle: 'Galerie des initiatives',
      gallerySubtitle: 'Parcourez les visuels d’illustration des thématiques du club à Douz.',
      sampleLabel: 'Activité modèle',
      archiveLabel: 'Archive du club',
      loadMoreBtn: 'Afficher plus d’activités',
      exportJsonBtn: 'Exporter les activités (JSON)',
      emptyCategory: 'Aucune activité répertoriée dans cette catégorie pour le moment.',
      closeModal: 'Fermer',
      formTitle: 'Ajouter une activité (aperçu local)',
      formName: 'Titre de l’activité',
      formCategory: 'Catégorie',
      formDate: 'Date',
      formDesc: 'Brève description',
      formImage: 'Photo de l’activité (optionnel)',
      formSubmit: 'Enregistrer dans la liste',
    },
    calculator: {
      kicker: 'Outil interactif principal',
      title: 'Calculateur d’empreinte écologique et carbone',
      intro1:
        'L’empreinte écologique mesure la demande exercée par les activités humaines sur les ressources naturelles et les écosystèmes de la Terre.',
      intro2:
        'Nos choix quotidiens de transport, d’alimentation, d’énergie, d’eau, de consommation et d’usage numérique façonnent directement notre impact.',
      introInvite:
        'Répondez à ce questionnaire en cinq étapes pour estimer votre empreinte et découvrir des gestes adaptés.',
      stepLabel: 'Étape',
      ofLabel: 'sur',
      prevBtn: 'Précédent',
      nextBtn: 'Suivant',
      calculateBtn: 'Afficher les résultats',
      methodologyBtn: 'Méthodologie et transparence scientifique',
      methodologyTitle: 'Méthodologie de calcul transparente',
      methodologyItems: [
        {
          title: 'Distinguer empreinte carbone et empreinte écologique (hag)',
          body: 'Nous estimons l’empreinte carbone annuelle (kg CO₂e/an) à partir de facteurs reconnus (ADEME, mix électrique tunisien IEA/STEG ~0,46 kg CO₂e/kWh, données alimentaires FAO).',
        },
        {
          title: 'Périmètre validé en hectares globaux (hag)',
          body: 'Les hectares globaux (hag / gha) sont calculés uniquement lorsque des facteurs du Global Footprint Network sont pertinents (absorption carbone et surfaces alimentaires).',
        },
        {
          title: 'Aucune conversion artificielle pour l’eau ou le numérique',
          body: 'Nous n’inventons pas de valeur gha pour l’eau ou le numérique : l’eau est estimée en litres/jour et chaque domaine affiche un indice indicatif de 0 à 100.',
        },
        {
          title: 'Repères de comparaison',
          body: 'Les résultats sont situés face à un repère tunisien indicatif (~3 000 kg CO₂e/an pour énergie et mode de vie ; ~1,8 hag) et la biocapacité mondiale durable (~1,6 hag/personne).',
        },
      ],
      resultsTitle: 'Tableau de bord de votre empreinte estimée',
      resultsSubtitle: 'Analyse pédagogique détaillée à travers six dimensions du quotidien.',
      kpiCarbonLabel: 'Empreinte carbone estimée',
      kpiCarbonUnit: 'kg CO₂e / an',
      kpiCarbonCompare: 'Repère indicatif Tunisie : 3 000 kg',
      kpiGhaLabel: 'Empreinte écologique (carbone + alimentation)',
      kpiGhaUnit: 'hectares globaux (hag)',
      kpiGhaScope: 'Biocapacité mondiale durable : 1,6 hag',
      kpiWaterLabel: 'Consommation d’eau estimée',
      kpiWaterUnit: 'litres / jour',
      kpiWaterScope: 'Mesurée en volume (sans hag inventé)',
      kpiOverallLabel: 'Profil d’impact global',
      impactLevels: {
        low: 'Impact faible et équilibré',
        moderate: 'Impact modéré à optimiser',
        high: 'Impact élevé à réduire',
      },
      categoryNames: {
        transportation: 'Transport',
        energy: 'Énergie',
        food: 'Alimentation',
        water: 'Eau',
        consumption: 'Consommation',
        digital: 'Numérique',
      },
      categoryUnits: {
        indicativeScore: 'Indice indicatif (/100)',
        kgCo2Year: 'kg CO₂e/an',
        litersDay: 'L/jour',
        ghaUnsupported: 'Indice indicatif (hors hag)',
      },
      chartTitle: 'Comparaison par catégorie (plus bas = plus sobre)',
      chartScoreLabel: 'Indice d’impact (0–100)',
      reduceTitle: 'Comment puis-je réduire mon empreinte écologique ?',
      recalculateBtn: 'Recalculer',
      shareBtn: 'Partager mon résultat',
      shareCopied: 'Résumé copié dans le presse-papiers',
      backToSite: 'Retour à l’accueil du club',
      startTestBtn: 'Commencer le test',
      openAssessmentBtn: 'Lancer l’évaluation guidée',
      assessmentInviteTitle: 'Estimez votre empreinte écologique en 5 étapes guidées',
      assessmentInviteSubtitle:
        'Accédez à la page dédiée pour découvrir la notion d’empreinte écologique, répondre aux 5 étapes et consulter les statistiques collectives du club.',
      unansweredError: 'Veuillez répondre à toutes les questions de cette étape avant de continuer.',
      answeredLabel: 'Répondu',
      introDefinitionTitle: 'Qu’est-ce que l’empreinte écologique ?',
      introDimensionsTitle: 'Cinq dimensions du quotidien analysées',
      savedNotice: 'Vos réponses et résultats anonymes ont été enregistrés sous la référence :',
      savingNotice: 'Enregistrement de votre résultat dans les statistiques du club...',
      statsTitle: 'Statistiques collectives du club',
      statsSubtitle:
        'Chaque test complété enrichit anonymement les indicateurs collectifs de sensibilisation.',
      statsParticipants: 'Participants',
      statsAvgImpact: 'Indice moyen',
      statsAvgCarbon: 'Carbone moyen',
      statsAvgGha: 'Moyenne hag',
      statsAvgWater: 'Eau moyenne',
      statsTopCategory: 'Domaine le plus élevé',
      statsCategoryChartTitle: 'Moyenne par catégorie de tous les participants',
      statsDistributionTitle: 'Répartition des profils d’empreinte',
      noStatsYet: 'Aucune participation enregistrée pour le moment — soyez le premier !',
    },
    awareness: {
      kicker: 'Éducation environnementale',
      title: 'Notre environnement, notre responsabilité',
      subtitle:
        'Comprendre les grands enjeux écologiques mondiaux et leurs réalités dans le Sud tunisien.',
      keyFactLabel: 'Repère scientifique',
      localContextLabel: 'Contexte à Douz et en Tunisie',
      douzFeatureKicker: 'Régions arides de Tunisie et oasis',
      douzFeatureTitle: 'Douz : préserver un équilibre oasien précieux face au climat',
      douzFeatureBody1:
        'Les oasis de Douz et de Kébili incarnent un savoir-faire ancestral d’adaptation au désert. Aujourd’hui, le réchauffement, la pression sur les nappes profondes, l’ensablement et les déchets plastiques fragilisent cet équilibre.',
      douzFeatureBody2:
        'Protéger l’oasis exige d’économiser chaque goutte d’eau, de préserver la biodiversité végétale et les sols, de valoriser l’énergie solaire et d’ancrer ces réflexes dès le lycée.',
      douzPillars: [
        { label: 'Gestion des nappes', detail: 'Sobriété domestique et agricole' },
        { label: 'Lutte contre l’ensablement', detail: 'Haies végétales et reboisement' },
        { label: 'Atout solaire', detail: 'Valorisation de l’ensoleillement du Sud' },
      ],
    },
    footer: {
      closingMessage: 'Chaque changement commence par un geste. Faisons des gestes plus durables.',
      clubIdentity: 'Club Santé et Environnement – Lycée Al Imtiez, Douz',
      institutionLine: 'Lycée Al Imtiez, Douz — Commissariat Régional de l’Éducation de Kébili',
      supervisorLine: 'Enseignante encadrante : Mme Samia Abdelhafidh',
      contactHeading: 'Coordonnées',
      linksHeading: 'Navigation',
      architectureNote:
        'Architecture modulaire multilingue conçue pour les mises à jour du club et le suivi statistique.',
      copyright: '© 2026 Club Santé et Environnement – Lycée Al Imtiez, Douz.',
    },
  },
};
