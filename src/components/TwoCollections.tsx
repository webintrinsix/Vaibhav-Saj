'use client';

import React, { useState } from 'react';
import { ArrowRight } from './Icons';
import { SafeImage, ScrollReveal } from './Ornaments';

interface TwoCollectionsProps {
  onSelectCollection: (finish: 'gold-plated' | 'silver-plated') => void;
}

/**
 * Split-screen showcase contrasting the Gold-Plated (सुवर्ण संग्रह) and
 * Silver-Plated (रजत संग्रह) collections. Panels expand gracefully on hover.
 */
export const TwoCollections: React.FC<TwoCollectionsProps> = ({ onSelectCollection }) => {
  const [hovered, setHovered] = useState<'gold' | 'silver' | null>(null);

  return (
    <section
      id="collections"
      aria-label="Gold-Plated and Silver-Plated Collections"
      className="bg-[#F0EFEA] py-16 sm:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
            <p className="font-marathi text-sm text-[#635558]">दोन पारंपरिक रूपे</p>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#550000]">
              The Two Collections
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-[520px] lg:min-h-[600px]">
          {/* LEFT PANEL: Gold-Plated Collection */}
          <article
            onMouseEnter={() => setHovered('gold')}
            onMouseLeave={() => setHovered(null)}
            className={`group relative overflow-hidden rounded-xl border border-[#B98423]/40 flex flex-col justify-end min-h-[440px] lg:min-h-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered === 'gold'
                ? 'lg:flex-[1.18]'
                : hovered === 'silver'
                ? 'lg:flex-[0.88]'
                : 'lg:flex-1'
            }`}
          >
            <SafeImage
              imageKey="goldCollection"
              width={900}
              height={1100}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            {/* Warm antique amber-burgundy scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#2E0000]/90 via-[#4A0808]/38 to-transparent"
            />
            {/* Subtle inner gold hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-lg border border-[#DFB458]/35 transition-colors duration-500 group-hover:border-[#DFB458]/70"
            />

            <div className="relative z-10 p-8 sm:p-11 lg:p-12">
              <p className="font-marathi text-base sm:text-lg text-[#DFB458] tracking-wide">
                सुवर्ण संग्रह
              </p>
              <h3 className="mt-1.5 font-serif-display text-3xl sm:text-4xl text-[#F8F7F4] font-normal tracking-wide">
                Gold-Plated Collection
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#F8F7F4]/85 font-light max-w-sm">
                Heirloom warmth, in radiant gold
              </p>

              <button
                type="button"
                onClick={() => onSelectCollection('gold-plated')}
                className="btn-royal-sweep mt-7 inline-flex items-center gap-2.5 rounded-md bg-[#550000]/90 hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/75 px-7 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 min-h-[44px] cursor-pointer"
              >
                <span>Explore</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#DFB458] transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </article>

          {/* RIGHT PANEL: Silver-Plated Collection */}
          <article
            onMouseEnter={() => setHovered('silver')}
            onMouseLeave={() => setHovered(null)}
            className={`group relative overflow-hidden rounded-xl border border-[#B98423]/40 flex flex-col justify-end min-h-[440px] lg:min-h-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered === 'silver'
                ? 'lg:flex-[1.18]'
                : hovered === 'gold'
                ? 'lg:flex-[0.88]'
                : 'lg:flex-1'
            }`}
          >
            <SafeImage
              imageKey="silverCollection"
              width={900}
              height={1100}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            {/* Cool moonlit charcoal-wine scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1F181C]/90 via-[#2E2226]/36 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-lg border border-[#F8F7F4]/30 transition-colors duration-500 group-hover:border-[#DFB458]/65"
            />

            <div className="relative z-10 p-8 sm:p-11 lg:p-12">
              <p className="font-marathi text-base sm:text-lg text-[#DFB458] tracking-wide">
                रजत संग्रह
              </p>
              <h3 className="mt-1.5 font-serif-display text-3xl sm:text-4xl text-[#F8F7F4] font-normal tracking-wide">
                Silver-Plated Collection
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#F8F7F4]/85 font-light max-w-sm">
                Quiet grace, in soft silver
              </p>

              <button
                type="button"
                onClick={() => onSelectCollection('silver-plated')}
                className="btn-royal-sweep mt-7 inline-flex items-center gap-2.5 rounded-md bg-[#330000]/85 hover:bg-[#550000] text-[#F8F7F4] border border-[#F8F7F4]/60 hover:border-[#DFB458]/80 px-7 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 min-h-[44px] cursor-pointer"
              >
                <span>Explore</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#DFB458] transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
