'use client';

import React, { useState } from 'react';
import { Check } from './Icons';
import { GoldDivider, ScrollReveal } from './Ornaments';

/**
 * Ivory newsletter section inside a thin antique-gold border box with
 * early access note and instant client-side confirmation state.
 */
export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section aria-labelledby="newsletter-heading" className="bg-[#F8F7F4] py-20 sm:py-24 px-5 sm:px-8">
      <ScrollReveal>
        <div className="max-w-3xl mx-auto rounded-xl border border-[#B98423]/45 bg-[#FCFBFA] p-8 sm:p-14 text-center relative">
          {/* Subtle inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#B98423]/18"
          />

          <div className="relative z-10">
            <p className="font-marathi text-sm text-[#635558]">वैभई साज परिवार</p>
            <h2
              id="newsletter-heading"
              className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-normal text-[#550000]"
            >
              Join the Vaibhai Saj family
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#635558] max-w-md mx-auto leading-relaxed">
              Receive private invitations to new heirloom drops and early access to our
              wedding-season offers.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md border border-[#B98423]/45 bg-[#F8F7F4] text-[#550000] text-sm"
              >
                <Check className="w-4 h-4 text-[#B98423]" strokeWidth={1.8} />
                <span>Welcome to the Vaibhai Saj family. Your invitation is confirmed.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-lg mx-auto"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 min-h-[48px] px-4 rounded-md bg-[#F8F7F4] border border-[#B98423]/40 text-sm text-[#241A1C] placeholder:text-[#635558]/65 focus:border-[#550000] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-royal-sweep min-h-[48px] px-8 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/60 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}

            {error && (
              <p role="alert" className="mt-3 text-xs text-[#750D0D]">
                {error}
              </p>
            )}

            <GoldDivider className="mt-9 max-w-[220px]" />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
