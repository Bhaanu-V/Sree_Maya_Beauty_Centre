---
name: sree-maya-brand-system
description: >-
  Enforces Sree Maya Beauty Centre brand identity, colour palette, typography
  tokens, lotus emblem logo usage, and retail-only brand voice. Use when
  creating or editing visible copy, colours, fonts, logos, or hero and footer
  surfaces.
---

# Sree Maya Beauty Centre Brand System

## 1. Activation

Use this skill whenever creating or modifying brand colours, typography, logo marks, favicon, taglines, announcements, or editorial brand copy. Do not use this skill for React component state logic, catalogue filtering, or accessibility mechanics (defer those to `react-engineering`, `sree-maya-ui-ux`, and `accessibility-audit`).

## 2. Execution steps

1. Inspect the `@theme` tokens in `src/index.css` and Google Fonts `<link>` in `index.html` before introducing any colour class or font family.
2. Verify all visible brand copy aligns with `siteConfig` in `src/config/siteConfig.ts` (`name`, `tagline`, `businessType`, `announcements`, `offerBanner`).
3. Keep the black-and-gold visual hierarchy: `#151515` (`--color-obsidian`) and `#C5A45B` (`--color-gold`) for header, hero, brands directory, and footer; `#F7F1E8` (`--color-cream`) and `#FFFFFF` for product and editorial sections; `#791D38` (`--color-burgundy`) and `#E9B8C5` (`--color-soft-pink`) strictly as accent tones.
4. Preserve the black circular emblem with gold lotus symbol in `src/components/BrandLogo.tsx` and `public/favicon.svg`, or use `siteConfig.customLogoUrl` when an official logo asset is supplied.
5. Confirm no e-commerce language (prices, discounts, cart, checkout, stock status) appears in any brand surface.

## 3. Project file references

- `src/index.css` — `@theme` colour tokens (`#151515`, `#C5A45B`, `#D7BA7A`, `#791D38`, `#F7F1E8`, `#EFE5D6`, `#E9B8C5`) and font variables (`--font-serif`, `--font-sans`).
- `index.html` — Google Fonts imports (`Cormorant Garamond` and `Plus Jakarta Sans`) and `<link rel="icon" href="/favicon.svg">`.
- `public/favicon.svg` — Black circular + gold lotus SVG mark.
- `src/components/BrandLogo.tsx` — Reusable emblem and `Sree Maya / Beauty Centre` wordmark (`size`: `sm | md | lg`, `tone`: `light | dark`).
- `src/config/siteConfig.ts` — Central tagline (`"Look Good... Feel Beautiful..."`), announcements, and offer banner text.

## 4. Do

- Use `font-display` (`Cormorant Garamond`) for display headings (`h1`, `h2`, `h3`) and `Plus Jakarta Sans` for UI labels, navigation, and body copy.
- Pair crisp editorial borders (`border-[#151515]/12`, `border-[#C5A45B]/30`) with generous padding instead of heavy drop shadows or rounded pill cards.
- Keep `AnnouncementBar.tsx` copy factual (welcome, wholesale & retail notice, tagline) without fabricated sales or discounts.
- Reference `content-management` whenever replacing placeholder copy or adding `customLogoUrl`.

## 5. Don't

- Don't add prices, percentage-off banners, "Buy Now", "Add to Cart", or stock labels anywhere in brand copy.
- Don't replace the lotus SVG emblem with unrelated stock photography.
- Don't introduce off-palette neon colours, playful/childish pastels, or heavy gradients.
- Don't invent founding years, awards, certifications, or unconfirmed store history in `AboutSection.tsx`.

## 6. Verification checklist

- [ ] Every colour used in new markup maps to `#151515`, `#C5A45B`, `#D7BA7A`, `#791D38`, `#F7F1E8`, `#EFE5D6`, `#E9B8C5`, or `#FFFFFF`.
- [ ] Headings render in `Cormorant Garamond` and body/UI labels render in `Plus Jakarta Sans`.
- [ ] `BrandLogo` and `public/favicon.svg` match the black circular + gold lotus identity.
- [ ] Tagline reads `"Look Good... Feel Beautiful..."` and Instagram handle reads `@sree.maya.beauty.centre.trichy`.
- [ ] Zero prices, stock statuses, discounts, or cart/checkout terms exist in visible text.

## 7. Commands

- `npm run build` — verify CSS and TypeScript compile cleanly after token or component edits.
- `npm run lint` — check React and TypeScript lint compliance.
