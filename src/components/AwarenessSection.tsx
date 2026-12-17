import React, { useState } from 'react';
import {
  ChevronDown,
  Droplets,
  Leaf,
  Mountain,
  Recycle,
  Server,
  ThermometerSun,
  Wind,
  Zap,
} from 'lucide-react';
import { AWARENESS_TOPICS, MEDIA_ASSETS } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { AwarenessTopic, Language } from '../types/club';

interface AwarenessSectionProps {
  language: Language;
  t: TranslationDictionary;
}

const TOPIC_ICONS: Record<AwarenessTopic['iconName'], React.FC<{ className?: string }>> = {
  ThermometerSun,
  Droplets,
  Recycle,
  Leaf,
  Mountain,
  Wind,
  Zap,
  Server,
};

function AwarenessVisualBanner({ id }: { id: string }) {
  switch (id) {
    case 'climate-change':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#F4EDE5" />
          <circle cx="226" cy="36" r="18" fill="#A44A32" fillOpacity="0.18" />
          <circle cx="226" cy="36" r="10" fill="#A44A32" fillOpacity="0.3" />
          <path
            d="M16 58 Q75 40 135 52 T265 44"
            fill="none"
            stroke="#A44A32"
            strokeWidth="2"
            strokeOpacity="0.45"
          />
          <path
            d="M16 68 Q90 56 170 64 T265 56"
            fill="none"
            stroke="#D8C7A8"
            strokeWidth="2"
          />
        </svg>
      );
    case 'water-scarcity':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#E8F0EC" />
          <path
            d="M0 58 Q55 44 115 58 T230 58 T280 52 L280 84 L0 84 Z"
            fill="#567D63"
            fillOpacity="0.22"
          />
          <path
            d="M225 20 C225 20 212 36 212 45 A13 13 0 0 0 238 45 C238 36 225 20 225 20 Z"
            fill="#16422C"
            fillOpacity="0.22"
            stroke="#16422C"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
        </svg>
      );
    case 'waste-management':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#EFECE4" />
          <circle
            cx="224"
            cy="42"
            r="22"
            fill="none"
            stroke="#567D63"
            strokeWidth="3"
            strokeDasharray="16 8"
            strokeOpacity="0.45"
          />
          <circle
            cx="224"
            cy="42"
            r="12"
            fill="#567D63"
            fillOpacity="0.18"
          />
          <line x1="20" y1="54" x2="155" y2="54" stroke="#16422C" strokeOpacity="0.15" strokeWidth="2" />
        </svg>
      );
    case 'biodiversity-loss':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#E9F0EA" />
          <path
            d="M205 64 C205 38 228 24 252 24 C252 48 232 64 205 64 Z"
            fill="#567D63"
            fillOpacity="0.26"
            stroke="#16422C"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <path d="M205 64 Q228 45 250 26" fill="none" stroke="#16422C" strokeOpacity="0.35" strokeWidth="1.4" />
          <circle cx="172" cy="48" r="8" fill="#D8C7A8" fillOpacity="0.65" />
        </svg>
      );
    case 'soil-degradation':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#F2EDE2" />
          <path d="M0 64 Q85 38 170 60 T280 48 L280 84 L0 84 Z" fill="#D8C7A8" fillOpacity="0.55" />
          <path d="M0 72 Q120 56 280 68 L280 84 L0 84 Z" fill="#A44A32" fillOpacity="0.18" />
        </svg>
      );
    case 'air-pollution':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#EBF0EC" />
          <path d="M24 32 H195 C210 32 210 20 198 20" fill="none" stroke="#567D63" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M36 46 H225 C242 46 242 58 228 58" fill="none" stroke="#16422C" strokeWidth="1.8" strokeOpacity="0.3" strokeLinecap="round" />
          <path d="M18 60 H155" fill="none" stroke="#D8C7A8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'energy-consumption':
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#F3EFE4" />
          <circle cx="228" cy="40" r="22" fill="#D8C7A8" fillOpacity="0.45" />
          <path
            d="M232 20 L216 42 H228 L222 62 L242 38 H230 Z"
            fill="#16422C"
            fillOpacity="0.24"
          />
          <line x1="22" y1="50" x2="170" y2="50" stroke="#567D63" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 84" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="84" fill="#E8EFE9" />
          <path d="M20 26 H125 L145 46 H215" fill="none" stroke="#16422C" strokeWidth="1.6" strokeOpacity="0.32" />
          <path d="M20 56 H95 L115 40 H190" fill="none" stroke="#567D63" strokeWidth="1.6" strokeOpacity="0.45" />
          <circle cx="220" cy="46" r="5" fill="#16422C" fillOpacity="0.4" />
          <circle cx="195" cy="40" r="4" fill="#A44A32" fillOpacity="0.5" />
        </svg>
      );
  }
}

