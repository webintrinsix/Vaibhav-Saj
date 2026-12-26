'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from './Icons';
import { BRAND_CONFIG } from '../data/storeData';

/**
 * Refined bottom-right floating WhatsApp concierge button with soft shadow
 * and gentle pulse, paired with a circular Back-to-Top button appearing after scroll.
 */
export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappPrefill
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-3">
      {/* Circular Back-to-Top button (appears gracefully after scroll) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`w-11 h-11 rounded-full bg-[#F8F7F4]/95 border border-[#B98423]/60 text-[#550000] hover:bg-[#550000] hover:text-[#DFB458] shadow-[0_8px_22px_rgba(85,0,0,0.16)] flex items-center justify-center transition-all duration-400 cursor-pointer ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" strokeWidth={1.6} />
      </button>

      {/* Refined Round WhatsApp Concierge Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vaibhai Saj on WhatsApp"
        className="animate-whatsapp-pulse w-12 h-12 rounded-full bg-[#1F7A4C] hover:bg-[#19663F] text-[#F8F7F4] border border-[#DFB458]/40 flex items-center justify-center transition-transform duration-300 hover:scale-105"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      </a>
    </div>
  );
};
