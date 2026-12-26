'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Banknote,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
} from '../components/Icons';
import { formatINR, Product, PRODUCTS } from '../data/storeData';
import { PageRoute } from '../types/navigation';
import { GoldDivider, SafeImage, ScrollReveal } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  productId: string;
  wishlist: string[];
  onNavigate: (route: PageRoute) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
}

/**
 * Full-page luxury Product Detail Page (PDP) with sticky editorial gallery,
 * contiguous purchase module, craft & care guidance, and related ornaments.
 */
export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  wishlist,
  onNavigate,
  onToggleWishlist,
  onAddToCart,
}) => {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const [activeSlot, setActiveSlot] = useState<'primary' | 'hover'>('primary');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveSlot('primary');
    setQuantity(1);
  }, [productId]);

  const isWishlisted = wishlist.includes(product.id);
  const activeImageKey =
    activeSlot === 'primary' ? product.primaryImageKey : product.hoverImageKey;
  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.finish === product.finish)
  ).slice(0, 4);

  return (
    <div className="min-h-[85vh] bg-[#F8F7F4]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F0EFEA] border-b border-[#B98423]/25">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#635558] overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-[#550000] whitespace-nowrap cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#B98423]" />
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'collection',
                  filterKey: `cat:${product.category}`,
                  title: product.category,
                })
              }
              className="hover:text-[#550000] whitespace-nowrap cursor-pointer"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#B98423]" />
            <span className="text-[#550000] truncate">{product.name}</span>
          </nav>

          <button
            type="button"
            onClick={() =>
              onNavigate({
                page: 'collection',
                filterKey: `cat:${product.category}`,
                title: product.category,
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#550000] hover:text-[#750D0D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#B98423]" />
            <span>Back to {product.category}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Editorial PDP Layout */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Sticky Editorial Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative p-2 rounded-xl border border-[#B98423]/40 bg-[#FCFBFA] shadow-[0_20px_45px_rgba(85,0,0,0.08)]">
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-[#F0EFEA]">
                <SafeImage
                  imageKey={activeImageKey}
                  width={800}
                  height={1000}
                  priority
                  className={`w-full h-full object-cover transition-transform duration-700 hover:scale-105 ${
                    product.soldOut ? 'grayscale opacity-75' : ''
                  }`}
                />
                {product.soldOut ? (
                  <span className="absolute top-4 left-4 bg-[#241A1C]/85 text-[#F8F7F4] px-3.5 py-1.5 rounded-md text-[11px] uppercase tracking-[0.18em]">
                    Sold Out
                  </span>
                ) : product.tag ? (
                  <span className="absolute top-4 left-4 bg-[#550000] text-[#F8F7F4] px-3.5 py-1.5 rounded-md text-[11px] uppercase tracking-[0.18em]">
                    {product.tag}
                  </span>
                ) : null}
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div className="grid grid-cols-2 gap-4 max-w-xs">
              {(
                [
                  { slot: 'primary', label: 'Front View', key: product.primaryImageKey },
                  { slot: 'hover', label: 'Detail View', key: product.hoverImageKey },
                ] as const
              ).map((thumb) => (
                <button
                  key={thumb.slot}
                  type="button"
                  onClick={() => setActiveSlot(thumb.slot)}
                  className={`group flex items-center gap-3 p-2 rounded-lg border bg-[#FCFBFA] text-left transition-all cursor-pointer ${
                    activeSlot === thumb.slot
                      ? 'border-[#550000] ring-1 ring-[#B98423]'
                      : 'border-[#B98423]/30 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="w-12 h-14 rounded-md overflow-hidden bg-[#F0EFEA] shrink-0">
                    <SafeImage
                      imageKey={thumb.key}
                      width={80}
                      height={100}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#550000]">
                    {thumb.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Sticky Contiguous Purchase Module */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#635558]">
                {product.category} ·{' '}
                {product.finish === 'gold-plated' ? 'Suvarna (Gold-Plated)' : 'Rajat (Silver-Plated)'}{' '}
                · {product.sampleNote}
              </p>

              <p className="mt-3 font-marathi text-xl sm:text-2xl text-[#750D0D]">
                {product.marathiName}
              </p>
              <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#550000] leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Pricing */}
            <div className="pb-6 border-b border-[#B98423]/25">
              <div className="flex flex-wrap items-baseline gap-3 tabular-price">
                <span className="text-3xl font-medium text-[#550000]">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#635558] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {savings > 0 && (
                  <span className="text-xs uppercase tracking-[0.14em] text-[#750D0D] font-medium">
                    Save {formatINR(savings)}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs text-[#635558]">
                Inclusive of all taxes · Eligible for Wedding Season Buy 3, Get Extra 10% OFF
              </p>
            </div>

            {/* Description */}
            <p className="text-[15px] sm:text-base text-[#241A1C]/88 leading-relaxed font-light">
              {product.shortDescription}
            </p>

            {/* Quantity + Primary Purchase Actions */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-md border border-[#B98423]/45 bg-[#FCFBFA] overflow-hidden">
                  <button
                    type="button"
                    disabled={Boolean(product.soldOut) || quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#550000] hover:bg-[#F0EFEA] disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                  <span className="w-12 text-center text-sm font-medium tabular-price">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={Boolean(product.soldOut)}
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#550000] hover:bg-[#F0EFEA] disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={Boolean(product.soldOut)}
                  onClick={() => onAddToCart(product, quantity)}
                  className={`flex-1 min-w-[200px] min-h-[48px] px-8 rounded-md inline-flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                    product.soldOut
                      ? 'bg-[#241A1C]/55 text-[#F8F7F4]/80 cursor-not-allowed'
                      : 'btn-royal-sweep bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/70 cursor-pointer shadow-md'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 text-[#DFB458]" strokeWidth={1.6} />
                  <span>{product.soldOut ? 'Currently Sold Out' : 'Add to Saj Bag'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={isWishlisted}
                  className="min-h-[48px] px-4 rounded-md border border-[#B98423]/45 hover:border-[#550000] bg-[#FCFBFA] inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] text-[#550000] cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? 'fill-[#750D0D] text-[#750D0D]' : ''
                    }`}
                    strokeWidth={1.6}
                  />
                  <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>

            {/* Craft & Finish Details */}
            <div className="pt-6 border-t border-[#B98423]/25 space-y-3">
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#550000] font-medium">
                Craftsmanship & Details
              </h2>
              <ul className="space-y-2 text-sm text-[#635558]">
                {product.craftDetails.map((detail) => (
                  <li key={detail} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B98423] shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quiet Trust Grid */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {[
                { icon: Award, label: 'Premium Gold / Silver Plating' },
                { icon: Sparkles, label: 'Velvet Keepsake Box Included' },
                { icon: Truck, label: 'Free Shipping Above ₹2,500' },
                { icon: Banknote, label: 'Cash on Delivery Available' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 p-3 rounded-lg border border-[#B98423]/25 bg-[#FCFBFA] text-xs text-[#550000]"
                  >
                    <Icon className="w-4 h-4 text-[#B98423] shrink-0" strokeWidth={1.4} />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Jewellery Care Note */}
            <div className="p-5 rounded-lg bg-[#F0EFEA] border border-[#B98423]/30 space-y-1.5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#550000] font-medium">
                Heirloom Care Guide
              </p>
              <p className="text-xs text-[#635558] leading-relaxed">
                Keep away from perfumes, hairspray, and moisture. Wipe gently with a soft dry cotton
                cloth after each celebration and store inside the airtight Vaibhai Saj box provided.
              </p>
            </div>
          </div>
        </div>

        {/* Related Ornaments Section */}
        <GoldDivider className="my-20" />

        <section aria-labelledby="related-ornaments-heading">
          <div className="text-center max-w-lg mx-auto mb-12">
            <p className="font-marathi text-sm text-[#750D0D]">यासोबत शोभणारे दागिने</p>
            <h2
              id="related-ornaments-heading"
              className="mt-1 font-serif-display text-3xl sm:text-4xl font-normal text-[#550000]"
            >
              You May Also Cherish
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel, idx) => (
              <ScrollReveal key={rel.id} delayIndex={idx}>
                <ProductCard
                  product={rel}
                  isWishlisted={wishlist.includes(rel.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                  onQuickView={(p) => onNavigate({ page: 'product', productId: p.id })}
                />
              </ScrollReveal>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
};
