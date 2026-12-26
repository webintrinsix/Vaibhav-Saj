# Vaibhai Saj — Heritage Maharashtrian Jewellery Storefront (Next.js + Tailwind CSS)

A responsive, multi-page Next.js App Router & Tailwind CSS boutique-luxury storefront for **Vaibhai Saj**, crafted in deep maroon (`#550000`), antique temple gold (`#B98423`), and serene off-white (`#F8F7F4` & `#F0EFEA`) surfaces.

---

## How to Customize Your Storefront

Every editable piece of content, menu structure, product, and image reference is centralized in **`src/data/storeData.ts`**.

### 1. Swapping Images
1. Place your real product or editorial photography inside `public/images/` (or upload to your CDN / Shopify Files).
2. Open `src/data/storeData.ts` and find the **`IMAGES`** object.
3. Replace any `url` value (e.g. `'/images/your-photo.jpg'`) and optionally tweak `objectPosition` to frame each photograph cleanly inside its arch or 4:5 card.
4. Your uploaded logo is referenced once via `BRAND_CONFIG.logoUrl` (`/assets/aistudio/image_096f030f.png`) and used unchanged in the loading screen, header, footer, and favicon (`src/app/layout.tsx`).

### 2. Replacing Sample Products
1. Open `src/data/storeData.ts` and locate the **`PRODUCTS`** array (each placeholder item is marked `sampleNote: 'SAMPLE – replace'`).
2. Update each item’s `name`, `marathiName`, `price`, `originalPrice`, `category`, `finish` (`'gold-plated'` or `'silver-plated'`), `primaryImageKey`, `hoverImageKey`, `shortDescription`, and `craftDetails`.
3. Set `isNewArrival: true` for items appearing in **New Arrivals**, `isBestSeller: true` for **Customer Favourites**, and `soldOut: true` to display the greyed-out **Sold Out** state.

### 3. Editing Text, Menus, Announcements & Brand Story
- **Announcement bar messages**: Edit `ANNOUNCEMENTS` in `src/data/storeData.ts`.
- **WhatsApp number, Instagram handle, free shipping threshold (₹2,500), and Buy-3-Get-10%-OFF discount**: Edit `BRAND_CONFIG` in `src/data/storeData.ts`.
- **Mega Menu columns & links**: Edit `MEGA_MENU_SECTIONS` in `src/data/storeData.ts`.
- **Brand Story placeholder**: Open `src/components/BrandStory.tsx` and replace `[Add your brand story here]` with your founder story.
- **Testimonials & Events**: Edit `TESTIMONIALS` and `UPCOMING_EVENTS` in `src/data/storeData.ts`.

### 4. Connecting to Shopify or Another Commerce Platform
- Replace the static `PRODUCTS` array in `src/data/storeData.ts` with a fetch hook against the Shopify Storefront GraphQL API (`products` query).
- Swap the `localStorage` cart handlers in `src/App.tsx` (`handleAddToCart`, `handleUpdateQty`, `handleRemoveItem`) with Shopify `cartCreate` / `cartLinesAdd` mutations, and point the **Proceed to Checkout** CTA in `src/components/CartDrawer.tsx` to `cart.checkoutUrl`.
