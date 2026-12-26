/**
 * ============================================================================
 * VAIBHAI SAJ — CENTRALIZED STOREFRONT DATA
 * ============================================================================
 * All brand text, image paths, navigation menus, categories, sample products,
 * stories, testimonials, and events live in this single file so you can swap
 * photos, update pricing, or connect to Shopify / a headless store API easily.
 * ============================================================================
 */

export interface ImageAsset {
  url: string;
  alt: string;
  objectPosition?: string;
}

export interface AnnouncementItem {
  id: string;
  text: string;
  marathiTag?: string;
}

export interface MenuColumn {
  heading: string;
  marathiHeading?: string;
  items: {
    label: string;
    filterKey: string;
  }[];
}

export interface MegaMenuSection {
  id: string;
  label: string;
  marathiLabel?: string;
  columns?: MenuColumn[];
  simpleItems?: {
    label: string;
    subtitle?: string;
    filterKey: string;
  }[];
  featured?: {
    title: string;
    marathiTitle: string;
    caption: string;
    imageKey: keyof typeof IMAGES;
    filterKey: string;
  };
}

export interface ArchCategory {
  id: string;
  name: string;
  marathiName: string;
  imageKey: keyof typeof IMAGES;
  filterKey: string;
}

export interface Product {
  id: string;
  /** Clearly marked SAMPLE – replace when connecting real inventory */
  sampleNote: string;
  name: string;
  marathiName: string;
  category: string;
  finish: 'gold-plated' | 'silver-plated';
  occasion?: 'mehendi' | 'haldi' | 'sangeet' | 'wedding' | 'festive';
  price: number;
  originalPrice?: number;
  tag?: 'NEW' | '30% OFF' | 'BEST SELLER';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  soldOut?: boolean;
  primaryImageKey: keyof typeof IMAGES;
  hoverImageKey: keyof typeof IMAGES;
  shortDescription: string;
  craftDetails: string[];
}

export interface CollectionStory {
  id: string;
  englishTitle: string;
  marathiTitle: string;
  story: string;
  imageKey: keyof typeof IMAGES;
  filterKey: string;
}

export interface Testimonial {
  id: string;
  label: string; // Clearly marked "Sample review"
  quote: string;
  author: string;
  city: string;
  occasion: string;
  rating: number;
}

export interface InstagramPost {
  id: string;
  imageKey: keyof typeof IMAGES;
  caption: string;
  marathiTag: string;
}

export interface HeritageGuideItem {
  id: string;
  marathiTitle: string;
  englishTitle: string;
  era: string;
  description: string;
  imageKey: keyof typeof IMAGES;
  filterKey: string;
}

export interface StoreEvent {
  id: string;
  title: string;
  marathiTitle: string;
  date: string;
  city: string;
  venue: string;
  description: string;
}

/* ============================================================================
   1. BRAND CONFIGURATION
   ============================================================================ */

export const BRAND_CONFIG = {
  name: 'Vaibhai Saj',
  marathiName: 'वैभई साज',
  tagline: 'Traditional Maharashtrian Heritage Jewellery',
  logoUrl: '/assets/aistudio/image_096f030f.png',
  freeShippingThreshold: 2500,
  bundlePromoMinQty: 3,
  bundlePromoDiscountRate: 0.1, // Buy Any 3, Get Extra 10% OFF
  instagramHandle: '@vaibhaisaj',
  whatsappNumber: '919820000000', // Replace with real WhatsApp business number
  whatsappPrefill: 'Namaskar Vaibhai Saj! I would like to enquire about your Maharashtrian jewellery collection.',
  email: 'namaskar@vaibhaisaj.in',
  phone: '+91 98200 00000',
  copyright: '© 2026 Vaibhai Saj. Crafted with tradition.',
} as const;

/* ============================================================================
   2. CENTRALIZED IMAGE MAP
   Swap any URL below with your own product photography; focal positions
   (`objectPosition`) keep each arch and 4:5 card balanced.
   ============================================================================ */

