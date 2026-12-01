import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import type { WineCategory, WineItem, WineryCopy } from '../types/winery';
import { ArtisanalBottleArtwork, PREMIUM_EASE } from './HandDrawnProcessIcons';

interface WinesSectionProps {
  copy: WineryCopy['winesSection'];
  wines: WineItem[];
  reservedWineIds: string[];
  onToggleWineReserve: (wineId: string) => void;
}

export function WinesSection({
  copy,
  wines,
  reservedWineIds,
  onToggleWineReserve,
}: WinesSectionProps) {
  const [filter, setFilter] = useState<WineCategory>('all');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const filteredWines =
    filter === 'all' ? wines : wines.filter((w) => w.category === filter);

  const filterButtons: { key: WineCategory; label: string }[] = [
    { key: 'all', label: copy.filters.all },
    { key: 'red', label: copy.filters.red },
    { key: 'white-rose', label: copy.filters.whiteRose },
  ];

  return (
    <section
      id="wines"
      className="bg-[#F4F6F7] border-t border-[#BCA38E]/30 py-16 md:py-24"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-[540px]">
            <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#615740] mb-3">
              {copy.kicker}
            </p>
            <h2 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.12] text-[#12140D] mb-3">
              {copy.title}
            </h2>
            <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#615740]">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter cellar wines"
            className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#BCA38E]/50 rounded-[36px] self-start md:self-auto"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(btn.key)}
                  className={`px-3.5 py-2 text-[12px] font-medium rounded-[36px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#12140D] text-[#FFFFFF]'
                      : 'text-[#615740] hover:text-[#12140D]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Wine Grid (clean hairline panels, uniform aspect ratio) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredWines.map((wine, idx) => {
            const isReserved = reservedWineIds.includes(wine.id);
            const showPhoto = wine.image && !imgErrors[wine.id];

            return (
              <motion.article
                key={wine.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: PREMIUM_EASE,
                }}
                className="bg-[#FFFFFF] border border-[#BCA38E]/40 flex flex-col sm:flex-row items-stretch"
              >
                {/* Bottle Artwork / Studio Photo */}
                <div className="sm:w-[42%] aspect-[3/4] sm:aspect-auto sm:min-h-[300px] bg-[#ECE9C3]/30 shrink-0 overflow-hidden">
                  {showPhoto ? (
                    <img
                      src={wine.image}
                      alt={`${wine.name} ${wine.vintage} bottle`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [wine.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ArtisanalBottleArtwork
                      name={wine.name}
                      vintage={wine.vintage}
                      tone={wine.labelTone}
                    />
                  )}
                </div>

                {/* Tasting Notes & Cellar Reserve Control */}
                <div className="sm:w-[58%] p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#615740] mb-1.5 tabular-nums">
                      <span>
                        {wine.categoryLabel} · {wine.vintage}
                      </span>
                      <span className="font-semibold text-[14px] text-[#12140D]">
                        CHF {wine.priceChf}
                      </span>
                    </div>

                    <h3 className="font-serif text-[20px] font-bold leading-[1.2] text-[#12140D] mb-1">
                      {wine.name}
                    </h3>
                    <p className="text-[11px] text-[#615740] mb-4">
                      {wine.appellation} · {wine.alcohol}
                    </p>

                    <p className="text-[13px] leading-[1.55] text-[#12140D]/85 mb-4">
                      {wine.tastingNote}
                    </p>

                    <dl className="space-y-2 border-t border-[#BCA38E]/30 pt-3 text-[12px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#615740] shrink-0">{copy.agingLabel}</dt>
                        <dd className="text-[#12140D] text-right">{wine.aging}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#615740] shrink-0">{copy.soilLabel}</dt>
                        <dd className="text-[#12140D] text-right">{wine.soilNote}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#615740] shrink-0">{copy.tempLabel}</dt>
                        <dd className="text-[#12140D] tabular-nums text-right">
                          {wine.servingTemp}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#615740] shrink-0">{copy.pairingLabel}</dt>
                        <dd className="text-[#12140D] text-right">{wine.pairing}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleWineReserve(wine.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 h-[42px] px-4 rounded-[36px] text-[12px] font-medium transition-colors duration-150 cursor-pointer border ${
                      isReserved
                        ? 'bg-[#5B1E28] border-[#5B1E28] text-[#FFFFFF]'
                        : 'bg-transparent border-[#BCA38E] text-[#12140D] hover:border-[#12140D]'
                    }`}
                  >
                    {isReserved ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.addedPickup}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.addPickup}</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
