import {
  CalculatorAnswers,
  CategoryBreakdown,
  FootprintResults,
  Language,
  LocalizedText,
  RecommendationItem,
} from '../types/club';

export interface QuestionOption<T extends string = string> {
  value: T;
  label: LocalizedText;
}

export interface QuestionDefinition<K extends keyof CalculatorAnswers = keyof CalculatorAnswers> {
  id: K;
  step: 1 | 2 | 3 | 4 | 5;
  label: LocalizedText;
  helper?: LocalizedText;
  options: QuestionOption<CalculatorAnswers[K]>[];
}

export const EMPTY_CALCULATOR_ANSWERS: Partial<CalculatorAnswers> = {};

export const CALCULATOR_STEPS: {
  step: 1 | 2 | 3 | 4 | 5;
  title: LocalizedText;
  subtitle: LocalizedText;
}[] = [
  {
    step: 1,
    title: { ar: 'التنقل والمواصلات', en: 'Transportation', fr: 'Transport et mobilité' },
    subtitle: {
      ar: 'وسائل التنقل اليومية والمسافات المقطوعة',
      en: 'Daily travel modes and commute distances',
      fr: 'Modes de déplacement quotidiens et distances',
    },
  },
  {
    step: 2,
    title: { ar: 'استهلاك الطاقة', en: 'Energy Consumption', fr: 'Consommation d’énergie' },
    subtitle: {
      ar: 'مصادر الطاقة المنزلية والتكييف والأجهزة الكهربائية',
      en: 'Home energy, cooling, and electrical appliances',
      fr: 'Énergie domestique, climatisation et appareils',
    },
  },
  {
    step: 3,
    title: { ar: 'الغذاء والاستهلاك الغذائي', en: 'Food Consumption', fr: 'Alimentation' },
    subtitle: {
      ar: 'النظام الغذائي، المنتجات المحلية والموسمية، وهدر الطعام',
      en: 'Diet choices, local & seasonal produce, and food waste',
      fr: 'Choix alimentaires, produits locaux et gaspillage',
    },
  },
  {
    step: 4,
    title: { ar: 'استهلاك المياه', en: 'Water Consumption', fr: 'Consommation d’eau' },
    subtitle: {
      ar: 'عادات ترشيد المياه وحماية الموارد المائية الثمينة',
      en: 'Daily water use and conservation habits',
      fr: 'Usages quotidiens de l’eau et gestes d’économie',
    },
  },
  {
    step: 5,
    title: { ar: 'الاستهلاك والرقمنة', en: 'Consumption & Digital Habits', fr: 'Consommation et numérique' },
    subtitle: {
      ar: 'المشتريات وإعادة التدوير واستخدام الخدمات الرقمية والذكاء الاصطناعي',
      en: 'Purchasing, recycling, streaming, and AI usage',
      fr: 'Achats, recyclage, services numériques et IA',
    },
  },
];