export const IMAGES = {
  heroBride: {
    url: '/images/hero_maharashtrian_bride_1796148957561.jpg',
    alt: 'Maharashtrian bride in turmeric-yellow Paithani silk saree adorned with pearl Nath, Kolhapuri Saaj, and emerald green bangles amid marigold garlands and brass temple lamps',
    objectPosition: '68% 22%',
  },
  goldCollection: {
    url: '/images/collection_gold_heirloom_1796148956959.jpg',
    alt: 'Gold-plated Maharashtrian heirloom jewellery including Kolhapuri Saaj, pearl Tanmani, Putli Haar, and carved Zumke on raw ivory silk',
    objectPosition: '50% 48%',
  },
  silverCollection: {
    url: '/images/collection_silver_grace_1796148957910.jpg',
    alt: 'Silver-plated Maharashtrian jewellery including silver Tanmani, chased bangles, Bugadi ear cuffs, jhumkas, and ghungroo anklets',
    objectPosition: '50% 45%',
  },
  nathAndBangles: {
    url: '/images/product_nath_bangles_1796148959441.jpg',
    alt: 'Traditional Maharashtrian Brahmani pearl-and-gold Nath nose ring with crimson stone beside emerald hirva chuda bangles and engraved gold Tode',
    objectPosition: '42% 62%',
  },
  chokerAndMangalsutra: {
    url: '/images/product_choker_mangalsutra_1796148960338.jpg',
    alt: 'Pearl Chinchpetti choker, double-vati black-bead Mangalsutra, and woven gold Thushi beside a glowing brass diya',
    objectPosition: '50% 42%',
  },
  heritageAtelier: {
    url: '/images/craft_heritage_wada_1796148964076.jpg',
    alt: 'Traditional Maharashtrian jewellery atelier inside a sunlit Peshwa-era wooden wada with folded burgundy Paithani silk, brass samai lamp, and handcrafted gold ornaments',
    objectPosition: '46% 52%',
  },
  // Curated editorial focal crops (swap individually when product shoots are ready)
  cropWeddingSet: {
    url: '/images/product_choker_mangalsutra_1796148960338.jpg',
    alt: 'Complete Maharashtrian bridal jewellery suite with Chinchpetti pearl choker, double-vati Mangalsutra, and gold Thushi beside a glowing brass diya',
    objectPosition: '50% 45%',
  },
  cropNecklaceGold: {
    url: '/images/collection_gold_heirloom_1796148956959.jpg',
    alt: 'Gold-plated Kolhapuri Saaj and Putli Haar heirloom necklaces',
    objectPosition: '50% 78%',
  },
  cropTanmani: {
    url: '/images/collection_gold_heirloom_1796148956959.jpg',
    alt: 'Pearl-clustered Maharashtrian Tanmani necklace with antique gold pendant',
    objectPosition: '36% 36%',
  },
  cropChoker: {
    url: '/images/product_choker_mangalsutra_1796148960338.jpg',
    alt: 'Regal pearl Chinchpetti bridal choker with antique gold filigree centrepiece',
    objectPosition: '36% 24%',
  },
  cropThushi: {
    url: '/images/product_choker_mangalsutra_1796148960338.jpg',
    alt: 'Handwoven gold bead Maharashtrian Thushi choker',
    objectPosition: '46% 84%',
  },
  cropMangalsutra: {
    url: '/images/product_choker_mangalsutra_1796148960338.jpg',
    alt: 'Traditional Maharashtrian double-vati gold and black-bead Mangalsutra',
    objectPosition: '50% 60%',
  },
  cropBanglesGreen: {
    url: '/images/product_nath_bangles_1796148959441.jpg',
    alt: 'Emerald hirva chuda glass bangles paired with antique engraved gold Tode kadas',
    objectPosition: '78% 45%',
  },
  cropEarringsGold: {
    url: '/images/collection_gold_heirloom_1796148956959.jpg',
    alt: 'Handcrafted gold-plated Maharashtrian Zumke jhumka earrings with pearl drops',
    objectPosition: '88% 58%',
  },
  cropEarringsTemple: {
    url: '/images/craft_heritage_wada_1796148964076.jpg',
    alt: 'Antique gold chandbali and temple earrings displayed on velvet in a wada courtyard',
    objectPosition: '28% 76%',
  },
  cropSilverTanmani: {
    url: '/images/collection_silver_grace_1796148957910.jpg',
    alt: 'Moonlit silver-plated pearl Tanmani choker with crimson filigree accents',
    objectPosition: '32% 35%',
  },
  cropSilverBangles: {
    url: '/images/collection_silver_grace_1796148957910.jpg',
    alt: 'Chased silver-plated heritage bangles with fine rava bead detailing',
    objectPosition: '84% 38%',
  },
  cropSilverAnklets: {
    url: '/images/collection_silver_grace_1796148957910.jpg',
    alt: 'Delicate silver-plated ghungroo payal anklets resting on natural travertine',
    objectPosition: '50% 82%',
  },
  cropSilverBugadi: {
    url: '/images/collection_silver_grace_1796148957910.jpg',
    alt: 'Sculpted silver-plated Maharashtrian Bugadi ear cuffs with pearl droplets',
    objectPosition: '46% 60%',
  },
  cropPaithaniBangles: {
    url: '/images/craft_heritage_wada_1796148964076.jpg',
    alt: 'Gold bangles and pearl haar beside a folded burgundy Paithani silk saree',
    objectPosition: '58% 82%',
  },
} satisfies Record<string, ImageAsset>;

/* ============================================================================
   3. ANNOUNCEMENT BAR MESSAGES (Editable)
   ============================================================================ */

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'wedding-sale',
    text: '🎺 Wedding Season Sale is LIVE! Buy Any 3, Get Extra 10% OFF',
  },
  {
    id: 'free-shipping',
    text: 'Free Shipping on orders above ₹2,500 across India',
  },
  {
    id: 'cod-available',
    text: 'Cash on Delivery Available · Handcrafted Maharashtrian Heritage',
  },
];

/* ============================================================================
   4. NAVIGATION & MEGA MENU DATA
   ============================================================================ */

