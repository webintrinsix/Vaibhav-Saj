'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';

interface CarouselProps {
  ariaLabel: string;
  children: React.ReactNode;
  itemClassName?: string;
}

/**
 * Reusable touch + keyboard-accessible horizontal carousel with refined
 * antique-gold arrow controls.
 */
export const Carousel: React.FC<CarouselProps> = ({ ariaLabel, children }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (dir: 'prev' | 'next') => {
    const node = trackRef.current;
    if (!node) return;
    const step = Math.max(node.clientWidth * 0.78, 280);
    node.scrollBy({
      left: dir === 'prev' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      slide('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slide('prev');
    }
  };

  return (
    <div className="relative">
      {/* Desktop Prev / Next Controls */}
      <div className="hidden md:flex items-center justify-end gap-2.5 mb-6">
        <button
          type="button"
          onClick={() => slide('prev')}
          aria-label={`Previous ${ariaLabel}`}
          className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] hover:border-[#550000] transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={() => slide('next')}
          aria-label={`Next ${ariaLabel}`}
          className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] hover:border-[#550000] transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
        </button>
      </div>

      {/* Horizontal Snap Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-5 px-5 sm:mx-0 sm:px-0"
      >
        {children}
      </div>
    </div>
  );
};
