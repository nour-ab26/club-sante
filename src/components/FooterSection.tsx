import React from 'react';
import { Mail, MapPin, Sprout, UserCheck } from 'lucide-react';
import { CLUB_INFO, INSTITUTIONAL_ENTITIES } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/club';

interface FooterSectionProps {
  language: Language;
  t: TranslationDictionary;
  onOpenAssessment?: () => void;
  onNavigateSection?: (href: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  language,
  t,
  onOpenAssessment,
  onNavigateSection,
}) => {
  const links = [
    { href: '#home', label: t.nav.home, isAssessment: false },
    { href: '#about', label: t.nav.about, isAssessment: false },
    { href: '#objectives', label: t.nav.objectives, isAssessment: false },
    { href: '#calculator', label: t.nav.calculator, isAssessment: true },
    { href: '#awareness', label: t.nav.awareness, isAssessment: false },
  ];

  return (
    <footer id="contact" className="bg-[#112B1E] text-[#E7E5DE]">
      {/* Final Environmental Message Banner — Compact on Mobile */}
      <div className="border-b border-[#FAF8F4]/15 bg-[#16422C]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:py-7 sm:text-start lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <Sprout className="h-4 w-4 shrink-0 text-[#D8C7A8] sm:h-6 sm:w-6" aria-hidden="true" />
            <p className="font-display text-sm font-semibold text-[#FAF8F4] sm:text-xl">
              {t.footer.closingMessage}
            </p>
          </div>
          {onOpenAssessment ? (
            <button
              type="button"
              onClick={onOpenAssessment}
              className="inline-flex min-h-[34px] shrink-0 items-center rounded-lg bg-[#D8C7A8] px-3.5 py-1.5 text-[11px] font-semibold text-[#112A1D] transition-colors hover:bg-[#E7D9C0] sm:min-h-[42px] sm:rounded-xl sm:px-5 sm:py-2 sm:text-xs"
            >
              {t.hero.ctaCalculator}
            </button>
          ) : (
            <a
              href="#calculator"
              className="inline-flex min-h-[34px] shrink-0 items-center rounded-lg bg-[#D8C7A8] px-3.5 py-1.5 text-[11px] font-semibold text-[#112A1D] transition-colors hover:bg-[#E7D9C0] sm:min-h-[42px] sm:rounded-xl sm:px-5 sm:py-2 sm:text-xs"
            >
              {t.hero.ctaCalculator}
            </a>
          )}
        </div>
      </div>

      {/* Footer Content Columns — Compact Side-by-Side Contact & Links on Mobile */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-sm font-bold text-[#FAF8F4] sm:text-lg">
              {t.footer.clubIdentity}
            </h2>
            <p className="mt-1 text-xs text-[#C7D2C9] sm:mt-2 sm:text-sm">
              {t.footer.institutionLine}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D8C7A8] sm:mt-2 sm:gap-2 sm:text-sm">
              <UserCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{t.footer.supervisorLine}</span>
            </p>

            <p className="mt-4 hidden max-w-md text-xs leading-relaxed text-[#A7B8AD] sm:block">
              {t.footer.architectureNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:contents">
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-[#FAF8F4] sm:text-sm">
                {t.footer.contactHeading}
              </h3>
              <ul className="mt-2 space-y-2 text-[11px] text-[#C7D2C9] sm:mt-4 sm:space-y-3 sm:text-sm">
                <li className="flex items-start gap-1.5 sm:gap-2.5">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8C7A8] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span>{CLUB_INFO.contactPlaceholders.location[language]}</span>
                </li>
                <li className="flex items-start gap-1.5 sm:gap-2.5">
                  <Mail
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8C7A8] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span className="line-clamp-2 sm:line-clamp-none">
                    {CLUB_INFO.contactPlaceholders.email[language]}
                  </span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#FAF8F4] sm:text-sm">
                {t.footer.linksHeading}
              </h3>
              <ul className="mt-2 space-y-1 text-[11px] text-[#C7D2C9] sm:mt-4 sm:space-y-2 sm:text-sm">
                {links.map((link) => (
                  <li key={link.href}>
                    {link.isAssessment && onOpenAssessment ? (
                      <button
                        type="button"
                        onClick={onOpenAssessment}
                        className="inline-block py-0.5 text-start transition-colors hover:text-[#D8C7A8]"
                      >
                        {link.label}
                      </button>
                    ) : onNavigateSection ? (
                      <button
                        type="button"
                        onClick={() => onNavigateSection(link.href)}
                        className="inline-block py-0.5 text-start transition-colors hover:text-[#D8C7A8]"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-block py-0.5 transition-colors hover:text-[#D8C7A8]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Official Institutional Seals & Copyright — Compact Strip on Mobile */}
        <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#FAF8F4]/15 pt-4 sm:mt-10 sm:gap-6 sm:pt-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-5">
            {INSTITUTIONAL_ENTITIES.map((ent) => (
              <div key={ent.id} className="flex items-center gap-1.5 sm:gap-2.5">
                <div
                  className={`flex shrink-0 items-center justify-center overflow-hidden bg-white ${
                    ent.isClub || ent.id === 'institut-imtiez'
                      ? 'h-6 w-6 rounded-full p-0.5 sm:h-9 sm:w-9'
                      : 'h-6 w-6 rounded-md p-0.5 sm:h-9 sm:w-9 sm:rounded-lg'
                  }`}
                >
                  <img
                    src={ent.logoPath}
                    alt={ent.name[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-[10px] text-[#C7D2C9] sm:text-xs">{ent.name[language]}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#A7B8AD] sm:text-xs">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
