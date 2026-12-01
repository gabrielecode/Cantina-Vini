import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ParcelItem, WineryCopy } from '../types/winery';
import { PREMIUM_EASE, TerroirElevationSvg } from './HandDrawnProcessIcons';

interface TerroirExplorerProps {
  copy: WineryCopy['terroir'];
  parcels: ParcelItem[];
}

export function TerroirExplorer({ copy, parcels }: TerroirExplorerProps) {
  const [selectedId, setSelectedId] = useState(parcels[0]?.id ?? 'ronco-alto');
  const prefersReducedMotion = useReducedMotion();

  const activeParcel = parcels.find((p) => p.id === selectedId) ?? parcels[0];

  return (
    <section
      id="terroir"
      className="bg-[#FFFFFF] border-t border-[#BCA38E]/30 py-16 md:py-24"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro & Parcel Selector */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#615740] mb-3">
              {copy.kicker}
            </p>
            <h2 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.12] text-[#12140D] mb-4">
              {copy.title}
            </h2>
            <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#615740] mb-7">
              {copy.subtitle}
            </p>

            {/* Interactive Parcel Tabs */}
            <div
              role="tablist"
              aria-label="Mendrisiotto vineyard parcels"
              className="flex flex-col border-t border-[#BCA38E]/45"
            >
              {parcels.map((parcel) => {
                const isSelected = parcel.id === activeParcel.id;
                return (
                  <button
                    key={parcel.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(parcel.id)}
                    className={`w-full text-left py-3.5 px-3 border-b border-[#BCA38E]/45 flex items-baseline justify-between gap-4 transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#ECE9C3]/45 text-[#12140D]'
                        : 'hover:bg-[#F4F6F7] text-[#615740]'
                    }`}
                  >
                    <span className="font-serif text-[17px] font-semibold text-[#12140D]">
                      {parcel.name}
                    </span>
                    <span className="text-[12px] tabular-nums whitespace-nowrap shrink-0">
                      {parcel.altitude} · {parcel.slope}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Animated Topographic Profile & Parcel Telemetry */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <TerroirElevationSvg
              elevationRatio={activeParcel.elevationRatio}
              parcelName={activeParcel.name}
              altitude={activeParcel.altitude}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeParcel.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.35,
                  ease: PREMIUM_EASE,
                }}
                className="bg-[#F4F6F7] p-6 md:p-7 border border-[#BCA38E]/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-serif text-[21px] font-bold text-[#12140D]">
                    {activeParcel.name}
                  </h3>
                  <span className="text-[12px] font-medium text-[#5B1E28]">
                    {activeParcel.grapeFocus}
                  </span>
                </div>

                <p className="text-[14px] leading-[1.6] text-[#12140D]/85 mb-6">
                  {activeParcel.story}
                </p>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#BCA38E]/40">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.05em] text-[#615740]">
                      {copy.metrics.altitude}
                    </dt>
                    <dd className="text-[14px] font-semibold tabular-nums text-[#12140D] mt-0.5">
                      {activeParcel.altitude}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.05em] text-[#615740]">
                      {copy.metrics.yield}
                    </dt>
                    <dd className="text-[14px] font-semibold tabular-nums text-[#12140D] mt-0.5">
                      {activeParcel.yield}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.05em] text-[#615740]">
                      {copy.metrics.aging}
                    </dt>
                    <dd className="text-[13px] font-medium text-[#12140D] mt-0.5">
                      {activeParcel.aging}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.05em] text-[#615740]">
                      {copy.metrics.soil}
                    </dt>
                    <dd className="text-[13px] font-medium text-[#12140D] mt-0.5">
                      {activeParcel.soil}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