function TopicVisualGraphic({ topicId, language }: { topicId: string; language: Language }) {
  switch (topicId) {
    case 'water-scarcity':
      return (
        <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#16422C]">
            <span>
              {language === 'ar'
                ? 'الموارد المائية للفرد سنويًا'
                : language === 'fr'
                  ? 'Eau renouvelable / hab. / an'
                  : 'Renewable Water / Capita / Yr'}
            </span>
            <span className="font-mono-tabular shrink-0 text-[#A44A32]">&lt; 450 m³</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DED8CA]">
            <div className="h-full w-[26%] rounded-full bg-[#A44A32]" />
          </div>
        </div>
      );
    case 'waste-management':
      return (
        <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#16422C]">
            <span>
              {language === 'ar'
                ? 'النفايات العضوية في تونس'
                : language === 'fr'
                  ? 'Part organique des déchets'
                  : 'Organic Waste Share'}
            </span>
            <span className="font-mono-tabular shrink-0 text-[#567D63]">&gt; 50%</span>
          </div>
          <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full">
            <div className="w-[55%] bg-[#567D63]" />
            <div className="w-[22%] bg-[#D8C7A8]" />
            <div className="w-[23%] bg-[#8B8370]" />
          </div>
        </div>
      );
    case 'digital-ai-impact':
      return (
        <div className="rounded-xl border border-[#DED8CA] bg-[#F8F6F1] p-3">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#16422C]">
            <span>
              {language === 'ar'
                ? 'بصمة تصنيع الأجهزة الرقمية'
                : language === 'fr'
                  ? 'Fabrication vs usage numérique'
                  : 'Device Manufacturing Share'}
            </span>
            <span className="font-mono-tabular shrink-0 text-[#16422C]">~75%</span>
          </div>
          <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full">
            <div className="w-[75%] bg-[#16422C]" />
            <div className="w-[25%] bg-[#D8C7A8]" />
          </div>
        </div>
      );
    default:
      return null;
  }
}

