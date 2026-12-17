import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calculator,
  Car,
  Cpu,
  Droplets,
  Utensils,
  Zap,
} from 'lucide-react';
import { TranslationDictionary } from '../data/translations';
import { CategoryBreakdown, ClubStatisticsSummary, Language } from '../types/club';

interface AssessmentInviteSectionProps {
  language: Language;
  t: TranslationDictionary;
  onOpenAssessment: () => void;
}

export const AssessmentInviteSection: React.FC<AssessmentInviteSectionProps> = ({
  language,
  t,
  onOpenAssessment,
}) => {
  const [stats, setStats] = useState<ClubStatisticsSummary | null>(null);
  const isRtl = language === 'ar';

  useEffect(() => {
    let active = true;
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ClubStatisticsSummary | null) => {
        if (active && data) setStats(data);
      })
      .catch(() => {
        // Non-blocking
      });
    return () => {
      active = false;
    };
  }, []);

  const stepPreview = [
    { icon: Car, label: t.calculator.categoryNames.transportation },
    { icon: Zap, label: t.calculator.categoryNames.energy },
    { icon: Utensils, label: t.calculator.categoryNames.food },
    { icon: Droplets, label: t.calculator.categoryNames.water },
    { icon: Cpu, label: t.calculator.categoryNames.digital },
  ];

  return (
    <section id="calculator" className="border-b border-[#DED8CA] bg-[#EFECE4]/70 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#DED8CA] bg-white p-5 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#567D63]">
                {t.calculator.kicker}
              </p>
              <h2 className="font-display mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-3xl">
                {t.calculator.assessmentInviteTitle}
              </h2>
              <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#3E4A42] sm:mt-3.5 sm:text-base">
                {t.calculator.assessmentInviteSubtitle}
              </p>

              {/* Compact 5-Dimension Chips */}
              <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-2.5">
                {stepPreview.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 rounded-lg border border-[#ECE8DE] bg-[#F8F6F1] px-2.5 py-1.5 text-[11px] font-medium text-[#16422C] sm:px-3 sm:text-xs"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#567D63]" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 sm:mt-7">
                <button
                  type="button"
                  onClick={onOpenAssessment}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#16422C] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#1F593B] sm:min-h-[48px] sm:px-6 sm:text-sm"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>{t.calculator.openAssessmentBtn}</span>
                  {isRtl ? (
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Live Club Statistics Snapshot */}
            <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-4 sm:rounded-2xl sm:p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-[#16422C]">
                <BarChart3 className="h-4 w-4 text-[#567D63] sm:h-5 sm:w-5" aria-hidden="true" />
                <h3 className="text-sm font-bold sm:text-base">{t.calculator.statsTitle}</h3>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#4E5A52] sm:text-xs">
                {t.calculator.statsSubtitle}
              </p>

              {stats && stats.totalSubmissions > 0 ? (
                <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
                  <div className="rounded-lg border border-[#DED8CA] bg-white p-3">
                    <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsParticipants}</dt>
                    <dd className="font-mono-tabular mt-1 text-lg font-bold text-[#16422C] sm:text-2xl">
                      {stats.totalSubmissions}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-[#DED8CA] bg-white p-3">
                    <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgImpact}</dt>
                    <dd className="font-mono-tabular mt-1 text-lg font-bold text-[#16422C] sm:text-2xl">
                      {stats.averageImpactScore}/100
                    </dd>
                  </div>
                  <div className="rounded-lg border border-[#DED8CA] bg-white p-3">
                    <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsAvgCarbon}</dt>
                    <dd className="font-mono-tabular mt-1 text-sm font-bold text-[#16422C] sm:text-base">
                      {stats.averageCarbonKg.toLocaleString()} kg
                    </dd>
                  </div>
                  <div className="rounded-lg border border-[#DED8CA] bg-white p-3">
                    <dt className="text-[11px] text-[#5B665E]">{t.calculator.statsTopCategory}</dt>
                    <dd className="mt-1 truncate text-xs font-bold text-[#A44A32] sm:text-sm">
                      {stats.mostImpactfulCategory
                        ? t.calculator.categoryNames[
                            stats.mostImpactfulCategory as CategoryBreakdown['key']
                          ] ?? stats.mostImpactfulCategory
                        : '—'}
                    </dd>
                  </div>
                </dl>
              ) : (
                <div className="mt-4 rounded-lg border border-dashed border-[#C9C2B2] bg-white/70 p-4 text-center text-xs text-[#4E5A52]">
                  {t.calculator.noStatsYet}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
