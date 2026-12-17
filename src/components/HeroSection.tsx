import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Calculator, Compass, Globe, Menu, X } from 'lucide-react';
import { CLUB_INFO, INSTITUTIONAL_ENTITIES, MEDIA_ASSETS } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/club';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenAssessment: () => void;
  t: TranslationDictionary;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onChangeLanguage,
  onOpenAssessment,
  t,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isRtl = language === 'ar';

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#objectives', label: t.nav.objectives },
    { href: '#calculator', label: t.nav.calculator },
    { href: '#awareness', label: t.nav.awareness },
    { href: '#contact', label: t.nav.contact },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[540px] flex-col justify-between overflow-hidden border-b border-[#DED8CA] bg-[#0F2C1E] sm:min-h-[680px] lg:min-h-[760px]"
    >
      {/* Full-bleed Desert & Palm Oasis Photography */}
      <div className="absolute inset-0">
        {!imgFailed ? (
          <img
            src={MEDIA_ASSETS.heroOasis}
            alt={
              language === 'ar'
                ? 'واحة النخيل والصحراء في دوز بالجنوب التونسي'
                : language === 'fr'
                  ? 'Oasis de palmiers et dunes de Douz au sud de la Tunisie'
                  : 'Green date palm oasis and desert dunes in Douz, Tunisia'
            }
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#16422C] via-[#2B593F] to-[#8C7351]" />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-b from-[#081A11]/88 via-[#0D2318]/45 to-[#081A11]/92"
          aria-hidden="true"
        />
      </div>

      {/* Integrated Institutional & Navigation Header Overlaid on Hero Image */}
      <div className="relative z-20 border-b border-white/15 bg-[#091C12]/40 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          {/* Tier 1: Compact 2x2 Institutional Crest Grid on Mobile, 4-col on Desktop */}
          <div className="grid grid-cols-2 gap-2 border-b border-white/15 py-2.5 sm:py-3.5 lg:grid-cols-4 lg:gap-4">
            {INSTITUTIONAL_ENTITIES.map((entity) => (
              <div
                key={entity.id}
                className={`flex items-center gap-2 rounded-lg px-2 py-1 sm:gap-3 sm:rounded-xl sm:px-2.5 sm:py-1.5 ${
                  entity.isClub
                    ? 'bg-white/12 ring-1 ring-[#D8C7A8]/55'
                    : 'bg-black/15 ring-1 ring-white/10'
                }`}
              >
                <div
                  className={`flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm ${
                    entity.isClub
                      ? 'h-8 w-8 rounded-full p-0.5 ring-1 ring-[#D8C7A8]/80 sm:h-12 sm:w-12 sm:ring-2'
                      : entity.id === 'institut-imtiez'
                        ? 'h-7 w-7 rounded-full p-0.5 sm:h-10 sm:w-10'
                        : 'h-7 w-7 rounded-md p-0.5 sm:h-10 sm:w-10 sm:rounded-lg'
                  }`}
                >
                  <img
                    src={entity.logoPath}
                    alt={entity.name[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`truncate text-[11px] leading-tight sm:text-xs ${
                      entity.isClub ? 'font-bold text-[#FAF8F4]' : 'font-semibold text-[#EFECE4]'
                    }`}
                  >
                    {entity.name[language]}
                  </p>
                  <p className="hidden truncate text-[10px] text-[#C8D4CC] sm:block sm:text-[11px]">
                    {entity.shortRole[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tier 2: Compact Navigation & Language Switcher */}
          <div className="flex h-12 items-center justify-between gap-2 sm:h-14 sm:gap-4">
            <a
              href="#home"
              className="font-display truncate text-xs font-bold tracking-tight text-[#FAF8F4] sm:text-base"
            >
              {INSTITUTIONAL_ENTITIES[3].name[language]}
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-5 text-sm font-medium text-[#EDEAE0] lg:flex xl:gap-7"
            >
              {navLinks.map((item) =>
                item.href === '#calculator' ? (
                  <button
                    key={item.href}
                    type="button"
                    onClick={onOpenAssessment}
                    className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-[#D8C7A8] hover:text-[#D8C7A8]"
                  >
                    {item.label}
                  </button>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-[#D8C7A8] hover:text-[#D8C7A8]"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div
                role="group"
                aria-label="Language selector"
                className="flex items-center rounded-lg border border-white/25 bg-[#081A11]/60 p-0.5 backdrop-blur-xs"
              >
                <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#D8C7A8] sm:block" aria-hidden="true" />
                {languages.map((lang) => {
                  const active = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => onChangeLanguage(lang.code)}
                      className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 sm:min-h-[32px] sm:px-2.5 sm:py-1 sm:text-xs ${
                        active
                          ? 'bg-[#D8C7A8] text-[#112A1D]'
                          : 'text-[#EAE7DE] hover:bg-white/10 hover:text-white'
                      }`}
                      aria-pressed={active}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg border border-white/25 bg-[#081A11]/60 text-[#FAF8F4] lg:hidden"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Hero Mobile Navigation"
              className="border-t border-white/15 py-2 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1">
                {navLinks.map((item) =>
                  item.href === '#calculator' ? (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAssessment();
                      }}
                      className="rounded-lg px-2.5 py-2 text-start text-xs font-medium text-[#FAF8F4] hover:bg-white/10"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-white/10"
                    >
                      {item.label}
                    </a>
                  )
                )}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-2.5 text-[11px] font-medium tracking-wide text-[#E4D9C3] sm:mb-3 sm:text-sm">
            {t.hero.eyebrow}
          </p>

          <h1 className="font-display text-2xl font-bold leading-snug text-[#FAF8F4] sm:text-5xl sm:leading-[1.15]">
            {t.hero.headline}
          </h1>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#E9E6DE] sm:mt-5 sm:text-lg">
            {t.hero.supporting}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={onOpenAssessment}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#D8C7A8] px-4 py-2 text-xs font-semibold text-[#112A1D] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E7D8BD] sm:min-h-[44px] sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
            >
              <Calculator className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{t.hero.ctaCalculator}</span>
            </button>

            <a
              href="#about"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#FAF8F4]/40 bg-[#0A1E14]/55 px-4 py-2 text-xs font-medium text-[#FAF8F4] backdrop-blur-xs transition-colors duration-150 hover:bg-[#FAF8F4]/15 sm:min-h-[44px] sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
            >
              <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{t.hero.ctaDiscover}</span>
              {isRtl ? (
                <ArrowDownRight className="h-3.5 w-3.5 opacity-80 sm:h-4 sm:w-4" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80 sm:h-4 sm:w-4" aria-hidden="true" />
              )}
            </a>
          </div>
        </div>

        {/* Institutional Anchor Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/20 pt-4 text-xs text-[#E7E5DE] sm:mt-12 sm:grid-cols-3 sm:gap-4 sm:pt-6 sm:text-sm">
          <div>
            <p className="text-[11px] text-[#C7D2C9]">{t.hero.stripInstitutionLabel}</p>
            <p className="mt-0.5 font-semibold text-[#FAF8F4]">{CLUB_INFO.institution[language]}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#C7D2C9]">{t.hero.stripSupervisorLabel}</p>
            <p className="mt-0.5 font-semibold text-[#FAF8F4]">
              {CLUB_INFO.supervisingTeacher[language]}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#C7D2C9]">{t.hero.stripContextLabel}</p>
            <p className="mt-0.5 font-medium text-[#FAF8F4]">
              {CLUB_INFO.contactPlaceholders.festivalNote[language]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
