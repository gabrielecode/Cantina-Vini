import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, WineryCopy } from '../types/winery';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  copy: WineryCopy;
  onBookClick: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'it', label: 'IT' },
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
];

export function Navbar({
  language,
  onLanguageChange,
  copy,
  onBookClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Thin full-bleed promotional banner (~28px) */}
      <div className="w-full bg-[#12140D] text-[#FFFFFF] px-4 py-1.5 text-center">
        <p className="text-[11px] leading-tight tracking-[0.01em] truncate">
          {copy.banner}
        </p>
      </div>

      {/* Three-zone Top Bar Contract */}
      <header
        className={`w-full border-b transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F4F6F7]/95 backdrop-blur-sm border-[#BCA38E]/50'
            : 'bg-[#FFFFFF] border-[#BCA38E]/30'
        }`}
      >
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 h-[52px] flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-[19px] font-bold tracking-tight text-[#12140D] whitespace-nowrap shrink-0"
          >
            Tenuta Valmara
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[12px] font-medium text-[#12140D]"
          >
            <a
              href="#experiences"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('experiences');
              }}
              className="editorial-link whitespace-nowrap shrink-0 py-1 hover:text-[#615740] transition-colors duration-150"
            >
              {copy.nav.experiences}
            </a>
            <a
              href="#wines"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('wines');
              }}
              className="editorial-link whitespace-nowrap shrink-0 py-1 hover:text-[#615740] transition-colors duration-150"
            >
              {copy.nav.wines}
            </a>
            <a
              href="#terroir"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('terroir');
              }}
              className="editorial-link whitespace-nowrap shrink-0 py-1 hover:text-[#615740] transition-colors duration-150"
            >
              {copy.nav.estate}
            </a>
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('book');
              }}
              className="editorial-link whitespace-nowrap shrink-0 py-1 hover:text-[#615740] transition-colors duration-150"
            >
              {copy.nav.reserve}
            </a>
          </nav>

          {/* Zone 3: Language Selector + Primary CTA / Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center border border-[#BCA38E] rounded-[36px] bg-[#FFFFFF] p-0.5"
            >
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={active}
                    className={`px-2 py-1 text-[11px] font-medium rounded-[36px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#12140D] text-[#FFFFFF]'
                        : 'text-[#615740] hover:text-[#12140D]'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center bg-[#000000] hover:bg-[#12140D] text-[#FFFFFF] text-[12px] font-medium px-4 py-2 rounded-[36px] transition-transform duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.nav.bookCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#12140D] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFFFFF] border-t border-[#BCA38E]/40 px-6 py-4 flex flex-col gap-3">
            <a
              href="#experiences"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('experiences');
              }}
              className="text-[14px] font-medium text-[#12140D] py-1.5"
            >
              {copy.nav.experiences}
            </a>
            <a
              href="#wines"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('wines');
              }}
              className="text-[14px] font-medium text-[#12140D] py-1.5"
            >
              {copy.nav.wines}
            </a>
            <a
              href="#terroir"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('terroir');
              }}
              className="text-[14px] font-medium text-[#12140D] py-1.5"
            >
              {copy.nav.estate}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="mt-1 w-full bg-[#000000] text-[#FFFFFF] text-[14px] font-medium py-3 px-6 rounded-[36px] text-center cursor-pointer"
            >
              {copy.nav.bookCta}
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
