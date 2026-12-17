import {
  AwarenessTopic,
  InstitutionalEntity,
  LocalizedText,
  ObjectiveItem,
} from '../types/club';

export const MEDIA_ASSETS = {
  heroOasis: '/src/assets/images/hero_douz_oasis_1797257299609.jpg',
  douzOasisSunlit: '/src/assets/images/douz_oasis_palms_sunlit_1797537617324.jpg',
  clubBoardStressArabic: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_20.18.50__1__02b1b921.jpeg',
  clubBoardStressArt: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_20.18.50__2__18e0aa92.jpeg',
};

export const OFFICIAL_LOGOS = {
  ministryAndDre: '/assets/aistudio/293404783_358524266452496_736138564884401963_n_f60ae5ca.jpg',
  institutImtiez: '/assets/aistudio/843458069_1797188301992487_4327271632625803035_n_f9762528.jpg',
  clubSanteEnv: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_20.18.50_5bf51407.jpeg',
};

export interface ClubShowcasePhoto {
  id: string;
  imagePath: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export const REAL_CLUB_PHOTOS: ClubShowcasePhoto[] = [
  {
    id: 'club-board-arabic',
    imagePath: MEDIA_ASSETS.clubBoardStressArabic,
    title: {
      ar: 'لوحة نادي الصحة: التوعية بالضغط النفسي',
      en: 'Health Club Board: Academic Stress Awareness',
      fr: 'Panneau du Club Santé : Sensibilisation au stress',
    },
    caption: {
      ar: 'لوحة حائطية أنجزها تلاميذ المعهد للتعريف بالضغط النفسي وأعراضه وسبل الوقاية والاسترخاء.',
      en: 'Original student-created bulletin board explaining psychological stress symptoms and healthy coping strategies.',
      fr: 'Panneau mural réalisé par les élèves sur les symptômes du stress et les techniques de relaxation.',
    },
  },
  {
    id: 'club-board-art',
    imagePath: MEDIA_ASSETS.clubBoardStressArt,
    title: {
      ar: 'ملصقات التلاميذ: مقياس الضغط والوقاية',
      en: 'Student Posters: Stress Meter & Well-Being',
      fr: 'Affiches des élèves : Baromètre du stress',
    },
    caption: {
      ar: 'رسوم وملصقات تلاميذية تفاعلية حول إدارة توتر الامتحانات وتعزيز الصحة النفسية.',
      en: 'Expressive student posters and a Stress Meter promoting mental well-being inside the school.',
      fr: 'Illustrations et baromètre du stress réalisés par les élèves pour préserver l’équilibre mental.',
    },
  },
];

/**
 * Official Institutional Entities using the verified institutional logos.
 */
export const INSTITUTIONAL_ENTITIES: InstitutionalEntity[] = [
  {
    id: 'ministry',
    name: {
      ar: 'وزارة التربية',
      en: 'Ministry of Education',
      fr: 'Ministère de l’Éducation',
    },
    shortRole: {
      ar: 'الجمهورية التونسية',
      en: 'Republic of Tunisia',
      fr: 'République Tunisienne',
    },
    logoPath: OFFICIAL_LOGOS.ministryAndDre,
  },
  {
    id: 'dre-kebili',
    name: {
      ar: 'المندوبية الجهوية للتربية بقبلي',
      en: 'Regional Directorate of Education – Kebili',
      fr: 'Commissariat Régional de l’Éducation de Kébili',
    },
    shortRole: {
      ar: 'إشراف جهوي',
      en: 'Regional Supervision',
      fr: 'Tutelle régionale',
    },
    logoPath: OFFICIAL_LOGOS.ministryAndDre,
  },
  {
    id: 'institut-imtiez',
    name: {
      ar: 'معهد الامتياز بدوز',
      en: 'Institut Al Imtiez, Douz',
      fr: 'Lycée Al Imtiez, Douz',
    },
    shortRole: {
      ar: 'المؤسسة التربوية',
      en: 'Host Institution',
      fr: 'Établissement scolaire',
    },
    logoPath: OFFICIAL_LOGOS.institutImtiez,
  },
  {
    id: 'club-sante-env',
    name: {
      ar: 'نادي الصحة والبيئة',
      en: 'Health & Environment Club',
      fr: 'Club Santé & Environnement',
    },
    shortRole: {
      ar: 'معهد الامتياز بدوز',
      en: 'Institut Al Imtiez, Douz',
      fr: 'Lycée Al Imtiez, Douz',
    },
    logoPath: OFFICIAL_LOGOS.clubSanteEnv,
    isClub: true,
  },
];

export const CLUB_INFO = {
  institution: {
    ar: 'معهد الامتياز بدوز',
    en: 'Institut Al Imtiez, Douz',
    fr: 'Lycée Al Imtiez, Douz',
  },
  clubName: {
    ar: 'نادي الصحة والبيئة',
    en: 'Health & Environment Club',
    fr: 'Club Santé et Environnement',
  },
  supervisingTeacher: {
    ar: 'الأستاذة سامية عبد الحفيظ',
    en: 'Prof. Samia Abdelhafidh',
    fr: 'Mme Samia Abdelhafidh',
  },
  contactPlaceholders: {
    location: {
      ar: 'معهد الامتياز بدوز، ولاية قبلي، تونس',
      en: 'Institut Al Imtiez, Douz, Kebili Governorate, Tunisia',
      fr: 'Lycée Al Imtiez, Douz, Gouvernorat de Kébili, Tunisie',
    },
    email: {
      ar: 'يُضاف البريد الإلكتروني الرسمي للنادي من قبل الإدارة لاحقًا',
      en: 'Official club email to be added by administration',
      fr: 'Adresse e-mail officielle à compléter par le club',
    },
    festivalNote: {
      ar: 'منصة توعوية مفتوحة للتلاميذ والأولياء وضيوف مهرجان دوز الدولي',
      en: 'Awareness platform for students, families, and Douz International Festival visitors',
      fr: 'Plateforme de sensibilisation pour élèves, familles et visiteurs du Festival de Douz',
    },
  },
};

export const OBJECTIVES: ObjectiveItem[] = [
  {
    id: 'health-prevention',
    number: '01',
    iconName: 'HeartPulse',
    title: {
      ar: 'الصحة والوقاية',
      en: 'Health and Prevention',
      fr: 'Santé et prévention',
    },
    points: {
      ar: [
        'تشجيع أنماط الحياة الصحية والمتوازنة.',
        'تعزيز ثقافة النظافة والوقاية من الأمراض.',
        'نشر الوعي بالصحة الجسدية والنفسية داخل الوسط المدرسي.',
      ],
      en: [
        'Encourage healthy and balanced lifestyles.',
        'Promote hygiene practices and disease prevention.',
        'Raise awareness about physical and mental well-being.',
      ],
      fr: [
        'Encourager des modes de vie sains et équilibrés.',
        'Promouvoir l’hygiène et la prévention des maladies.',
        'Sensibiliser au bien-être physique et mental.',
      ],
    },
  },
  {
    id: 'env-protection',
    number: '02',
    iconName: 'Trees',
    title: {
      ar: 'حماية البيئة',
      en: 'Environmental Protection',
      fr: 'Protection de l’environnement',
    },
    points: {
      ar: [
        'ترسيخ المسؤولية البيئية في الحياة اليومية.',
        'تشجيع الحد من النفايات وفرزها وإعادة تدويرها.',
        'حماية الموارد الطبيعية والغطاء النباتي المحلي.',
      ],
      en: [
        'Promote everyday environmental responsibility.',
        'Encourage waste reduction, sorting, and recycling.',
        'Protect natural resources and local ecosystems.',
      ],
      fr: [
        'Promouvoir la responsabilité environnementale au quotidien.',
        'Encourager la réduction, le tri et le recyclage des déchets.',
        'Protéger les ressources naturelles et les écosystèmes.',
      ],
    },
  },
  {
    id: 'env-awareness',
    number: '03',
    iconName: 'Globe2',
    title: {
      ar: 'التوعية البيئية',
      en: 'Environmental Awareness',
      fr: 'Sensibilisation écologique',
    },
    points: {
      ar: [
        'تبسيط مفاهيم التغير المناخي وتداعياته.',
        'التعريف بالبصمة البيئية والكربونية للأفراد.',
        'التحفيز على الاستهلاك الرشيد والمستدام.',
      ],
      en: [
        'Explain climate change and its local and global consequences.',
        'Introduce ecological and carbon footprints.',
        'Encourage mindful and sustainable consumption.',
      ],
      fr: [
        'Expliquer le changement climatique et ses conséquences.',
        'Faire découvrir l’empreinte écologique et carbone.',
        'Encourager une consommation responsable et durable.',
      ],
    },
  },
  {
    id: 'env-citizenship',
    number: '04',
    iconName: 'Users',
    title: {
      ar: 'التربية على المواطنة',
      en: 'Environmental Citizenship',
      fr: 'Éducation à la citoyenneté',
    },
    points: {
      ar: [
        'تنمية روح المبادرة والمشاركة الطلابية الفاعلة.',
        'تعزيز المسؤولية الجماعية تجاه الفضاء المشترك.',
        'دعم المبادرات البيئية المحلية في دوز والجهة.',
      ],
      en: [
        'Encourage active student participation and leadership.',
        'Strengthen collective responsibility for shared spaces.',
        'Support local environmental initiatives in Douz.',
      ],
      fr: [
        'Encourager la participation active des élèves.',
        'Promouvoir la responsabilité collective.',
        'Soutenir les initiatives environnementales locales.',
      ],
    },
  },
  {
    id: 'sustainable-digital',
    number: '05',
    iconName: 'Cpu',
    title: {
      ar: 'الرقمنة المستدامة',
      en: 'Sustainable Digital Practices',
      fr: 'Numérique responsable',
    },
    points: {
      ar: [
        'التوعية بالأثر البيئي للتقنيات الرقمية ومراكز البيانات.',
        'تشجيع الاستخدام المسؤول للأجهزة الإلكترونية والذكاء الاصطناعي.',
        'نشر عادات رقمية موفّرة للطاقة ومطيلة لعمر الأجهزة.',
      ],
      en: [
        'Raise awareness about the environmental impact of digital tools.',
        'Encourage responsible use of electronics and AI.',
        'Promote energy-efficient digital habits and device longevity.',
      ],
      fr: [
        'Sensibiliser à l’impact environnemental du numérique.',
        'Encourager un usage raisonné des appareils et de l’IA.',
        'Promouvoir des habitudes numériques sobres en énergie.',
      ],
    },
  },
  {
    id: 'community-action',
    number: '06',
    iconName: 'Sprout',
    title: {
      ar: 'العمل الميداني',
      en: 'Community Action',
      fr: 'Action de terrain',
    },
    points: {
      ar: [
        'تنظيم حملات توعية وورشات تطبيقية داخل المعهد.',
        'تشجيع الأنشطة البيئية العملية كالتشجير والنظافة.',
        'التعاون مع المؤسسات والجمعيات المحلية.',
      ],
      en: [
        'Organize awareness campaigns and hands-on workshops.',
        'Encourage practical activities such as planting and cleanups.',
        'Collaborate with local institutions and community partners.',
      ],
      fr: [
        'Organiser des campagnes et des ateliers pratiques.',
        'Encourager les actions concrètes de plantation et de propreté.',
        'Collaborer avec les institutions et acteurs locaux.',
      ],
    },
  },
];

export const AWARENESS_TOPICS: AwarenessTopic[] = [
  {
    id: 'climate-change',
    number: '01',
    iconName: 'ThermometerSun',
    title: { ar: 'التغير المناخي', en: 'Climate Change', fr: 'Changement climatique' },
    summary: {
      ar: 'يؤدي تراكم الغازات الدفيئة الناتجة عن حرق الوقود الأحفوري وتغير استخدامات الأراضي إلى ارتفاع متوسط حرارة الأرض وتزايد موجات الجفاف والحر الشديد.',
      en: 'Greenhouse gas emissions from fossil fuels and land-use change intensify global warming, heatwaves, and erratic rainfall.',
      fr: 'Les émissions de gaz à effet de serre accentuent le réchauffement global, les vagues de chaleur et la sécheresse.',
    },
    keyFact: {
      ar: 'تشهد منطقة البحر الأبيض المتوسط وشمال إفريقيا احترارًا أسرع من المتوسط العالمي.',
      en: 'The Mediterranean and North African basin is warming faster than the global average.',
      fr: 'Le bassin méditerranéen et l’Afrique du Nord se réchauffent plus vite que la moyenne mondiale.',
    },
    localRelevance: {
      ar: 'في دوز وقبلي، يضاعف ارتفاع الحرارة معدلات التبخر ويزيد الحاجة للتبريد والطاقة.',
      en: 'In Douz and Kebili, higher summer peaks increase evaporation and household cooling demand.',
      fr: 'À Douz et Kébili, la hausse des températures accroît l’évaporation et les besoins en refroidissement.',
    },
  },
  {
    id: 'water-scarcity',
    number: '02',
    iconName: 'Droplets',
    title: { ar: 'ندرة المياه', en: 'Water Scarcity', fr: 'Rareté de l’eau' },
    summary: {
      ar: 'المياه العذبة مورد محدود، وتؤدي الضغوط السكانية والزراعية والتغير المناخي إلى استنزاف الموائد المائية الجوفية والسطحية.',
      en: 'Freshwater is finite; climate shifts and rising demand place heavy pressure on aquifers and surface reserves.',
      fr: 'L’eau douce est limitée ; la demande croissante et le climat pèsent fortement sur les nappes phréatiques.',
    },
    keyFact: {
      ar: 'تُصنّف تونس ضمن البلدان التي تعاني إجهادًا مائيًا مرتفعًا بأقل من 450 م³ للفرد سنويًا.',
      en: 'Tunisia experiences high water stress, with renewable freshwater resources below 450 m³ per capita per year.',
      fr: 'La Tunisie connaît un stress hydrique élevé avec moins de 450 m³ d’eau renouvelable par habitant et par an.',
    },
    localRelevance: {
      ar: 'تعتمد واحات دوز على موائد مائية عميقة غير متجددة تقريبًا، ما يجعل ترشيد كل قطرة أولوية حيوية.',
      en: 'Douz oases depend on deep desert aquifers that recharge very slowly, making water conservation vital.',
      fr: 'Les oasis de Douz dépendent de nappes profondes peu renouvelables, rendant chaque économie d’eau essentielle.',
    },
  },
  {
    id: 'waste-management',
    number: '03',
    iconName: 'Recycle',
    title: { ar: 'إدارة النفايات', en: 'Waste Management', fr: 'Gestion des déchets' },
    summary: {
      ar: 'تراكم البلاستيك والنفايات غير المفروزة يلوّث التربة والمياه الجوفية، بينما يتيح الفرز والتدوير استعادة المواد والطاقة.',
      en: 'Unsorted waste and single-use plastics pollute landscapes and soils, whereas sorting and composting recover valuable resources.',
      fr: 'Les déchets non triés et plastiques polluent les sols, tandis que le tri et le compostage valorisent les ressources.',
    },
    keyFact: {
      ar: 'تمثّل المواد العضوية القابلة للتسميد أكثر من نصف النفايات المنزلية في تونس.',
      en: 'Organic compostable matter makes up over half of typical household waste in Tunisia.',
      fr: 'La matière organique compostable représente plus de la moitié des déchets ménagers en Tunisie.',
    },
    localRelevance: {
      ar: 'يساعد الفرز في المعهد وتثمين مخلفات النخيل على حماية الواحات من التلوث البلاستيكي.',
      en: 'Campus sorting and valorizing palm fronds help protect Douz’s oasis perimeter from plastic litter.',
      fr: 'Le tri au lycée et la valorisation des déchets verts protègent la palmeraie des déchets plastiques.',
    },
  },
  {
    id: 'biodiversity-loss',
    number: '04',
    iconName: 'Leaf',
    title: { ar: 'فقدان التنوع البيولوجي', en: 'Biodiversity Loss', fr: 'Érosion de la biodiversité' },
    summary: {
      ar: 'تتراجع أعداد الكائنات الحية وتختل السلاسل الغذائية عندما تتدهور المواطن الطبيعية بسبب التوسع العمراني والتلوث والجفاف.',
      en: 'Habitats and species decline when ecosystems face fragmentation, pollution, monoculture, and prolonged drought.',
      fr: 'Les espèces et habitats régressent sous l’effet de la pollution, de l’urbanisation et des sécheresses.',
    },
    keyFact: {
      ar: 'تشكل الواحات ملاجئ حيوية فريدة للطيور والنباتات والحشرات الملقحة في المناطق الصحراوية.',
      en: 'Desert oases act as irreplaceable biodiversity refuges for pollinators, birds, and multi-layered crops.',
      fr: 'Les oasis constituent des refuges de biodiversité irremplaçables pour les oiseaux, pollinisateurs et cultures.',
    },
    localRelevance: {
      ar: 'صون النخيل والأشجار المثمرة والنباتات الطبية المحلية يحافظ على التوازن الإيكولوجي بقبلي.',
      en: 'Preserving diverse date cultivars, fruit trees, and native desert flora sustains Kebili’s ecological balance.',
      fr: 'Préserver la diversité des palmiers et plantes locales maintient l’équilibre écologique de Kébili.',
    },
  },
  {
    id: 'soil-degradation',
    number: '05',
    iconName: 'Mountain',
    title: { ar: 'تدهور التربة والتصحر', en: 'Soil Degradation', fr: 'Dégradation des sols' },
    summary: {
      ar: 'تفقد التربة خصوبتها بسبب التملح والتعرية الريحية والزحف الرملي والاستغلال المفرط دون غطاء نباتي حامٍ.',
      en: 'Soils lose fertility through salinization, wind erosion, sand encroachment, and loss of organic cover.',
      fr: 'Les sols s’appauvrissent sous l’effet de la salinisation, de l’érosion éolienne et de l’avancée des sables.',
    },
    keyFact: {
      ar: 'يُعد التصحر وتملح التربة من أبرز التحديات البيئية في المناطق القاحلة وشبه القاحلة.',
      en: 'Desertification and soil salinization are primary threats across arid and semi-arid basins.',
      fr: 'La désertification et la salinisation sont des menaces majeures en zones arides.',
    },
    localRelevance: {
      ar: 'الأحزمة الخضراء ومصدات الرياح والري المحكم تحمي واحات دوز من زحف الرمال.',
      en: 'Green windbreaks, palm-frond barriers, and smart irrigation protect Douz oases from sand encroachment.',
      fr: 'Les brise-vent végétaux et l’irrigation maîtrisée protègent les oasis de Douz contre l’ensablement.',
    },
  },
  {
    id: 'air-pollution',
    number: '06',
    iconName: 'Wind',
    title: { ar: 'تلوث الهواء', en: 'Air Pollution', fr: 'Pollution de l’air' },
    summary: {
      ar: 'تنبعث الجسيمات الدقيقة والملوثات من حركة المرور وحرق النفايات والعواصف الرملية، مما يؤثر مباشرة على صحة الجهاز التنفسي.',
      en: 'Fine particles from vehicle exhaust, open waste burning, and dust storms directly impact respiratory and cardiovascular health.',
      fr: 'Les particules issues du trafic, du brûlage des déchets et des vents de sable affectent la santé respiratoire.',
    },
    keyFact: {
      ar: 'الصحة البشرية وجودة الهواء مترابطتان؛ تقليل الانبعاثات يحمي الرئتين والمناخ معًا.',
      en: 'Human respiratory health and clean air are inseparable; cutting combustion protects both lungs and climate.',
      fr: 'La santé respiratoire et la qualité de l’air sont indissociables ; réduire les émissions protège santé et climat.',
    },
    localRelevance: {
      ar: 'منع حرق المخلفات وتشجيع التنقل النشط والمشترك يحسّنان جودة الهواء في الأحياء والمدارس.',
      en: 'Avoiding open burning of yard waste and encouraging walking or transit improve neighborhood air quality.',
      fr: 'Éviter le brûlage à l’air libre et favoriser la mobilité douce améliorent la qualité de l’air local.',
    },
  },
  {
    id: 'energy-consumption',
    number: '07',
    iconName: 'Zap',
    title: { ar: 'استهلاك الطاقة', en: 'Energy Consumption', fr: 'Consommation énergétique' },
    summary: {
      ar: 'يعتمد جزء كبير من الكهرباء والنقل على مصادر أحفورية، ما يجعل كفاءة الطاقة والانتقال إلى الطاقة المتجددة ضرورة ملحة.',
      en: 'Most electricity and transport still rely on fossil fuels, making energy efficiency and renewables essential.',
      fr: 'La majorité de l’énergie repose encore sur les fossiles, rendant l’efficacité et le solaire indispensables.',
    },
    keyFact: {
      ar: 'تتمتع ولاية قبلي ودوز بإشعاع شمسي مرتفع يجعل الطاقة الشمسية خيارًا واعدًا جدًا.',
      en: 'Southern Tunisia enjoys abundant solar irradiance, giving Douz strong potential for clean solar energy.',
      fr: 'Le Sud tunisien bénéficie d’un fort ensoleillement, idéal pour le développement du solaire.',
    },
    localRelevance: {
      ar: 'الوعي بالنجاعة الطاقية (العزل الحراري، مصابيح LED، تقليل التكييف المفرط) يخفض الفاتورة والانبعاثات معًا.',
      en: 'Simple efficiency—LED lighting, shading, and moderate cooling—cuts both electricity bills and emissions.',
      fr: 'L’éclairage LED, l’isolation et une climatisation raisonnée réduisent factures et émissions.',
    },
  },
  {
    id: 'digital-ai-impact',
    number: '08',
    iconName: 'Server',
    title: { ar: 'الأثر البيئي للرقمنة والذكاء الاصطناعي', en: 'Environmental Impact of Digital & AI', fr: 'Impact du numérique et de l’IA' },
    summary: {
      ar: 'تستهلك الخوادم ومراكز البيانات وتصنيع الهواتف والحواسيب كميات متنامية من الكهرباء والمياه والمعادن النادرة.',
      en: 'Manufacturing devices and running data centers, cloud storage, and AI models require electricity, water for cooling, and critical minerals.',
      fr: 'La fabrication des appareils, les centres de données et l’IA consomment de l’électricité, de l’eau et des métaux rares.',
    },
    keyFact: {
      ar: 'تصنيع الجهاز الإلكتروني الواحد يمثل غالبًا النسبة الأكبر من بصمته الكربونية مقارنة باستخدامه اليومي.',
      en: 'Device manufacturing typically accounts for the largest share of a smartphone or laptop’s lifecycle footprint.',
      fr: 'La fabrication d’un appareil représente souvent la plus grande part de son empreinte sur tout son cycle de vie.',
    },
    localRelevance: {
      ar: 'الاستخدام الواعي للذكاء الاصطناعي وإطالة عمر الأجهزة سنتين إضافيتين يقللان الأثر الرقمي بشكل ملموس.',
      en: 'Purposeful AI queries and keeping devices two extra years significantly reduce digital resource demand.',
      fr: 'Un usage réfléchi de l’IA et garder ses appareils deux ans de plus réduisent nettement l’impact numérique.',
    },
  },
];
