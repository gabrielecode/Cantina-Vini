import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/wineryContent';
import type { WineryCopy } from '../types/winery';
import { PREMIUM_EASE } from './HandDrawnProcessIcons';

interface HeroCollageProps {
  copy: WineryCopy['hero'];
  onBookClick: () => void;
  onExploreWinesClick: () => void;
}

export function HeroCollage({
  copy,
  onBookClick,
  onExploreWinesClick,
}: HeroCollageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxMain = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 28]);
  const parallaxLeft = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -22]);
  const parallaxRight = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 18]);

  const markError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Cream-to-White Wash Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(122deg, #FFFFFF 22%, rgba(236, 233, 195, 0.45) 60%, #ECE9C3 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 w-[62%] h-full animate-ambient-cream"
        style={{
          background:
            'radial-gradient(ellipse at 72% 45%, rgba(236, 233, 195, 0.85) 0%, rgba(236, 233, 195, 0) 70%)',
        }}
      />

      <div className="relative max-w-[1000px] mx-auto px-6 md:px-10 pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column (~38% / 5 cols on lg for crisp headline breathing room) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.6,
              ease: PREMIUM_EASE,
            }}
            className="lg:col-span-5 text-left"
          >
            <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#615740] mb-4">
              {copy.regionLabel}
            </p>

            <h1 className="font-serif text-[32px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.08] text-[#12140D] mb-5">
              {copy.headline}
            </h1>

            <p className="text-[15px] leading-[1.6] text-[#12140D]/85 mb-6 max-w-[40ch]">
              {copy.subheadline}
            </p>

            {/* Small italic serif quote + olive-brown attribution */}
            <motion.blockquote
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: PREMIUM_EASE,
              }}
              className="mb-8 max-w-[38ch]"
            >
              <p className="font-serif italic text-[13px] leading-[1.55] text-[#12140D]">
                {copy.quote}
              </p>
              <footer className="mt-1.5 text-[11px] text-[#615740]">
                {copy.quoteAttribution}
              </footer>
            </motion.blockquote>

            {/* Primary Black Pill CTA + Secondary Editorial Link */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.22,
                ease: PREMIUM_EASE,
              }}
              className="flex flex-wrap items-center gap-5"
            >
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.16, ease: PREMIUM_EASE }}
                className="inline-flex items-center justify-center bg-[#000000] hover:bg-[#12140D] text-[#FFFFFF] text-[14px] font-medium h-[54px] px-8 rounded-[36px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
              >
                {copy.cta}
              </motion.button>

              <button
                type="button"
                onClick={onExploreWinesClick}
                className="editorial-link text-[13px] font-medium text-[#12140D] hover:text-[#5B1E28] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.secondaryLink}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column (~62% / 7 cols): Overlapping Photographic Collage */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[450px] lg:min-h-[490px] lg:-mr-14">
            {/* Primary wide Mendrisiotto vineyard panorama */}
            <motion.div
              style={{ y: parallaxMain }}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.7,
                ease: PREMIUM_EASE,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.012 }}
              className="relative z-10 w-[86%] ml-auto aspect-[16/10] bg-[#ECE9C3] overflow-hidden"
            >
              {!imgErrors.hero ? (
                <img
                  src={IMAGES.heroVineyard}
                  alt="Terraced Merlot vineyards in Mendrisiotto, Ticino at golden hour"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => markError('hero')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#615740] font-serif italic text-sm">
                  Mendrisiotto Terraces
                </div>
              )}
            </motion.div>

            {/* Lower-left overlapping vertical Merlot glass pour */}
            <motion.div
              style={{ y: parallaxLeft }}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: PREMIUM_EASE,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
              className="relative z-20 -mt-16 sm:-mt-24 w-[43%] sm:w-[40%] aspect-[3/4] bg-[#F4F6F7] -rotate-2 overflow-hidden border border-[#FFFFFF]"
            >
              {!imgErrors.pour ? (
                <img
                  src={IMAGES.merlotPour}
                  alt="Ticino Merlot poured into a crystal glass beside vineyard leaves"
                  referrerPolicy="no-referrer"
                  onError={() => markError('pour')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#615740] font-serif italic text-xs">
                  Merlot Pour
                </div>
              )}
            </motion.div>

            {/* Lower-center/right overlapping cellar barrels */}
            <motion.div
              style={{ y: parallaxRight }}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.22,
                ease: PREMIUM_EASE,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
              className="absolute right-12 sm:right-20 bottom-2 sm:bottom-0 z-20 w-[34%] sm:w-[31%] aspect-[3/4] bg-[#12140D] rotate-[1.5deg] overflow-hidden border border-[#FFFFFF]"
            >
              {!imgErrors.cellar ? (
                <img
                  src={IMAGES.cellarBarrels}
                  alt="French oak barriques inside the 1894 stone cantina"
                  referrerPolicy="no-referrer"
                  onError={() => markError('cellar')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#ECE9C3] font-serif italic text-xs">
                  1894 Stone Cantina
                </div>
              )}
            </motion.div>

            {/* Far-right overlapping Riserva bottle crop */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: PREMIUM_EASE,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
              className="hidden sm:block absolute right-0 top-[44%] z-30 w-[24%] aspect-[3/4] bg-[#F4F6F7] rotate-[2.5deg] overflow-hidden border border-[#FFFFFF]"
            >
              {!imgErrors.bottle ? (
                <img
                  src={IMAGES.wineRiserva}
                  alt="Valmara Merlot Riserva bottle on limestone"
                  referrerPolicy="no-referrer"
                  onError={() => markError('bottle')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#615740] font-serif italic text-xs">
                  Riserva 2020
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
