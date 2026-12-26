import { Product, PRODUCTS } from '../data/storeData';

export type PageRoute =
  | { page: 'home' }
  | { page: 'collection'; filterKey: string; title: string; marathiTitle?: string }
  | { page: 'product'; productId: string }
  | { page: 'heritage' }
  | { page: 'events' }
  | { page: 'about' }
  | { page: 'account' }
  | { page: 'policy'; key: string };

/**
 * Shared client-side catalog filter helper (ready to swap for Shopify Storefront queries).
 */
export const filterProductsByKey = (filterKey: string): Product[] => {
  if (!filterKey || filterKey === 'all') return PRODUCTS;

  if (filterKey.startsWith('finish:')) {
    const [finishPart, subPart] = filterKey.replace('finish:', '').split('|');
    const byFinish = PRODUCTS.filter((p) => p.finish === finishPart);
    if (!subPart) return byFinish;
    const subLower = subPart.toLowerCase();
    const refined = byFinish.filter(
      (p) =>
        p.name.toLowerCase().includes(subLower) ||
        p.category.toLowerCase().includes(subLower) ||
        p.shortDescription.toLowerCase().includes(subLower)
    );
    return refined.length > 0 ? refined : byFinish;
  }

  if (filterKey.startsWith('cat:')) {
    const cat = filterKey.replace('cat:', '').toLowerCase();
    const exact = PRODUCTS.filter((p) => p.category.toLowerCase() === cat);
    return exact.length > 0 ? exact : PRODUCTS;
  }

  if (filterKey.startsWith('occasion:')) {
    const occ = filterKey.replace('occasion:', '');
    const matched = PRODUCTS.filter((p) => p.occasion === occ);
    return matched.length > 0 ? matched : PRODUCTS;
  }

  if (filterKey.startsWith('price:')) {
    const [minStr, maxStr] = filterKey.replace('price:', '').split('-');
    const min = Number(minStr);
    const max = Number(maxStr);
    const matched = PRODUCTS.filter((p) => p.price >= min && p.price <= max);
    return matched.length > 0 ? matched : PRODUCTS;
  }

  if (filterKey.startsWith('sub:')) {
    const sub = filterKey.replace('sub:', '').toLowerCase();
    const matched = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(sub) ||
        p.shortDescription.toLowerCase().includes(sub) ||
        p.category.toLowerCase().includes(sub)
    );
    return matched.length > 0 ? matched : PRODUCTS.filter((p) => p.finish === 'gold-plated');
  }

  return PRODUCTS;
};

/**
 * Convert a typed PageRoute into a real Next.js App Router URL path.
 */
export const routeToPath = (route: PageRoute): string => {
  switch (route.page) {
    case 'home':
      return '/';
    case 'collection': {
      const params = new URLSearchParams();
      params.set('filter', route.filterKey);
      params.set('title', route.title);
      if (route.marathiTitle) params.set('m', route.marathiTitle);
      return `/collection?${params.toString()}`;
    }
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'heritage':
      return '/heritage-guide';
    case 'events':
      return '/events';
    case 'about':
      return '/about';
    case 'account':
      return '/wishlist';
    case 'policy':
      return `/policy/${encodeURIComponent(route.key)}`;
  }
};
