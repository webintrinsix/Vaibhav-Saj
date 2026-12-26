'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from './Icons';
import { BRAND_CONFIG, MEGA_MENU_SECTIONS } from '../data/storeData';
import { MegaMenu } from './MegaMenu';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenHeritageGuide: () => void;
  onOpenEvents: () => void;
  onSelectFilter: (filterKey: string, title: string) => void;
}

const LEFT_NAV_ITEMS = [
  { id: 'about', label: 'About Us', href: '#brand-story', hasMega: false },
  {
    id: 'gold-plated',
    label: 'Gold-Plated Collection',
    compactLabel: 'Gold-Plated',
    marathi: 'सुवर्ण संग्रह',
    hasMega: true,
  },
  {
    id: 'silver-plated',
    label: 'Silver-Plated Collection',
    compactLabel: 'Silver-Plated',
    marathi: 'रजत संग्रह',
    hasMega: true,
  },
  { id: 'lagna-ghar', label: 'Lagna Ghar', hasMega: true },
] as const;

const RIGHT_NAV_ITEMS = [
  { id: 'shop-by-category', label: 'Shop by Category', hasMega: true },
  { id: 'shop-by-price', label: 'Shop by Price', hasMega: true },
  { id: 'heritage-info', label: 'महाराष्ट्रातील दागिन्यांची माहिती', isMarathi: true, hasMega: false },
  { id: 'events', label: 'Events', hasMega: false },
] as const;

/**
 * Sticky single-row royal header with centred uploaded logo, balanced desktop
 * navigation, 150ms hover-intent MegaMenu, glass backdrop on scroll (>80px),
 * and full-screen mobile slide-in accordion drawer.
 */
