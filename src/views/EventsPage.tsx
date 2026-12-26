'use client';

import React, { useState } from 'react';
import { Calendar, Check, ChevronRight, MapPin, Sparkles } from '../components/Icons';
import { BRAND_CONFIG, UPCOMING_EVENTS } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner, SafeImage, ScrollReveal } from '../components/Ornaments';

interface EventsPageProps {
  onNavigate: (route: PageRoute) => void;
}

/**
 * Full-page Events & Bridal Trunk Show showcase with interactive Private Visit RSVP.
 */
export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [selectedEventId, setSelectedEventId] = useState(UPCOMING_EVENTS[0].id);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    setRsvpSubmitted(true);
  };

  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Burgundy Hero Banner */}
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
            <span className="text-[#F8F7F4]">Events</span>
          </nav>

          <p className="font-marathi text-lg text-[#DFB458]">प्रदर्शने व वधू सोहळे</p>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#F8F7F4] max-w-2xl leading-tight">
            Trunk Shows & Bridal Exhibitions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F8F7F4]/82 max-w-xl font-light leading-relaxed">
            Experience Vaibhai Saj in person—try our Nath, Kolhapuri Saaj, and Paithani pairings
            with personal guidance from our bridal styling desk.
          </p>
        </div>
      </section>

      {/* Upcoming Events Cards */}
      <section className="max-w-[1260px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {UPCOMING_EVENTS.map((evt, idx) => (
            <ScrollReveal key={evt.id} delayIndex={idx}>
              <article className="h-full rounded-lg border border-[#B98423]/40 bg-[#FCFBFA] p-8 flex flex-col justify-between">
                <div>
                  <p className="font-marathi text-base text-[#750D0D]">{evt.marathiTitle}</p>
                  <h2 className="mt-1 font-serif-display text-3xl text-[#550000]">{evt.title}</h2>
                  <div className="mt-4 space-y-2 text-sm text-[#635558]">
                    <p className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#B98423] shrink-0" strokeWidth={1.5} />
                      <span>{evt.date}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#B98423] shrink-0" strokeWidth={1.5} />
                      <span>
                        {evt.venue}, {evt.city}
                      </span>
                    </p>
                  </div>
                  <p className="mt-5 text-[15px] text-[#241A1C]/85 leading-relaxed font-light">
                    {evt.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#B98423]/20 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#635558]">
                    Complimentary Entry · Private Trials
                  </span>
                  <a
                    href="#rsvp-form"
                    onClick={() => {
                      setSelectedEventId(evt.id);
                      setRsvpSubmitted(false);
                    }}
                    className="gold-underline-static text-xs uppercase tracking-[0.18em] text-[#550000] font-medium"
                  >
                    Reserve Visit
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <GoldDivider className="my-16" />

        {/* Private Bridal Appointment Form + Atelier Photo */}
        <div
          id="rsvp-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#F0EFEA] rounded-xl border border-[#B98423]/35 p-6 sm:p-12"
        >
          <div className="lg:col-span-5">
            <div className="mehrab-arch p-2 border border-[#B98423]/45 bg-[#F8F7F4] max-w-sm mx-auto">
              <div className="mehrab-arch overflow-hidden aspect-[4/4.5]">
                <SafeImage
                  imageKey="heritageAtelier"
                  width={540}
                  height={620}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#750D0D]">
              <Sparkles className="w-3.5 h-3.5 text-[#B98423]" />
              <span>Private Trousseau Consultation</span>
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl text-[#550000] font-normal">
              Reserve Your Showcase Visit
            </h2>
            <p className="mt-2 text-sm text-[#635558] max-w-lg leading-relaxed">
              Bring your wedding Paithani or Nauvari swatch—our stylists will set aside matching
              Suvarna and Rajat ornaments ahead of your arrival.
            </p>

            {rsvpSubmitted ? (
              <div
                role="status"
                className="mt-7 p-6 rounded-lg border border-[#B98423]/50 bg-[#F8F7F4] space-y-2"
              >
                <p className="flex items-center gap-2 font-serif-display text-2xl text-[#550000]">
                  <Check className="w-5 h-5 text-[#B98423]" />
                  <span>Your invitation is reserved, {guestName}</span>
                </p>
                <p className="text-sm text-[#635558]">
                  Our styling desk will confirm your preferred slot on {guestPhone} shortly. For
                  immediate assistance, write to {BRAND_CONFIG.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-7 space-y-4 max-w-lg">
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                    Select Event
                  </label>
                  <select
                    value={selectedEventId}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-md bg-[#F8F7F4] border border-[#B98423]/40 text-sm text-[#241A1C]"
                  >
                    {UPCOMING_EVENTS.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.title} — {e.city} ({e.date})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Gauri Patwardhan"
                      className="w-full min-h-[46px] px-3.5 rounded-md bg-[#F8F7F4] border border-[#B98423]/40 text-sm text-[#241A1C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[46px] px-3.5 rounded-md bg-[#F8F7F4] border border-[#B98423]/40 text-sm text-[#241A1C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#550000] mb-1.5">
                    Occasion or Pieces of Interest (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={guestNotes}
                    onChange={(e) => setGuestNotes(e.target.value)}
                    placeholder="e.g. Bridal Nath, Kolhapuri Saaj for Haldi & Muhurta"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F8F7F4] border border-[#B98423]/40 text-sm text-[#241A1C]"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-royal-sweep min-h-[48px] px-8 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/65 text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
                >
                  Confirm Private RSVP
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
