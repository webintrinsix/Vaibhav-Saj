'use client';

import React from 'react';
import { ArrowRight } from './Icons';
import { MEGA_MENU_SECTIONS } from '../data/storeData';
import { SafeImage } from './Ornaments';

interface MegaMenuProps {
  activeMenuId: string | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onSelectFilter: (filterKey: string, title: string) => void;
  onClose: () => void;
}

/**
 * Wide, airy ivory MegaMenu panel anchored cleanly beneath the sticky header.
 * Features thin antique-gold border, soft shadow, 8px slide/fade transition,
 * 4px item shift with gold diamond dot on hover, and a featured arch image card.
 */
export const MegaMenu: React.FC<MegaMenuProps> = ({
  activeMenuId,
  onMouseEnter,
  onMouseLeave,
  onSelectFilter,
  onClose,
}) => {
  const section = activeMenuId ? MEGA_MENU_SECTIONS[activeMenuId] : null;
  const isOpen = Boolean(section);

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-hidden={!isOpen}
      className={`hidden xl:block absolute left-0 right-0 top-full z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      {section && (
        <div className="bg-[#F8F7F4] border-t border-b border-[#B98423]/30 rounded-b-xl shadow-[0_24px_48px_rgba(85,0,0,0.12)]">
          <div className="max-w-[1380px] mx-auto px-8 py-9">
            {/* Bilingual panel header */}
            <div className="flex items-baseline justify-between pb-5 mb-7 border-b border-[#B98423]/20">
              <div className="flex items-baseline gap-3">
                <h2 className="font-serif-display text-2xl font-medium text-[#550000] tracking-wide">
                  {section.label}
                </h2>
                {section.marathiLabel && (
                  <span className="font-marathi text-sm text-[#B98423]">
                    · {section.marathiLabel}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectFilter(section.featured?.filterKey || 'all', section.label);
                  onClose();
                }}
                className="gold-underline-static text-xs uppercase tracking-[0.16em] text-[#550000] font-medium gap-1.5 cursor-pointer"
              >
                <span>View All {section.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-12 gap-8 items-start">
              {/* Left / Main Columns */}
              <div className="col-span-9">
                {section.columns ? (
                  <div
                    className={`grid gap-8 ${
                      section.columns.length >= 4
                        ? 'grid-cols-4'
                        : section.columns.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-2 max-w-xl'
                    }`}
                  >
                    {section.columns.map((col) => (
                      <div key={col.heading}>
                        <div className="mb-3.5">
                          <h3 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#550000]">
                            {col.heading}
                          </h3>
                          {col.marathiHeading && (
                            <p className="font-marathi text-xs text-[#635558] mt-0.5">
                              {col.marathiHeading}
                            </p>
                          )}
                        </div>
                        <ul className="space-y-2">
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectFilter(item.filterKey, `${section.label} — ${item.label}`);
                                  onClose();
                                }}
                                className="group flex items-center gap-2 text-sm text-[#241A1C]/85 hover:text-[#550000] transition-all duration-300 hover:translate-x-1 text-left cursor-pointer w-full py-0.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rotate-45 bg-[#B98423] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0"
                                />
                                <span>{item.label}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-5 max-w-2xl">
                    {section.simpleItems?.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          onSelectFilter(item.filterKey, `${section.label} — ${item.label}`);
                          onClose();
                        }}
                        className="group text-left p-5 rounded-lg border border-[#B98423]/25 hover:border-[#B98423]/70 bg-[#FCFBFA] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-display text-xl text-[#550000] group-hover:translate-x-1 transition-transform duration-300">
                            {item.label}
                          </span>
                          <ArrowRight
                            className="w-4 h-4 text-[#B98423] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                            strokeWidth={1.5}
                          />
                        </div>
                        {item.subtitle && (
                          <p className="mt-1.5 text-xs text-[#635558] leading-relaxed">
                            {item.subtitle}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Featured Arch Editorial Card */}
              {section.featured && (
                <div className="col-span-3 pl-4 border-l border-[#B98423]/20">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter(section.featured!.filterKey, section.featured!.title);
                      onClose();
                    }}
                    className="group block text-left w-full cursor-pointer"
                  >
                    <div className="mehrab-arch overflow-hidden border border-[#B98423]/45 aspect-[4/4.3] bg-[#F0EFEA]">
                      <SafeImage
                        imageKey={section.featured.imageKey}
                        width={360}
                        height={390}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3.5 font-marathi text-xs text-[#635558]">
                      {section.featured.marathiTitle}
                    </p>
                    <h4 className="font-serif-display text-lg text-[#550000] font-medium leading-snug">
                      {section.featured.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#635558] leading-relaxed">
                      {section.featured.caption}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#550000] font-medium gold-underline-static">
                      Explore
                      <ArrowRight className="w-3 h-3 text-[#B98423]" strokeWidth={1.6} />
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
