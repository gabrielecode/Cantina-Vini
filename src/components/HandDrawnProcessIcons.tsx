import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const PREMIUM_EASE = [0.4, 0, 0.2, 1] as const;

export function HandDrawnStepIcon({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      // Dry-stone wall & grapevine leaf
      return (
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="w-14 h-14 text-[#12140D]"
        >
          <path
            d="M10 51c12-1 38-2 52 0M11 58c15-1 35 1 50-1M16 44c9 0 29-1 40 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M23 44v7M39 44v7M30 51v7M46 51v6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M35 43c0-10 1-20 4-27m-3 14c-6-4-11-3-13 2 4 3 9 2 13-2Zm3-6c6-5 12-4 14 1-5 3-10 2-14-1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="23" r="1.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="32" cy="21" r="1.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="30" cy="26" r="1.8" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 1:
      // Historic oak barrique & cellar arch
      return (
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="w-14 h-14 text-[#12140D]"
        >
          <path
            d="M17 24c11-4 27-4 38 0M17 48c11 4 27 4 38 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M17 24c-4 7-4 17 0 24M55 24c4 7 4 17 0 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M25 22c-2 9-2 19 0 28M47 22c2 9 2 19 0 28M16 32h40M16 40h40"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="36" cy="36" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 2:
      // Two crystal wine glasses & alpine cheese wedge
      return (
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="w-14 h-14 text-[#12140D]"
        >
          <path
            d="M20 17h13c1 9-1 16-6.5 16S19 26 20 17Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 33v18M21 51h11M20.5 24.5c3.5 1.2 8.5-.8 12 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M39 20h12c1 8-1 14-6 14s-7-6-6-14Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M45 34v17M40 51h10M39.5 26.5c3 .9 7.5-.7 11 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      // Two bottles in wooden cellar carry crate
      return (
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="w-14 h-14 text-[#12140D]"
        >
          <path
            d="M16 39h40v16H16V39ZM16 46h40"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M26 39V27l2.5-4v-6h4v6l2.5 4v12M39 39V25l2.5-4v-6h4v6l2.5 4v14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28.5 17h4M41.5 15h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function SketchyConnectorArrow() {
  return (
    <svg
      viewBox="0 0 64 20"
      fill="none"
      aria-hidden="true"
      className="hidden md:block w-12 h-5 text-[#615740] shrink-0"
    >
      <path
        d="M3 11c14-4 36-3 54 0"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M51 6.5c2.5 2 4.5 3.5 6.5 4.5-2.2 1.4-4.2 3-6.2 4.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArtisanalBottleArtwork({
  name,
  vintage,
  tone,
}: {
  name: string;
  vintage: string;
  tone: 'burgundy' | 'olive' | 'terracotta' | 'rose';
}) {
  const glassFill = tone === 'rose' ? '#E9D3CD' : '#23261E';
  const liquidFill = tone === 'rose' ? '#C97B74' : '#3C141B';
  const sealFill = tone === 'terracotta' ? '#A2503B' : '#5B1E28';

  return (
    <div className="w-full h-full bg-[#ECE9C3]/35 flex items-center justify-center p-6 select-none">
      <svg
        viewBox="0 0 180 260"
        fill="none"
        role="img"
        aria-label={`${name} ${vintage} bottle illustration`}
        className="w-full max-w-[155px] h-auto"
      >
        {/* Travertine plinth */}
        <rect x="22" y="232" width="136" height="14" fill="#DFD8C8" />
        <line x1="22" y1="232" x2="158" y2="232" stroke="#BCA38E" strokeWidth="1" />

        {/* Bottle silhouette */}
        <path
          d="M78 24h24v34c0 12 18 18 18 34v136c0 2.5-2 4-4 4H64c-2 0-4-1.5-4-4V92c0-16 18-22 18-34V24Z"
          fill={glassFill}
        />
        {tone === 'rose' && (
          <path
            d="M62 104h56v122c0 2-1.5 3-3 3H65c-1.5 0-3-1-3-3V104Z"
            fill={liquidFill}
            opacity="0.45"
          />
        )}
        {/* Capsule */}
        <rect x="77" y="22" width="26" height="24" fill={sealFill} />
        <line x1="77" y1="46" x2="103" y2="46" stroke="#ECE9C3" strokeWidth="0.8" />

        {/* Cotton-paper label */}
        <rect
          x="66"
          y="114"
          width="48"
          height="78"
          fill="#FAF8F0"
          stroke="#BCA38E"
          strokeWidth="0.8"
        />
        {/* Minimalist crest */}
        <circle cx="90" cy="130" r="6" stroke={sealFill} strokeWidth="1" />
        <path d="M87 130h6M90 127v6" stroke={sealFill} strokeWidth="0.9" />
        {/* Label typography */}
        <text
          x="90"
          y="150"
          textAnchor="middle"
          fill="#12140D"
          fontSize="7.5"
          fontFamily="Playfair Display, Georgia, serif"
          fontWeight="700"
        >
          {name.split(' ').slice(0, 2).join(' ')}
        </text>
        <text
          x="90"
          y="163"
          textAnchor="middle"
          fill="#615740"
          fontSize="6"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.8"
        >
          TICINO DOC
        </text>
        <text
          x="90"
          y="179"
          textAnchor="middle"
          fill={sealFill}
          fontSize="7"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          {vintage}
        </text>
      </svg>
    </div>
  );
}

export function TerroirElevationSvg({
  elevationRatio,
  parcelName,
  altitude,
}: {
  elevationRatio: number;
  parcelName: string;
  altitude: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const markerX = 70 + elevationRatio * 220;
  const markerY = 175 - elevationRatio * 105;

  return (
    <div className="relative w-full h-full min-h-[240px] bg-[#FFFFFF] border border-[#BCA38E]/50 p-6 flex flex-col justify-between">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#615740]">
          Monte Generoso · Breggia Slope
        </span>
        <span className="text-xs font-medium tabular-nums text-[#5B1E28]">
          {altitude}
        </span>
      </div>

      <svg
        viewBox="0 0 360 200"
        fill="none"
        role="img"
        aria-label={`Elevation profile showing ${parcelName} at ${altitude}`}
        className="w-full h-auto my-2"
      >
        {/* Background elevation contours */}
        <path
          d="M12 184C72 178 128 164 188 136C245 109 296 72 348 48"
          stroke="#BCA38E"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M12 192C85 186 150 176 218 148C272 126 312 96 348 78"
          stroke="#ECE9C3"
          strokeWidth="2"
        />
        {/* Limestone terrace slope profile */}
        <path
          d="M12 182L78 172L134 148L192 126L252 94L312 64L348 52"
          stroke="#12140D"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dry-stone terrace ticks */}
        <path
          d="M78 172v10M134 148v10M192 126v10M252 94v10M312 64v10"
          stroke="#615740"
          strokeWidth="1.1"
        />
        {/* Animated parcel position indicator */}
        <motion.g
          animate={{ x: markerX, y: markerY }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.5, ease: PREMIUM_EASE }
          }
        >
          <circle cx="0" cy="0" r="14" fill="#ECE9C3" opacity="0.65" />
          <circle cx="0" cy="0" r="5" fill="#5B1E28" />
          <line x1="0" y1="5" x2="0" y2="28" stroke="#5B1E28" strokeWidth="1" strokeDasharray="2 2" />
        </motion.g>
      </svg>

      <div className="flex items-center justify-between text-[11px] text-[#615740] border-t border-[#BCA38E]/40 pt-3">
        <span>260m Valley Bench</span>
        <span>320m Middle Chalk</span>
        <span>390m Ronco Crest</span>
      </div>
    </div>
  );
}
