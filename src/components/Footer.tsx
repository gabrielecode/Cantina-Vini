import React from 'react';
import type { Language, WineryCopy } from '../types/winery';

interface FooterProps {
  copy: WineryCopy['footer'];
  nav: WineryCopy['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'it', label: 'Italiano' },
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
];

export function Footer({
  copy,
  nav,
  language,
  onLanguageChange,
}: FooterProps) {
  return (
    <footer className="bg-[#12140D] text-[#FFFFFF] py-14 md:py-16">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FFFFFF]/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-[22px] font-bold text-[#FFFFFF]">
              Tenuta Valmara
            </p>
            <p className="text-[13px] text-[#ECE9C3]">{copy.tagline}</p>
            <p className="text-[12px] text-[#FFFFFF]/70 leading-[1.6]">
              {copy.address}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-[12px] text-[#FFFFFF]/75">
            <p className="text-[#FFFFFF] font-medium">
              <a
                href="mailto:info@sititicino.ch"
                className="hover:text-[#ECE9C3] underline decoration-[#FFFFFF]/30 underline-offset-4 transition-colors"
              >
                {copy.contact}
              </a>
            </p>
            <p className="leading-[1.6]">{copy.hours}</p>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end gap-2.5 text-[12px]">
            <a
              href="#experiences"
              className="text-[#FFFFFF]/80 hover:text-[#ECE9C3] transition-colors"
            >
              {nav.experiences}
            </a>
            <a
              href="#wines"
              className="text-[#FFFFFF]/80 hover:text-[#ECE9C3] transition-colors"
            >
              {nav.wines}
            </a>
            <a
              href="#terroir"
              className="text-[#FFFFFF]/80 hover:text-[#ECE9C3] transition-colors"
            >
              {nav.estate}
            </a>
            <a
              href="#book"
              className="text-[#FFFFFF]/80 hover:text-[#ECE9C3] transition-colors"
            >
              {nav.reserve}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#FFFFFF]/60">
          <p>{copy.copyright}</p>

          <div className="flex items-center gap-4">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                className={`cursor-pointer transition-colors ${
                  language === lang.code
                    ? 'text-[#ECE9C3] font-medium underline underline-offset-4'
                    : 'text-[#FFFFFF]/60 hover:text-[#FFFFFF]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
