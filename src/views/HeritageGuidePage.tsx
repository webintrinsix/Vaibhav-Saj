'use client';

import React from 'react';
import { ArrowRight, ChevronRight } from '../components/Icons';
import { HERITAGE_GUIDE_ITEMS } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner, SafeImage, ScrollReveal } from '../components/Ornaments';

interface HeritageGuidePageProps {
  onNavigate: (route: PageRoute) => void;
}

const DRAPING_PAIRINGS = [
  {
    marathi: 'हळद व मेहेंदी',
    title: 'Haldi & Mehendi',
    guidance:
      'Pair a sunlit yellow or parrot-green saree with a feather-light Brahmani Nath, woven golden Thushi, and emerald hirva chuda glass bangles.',
    filterKey: 'occasion:haldi',
  },
  {
    marathi: 'लग्न मुहूर्त',
    title: 'Wedding Muhurta',
    guidance:
      'Layer a 21-motif Kolhapuri Saaj over a pearl Chinchpetti choker, accented with antique carved Tode, Bugadi, and double-vati Mangalsutra.',
    filterKey: 'cat:Wedding Sets',
  },
  {
    marathi: 'गौरी-गणपती व गुढीपाडवा',
    title: 'Festive & Family Gatherings',
    guidance:
      'Choose a cool moonlit silver-plated Tanmani or classic Putli Haar paired with delicate Zumke for understated all-day heirloom elegance.',
    filterKey: 'finish:silver-plated',
  },
];

/**
 * Dedicated full editorial page for "महाराष्ट्रातील दागिन्यांची माहिती"
 * (Guide to Traditional Maharashtrian Ornaments).
 */
export const HeritageGuidePage: React.FC<HeritageGuidePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Editorial Hero Header */}
      <section className="relative bg-[#550000] text-[#F8F7F4] py-16 sm:py-24 overflow-hidden border-b border-[#DFB458]/30">
        <PaisleyCorner position="top-left" tone="gold" />
        <PaisleyCorner position="bottom-right" tone="gold" />

        <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#DFB458]/85 mb-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-[#F8F7F4] cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            <span className="font-marathi text-[#F8F7F4]">महाराष्ट्रातील दागिन्यांची माहिती</span>
          </nav>

          <p className="font-marathi text-lg sm:text-xl text-[#DFB458]">
            महाराष्ट्रातील दागिन्यांची माहिती
          </p>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#F8F7F4] max-w-3xl leading-tight">
            The Heirloom Language of Maharashtrian Jewellery
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F8F7F4]/82 max-w-2xl font-light leading-relaxed">
            Every classic Maharashtrian ornament carries centuries of Maratha and Peshwa symbolism—
            from sacred nature motifs woven into the Kolhapuri Saaj to the delicate crescent of the
            Brahmani Nath.
          </p>
        </div>
      </section>

      {/* Alternating Arch Heritage Chapters */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-20 sm:space-y-28">
        {HERITAGE_GUIDE_ITEMS.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <ScrollReveal key={item.id}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="max-w-sm mx-auto mehrab-arch p-2 border border-[#B98423]/45 bg-[#FCFBFA] shadow-[0_18px_38px_rgba(85,0,0,0.08)]">
                    <div className="mehrab-arch overflow-hidden aspect-[4/4.6] bg-[#F0EFEA]">
                      <SafeImage
                        imageKey={item.imageKey}
                        width={560}
                        height={640}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#635558]">
                    Chapter 0{idx + 1} · {item.era}
                  </p>
                  <p className="mt-3 font-marathi text-xl sm:text-2xl text-[#750D0D]">
                    {item.marathiTitle}
                  </p>
                  <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl text-[#550000] font-normal">
                    {item.englishTitle}
                  </h2>
                  <div className="mt-5 w-14 h-px bg-[#B98423]/60" aria-hidden="true" />
                  <p className="mt-5 text-[15px] sm:text-base text-[#241A1C]/88 leading-relaxed font-light max-w-xl">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'collection',
                        filterKey: item.filterKey,
                        title: item.englishTitle,
                        marathiTitle: item.marathiTitle,
                      })
                    }
                    className="group mt-7 gold-underline-static inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#550000] font-medium min-h-[44px] cursor-pointer"
                  >
                    <span>Explore {item.englishTitle}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#B98423] transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </section>

      {/* Saree & Occasion Pairing Notes */}
      <section className="bg-[#F0EFEA] py-16 sm:py-24 border-t border-[#B98423]/25">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="font-marathi text-sm text-[#750D0D]">पैठणी व नऊवारी सोबत साज</p>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-normal text-[#550000]">
              Ceremonial Styling Guide
            </h2>
            <GoldDivider className="mt-5 max-w-xs" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DRAPING_PAIRINGS.map((card) => (
              <article
                key={card.title}
                className="rounded-lg border border-[#B98423]/35 bg-[#F8F7F4] p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-marathi text-base text-[#750D0D]">{card.marathi}</p>
                  <h3 className="mt-1 font-serif-display text-2xl text-[#550000]">{card.title}</h3>
                  <p className="mt-3 text-sm text-[#635558] leading-relaxed">{card.guidance}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'collection',
                      filterKey: card.filterKey,
                      title: card.title,
                      marathiTitle: card.marathi,
                    })
                  }
                  className="mt-6 self-start gold-underline-static inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#550000] font-medium cursor-pointer"
                >
                  <span>Shop This Mood</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B98423]" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
