import type { Product } from '../types';
import { imageAssets } from '../config/images';

/**
 * Sample Product Catalogue.
 *
 * All entries below are clearly marked with `isSample: true` until the actual
 * Sree Maya Beauty Centre store inventory is confirmed.
 * Rules enforced:
 * - No prices
 * - No stock quantities or availability labels
 * - No ratings or reviews
 */
export const products: Product[] = [
  {
    id: 'sample-prod-01',
    name: 'Velvet Matte Lipstick Collection (Sample)',
    brand: 'Sample Cosmetics House',
    brandSlug: 'sample-cosmetics-house',
    category: 'Makeup',
    categorySlug: 'makeup',
    description:
      'Richly pigmented matte lip colour offering smooth glide and comfortable everyday wear.',
    image: imageAssets.products.p1,
    imageAlt: 'Velvet matte lipstick bullet in warm editorial lighting',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['beauty-essentials'],
  },
  {
    id: 'sample-prod-02',
    name: 'Luminous Silk Liquid Foundation (Sample)',
    brand: 'Sample Cosmetics House',
    brandSlug: 'sample-cosmetics-house',
    category: 'Makeup',
    categorySlug: 'makeup',
    description:
      'Buildable medium-to-full coverage liquid foundation designed for a smooth, natural finish.',
    image: imageAssets.products.p2,
    imageAlt: 'Liquid foundation bottle and cosmetic compact',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['beauty-essentials'],
  },
  {
    id: 'sample-prod-03',
    name: 'Botanical Glow Vitamin Serum (Sample)',
    brand: 'Sample Botanical Skincare',
    brandSlug: 'sample-botanical-skincare',
    category: 'Skincare',
    categorySlug: 'skincare',
    description:
      'Lightweight facial serum crafted to support daily hydration and a refreshed skin appearance.',
    image: imageAssets.products.p3,
    imageAlt: 'Amber dropper serum bottle for daily facial skincare',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['skincare-favourites'],
  },
  {
    id: 'sample-prod-04',
    name: 'Barrier Repair Hydra Cream (Sample)',
    brand: 'Sample Botanical Skincare',
    brandSlug: 'sample-botanical-skincare',
    category: 'Skincare',
    categorySlug: 'skincare',
    description:
      'Nourishing daily moisturizer formulated for soft, balanced skin morning and evening.',
    image: imageAssets.products.p4,
    imageAlt: 'Minimal skincare moisturizer jar on cream surface',
    isSample: true,
    collectionIds: ['skincare-favourites'],
  },
  {
    id: 'sample-prod-05',
    name: 'Argan & Keratin Smooth Shampoo (Sample)',
    brand: 'Sample Hair Studio',
    brandSlug: 'sample-hair-studio',
    category: 'Haircare',
    categorySlug: 'haircare',
    description:
      'Gentle cleansing shampoo formulated to leave hair manageable, soft and glossy.',
    image: imageAssets.products.p5,
    imageAlt: 'Haircare cleansing and conditioning pump bottles',
    isSample: true,
    collectionIds: ['haircare-collection'],
  },
  {
    id: 'sample-prod-06',
    name: 'Restorative Hair Elixir Serum (Sample)',
    brand: 'Sample Hair Studio',
    brandSlug: 'sample-hair-studio',
    category: 'Haircare',
    categorySlug: 'haircare',
    description:
      'Silky leave-in hair serum to help tame frizz and add natural shine before or after styling.',
    image: imageAssets.products.p6,
    imageAlt: 'Hair care elixir bottle with botanical styling',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['haircare-collection'],
  },
  {
    id: 'sample-prod-07',
    name: 'VGR Professional Salon Hair Dryer (Provisional)',
    brand: 'VGR',
    brandSlug: 'vgr',
    category: 'Hair Styling Tools',
    categorySlug: 'hair-styling-tools',
    description:
      'Provisional example: ergonomic hair dryer with concentrated airflow settings for salon and home styling.',
    image: imageAssets.products.p7,
    imageAlt: 'Professional hair styling dryer tool',
    isSample: true,
    collectionIds: ['hair-styling-collection'],
  },
  {
    id: 'sample-prod-08',
    name: 'VGR Precision Cordless Trimmer (Provisional)',
    brand: 'VGR',
    brandSlug: 'vgr',
    category: 'Grooming Products',
    categorySlug: 'grooming-products',
    description:
      'Provisional example: cordless precision hair and beard trimmer with stainless steel blade detailing.',
    image: imageAssets.products.p8,
    imageAlt: 'Precision cordless trimmer for personal grooming',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['grooming-essentials'],
  },
  {
    id: 'sample-prod-09',
    name: 'Ceramic Smooth Flat Iron (Sample)',
    brand: 'Sample Hair Studio',
    brandSlug: 'sample-hair-studio',
    category: 'Hair Styling Tools',
    categorySlug: 'hair-styling-tools',
    description:
      'Smooth-glide ceramic styling plates designed for sleek straightening and soft waves.',
    image: imageAssets.products.p9,
    imageAlt: 'Sleek hair styling tool and cosmetic setting',
    isSample: true,
    collectionIds: ['hair-styling-collection'],
  },
  {
    id: 'sample-prod-10',
    name: 'Artisan 8-Piece Makeup Brush Set (Sample)',
    brand: 'Sample Vanity Atelier',
    brandSlug: 'sample-vanity-atelier',
    category: 'Beauty Accessories',
    categorySlug: 'beauty-accessories',
    description:
      'Ultra-soft synthetic bristle brush collection for foundation, powder, blush and eye blending.',
    image: imageAssets.products.p10,
    imageAlt: 'Soft cosmetic makeup brushes arranged neatly',
    isSample: true,
    isNewArrival: true,
    collectionIds: ['beauty-essentials'],
  },
  {
    id: 'sample-prod-11',
    name: 'Rose & Shea Nourishing Body Lotion (Sample)',
    brand: 'Sample Botanical Skincare',
    brandSlug: 'sample-botanical-skincare',
    category: 'Bath and Body Care',
    categorySlug: 'bath-and-body-care',
    description:
      'Fast-absorbing aromatic body lotion crafted for smooth, hydrated skin after every bath.',
    image: imageAssets.products.p11,
    imageAlt: 'Bath and body care lotion bottle on light surface',
    isSample: true,
    collectionIds: ['skincare-favourites'],
  },
  {
    id: 'sample-prod-12',
    name: 'Pro Grooming Clipper & Guide Kit (Provisional)',
    brand: 'VGR',
    brandSlug: 'vgr',
    category: 'Grooming Products',
    categorySlug: 'grooming-products',
    description:
      'Provisional example: multi-length hair clipper kit suited for salon professionals and daily grooming.',
    image: imageAssets.products.p12,
    imageAlt: 'Personal grooming care kit and cosmetic bottles',
    isSample: true,
    collectionIds: ['grooming-essentials'],
  },
];
