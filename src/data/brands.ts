import type { Brand } from '../types';

/**
 * Brand Directory Data.
 *
 * IMPORTANT: Do not invent unverified brand partnerships.
 * - VGR is included strictly as a provisional example based on the supplied
 *   Instagram preview and must be verified with the store.
 * - All other entries below are clearly marked sample placeholders until the
 *   shop's actual carried brand list is provided.
 */
export const brands: Brand[] = [
  {
    id: 'brand-vgr',
    slug: 'vgr',
    name: 'VGR',
    tagline: 'Grooming & Hair Styling Appliances',
    description:
      'Precision personal grooming trimmers, clippers and salon-style hair tools. Listed as a provisional example for verification with the store.',
    status: 'provisional',
    statusNote: 'Provisional Example — Pending Verification',
    featuredCategories: ['Grooming Products', 'Hair Styling Tools'],
  },
  {
    id: 'brand-sample-cosmetics',
    slug: 'sample-cosmetics-house',
    name: 'Sample Cosmetics House',
    tagline: 'Sample Brand Placeholder — Complexion & Colour',
    description:
      'Placeholder brand representing makeup and colour cosmetics lines carried at Sree Maya Beauty Centre. Replace with verified brand name.',
    status: 'sample',
    statusNote: 'Sample Brand Placeholder',
    featuredCategories: ['Makeup', 'Beauty Accessories'],
  },
  {
    id: 'brand-sample-botanicals',
    slug: 'sample-botanical-skincare',
    name: 'Sample Botanical Skincare',
    tagline: 'Sample Brand Placeholder — Skin & Body Care',
    description:
      'Placeholder brand representing skincare and bath & body lines available for retail and wholesale enquiry. Replace with verified brand name.',
    status: 'sample',
    statusNote: 'Sample Brand Placeholder',
    featuredCategories: ['Skincare', 'Bath and Body Care'],
  },
  {
    id: 'brand-sample-hairstudio',
    slug: 'sample-hair-studio',
    name: 'Sample Hair Studio',
    tagline: 'Sample Brand Placeholder — Haircare & Nourishment',
    description:
      'Placeholder brand representing shampoos, serums and restorative hair treatments. Replace with verified brand name.',
    status: 'sample',
    statusNote: 'Sample Brand Placeholder',
    featuredCategories: ['Haircare', 'Hair Styling Tools'],
  },
  {
    id: 'brand-sample-atelier',
    slug: 'sample-vanity-atelier',
    name: 'Sample Vanity Atelier',
    tagline: 'Sample Brand Placeholder — Brushes & Accessories',
    description:
      'Placeholder brand representing makeup brushes, blending sponges and everyday beauty accessories. Replace with verified brand name.',
    status: 'sample',
    statusNote: 'Sample Brand Placeholder',
    featuredCategories: ['Beauty Accessories', 'Makeup'],
  },
];
