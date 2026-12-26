'use client';

import React from 'react';
import { ArrowRight, ChevronDown } from './Icons';
import { SafeImage } from './Ornaments';

interface HeroProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
}

const PETALS = [
  { left: '12%', size: 9, duration: '15s', delay: '0s' },
  { left: '28%', size: 7, duration: '19s', delay: '3.5s' },
  { left: '48%', size: 10, duration: '17s', delay: '6s' },
  { left: '72%', size: 8, duration: '21s', delay: '2s' },
  { left: '86%', size: 9, duration: '18s', delay: '8s' },
];

/**
 * Full-bleed cinematic Hero featuring a Maharashtrian bride in a yellow Paithani
 * saree with temple lamps and marigolds, Ken-Burns slow zoom, subtle CSS-only
 * marigold petals, and left-aligned regal copy.
 */
export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreCollection }) => {
  return (
    <section
      id="top"
      aria-label="Wedding Season Featured Collection"
      className="relative w-full min-h-[84vh] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#290000]"
    >
      {/* Full-bleed cinematic editorial photography with Ken-Burns zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <SafeImage
          imageKey="heroBride"
          width={1920}
          height={1080}
          priority
          className="w-full h-full object-cover animate-ken-burns"
        />

        {/* Measured directional scrim guaranteeing WCAG AA+ legibility on the left while leaving the bride luminous on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#240000]/92 via-[#330000]/68 to-[#240000]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#240000]/75 via-transparent to-[#240000]/25"
        />
      </div>

      {/* Subtle CSS-only floating marigold petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className="marigold-petal"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.45}px`,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
          />
        ))}
      </div>

      {/* Foreground Left Editorial Content */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="max-w-xl">
          {/* Small-caps bilingual label */}
          <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#DFB458] font-medium">
            <span>Wedding Season</span>
            <span aria-hidden="true" className="w-1 h-1 rotate-45 bg-[#DFB458]" />
            <span className="font-marathi normal-case tracking-[0.08em] text-sm">लग्नसराई</span>
          </p>

          {/* Hairline gold accent rule */}
          <div className="mt-4 w-16 h-px bg-[#DFB458]/55" aria-hidden="true" />

          {/* Big Playfair Display Headline */}
          <h1 className="mt-6 font-serif-display text-5xl sm:text-6xl lg:text-[4.5rem] font-normal leading-[1.08] tracking-[0.02em] text-gold-shimmer">
            Vaibhavi Saj
          </h1>

          {/* Subtitle & Wedding Season Offer */}
          <p className="mt-5 font-serif-display text-2xl sm:text-3xl text-[#F8F7F4] font-normal tracking-wide leading-snug">
            Buy Any 3, Get Extra 10% OFF
          </p>
          <p className="mt-3 text-sm sm:text-[15px] text-[#F8F7F4]/82 max-w-md leading-relaxed font-light">
            Heirloom Maharashtrian silhouettes in antique gold and moonlit silver plating—crafted
            for sacred wedding mornings, Paithani drapes, and cherished family celebrations.
          </p>

          {/* Primary CTA (maroon with gold outline, gently curved) + Ghost Link */}
          <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={onShopNow}
              className="btn-royal-sweep inline-flex items-center justify-center rounded-lg bg-[#750D0D] hover:bg-[#550000] text-[#F8F7F4] border border-[#DFB458]/80 px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium shadow-[0_10px_28px_rgba(51,0,0,0.45)] transition-all duration-400 min-h-[46px] cursor-pointer"
            >
              Shop Now
            </button>

            <button
              type="button"
              onClick={onExploreCollection}
              className="group inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.16em] text-[#F8F7F4] hover:text-[#DFB458] transition-colors py-2 min-h-[44px] cursor-pointer"
            >
              <span className="border-b border-[#DFB458]/50 group-hover:border-[#DFB458] pb-0.5 transition-colors">
                Explore the Collection
              </span>
              <ArrowRight
                className="w-4 h-4 text-[#DFB458] transition-transform duration-300 group-hover:translate-x-1.5"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Tiny quiet scroll indicator at bottom */}
      <a
        href="#shop-by-adornment"
        aria-label="Scroll to Shop by Adornment"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#DFB458]/80 hover:text-[#F8F7F4] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <ChevronDown className="w-4 h-4 opacity-80" strokeWidth={1.4} />
      </a>
    </section>
  );
};
