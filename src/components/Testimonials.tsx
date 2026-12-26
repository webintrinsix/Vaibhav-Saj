'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from './Icons';
import { TESTIMONIALS } from '../data/storeData';
import { GoldDivider, ScrollReveal } from './Ornaments';

/**
 * Calm, centred Testimonials carousel with large soft-gold serif quote marks,
 * 5 gold stars, clearly labelled "Sample review", and gentle auto-play that
 * pauses on hover.
 */
export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[active];

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#F8F7F4] py-20 sm:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <ScrollReveal>
          <p className="font-marathi text-sm text-[#635558]">प्रेमळ अभिप्राय · Patron Words</p>
          <h2
            id="testimonials-heading"
            className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-normal text-[#550000]"
          >
            Cherished by Brides & Families
          </h2>

          {/* Large soft-gold serif quote mark */}
          <div
            aria-hidden="true"
            className="mt-8 font-serif-display text-7xl sm:text-8xl leading-none text-[#DFB458] select-none"
          >
            &ldquo;
          </div>

          {/* 5 Gold Stars + Sample review label */}
          <div className="flex items-center justify-center gap-1 -mt-4" aria-label="5 out of 5 stars">
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-[#B98423] text-[#B98423]"
                strokeWidth={1.3}
              />
            ))}
          </div>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#635558]">
            {current.label} · {current.occasion}
          </p>

          {/* Quote Body */}
          <blockquote
            key={current.id}
            className="mt-5 font-serif-display italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#241A1C] leading-relaxed min-h-[120px] flex items-center justify-center transition-opacity duration-500"
          >
            “{current.quote}”
          </blockquote>

          {/* Attribution */}
          <div className="mt-6">
            <p className="text-sm font-medium tracking-[0.08em] text-[#550000]">
              {current.author}
            </p>
            <p className="text-xs text-[#635558] mt-0.5">{current.city}</p>
          </div>

          {/* Calm Manual Controls & Indicators */}
          <div className="mt-9 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() =>
                setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous review"
              className="w-10 h-10 rounded-full border border-[#B98423]/40 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === active}
                  aria-label={`View review ${idx + 1} by ${item.author}`}
                  onClick={() => setActive(idx)}
                  className={`h-1.5 rounded-full transition-all duration-400 cursor-pointer ${
                    idx === active
                      ? 'w-7 bg-[#550000]'
                      : 'w-2 bg-[#B98423]/35 hover:bg-[#B98423]/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next review"
              className="w-10 h-10 rounded-full border border-[#B98423]/40 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <GoldDivider className="mt-14" />
        </ScrollReveal>
      </div>
    </section>
  );
};
