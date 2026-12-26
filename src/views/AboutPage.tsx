'use client';

import React from 'react';
import { ArrowRight, ChevronRight } from '../components/Icons';
import { BRAND_CONFIG } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner, SafeImage, ScrollReveal } from '../components/Ornaments';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PILLARS = [
  {
    num: '01',
    marathi: 'अस्सल परंपरा',
    title: 'Authentic Peshwa Proportions',
    text: 'Every motif—from the twenty-one leaves of a Kolhapuri Saaj to the gentle curve of a Brahmani Nath—honours classical Maharashtrian design without modern shortcuts.',
  },
  {
    num: '02',
    marathi: 'सूक्ष्म हस्तकला',
    title: 'Heirloom Plating & Comfort',
    text: 'Our matte antique gold and quiet moonlit silver finishes are balanced for long wedding rituals so brides and mothers wear them effortlessly from Haldi to reception.',
  },
  {
    num: '03',
    marathi: 'जिव्हाळ्याचा साज',
    title: 'Accessible Quiet Luxury',
    text: 'Heirloom craft belongs in every family home—delivered in velvet keepsake boxes at an honest, welcoming price with nationwide shipping and Cash on Delivery.',
  },
];

/**
 * Full-page "About Us / आमची गोष्ट" editorial experience.
 */
export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Burgundy Header Banner */}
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
            <span className="text-[#F8F7F4]">About Us</span>
          </nav>

          <p className="font-marathi text-lg text-[#DFB458]">आमची गोष्ट · {BRAND_CONFIG.marathiName}</p>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#F8F7F4] max-w-3xl leading-tight">
            Where Peshwa Heirloom Craft Meets Quiet Modern Grace
          </h1>
        </div>
      </section>

      {/* Main Story Split */}
      <section className="max-w-[1220px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <div className="max-w-sm mx-auto mehrab-arch p-2 border border-[#B98423]/45 bg-[#FCFBFA] shadow-[0_20px_42px_rgba(85,0,0,0.08)]">
                <div className="mehrab-arch overflow-hidden aspect-[4/4.6]">
                  <SafeImage
                    imageKey="heritageAtelier"
                    width={580}
                    height={670}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <ScrollReveal delayIndex={1}>
              <p className="font-marathi text-base text-[#750D0D]">वैभई साज</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-[#550000] font-normal">
                Our Story
              </h2>
              <div className="w-14 h-px bg-[#B98423]/60" aria-hidden="true" />
              <div className="space-y-4 text-[15px] sm:text-base text-[#241A1C]/88 leading-relaxed font-light max-w-xl">
                <p>
                  Born from a deep reverence for Maharashtra’s timeless wada heirlooms, Vaibhai Saj
                  preserves the authentic silhouettes of Kolhapuri Saaj, Brahmani Nath, and
                  Chinchpetti for today’s bride and family.
                </p>
                <p>
                  Every ornament is finished with patient karigari in antique-matte gold and soft
                  moonlit silver plating—balancing royal presence with effortless, all-day comfort.
                </p>
                <p>
                  From sacred wedding mornings to quiet festive gatherings, we believe true
                  tradition should feel intimate, enduring, and welcomingly within reach.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <GoldDivider className="my-20" />

        {/* Three Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar, idx) => (
            <ScrollReveal key={pillar.num} delayIndex={idx}>
              <div className="h-full rounded-lg border border-[#B98423]/30 bg-[#FCFBFA] p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-[#B98423]">
                  {pillar.num} · <span className="font-marathi text-sm">{pillar.marathi}</span>
                </p>
                <h3 className="mt-3 font-serif-display text-2xl text-[#550000]">{pillar.title}</h3>
                <p className="mt-3 text-sm text-[#635558] leading-relaxed">{pillar.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Explore CTA */}
        <div className="mt-16 text-center flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate({
                page: 'collection',
                filterKey: 'finish:gold-plated',
                title: 'Gold-Plated Collection',
                marathiTitle: 'सुवर्ण संग्रह',
              })
            }
            className="btn-royal-sweep inline-flex items-center gap-2 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/65 px-7 py-3.5 text-xs uppercase tracking-[0.2em] min-h-[46px] cursor-pointer"
          >
            <span>Explore Suvarna Sangraha</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#DFB458]" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({
                page: 'collection',
                filterKey: 'finish:silver-plated',
                title: 'Silver-Plated Collection',
                marathiTitle: 'रजत संग्रह',
              })
            }
            className="inline-flex items-center gap-2 rounded-md bg-[#F0EFEA] hover:bg-[#EAE8E1] text-[#550000] border border-[#B98423]/55 px-7 py-3.5 text-xs uppercase tracking-[0.2em] min-h-[46px] cursor-pointer"
          >
            <span>Explore Rajat Sangraha</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B98423]" />
          </button>
        </div>
      </section>
    </div>
  );
};
