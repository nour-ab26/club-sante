export type Language = 'ar' | 'en' | 'fr';

export type LocalizedText = Record<Language, string>;

export interface InstitutionalEntity {
  id: string;
  name: LocalizedText;
  shortRole: LocalizedText;
  logoPath: string;
  isClub?: boolean;
}

export interface ObjectiveItem {
  id: string;
  number: string;
  iconName: 'HeartPulse' | 'Trees' | 'Globe2' | 'Users' | 'Cpu' | 'Sprout';
  title: LocalizedText;
  points: Record<Language, string[]>;
}

export interface AwarenessTopic {
  id: string;
  number: string;
  iconName:
    | 'ThermometerSun'
    | 'Droplets'
    | 'Recycle'
    | 'Leaf'
    | 'Mountain'
    | 'Wind'
    | 'Zap'
    | 'Server';
  title: LocalizedText;
  summary: LocalizedText;
  keyFact: LocalizedText;
  localRelevance: LocalizedText;
}

export interface CalculatorAnswers {
  // Step 1: Transportation
  primaryMode: 'walk_bike' | 'public_transit' | 'carpool' | 'motorcycle' | 'private_car';
  carFrequency: 'never' | 'rarely' | 'weekly' | 'daily';
  transitFrequency: 'never' | 'occasionally' | 'regularly' | 'daily';
  activeFrequency: 'daily' | 'often' | 'occasionally' | 'rarely';
  dailyDistance: 'under_5' | '5_15' | '15_35' | 'over_35';

  // Step 2: Energy Consumption
  homeEnergySource: 'solar_hybrid' | 'grid_lpg' | 'mainly_fossil_lpg';
  acUsage: 'never_rarely' | 'moderate_summer' | 'frequent_summer' | 'year_round_heavy';
  deviceHours: 'under_2' | '2_5' | '5_8' | 'over_8';
  switchOffHabit: 'always' | 'usually' | 'sometimes' | 'rarely';

  // Step 3: Food Consumption
  meatFrequency: 'rarely_never' | '1_2_week' | '3_5_week' | 'daily';
  localFood: 'always_often' | 'sometimes' | 'rarely';
  seasonalFood: 'always_often' | 'sometimes' | 'rarely';
  foodWaste: 'minimal' | 'moderate' | 'significant';

  // Step 4: Water Consumption
  showerDuration: 'under_5' | '5_10' | '10_15' | 'over_15';
  runningWater: 'never' | 'occasionally' | 'often';
  waterSavingHabits: 'consistently' | 'sometimes' | 'rarely';
  waterIntensive: 'rarely' | 'monthly' | 'weekly';

  // Step 5: Consumption & Digital Habits
  newClothes: 'rarely_secondhand' | 'seasonal' | 'monthly' | 'frequent';
  deviceReplacement: 'over_4_years' | '2_4_years' | 'every_1_2_years';
  recycleReuse: 'always' | 'often' | 'sometimes' | 'rarely';
  streamingDigital: 'light' | 'moderate' | 'heavy';
  aiTools: 'rarely' | 'weekly' | 'daily_moderate' | 'daily_heavy';
}

export interface CategoryBreakdown {
  key: 'transportation' | 'energy' | 'food' | 'water' | 'consumption' | 'digital';
  indicativeScore: number; // 0 to 100
  carbonKgYear: number | null;
  waterLitersDay?: number;
  ghaContribution: number | null;
}

export interface RecommendationItem {
  id: string;
  category: CategoryBreakdown['key'];
  priority: 'high' | 'medium' | 'good';
  text: LocalizedText;
}

export interface FootprintResults {
  totalCarbonKgYear: number;
  supportedEcologicalGha: number;
  waterLitersDay: number;
  overallImpactScore: number;
  overallResult: 'low' | 'moderate' | 'high';
  categories: Record<CategoryBreakdown['key'], CategoryBreakdown>;
  recommendations: RecommendationItem[];
  benchmarks: {
    tunisiaAverageCarbonKg: number;
    globalTargetCarbonKg: number;
    tunisiaGhaRef: number;
    globalBiocapacityGha: number;
  };
}

export interface SubmissionPayload {
  language: Language;
  answers: CalculatorAnswers;
  transportationScore: number;
  energyScore: number;
  foodScore: number;
  waterScore: number;
  consumptionScore: number;
  digitalScore: number;
  estimatedCarbonKg: number;
  ecologicalFootprintGha: number;
  waterLitersDay: number;
  overallImpactScore: number;
  overallResult: 'low' | 'moderate' | 'high';
}

export interface SubmissionResponse {
  ok: boolean;
  responseId: string;
  submissionDate: string;
}

export interface ClubStatisticsSummary {
  totalSubmissions: number;
  averageImpactScore: number;
  averageCarbonKg: number;
  averageGha: number;
  averageWaterLiters: number;
  mostImpactfulCategory: string;
  categoryAverages: {
    transportation: number;
    energy: number;
    food: number;
    water: number;
    consumption: number;
    digital: number;
  };
  distribution: {
    low: number;
    moderate: number;
    high: number;
  };
  languageCounts: {
    ar: number;
    en: number;
    fr: number;
  };
}