export const MEGA_MENU_SECTIONS: Record<string, MegaMenuSection> = {
  'gold-plated': {
    id: 'gold-plated',
    label: 'Gold-Plated Collection',
    marathiLabel: 'सुवर्ण संग्रह',
    columns: [
      {
        heading: 'Necklaces',
        marathiHeading: 'हार व माळा',
        items: [
          { label: 'Kolhapuri Saaj', filterKey: 'sub:Kolhapuri Saaj' },
          { label: 'Tanmani', filterKey: 'sub:Tanmani' },
          { label: 'Haar', filterKey: 'sub:Haar' },
          { label: 'Putli Haar', filterKey: 'sub:Putli Haar' },
          { label: 'Jondhalemani Poth', filterKey: 'sub:Jondhalemani Poth' },
          { label: 'Maal', filterKey: 'sub:Maal' },
        ],
      },
      {
        heading: 'Chokers',
        marathiHeading: 'गळ्यातील साज',
        items: [
          { label: 'Belpantik', filterKey: 'sub:Belpantik' },
          { label: 'Badampetti', filterKey: 'sub:Badampetti' },
          { label: 'Chinchpetti', filterKey: 'sub:Chinchpetti' },
          { label: 'Vajrateek', filterKey: 'sub:Vajrateek' },
          { label: 'Laffa', filterKey: 'sub:Laffa' },
          { label: 'Taramandal', filterKey: 'sub:Taramandal' },
          { label: 'Thushi', filterKey: 'sub:Thushi' },
          { label: 'Chitaang & Sari', filterKey: 'sub:Chitaang & Sari' },
          { label: 'Devi Choker', filterKey: 'sub:Devi Choker' },
        ],
      },
      {
        heading: 'Earrings',
        marathiHeading: 'कानातील दागिने',
        items: [
          { label: 'Zumke', filterKey: 'sub:Zumke' },
          { label: 'Kaan / Karnaphool', filterKey: 'sub:Kaan/Karnaphool' },
          { label: 'Kudi', filterKey: 'sub:Kudi' },
          { label: 'KaanVel', filterKey: 'sub:KaanVel' },
          { label: 'Bugadi', filterKey: 'sub:Bugadi' },
        ],
      },
      {
        heading: 'More Gold Adornments',
        marathiHeading: 'इतर दागिने',
        items: [
          { label: 'Bangles', filterKey: 'cat:Bangles' },
          { label: 'Nath', filterKey: 'cat:Nath' },
          { label: 'Armlet', filterKey: 'cat:Bajubandh' },
          { label: 'Hair Accessories', filterKey: 'cat:Hair Accessories' },
          { label: 'Finger Rings', filterKey: 'cat:Finger Rings' },
          { label: 'Mangalsutra', filterKey: 'cat:Mangalsutra' },
        ],
      },
    ],
    featured: {
      title: 'Suvarna Sangraha',
      marathiTitle: 'सुवर्ण संग्रह',
      caption: '24K antique-matte gold plating inspired by Peshwa court heirlooms.',
      imageKey: 'goldCollection',
      filterKey: 'finish:gold-plated',
    },
  },
  'silver-plated': {
    id: 'silver-plated',
    label: 'Silver-Plated Collection',
    marathiLabel: 'रजत संग्रह',
    columns: [
      {
        heading: 'Necklaces',
        marathiHeading: 'हार व माळा',
        items: [
          { label: 'Tanmani', filterKey: 'finish:silver-plated|Tanmani' },
          { label: 'Kolhapuri Saaj', filterKey: 'finish:silver-plated|Kolhapuri Saaj' },
          { label: 'Maal', filterKey: 'finish:silver-plated|Maal' },
          { label: 'Haar', filterKey: 'finish:silver-plated|Haar' },
          { label: 'Choker', filterKey: 'finish:silver-plated|Chokers' },
        ],
      },
      {
        heading: 'Earrings',
        marathiHeading: 'कानातील दागिने',
        items: [
          { label: 'Zumke', filterKey: 'finish:silver-plated|Zumke' },
          { label: 'Kaan / Karnaphool', filterKey: 'finish:silver-plated|Karnaphool' },
          { label: 'Kudi', filterKey: 'finish:silver-plated|Kudi' },
          { label: 'Bugadi', filterKey: 'finish:silver-plated|Bugadi' },
        ],
      },
      {
        heading: 'Wrists, Feet & Bridal',
        marathiHeading: 'संपूर्ण रजत साज',
        items: [
          { label: 'Bangles', filterKey: 'finish:silver-plated|Bangles' },
          { label: 'Nath', filterKey: 'finish:silver-plated|Nath' },
          { label: 'Hair Accessories', filterKey: 'finish:silver-plated|Hair Accessories' },
          { label: 'Anklets', filterKey: 'cat:Anklets' },
          { label: 'Armlets', filterKey: 'cat:Bajubandh' },
          { label: 'Finger Rings', filterKey: 'cat:Finger Rings' },
          { label: 'Toe Rings', filterKey: 'cat:Toe Rings' },
          { label: 'Mangalsutra', filterKey: 'finish:silver-plated|Mangalsutra' },
        ],
      },
    ],
    featured: {
      title: 'Rajat Sangraha',
      marathiTitle: 'रजत संग्रह',
      caption: 'Luminous moonlit silver finishes crafted for quiet everyday elegance.',
      imageKey: 'silverCollection',
      filterKey: 'finish:silver-plated',
    },
  },
  'lagna-ghar': {
    id: 'lagna-ghar',
    label: 'Lagna Ghar',
    marathiLabel: 'लग्न घर',
    simpleItems: [
      {
        label: 'Mehendi',
        subtitle: 'मेहेंदी · Delicate pearls, Bugadi & emerald accents',
        filterKey: 'occasion:mehendi',
      },
      {
        label: 'Haldi',
        subtitle: 'हळद · Warm marigold gold, Thushi & floral Nath',
        filterKey: 'occasion:haldi',
      },
      {
        label: 'Sangeet',
        subtitle: 'संगीत · Luminous Tanmani, Chinchpetti & Zumke',
        filterKey: 'occasion:sangeet',
      },
    ],
    featured: {
      title: 'The Bridal Trousseau',
      marathiTitle: 'वधूचा साज',
      caption: 'Curated suites for every sacred Maharashtrian wedding ceremony.',
      imageKey: 'cropWeddingSet',
      filterKey: 'cat:Wedding Sets',
    },
  },
  'shop-by-category': {
    id: 'shop-by-category',
    label: 'Shop by Category',
    marathiLabel: 'दागिन्यांचे प्रकार',
    columns: [
      {
        heading: 'Neck & Face',
        items: [
          { label: 'Necklaces', filterKey: 'cat:Necklaces' },
          { label: 'Chokers', filterKey: 'cat:Chokers' },
          { label: 'Nath', filterKey: 'cat:Nath' },
          { label: 'Mangalsutra', filterKey: 'cat:Mangalsutra' },
          { label: 'Earrings', filterKey: 'cat:Earrings' },
        ],
      },
      {
        heading: 'Hands, Arms & Feet',
        items: [
          { label: 'Bangles', filterKey: 'cat:Bangles' },
          { label: 'Bajubandh', filterKey: 'cat:Bajubandh' },
          { label: 'Finger Rings', filterKey: 'cat:Finger Rings' },
          { label: 'Anklets', filterKey: 'cat:Anklets' },
          { label: 'Toe Rings', filterKey: 'cat:Toe Rings' },
        ],
      },
    ],
    featured: {
      title: 'Shop by Adornment',
      marathiTitle: 'पारंपरिक अलंकार',
      caption: 'Explore timeless silhouettes treasured across generations.',
      imageKey: 'nathAndBangles',
      filterKey: 'all',
    },
  },
  'shop-by-price': {
    id: 'shop-by-price',
    label: 'Shop by Price',
    marathiLabel: 'किमतीनुसार',
    simpleItems: [
      { label: 'Under ₹500', subtitle: 'Everyday Nath, Bugadi & Jodve', filterKey: 'price:0-500' },
      { label: '₹500 – ₹1,000', subtitle: 'Festive Zumke, Thushi & Bangles', filterKey: 'price:500-1000' },
      { label: '₹1,000 – ₹2,500', subtitle: 'Heirloom Tanmani, Chinchpetti & Haar', filterKey: 'price:1000-2500' },
      { label: 'Above ₹2,500', subtitle: 'Grand Kolhapuri Saaj & Bridal Suites', filterKey: 'price:2500-99999' },
    ],
    featured: {
      title: 'Wedding Season Privilege',
      marathiTitle: 'लग्नसराई विशेष',
      caption: 'Buy Any 3 ornaments and receive an extra 10% off at checkout.',
      imageKey: 'chokerAndMangalsutra',
      filterKey: 'all',
    },
  },
};

