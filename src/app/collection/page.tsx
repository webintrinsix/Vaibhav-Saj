'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStore } from '../../context/StoreContext';
import { CollectionPage } from '../../views/CollectionPage';

function CollectionContent() {
  const searchParams = useSearchParams();
  const { wishlist, navigate, toggleWishlist, addToCart } = useStore();

  const filterKey = searchParams.get('filter') || 'all';
  const title = searchParams.get('title') || 'All Ornaments';
  const marathiTitle = searchParams.get('m') || undefined;

  return (
    <CollectionPage
      filterKey={filterKey}
      title={title}
      marathiTitle={marathiTitle}
      wishlist={wishlist}
      onNavigate={navigate}
      onToggleWishlist={toggleWishlist}
      onAddToCart={addToCart}
    />
  );
}

export default function CollectionRoutePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#F8F7F4] flex items-center justify-center text-sm text-[#635558]">
          Loading collection...
        </div>
      }
    >
      <CollectionContent />
    </Suspense>
  );
}
