'use client';

import React, { useState } from 'react';
import { Check, ChevronRight, Mail, Phone } from '../components/Icons';
import { BRAND_CONFIG, POLICY_CONTENT } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner } from '../components/Ornaments';

interface PolicyPageProps {
  policyKey: string;
  onNavigate: (route: PageRoute) => void;
}

const ALL_POLICY_KEYS = Object.keys(POLICY_CONTENT);

/**
 * Full-page Policies, FAQs, and Contact desk with sidebar navigation across
 * all Quick Links and an interactive Bridal & Customer Care contact form.
 */
export const PolicyPage: React.FC<PolicyPageProps> = ({ policyKey, onNavigate }) => {
  const activeKey = POLICY_CONTENT[policyKey] ? policyKey : 'Shipping Policy';
  const content = POLICY_CONTENT[activeKey];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Burgundy Header Banner */}
      <section className="relative bg-[#550000] text-[#F8F7F4] py-14 sm:py-20 overflow-hidden border-b border-[#DFB458]/30">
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
            <span className="text-[#F8F7F4]">{content.title}</span>
          </nav>

          <p className="font-marathi text-base sm:text-lg text-[#DFB458]">{content.marathiTitle}</p>
          <h1 className="mt-1.5 font-serif-display text-4xl sm:text-5xl font-normal text-[#F8F7F4]">
            {content.title}
          </h1>
        </div>
      </section>

      {/* Main Layout: Sidebar Quick Links + Editorial Content */}
      <section className="max-w-[1260px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 rounded-lg border border-[#B98423]/30 bg-[#FCFBFA] p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#635558] mb-4">
              Client Care & Policies
            </p>
            <nav aria-label="Store policies" className="space-y-1">
              {ALL_POLICY_KEYS.map((key) => {
                const isSelected = key === activeKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (key === 'About Us') {
                        onNavigate({ page: 'about' });
                      } else {
                        onNavigate({ page: 'policy', key });
                      }
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors flex items-center justify-between cursor-pointer min-h-[42px] ${
                      isSelected
                        ? 'bg-[#550000] text-[#F8F7F4]'
                        : 'text-[#241A1C] hover:bg-[#F0EFEA] hover:text-[#550000]'
                    }`}
                  >
                    <span>{key}</span>
                    {isSelected && <span className="w-1.5 h-1.5 rotate-45 bg-[#DFB458]" />}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Editorial Body */}
          <article className="lg:col-span-8 space-y-6">
            <div className="space-y-4 text-[15px] sm:text-base text-[#241A1C]/88 leading-relaxed max-w-2xl font-light">
              {content.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {activeKey === 'Contact' && (
              <div className="pt-6 border-t border-[#B98423]/25 space-y-6 max-w-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border border-[#B98423]/30 bg-[#FCFBFA] flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#B98423] shrink-0" />
                    <div className="text-xs">
                      <p className="uppercase tracking-[0.16em] text-[#635558]">Email</p>
                      <p className="text-[#550000] mt-0.5">{BRAND_CONFIG.email}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg border border-[#B98423]/30 bg-[#FCFBFA] flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#B98423] shrink-0" />
                    <div className="text-xs">
                      <p className="uppercase tracking-[0.16em] text-[#635558]">Bridal Desk</p>
                      <p className="text-[#550000] mt-0.5">{BRAND_CONFIG.phone}</p>
                    </div>
                  </div>
                </div>

                {sent ? (
                  <div
                    role="status"
                    className="p-5 rounded-lg border border-[#B98423]/45 bg-[#FCFBFA] flex items-center gap-3 text-sm text-[#550000]"
                  >
                    <Check className="w-5 h-5 text-[#B98423] shrink-0" />
                    <span>
                      Namaskar! Your message has been received. Our Vaibhai Saj styling desk will
                      respond shortly.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <h2 className="font-serif-display text-2xl text-[#550000]">Send an Enquiry</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full min-h-[46px] px-3.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full min-h-[46px] px-3.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your wedding dates, pieces of interest, or order question..."
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-royal-sweep min-h-[48px] px-8 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/65 text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            )}

            <GoldDivider className="pt-8 !mx-0 max-w-xs" />
          </article>
        </div>
      </section>
    </div>
  );
};
