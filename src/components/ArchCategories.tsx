'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';
import { ARCH_CATEGORIES, ArchCategory } from '../data/storeData';
import { GoldDivider, SafeImage, ScrollReveal } from './Ornaments';

interface ArchCategoriesProps {
  onSelectCategory: (category: ArchCategory) => void;
}

/**
 * "Shop by Adornment" — Horizontal, draggable row of Peshwai pointed-arch
 * (mehrab) cards. Shows 6 visible on desktop with arrow buttons, and snap-scroll
 * with a peek of the next card on mobile.
 */
export const ArchCategories: React.FC<ArchCategoriesProps> = ({ onSelectCategory }) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0, moved: false });

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 260);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - dragStartRef.current.x) * 1.25;
    if (Math.abs(walk) > 6) {
      dragStartRef.current.moved = true;
    }
    scrollerRef.current.scrollLeft = dragStartRef.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByAmount('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByAmount('left');
    }
  };

  return (
    <section
      id="shop-by-adornment"
      aria-labelledby="arch-categories-heading"
      className="relative py-16 sm:py-24 bg-[#F8F7F4]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="font-marathi text-sm text-[#635558] tracking-wide">
                पारंपरिक अलंकार · Traditional Silhouettes
              </p>
              <h2
                id="arch-categories-heading"
                className="mt-1.5 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#550000] tracking-wide"
              >
                Shop by Adornment
              </h2>
            </div>

            {/* Desktop Arrow Controls */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="Scroll categories left"
                className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] hover:border-[#550000] transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll categories right"
                className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] hover:border-[#550000] transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Horizontal Draggable Arch Row: 6 visible on desktop, snap-scroll peek on mobile */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Shop by Adornment Categories"
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 pt-2 -mx-5 px-5 sm:mx-0 sm:px-0 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {ARCH_CATEGORIES.map((category, idx) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                if (dragStartRef.current.moved) return;
                onSelectCategory(category);
              }}
              className="group snap-start shrink-0 w-[42vw] max-w-[175px] sm:w-[27vw] md:w-[21vw] lg:w-[calc((100%-120px)/6)] min-w-[144px] text-center focus-visible:outline-none cursor-pointer"
            >
              <ScrollReveal delayIndex={idx % 6}>
                {/* Pointed-Arch Frame: lifts 6px, image zooms slowly, antique-gold border glows softly */}
                <div className="relative mehrab-arch p-1.5 border border-[#B98423]/50 bg-[#FCFBFA] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:border-[#B98423] group-hover:shadow-[0_14px_28px_rgba(185,132,35,0.18)]">
                  <div className="mehrab-arch overflow-hidden aspect-[4/5] bg-[#F0EFEA]">
                    <SafeImage
                      imageKey={category.imageKey}
                      width={320}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* English small-caps label + smaller Marathi label */}
                <p className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.18em] font-medium text-[#550000] group-hover:text-[#750D0D] transition-colors">
                  {category.name}
                </p>
                <p className="mt-0.5 font-marathi text-xs text-[#635558]">
                  {category.marathiName}
                </p>
              </ScrollReveal>
            </button>
          ))}
        </div>

        <GoldDivider className="mt-14 sm:mt-16" />
      </div>
    </section>
  );
};
