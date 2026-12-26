'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';
import { ANNOUNCEMENTS, BRAND_CONFIG } from '../data/storeData';

/**
 * Slim top announcement bar in the logo-extracted royal burgundy primary colour
 * with soft-gold text, thin-gold social icons on the left, and an auto-rotating
 * message carousel with manual arrow controls.
 */
export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  return (
    <div
      className="relative z-40 bg-[#550000] text-[#DFB458] border-b border-[#DFB458]/20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-3">
        {/* Left: Thin gold-line social icons (hidden on narrow mobile to preserve room) */}
        <div className="hidden md:flex items-center gap-3.5 shrink-0" aria-label="Social Media">
          <a
            href="#instagram-section"
            aria-label={`Instagram ${BRAND_CONFIG.instagramHandle}`}
            className="text-[#DFB458]/85 hover:text-[#F8F7F4] transition-colors p-1"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="#instagram-section"
            aria-label="Facebook"
            className="text-[#DFB458]/85 hover:text-[#F8F7F4] transition-colors p-1"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" />
            </svg>
          </a>
          <a
            href="#instagram-section"
            aria-label="YouTube"
            className="text-[#DFB458]/85 hover:text-[#F8F7F4] transition-colors p-1"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <polygon points="10,9 15.5,12 10,15" />
            </svg>
          </a>
          <a
            href="#instagram-section"
            aria-label="Pinterest"
            className="text-[#DFB458]/85 hover:text-[#F8F7F4] transition-colors p-1"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9.5" />
              <path d="M9.5 19l1.8-6.8m0 0a3 3 0 1 1 4.2 1.2c-1 .7-2.6.5-3.4-.3" />
            </svg>
          </a>
        </div>

        {/* Center: Auto-rotating message carousel with subtle arrows */}
        <div
          className="flex-1 flex items-center justify-center gap-2 sm:gap-4 min-w-0"
          role="region"
          aria-roledescription="carousel"
          aria-label="Store announcements"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous announcement"
            className="p-1 text-[#DFB458]/75 hover:text-[#F8F7F4] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>

          <p
            key={ANNOUNCEMENTS[index].id}
            className="text-[11px] sm:text-xs tracking-[0.06em] text-[#F8F7F4]/95 truncate text-center font-normal"
          >
            {ANNOUNCEMENTS[index].text}
          </p>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next announcement"
            className="p-1 text-[#DFB458]/75 hover:text-[#F8F7F4] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Right spacer for optical balance on desktop */}
        <div className="hidden md:flex items-center justify-end w-[112px] shrink-0">
          <span className="font-marathi text-[11px] tracking-wider text-[#DFB458]/80">
            {BRAND_CONFIG.marathiName}
          </span>
        </div>
      </div>
    </div>
  );
};
