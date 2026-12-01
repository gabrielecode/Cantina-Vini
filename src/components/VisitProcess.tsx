import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { WineryCopy } from '../types/winery';
import {
  HandDrawnStepIcon,
  PREMIUM_EASE,
  SketchyConnectorArrow,
} from './HandDrawnProcessIcons';

interface VisitProcessProps {
  copy: WineryCopy['process'];
}

export function VisitProcess({ copy }: VisitProcessProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#F4F6F7] py-16 md:py-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: PREMIUM_EASE }}
          className="max-w-[540px] mx-auto mb-12 md:mb-16"
        >
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.12] text-[#12140D] mb-3">
            {copy.title}
          </h2>
          <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#615740]">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-3">
          {copy.steps.map((step, index) => (
            <React.Fragment key={step.title}>
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.42,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: PREMIUM_EASE,
                }}
                className="flex-1 max-w-[210px] flex flex-col items-center text-center"
              >
                <div className="mb-4">
                  <HandDrawnStepIcon stepIndex={index} />
                </div>
                <h3 className="font-serif text-[16px] font-semibold leading-[1.25] text-[#12140D] mb-2">
                  {step.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[#615740]">
                  {step.caption}
                </p>
              </motion.div>

              {index < copy.steps.length - 1 && (
                <div className="md:pt-5 flex items-center justify-center">
                  <SketchyConnectorArrow />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
