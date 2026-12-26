'use client';

import React from 'react';
import { ArrowRight, Calendar, MapPin } from './Icons';
import { BRAND_CONFIG, INSTAGRAM_POSTS, UPCOMING_EVENTS } from '../data/storeData';
import { SafeImage, ScrollReveal } from './Ornaments';

interface InstagramEventsStripProps {
  onOpenEvents: () => void;
}

/**
 * 6-image lifestyle grid strip with "Follow @vaibhaisaj" and an integrated
 * Events teaser card highlighting upcoming trunk shows and bridal showcases.
 */
export const InstagramEventsStrip: React.FC<InstagramEventsStripProps> = ({ onOpenEvents }) => {
  const nextEvent = UPCOMING_EVENTS[0];

  return (
    <section
      id="instagram-section"
      aria-labelledby="instagram-heading"
      className="bg-[#F0EFEA] py-20 sm:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="font-marathi text-sm text-[#635558]">आमचे क्षण · Community & Craft</p>
              <h2
                id="instagram-heading"
                className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-normal text-[#550000]"
              >
                Follow {BRAND_CONFIG.instagramHandle}
              </h2>
            </div>

            <a
              href={`https://instagram.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-underline-static text-xs uppercase tracking-[0.2em] text-[#550000] font-medium gap-1.5 self-start sm:self-auto"
            >
              <span>Explore Our Journal</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.6} />
            </a>
          </div>
        </ScrollReveal>

        {/* 6-image editorial strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <ScrollReveal key={post.id} delayIndex={idx}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${post.caption} — Follow ${BRAND_CONFIG.instagramHandle}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-lg border border-[#B98423]/30 bg-[#F8F7F4]"
              >
                <SafeImage
                  imageKey={post.imageKey}
                  width={360}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#330000]/0 group-hover:bg-[#330000]/65 transition-colors duration-400 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
                  <p className="font-marathi text-xs text-[#DFB458]">{post.marathiTag}</p>
                  <p className="mt-1 text-xs text-[#F8F7F4] leading-snug">{post.caption}</p>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Small Events Teaser Card */}
        <ScrollReveal delayIndex={2}>
          <div className="mt-10 sm:mt-12 rounded-xl border border-[#B98423]/40 bg-[#F8F7F4] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#B98423] shrink-0 mt-0.5">
                <Calendar className="w-5 h-5" strokeWidth={1.4} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#635558]">
                  Upcoming Exhibition ·{' '}
                  <span className="font-marathi normal-case tracking-normal text-xs text-[#750D0D]">
                    {nextEvent.marathiTitle}
                  </span>
                </p>
                <h3 className="mt-1 font-serif-display text-2xl text-[#550000]">
                  {nextEvent.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#635558] flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>{nextEvent.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.5} />
                    {nextEvent.venue}, {nextEvent.city}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenEvents}
              className="btn-royal-sweep shrink-0 inline-flex items-center justify-center gap-2 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/60 px-6 py-3 text-xs uppercase tracking-[0.18em] min-h-[44px] transition-colors cursor-pointer"
            >
              <span>View All Events</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#DFB458]" strokeWidth={1.6} />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