/* ============================================================================
   5. ARCH CATEGORY SHOWCASE ("Shop by Adornment")
   ============================================================================ */

export const ARCH_CATEGORIES: ArchCategory[] = [
  { id: 'wedding-sets', name: 'Wedding Sets', marathiName: 'लग्न संच', imageKey: 'cropWeddingSet', filterKey: 'cat:Wedding Sets' },
  { id: 'necklaces', name: 'Necklaces', marathiName: 'हार व माळा', imageKey: 'cropNecklaceGold', filterKey: 'cat:Necklaces' },
  { id: 'chokers', name: 'Chokers', marathiName: 'ठुशी व चिंचपेटी', imageKey: 'cropChoker', filterKey: 'cat:Chokers' },
  { id: 'bangles', name: 'Bangles', marathiName: 'बांगड्या व तोडे', imageKey: 'cropBanglesGreen', filterKey: 'cat:Bangles' },
  { id: 'earrings', name: 'Earrings', marathiName: 'झुमके व बुगडी', imageKey: 'cropEarringsGold', filterKey: 'cat:Earrings' },
  { id: 'nath', name: 'Nath', marathiName: 'ब्राम्हणी नथ', imageKey: 'nathAndBangles', filterKey: 'cat:Nath' },
  { id: 'mangalsutra', name: 'Mangalsutra', marathiName: 'मंगळसूत्र', imageKey: 'cropMangalsutra', filterKey: 'cat:Mangalsutra' },
  { id: 'bajubandh', name: 'Bajubandh', marathiName: 'वाकी व बाजूबंद', imageKey: 'cropPaithaniBangles', filterKey: 'cat:Bajubandh' },
  { id: 'anklets', name: 'Anklets', marathiName: 'पैंजण', imageKey: 'cropSilverAnklets', filterKey: 'cat:Anklets' },
  { id: 'toe-rings', name: 'Toe Rings', marathiName: 'जोडवे', imageKey: 'cropSilverBugadi', filterKey: 'cat:Toe Rings' },
];

/* ============================================================================
   6. SAMPLE PRODUCT CATALOG
   Every item is clearly marked "SAMPLE – replace" with invented names & prices.
   ============================================================================ */

