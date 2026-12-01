import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { ExperienceId, ExperienceItem, WineryCopy } from '../types/winery';
import { PREMIUM_EASE } from './HandDrawnProcessIcons';

interface ExperiencesSectionProps {
  copy: WineryCopy['experiencesSection'];
  experiences: ExperienceItem[];
  selectedExperienceId: ExperienceId;
  onSelectExperience: (id: ExperienceId) => void;
}

export function ExperiencesSection({
  copy,
  experiences,
  selectedExperienceId,
  onSelectExperience,
}: ExperiencesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="experiences"
      className="bg-[#FFFFFF] border-t border-[#BCA38E]/30 py-16 md:py-24"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: PREMIUM_EASE }}
          className="max-w-[560px] mb-12 md:mb-16"
        >
          <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#615740] mb-3">
            {copy.kicker}
          </p>
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.12] text-[#12140D] mb-3">
            {copy.title}
          </h2>
          <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#615740]">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Zig-Zag 2-Column Editorial Rows (avoids 3-equal-card horizontal row cliché) */}
        <div className="divide-y divide-[#BCA38E]/40 border-y border-[#BCA38E]/40">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            const isSelected = selectedExperienceId === exp.id;
            const hasImgError = imgErrors[exp.id];

            return (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.48,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: PREMIUM_EASE,
                }}
                className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
              >
                {/* Photography Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  } bg-[#ECE9C3]/40 overflow-hidden min-h-[250px]`}
                >
                  {!hasImgError ? (
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [exp.id]: true }))
                      }
                      className="w-full h-full lg:min-h-[340px] object-cover"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[260px] flex items-center justify-center p-8 text-center">
                      <span className="font-serif italic text-[18px] text-[#615740]">
                        {exp.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  } flex flex-col justify-between py-1`}
                >
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#615740] mb-3 tabular-nums">
                      <span>{exp.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.groupSize}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#5B1E28]">
                        CHF {exp.pricePerGuest} {copy.perGuest}
                      </span>
                    </div>

                    <h3 className="font-serif text-[24px] md:text-[26px] font-bold leading-[1.15] text-[#12140D] mb-3">
                      {exp.title}
                    </h3>

                    <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#12140D]/85 mb-5">
                      {exp.subtitle}
                    </p>

                    <ul className="space-y-2 mb-6 border-t border-[#BCA38E]/30 pt-4">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="text-[13px] leading-[1.5] text-[#615740] flex items-start gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#A2503B] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <motion.button
                      type="button"
                      onClick={() => onSelectExperience(exp.id)}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.14, ease: PREMIUM_EASE }}
                      className={`inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-[36px] text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#5B1E28] text-[#FFFFFF]'
                          : 'bg-[#000000] hover:bg-[#12140D] text-[#FFFFFF]'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4" aria-hidden="true" />}
                      <span>
                        {isSelected ? copy.selectedCta : exp.ctaLabel}
                      </span>
                    </motion.button>

                    <span className="text-[12px] text-[#615740]">
                      {exp.includes}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
