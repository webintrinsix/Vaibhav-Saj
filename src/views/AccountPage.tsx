'use client';

import React from 'react';
import { ArrowRight, ChevronRight, Heart } from '../components/Icons';
import { Product, PRODUCTS } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, PaisleyCorner } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';

interface AccountPageProps {
  wishlist: string[];
  onNavigate: (route: PageRoute) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

/**
 * Dedicated full-page Patron Account & Saved Wishlist view.
 */
export const AccountPage: React.FC<AccountPageProps> = ({
  wishlist,
  onNavigate,
  onToggleWishlist,
  onAddToCart,
}) => {
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Burgundy Banner */}
      <section className="relative bg-[#550000] text-[#F8F7F4] py-14 sm:py-20 overflow-hidden border-b border-[#DFB458]/30">
        <PaisleyCorner position="top-left" tone="gold" />
        <PaisleyCorner position="bottom-right" tone="gold" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#DFB458]/85 mb-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-[#F8F7F4] cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-65" />
            <span className="text-[#F8F7F4]">Saved Wishlist</span>
          </nav>

          <p className="font-marathi text-base sm:text-lg text-[#DFB458]">तुमची आवडती निवड</p>
          <h1 className="mt-1.5 font-serif-display text-4xl sm:text-5xl font-normal text-[#F8F7F4]">
            Saved Wishlist & Patron Desk
          </h1>
          <p className="mt-3 text-sm text-[#F8F7F4]/80 max-w-xl font-light">
            Curate your bridal or festive shortlist here. Your saved ornaments stay preserved in
            this browser until connected to a live Shopify customer account.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {savedProducts.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-14 rounded-xl border border-[#B98423]/35 bg-[#FCFBFA] px-6">
            <div className="w-14 h-14 mx-auto rounded-full border border-[#B98423]/40 flex items-center justify-center text-[#B98423] mb-4">
              <Heart className="w-6 h-6" strokeWidth={1.4} />
            </div>
            <p className="font-marathi text-sm text-[#750D0D]">सध्या कोणतेही दागिने जतन केलेले नाहीत</p>
            <h2 className="mt-1 font-serif-display text-3xl text-[#550000]">
              Your Wishlist Is Empty
            </h2>
            <p className="mt-2.5 text-sm text-[#635558] leading-relaxed">
              Tap the heart icon on any Kolhapuri Saaj, Nath, Tanmani, or Chinchpetti to gather
              your favourites for wedding or festive styling.
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'collection',
                  filterKey: 'all',
                  title: 'All Ornaments',
                  marathiTitle: 'संपूर्ण संग्रह',
                })
              }
              className="btn-royal-sweep mt-7 inline-flex items-center gap-2 rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/65 px-7 py-3 text-xs uppercase tracking-[0.2em] min-h-[46px] cursor-pointer"
            >
              <span>Explore All Ornaments</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#DFB458]" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between pb-6 mb-10 border-b border-[#B98423]/25">
              <p className="text-sm text-[#635558]">
                <strong className="text-[#550000] tabular-price">{savedProducts.length}</strong>{' '}
                saved {savedProducts.length === 1 ? 'ornament' : 'ornaments'}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'collection',
                    filterKey: 'all',
                    title: 'All Ornaments',
                  })
                }
                className="gold-underline-static text-xs uppercase tracking-[0.18em] text-[#550000] font-medium cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onQuickView={(p) => onNavigate({ page: 'product', productId: p.id })}
                />
              ))}
            </div>
          </>
        )}

        <GoldDivider className="mt-20" />
      </section>
    </div>
  );
};