export const PRODUCTS: Product[] = [
  // ---- NEW ARRIVALS (4 Primary Cards) ----
  {
    id: 'vs-sample-01',
    sampleNote: 'SAMPLE – replace',
    name: 'Moti Gajra Tanmani – Sample',
    marathiName: 'मोती गजरा तन्मणी',
    category: 'Necklaces',
    finish: 'gold-plated',
    occasion: 'sangeet',
    price: 1650,
    originalPrice: 2200,
    tag: 'NEW',
    isNewArrival: true,
    primaryImageKey: 'cropTanmani',
    hoverImageKey: 'goldCollection',
    shortDescription: 'Five-strand ivory pearl Tanmani anchored by a hand-chased antique gold pendal with dangling moti drops.',
    craftDetails: ['Micro antique-gold plating', 'Hand-strung lustrous faux pearls', 'Adjustable silk dori'],
  },
  {
    id: 'vs-sample-02',
    sampleNote: 'SAMPLE – replace',
    name: 'Peshwai Brahmani Nath – Sample',
    marathiName: 'पेशवाई ब्राम्हणी नथ',
    category: 'Nath',
    finish: 'gold-plated',
    occasion: 'haldi',
    price: 490,
    originalPrice: 700,
    tag: '30% OFF',
    isNewArrival: true,
    primaryImageKey: 'nathAndBangles',
    hoverImageKey: 'cropWeddingSet',
    shortDescription: 'Graceful crescent Brahmani Nath woven in miniature ivory pearls with a singular deep crimson stone accent.',
    craftDetails: ['Feather-light clip-on / pierced options', 'Traditional Kolhapuri filigree', 'Skin-friendly finish'],
  },
  {
    id: 'vs-sample-03',
    sampleNote: 'SAMPLE – replace',
    name: 'Chinchpetti Moti Choker – Sample',
    marathiName: 'चिंचपेटी मोती चोकर',
    category: 'Chokers',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 1450,
    originalPrice: 1950,
    tag: 'NEW',
    isNewArrival: true,
    primaryImageKey: 'cropChoker',
    hoverImageKey: 'chokerAndMangalsutra',
    shortDescription: 'Four-line pearl Chinchpetti framing an heirloom floral medallion inlaid with emerald and ruby accents.',
    craftDetails: ['Antique matte 24K gold tone', 'Soft velvet-backed clasp', 'Ideal for Nauvari & Paithani'],
  },
  {
    id: 'vs-sample-04',
    sampleNote: 'SAMPLE – replace',
    name: 'Chandrakor Silver Tanmani – Sample',
    marathiName: 'चंद्रकोर रजत तन्मणी',
    category: 'Necklaces',
    finish: 'silver-plated',
    occasion: 'mehendi',
    price: 1290,
    originalPrice: 1850,
    tag: '30% OFF',
    isNewArrival: true,
    primaryImageKey: 'cropSilverTanmani',
    hoverImageKey: 'silverCollection',
    shortDescription: 'Cool moonlit silver-plated pearl Tanmani featuring finely chased filigree medallions for understated grace.',
    craftDetails: ['Tarnish-resistant silver plating', 'Triple-strand pearl weave', 'Handcrafted floral clasp'],
  },

  // ---- CUSTOMER FAVOURITES / BEST SELLERS (6 Cards including 1 Sold Out) ----
  {
    id: 'vs-sample-05',
    sampleNote: 'SAMPLE – replace',
    name: 'Shahi Kolhapuri Saaj – Sample',
    marathiName: 'शाही कोल्हापुरी साज',
    category: 'Necklaces',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 2650,
    originalPrice: 3400,
    tag: 'BEST SELLER',
    isBestSeller: true,
    primaryImageKey: 'cropNecklaceGold',
    hoverImageKey: 'goldCollection',
    shortDescription: 'Classic 21-motif Kolhapuri Saaj with sacred leaf emblems, central taviz pendant, and hand-braided silk tie.',
    craftDetails: ['21 auspicious carved motifs', 'Heirloom matte gold finish', 'Arrives in keepsake box'],
  },
  {
    id: 'vs-sample-06',
    sampleNote: 'SAMPLE – replace',
    name: 'Wada Putli Haar – Sample',
    marathiName: 'वाडा पुतळी हार',
    category: 'Necklaces',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 2150,
    originalPrice: 2800,
    tag: 'BEST SELLER',
    isBestSeller: true,
    primaryImageKey: 'goldCollection',
    hoverImageKey: 'cropNecklaceGold',
    shortDescription: 'Traditional Lakshmi-coin Putli Haar suspended gracefully along delicate gold rava beads.',
    craftDetails: ['Intricately embossed temple coins', 'Lightweight drape for long ceremonies', 'Antique gold polish'],
  },
  {
    id: 'vs-sample-07',
    sampleNote: 'SAMPLE – replace',
    name: 'Ghungroo Rajat Payal – Sample',
    marathiName: 'घुंगरू रजत पैंजण',
    category: 'Anklets',
    finish: 'silver-plated',
    occasion: 'mehendi',
    price: 890,
    originalPrice: 1150,
    tag: 'BEST SELLER',
    isBestSeller: true,
    primaryImageKey: 'cropSilverAnklets',
    hoverImageKey: 'silverCollection',
    shortDescription: 'Whisper-soft silver-plated anklets lined with miniature hand-tuned ghungroo bells.',
    craftDetails: ['Pair of 2 anklets', 'Secure S-hook closure', 'Soft antique silver tone'],
  },
  {
    id: 'vs-sample-08',
    sampleNote: 'SAMPLE – replace',
    name: 'Double-Vati Mangalsutra – Sample',
    marathiName: 'दोन वाटी मंगळसूत्र',
    category: 'Mangalsutra',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 1350,
    originalPrice: 1750,
    tag: 'BEST SELLER',
    isBestSeller: true,
    primaryImageKey: 'cropMangalsutra',
    hoverImageKey: 'chokerAndMangalsutra',
    shortDescription: 'Twin filigree gold vati cups suspended on a traditional double-line black-bead and gold-bead chain.',
    craftDetails: ['24-inch traditional length', 'Fine jaali engraving on both vatis', 'Daily & festive wear'],
  },
  {
    id: 'vs-sample-09',
    sampleNote: 'SAMPLE – replace',
    name: 'Peshwai Thushi Choker – Sample',
    marathiName: 'पेशवाई ठुशी',
    category: 'Chokers',
    finish: 'gold-plated',
    occasion: 'haldi',
    price: 980,
    originalPrice: 1350,
    tag: 'BEST SELLER',
    isBestSeller: true,
    soldOut: true, // Demonstrates Sold Out visual & disabled state
    primaryImageKey: 'cropThushi',
    hoverImageKey: 'chokerAndMangalsutra',
    shortDescription: 'Closely woven golden bead Thushi designed to rest softly at the collarbone with heritage warmth.',
    craftDetails: ['Hand-knitted golden beads', 'Soft cotton inner cord', 'Restocking soon'],
  },
  {
    id: 'vs-sample-10',
    sampleNote: 'SAMPLE – replace',
    name: 'Kaan-Zumke Temple Drops – Sample',
    marathiName: 'पारंपरिक सुवर्ण झुमके',
    category: 'Earrings',
    finish: 'gold-plated',
    occasion: 'sangeet',
    price: 780,
    originalPrice: 1050,
    tag: 'BEST SELLER',
    isBestSeller: true,
    primaryImageKey: 'cropEarringsGold',
    hoverImageKey: 'cropEarringsTemple',
    shortDescription: 'Bell-shaped dome Zumke fringed with creamy pearl clusters and deep ruby beads.',
    craftDetails: ['Balanced weight for all-day comfort', 'Push-back secure stem', 'Antique matte finish'],
  },

  // ---- ADDITIONAL CATALOG PIECES (for rich Category / MegaMenu browsing) ----
  {
    id: 'vs-sample-11',
    sampleNote: 'SAMPLE – replace',
    name: 'Nakshidar Gold Tode Pair – Sample',
    marathiName: 'नक्षीदार तोडे',
    category: 'Bangles',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 1580,
    originalPrice: 2100,
    primaryImageKey: 'cropBanglesGreen',
    hoverImageKey: 'cropPaithaniBangles',
    shortDescription: 'Deeply carved floral Tode kadas crafted to frame traditional emerald hirva chuda glass bangles.',
    craftDetails: ['Screw-hinged opening', 'Available in sizes 2.4, 2.6, 2.8', 'Pair of 2 kadas'],
  },
  {
    id: 'vs-sample-12',
    sampleNote: 'SAMPLE – replace',
    name: 'Mayur Silver Bugadi – Sample',
    marathiName: 'मयूर रजत बुगडी',
    category: 'Earrings',
    finish: 'silver-plated',
    occasion: 'mehendi',
    price: 420,
    originalPrice: 590,
    primaryImageKey: 'cropSilverBugadi',
    hoverImageKey: 'silverCollection',
    shortDescription: 'Sculpted upper-ear Bugadi cuffs edged with tiny ivory pearls, requiring no upper piercing.',
    craftDetails: ['Gentle screw-press fit', 'Oxidised silver detailing', 'Pair of 2 ear cuffs'],
  },
  {
    id: 'vs-sample-13',
    sampleNote: 'SAMPLE – replace',
    name: 'Rajwada Bridal Suite – Sample',
    marathiName: 'राजवाडा वधू संच',
    category: 'Wedding Sets',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 4450,
    originalPrice: 5600,
    primaryImageKey: 'cropWeddingSet',
    hoverImageKey: 'goldCollection',
    shortDescription: 'Complete 5-piece Maharashtrian bridal ensemble featuring Kolhapuri Saaj, Chinchpetti, Nath, Zumke, and Tode.',
    craftDetails: ['Complete bridal curation', 'Velvet heirloom presentation box', 'Complimentary express shipping'],
  },
  {
    id: 'vs-sample-14',
    sampleNote: 'SAMPLE – replace',
    name: 'Chased Rajat Kada Pair – Sample',
    marathiName: 'रजत नक्षी कडे',
    category: 'Bangles',
    finish: 'silver-plated',
    occasion: 'festive',
    price: 940,
    originalPrice: 1250,
    primaryImageKey: 'cropSilverBangles',
    hoverImageKey: 'silverCollection',
    shortDescription: 'Finely beaded silver-plated heritage kadas pairing effortlessly with handloom cottons and silks.',
    craftDetails: ['Fine rava bead border', 'Comfortable rounded inner edge', 'Pair of 2 bangles'],
  },
  {
    id: 'vs-sample-15',
    sampleNote: 'SAMPLE – replace',
    name: 'Peshwai Vaki Bajubandh – Sample',
    marathiName: 'पेशवाई वाकी',
    category: 'Bajubandh',
    finish: 'gold-plated',
    occasion: 'wedding',
    price: 1180,
    originalPrice: 1550,
    primaryImageKey: 'cropPaithaniBangles',
    hoverImageKey: 'heritageAtelier',
    shortDescription: 'Regal traditional Maharashtrian armlet adorned with woven gold filigree and silk tassel ties.',
    craftDetails: ['Adjustable woven resham tie', 'Traditional temple carving', 'Sold as single or pair'],
  },
  {
    id: 'vs-sample-16',
    sampleNote: 'SAMPLE – replace',
    name: 'Kamal Rajat Jodve – Sample',
    marathiName: 'कमळ रजत जोडवे',
    category: 'Toe Rings',
    finish: 'silver-plated',
    occasion: 'haldi',
    price: 360,
    originalPrice: 480,
    primaryImageKey: 'cropSilverBugadi',
    hoverImageKey: 'cropSilverAnklets',
    shortDescription: 'Adjustable lotus-etched silver-plated toe rings crafted for graceful daily wear.',
    craftDetails: ['Open adjustable band', 'Smooth snag-free interior', 'Pair of 2 toe rings'],
  },
];

