import type { FeaturedCollection } from '../types';
import { imageAssets } from '../config/images';

/**
 * Editable featured collections shown on the homepage.
 * Sample collection groupings can be customized once actual inventory is confirmed.
 */
export const featuredCollections: FeaturedCollection[] = [
  {
    id: 'beauty-essentials',
    slug: 'beauty-essentials',
    title: 'Beauty Essentials',
    subtitle: 'EVERYDAY COSMETICS',
    description: 'Foundational makeup, lip colour and beauty tools for daily wear and salon kits.',
    image: imageAssets.collections.beautyEssentials.url,
    imageAlt: imageAssets.collections.beautyEssentials.alt,
    filterCategory: 'makeup',
    isSample: true,
  },
  {
    id: 'skincare-favourites',
    slug: 'skincare-favourites',
    title: 'Skincare Favourites',
    subtitle: 'RADIANT RITUALS',
    description: 'Hydrating serums, gentle cleansers and barrier-care staples for all skin routines.',
    image: imageAssets.collections.skincareFavourites.url,
    imageAlt: imageAssets.collections.skincareFavourites.alt,
    filterCategory: 'skincare',
    isSample: true,
  },
  {
    id: 'haircare-collection',
    slug: 'haircare-collection',
    title: 'Haircare Collection',
    subtitle: 'STRENGTH & SHINE',
    description: 'Nourishing shampoos, conditioning masks and finishing oils for healthy hair.',
    image: imageAssets.collections.haircareCollection.url,
    imageAlt: imageAssets.collections.haircareCollection.alt,
    filterCategory: 'haircare',
    isSample: true,
  },
  {
    id: 'hair-styling-collection',
    slug: 'hair-styling-collection',
    title: 'Hair Styling Collection',
    subtitle: 'SALON PERFORMANCE',
    description: 'Heat styling appliances and brushes crafted for smooth blowouts and styling.',
    image: imageAssets.collections.hairStylingCollection.url,
    imageAlt: imageAssets.collections.hairStylingCollection.alt,
    filterCategory: 'hair-styling-tools',
    isSample: true,
  },
  {
    id: 'grooming-essentials',
    slug: 'grooming-essentials',
    title: 'Grooming Essentials',
    subtitle: 'PRECISION CARE',
    description: 'Cordless trimmers, clippers and personal grooming devices for home and salon.',
    image: imageAssets.collections.groomingEssentials.url,
    imageAlt: imageAssets.collections.groomingEssentials.alt,
    filterCategory: 'grooming-products',
    isSample: true,
  },
];
