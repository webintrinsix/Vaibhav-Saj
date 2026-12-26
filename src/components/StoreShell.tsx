'use client';

import React from 'react';
import { Check } from './Icons';
import { useStore } from '../context/StoreContext';
import { AnnouncementBar } from './AnnouncementBar';
import { CartDrawer } from './CartDrawer';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Header } from './Header';
import { LoadingScreen } from './LoadingScreen';
import { SearchOverlay } from './SearchOverlay';

/**
 * Persistent client shell shared across all Next.js App Router pages.
 */
export const StoreShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    cart,
    wishlist,
    cartCount,
    cartOpen,
    searchOpen,
    toastMessage,
    setCartOpen,
    setSearchOpen,
    clearToast,
    navigate,
    updateQty,
    removeItem,
    clearCart,
  } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#241A1C]">
      {/* Opening Loading Screen ("Vaibhavi" + right-corner "saj") */}
      <LoadingScreen />

      {/* 1. ANNOUNCEMENT BAR */}
      <AnnouncementBar />

      {/* 2. STICKY HEADER & MEGA MENU */}
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onGoHome={() => navigate({ page: 'home' })}
        onOpenAbout={() => navigate({ page: 'about' })}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => navigate({ page: 'account' })}
        onOpenHeritageGuide={() => navigate({ page: 'heritage' })}
        onOpenEvents={() => navigate({ page: 'events' })}
        onSelectFilter={(filterKey, title) =>
          navigate({ page: 'collection', filterKey, title })
        }
      />

      {/* ACTIVE NEXT.JS ROUTE PAGE */}
      <main className="flex-1">{children}</main>

      {/* 14. FOOTER */}
      <Footer
        onOpenPolicy={(policyKey) => {
          if (policyKey === 'About Us') {
            navigate({ page: 'about' });
          } else {
            navigate({ page: 'policy', key: policyKey });
          }
        }}
        onSelectFilter={(filterKey, title) =>
          navigate({ page: 'collection', filterKey, title })
        }
      />

      {/* 15. FLOATING WHATSAPP & BACK-TO-TOP ACTIONS */}
      <FloatingActions />

      {/* SLIDE-IN MINI-CART DRAWER */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      {/* SEARCH OVERLAY */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCategory={(filterKey, title) =>
          navigate({ page: 'collection', filterKey, title })
        }
        onSelectProduct={(product) => navigate({ page: 'product', productId: product.id })}
      />

      {/* QUIET ADD-TO-CART / WISHLIST TOAST FEEDBACK */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-400 ${
          toastMessage
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        {toastMessage && (
          <div className="flex items-center gap-3 px-5 py-3 rounded-lg bg-[#330000] text-[#F8F7F4] border border-[#DFB458]/60 shadow-xl text-xs tracking-wide">
            <Check className="w-4 h-4 text-[#DFB458] shrink-0" strokeWidth={1.8} />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                clearToast();
                setCartOpen(true);
              }}
              className="ml-2 text-[#DFB458] underline underline-offset-4 hover:text-[#F8F7F4] cursor-pointer"
            >
              View Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