/* ============================================================================
   7. EDITORIAL COLLECTION STORIES (6 Alternating Blocks)
   ============================================================================ */

export const COLLECTION_STORIES: CollectionStory[] = [
  {
    id: 'story-necklaces',
    englishTitle: 'Necklaces',
    marathiTitle: 'हार व कोल्हापुरी साज',
    story:
      'From the twenty-one sacred motifs of the Kolhapuri Saaj to the quiet cadence of a Putli Haar, each strand carries the grace of a Peshwa-era heirloom room.',
    imageKey: 'goldCollection',
    filterKey: 'cat:Necklaces',
  },
  {
    id: 'story-chokers',
    englishTitle: 'Chokers',
    marathiTitle: 'चिंचपेटी व ठुशी',
    story:
      'Woven closely to rest upon the collarbone, our Chinchpetti pearls and golden Thushi beads frame a Paithani pallu with understated royal poise.',
    imageKey: 'cropChoker',
    filterKey: 'cat:Chokers',
  },
  {
    id: 'story-earrings',
    englishTitle: 'Earrings',
    marathiTitle: 'झुमके, कुडी व बुगडी',
    story:
      'Delicate Zumke bells, pearl-rimmed Bugadi ear cuffs, and heirloom KaanVel chains crafted to move gently with every turn of the head.',
    imageKey: 'cropEarringsTemple',
    filterKey: 'cat:Earrings',
  },
  {
    id: 'story-bangles',
    englishTitle: 'Bangles',
    marathiTitle: 'तोडे, पाटल्या व बांगड्या',
    story:
      'Engraved antique Tode and chased silver kadas designed to embrace emerald hirva chuda glass bangles with timeless ceremonial warmth.',
    imageKey: 'cropBanglesGreen',
    filterKey: 'cat:Bangles',
  },
  {
    id: 'story-nath',
    englishTitle: 'Nath',
    marathiTitle: 'नथ — महाराष्ट्राचा अभिमान',
    story:
      'नथ – the pride of every Maharashtrian bride. Woven in fine pearls and antique gold filigree, it completes the silhouette before a single word is spoken.',
    imageKey: 'nathAndBangles',
    filterKey: 'cat:Nath',
  },
  {
    id: 'story-mangalsutra',
    englishTitle: 'Mangalsutra',
    marathiTitle: 'मंगळसूत्र — सौभाग्याचा साज',
    story:
      'Sacred twin vatis and hand-strung black beads brought together with quiet artistry—honouring vows meant to be worn effortlessly every day.',
    imageKey: 'cropMangalsutra',
    filterKey: 'cat:Mangalsutra',
  },
];

