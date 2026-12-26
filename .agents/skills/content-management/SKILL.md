---
name: content-management
description: >-
  Manages verified store metadata, placeholder flags, categories, collections,
  brands, sample products, and photography references for Sree Maya Beauty
  Centre. Use when editing store contact info, inventory data, or image assets.
---

# Content Management & Verification

## 1. Activation

Use this skill whenever updating store contact details, WhatsApp/phone numbers, address, opening hours, categories, featured collections, brands, product entries, or photography URLs. Do not use this skill to modify styling tokens (see `sree-maya-brand-system`) or component structure (see `react-engineering`).

## 2. Execution steps

1. Update store identity, contact fields, announcements, and offer banner text exclusively in `src/config/siteConfig.ts`; set `isContactConfirmed: true` only after the owner confirms real phone, WhatsApp, address, and opening hours.
2. Manage all photography URLs in `src/config/images.ts` with descriptive alt text; never present stock photography as real photos of the physical Trichy shop.
3. Maintain the 7 categories in `src/data/categories.ts`, featured collections in `src/data/collections.ts`, brands in `src/data/brands.ts`, and products in `src/data/products.ts` using matching `brandSlug` and `categorySlug` values.
4. Keep provisional or unconfirmed items explicitly flagged (`status: 'provisional' | 'sample'` on `Brand`, `isSample: true` on `Product` and `FeaturedCollection`, `TODO: verify` in documentation).
5. Verify WhatsApp enquiry message generation in `src/utils/whatsapp.ts` (`"Hello Sree Maya Beauty Centre, I am interested in [Product Name] from [Brand Name]. Please share more details."`) whenever product or brand names change.

## 3. Project file references

- `src/config/siteConfig.ts` — Store contact placeholders (`isContactConfirmed: false`), Instagram (`https://www.instagram.com/sree.maya.beauty.centre.trichy/`), announcements, and offer banner copy.
- `src/config/images.ts` — 27 centralized Unsplash stock image URLs (`hero`, `about`, `offerBanner`, 7 `categories`, 5 `collections`, 12 `products`).
- `src/data/categories.ts` — 7 confirmed category structures (`makeup`, `skincare`, `haircare`, `hair-styling-tools`, `grooming-products`, `beauty-accessories`, `bath-and-body-care`).
- `src/data/collections.ts` — 5 featured collections (`isSample: true`).
- `src/data/brands.ts` — Brand entries (`VGR` status `provisional`; 4 `sample` placeholder brands).
- `src/data/products.ts` — 12 sample products (`isSample: true`).
- `src/utils/whatsapp.ts` — WhatsApp, `tel:`, and Google Maps URL formatters.

### Verified Assets & Deployment Inventory

| Item | Status | Repository / Source | Screenshot / Photo Status |
|---|---|---|---|
| Website codebase | Deployed setup ready (`vercel.json`) | `https://github.com/Bhaanu-V/Sree_Maya_Beauty_Centre.git` | No local screenshots in repo (`TODO: verify` live Vercel capture) |
| Brand logo & favicon | Custom SVG placeholder (`public/favicon.svg`, `BrandLogo.tsx`) | Local repo | Official shop logo file pending (`TODO: verify`) |
| Store contact, hours & address | Placeholder (`isContactConfirmed: false`) | `src/config/siteConfig.ts` | N/A (`TODO: verify` with store owner) |
| Brand `VGR` | `provisional` example | `src/data/brands.ts` | Stock Unsplash image `p7`/`p8`/`p12`; real product photos pending (`TODO: verify`) |
| 4 Sample brands & 12 Sample products | `sample` placeholders (`isSample: true`) | `src/data/brands.ts`, `src/data/products.ts` | 27 Unsplash stock URLs (`src/config/images.ts`); real store photos pending (`TODO: verify`) |

## 4. Do

- Keep `isSample: true` on sample products/collections and `status: 'provisional' | 'sample'` on unconfirmed brands until real data is supplied.
- Verify every `brandSlug` and `categorySlug` in `src/data/products.ts` matches an entry in `src/data/brands.ts` and `src/data/categories.ts`.
- Verify every image URL in `src/config/images.ts` returns HTTP 200 and loads cleanly without repeating unrelated photos across product cards.

## 5. Don't

- Don't invent real phone numbers, WhatsApp numbers, street addresses, opening hours, customer reviews, brand partnerships, or discount offers.
- Don't add price, stock count, or availability fields to `src/types/index.ts` or `src/data/products.ts`.
- Don't represent stock photography in `src/config/images.ts` as actual photos of the Trichy storefront.

## 6. Verification checklist

- [ ] `src/config/siteConfig.ts` uses digits-only country-coded `whatsappNumber` and accurately reflects `isContactConfirmed`.
- [ ] All `brandSlug` and `categorySlug` keys in `products.ts` resolve to valid brands and categories.
- [ ] No product entry contains price, stock, availability, or rating properties.
- [ ] All image URLs in `src/config/images.ts` resolve cleanly (HTTP 200 image MIME type).

## 7. Commands

- `npm run build` — verify updated TypeScript data/config files compile without errors.
- `npm run lint` — check data/config TypeScript formatting and rules.
