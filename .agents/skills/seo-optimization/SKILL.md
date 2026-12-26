---
name: seo-optimization
description: >-
  Manages HTML metadata, Open Graph tags, favicon, image loading performance,
  and missing canonical, sitemap, robots.txt, and structured data setups for
  Sree Maya Beauty Centre. Use when auditing or updating head tags or search
  readiness.
---

# SEO & Search Performance

## 1. Activation

Use this skill when updating `index.html` metadata, Open Graph tags, canonical URLs, `robots.txt`, `sitemap.xml`, JSON-LD structured data, SPA crawlability (`vercel.json`), or image loading priorities. Do not use this skill to rewrite product copy (defer to `content-management` and `sree-maya-brand-system`).

## 2. Execution steps

1. Inspect `index.html` for existing `<title>`, `<meta name="description">`, `og:type`, `og:title`, `og:description`, `theme-color`, `favicon.svg`, and font preconnect links (`fonts.googleapis.com`, `fonts.gstatic.com`).
2. Verify Core Web Vitals image loading attributes: above-the-fold `HeroSection.tsx` image uses `fetchPriority="high"`, while below-the-fold images (`CategorySection.tsx`, `FeaturedCollections.tsx`, `ProductCard.tsx`, `OfferBanner.tsx`, `AboutSection.tsx`) use `loading="lazy"`.
3. Verify `vercel.json` preserves clean client-side route rewrites for `/` and `/brands/:brandSlug`.
4. Track missing SEO deliverables before production launch (see Gaps): `public/robots.txt`, `public/sitemap.xml`, `<link rel="canonical">`, `og:url`, `og:image`, and JSON-LD `LocalBusiness` / `Store` schema (only add verified address/phone/domain once `isContactConfirmed` is `true` in `src/config/siteConfig.ts`).

## 3. Project file references

- `index.html` — Page `<title>`, `<meta name="description">`, `og:type`, `og:title`, `og:description`, `theme-color`, `favicon.svg`.
- `public/favicon.svg` — Site icon referenced by `index.html`.
- `vercel.json` — Production SPA rewrite configuration.
- `src/components/HeroSection.tsx` — `fetchPriority="high"` hero image.
- `src/components/CategorySection.tsx`, `src/components/FeaturedCollections.tsx`, `src/components/ProductCard.tsx`, `src/components/OfferBanner.tsx`, `src/components/AboutSection.tsx` — `loading="lazy"` images.
- `robots.txt`, `sitemap.xml`, canonical link, `og:image`, and JSON-LD structured data: **Not present in repo; see Gaps**.

## 4. Do

- Keep `<title>` and `<meta name="description">` concise, Trichy-local, and aligned with wholesale/retail cosmetics offerings.
- Keep `fetchPriority="high"` exclusively on the hero image and `loading="lazy"` on below-the-fold images.
- Wait for confirmed production domain, address, and phone in `src/config/siteConfig.ts` before authoring `LocalBusiness` JSON-LD or `sitemap.xml` URLs.

## 5. Don't

- Don't fabricate `LocalBusiness` street address, geo coordinates, openingHoursSpecification, or aggregateRating in JSON-LD.
- Don't add `loading="lazy"` to the above-the-fold hero `<img>` in `HeroSection.tsx`.
- Don't stuff hidden keywords or duplicate `<h1>` tags for SEO.

## 6. Verification checklist

- [ ] `index.html` contains unique `<title>`, `<meta name="description">`, `og:type`, `og:title`, `og:description`, and `/favicon.svg`.
- [ ] `HeroSection.tsx` image omits `loading="lazy"` and sets `fetchPriority="high"`.
- [ ] Below-the-fold images in category, collection, product, offer, and about sections set `loading="lazy"`.
- [ ] Missing SEO assets (`public/robots.txt`, `public/sitemap.xml`, canonical URL, `og:image`, verified JSON-LD) are tracked until domain & store details are confirmed.

## 7. Commands

- `npm run build` — verify `dist/index.html` and bundled assets generate cleanly.
- `npm run preview` — inspect rendered `<head>` tags and image loading attributes locally.
