'use client';

import React from 'react';
import { ARCH_CATEGORIES, BRAND_CONFIG, POLICY_CONTENT } from '../data/storeData';

interface FooterProps {
  onOpenPolicy: (policyKey: string) => void;
  onSelectFilter: (filterKey: string, title: string) => void;
}

const QUICK_LINKS = Object.keys(POLICY_CONTENT);
const PAYMENT_LABELS = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD'];

/**
 * Regal dark primary-colour footer (#330000) showcasing the exact uploaded
 * Vaibhai Saj logo, Quick Links, Categories, Social & Payment badges, and
 * copyright notice.
 */
export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, onSelectFilter }) => {
  return (
    <footer className="bg-[#330000] text-[#F8F7F4]/88 border-t border-[#DFB458]/30">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#DFB458]/20">
          {/* Column 1: Exact Uploaded Logo + Brand Line */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block border border-[#DFB458]/40 rounded-lg overflow-hidden bg-[#550000] p-1">
              <img
                src={BRAND_CONFIG.logoUrl}
                alt={BRAND_CONFIG.name}
                width={150}
                height={120}
                loading="lazy"
                className="h-20 w-auto object-contain block"
              />
            </div>
            <p className="font-serif-display text-xl text-[#F8F7F4] tracking-wide">
              {BRAND_CONFIG.name}{' '}
              <span className="font-marathi text-sm text-[#DFB458] ml-1">
                · {BRAND_CONFIG.marathiName}
              </span>
            </p>
            <p className="text-sm text-[#F8F7F4]/72 font-light leading-relaxed max-w-xs">
              Traditional Maharashtrian jewellery in antique gold-plated and soft silver-plated
              finishes—crafted for weddings, festivals, and quiet everyday heritage.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFB458] font-medium mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(link)}
                    className="text-[#F8F7F4]/78 hover:text-[#DFB458] transition-colors text-left cursor-pointer"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFB458] font-medium mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {ARCH_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectFilter(cat.filterKey, cat.name)}
                    className="text-[#F8F7F4]/78 hover:text-[#DFB458] transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social & Payments */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFB458] font-medium mb-4">
                Connect
              </h3>
              <p className="text-xs text-[#F8F7F4]/72 leading-relaxed">
                {BRAND_CONFIG.email}
                <br />
                {BRAND_CONFIG.phone}
              </p>

              {/* Thin gold-line social icons */}
              <div className="mt-4 flex items-center gap-3">
                {[
                  {
                    label: 'Instagram',
                    svg: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                        <circle cx="12" cy="12" r="4.2" />
                        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Facebook',
                    svg: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'YouTube',
                    svg: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <rect x="2" y="5" width="20" height="14" rx="4" />
                        <polygon points="10,9 15.5,12 10,15" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Pinterest',
                    svg: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <circle cx="12" cy="12" r="9.5" />
                        <path d="M9.5 19l1.8-6.8m0 0a3 3 0 1 1 4.2 1.2c-1 .7-2.6.5-3.4-.3" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#instagram-section"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-[#DFB458]/35 flex items-center justify-center text-[#DFB458] hover:bg-[#DFB458] hover:text-[#330000] transition-colors"
                  >
                    {social.svg}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#DFB458] font-medium mb-3">
                Secure Payments
              </h3>
              <div className="flex flex-wrap gap-2">
                {PAYMENT_LABELS.map((label) => (
                  <span
                    key={label}
                    className="px-2.5 py-1 rounded-md border border-[#DFB458]/30 text-[11px] tracking-[0.12em] text-[#F8F7F4]/80"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F7F4]/68">
          <p>{BRAND_CONFIG.copyright}</p>
          <p className="font-marathi text-[#DFB458]/80">
            सौभाग्य, परंपरा आणि अभिजात सौंदर्य
          </p>
        </div>
      </div>
    </footer>
  );
};
