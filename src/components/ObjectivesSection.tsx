import React, { useState } from 'react';
import { ChevronDown, Cpu, Globe2, HeartPulse, Sprout, Trees, Users } from 'lucide-react';
import { OBJECTIVES } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { Language, ObjectiveItem } from '../types/club';

interface ObjectivesSectionProps {
  language: Language;
  t: TranslationDictionary;
}

const ICON_MAP: Record<ObjectiveItem['iconName'], React.FC<{ className?: string }>> = {
  HeartPulse,
  Trees,
  Globe2,
  Users,
  Cpu,
  Sprout,
};

function ObjectiveVisualBanner({ id }: { id: string }) {
  switch (id) {
    case 'health-prevention':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#E9F0EA" />
          <path
            d="M0 54 Q45 54 65 54 L80 28 L96 64 L112 20 L126 56 L142 44 L156 54 L280 54"
            fill="none"
            stroke="#16422C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="225" cy="42" r="24" fill="#567D63" fillOpacity="0.16" />
          <circle cx="225" cy="42" r="14" fill="#16422C" fillOpacity="0.22" />
        </svg>
      );
    case 'env-protection':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#EFECE4" />
          <path d="M0 68 Q90 52 175 64 T280 58 L280 84 L0 84 Z" fill="#567D63" fillOpacity="0.24" />
          <path d="M0 74 Q120 60 280 72 L280 84 L0 84 Z" fill="#16422C" fillOpacity="0.2" />
          <circle cx="228" cy="28" r="14" fill="#D8C7A8" />
        </svg>
      );
    case 'env-awareness':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#EBF0EC" />
          <circle cx="220" cy="42" r="28" fill="none" stroke="#16422C" strokeWidth="1.5" strokeOpacity="0.3" />
          <ellipse cx="220" cy="42" rx="14" ry="28" fill="none" stroke="#16422C" strokeWidth="1.4" strokeOpacity="0.3" />
          <line x1="192" y1="42" x2="248" y2="42" stroke="#16422C" strokeWidth="1.4" strokeOpacity="0.3" />
          <path d="M24 58 C65 30, 115 30, 155 58" fill="none" stroke="#A44A32" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
    case 'env-citizenship':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#F2EDE2" />
          <circle cx="195" cy="42" r="16" fill="#567D63" fillOpacity="0.2" stroke="#16422C" strokeOpacity="0.25" />
          <circle cx="222" cy="42" r="16" fill="#D8C7A8" fillOpacity="0.45" stroke="#16422C" strokeOpacity="0.25" />
          <circle cx="249" cy="42" r="16" fill="#567D63" fillOpacity="0.2" stroke="#16422C" strokeOpacity="0.25" />
          <line x1="24" y1="42" x2="150" y2="42" stroke="#16422C" strokeOpacity="0.18" strokeWidth="2" />
        </svg>
      );
    case 'sustainable-digital':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#E8EFE9" />
          <path d="M20 26 H120 L142 48 H210" fill="none" stroke="#16422C" strokeWidth="1.6" strokeOpacity="0.32" />
          <path d="M20 58 H95 L112 42 H180" fill="none" stroke="#567D63" strokeWidth="1.6" strokeOpacity="0.45" />
          <circle cx="215" cy="48" r="5" fill="#16422C" fillOpacity="0.45" />
          <circle cx="185" cy="42" r="4" fill="#A44A32" fillOpacity="0.55" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#EFECE4" />
          <path d="M0 66 C80 42, 180 76, 280 46 L280 84 L0 84 Z" fill="#567D63" fillOpacity="0.2" />
          <path d="M210 64 V32 M210 46 C222 36, 234 36, 238 46 C226 52, 218 52, 210 46 Z" fill="#16422C" fillOpacity="0.3" stroke="#16422C" strokeWidth="1.5" />
        </svg>
      );
  }
}

export const ObjectivesSection: React.FC<ObjectivesSectionProps> = ({ language, t }) => {
  const [activeMobileId, setActiveMobileId] = useState<string>(OBJECTIVES[0].id);

  return (
    <section id="objectives" className="border-b border-[#DED8CA] bg-[#EFECE4]/55 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#567D63]">{t.objectives.kicker}</p>
          <h2 className="font-display mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-4xl">
            {t.objectives.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A52] sm:mt-4 sm:text-base">
            {t.objectives.subtitle}
          </p>
        </div>

        {/* Mobile Interactive Compact Selector + Detail Card (< md) */}
        <div className="mt-6 space-y-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {OBJECTIVES.map((obj) => {
              const Icon = ICON_MAP[obj.iconName];
              const isActive = activeMobileId === obj.id;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => setActiveMobileId(obj.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-start transition-colors ${
                    isActive
                      ? 'border-[#16422C] bg-[#16422C] text-[#FAF8F4]'
                      : 'border-[#DED8CA] bg-white text-[#1A221D] hover:border-[#567D63]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#D8C7A8]' : 'text-[#567D63]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-semibold">{obj.title[language]}</span>
                  </div>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                      isActive ? 'rotate-180 text-[#D8C7A8]' : 'text-[#8B8370]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {OBJECTIVES.filter((obj) => obj.id === activeMobileId).map((activeObj) => {
            const ActiveIcon = ICON_MAP[activeObj.iconName];
            return (
              <article
                key={activeObj.id}
                className="overflow-hidden rounded-xl border border-[#DED8CA] bg-white"
              >
                <div className="relative h-14 w-full border-b border-[#ECE8DE]">
                  <ObjectiveVisualBanner id={activeObj.id} />
                  <div className="absolute inset-0 flex items-center justify-between px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DED8CA] bg-white text-[#16422C]">
                        <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-bold text-[#16422C]">
                        {activeObj.title[language]}
                      </h3>
                    </div>
                    <span className="font-mono-tabular rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-[#16422C]">
                      {activeObj.number}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 p-4 text-xs leading-relaxed text-[#3E4A42]">
                  {activeObj.points[language].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#567D63]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Desktop & Tablet Full Visual Grid (md+) */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {OBJECTIVES.map((obj) => {
            const Icon = ICON_MAP[obj.iconName];
            return (
              <article
                key={obj.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#DED8CA] bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#567D63]"
              >
                <div className="relative h-20 w-full border-b border-[#ECE8DE]">
                  <ObjectiveVisualBanner id={obj.id} />
                  <div className="absolute inset-0 flex items-center justify-between px-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DED8CA] bg-white text-[#16422C] shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tabular rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#16422C]">
                      {obj.number}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[#16422C]">{obj.title[language]}</h3>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3E4A42]">
                    {obj.points[language].map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#567D63]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