export const AwarenessSection: React.FC<AwarenessSectionProps> = ({ language, t }) => {
  const [activeMobileId, setActiveMobileId] = useState<string>(AWARENESS_TOPICS[0].id);

  return (
    <section id="awareness" className="border-b border-[#DED8CA] bg-[#F8F6F1] py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#567D63]">
            {t.awareness.kicker}
          </p>
          <h2 className="font-display mt-1.5 text-xl font-bold text-[#16422C] sm:mt-2 sm:text-4xl">
            {t.awareness.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A52] sm:mt-4 sm:text-base">
            {t.awareness.subtitle}
          </p>
        </div>

        {/* Mobile Interactive Compact Selector + Detail Card (< md), matching ObjectivesSection */}
        <div className="mt-6 space-y-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {AWARENESS_TOPICS.map((topic) => {
              const Icon = TOPIC_ICONS[topic.iconName];
              const isActive = activeMobileId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveMobileId(topic.id)}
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
                    <span className="truncate text-xs font-semibold">{topic.title[language]}</span>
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

          {AWARENESS_TOPICS.filter((topic) => topic.id === activeMobileId).map((activeTopic) => {
            const ActiveIcon = TOPIC_ICONS[activeTopic.iconName];
            return (
              <article
                key={activeTopic.id}
                className="overflow-hidden rounded-xl border border-[#DED8CA] bg-white"
              >
                <div className="relative h-14 w-full border-b border-[#ECE8DE]">
                  <AwarenessVisualBanner id={activeTopic.id} />
                  <div className="absolute inset-0 flex items-center justify-between px-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DED8CA] bg-white text-[#16422C]">
                        <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="truncate text-sm font-bold text-[#16422C]">
                        {activeTopic.title[language]}
                      </h3>
                    </div>
                    <span className="font-mono-tabular shrink-0 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-[#16422C]">
                      {activeTopic.number}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 p-4">
                  <p className="text-xs leading-relaxed text-[#3E4A42]">
                    {activeTopic.summary[language]}
                  </p>

                  <TopicVisualGraphic topicId={activeTopic.id} language={language} />

                  <div className="grid grid-cols-1 gap-2.5">
                    <div className="rounded-lg border border-[#ECE8DE] bg-[#F8F6F1] p-3">
                      <p className="text-[11px] font-semibold text-[#567D63]">
                        {t.awareness.keyFactLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1A221D]">
                        {activeTopic.keyFact[language]}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#ECE8DE] bg-[#EFECE4]/70 p-3">
                      <p className="text-[11px] font-semibold text-[#A44A32]">
                        {t.awareness.localContextLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1A221D]">
                        {activeTopic.localRelevance[language]}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop & Tablet Visual Cards Grid (md+), mirroring ObjectivesSection */}
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
          {AWARENESS_TOPICS.map((topic) => {
            const Icon = TOPIC_ICONS[topic.iconName];
            return (
              <article
                key={topic.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#DED8CA] bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#567D63]"
              >
                <div className="relative h-20 w-full border-b border-[#ECE8DE]">
                  <AwarenessVisualBanner id={topic.id} />
                  <div className="absolute inset-0 flex items-center justify-between px-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DED8CA] bg-white text-[#16422C] shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tabular rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#16422C]">
                      {topic.number}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold text-[#16422C]">{topic.title[language]}</h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#3E4A42]">
                      {topic.summary[language]}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <TopicVisualGraphic topicId={topic.id} language={language} />

                    <div className="rounded-xl border border-[#ECE8DE] bg-[#F8F6F1] p-3">
                      <p className="text-[11px] font-semibold text-[#567D63]">
                        {t.awareness.keyFactLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1A221D]">
                        {topic.keyFact[language]}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#ECE8DE] bg-[#EFECE4]/70 p-3">
                      <p className="text-[11px] font-semibold text-[#A44A32]">
                        {t.awareness.localContextLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1A221D]">
                        {topic.localRelevance[language]}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Tunisian & Douz Arid Oasis Feature */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#DED8CA] bg-white sm:mt-14 sm:rounded-2xl">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] lg:col-span-5 lg:aspect-auto lg:min-h-[320px]">
              <img
                src={MEDIA_ASSETS.douzOasisSunlit}
                alt={t.awareness.douzFeatureTitle}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-3 text-[11px] text-[#FAF8F4]">
                Douz · Kebili Oasis &amp; Sahara Dunes
              </div>
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#A44A32]">
                {t.awareness.douzFeatureKicker}
              </p>
              <h3 className="font-display mt-1.5 text-lg font-bold text-[#16422C] sm:mt-2 sm:text-2xl">
                {t.awareness.douzFeatureTitle}
              </h3>

              <div className="mt-3 max-w-prose space-y-2.5 text-xs leading-relaxed text-[#3E4A42] sm:mt-4 sm:space-y-3 sm:text-sm">
                <p>{t.awareness.douzFeatureBody1}</p>
                <p>{t.awareness.douzFeatureBody2}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#ECE8DE] pt-4 sm:mt-6 sm:grid-cols-3 sm:gap-3 sm:pt-6">
                {t.awareness.douzPillars.map((pillar, idx) => (
                  <div key={idx}>
                    <p className="text-xs font-bold text-[#16422C]">{pillar.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#5B665E] sm:mt-1 sm:text-xs">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
