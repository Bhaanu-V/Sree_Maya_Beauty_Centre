import type { BusinessConfig } from '../types';

/**
 * Central Business Configuration for Sree Maya Beauty Centre.
 *
 * IMPORTANT: Update the placeholder contact fields below once the store's
 * verified WhatsApp number, phone number, full street address, and opening hours
 * are confirmed. Set `isContactConfirmed: true` after updating.
 */
export const siteConfig: BusinessConfig = {
  name: 'Sree Maya Beauty Centre',
  shortName: 'Sree Maya',
  tagline: 'Look Good... Feel Beautiful...',
  heroHeadline: 'Look Good. Feel Beautiful.',
  heroSubtext:
    'Discover your beauty essentials at Sree Maya Beauty Centre. Explore cosmetics, skincare, haircare and beauty products under one roof.',
  businessType: 'Wholesale & Retail Cosmetics and Beauty Products',
  city: 'Trichy',
  state: 'Tamil Nadu',
  country: 'India',

  // PLACEHOLDER CONTACT DETAILS — Replace with verified store information
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Pending Confirmation)',
  phoneHref: '+910000000000',
  addressLine1: 'Full Street Address Pending Confirmation',
  addressLine2: 'Tiruchirappalli (Trichy), Tamil Nadu, India',
  openingHours: 'Opening Hours Pending Confirmation',
  mapsDestination: 'Sree Maya Beauty Centre, Tiruchirappalli, Tamil Nadu, India',
  isContactConfirmed: false,

  instagramHandle: '@sree.maya.beauty.centre.trichy',
  instagramUrl: 'https://www.instagram.com/sree.maya.beauty.centre.trichy/',

  announcements: [
    'Welcome to Sree Maya Beauty Centre.',
    'Wholesale and Retail Beauty Products.',
    'Discover Beauty. Feel Beautiful.',
  ],

  offerBanner: {
    eyebrow: 'CURATED IN-STORE SELECTION',
    headline: 'Discover Our Latest Beauty Collections',
    description:
      'Visit our Trichy showroom or message us on WhatsApp to enquire about wholesale and retail cosmetics, skincare, haircare, and styling essentials.',
    ctaLabel: 'Enquire on WhatsApp',
    enquiryMessage:
      'Hello Sree Maya Beauty Centre, I would like to know more about your latest beauty collections.',
  },
};
