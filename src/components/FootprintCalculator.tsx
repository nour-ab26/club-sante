import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Droplets,
  Globe,
  Info,
  Leaf,
  Play,
  RotateCcw,
  Share2,
  ShoppingBag,
  Utensils,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CALCULATOR_QUESTIONS,
  CALCULATOR_STEPS,
  calculateFootprint,
  EMPTY_CALCULATOR_ANSWERS,
} from '../data/calculatorConfig';
import { INSTITUTIONAL_ENTITIES, OFFICIAL_LOGOS } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import {
  CalculatorAnswers,
  CategoryBreakdown,
  ClubStatisticsSummary,
  FootprintResults,
  Language,
  SubmissionResponse,
} from '../types/club';

interface FootprintCalculatorProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onBackToHome: () => void;
  t: TranslationDictionary;
}

type AssessmentPhase = 'intro' | 'quiz' | 'results';

const CATEGORY_ICONS: Record<CategoryBreakdown['key'], React.FC<{ className?: string }>> = {
  transportation: Car,
  energy: Zap,
  food: Utensils,
  water: Droplets,
  consumption: ShoppingBag,
  digital: Cpu,
};

const ALL_QUESTION_IDS = CALCULATOR_QUESTIONS.map((q) => q.id);

function isAnswersComplete(partial: Partial<CalculatorAnswers>): partial is CalculatorAnswers {
  return ALL_QUESTION_IDS.every((id) => Boolean(partial[id]));
}

