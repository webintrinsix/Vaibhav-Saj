'use client';

import React from 'react';
import { Award, Banknote, Sparkles, Truck } from './Icons';
import { ScrollReveal } from './Ornaments';

const TRUST_ITEMS = [
  {
    icon: Award,
    title: 'Premium Gold & Silver Plating',
    subtitle: 'Rich antique-matte and moonlit silver finishes built to endure',
  },
  {
    icon: Sparkles,
    title: 'Handcrafted Finish',
    subtitle: 'Fine Maharashtrian filigree inspired by Peshwa heirlooms',
  },
  {
    icon: Truck,
    title: 'Free Shipping Above ₹2,500',
    subtitle: 'Insured delivery in protective velvet keepsake boxes',
  },
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    subtitle: 'Convenient doorstep payment available across India',
  },
];

/**
 * Quiet 4-item trust strip with thin antique-gold line icons.
 */
export const TrustStrip: React.FC = () => {
  return (
    <section aria-label="Our Craft Promises" className="bg-[#F0EFEA] border-y border-[#B98423]/25 py-12 sm:py-14">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delayIndex={idx}>
                <div className="flex flex-col items-center text-center px-3">
                  <div className="w-11 h-11 rounded-full border border-[#B98423]/45 flex items-center justify-center text-[#B98423] mb-3.5">
                    <Icon className="w-5 h-5" strokeWidth={1.3} />
                  </div>
                  <h3 className="font-serif-display text-lg text-[#550000] font-medium tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#635558] leading-relaxed max-w-[230px]">
                    {item.subtitle}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
