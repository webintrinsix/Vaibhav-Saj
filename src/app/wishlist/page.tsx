'use client';

import React from 'react';
import { useStore } from '../../context/StoreContext';
import { AccountPage } from '../../views/AccountPage';

export default function WishlistRoutePage() {
  const { wishlist, navigate, toggleWishlist, addToCart } = useStore();
  return (
    <AccountPage
      wishlist={wishlist}
      onNavigate={navigate}
      onToggleWishlist={toggleWishlist}
      onAddToCart={addToCart}
    />
  );
}