export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onGoHome,
  onOpenAbout,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  onOpenHeritageGuide,
  onOpenEvents,
  onSelectFilter,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>('gold-plated');

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const clearTimers = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  const handleMegaEnter = (id: string) => {
    clearTimers();
    openTimerRef.current = window.setTimeout(() => {
      setActiveMega(id);
    }, 150); // 150ms intent delay so menu never flickers
  };

  const handleMegaLeave = () => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMega(null);
    }, 180);
  };

  const handlePanelEnter = () => {
    clearTimers();
  };

  const handleAboutClick = () => {
    setActiveMega(null);
    setMobileOpen(false);
    onOpenAbout();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
          scrolled
            ? 'bg-[#F8F7F4]/90 backdrop-blur-md border-[#B98423]/30 shadow-[0_8px_30px_rgba(85,0,0,0.06)]'
            : 'bg-[#F8F7F4] border-[#B98423]/20'
        }`}
      >
        <div
          className={`max-w-[1480px] mx-auto px-3 sm:px-6 transition-[padding] duration-500 ${
            scrolled ? 'py-2' : 'py-3 sm:py-3.5'
          }`}
        >
          {/* Single-row 3-zone grid: Left Links — Centred Logo — Right Links & Icons */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
            {/* LEFT ZONE: Mobile Menu Trigger + Desktop Left Links */}
            <div className="flex items-center justify-start xl:justify-end gap-1 sm:gap-2 xl:gap-4 2xl:gap-5 min-w-0">
              {/* Mobile/Tablet Hamburger & Search */}
              <div className="flex xl:hidden items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                  className="w-11 h-11 flex items-center justify-center text-[#550000] hover:text-[#B98423] transition-colors cursor-pointer"
                >
                  <Menu className="w-5 h-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Search jewellery"
                  className="w-11 h-11 flex items-center justify-center text-[#550000] hover:text-[#B98423] transition-colors cursor-pointer"
                >
                  <Search className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              {/* Desktop Left Links (Single-row, never wraps) */}
              <nav
                aria-label="Primary Collections"
                className="hidden xl:flex items-center justify-end gap-4 2xl:gap-5 pr-2 2xl:pr-4"
              >
                {LEFT_NAV_ITEMS.map((item) => {
                  const isActive = activeMega === item.id;
                  if (!item.hasMega) {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={handleAboutClick}
                        className="gold-underline text-[12px] tracking-[0.04em] text-[#241A1C] hover:text-[#550000] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer"
                      >
                        {item.label}
                      </button>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => handleMegaEnter(item.id)}
                      onMouseLeave={handleMegaLeave}
                      className="relative shrink-0"
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-haspopup="true"
                        onClick={() => setActiveMega(isActive ? null : item.id)}
                        className={`gold-underline inline-flex items-center gap-1 text-[12px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer ${
                          isActive
                            ? 'text-[#550000] font-medium gold-underline-active'
                            : 'text-[#241A1C] hover:text-[#550000]'
                        }`}
                      >
                        <span>{'compactLabel' in item ? item.compactLabel : item.label}</span>
                        {'marathi' in item && (
                          <span className="hidden 2xl:inline font-marathi text-[11px] text-[#635558]">
                            ({item.marathi})
                          </span>
                        )}
                        <ChevronDown
                          className={`w-3 h-3 text-[#B98423] transition-transform duration-300 ${
                            isActive ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* CENTRE ZONE: Exact Uploaded Vaibhai Saj Logo with Generous Clear Space */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setActiveMega(null);
                setMobileOpen(false);
                onGoHome();
              }}
              aria-label={`${BRAND_CONFIG.name} — Return to Home`}
              className="group flex items-center justify-center px-3 sm:px-6 shrink-0"
            >
              <div
                className={`relative overflow-hidden rounded-md border border-[#B98423]/55 bg-[#550000] shadow-[0_4px_16px_rgba(85,0,0,0.16)] transition-all duration-500 ${
                  scrolled ? 'h-10 sm:h-11' : 'h-12 sm:h-14'
                }`}
              >
                <img
                  src={BRAND_CONFIG.logoUrl}
                  alt={BRAND_CONFIG.name}
                  width={120}
                  height={96}
                  className="h-full w-auto object-contain block"
                />
              </div>
            </a>

            {/* RIGHT ZONE: Desktop Right Links + Utility Icons */}
            <div className="flex items-center justify-end xl:justify-between gap-2 xl:gap-4 min-w-0">
              <nav
                aria-label="Shop and Heritage"
                className="hidden xl:flex items-center gap-4 2xl:gap-5 pl-2 2xl:pl-4 min-w-0"
              >
                {RIGHT_NAV_ITEMS.map((item) => {
                  const isActive = activeMega === item.id;

                  if (item.hasMega) {
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => handleMegaEnter(item.id)}
                        onMouseLeave={handleMegaLeave}
                        className="relative shrink-0"
                      >
                        <button
                          type="button"
                          aria-expanded={isActive}
                          aria-haspopup="true"
                          onClick={() => setActiveMega(isActive ? null : item.id)}
                          className={`gold-underline inline-flex items-center gap-1 text-[12px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer ${
                            isActive
                              ? 'text-[#550000] font-medium gold-underline-active'
                              : 'text-[#241A1C] hover:text-[#550000]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-3 h-3 text-[#B98423] transition-transform duration-300 ${
                              isActive ? 'rotate-180' : ''
                            }`}
                            strokeWidth={1.6}
                          />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveMega(null);
                        if (item.id === 'heritage-info') {
                          onOpenHeritageGuide();
                        } else {
                          onOpenEvents();
                        }
                      }}
                      className={`gold-underline text-[#241A1C] hover:text-[#550000] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer ${
                        'isMarathi' in item && item.isMarathi
                          ? 'font-marathi text-[12.5px]'
                          : 'text-[12px] tracking-[0.04em]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right Utility Icons: Search (desktop), Account/Wishlist, Cart */}
              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Search ornaments"
                  className="hidden xl:flex w-10 h-10 items-center justify-center text-[#550000] hover:text-[#B98423] transition-colors cursor-pointer"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={onOpenAccount}
                  aria-label={`Account and saved wishlist (${wishlistCount} saved)`}
                  className="relative w-11 h-11 xl:w-10 xl:h-10 flex items-center justify-center text-[#550000] hover:text-[#B98423] transition-colors cursor-pointer"
                >
                  <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#B98423] text-[#F8F7F4] text-[9px] font-medium flex items-center justify-center tabular-price">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenCart}
                  aria-label={`Shopping bag (${cartCount} items)`}
                  className="relative w-11 h-11 xl:w-10 xl:h-10 flex items-center justify-center text-[#550000] hover:text-[#B98423] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  <span
                    className={`absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-medium flex items-center justify-center tabular-price transition-colors ${
                      cartCount > 0
                        ? 'bg-[#B98423] text-[#F8F7F4]'
                        : 'bg-[#550000]/12 text-[#550000]'
                    }`}
                  >
                    {cartCount}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop MegaMenu dropdown cleanly below header */}
        <MegaMenu
          activeMenuId={activeMega}
          onMouseEnter={handlePanelEnter}
          onMouseLeave={handleMegaLeave}
          onSelectFilter={onSelectFilter}
          onClose={() => setActiveMega(null)}
        />
      </header>

      {/* Full-Screen Mobile Slide-In Drawer with Accordion Sections & Bilingual Labels */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 xl:hidden transition-opacity duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#290000]/55 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        />

        {/* Slide-in Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`relative z-10 h-full w-full max-w-md bg-[#F8F7F4] flex flex-col rounded-r-xl overflow-hidden border-r border-[#B98423]/35 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#550000] text-[#F8F7F4] border-b border-[#DFB458]/30">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_CONFIG.logoUrl}
                alt={BRAND_CONFIG.name}
                width={56}
                height={44}
                className="h-10 w-auto object-contain rounded-md border border-[#DFB458]/40"
              />
              <div>
                <p className="font-serif-display text-lg tracking-wide text-[#F8F7F4] leading-tight">
                  {BRAND_CONFIG.name}
                </p>
                <p className="font-marathi text-xs text-[#DFB458]">{BRAND_CONFIG.marathiName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[#DFB458] hover:text-[#F8F7F4] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Drawer Accordion List */}
          <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#B98423]/20">
            {/* About Us */}
            <button
              type="button"
              onClick={handleAboutClick}
              className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <span className="font-serif-display text-lg text-[#550000]">About Us</span>
                <span className="ml-2 font-marathi text-xs text-[#635558]">आमची गोष्ट</span>
              </div>
            </button>

            {/* Mega Menu Accordions */}
            {Object.values(MEGA_MENU_SECTIONS).map((section) => {
              const isOpen = expandedAccordion === section.id;
              return (
                <div key={section.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedAccordion(isOpen ? null : section.id)}
                    className="w-full py-3.5 flex items-center justify-between text-left min-h-[48px] cursor-pointer"
                  >
                    <div>
                      <span className="font-serif-display text-lg text-[#550000]">
                        {section.label}
                      </span>
                      {section.marathiLabel && (
                        <span className="ml-2 font-marathi text-xs text-[#635558]">
                          {section.marathiLabel}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B98423] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-4 pl-2 space-y-4">
                      {section.columns?.map((col) => (
                        <div key={col.heading}>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#550000]/75 font-medium mb-2">
                            {col.heading}{' '}
                            {col.marathiHeading && (
                              <span className="font-marathi normal-case tracking-normal text-[#635558]">
                                · {col.marathiHeading}
                              </span>
                            )}
                          </p>
                          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                            {col.items.map((item) => (
                              <button
                                key={item.label}
                                type="button"
                                onClick={() => {
                                  onSelectFilter(item.filterKey, `${section.label} — ${item.label}`);
                                  setMobileOpen(false);
                                }}
                                className="text-left text-sm text-[#241A1C] hover:text-[#550000] py-1.5 min-h-[38px] cursor-pointer"
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}

                      {section.simpleItems?.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            onSelectFilter(item.filterKey, `${section.label} — ${item.label}`);
                            setMobileOpen(false);
                          }}
                          className="block w-full text-left py-2 cursor-pointer"
                        >
                          <p className="text-sm font-medium text-[#550000]">{item.label}</p>
                          {item.subtitle && (
                            <p className="text-xs text-[#635558]">{item.subtitle}</p>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Heritage Info */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenHeritageGuide();
              }}
              className="w-full py-4 text-left cursor-pointer"
            >
              <span className="font-marathi text-base text-[#550000] block">
                महाराष्ट्रातील दागिन्यांची माहिती
              </span>
              <span className="text-xs text-[#635558]">Guide to Maharashtrian Ornaments</span>
            </button>

            {/* Events */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEvents();
              }}
              className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <span className="font-serif-display text-lg text-[#550000]">Events</span>
                <span className="ml-2 font-marathi text-xs text-[#635558]">प्रदर्शने व सोहळे</span>
              </div>
            </button>
          </div>

          {/* Drawer Footer */}
          <div className="p-5 bg-[#F0EFEA] border-t border-[#B98423]/25 text-center">
            <p className="text-xs text-[#635558]">
              Free Shipping above ₹2,500 · Cash on Delivery Available
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};
