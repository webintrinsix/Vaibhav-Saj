'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from './Icons';
import { ARCH_CATEGORIES, formatINR, Product, PRODUCTS } from '../data/storeData';
import { SafeImage } from './Ornaments';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (filterKey: string, title: string) => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_SEARCHES = [
  { label: 'Kolhapuri Saaj', query: 'Saaj' },
  { label: 'Brahmani Nath', query: 'Nath' },
  { label: 'Tanmani', query: 'Tanmani' },
  { label: 'Chinchpetti', query: 'Chinchpetti' },
  { label: 'Silver Payal', query: 'Silver' },
  { label: 'Mangalsutra', query: 'Mangalsutra' },
];

/**
 * Refined ivory search overlay supporting live bilingual filtering and
 * suggested Maharashtrian jewellery categories.
 */
export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.marathiName.includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.finish.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Vaibhai Saj ornaments"
      className="fixed inset-0 z-50 flex flex-col"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#290000]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Top Search Sheet */}
      <div className="relative z-10 bg-[#F8F7F4] border-b border-[#B98423]/40 rounded-b-xl shadow-2xl max-h-[88vh] overflow-y-auto">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-3 border-b border-[#B98423]/45 pb-3">
            <Search className="w-5 h-5 text-[#B98423] shrink-0" strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Kolhapuri Saaj, Nath, Tanmani, Chinchpetti, Silver..."
              className="flex-1 bg-transparent font-serif-display text-xl sm:text-2xl text-[#550000] placeholder:text-[#635558]/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="w-11 h-11 flex items-center justify-center text-[#550000] hover:text-[#B98423] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Live Results vs Suggested Categories */}
          {trimmed ? (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#635558] mb-4">
                {matches.length} {matches.length === 1 ? 'Ornament' : 'Ornaments'} Found
              </p>

              {matches.length === 0 ? (
                <p className="py-8 text-sm text-[#635558]">
                  No ornaments matched “{query}”. Try searching for Nath, Tanmani, Saaj, Zumke, or
                  Bangles.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {matches.slice(0, 6).map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="flex items-center gap-3.5 p-3 rounded-lg border border-[#B98423]/25 bg-[#FCFBFA] hover:border-[#B98423] text-left transition-colors cursor-pointer"
                    >
                      <div className="w-14 h-16 shrink-0 overflow-hidden rounded-md bg-[#F0EFEA]">
                        <SafeImage
                          imageKey={product.primaryImageKey}
                          width={80}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-marathi text-[11px] text-[#635558] truncate">
                          {product.marathiName}
                        </p>
                        <p className="font-serif-display text-base text-[#550000] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs font-medium text-[#241A1C] tabular-price mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#635558] mb-3.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_SEARCHES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setQuery(s.query)}
                      className="px-3.5 py-2 rounded-md border border-[#B98423]/35 bg-[#FCFBFA] hover:border-[#550000] text-xs text-[#550000] transition-colors cursor-pointer min-h-[40px]"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#635558] mb-3.5">
                  Suggested Categories
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {ARCH_CATEGORIES.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectCategory(cat.filterKey, cat.name);
                      }}
                      className="group flex items-center justify-between px-3.5 py-2.5 rounded-md border border-[#B98423]/25 hover:border-[#B98423] bg-[#FCFBFA] text-left transition-colors cursor-pointer min-h-[44px]"
                    >
                      <div>
                        <span className="block text-xs uppercase tracking-[0.14em] text-[#550000]">
                          {cat.name}
                        </span>
                        <span className="block font-marathi text-[11px] text-[#635558]">
                          {cat.marathiName}
                        </span>
                      </div>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#B98423] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                        strokeWidth={1.6}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