/* ============================================================================
   8. TESTIMONIALS (Placeholder Reviews — Clearly Labelled)
   ============================================================================ */

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    label: 'Sample review',
    quote:
      'The Brahmani Nath and Kolhapuri Saaj looked indistinguishable from heirloom family gold on my wedding morning. Every aunt asked which heritage jeweller in Pune crafted them.',
    author: 'Sayali Deshmukh',
    city: 'Pune',
    occasion: 'Bridal Trousseau',
    rating: 5,
  },
  {
    id: 'rev-2',
    label: 'Sample review',
    quote:
      'I ordered the silver-plated Tanmani and Bugadi for Gudi Padwa. The matte finish feels so refined—never loud or brassy—and the velvet keepsake box made unboxing a joy.',
    author: 'Mrunal Kulkarni',
    city: 'Mumbai',
    occasion: 'Festive Gifting',
    rating: 5,
  },
  {
    id: 'rev-3',
    label: 'Sample review',
    quote:
      'Wore the Chinchpetti choker and Zumke throughout a ten-hour reception with zero heaviness. Vaibhai Saj captures authentic Maharashtrian design at a truly welcoming price.',
    author: 'Aarti Joshi',
    city: 'Nagpur',
    occasion: 'Family Wedding',
    rating: 5,
  },
];

/* ============================================================================
   9. INSTAGRAM & EVENTS DATA
   ============================================================================ */

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    imageKey: 'cropWeddingSet',
    caption: 'Bridal trousseau curation — Chinchpetti pearls, Mangalsutra & golden Thushi.',
    marathiTag: 'लग्नसराई',
  },
  {
    id: 'ig-2',
    imageKey: 'nathAndBangles',
    caption: 'Hirva chuda & engraved gold Tode — a timeless pairing.',
    marathiTag: 'हिरवा चुडा',
  },
  {
    id: 'ig-3',
    imageKey: 'goldCollection',
    caption: 'Suvarna Sangraha heirlooms laid out on raw ivory silk.',
    marathiTag: 'सुवर्ण संग्रह',
  },
  {
    id: 'ig-4',
    imageKey: 'silverCollection',
    caption: 'Quiet moonlit silver finishes for intimate evenings.',
    marathiTag: 'रजत संग्रह',
  },
  {
    id: 'ig-5',
    imageKey: 'chokerAndMangalsutra',
    caption: 'Evening samai glow over Chinchpetti & double-vati Mangalsutra.',
    marathiTag: 'सौभाग्य साज',
  },
  {
    id: 'ig-6',
    imageKey: 'heritageAtelier',
    caption: 'Inside the craft table: Paithani folds and hand-chased gold.',
    marathiTag: 'हस्तकला',
  },
];

export const UPCOMING_EVENTS: StoreEvent[] = [
  {
    id: 'evt-pune',
    title: 'Lagnasarai Bridal Showcase',
    marathiTitle: 'लग्नसराई वधू प्रदर्शन',
    date: '18 – 20 December 2026',
    city: 'Pune',
    venue: 'Bhandarkar Road Heritage Pavilion',
    description:
      'Private bridal styling consultations, live Nath fitting, and first access to our limited wedding-season Kolhapuri Saaj pieces.',
  },
  {
    id: 'evt-mumbai',
    title: 'Paithani & Saj Trunk Show',
    marathiTitle: 'पैठणी आणि साज सोहळा',
    date: '9 – 11 January 2027',
    city: 'Mumbai',
    venue: 'Dadar Shivaji Park Cultural Gallery',
    description:
      'Explore both Suvarna (Gold-Plated) and Rajat (Silver-Plated) collections curated alongside handloom Yeola Paithani drapes.',
  },
];

