import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PressQuote, WineryCopy } from '../types/winery';
import { PREMIUM_EASE } from './HandDrawnProcessIcons';

interface PressQuoteCarouselProps {
  quotes: PressQuote[];
  copy: WineryCopy['press'];
}

export function PressQuoteCarousel({ quotes, copy }: PressQuoteCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const currentQuote = quotes[activeIndex] ?? quotes[0];

  return (
    <section
      aria-label="Press and critic accolades"
      className="bg-[#FFFFFF] border-y border-[#BCA38E]/30 py-14 md:py-20"
    >
      <div className="max-w-[720px] mx-auto px-6 md:px-10 text-center">
        {/* Oversized 60px light serif glyph */}
        <span
          aria-hidden="true"
          className="block font-serif text-[60px] leading-[0.65] text-[#BCA38E]/60 select-none mb-4"
        >
          “
        </span>

        <div className="min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.35,
                ease: PREMIUM_EASE,
              }}
              className="space-y-4"
            >
              <blockquote className="font-serif italic text-[19px] sm:text-[22px] leading-[1.45] text-[#12140D]">
                {currentQuote.quote}
              </blockquote>

              <div className="pt-1">
                <p className="font-serif font-bold tracking-[0.16em] text-[12px] uppercase text-[#12140D]">
                  {currentQuote.publication}
                </p>
                <p className="text-[11px] text-[#615740] mt-0.5">
                  {currentQuote.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 6px carousel dots */}
        <div
          role="tablist"
          aria-label="Select press quote"
          className="mt-7 flex items-center justify-center gap-2.5"
        >
          {quotes.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.publication} (${idx + 1} / ${quotes.length})`}
                onClick={() => setActiveIndex(idx)}
                className="p-2 -m-2 cursor-pointer flex items-center justify-center"
              >
                <span
                  className={`block w-[6px] h-[6px] rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#12140D] scale-125'
                      : 'bg-[#BCA38E]/50 hover:bg-[#615740]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Hidden assistive labels */}
        <span className="sr-only">
          {copy.prevLabel} / {copy.nextLabel}
        </span>
      </div>
    </section>
  );
}
