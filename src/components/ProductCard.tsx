'use client';

import React from 'react';
import { Heart, ShoppingBag } from './Icons';
import { formatINR, Product } from '../data/storeData';
import { SafeImage } from './Ornaments';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  showBestSellerRibbon?: boolean;
}

/**
 * Editorial 4:5 product card with secondary photo swap on hover,
 * primary-colour/gold tag, wishlist heart, Marathi + English title,
 * tabular INR price, slide-up Add to Cart button, and Sold Out state.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  showBestSellerRibbon = false,
}) => {
  const isSoldOut = Boolean(product.soldOut);

  return (
    <article className="group relative flex flex-col h-full">
      {/* Tall 4:5 Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#F0EFEA] border border-[#B98423]/25 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#B98423]/55 group-hover:shadow-[0_14px_30px_rgba(85,0,0,0.08)]">
        {/* Clickable image area for Quick View */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full cursor-pointer text-left"
        >
          {/* Primary photo */}
          <SafeImage
            imageKey={product.primaryImageKey}
            width={480}
            height={600}
            className={`w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSoldOut
                ? 'grayscale opacity-70'
                : 'group-hover:scale-105 group-hover:opacity-0'
            }`}
          />

          {/* Secondary hover photo */}
          {!isSoldOut && (
            <SafeImage
              imageKey={product.hoverImageKey}
              width={480}
              height={600}
              className="absolute inset-0 w-full h-full object-cover opacity-0 scale-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </button>

        {/* Top-Left Status / Promo Tag */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          {isSoldOut ? (
            <span className="inline-block rounded-md bg-[#241A1C]/85 text-[#F8F7F4] px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-medium">
              Sold Out
            </span>
          ) : showBestSellerRibbon ? (
            <span className="inline-block rounded-md bg-[#B98423] text-[#F8F7F4] px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-medium shadow-sm">
              Best Seller
            </span>
          ) : product.tag ? (
            <span className="inline-block rounded-md bg-[#550000] text-[#F8F7F4] px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-medium">
              {product.tag}
            </span>
          ) : null}
        </div>

        {/* Top-Right Wishlist Heart Button (>= 40px touch target) */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-2.5 right-2.5 z-10 w-10 h-10 rounded-full bg-[#F8F7F4]/90 backdrop-blur-xs border border-[#B98423]/25 flex items-center justify-center text-[#550000] hover:border-[#B98423] transition-all duration-300 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#750D0D] text-[#750D0D]' : 'text-[#550000]'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Slide-Up Quick "Add to Cart" Button (always visible on mobile touch or hover on desktop) */}
        <div className="absolute inset-x-3 bottom-3 z-10 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 opacity-100 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button
            type="button"
            disabled={isSoldOut}
            onClick={() => onAddToCart(product)}
            className={`w-full min-h-[44px] px-4 py-2.5 rounded-md flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 ${
              isSoldOut
                ? 'bg-[#241A1C]/60 text-[#F8F7F4]/75 cursor-not-allowed'
                : 'btn-royal-sweep bg-[#550000]/95 hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/60 cursor-pointer shadow-md'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#DFB458]" strokeWidth={1.6} />
            <span>{isSoldOut ? 'Sold Out' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Product Typography & Pricing */}
      <div className="pt-4 flex flex-col flex-1">
        <p className="font-marathi text-xs text-[#635558] leading-snug">
          {product.marathiName}
        </p>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1 text-left font-serif-display text-lg sm:text-[1.2rem] text-[#241A1C] group-hover:text-[#550000] transition-colors leading-snug cursor-pointer"
        >
          {product.name}
        </button>

        <div className="mt-2 pt-1 flex items-baseline gap-2.5 tabular-price">
          <span className="text-[15px] font-medium text-[#550000]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#635558]/75 line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          <span className="ml-auto text-[10px] uppercase tracking-[0.12em] text-[#635558]">
            {product.finish === 'gold-plated' ? 'Gold-Plated' : 'Silver-Plated'}
          </span>
        </div>
      </div>
    </article>
  );
};
