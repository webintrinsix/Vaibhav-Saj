'use client';

import React from 'react';
import { ArrowRight } from './Icons';
import { COLLECTION_STORIES, CollectionStory } from '../data/storeData';
import { GoldDivider, PaisleyCorner, SafeImage, ScrollReveal } from './Ornaments';

interface CollectionStoriesProps {
  onExploreStory: (story: CollectionStory) => void;
}

/**
 * Editorial alternating two-column blocks celebrating the six signature
 * Maharashtrian jewellery lineages like a quiet heritage magazine.
 */
export const CollectionStories: React.FC<CollectionStoriesProps> = ({ onExploreStory }) => {
  return (
    <section
      id="collection-stories"
      aria-labelledby="collection-stories-heading"
      className="relative bg-[#F0EFEA] py-20 sm:py-28 overflow-hidden"
    >
      <PaisleyCorner position="top-left" tone="burgundy" />
      <PaisleyCorner position="bottom-right" tone="burgundy" />

      <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
            <p className="font-marathi text-sm text-[#635558]">
              अलंकारांची परंपरा · Heritage Stories
            </p>
            <h2
              id="collection-stories-heading"
              className="mt-1.5 font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#550000]"
            >
              Stories in Gold & Silver
            </h2>
            <GoldDivider className="mt-6" />
          </div>
        </ScrollReveal>

        <div className="space-y-20 sm:space-y-28">
          {COLLECTION_STORIES.map((story, idx) => {
            const isImageRight = idx % 2 === 1;
            return (
              <ScrollReveal key={story.id} delayIndex={1}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Arch-Masked Editorial Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isImageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="max-w-md mx-auto">
                      <div className="mehrab-arch p-2 border border-[#B98423]/45 bg-[#F8F7F4] shadow-[0_18px_40px_rgba(85,0,0,0.08)]">
                        <div className="mehrab-arch overflow-hidden aspect-[4/4.6] bg-[#EAE8E1]">
                          <SafeImage
                            imageKey={story.imageKey}
                            width={640}
                            height={740}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Magazine Editorial Copy */}
                  <div
                    className={`lg:col-span-6 ${
                      isImageRight ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="max-w-md mx-auto lg:mx-0">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[#635558]">
                        0{idx + 1} · Heritage Line
                      </p>
                      <p className="mt-3 font-marathi text-lg sm:text-xl text-[#750D0D]">
                        {story.marathiTitle}
                      </p>
                      <h3 className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-[#550000] leading-tight">
                        {story.englishTitle}
                      </h3>

                      <div className="mt-5 w-12 h-px bg-[#B98423]/60" aria-hidden="true" />

                      <p className="mt-5 text-[15px] sm:text-base text-[#241A1C]/85 leading-relaxed font-light">
                        {story.story}
                      </p>

                      <button
                        type="button"
                        onClick={() => onExploreStory(story)}
                        className="group mt-7 gold-underline-static inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#550000] min-h-[44px] cursor-pointer"
                      >
                        <span>Explore {story.englishTitle}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#B98423] transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.6}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
