import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { INSTITUTIONAL_ENTITIES, OFFICIAL_LOGOS } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/club';

interface InstitutionalHeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenAssessment: () => void;
  t: TranslationDictionary;
}

export const InstitutionalHeader: React.FC<InstitutionalHeaderProps> = ({
  language,
  onChangeLanguage,
  onOpenAssessment,
  t,
}) => {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  if (!visible) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#DED8CA] bg-[#F8F6F1]/96 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-3 sm:h-14 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2 whitespace-nowrap text-[#16422C]"
        >
          <img
            src={OFFICIAL_LOGOS.clubSanteEnv}
            alt={INSTITUTIONAL_ENTITIES[3].name[language]}
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0 rounded-full border border-[#DED8CA] bg-white object-contain p-0.5 sm:h-8 sm:w-8"
          />
          <span className="font-display truncate text-xs font-bold tracking-tight sm:text-base">
            {INSTITUTIONAL_ENTITIES[3].name[language]}
          </span>
        </a>

        <nav
          aria-label="Sticky Navigation"
          className="hidden items-center gap-5 text-sm font-medium text-[#344139] lg:flex xl:gap-7"
        >
          {navLinks.map((item) =>
            item.href === '#calculator' ? (
              <button
                key={item.href}
                type="button"
                onClick={onOpenAssessment}
                className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-[#16422C] hover:text-[#16422C]"
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-[#16422C] hover:text-[#16422C]"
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
            className="flex items-center rounded-lg border border-[#D4CEBF] bg-white p-0.5"
          >
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#567D63] sm:block" aria-hidden="true" />
            {languages.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 sm:min-h-[32px] sm:px-2.5 sm:py-1 sm:text-xs ${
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

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg border border-[#D4CEBF] bg-white text-[#16422C] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#DED8CA] bg-[#F8F6F1] px-3 py-2 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1">
            {navLinks.map((item) =>
              item.href === '#calculator' ? (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAssessment();
                  }}
                  className="rounded-lg px-2.5 py-2 text-start text-xs font-medium text-[#1A221D] transition-colors hover:bg-[#E3ECE5] hover:text-[#16422C]"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#1A221D] transition-colors hover:bg-[#E3ECE5] hover:text-[#16422C]"
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
