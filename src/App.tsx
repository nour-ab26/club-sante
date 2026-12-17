import React, { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AssessmentInviteSection } from './components/AssessmentInviteSection';
import { AwarenessSection } from './components/AwarenessSection';
import { FooterSection } from './components/FooterSection';
import { FootprintCalculator } from './components/FootprintCalculator';
import { HeroSection } from './components/HeroSection';
import { InstitutionalHeader } from './components/InstitutionalHeader';
import { ObjectivesSection } from './components/ObjectivesSection';
import { TRANSLATIONS } from './data/translations';
import { Language } from './types/club';

const LANG_STORAGE_KEY = 'club_imtiez_language';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ar' || saved === 'en' || saved === 'fr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });

  const [activePage, setActivePage] = useState<'home' | 'assessment'>('home');
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.meta.description);

    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language, t]);

  const openAssessmentPage = () => {
    setActivePage('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (href: string) => {
    setActivePage('home');
    const targetId = href.replace(/^#/, '');
    window.setTimeout(() => {
      if (!targetId || targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  if (activePage === 'assessment') {
    return (
      <div className="min-h-screen bg-[#F8F6F1] text-[#1A221D]">
        <FootprintCalculator
          language={language}
          onChangeLanguage={setLanguage}
          onBackToHome={() => navigateHomeSection('#home')}
          t={t}
        />
        <FooterSection
          language={language}
          t={t}
          onOpenAssessment={openAssessmentPage}
          onNavigateSection={navigateHomeSection}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#1A221D]">
      <InstitutionalHeader
        language={language}
        onChangeLanguage={setLanguage}
        onOpenAssessment={openAssessmentPage}
        t={t}
      />
      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          onOpenAssessment={openAssessmentPage}
          t={t}
        />
        <AboutSection language={language} t={t} />
        <ObjectivesSection language={language} t={t} />
        <AssessmentInviteSection
          language={language}
          t={t}
          onOpenAssessment={openAssessmentPage}
        />
        <AwarenessSection language={language} t={t} />
      </main>
      <FooterSection
        language={language}
        t={t}
        onOpenAssessment={openAssessmentPage}
        onNavigateSection={navigateHomeSection}
      />
    </div>
  );
}