/* ============================================================================
   10. HERITAGE GUIDE ("महाराष्ट्रातील दागिन्यांची माहिती")
   ============================================================================ */

export const HERITAGE_GUIDE_ITEMS: HeritageGuideItem[] = [
  {
    id: 'guide-saaj',
    marathiTitle: 'कोल्हापुरी साज',
    englishTitle: 'Kolhapuri Saaj',
    era: 'Peshwa & Kolhapur Royal Courts',
    description:
      'Composed of 21 hand-crafted motifs symbolising nature, prosperity, and the Dashavatar, anchored by a central taviz pendant. Traditionally gifted as the centrepiece of a Maharashtrian bride’s trousseau.',
    imageKey: 'cropNecklaceGold',
    filterKey: 'cat:Necklaces',
  },
  {
    id: 'guide-nath',
    marathiTitle: 'ब्राम्हणी नथ',
    englishTitle: 'Brahmani Nath',
    era: '18th-Century Maratha Heritage',
    description:
      'Shaped like a gentle crescent moon or cashew curve, woven with Basra-inspired pearl clusters and a single emerald or ruby highlight—an unmistakable emblem of Maharashtrian grace.',
    imageKey: 'nathAndBangles',
    filterKey: 'cat:Nath',
  },
  {
    id: 'guide-thushi',
    marathiTitle: 'ठुशी व चिंचपेटी',
    englishTitle: 'Thushi & Chinchpetti',
    era: 'Classic Wada Heirloom Craft',
    description:
      'The Thushi is woven closely from dozens of hollow gold beads signifying abundance, while the Chinchpetti layers lustrous pearl rows around a sculpted central floral clasp.',
    imageKey: 'cropChoker',
    filterKey: 'cat:Chokers',
  },
  {
    id: 'guide-bugadi',
    marathiTitle: 'बुगडी व झुमके',
    englishTitle: 'Bugadi & Zumke',
    era: 'Traditional Maratha Adornment',
    description:
      'Worn delicately along the upper helix of the ear, the pearl-edged Bugadi pairs seamlessly with classic temple Zumke bells to illuminate the face without overwhelming it.',
    imageKey: 'cropSilverBugadi',
    filterKey: 'cat:Earrings',
  },
];

/* ============================================================================
   11. QUICK LINKS & POLICY INFO SHEETS (Footer)
   ============================================================================ */

export const POLICY_CONTENT: Record<string, { title: string; marathiTitle: string; body: string[] }> = {
  'About Us': {
    title: 'About Vaibhai Saj',
    marathiTitle: 'आमच्याबद्दल',
    body: [
      'Vaibhai Saj celebrates the quiet grandeur of traditional Maharashtrian jewellery—making authentic Peshwa-era silhouettes accessible in refined gold-plated and silver-plated finishes.',
      'Every piece is finished by skilled karigars to honour classic proportions, comfortable drape, and heirloom warmth for weddings, festivals, and cherished everyday wear.',
    ],
  },
  'Shipping Policy': {
    title: 'Shipping Policy',
    marathiTitle: 'वितरण धोरण',
    body: [
      'Orders are dispatched within 2–3 business days in protective velvet keepsake packaging. Complimentary insured shipping applies on all orders above ₹2,500 across India.',
      'Standard delivery takes 3–6 business days depending on your city. Cash on Delivery (COD) is available on eligible pincodes.',
    ],
  },
  'Refunds & Returns': {
    title: 'Refunds & Returns',
    marathiTitle: 'परतावा धोरण',
    body: [
      'If an ornament arrives damaged in transit, please share an unboxing video within 48 hours of delivery for a complimentary replacement or full refund.',
      'For hygiene reasons, pierced Nath and earrings are eligible for replacement only in case of transit damage.',
    ],
  },
  Cancellation: {
    title: 'Order Cancellation',
    marathiTitle: 'ऑर्डर रद्द करणे',
    body: [
      'Orders may be cancelled within 12 hours of placement or before dispatch by reaching out via WhatsApp or email with your order number.',
    ],
  },
  Privacy: {
    title: 'Privacy Policy',
    marathiTitle: 'गोपनीयता धोरण',
    body: [
      'Your personal details are used solely to fulfil your Vaibhai Saj orders and provide styling support. We never sell or share customer information with third parties.',
    ],
  },
  Terms: {
    title: 'Terms of Service',
    marathiTitle: 'अटी व शर्ती',
    body: [
      'All jewellery on Vaibhai Saj is crafted in high-grade gold-plated and silver-plated alloys. Keep away from direct perfumes, water, and harsh chemicals to preserve lustre for years.',
    ],
  },
  FAQs: {
    title: 'Frequently Asked Questions',
    marathiTitle: 'नेहमीचे प्रश्न',
    body: [
      'How do I care for gold-plated & silver-plated jewellery? Wipe gently with a soft dry cotton cloth after wear and store inside the airtight Vaibhai Saj box provided.',
      'Do you offer clip-on Nath options? Yes—most Brahmani and Peshwai Nath designs are available in both non-pierced clip-on and pierced styles.',
    ],
  },
  Contact: {
    title: 'Contact Vaibhai Saj',
    marathiTitle: 'संपर्क साधा',
    body: [
      `Email: ${BRAND_CONFIG.email} · WhatsApp & Bridal Styling Desk: ${BRAND_CONFIG.phone}`,
      'Available Monday to Saturday, 10:30 AM – 7:00 PM IST for wedding trousseau assistance and bulk family orders.',
    ],
  },
};

export const formatINR = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};
