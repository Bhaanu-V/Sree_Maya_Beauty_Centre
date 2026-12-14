import type { Category } from '../types';
import { imageAssets } from '../config/images';

/**
 * Editable product categories for Sree Maya Beauty Centre.
 */
export const categories: Category[] = [
  {
    id: 'cat-makeup',
    slug: 'makeup',
    name: 'Makeup',
    description: 'Foundations, lip shades, compacts, eye essentials and complexion finishes.',
    image: imageAssets.categories.makeup.url,
    imageAlt: imageAssets.categories.makeup.alt,
  },
  {
    id: 'cat-skincare',
    slug: 'skincare',
    name: 'Skincare',
    description: 'Daily cleansers, serums, moisturizers and targeted skin nourishment.',
    image: imageAssets.categories.skincare.url,
    imageAlt: imageAssets.categories.skincare.alt,
  },
  {
    id: 'cat-haircare',
    slug: 'haircare',
    name: 'Haircare',
    description: 'Shampoos, conditioners, nourishing oils and restorative hair treatments.',
    image: imageAssets.categories.haircare.url,
    imageAlt: imageAssets.categories.haircare.alt,
  },
  {
    id: 'cat-hair-styling-tools',
    slug: 'hair-styling-tools',
    name: 'Hair Styling Tools',
    description: 'Hair dryers, straighteners, curling irons and salon styling equipment.',
    image: imageAssets.categories.hairStylingTools.url,
    imageAlt: imageAssets.categories.hairStylingTools.alt,
  },
  {
    id: 'cat-grooming-products',
    slug: 'grooming-products',
    name: 'Grooming Products',
    description: 'Trimmers, clippers, personal care kits and precision grooming tools.',
    image: imageAssets.categories.groomingProducts.url,
    imageAlt: imageAssets.categories.groomingProducts.alt,
  },
  {
    id: 'cat-beauty-accessories',
    slug: 'beauty-accessories',
    name: 'Beauty Accessories',
    description: 'Makeup brushes, blending sponges, organizers and vanity tools.',
    image: imageAssets.categories.beautyAccessories.url,
    imageAlt: imageAssets.categories.beautyAccessories.alt,
  },
  {
    id: 'cat-bath-and-body-care',
    slug: 'bath-and-body-care',
    name: 'Bath and Body Care',
    description: 'Body washes, aromatic lotions, scrubs and everyday bath essentials.',
    image: imageAssets.categories.bathAndBodyCare.url,
    imageAlt: imageAssets.categories.bathAndBodyCare.alt,
  },
];
