'use client';

import React from 'react';
import { useStore } from '../../../context/StoreContext';
import { ProductDetailPage } from '../../../views/ProductDetailPage';

export function ProductRouteClient({ productId }: { productId: string }) {
  const { wishlist, navigate, toggleWishlist, addToCart } = useStore();

  return (
    <ProductDetailPage
      productId={productId}
      wishlist={wishlist}
      onNavigate={navigate}
      onToggleWishlist={toggleWishlist}
      onAddToCart={addToCart}
    />
  );
}
