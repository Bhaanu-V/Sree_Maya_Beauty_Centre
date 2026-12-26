export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logoUrl?: string;
  /** True when the brand is an unconfirmed provisional example (e.g. VGR) or sample placeholder */
  status: 'provisional' | 'sample' | 'confirmed';
  statusNote?: string;
  featuredCategories: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: string;
  categorySlug: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Marks sample catalogue entries so real shop inventory can easily replace them */
  isSample?: boolean;
  isNewArrival?: boolean;
  collectionIds?: string[];
}

export interface FeaturedCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  filterCategory?: string;
  isSample?: boolean;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtext: string;
  businessType: string;
  city: string;
  state: string;
  country: string;
  /** Digits only with country code, e.g. '919876543210'. Replace placeholder with verified store number. */
  whatsappNumber: string;
  /** Display format for phone number. Replace placeholder with verified store number. */
  phoneDisplay: string;
  /** E.164 format for tel: links. Replace placeholder with verified store number. */
  phoneHref: string;
  /** Replace placeholder with verified shop street address. */
  addressLine1: string;
  addressLine2: string;
  /** Replace placeholder with verified store timings. */
  openingHours: string;
  /** Search query or verified place address for Google Maps directions. */
  mapsDestination: string;
  instagramHandle: string;
  instagramUrl: string;
  officialWebsiteUrl?: string;
  /** Set to true once real store phone, WhatsApp, address, and timings are verified. */
  isContactConfirmed: boolean;
  /** Optional custom logo image path (e.g. '/logo-512x512.png'). Falls back to official INSYRAA SVG emblem if omitted. */
  customLogoUrl?: string;
  announcements: string[];
  offerBanner: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaLabel: string;
    enquiryMessage: string;
  };
}