export const CALCULATOR_QUESTIONS: QuestionDefinition[] = [
  // STEP 1: TRANSPORTATION
  {
    id: 'primaryMode',
    step: 1,
    label: {
      ar: 'ما هي وسيلة التنقل التي تعتمدها غالبًا؟',
      en: 'How do you usually travel?',
      fr: 'Quel moyen de transport utilisez-vous le plus souvent ?',
    },
    options: [
      { value: 'walk_bike', label: { ar: 'المشي أو الدراجة الهوائية', en: 'Walking or cycling', fr: 'Marche ou vélo' } },
      { value: 'public_transit', label: { ar: 'النقل العمومي (حافلة / نقل جماعي)', en: 'Public transportation', fr: 'Transports en commun' } },
      { value: 'carpool', label: { ar: 'سيارة مشتركة (تشارك الركوب)', en: 'Carpooling', fr: 'Covoiturage' } },
      { value: 'motorcycle', label: { ar: 'دراجة نارية', en: 'Motorcycle / scooter', fr: 'Moto ou scooter' } },
      { value: 'private_car', label: { ar: 'سيارة خاصة', en: 'Private car', fr: 'Voiture individuelle' } },
    ],
  },
  {
    id: 'carFrequency',
    step: 1,
    label: {
      ar: 'ما مدى تكرار استخدامك للسيارة الخاصة؟',
      en: 'How often do you use a private car?',
      fr: 'À quelle fréquence utilisez-vous une voiture individuelle ?',
    },
    options: [
      { value: 'never', label: { ar: 'أبدًا', en: 'Never', fr: 'Jamais' } },
      { value: 'rarely', label: { ar: 'نادرًا (أقل من مرة أسبوعيًا)', en: 'Rarely (under once a week)', fr: 'Rarement (< 1 fois / semaine)' } },
      { value: 'weekly', label: { ar: 'عدة مرات في الأسبوع', en: 'Several times a week', fr: 'Plusieurs fois par semaine' } },
      { value: 'daily', label: { ar: 'يوميًا', en: 'Daily', fr: 'Tous les jours' } },
    ],
  },
  {
    id: 'transitFrequency',
    step: 1,
    label: {
      ar: 'ما مدى تكرار استخدامك لوسائل النقل العمومي؟',
      en: 'How often do you use public transportation?',
      fr: 'À quelle fréquence utilisez-vous les transports en commun ?',
    },
    options: [
      { value: 'daily', label: { ar: 'يوميًا', en: 'Daily', fr: 'Tous les jours' } },
      { value: 'regularly', label: { ar: 'بانتظام (3–4 أيام أسبوعيًا)', en: 'Regularly (3–4 days/week)', fr: 'Régulièrement (3–4 j/semaine)' } },
      { value: 'occasionally', label: { ar: 'أحيانًا', en: 'Occasionally', fr: 'Occasionnellement' } },
      { value: 'never', label: { ar: 'نادرًا أو أبدًا', en: 'Rarely or never', fr: 'Rarement ou jamais' } },
    ],
  },
  {
    id: 'activeFrequency',
    step: 1,
    label: {
      ar: 'ما مدى مداومتك على المشي أو ركوب الدراجة للتنقل؟',
      en: 'How frequently do you walk or cycle?',
      fr: 'À quelle fréquence marchez-vous ou faites-vous du vélo ?',
    },
    options: [
      { value: 'daily', label: { ar: 'يوميًا', en: 'Daily', fr: 'Tous les jours' } },
      { value: 'often', label: { ar: 'غالبًا', en: 'Often', fr: 'Souvent' } },
      { value: 'occasionally', label: { ar: 'أحيانًا', en: 'Occasionally', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'نادرًا', en: 'Rarely', fr: 'Rarement' } },
    ],
  },
  {
    id: 'dailyDistance',
    step: 1,
    label: {
      ar: 'ما هي المسافة التقريبية التي تقطعها يوميًا؟',
      en: 'Approximately how far do you travel daily?',
      fr: 'Quelle distance parcourez-vous approximativement par jour ?',
    },
    options: [
      { value: 'under_5', label: { ar: 'أقل من 5 كم', en: 'Less than 5 km', fr: 'Moins de 5 km' } },
      { value: '5_15', label: { ar: 'بين 5 و15 كم', en: '5 to 15 km', fr: '5 à 15 km' } },
      { value: '15_35', label: { ar: 'بين 15 و35 كم', en: '15 to 35 km', fr: '15 à 35 km' } },
      { value: 'over_35', label: { ar: 'أكثر من 35 كم', en: 'More than 35 km', fr: 'Plus de 35 km' } },
    ],
  },

  // STEP 2: ENERGY CONSUMPTION
  {
    id: 'homeEnergySource',
    step: 2,
    label: {
      ar: 'ما نوع الطاقة الرئيسي المستخدم في منزلك؟',
      en: 'What type of energy do you primarily use at home?',
      fr: 'Quel type d’énergie utilisez-vous principalement à la maison ?',
    },
    options: [
      { value: 'solar_hybrid', label: { ar: 'طاقة شمسية + كهرباء الشبكة', en: 'Solar panels + grid electricity', fr: 'Solaire + réseau électrique' } },
      { value: 'grid_lpg', label: { ar: 'كهرباء الشبكة الوطنية والغاز الطبيعي/المنزلي', en: 'National grid electricity & natural gas/LPG', fr: 'Réseau électrique et gaz domestique' } },
      { value: 'mainly_fossil_lpg', label: { ar: 'اعتماد مرتفع على قوارير الغاز أو الوقود التقليدي', en: 'High reliance on bottled gas / fossil fuel heating', fr: 'Forte dépendance au gaz en bouteille / combustibles' } },
    ],
  },
  {
    id: 'acUsage',
    step: 2,
    label: {
      ar: 'ما مدى استخدامك لمكيف الهواء؟',
      en: 'How often do you use air conditioning?',
      fr: 'À quelle fréquence utilisez-vous la climatisation ?',
    },
    options: [
      { value: 'never_rarely', label: { ar: 'نادرًا أو بدون تكييف (تهوية طبيعية)', en: 'Never or rarely (natural ventilation)', fr: 'Jamais ou rarement (ventilation naturelle)' } },
      { value: 'moderate_summer', label: { ar: 'باعتدال خلال ذروة الصيف فقط', en: 'Moderately during peak summer only', fr: 'Modérément en plein été uniquement' } },
      { value: 'frequent_summer', label: { ar: 'بشكل متكرر في أشهر الحر', en: 'Frequently during warm months', fr: 'Fréquemment durant les mois chauds' } },
      { value: 'year_round_heavy', label: { ar: 'استخدام مكثف معظم السنة', en: 'Heavy use across most of the year', fr: 'Usage intensif presque toute l’année' } },
    ],
  },
  {
    id: 'deviceHours',
    step: 2,
    label: {
      ar: 'كم ساعة يوميًا تستخدم الأجهزة الإلكترونية (حاسوب، تلفاز، هاتف)؟',
      en: 'How many hours per day do you use electronic devices?',
      fr: 'Combien d’heures par jour utilisez-vous des appareils électroniques ?',
    },
    options: [
      { value: 'under_2', label: { ar: 'أقل من ساعتين', en: 'Less than 2 hours', fr: 'Moins de 2 heures' } },
      { value: '2_5', label: { ar: 'من 2 إلى 5 ساعات', en: '2 to 5 hours', fr: '2 à 5 heures' } },
      { value: '5_8', label: { ar: 'من 5 إلى 8 ساعات', en: '5 to 8 hours', fr: '5 à 8 heures' } },
      { value: 'over_8', label: { ar: 'أكثر من 8 ساعات', en: 'More than 8 hours', fr: 'Plus de 8 heures' } },
    ],
  },
  {
    id: 'switchOffHabit',
    step: 2,
    label: {
      ar: 'هل تقوم بإطفاء الأنوار والأجهزة الإلكترونية عند عدم الحاجة إليها؟',
      en: 'Do you switch off lights and electronic devices when they are not needed?',
      fr: 'Éteignez-vous les lumières et appareils lorsqu’ils ne sont pas utilisés ?',
    },
    options: [
      { value: 'always', label: { ar: 'دائمًا', en: 'Always', fr: 'Toujours' } },
      { value: 'usually', label: { ar: 'غالبًا', en: 'Usually', fr: 'Habituellement' } },
      { value: 'sometimes', label: { ar: 'أحيانًا', en: 'Sometimes', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'نادرًا', en: 'Rarely', fr: 'Rarement' } },
    ],
  },

  // STEP 3: FOOD CONSUMPTION
  {
    id: 'meatFrequency',
    step: 3,
    label: {
      ar: 'ما مدى تكرار تناولك للحوم الحمراء والدواجن؟',
      en: 'How frequently do you consume meat?',
      fr: 'À quelle fréquence consommez-vous de la viande ?',
    },
    options: [
      { value: 'rarely_never', label: { ar: 'نادرًا أو نظام نباتي', en: 'Rarely or plant-based', fr: 'Rarement ou alimentation végétale' } },
      { value: '1_2_week', label: { ar: '1 إلى 2 مرات أسبوعيًا', en: '1–2 times per week', fr: '1 à 2 fois par semaine' } },
      { value: '3_5_week', label: { ar: '3 إلى 5 مرات أسبوعيًا', en: '3–5 times per week', fr: '3 à 5 fois par semaine' } },
      { value: 'daily', label: { ar: 'يوميًا تقريبًا', en: 'Almost daily', fr: 'Presque tous les jours' } },
    ],
  },
  {
    id: 'localFood',
    step: 3,
    label: {
      ar: 'كم مرة تتناول أغذية منتجة محليًا؟',
      en: 'How often do you eat locally produced food?',
      fr: 'À quelle fréquence mangez-vous des produits locaux ?',
    },
    options: [
      { value: 'always_often', label: { ar: 'دائمًا أو غالبًا', en: 'Always or often', fr: 'Toujours ou souvent' } },
      { value: 'sometimes', label: { ar: 'أحيانًا', en: 'Sometimes', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'نادرًا (أغلبها مستورد أو مصنع)', en: 'Rarely (mostly imported/packaged)', fr: 'Rarement (surtout importés/transformés)' } },
    ],
  },
  {
    id: 'seasonalFood',
    step: 3,
    label: {
      ar: 'هل تحرص على استهلاك المنتجات الموسمية؟',
      en: 'Do you consume seasonal products?',
      fr: 'Consommez-vous des produits de saison ?',
    },
    options: [
      { value: 'always_often', label: { ar: 'نعم، غالبًا', en: 'Yes, mostly', fr: 'Oui, la plupart du temps' } },
      { value: 'sometimes', label: { ar: 'أحيانًا', en: 'Sometimes', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'لا أراعي الموسمية عادة', en: 'Rarely consider seasonality', fr: 'Rarement' } },
    ],
  },
  {
    id: 'foodWaste',
    step: 3,
    label: {
      ar: 'ما حجم الهدر الغذائي المعتاد لديك؟',
      en: 'How much food do you typically waste?',
      fr: 'Quelle quantité de nourriture gaspillez-vous habituellement ?',
    },
    options: [
      { value: 'minimal', label: { ar: 'قليل جدًا (نستفيد من البقايا)', en: 'Minimal (almost none)', fr: 'Très faible (quasi nul)' } },
      { value: 'moderate', label: { ar: 'متوسط أحيانًا', en: 'Moderate occasionally', fr: 'Modéré parfois' } },
      { value: 'significant', label: { ar: 'ملحوظ أسبوعيًا', en: 'Significant weekly waste', fr: 'Important chaque semaine' } },
    ],
  },

  // STEP 4: WATER CONSUMPTION
  {
    id: 'showerDuration',
    step: 4,
    label: {
      ar: 'كم تستغرق مدة الاستحمام اليومي عادةً؟',
      en: 'How long are your daily showers?',
      fr: 'Combien de temps durent vos douches quotidiennes ?',
    },
    options: [
      { value: 'under_5', label: { ar: 'أقل من 5 دقائق', en: 'Under 5 minutes', fr: 'Moins de 5 minutes' } },
      { value: '5_10', label: { ar: 'من 5 إلى 10 دقائق', en: '5 to 10 minutes', fr: '5 à 10 minutes' } },
      { value: '10_15', label: { ar: 'من 10 إلى 15 دقيقة', en: '10 to 15 minutes', fr: '10 à 15 minutes' } },
      { value: 'over_15', label: { ar: 'أكثر من 15 دقيقة', en: 'More than 15 minutes', fr: 'Plus de 15 minutes' } },
    ],
  },
  {
    id: 'runningWater',
    step: 4,
    label: {
      ar: 'هل تترك صنبور المياه مفتوحًا دون حاجة أثناء الغسل أو تنظيف الأسنان؟',
      en: 'Do you leave the water running unnecessarily?',
      fr: 'Laissez-vous couler l’eau inutilement ?',
    },
    options: [
      { value: 'never', label: { ar: 'أبدًا، أغلقه فورًا', en: 'Never, I turn it off', fr: 'Jamais, je ferme le robinet' } },
      { value: 'occasionally', label: { ar: 'أحيانًا دون انتباه', en: 'Occasionally', fr: 'Occasionnellement' } },
      { value: 'often', label: { ar: 'غالبًا', en: 'Often', fr: 'Souvent' } },
    ],
  },
  {
    id: 'waterSavingHabits',
    step: 4,
    label: {
      ar: 'هل تطبق عادات لترشيد المياه (مرشدات الصنبور، إعادة استخدام المياه للري...)؟',
      en: 'Do you practice water-saving habits?',
      fr: 'Pratiquez-vous des gestes d’économie d’eau ?',
    },
    options: [
      { value: 'consistently', label: { ar: 'بانتظام', en: 'Consistently', fr: 'Régulièrement' } },
      { value: 'sometimes', label: { ar: 'أحيانًا', en: 'Sometimes', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'نادرًا', en: 'Rarely', fr: 'Rarement' } },
    ],
  },
  {
    id: 'waterIntensive',
    step: 4,
    label: {
      ar: 'ما مدى ممارستك لأنشطة كثيفة الاستهلاك للمياه (غسل السيارات بالخرطوم، السقي المفرط، حوض الاستحمام)؟',
      en: 'How frequently do you use water-intensive activities?',
      fr: 'À quelle fréquence pratiquez-vous des activités très consommatrices d’eau ?',
    },
    options: [
      { value: 'rarely', label: { ar: 'نادرًا أو أبدًا', en: 'Rarely or never', fr: 'Rarement ou jamais' } },
      { value: 'monthly', label: { ar: 'شهريًا', en: 'Monthly', fr: 'Chaque mois' } },
      { value: 'weekly', label: { ar: 'أسبوعيًا', en: 'Weekly', fr: 'Chaque semaine' } },
    ],
  },

  // STEP 5: CONSUMPTION & DIGITAL HABITS
  {
    id: 'newClothes',
    step: 5,
    label: {
      ar: 'كم مرة تشتري ملابس جديدة؟',
      en: 'How often do you purchase new clothes?',
      fr: 'À quelle fréquence achetez-vous des vêtements neufs ?',
    },
    options: [
      { value: 'rarely_secondhand', label: { ar: 'نادرًا أو أعتمد على الإهداء وإعادة الاستعمال', en: 'Rarely or choose secondhand/repair', fr: 'Rarement ou seconde main' } },
      { value: 'seasonal', label: { ar: 'موسميًا عند الحاجة فقط', en: 'Seasonally, only when needed', fr: 'À chaque saison, selon les besoins' } },
      { value: 'monthly', label: { ar: 'شهريًا', en: 'Monthly', fr: 'Tous les mois' } },
      { value: 'frequent', label: { ar: 'بشكل متكرر جدًا', en: 'Very frequently', fr: 'Très fréquemment' } },
    ],
  },
  {
    id: 'deviceReplacement',
    step: 5,
    label: {
      ar: 'ما وتيرة استبدالك للأجهزة الإلكترونية (الهاتف، الحاسوب)؟',
      en: 'How frequently do you replace electronic devices?',
      fr: 'À quelle fréquence remplacez-vous vos appareils électroniques ?',
    },
    options: [
      { value: 'over_4_years', label: { ar: 'كل 4 سنوات فأكثر (مع الصيانة)', en: 'Every 4+ years (with repair)', fr: 'Tous les 4 ans ou plus (réparation)' } },
      { value: '2_4_years', label: { ar: 'كل 2 إلى 4 سنوات', en: 'Every 2 to 4 years', fr: 'Tous les 2 à 4 ans' } },
      { value: 'every_1_2_years', label: { ar: 'كل سنة إلى سنتين', en: 'Every 1 to 2 years', fr: 'Tous les 1 à 2 ans' } },
    ],
  },
  {
    id: 'recycleReuse',
    step: 5,
    label: {
      ar: 'هل تفرز النفايات لإعادة التدوير أو تعيد استخدام المنتجات؟',
      en: 'Do you recycle or reuse products?',
      fr: 'Recyclez-vous ou réutilisez-vous les produits ?',
    },
    options: [
      { value: 'always', label: { ar: 'دائمًا', en: 'Always', fr: 'Toujours' } },
      { value: 'often', label: { ar: 'غالبًا', en: 'Often', fr: 'Souvent' } },
      { value: 'sometimes', label: { ar: 'أحيانًا', en: 'Sometimes', fr: 'Parfois' } },
      { value: 'rarely', label: { ar: 'نادرًا', en: 'Rarely', fr: 'Rarement' } },
    ],
  },
  {
    id: 'streamingDigital',
    step: 5,
    label: {
      ar: 'ما مدى استخدامك لبث الفيديو والخدمات السحابية؟',
      en: 'How often do you stream videos or use digital services?',
      fr: 'À quelle fréquence regardez-vous des vidéos en streaming ou utilisez-vous des services cloud ?',
    },
    helper: {
      ar: 'للخدمات الرقمية بصمة بيئية عبر استهلاك الكهرباء ومراكز البيانات والبنية التحتية الحاسوبية، لكنها تبقى جزءًا واحدًا ضمن منظومة أوسع تشمل النقل والطاقة والغذاء.',
      en: 'Digital services carry an environmental footprint through electricity use, computing infrastructure, and data centers—though they are one piece alongside transport, energy, and food.',
      fr: 'Les services numériques ont une empreinte liée à l’électricité, aux équipements et aux centres de données, tout en restant un facteur parmi d’autres (transport, énergie, alimentation).',
    },
    options: [
      { value: 'light', label: { ar: 'محدود (أقل من ساعة يوميًا)', en: 'Light (< 1 hour/day)', fr: 'Modéré (< 1 h/jour)' } },
      { value: 'moderate', label: { ar: 'متوسط (1–3 ساعات يوميًا)', en: 'Moderate (1–3 hours/day)', fr: 'Moyen (1–3 h/jour)' } },
      { value: 'heavy', label: { ar: 'مكثف (أكثر من 3 ساعات بجودة عالية)', en: 'Heavy (3+ hours/day in HD/4K)', fr: 'Élevé (3 h+/jour en HD/4K)' } },
    ],
  },
  {
    id: 'aiTools',
    step: 5,
    label: {
      ar: 'ما مدى استخدامك لأدوات الذكاء الاصطناعي؟',
      en: 'How frequently do you use AI tools?',
      fr: 'À quelle fréquence utilisez-vous des outils d’intelligence artificielle ?',
    },
    options: [
      { value: 'rarely', label: { ar: 'نادرًا', en: 'Rarely', fr: 'Rarement' } },
      { value: 'weekly', label: { ar: 'عدة مرات أسبوعيًا', en: 'A few times a week', fr: 'Quelques fois par semaine' } },
      { value: 'daily_moderate', label: { ar: 'يوميًا للضرورة الدراسية/المهنية', en: 'Daily for study/work tasks', fr: 'Quotidiennement pour étudier/travailler' } },
      { value: 'daily_heavy', label: { ar: 'استخدام مكثف ومتواصل يوميًا', en: 'Heavy daily generation & queries', fr: 'Usage intensif chaque jour' } },
    ],
  },
];

