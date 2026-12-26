'use client';

import React, { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../data/storeData';
import { PaisleyCorner } from './Ornaments';

/**
 * Full-screen Royal Maroon (#550000) loading page featuring:
 * - The exact uploaded Vaibhai Saj medallion logo
 * - "Vaibhavi" as the grand display heading
 * - "saj" tucked elegantly at the bottom-right corner of the heading lockup
 * Respects prefers-reduced-motion by skipping the curtain immediately.
 */
export const LoadingScreen: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('gone');
      return;
    }
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 1350);
    const doneTimer = window.setTimeout(() => setPhase('gone'), 1950);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      role="status"
      aria-label="Loading Vaibhavi Saj"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#550000] text-[#F8F7F4] transition-opacity duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle 5% paisley filigree in screen corners */}
      <PaisleyCorner position="top-left" tone="gold" />
      <PaisleyCorner position="top-right" tone="gold" />
      <PaisleyCorner position="bottom-left" tone="gold" />
      <PaisleyCorner position="bottom-right" tone="gold" />

      {/* Hairline gold inner viewport frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-xl border border-[#DFB458]/28"
      />

      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Exact uploaded medallion logo framed with generous clear space */}
        <div className="mehrab-arch border border-[#DFB458]/45 p-2.5 bg-[#330000]/70 shadow-[0_18px_45px_rgba(51,0,0,0.55)] mb-8">
          <img
            src={BRAND_CONFIG.logoUrl}
            alt={BRAND_CONFIG.name}
            width={120}
            height={96}
            className="w-24 sm:w-28 h-auto object-contain rounded-md block"
          />
        </div>

        {/* Typographic Hero Lockup: "Vaibhavi" as grand heading with "saj" tucked cleanly in the right corner */}
        <div className="relative inline-flex flex-col items-end">
          <h1 className="font-serif-display text-6xl sm:text-7xl md:text-8xl font-normal tracking-[0.04em] leading-none text-gold-shimmer pr-2 sm:pr-4">
            Vaibhavi
          </h1>

          {/* "saj" positioned on the right corner beneath the heading */}
          <div className="mt-1 sm:mt-2 flex items-center gap-3 self-end pr-1">
            <span
              aria-hidden="true"
              className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent to-[#DFB458]/75"
            />
            <span className="font-serif-display italic text-2xl sm:text-3xl md:text-4xl tracking-[0.14em] text-[#DFB458] leading-none">
              saj
            </span>
          </div>
        </div>

        {/* Quiet subtitle & hairline gold reveal */}
        <p className="mt-8 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#F8F7F4]/72">
          Traditional Maharashtrian Heritage Jewellery
        </p>

        {/* Subtle gold loading hairline */}
        <div
          aria-hidden="true"
          className="mt-6 w-36 h-px bg-[#DFB458]/20 overflow-hidden relative"
        >
          <span className="block h-full w-full bg-[#DFB458] origin-left animate-[scaleX_1.3s_cubic-bezier(0.22,1,0.36,1)_forwards]" />
        </div>
      </div>
    </div>
  );
};
