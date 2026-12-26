'use client';

import React from 'react';
import { ArrowRight } from '../components/Icons';
import { PRODUCTS } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ArchCategories } from '../components/ArchCategories';
import { Carousel } from '../components/Carousel';
import { CollectionStories } from '../components/CollectionStories';
import { Hero } from '../components/Hero';
import { InstagramEventsStrip } from '../components/InstagramEventsStrip';
import { Newsletter } from '../components/Newsletter';
import { GoldDivider, ScrollReveal } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';
import { Testimonials } from '../components/Testimonials';
import { TrustStrip } from '../components/TrustStrip';
import { TwoCollections } from '../components/TwoCollections';

export default function HomePage() {
  const { wishlist, navigate, addToCart, toggleWishlist } = useStore();
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <>
      {/* 3. FULL-BLEED CINEMATIC HERO */}
      <Hero
        onShopNow={() =>
          navigate({
            page: 'collection',
            filterKey: 'all',
            title: 'Wedding Season Collection',
            marathiTitle: 'लग्नसराई विशेष संग्रह',
          })
        }
        onExploreCollection={() =>
          navigate({
            page: 'collection',
            filterKey: 'all',
            title: 'All Ornaments',
            marathiTitle: 'संपूर्ण दागिन्यांचा संग्रह',
          })
        }
      />

      {/* 4. ARCH CATEGORY SHOWCASE ("Shop by Adornment") */}
      <ArchCategories
        onSelectCategory={(cat) =>
          navigate({
            page: 'collection',
            filterKey: cat.filterKey,
            title: cat.name,
            marathiTitle: cat.marathiName,
          })
        }
      />

      {/* 5. THE TWO COLLECTIONS (Gold-Plated & Silver-Plated Split Screen) */}
      <TwoCollections
        onSelectCollection={(finish) =>
          navigate({
            page: 'collection',
            filterKey: `finish:${finish}`,
            title:
              finish === 'gold-plated'
                ? 'Gold-Plated Collection'
                : 'Silver-Plated Collection',
            marathiTitle: finish === 'gold-plated' ? 'सुवर्ण संग्रह' : 'रजत संग्रह',
          })
        }
      />

      {/* 6. NEW ARRIVALS (4-card desktop row, horizontal carousel on mobile) */}
      <section
        id="new-arrivals"
        aria-labelledby="new-arrivals-heading"
        className="bg-[#F8F7F4] py-20 sm:py-28"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
              <p className="font-marathi text-base text-[#750D0D]">नवीन आगमन</p>
              <h2
                id="new-arrivals-heading"
                className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#550000]"
              >
                New Arrivals
              </h2>
              <GoldDivider className="mt-5 max-w-xs" />
            </div>
          </ScrollReveal>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-3 md:pb-0">
            {newArrivals.map((product, idx) => (
              <div
                key={product.id}
                className="snap-start shrink-0 w-[76vw] max-w-[300px] md:w-auto md:max-w-none"
              >
                <ScrollReveal delayIndex={idx}>
                  <ProductCard
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                    onAddToCart={addToCart}
                    onQuickView={(p) => navigate({ page: 'product', productId: p.id })}
                  />
                </ScrollReveal>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'collection',
                  filterKey: 'all',
                  title: 'New Arrivals & Full Catalog',
                  marathiTitle: 'नवीन आगमन',
                })
              }
              className="group gold-underline-static inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-medium text-[#550000] min-h-[44px] cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#B98423] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </section>

      {/* 7. COLLECTION STORIES (Alternating Magazine Editorial Blocks) */}
      <CollectionStories
        onExploreStory={(story) =>
          navigate({
            page: 'collection',
            filterKey: story.filterKey,
            title: story.englishTitle,
            marathiTitle: story.marathiTitle,
          })
        }
      />

      {/* 8. CUSTOMER FAVOURITES / BEST SELLERS */}
      <section
        id="best-sellers"
        aria-labelledby="best-sellers-heading"
        className="bg-[#F8F7F4] py-20 sm:py-28"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="font-marathi text-base sm:text-lg text-[#750D0D]">
                  तुमच्या सर्वांच्या आवडीचे दागिने ✨
                </p>
                <h2
                  id="best-sellers-heading"
                  className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#550000]"
                >
                  Customer Favourites
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'collection',
                    filterKey: 'all',
                    title: 'Customer Favourites',
                    marathiTitle: 'तुमच्या सर्वांच्या आवडीचे दागिने',
                  })
                }
                className="gold-underline-static text-xs uppercase tracking-[0.2em] text-[#550000] font-medium gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <span>Shop All Favourites</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B98423]" strokeWidth={1.6} />
              </button>
            </div>
          </ScrollReveal>

          <Carousel ariaLabel="Customer Favourites">
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="snap-start shrink-0 w-[76vw] max-w-[290px] sm:w-[44vw] md:w-[31vw] lg:w-[270px] xl:w-[290px]"
              >
                <ProductCard
                  product={product}
                  showBestSellerRibbon
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                  onQuickView={(p) => navigate({ page: 'product', productId: p.id })}
                />
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* 9. TRUST STRIP */}
      <TrustStrip />

      {/* 10. TESTIMONIALS */}
      <Testimonials />

      {/* 12. INSTAGRAM & EVENTS STRIP */}
      <InstagramEventsStrip onOpenEvents={() => navigate({ page: 'events' })} />

      {/* 13. NEWSLETTER */}
      <Newsletter />
    </>
  );
}