export const FootprintCalculator: React.FC<FootprintCalculatorProps> = ({
  language,
  onChangeLanguage,
  onBackToHome,
  t,
}) => {
  const [phase, setPhase] = useState<AssessmentPhase>('intro');
  const [answers, setAnswers] = useState<Partial<CalculatorAnswers>>(EMPTY_CALCULATOR_ANSWERS);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [validationError, setValidationError] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);

  // Saved submission & collective statistics
  const [shareFeedback, setShareFeedback] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResponse | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [clubStats, setClubStats] = useState<ClubStatisticsSummary | null>(null);
  const hasSubmittedRef = useRef(false);

  const isRtl = language === 'ar';

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = (await res.json()) as ClubStatisticsSummary;
        setClubStats(data);
      }
    } catch {
      // Non-blocking if stats unavailable
    }
  }, []);

  useEffect(() => {
    scrollToTop();
    fetchStats();
  }, [fetchStats, scrollToTop]);

  const stepQuestions = CALCULATOR_QUESTIONS.filter((q) => q.step === currentStep);
  const stepMeta = CALCULATOR_STEPS.find((s) => s.step === currentStep)!;

  const currentStepMissingIds = stepQuestions
    .filter((q) => !answers[q.id])
    .map((q) => q.id);
  const currentStepAnsweredCount = stepQuestions.length - currentStepMissingIds.length;
  const totalAnsweredCount = ALL_QUESTION_IDS.filter((id) => Boolean(answers[id])).length;

  const results: FootprintResults | null = isAnswersComplete(answers)
    ? calculateFootprint(answers)
    : null;

  const handleOptionChange = <K extends keyof CalculatorAnswers>(
    questionId: K,
    value: CalculatorAnswers[K]
  ) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setValidationError(false);
  };

  const handleStartTest = () => {
    setAnswers(EMPTY_CALCULATOR_ANSWERS);
    setCurrentStep(1);
    setValidationError(false);
    setSubmissionResult(null);
    setSubmissionError(null);
    hasSubmittedRef.current = false;
    setPhase('quiz');
    scrollToTop();
  };

  const handleNextStep = () => {
    if (currentStepMissingIds.length > 0) {
      setValidationError(true);
      const firstMissingEl = document.getElementById(`question-${currentStepMissingIds[0]}`);
      firstMissingEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setValidationError(false);
    setCurrentStep((prev) => Math.min(5, prev + 1) as 1 | 2 | 3 | 4 | 5);
    scrollToTop();
  };

  const handlePrevStep = () => {
    setValidationError(false);
    setCurrentStep((prev) => Math.max(1, prev - 1) as 1 | 2 | 3 | 4 | 5);
    scrollToTop();
  };

  const handleJumpStep = (targetStep: 1 | 2 | 3 | 4 | 5) => {
    if (targetStep === currentStep) return;
    if (targetStep > currentStep && currentStepMissingIds.length > 0) {
      setValidationError(true);
      const firstMissingEl = document.getElementById(`question-${currentStepMissingIds[0]}`);
      firstMissingEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setValidationError(false);
    setCurrentStep(targetStep);
    scrollToTop();
  };

  const saveCompletedAssessment = async (
    completedAnswers: CalculatorAnswers,
    computed: FootprintResults
  ) => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setSavingResult(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          answers: completedAnswers,
          transportationScore: computed.categories.transportation.indicativeScore,
          energyScore: computed.categories.energy.indicativeScore,
          foodScore: computed.categories.food.indicativeScore,
          waterScore: computed.categories.water.indicativeScore,
          consumptionScore: computed.categories.consumption.indicativeScore,
          digitalScore: computed.categories.digital.indicativeScore,
          estimatedCarbonKg: computed.totalCarbonKgYear,
          ecologicalFootprintGha: computed.supportedEcologicalGha,
          waterLitersDay: computed.waterLitersDay,
          overallImpactScore: computed.overallImpactScore,
          overallResult: computed.overallResult,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmissionResult(data as SubmissionResponse);
      await fetchStats();
    } catch (err) {
      hasSubmittedRef.current = false;
      setSubmissionError(err instanceof Error ? err.message : 'Unable to save assessment');
    } finally {
      setSavingResult(false);
    }
  };

  const handleFinishAssessment = () => {
    if (currentStepMissingIds.length > 0 || !isAnswersComplete(answers)) {
      setValidationError(true);
      if (currentStepMissingIds.length > 0) {
        const firstMissingEl = document.getElementById(`question-${currentStepMissingIds[0]}`);
        firstMissingEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const computed = calculateFootprint(answers);
    setValidationError(false);
    setPhase('results');
    scrollToTop();
    void saveCompletedAssessment(answers, computed);
  };

  const handleRecalculate = () => {
    setAnswers(EMPTY_CALCULATOR_ANSWERS);
    setCurrentStep(1);
    setValidationError(false);
    setSubmissionResult(null);
    setSubmissionError(null);
    hasSubmittedRef.current = false;
    setPhase('quiz');
    scrollToTop();
  };

  const handleShare = async () => {
    if (!results) return;
    const shareText =
      language === 'ar'
        ? `نتيجتي في حاسبة البصمة البيئية لنادي الصحة والبيئة (معهد الامتياز بدوز): ${results.totalCarbonKgYear} كغ CO₂e/سنة · ${results.supportedEcologicalGha} gha · ${results.waterLitersDay} لتر مياه/يوم.`
        : language === 'fr'
          ? `Mon résultat sur le calculateur du Club Santé & Environnement (Lycée Al Imtiez, Douz) : ${results.totalCarbonKgYear} kg CO₂e/an · ${results.supportedEcologicalGha} hag · ${results.waterLitersDay} L d’eau/jour.`
          : `My Ecological Footprint estimate (Health & Environment Club – Institut Al Imtiez, Douz): ${results.totalCarbonKgYear} kg CO₂e/yr · ${results.supportedEcologicalGha} gha · ${results.waterLitersDay} L water/day.`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: t.calculator.title,
          text: shareText,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
        setShareFeedback(true);
        setTimeout(() => setShareFeedback(false), 3000);
      }
    } catch {
      // User cancelled share
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
  ];

  const chartData = results
    ? (Object.keys(results.categories) as CategoryBreakdown['key'][]).map((key) => ({
        key,
        name: t.calculator.categoryNames[key],
        score: results.categories[key].indicativeScore,
      }))
    : [];

  const statsCategoryChartData = clubStats
    ? (
        Object.keys(clubStats.categoryAverages) as CategoryBreakdown['key'][]
      ).map((key) => ({
        key,
        name: t.calculator.categoryNames[key],
        score: clubStats.categoryAverages[key],
      }))
    : [];

  const impactVisual =
    results?.overallResult === 'low'
      ? {
          icon: CheckCircle2,
          text: t.calculator.impactLevels.low,
          style: 'border-[#567D63] bg-[#E3ECE5] text-[#16422C]',
        }
      : results?.overallResult === 'moderate'
        ? {
            icon: Info,
            text: t.calculator.impactLevels.moderate,
            style: 'border-[#B89B6A] bg-[#F3EAD8] text-[#664D1E]',
          }
        : {
            icon: AlertCircle,
            text: t.calculator.impactLevels.high,
            style: 'border-[#A44A32] bg-[#F6E6E1] text-[#7D321F]',
          };

  const ImpactIcon = impactVisual.icon;

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#1A221D]">
      {/* Dedicated Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DED8CA] bg-[#F8F6F1]/96 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[#D4CEBF] bg-white px-2.5 py-1 text-xs font-semibold text-[#16422C] transition-colors hover:bg-[#E3ECE5] sm:px-3"
            >
              {isRtl ? (
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{t.calculator.backToSite}</span>
            </button>

            <div className="hidden min-w-0 items-center gap-2 sm:flex">
              <img
                src={OFFICIAL_LOGOS.clubSanteEnv}
                alt={INSTITUTIONAL_ENTITIES[3].name[language]}
                referrerPolicy="no-referrer"
                className="h-7 w-7 shrink-0 rounded-full border border-[#DED8CA] bg-white object-contain p-0.5"
              />
              <span className="font-display truncate text-sm font-bold text-[#16422C]">
                {t.calculator.title}
              </span>
            </div>
          </div>

          <div
            role="group"
            aria-label="Language selector"
            className="flex shrink-0 items-center rounded-lg border border-[#D4CEBF] bg-white p-0.5"
          >
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#567D63] sm:block" aria-hidden="true" />
            {languages.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors sm:min-h-[30px] sm:px-2.5 sm:text-xs ${
                    active
                      ? 'bg-[#16422C] text-[#F8F6F1]'
                      : 'text-[#445149] hover:bg-[#EFECE4] hover:text-[#16422C]'
                  }`}
                  aria-pressed={active}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-12 lg:px-8">
        {/* PHASE 1: GUIDED INTRODUCTION & ECOLOGICAL FOOTPRINT DEFINITION */}
        {phase === 'intro' && (
          <div className="space-y-6 sm:space-y-8">
            <div className="overflow-hidden rounded-2xl border border-[#DED8CA] bg-white p-5 sm:p-10">
              <p className="text-xs font-semibold tracking-wide text-[#567D63]">
                {t.calculator.kicker}
              </p>
              <h1 className="font-display mt-1.5 text-2xl font-bold text-[#16422C] sm:mt-2 sm:text-4xl">
                {t.calculator.title}
              </h1>

              <div className="mt-5 rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-4 sm:p-6">
                <h2 className="text-sm font-bold text-[#16422C] sm:text-base">
                  {t.calculator.introDefinitionTitle}
                </h2>
                <div className="mt-2 space-y-2 text-xs leading-relaxed text-[#313D35] sm:text-base">
                  <p>{t.calculator.intro1}</p>
                  <p>{t.calculator.intro2}</p>
                  <p className="font-semibold text-[#16422C]">{t.calculator.introInvite}</p>
                </div>
              </div>

              {/* 5 Guided Steps Preview */}
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-[#567D63] sm:text-sm">
                  {t.calculator.introDimensionsTitle}
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {CALCULATOR_STEPS.map((s) => (
                    <div
                      key={s.step}
                      className="flex items-start gap-3 rounded-xl border border-[#ECE8DE] bg-[#FAF9F6] p-3.5 lg:flex-col lg:gap-2"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E3ECE5] text-[#16422C]">
                        {s.step === 1 && <Car className="h-4 w-4" aria-hidden="true" />}
                        {s.step === 2 && <Zap className="h-4 w-4" aria-hidden="true" />}
                        {s.step === 3 && <Utensils className="h-4 w-4" aria-hidden="true" />}
                        {s.step === 4 && <Droplets className="h-4 w-4" aria-hidden="true" />}
                        {s.step === 5 && <Cpu className="h-4 w-4" aria-hidden="true" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#16422C]">
                          <span className="font-mono-tabular me-1 text-[#567D63]">{s.step}.</span>
                          {s.title[language]}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#5B665E]">
                          {s.subtitle[language]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Start Test CTA + Methodology Toggle */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8DE] pt-6">
                <button
                  type="button"
                  onClick={handleStartTest}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16422C] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#1E583B]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{t.calculator.startTestBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowMethodology((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D4CEBF] bg-white px-4 py-2 text-xs font-semibold text-[#16422C] transition-colors hover:bg-[#E3ECE5]"
                >
                  <BookOpen className="h-4 w-4 text-[#567D63]" aria-hidden="true" />
                  <span>{t.calculator.methodologyBtn}</span>
                  {showMethodology ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {showMethodology && (
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#ECE8DE] pt-5 md:grid-cols-2">
                  {t.calculator.methodologyItems.map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#ECE8DE] bg-[#F8F6F1] p-4">
                      <h3 className="text-xs font-bold text-[#16422C] sm:text-sm">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4E5A52]">{item.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Club Statistics Preview on Intro */}
            <CollectiveStatsSection
              clubStats={clubStats}
              statsCategoryChartData={statsCategoryChartData}
              t={t}
            />
          </div>
        )}

        {/* PHASE 2: GUIDED 5-STEP QUESTIONNAIRE (UNSELECTED BY DEFAULT) */}
        {phase === 'quiz' && (
          <div className="overflow-hidden rounded-2xl border border-[#DED8CA] bg-white p-4 sm:p-10">
            {/* Step Progress Header */}
            <div className="border-b border-[#ECE8DE] pb-4 sm:pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#5B665E]">
                <span>
                  {t.calculator.stepLabel} {currentStep} {t.calculator.ofLabel} 5 ·{' '}
                  <strong className="text-[#16422C]">{stepMeta.title[language]}</strong>
                </span>
                <span className="font-mono-tabular">
                  {t.calculator.answeredLabel} {totalAnsweredCount}/{ALL_QUESTION_IDS.length}
                </span>
              </div>

              {/* Smooth Progress Bar */}
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#ECE8DE]">
                <div
                  className="h-full rounded-full bg-[#16422C] transition-all duration-300"
                  style={{ width: `${(currentStep / 5) * 100}%` }}
                />
              </div>

              {/* Step Tabs */}
              <div className="mt-3 grid grid-cols-5 gap-1.5 sm:mt-4 sm:gap-2">
                {CALCULATOR_STEPS.map((s) => {
                  const active = s.step === currentStep;
                  const stepQs = CALCULATOR_QUESTIONS.filter((q) => q.step === s.step);
                  const stepDone = stepQs.every((q) => Boolean(answers[q.id]));
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => handleJumpStep(s.step)}
                      className={`min-h-[34px] rounded-lg border px-1.5 py-1 text-[11px] font-medium transition-colors sm:min-h-[38px] sm:px-2 sm:py-1.5 sm:text-xs ${
                        active
                          ? 'border-[#16422C] bg-[#16422C] text-white'
                          : stepDone
                            ? 'border-[#567D63] bg-[#E3ECE5] text-[#16422C]'
                            : 'border-[#ECE8DE] bg-[#F8F6F1] text-[#5B665E] hover:border-[#B5AD99]'
                      }`}
                    >
                      <span className="font-mono-tabular">{s.step}</span>
                      <span className="hidden sm:inline">. {s.title[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step Heading */}
            <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3ECE5] text-[#16422C]">
                  {currentStep === 1 && <Car className="h-5 w-5" aria-hidden="true" />}
                  {currentStep === 2 && <Zap className="h-5 w-5" aria-hidden="true" />}
                  {currentStep === 3 && <Utensils className="h-5 w-5" aria-hidden="true" />}
                  {currentStep === 4 && <Droplets className="h-5 w-5" aria-hidden="true" />}
                  {currentStep === 5 && <Cpu className="h-5 w-5" aria-hidden="true" />}
                </div>
                <div>
                  <h1 className="font-display text-lg font-bold text-[#16422C] sm:text-2xl">
                    {stepMeta.title[language]}
                  </h1>
                  <p className="mt-0.5 text-xs text-[#4E5A52] sm:text-sm">
                    {stepMeta.subtitle[language]}
                  </p>
                </div>
              </div>
              <span className="font-mono-tabular hidden text-xs font-semibold text-[#567D63] sm:inline">
                {currentStepAnsweredCount}/{stepQuestions.length}
              </span>
            </div>

            {/* Questions List (Unselected until user clicks) */}
            <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
              {stepQuestions.map((question, qIndex) => {
                const isMissing = validationError && !answers[question.id];
                return (
                  <fieldset
                    key={question.id}
                    id={`question-${question.id}`}
                    className={`space-y-3 rounded-xl border p-3.5 transition-colors sm:p-5 ${
                      isMissing
                        ? 'border-[#A44A32] bg-[#FDF6F4]'
                        : 'border-[#ECE8DE] bg-[#FAF9F6]/60'
                    }`}
                  >
                    <legend className="px-1 text-sm font-semibold text-[#1A221D] sm:text-base">
                      <span className="font-mono-tabular me-2 text-[#567D63]">
                        {currentStep}.{qIndex + 1}
                      </span>
                      {question.label[language]}
                    </legend>

                    {question.helper && (
                      <p className="rounded-xl border border-[#DED8CA] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#4E5A52]">
                        {question.helper[language]}
                      </p>
                    )}

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                      {question.options.map((opt) => {
                        const selected = answers[question.id] === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors duration-150 sm:min-h-[46px] sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                              selected
                                ? 'border-[#16422C] bg-[#E3ECE5]/80 font-semibold text-[#16422C]'
                                : 'border-[#DED8CA] bg-white text-[#313D35] hover:border-[#567D63]'
                            }`}
                          >
                            <input
                              type="radio"
                              name={question.id}
                              value={opt.value}
                              checked={selected}
                              onChange={() =>
                                handleOptionChange(
                                  question.id,
                                  opt.value as CalculatorAnswers[typeof question.id]
                                )
                              }
                              className="h-3.5 w-3.5 accent-[#16422C] sm:h-4 sm:w-4"
                            />
                            <span>{opt.label[language]}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>

            {validationError && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2 rounded-xl border border-[#A44A32] bg-[#F6E6E1] px-4 py-3 text-xs font-medium text-[#7D321F] sm:text-sm"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.calculator.unansweredError}</span>
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8DE] pt-4 sm:mt-10 sm:pt-6">
              <button
                type="button"
                disabled={currentStep === 1}
                onClick={handlePrevStep}
                className="min-h-[40px] rounded-lg border border-[#D4CEBF] bg-white px-4 py-2 text-xs font-medium text-[#313D35] transition-colors hover:bg-[#EFECE4] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[44px] sm:rounded-xl sm:px-5 sm:text-sm"
              >
                {t.calculator.prevBtn}
              </button>

              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="min-h-[40px] rounded-lg bg-[#16422C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E583B] sm:min-h-[44px] sm:rounded-xl sm:px-6 sm:text-sm"
                >
                  {t.calculator.nextBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishAssessment}
                  className="min-h-[40px] rounded-lg bg-[#A44A32] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8E3E29] sm:min-h-[44px] sm:rounded-xl sm:px-6 sm:text-sm"
                >
                  {t.calculator.calculateBtn}
                </button>
              )}
            </div>
          </div>
        )}

        {/* PHASE 3: PERSONAL RESULTS DASHBOARD + COLLECTIVE CLUB STATISTICS */}
        {phase === 'results' && results && (
          <div className="space-y-6 sm:space-y-8">
            <div className="overflow-hidden rounded-2xl border border-[#DED8CA] bg-white p-4 sm:p-10">
              {/* Header & Actions */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#ECE8DE] pb-5 md:flex-row md:items-center">
                <div>
                  <h1 className="font-display text-xl font-bold text-[#16422C] sm:text-3xl">
                    {t.calculator.resultsTitle}
                  </h1>
                  <p className="mt-1 text-xs text-[#4E5A52] sm:text-sm">
                    {t.calculator.resultsSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#16422C] bg-white px-3.5 py-2 text-xs font-semibold text-[#16422C] transition-colors hover:bg-[#E3ECE5] sm:min-h-[42px] sm:px-4"
                  >
                    <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>{t.calculator.shareBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRecalculate}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#16422C] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E583B] sm:min-h-[42px] sm:px-4"
                  >
                    <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>{t.calculator.recalculateBtn}</span>
                  </button>
                </div>
              </div>

              {/* Automatic Save Status Banner */}
              <div className="mt-4">
                {savingResult && (
                  <p className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] px-4 py-2.5 text-xs text-[#4E5A52]">
                    {t.calculator.savingNotice}
                  </p>
                )}
                {submissionResult && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#567D63] bg-[#E3ECE5] px-4 py-2.5 text-xs font-medium text-[#16422C]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.calculator.savedNotice}{' '}
                      <strong className="font-mono-tabular">{submissionResult.responseId}</strong>
                    </span>
                  </div>
                )}
                {submissionError && (
                  <p className="rounded-xl border border-[#A44A32] bg-[#F6E6E1] px-4 py-2.5 text-xs text-[#7D321F]">
                    {submissionError}
                  </p>
                )}
                {shareFeedback && (
                  <p className="mt-2 rounded-xl border border-[#567D63] bg-[#E3ECE5] px-4 py-2 text-xs font-medium text-[#16422C]">
                    {t.calculator.shareCopied}
                  </p>
                )}
              </div>

              {/* 4 KPI Cards */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3.5 sm:rounded-2xl sm:p-5">
                  <p className="text-[11px] font-medium text-[#5B665E] sm:text-xs">
                    {t.calculator.kpiCarbonLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-3xl">
                    {results.totalCarbonKgYear.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#313D35] sm:text-xs">
                    {t.calculator.kpiCarbonUnit}
                  </p>
                  <p className="mt-2 border-t border-[#DED8CA] pt-1.5 text-[10px] text-[#5B665E] sm:text-[11px]">
                    {t.calculator.kpiCarbonCompare}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3.5 sm:rounded-2xl sm:p-5">
                  <p className="text-[11px] font-medium text-[#5B665E] sm:text-xs">
                    {t.calculator.kpiGhaLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-3xl">
                    {results.supportedEcologicalGha}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#313D35] sm:text-xs">
                    {t.calculator.kpiGhaUnit}
                  </p>
                  <p className="mt-2 border-t border-[#DED8CA] pt-1.5 text-[10px] text-[#5B665E] sm:text-[11px]">
                    {t.calculator.kpiGhaScope}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3.5 sm:rounded-2xl sm:p-5">
                  <p className="text-[11px] font-medium text-[#5B665E] sm:text-xs">
                    {t.calculator.kpiWaterLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-3xl">
                    {results.waterLitersDay}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#313D35] sm:text-xs">
                    {t.calculator.kpiWaterUnit}
                  </p>
                  <p className="mt-2 border-t border-[#DED8CA] pt-1.5 text-[10px] text-[#5B665E] sm:text-[11px]">
                    {t.calculator.kpiWaterScope}
                  </p>
                </div>

                <div className={`rounded-xl border p-3.5 sm:rounded-2xl sm:p-5 ${impactVisual.style}`}>
                  <p className="text-[11px] font-medium opacity-85 sm:text-xs">
                    {t.calculator.kpiOverallLabel}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 sm:mt-2 sm:gap-2">
                    <ImpactIcon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                    <span className="font-mono-tabular text-xl font-bold sm:text-3xl">
                      {results.overallImpactScore}/100
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold sm:mt-2 sm:text-sm">{impactVisual.text}</p>
                </div>
              </div>

              {/* Charts & Category Breakdown */}
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#DED8CA] bg-[#F8F6F1] p-4 sm:p-5 lg:col-span-6">
                  <h2 className="text-sm font-bold text-[#16422C]">{t.calculator.chartTitle}</h2>
                  <div className="mt-4 h-[260px] w-full sm:h-[290px]" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ top: 8, right: 20, left: 10, bottom: 8 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#DED8CA" horizontal={false} />
                        <XAxis
                          type="number"
                          domain={[0, 100]}
                          tick={{ fill: '#4E5A52', fontSize: 11 }}
                        />
                        <YAxis
                          type="category"
                          dataKey="name"
                          width={105}
                          tick={{ fill: '#1A221D', fontSize: 11 }}
                        />
                        <Tooltip
                          formatter={(value) => [`${value ?? 0} / 100`, t.calculator.chartScoreLabel]}
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#DED8CA',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                          {chartData.map((entry) => (
                            <Cell
                              key={entry.key}
                              fill={
                                entry.score <= 38
                                  ? '#567D63'
                                  : entry.score <= 66
                                    ? '#B89B6A'
                                    : '#A44A32'
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DED8CA] bg-[#F8F6F1] p-4 sm:p-5 lg:col-span-6">
                  <div className="h-[210px] w-full sm:h-[220px]" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="72%" data={chartData}>
                        <PolarGrid stroke="#D4CEBF" />
                        <PolarAngleAxis
                          dataKey="name"
                          tick={{ fill: '#1A221D', fontSize: 11 }}
                        />
                        <Radar
                          name={t.calculator.chartScoreLabel}
                          dataKey="score"
                          stroke="#16422C"
                          fill="#567D63"
                          fillOpacity={0.35}
                        />
                        <Tooltip
                          formatter={(value) => [`${value ?? 0} / 100`, t.calculator.chartScoreLabel]}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Benchmarks */}
                  <div className="space-y-3 border-t border-[#DED8CA] pt-4 text-xs">
                    <div>
                      <div className="flex justify-between font-medium text-[#1A221D]">
                        <span>{t.calculator.kpiCarbonLabel}</span>
                        <span className="font-mono-tabular">
                          {results.totalCarbonKgYear.toLocaleString()} /{' '}
                          {results.benchmarks.tunisiaAverageCarbonKg.toLocaleString()} kg
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DED8CA]">
                        <div
                          className={`h-full rounded-full ${
                            results.totalCarbonKgYear <= results.benchmarks.globalTargetCarbonKg
                              ? 'bg-[#567D63]'
                              : results.totalCarbonKgYear <= results.benchmarks.tunisiaAverageCarbonKg
                                ? 'bg-[#B89B6A]'
                                : 'bg-[#A44A32]'
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((results.totalCarbonKgYear / 5000) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-medium text-[#1A221D]">
                        <span>{t.calculator.kpiGhaLabel}</span>
                        <span className="font-mono-tabular">
                          {results.supportedEcologicalGha} / {results.benchmarks.globalBiocapacityGha} gha
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DED8CA]">
                        <div
                          className={`h-full rounded-full ${
                            results.supportedEcologicalGha <= results.benchmarks.globalBiocapacityGha
                              ? 'bg-[#567D63]'
                              : 'bg-[#A44A32]'
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((results.supportedEcologicalGha / 3.5) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6 Category Breakdown Cards */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:col-span-12 lg:grid-cols-3">
                  {(Object.keys(results.categories) as CategoryBreakdown['key'][]).map((key) => {
                    const cat = results.categories[key];
                    const CatIcon = CATEGORY_ICONS[key];
                    return (
                      <div
                        key={key}
                        className="flex flex-col justify-between rounded-xl border border-[#DED8CA] bg-white p-3 sm:rounded-2xl sm:p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E3ECE5] text-[#16422C] sm:h-9 sm:w-9">
                              <CatIcon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <span className="truncate text-xs font-bold text-[#16422C] sm:text-sm">
                              {t.calculator.categoryNames[key]}
                            </span>
                          </div>
                          <span className="font-mono-tabular shrink-0 text-xs font-semibold text-[#1A221D] sm:text-sm">
                            {cat.indicativeScore}/100
                          </span>
                        </div>

                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#ECE8DE]">
                          <div
                            className={`h-full rounded-full ${
                              cat.indicativeScore <= 38
                                ? 'bg-[#567D63]'
                                : cat.indicativeScore <= 66
                                  ? 'bg-[#B89B6A]'
                                  : 'bg-[#A44A32]'
                            }`}
                            style={{ width: `${cat.indicativeScore}%` }}
                          />
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-[#5B665E] sm:mt-3 sm:text-xs">
                          {cat.carbonKgYear !== null ? (
                            <span className="font-mono-tabular">
                              {cat.carbonKgYear} {t.calculator.categoryUnits.kgCo2Year}
                            </span>
                          ) : (
                            <span className="font-mono-tabular">
                              {cat.waterLitersDay} {t.calculator.categoryUnits.litersDay}
                            </span>
                          )}
                          <span>
                            {cat.ghaContribution !== null
                              ? `${cat.ghaContribution} gha`
                              : t.calculator.categoryUnits.ghaUnsupported}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actionable Recommendations */}
              <div className="mt-8 rounded-2xl border border-[#DED8CA] bg-[#E3ECE5]/45 p-5 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Leaf className="h-5 w-5 text-[#16422C]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#16422C] sm:text-xl">
                    {t.calculator.reduceTitle}
                  </h2>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {results.recommendations.map((rec) => (
                    <li
                      key={rec.id}
                      className="flex items-start gap-2.5 rounded-xl border border-[#DED8CA] bg-white p-3.5 text-xs leading-relaxed text-[#1A221D] sm:p-4 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#567D63]"
                        aria-hidden="true"
                      />
                      <span>{rec.text[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Collective Club Statistics Dashboard */}
            <CollectiveStatsSection
              clubStats={clubStats}
              statsCategoryChartData={statsCategoryChartData}
              t={t}
            />
          </div>
        )}
      </main>
    </div>
  );
};

interface CollectiveStatsSectionProps {
  clubStats: ClubStatisticsSummary | null;
  statsCategoryChartData: { key: CategoryBreakdown['key']; name: string; score: number }[];
  t: TranslationDictionary;
}

const CollectiveStatsSection: React.FC<CollectiveStatsSectionProps> = ({
  clubStats,
  statsCategoryChartData,
  t,
}) => {
  const total = clubStats?.totalSubmissions ?? 0;

  return (
    <section className="overflow-hidden rounded-2xl border border-[#C9C2B2] bg-white p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-[#16422C]">
            <BarChart3 className="h-5 w-5 text-[#567D63]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold sm:text-2xl">
              {t.calculator.statsTitle}
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#4E5A52] sm:text-sm">{t.calculator.statsSubtitle}</p>
        </div>
      </div>

      {clubStats && total > 0 ? (
        <div className="mt-6 space-y-6">
          {/* Collective KPI Row */}
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-3">
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsParticipants}</dt>
              <dd className="font-mono-tabular mt-1 text-xl font-bold text-[#16422C]">
                {clubStats.totalSubmissions}
              </dd>
            </div>
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgImpact}</dt>
              <dd className="font-mono-tabular mt-1 text-xl font-bold text-[#16422C]">
                {clubStats.averageImpactScore}/100
              </dd>
            </div>
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgCarbon}</dt>
              <dd className="font-mono-tabular mt-1 text-base font-bold text-[#16422C]">
                {clubStats.averageCarbonKg.toLocaleString()} kg
              </dd>
            </div>
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgGha}</dt>
              <dd className="font-mono-tabular mt-1 text-base font-bold text-[#16422C]">
                {clubStats.averageGha} gha
              </dd>
            </div>
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgWater}</dt>
              <dd className="font-mono-tabular mt-1 text-base font-bold text-[#16422C]">
                {clubStats.averageWaterLiters} L/d
              </dd>
            </div>
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
              <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsTopCategory}</dt>
              <dd className="mt-1 truncate text-xs font-bold text-[#A44A32] sm:text-sm">
                {clubStats.mostImpactfulCategory
                  ? t.calculator.categoryNames[
                      clubStats.mostImpactfulCategory as CategoryBreakdown['key']
                    ] ?? clubStats.mostImpactfulCategory
                  : '—'}
              </dd>
            </div>
          </dl>

          {/* Collective Category Averages + Distribution */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-4 lg:col-span-7">
              <h3 className="text-xs font-bold text-[#16422C] sm:text-sm">
                {t.calculator.statsCategoryChartTitle}
              </h3>
              <div className="mt-3 h-[220px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={statsCategoryChartData}
                    margin={{ top: 10, right: 16, left: 0, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#DED8CA" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#1A221D', fontSize: 10 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#4E5A52', fontSize: 11 }} />
                    <Tooltip
                      formatter={(value) => [`${value ?? 0} / 100`, t.calculator.chartScoreLabel]}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#DED8CA',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={28}>
                      {statsCategoryChartData.map((entry) => (
                        <Cell
                          key={entry.key}
                          fill={
                            entry.score <= 38
                              ? '#567D63'
                              : entry.score <= 66
                                ? '#B89B6A'
                                : '#A44A32'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-4 sm:p-5 lg:col-span-5">
              <h3 className="text-xs font-bold text-[#16422C] sm:text-sm">
                {t.calculator.statsDistributionTitle}
              </h3>
              <div className="mt-4 space-y-4">
                {(
                  [
                    {
                      key: 'low',
                      label: t.calculator.impactLevels.low,
                      count: clubStats.distribution.low,
                      barColor: 'bg-[#567D63]',
                    },
                    {
                      key: 'moderate',
                      label: t.calculator.impactLevels.moderate,
                      count: clubStats.distribution.moderate,
                      barColor: 'bg-[#B89B6A]',
                    },
                    {
                      key: 'high',
                      label: t.calculator.impactLevels.high,
                      count: clubStats.distribution.high,
                      barColor: 'bg-[#A44A32]',
                    },
                  ] as const
                ).map((bucket) => {
                  const pct = total > 0 ? Math.round((bucket.count / total) * 100) : 0;
                  return (
                    <div key={bucket.key}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#1A221D]">{bucket.label}</span>
                        <span className="font-mono-tabular text-[#5B665E]">
                          {bucket.count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DED8CA]">
                        <div
                          className={`h-full rounded-full ${bucket.barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-[#DED8CA] bg-[#F8F6F1] p-6 text-center text-xs text-[#4E5A52] sm:text-sm">
          {t.calculator.noStatsYet}
        </div>
      )}
    </section>
  );
};