// Documented estimation benchmarks & transparent conversion factors
const CARBON_UPTAKE_GHA_PER_KG_CO2 = 0.00027; // GFN forest carbon sequestration ~3.7 t CO2/ha/yr with forest EQF ~1.28

export function calculateFootprint(answers: CalculatorAnswers): FootprintResults {
  // 1. TRANSPORTATION (ADEME / DEFRA per-km factors * 330 active days/yr)
  const dailyKmMap: Record<CalculatorAnswers['dailyDistance'], number> = {
    under_5: 3,
    '5_15': 10,
    '15_35': 24,
    over_35: 45,
  };
  const modeEmissionFactor: Record<CalculatorAnswers['primaryMode'], number> = {
    walk_bike: 0,
    public_transit: 0.089, // Bus / shared transit kg CO2e/pkm
    carpool: 0.075,
    motorcycle: 0.103,
    private_car: 0.192, // Average passenger car kg CO2e/km
  };
  const carFreqMultiplier: Record<CalculatorAnswers['carFrequency'], number> = {
    never: 0.75,
    rarely: 0.9,
    weekly: 1.15,
    daily: 1.35,
  };
  const activeBonus: Record<CalculatorAnswers['activeFrequency'], number> = {
    daily: 0.75,
    often: 0.88,
    occasionally: 1.0,
    rarely: 1.12,
  };
  const transitBonus: Record<CalculatorAnswers['transitFrequency'], number> = {
    daily: 0.85,
    regularly: 0.92,
    occasionally: 1.0,
    never: 1.08,
  };

  const baseKm = dailyKmMap[answers.dailyDistance] * 330;
  const rawTransportKg =
    baseKm *
    modeEmissionFactor[answers.primaryMode] *
    carFreqMultiplier[answers.carFrequency] *
    activeBonus[answers.activeFrequency] *
    transitBonus[answers.transitFrequency];
  // Add modest baseline for occasional intercity trips
  const transportKg = Math.round(rawTransportKg + 90);
  const transportScore = Math.min(100, Math.round((transportKg / 2600) * 100));
  const transportGha = Number((transportKg * CARBON_UPTAKE_GHA_PER_KG_CO2).toFixed(2));

  // 2. ENERGY CONSUMPTION (Tunisia grid intensity ~0.46 kg CO2e/kWh + LPG)
  const sourceMultiplier: Record<CalculatorAnswers['homeEnergySource'], number> = {
    solar_hybrid: 0.42,
    grid_lpg: 1.0,
    mainly_fossil_lpg: 1.25,
  };
  const acKwhYear: Record<CalculatorAnswers['acUsage'], number> = {
    never_rarely: 120,
    moderate_summer: 520,
    frequent_summer: 1050,
    year_round_heavy: 1950,
  };
  const deviceKwhYear: Record<CalculatorAnswers['deviceHours'], number> = {
    under_2: 110,
    '2_5': 240,
    '5_8': 400,
    over_8: 620,
  };
  const switchOffMultiplier: Record<CalculatorAnswers['switchOffHabit'], number> = {
    always: 0.86,
    usually: 0.95,
    sometimes: 1.08,
    rarely: 1.2,
  };

  const baseHouseholdKwh = 780; // lighting, fridge, appliances per person share
  const totalKwh =
    (baseHouseholdKwh + acKwhYear[answers.acUsage] + deviceKwhYear[answers.deviceHours]) *
    switchOffMultiplier[answers.switchOffHabit];
  const lpgKgCo2 = answers.homeEnergySource === 'mainly_fossil_lpg' ? 380 : 210;
  const energyKg = Math.round(totalKwh * 0.46 * sourceMultiplier[answers.homeEnergySource] + lpgKgCo2);
  const energyScore = Math.min(100, Math.round((energyKg / 1850) * 100));
  const energyGha = Number((energyKg * CARBON_UPTAKE_GHA_PER_KG_CO2).toFixed(2));

  // 3. FOOD CONSUMPTION (FAO / Poore & Nemecek dietary GHG + cropland/grazing GFN scope)
  const dietKgMap: Record<CalculatorAnswers['meatFrequency'], number> = {
    rarely_never: 980,
    '1_2_week': 1420,
    '3_5_week': 1950,
    daily: 2520,
  };
  const dietLandGhaMap: Record<CalculatorAnswers['meatFrequency'], number> = {
    rarely_never: 0.42,
    '1_2_week': 0.65,
    '3_5_week': 0.92,
    daily: 1.25,
  };
  const localMultiplier: Record<CalculatorAnswers['localFood'], number> = {
    always_often: 0.9,
    sometimes: 1.0,
    rarely: 1.14,
  };
  const seasonalMultiplier: Record<CalculatorAnswers['seasonalFood'], number> = {
    always_often: 0.92,
    sometimes: 1.0,
    rarely: 1.1,
  };
  const wasteMultiplier: Record<CalculatorAnswers['foodWaste'], number> = {
    minimal: 1.02,
    moderate: 1.14,
    significant: 1.28,
  };

  const foodKg = Math.round(
    dietKgMap[answers.meatFrequency] *
      localMultiplier[answers.localFood] *
      seasonalMultiplier[answers.seasonalFood] *
      wasteMultiplier[answers.foodWaste]
  );
  const foodScore = Math.min(100, Math.round((foodKg / 3100) * 100));
  const foodGha = Number(
    (
      dietLandGhaMap[answers.meatFrequency] * wasteMultiplier[answers.foodWaste] +
      foodKg * CARBON_UPTAKE_GHA_PER_KG_CO2 * 0.35
    ).toFixed(2)
  );

  // 4. WATER CONSUMPTION (Liters/day + indicative scarcity score; no invented gha)
  const showerLiters: Record<CalculatorAnswers['showerDuration'], number> = {
    under_5: 36,
    '5_10': 70,
    '10_15': 115,
    over_15: 165,
  };
  const runningPenaltyLiters: Record<CalculatorAnswers['runningWater'], number> = {
    never: 4,
    occasionally: 18,
    often: 38,
  };
  const savingMultiplier: Record<CalculatorAnswers['waterSavingHabits'], number> = {
    consistently: 0.82,
    sometimes: 1.0,
    rarely: 1.18,
  };
  const intensiveLitersDay: Record<CalculatorAnswers['waterIntensive'], number> = {
    rarely: 5,
    monthly: 18,
    weekly: 45,
  };

  const baseDomesticLiters = 38; // drinking, cooking, laundry share
  const waterLitersDay = Math.round(
    (baseDomesticLiters +
      showerLiters[answers.showerDuration] +
      runningPenaltyLiters[answers.runningWater] +
      intensiveLitersDay[answers.waterIntensive]) *
      savingMultiplier[answers.waterSavingHabits]
  );
  const waterScore = Math.min(100, Math.round((waterLitersDay / 240) * 100));

  // 5. CONSUMPTION (Apparel + Electronics lifecycle + recycling offset; indicative score + embodied CO2e)
  const clothesKgMap: Record<CalculatorAnswers['newClothes'], number> = {
    rarely_secondhand: 75,
    seasonal: 190,
    monthly: 380,
    frequent: 620,
  };
  const deviceReplaceKgMap: Record<CalculatorAnswers['deviceReplacement'], number> = {
    over_4_years: 70, // ~280 kg amortized over 4+ yrs
    '2_4_years': 135,
    every_1_2_years: 260,
  };
  const recycleMultiplier: Record<CalculatorAnswers['recycleReuse'], number> = {
    always: 0.78,
    often: 0.88,
    sometimes: 1.0,
    rarely: 1.14,
  };

  const consumptionKg = Math.round(
    (clothesKgMap[answers.newClothes] + deviceReplaceKgMap[answers.deviceReplacement]) *
      recycleMultiplier[answers.recycleReuse]
  );
  const consumptionScore = Math.min(100, Math.round((consumptionKg / 880) * 100));

  // 6. DIGITAL HABITS (Streaming + AI data center electricity; indicative score + CO2e)
  const streamingKgMap: Record<CalculatorAnswers['streamingDigital'], number> = {
    light: 14, // ~1 hr/day * 0.036 kg/hr * 365
    moderate: 42,
    heavy: 98,
  };
  const aiKgMap: Record<CalculatorAnswers['aiTools'], number> = {
    rarely: 2,
    weekly: 8,
    daily_moderate: 22,
    daily_heavy: 55,
  };

  const digitalKg = Math.round(streamingKgMap[answers.streamingDigital] + aiKgMap[answers.aiTools]);
  const digitalScore = Math.min(100, Math.round((digitalKg / 150) * 100));

  const totalCarbonKgYear = Math.round(
    transportKg + energyKg + foodKg + consumptionKg + digitalKg
  );

  // Supported GHA = Carbon uptake land (transport + energy + embodied goods/digital) + Food land/carbon
  const supportedEcologicalGha = Number(
    (
      transportGha +
      energyGha +
      foodGha +
      (consumptionKg + digitalKg) * CARBON_UPTAKE_GHA_PER_KG_CO2
    ).toFixed(2)
  );

  // Weighted composite indicative score (0-100)
  const overallImpactScore = Math.round(
    transportScore * 0.24 +
      energyScore * 0.22 +
      foodScore * 0.24 +
      waterScore * 0.14 +
      consumptionScore * 0.1 +
      digitalScore * 0.06
  );

  const overallResult: FootprintResults['overallResult'] =
    overallImpactScore <= 38 ? 'low' : overallImpactScore <= 66 ? 'moderate' : 'high';

  const categories: Record<CategoryBreakdown['key'], CategoryBreakdown> = {
    transportation: {
      key: 'transportation',
      indicativeScore: transportScore,
      carbonKgYear: transportKg,
      ghaContribution: transportGha,
    },
    energy: {
      key: 'energy',
      indicativeScore: energyScore,
      carbonKgYear: energyKg,
      ghaContribution: energyGha,
    },
    food: {
      key: 'food',
      indicativeScore: foodScore,
      carbonKgYear: foodKg,
      ghaContribution: foodGha,
    },
    water: {
      key: 'water',
      indicativeScore: waterScore,
      carbonKgYear: null,
      waterLitersDay,
      ghaContribution: null,
    },
    consumption: {
      key: 'consumption',
      indicativeScore: consumptionScore,
      carbonKgYear: consumptionKg,
      ghaContribution: null,
    },
    digital: {
      key: 'digital',
      indicativeScore: digitalScore,
      carbonKgYear: digitalKg,
      ghaContribution: null,
    },
  };

  // Personalized recommendations driven directly by user's answers
  const recommendations: RecommendationItem[] = [];

  if (answers.primaryMode === 'private_car' || answers.carFrequency === 'daily' || answers.carFrequency === 'weekly') {
    recommendations.push({
      id: 'rec-transport',
      category: 'transportation',
      priority: 'high',
      text: {
        ar: 'فضّل المشي أو الدراجة للمسافات القصيرة، أو اعتمد النقل العمومي وتشارك السيارة في التنقلات اليومية.',
        en: 'Prefer walking, cycling, public transit, or carpooling whenever possible to cut transport emissions.',
        fr: 'Privilégiez la marche, le vélo, les transports en commun ou le covoiturage dès que possible.',
      },
    });
  }
  if (answers.acUsage === 'frequent_summer' || answers.acUsage === 'year_round_heavy' || answers.switchOffHabit !== 'always') {
    recommendations.push({
      id: 'rec-energy',
      category: 'energy',
      priority: 'high',
      text: {
        ar: 'قلّل الاستهلاك غير الضروري للكهرباء عبر ضبط المكيف عند 26°م وإطفاء الأجهزة والأنوار عند مغادرة الغرفة.',
        en: 'Reduce unnecessary electricity consumption by setting AC moderately (26°C) and switching off idle lights and devices.',
        fr: 'Réduisez la consommation électrique inutile en modérant la climatisation (26 °C) et en éteignant les appareils en veille.',
      },
    });
  }
  if (answers.foodWaste !== 'minimal' || answers.meatFrequency === 'daily' || answers.meatFrequency === '3_5_week') {
    recommendations.push({
      id: 'rec-food-diet',
      category: 'food',
      priority: 'high',
      text: {
        ar: 'تجنب هدر الطعام ووازن وجباتك بأيام أكثر اعتمادًا على البقوليات والخضر والمنتجات المحلية والموسمية.',
        en: 'Avoid food waste and balance meals with local, seasonal produce and more plant-forward dishes.',
        fr: 'Évitez le gaspillage alimentaire et privilégiez les produits locaux, de saison et davantage d’options végétales.',
      },
    });
  } else if (answers.localFood !== 'always_often' || answers.seasonalFood !== 'always_often') {
    recommendations.push({
      id: 'rec-food-local',
      category: 'food',
      priority: 'medium',
      text: {
        ar: 'اختر المنتجات المحلية والموسمية من واحات وأسواق الجهة لتقليل بصمة النقل والتبريد.',
        en: 'Choose locally grown and seasonal products to reduce transport and cold-storage emissions.',
        fr: 'Choisissez des produits locaux et de saison pour limiter l’empreinte liée au transport et au stockage.',
      },
    });
  }
  if (waterLitersDay > 110 || answers.runningWater !== 'never' || answers.waterSavingHabits !== 'consistently') {
    recommendations.push({
      id: 'rec-water',
      category: 'water',
      priority: 'high',
      text: {
        ar: 'قلّل من الاستهلاك المفرط للمياه عبر تقصير وقت الاستحمام، إغلاق الصنبور أثناء التنظيف، وتركيب مرشدات التدفق.',
        en: 'Reduce unnecessary water consumption with shorter showers, closing taps while brushing, and using flow aerators.',
        fr: 'Réduisez la consommation d’eau superflue : douches plus courtes, robinet fermé et mousseurs économiseurs.',
      },
    });
  }
  if (answers.deviceReplacement !== 'over_4_years' || answers.recycleReuse !== 'always') {
    recommendations.push({
      id: 'rec-consumption',
      category: 'consumption',
      priority: 'medium',
      text: {
        ar: 'أطل عمر أجهزتك الإلكترونية عبر الصيانة، واشترِ الملابس عند الحاجة مع تفعيل إعادة التدوير وإعادة الاستعمال.',
        en: 'Extend the lifetime of electronic devices, buy clothes mindfully, and actively reuse and recycle materials.',
        fr: 'Prolongez la durée de vie de vos appareils, achetez de manière réfléchie et recyclez ou réutilisez les matériaux.',
      },
    });
  }
  if (answers.streamingDigital === 'heavy' || answers.aiTools === 'daily_heavy' || answers.aiTools === 'daily_moderate') {
    recommendations.push({
      id: 'rec-digital',
      category: 'digital',
      priority: 'medium',
      text: {
        ar: 'استخدم التقنيات الرقمية والذكاء الاصطناعي بوعي: خفّض دقة البث عند عدم الحاجة ونظّف التخزين السحابي غير المستخدم.',
        en: 'Use digital technologies and AI responsibly: lower streaming resolution on small screens and declutter unused cloud files.',
        fr: 'Utilisez le numérique et l’IA de manière responsable : adaptez la qualité vidéo et triez vos données cloud.',
      },
    });
  }

  // Always include an encouraging baseline recommendation if user already scores very low
  if (recommendations.length < 3) {
    recommendations.push({
      id: 'rec-community',
      category: 'energy',
      priority: 'good',
      text: {
        ar: 'ممارساتك اليومية متوازنة! شارك تجربتك مع زملائك في النادي وساهم في نشر الوعي البيئي بمحيطك.',
        en: 'Your daily habits are well balanced! Share your approach with classmates and support local environmental initiatives.',
        fr: 'Vos habitudes quotidiennes sont bien équilibrées ! Partagez vos bonnes pratiques autour de vous.',
      },
    });
  }

  return {
    totalCarbonKgYear,
    supportedEcologicalGha,
    waterLitersDay,
    overallImpactScore,
    overallResult,
    categories,
    recommendations,
    benchmarks: {
      tunisiaAverageCarbonKg: 3000, // ~3.0 t CO2e/capita indicative energy/lifestyle benchmark
      globalTargetCarbonKg: 2000, // Paris-aligned per-capita lifestyle target
      tunisiaGhaRef: 1.8, // GFN Tunisia National Footprint reference
      globalBiocapacityGha: 1.6, // GFN Earth sustainable biocapacity per person
    },
  };
}
