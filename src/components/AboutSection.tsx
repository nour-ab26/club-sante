import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { CLUB_INFO, OFFICIAL_LOGOS, REAL_CLUB_PHOTOS } from '../data/content';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/club';

interface AboutSectionProps {
  language: Language;
  t: TranslationDictionary;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, t }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activePhoto = lightboxIdx !== null ? REAL_CLUB_PHOTOS[lightboxIdx] : null;

  return (
    <section id="about" className="border-b border-[#DED8CA] bg-[#F8F6F1] py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative & Official Profile */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#567D63]">{t.about.kicker}</p>
              <h2 className="font-display mt-1.5 text-xl font-bold leading-snug text-[#16422C] sm:mt-2 sm:text-4xl">
                {t.about.title}
              </h2>

              <blockquote className="my-5 border-y border-[#D4CEBF] py-3.5 text-sm font-medium leading-relaxed text-[#A44A32] sm:my-7 sm:py-5 sm:text-xl">
                “{t.about.leadQuote}”
              </blockquote>

              <div className="max-w-prose space-y-3 text-sm leading-relaxed text-[#313D35] sm:space-y-4 sm:text-base">
                {t.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Compact Institutional Metadata Box */}
            <div className="mt-7 rounded-xl border border-[#DED8CA] bg-white p-4 sm:mt-10 sm:rounded-2xl sm:p-6">
              <div className="flex items-center gap-3 border-b border-[#ECE8DE] pb-3 sm:pb-4">
                <img
                  src={OFFICIAL_LOGOS.clubSanteEnv}
                  alt={CLUB_INFO.clubName[language]}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full border border-[#DED8CA] bg-white object-contain p-0.5 sm:h-11 sm:w-11"
                />
                <div>
                  <h3 className="text-xs font-bold text-[#16422C] sm:text-sm">
                    {t.about.detailsTitle}
                  </h3>
                  <p className="text-[11px] text-[#5B665E] sm:text-xs">
                    {CLUB_INFO.institution[language]}
                  </p>
                </div>
              </div>

              <dl className="mt-1 divide-y divide-[#ECE8DE] text-xs sm:mt-2 sm:text-sm">
                <div className="flex flex-col justify-between gap-0.5 py-2.5 sm:flex-row sm:items-center sm:py-3">
                  <dt className="text-[#5B665E]">{t.about.labelInstitution}</dt>
                  <dd className="font-semibold text-[#1A221D]">{CLUB_INFO.institution[language]}</dd>
                </div>
                <div className="flex flex-col justify-between gap-0.5 py-2.5 sm:flex-row sm:items-center sm:py-3">
                  <dt className="text-[#5B665E]">{t.about.labelClub}</dt>
                  <dd className="font-semibold text-[#16422C]">{CLUB_INFO.clubName[language]}</dd>
                </div>
                <div className="flex flex-col justify-between gap-0.5 py-2.5 sm:flex-row sm:items-center sm:py-3">
                  <dt className="text-[#5B665E]">{t.about.labelSupervisor}</dt>
                  <dd className="font-semibold text-[#1A221D]">
                    {CLUB_INFO.supervisingTeacher[language]}
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-0.5 pt-2.5 sm:flex-row sm:items-center sm:pt-3">
                  <dt className="text-[#5B665E]">{t.about.labelFocus}</dt>
                  <dd className="font-medium text-[#313D35]">{t.about.focusValue}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Authentic Club Photographs: Side-by-side compact on mobile, stacked editorial on desktop */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-6 lg:grid-cols-1">
            {REAL_CLUB_PHOTOS.map((photo, idx) => (
              <figure
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DED8CA] bg-white sm:rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16422C] lg:aspect-[16/10]"
                >
                  <img
                    src={photo.imagePath}
                    alt={photo.title[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-2 end-2 inline-flex items-center gap-1 rounded-md bg-[#0D2318]/85 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-xs sm:bottom-3 sm:end-3 sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[11px]">
                    <Expand className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{photo.title[language]}</span>
                  </span>
                </button>
                <figcaption className="border-t border-[#ECE8DE] p-2.5 text-[11px] leading-snug text-[#4E5A52] sm:px-5 sm:py-3.5 sm:text-xs sm:leading-relaxed">
                  {photo.caption[language]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Zoom Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[language]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ECE8DE] px-4 py-3 sm:px-5 sm:py-3.5">
              <h3 className="text-xs font-bold text-[#16422C] sm:text-sm">
                {activePhoto.title[language]}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5A52] hover:bg-[#EFECE4]"
                aria-label="Close"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-[#111914]">
              <img
                src={activePhoto.imagePath}
                alt={activePhoto.title[language]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#ECE8DE] px-4 py-3 sm:px-5 sm:py-4">
              <p className="text-[11px] leading-relaxed text-[#4E5A52] sm:text-xs">
                {activePhoto.caption[language]}
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + REAL_CLUB_PHOTOS.length) % REAL_CLUB_PHOTOS.length
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DED8CA] hover:bg-[#EFECE4]"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % REAL_CLUB_PHOTOS.length)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DED8CA] hover:bg-[#EFECE4]"
                  aria-label="Next"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
