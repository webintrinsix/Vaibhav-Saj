'use client';

import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, SlidersHorizontal } from '../components/Icons';
import { ARCH_CATEGORIES, Product } from '../data/storeData';
import { filterProductsByKey, PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner, ScrollReveal } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';

interface CollectionPageProps {
  filterKey: string;
  title: string;
  marathiTitle?: string;
  wishlist: string[];
  onNavigate: (route: PageRoute) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

type FinishFilter = 'all' | 'gold-plated' | 'silver-plated';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

/**
 * Full-page Collection & Category storefront view with royal burgundy hero
 * header, finish/category filters, sorting, and spacious 4-column product grid.
 */
export const CollectionPage: React.FC<CollectionPageProps> = ({
  filterKey,
  title,
  marathiTitle,
  wishlist,
  onNavigate,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [finishFilter, setFinishFilter] = useState<FinishFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const baseProducts = useMemo(() => filterProductsByKey(filterKey), [filterKey]);

  const displayedProducts = useMemo(() => {
    let list = [...baseProducts];
    if (finishFilter !== 'all') {
      list = list.filter((p) => p.finish === finishFilter);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [baseProducts, finishFilter, sortBy]);

  return (
    <div className="min-h-[80vh] bg-[#F8F7F4]">
      {/* Full-Width Royal Heritage Header Banner */}
      <section className="relative bg-[#550000] text-[#F8F7F4] py-14 sm:py-20 overflow-hidden border-b border-[#DFB458]/30">
        <PaisleyCorner position="top-left" tone="gold" />
        <PaisleyCorner position="bottom-right" tone="gold" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#DFB458]/85 mb-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-[#F8F7F4] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            <span className="text-[#F8F7F4]">{title}</span>
          </nav>

          <div className="max-w-2xl">
            <p className="font-marathi text-base sm:text-lg text-[#DFB458]">
              {marathiTitle || 'वैभई साज संग्रह · Heritage Collection'}
            </p>
            <h1 className="mt-1.5 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-wide text-[#F8F7F4] leading-tight">
              {title}
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-[#F8F7F4]/80 font-light leading-relaxed">
              Handcrafted Maharashtrian ornaments in antique gold-plated and soft silver-plated
              finishes. Buy Any 3 ornaments and receive an extra 10% OFF in your bag.
            </p>
          </div>
        </div>
      </section>

      {/* Category Switcher Strip */}
      <div className="bg-[#F0EFEA] border-b border-[#B98423]/25">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setFinishFilter('all');
              onNavigate({
                page: 'collection',
                filterKey: 'all',
                title: 'All Ornaments',
                marathiTitle: 'संपूर्ण दागिन्यांचा संग्रह',
              });
            }}
            className={`px-4 py-2 rounded-md text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
              filterKey === 'all'
                ? 'bg-[#550000] text-[#F8F7F4]'
                : 'text-[#550000] hover:bg-[#F8F7F4]'
            }`}
          >
            All Ornaments
          </button>

          {ARCH_CATEGORIES.map((cat) => {
            const isActive = filterKey === cat.filterKey;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFinishFilter('all');
                  onNavigate({
                    page: 'collection',
                    filterKey: cat.filterKey,
                    title: cat.name,
                    marathiTitle: cat.marathiName,
                  });
                }}
                className={`px-4 py-2 rounded-md text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                  isActive
                    ? 'bg-[#550000] text-[#F8F7F4]'
                    : 'text-[#550000] hover:bg-[#F8F7F4]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Catalog Area */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {/* Filter & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#B98423]/25">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#635558] mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.6} />
              Finish:
            </span>
            {(
              [
                { id: 'all', label: 'All Finishes' },
                { id: 'gold-plated', label: 'Gold-Plated' },
                { id: 'silver-plated', label: 'Silver-Plated' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFinishFilter(opt.id)}
                className={`px-3.5 py-2 rounded-md text-xs tracking-[0.08em] border transition-colors cursor-pointer min-h-[40px] ${
                  finishFilter === opt.id
                    ? 'bg-[#550000] text-[#F8F7F4] border-[#550000]'
                    : 'bg-[#FCFBFA] text-[#550000] border-[#B98423]/35 hover:border-[#550000]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-[#635558] tabular-price">
              {displayedProducts.length}{' '}
              {displayedProducts.length === 1 ? 'ornament' : 'ornaments'}
            </span>
            <label className="inline-flex items-center gap-2 text-xs text-[#550000]">
              <span className="uppercase tracking-[0.14em] text-[#635558]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[40px] px-3 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-xs text-[#550000] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <p className="font-serif-display text-2xl text-[#550000]">
              No pieces match this finish filter
            </p>
            <p className="mt-2 text-sm text-[#635558]">
              Reset the finish filter to view all curated ornaments in {title}.
            </p>
            <button
              type="button"
              onClick={() => setFinishFilter('all')}
              className="mt-6 rounded-md bg-[#550000] text-[#F8F7F4] border border-[#DFB458]/60 px-7 py-3 text-xs uppercase tracking-[0.2em] min-h-[44px] cursor-pointer"
            >
              Show All Finishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {displayedProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delayIndex={idx % 4}>
                <ProductCard
                  product={product}
                  showBestSellerRibbon={Boolean(product.isBestSeller)}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onQuickView={(p) => onNavigate({ page: 'product', productId: p.id })}
                />
              </ScrollReveal>
            ))}
          </div>
        )}

        <GoldDivider className="mt-20" />

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="gold-underline-static inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#550000] font-medium min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.6} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
