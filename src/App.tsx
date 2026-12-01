import React, { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { Footer } from './components/Footer';
import { HeroCollage } from './components/HeroCollage';
import { Navbar } from './components/Navbar';
import { PressQuoteCarousel } from './components/PressQuoteCarousel';
import { TerroirExplorer } from './components/TerroirExplorer';
import { VisitProcess } from './components/VisitProcess';
import { WinesSection } from './components/WinesSection';
import {
  COPY,
  EXPERIENCES,
  PARCELS,
  PRESS_QUOTES,
  WINES,
} from './data/wineryContent';
import type { ExperienceId, Language } from './types/winery';
import { syncSeoMetadata } from './utils/seo';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'it' || param === 'de' || param === 'en') {
    return param;
  }
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('it')) return 'it';
  if (browserLang.startsWith('de')) return 'de';
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedExperienceId, setSelectedExperienceId] =
    useState<ExperienceId>('vineyard-walk');
  const [reservedWineIds, setReservedWineIds] = useState<string[]>([]);

  const copy = COPY[language];
  const experiences = EXPERIENCES[language];
  const wines = WINES[language];
  const parcels = PARCELS[language];
  const quotes = PRESS_QUOTES[language];

  useEffect(() => {
    syncSeoMetadata(language);
  }, [language]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectExperienceAndScroll = (id: ExperienceId) => {
    setSelectedExperienceId(id);
    scrollToSection('book');
  };

  const handleToggleWineReserve = (wineId: string) => {
    setReservedWineIds((prev) =>
      prev.includes(wineId)
        ? prev.filter((id) => id !== wineId)
        : [...prev, wineId]
    );
  };

  const handleRemoveWine = (wineId: string) => {
    setReservedWineIds((prev) => prev.filter((id) => id !== wineId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F7] text-[#12140D]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        copy={copy}
        onBookClick={() => scrollToSection('book')}
      />

      <main className="flex-1">
        <HeroCollage
          copy={copy.hero}
          onBookClick={() => scrollToSection('book')}
          onExploreWinesClick={() => scrollToSection('wines')}
        />

        <PressQuoteCarousel quotes={quotes} copy={copy.press} />

        <VisitProcess copy={copy.process} />

        <TerroirExplorer copy={copy.terroir} parcels={parcels} />

        <ExperiencesSection
          copy={copy.experiencesSection}
          experiences={experiences}
          selectedExperienceId={selectedExperienceId}
          onSelectExperience={handleSelectExperienceAndScroll}
        />

        <WinesSection
          copy={copy.winesSection}
          wines={wines}
          reservedWineIds={reservedWineIds}
          onToggleWineReserve={handleToggleWineReserve}
        />

        <BookingSection
          copy={copy.booking}
          experiences={experiences}
          selectedExperienceId={selectedExperienceId}
          onSelectExperience={setSelectedExperienceId}
          wines={wines}
          reservedWineIds={reservedWineIds}
          onRemoveWine={handleRemoveWine}
          uiLanguage={language}
        />
      </main>

      <Footer
        copy={copy.footer}
        nav={copy.nav}
        language={language}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
