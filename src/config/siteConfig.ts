import type { BusinessConfig } from '../types';

/**
 * Central Business Configuration for INSYRAA.
 *
 * IMPORTANT: Update the placeholder contact fields below once the store's
 * verified WhatsApp number, phone number, full street address, and opening hours
 * are confirmed. Set `isContactConfirmed: true` after updating.
 */
export const siteConfig: BusinessConfig = {
  name: 'INSYRAA',
  shortName: 'INSYRAA',
  tagline: 'Look Good... Feel Beautiful...',
  heroHeadline: 'Look Good. Feel Beautiful.',
  heroSubtext:
    'Discover curated gift hampers, cosmetics, skincare, haircare and beauty essentials at INSYRAA. Explore signature collections and enquire seamlessly.',
  businessType: 'Curated Gift Shop, Wholesale & Retail Beauty Showcase',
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
  mapsDestination: 'INSYRAA, Tiruchirappalli, Tamil Nadu, India',
  isContactConfirmed: false,

  instagramHandle: '@insyraa.official (Pending Confirmation)',
  instagramUrl: 'https://insyraa.com/',
  officialWebsiteUrl: 'https://insyraa.com/',

  announcements: [
    'Welcome to INSYRAA — Curated Gifts & Beauty Essentials.',
    'Wholesale and Retail Beauty & Gift Collections.',
    'Explore Interactive 3D Collections & Enquire via WhatsApp.',
  ],

  offerBanner: {
    eyebrow: 'CURATED GIFT & BEAUTY SELECTION',
    headline: 'Discover Our Latest Gift & Beauty Collections',
    description:
      'Explore bespoke gift hampers, cosmetics, skincare, haircare and styling essentials from INSYRAA, or message us on WhatsApp for wholesale and retail enquiries.',
    ctaLabel: 'Enquire on WhatsApp',
    enquiryMessage:
      'Hello INSYRAA, I would like to know more about your latest gift and beauty collections.',
  },
};
