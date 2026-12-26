---
name: sree-maya-ui-ux
description: >-
  Guides layout architecture, editorial visual hierarchy, responsive Tailwind v4
  breakpoints, interaction flows, and 44x44px mobile touch targets for Sree
  Maya Beauty Centre. Use when designing or updating sections, grids, menus, or
  filters.
---

# Sree Maya UI/UX Architecture

## 1. Activation

Use this skill when creating, rearranging, or styling page sections, responsive grids, sticky navigation, mobile drawers, filter bars, or hover/scroll interactions. Defer reduced-motion compliance to `accessibility-audit`, colour/font tokens to `sree-maya-brand-system`, and component code mechanics to `react-engineering`.

## 2. Execution steps

1. Review the section flow in `src/pages/HomePage.tsx`: `AnnouncementBar` → sticky `Navbar` → `HeroSection` → `CategorySection` → `FeaturedCollections` → `BrandSection` → `ProductSection` → `OfferBanner` → `AboutSection` → `StoreLocation` → `ContactSection` → `Footer` + `FloatingWhatsAppButton`.
2. Ensure interactive discovery flows connect cleanly: clicking a category in `CategorySection.tsx` or `Footer.tsx` filters `ProductSection` and smooth-scrolls to `#catalogue`; clicking a brand opens `/brands/:brandSlug` (`BrandCollectionPage.tsx`) or filters `#catalogue`.
3. Use Tailwind CSS v4 default responsive breakpoints (`sm`, `md`, `lg`, `xl`) consistently across grids (1 column mobile → 2 `sm` → 3 `lg` → 4 `xl` for categories/products; `lg:grid-cols-6` asymmetrical editorial grid for `FeaturedCollections.tsx`).
4. Size every mobile interactive control (hamburger button, search inputs, quick-filter chips, `ProductCard` CTA, `WhatsAppButton`) to meet at least a 44×44 px touch target and verify zero horizontal overflow (`html, body { overflow-x: hidden; }`).
5. Keep hover transitions restrained (`transition-transform duration-500 group-hover:scale-105` on product/category imagery and `duration-200` on buttons) and defer all reduced-motion rules to `accessibility-audit`.

## 3. Project file references

- `src/pages/HomePage.tsx` — Section ordering, filter state orchestration, and smooth-scroll handlers.
- `src/pages/BrandCollectionPage.tsx` — Dedicated `/brands/:brandSlug` editorial header and filtered product grid.
- `src/components/Navbar.tsx` — Sticky `h-20` navigation bar, inline search toggle, and mobile drawer menu.
- `src/components/HeroSection.tsx` — Full-width `min-h-[78vh] lg:min-h-[86vh]` editorial hero with balanced dark gradient overlay.
- `src/components/CategorySection.tsx` — 7-category image card grid.
- `src/components/FeaturedCollections.tsx` — 5-collection bento/editorial grid.
- `src/components/ProductFilters.tsx` — Search, category select, brand select, sort select, New Arrivals toggle, quick-filter chips, and Clear Filters.
- `src/components/ProductCard.tsx` — Editorial card displaying image, badges, brand link, category, title, 3-line description, and full-width WhatsApp Enquiry CTA.

## 4. Do

- Maintain generous section spacing (`py-20 sm:py-24`) and container alignment (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).
- Keep `ProductCard.tsx` balanced with equal heights (`flex flex-col` + `flex-1 justify-between`) so CTAs align across grid rows.
- Provide clear empty states with one-click reset actions in `BrandSection.tsx`, `ProductSection.tsx`, and `BrandCollectionPage.tsx`.
- Keep all mobile buttons and inputs comfortably tappable (44×44 px minimum effective target area).

## 5. Don't

- Don't clutter product cards with extra badges, star ratings, price tags, wishlist icons, or multi-button toolbars.
- Don't create horizontal page overflow on 360–390 px mobile viewports.
- Don't install heavy animation libraries when `.reveal-section` and CSS transitions suffice.
- Don't break sticky header clearance or obscure hero text contrast over photography.

## 6. Verification checklist

- [ ] Desktop (`1440px`), tablet (`768px`), and mobile (`390px`) layouts have zero horizontal scroll.
- [ ] Mobile hamburger drawer opens/closes cleanly and all nav items scroll or route accurately.
- [ ] Category cards, Featured Collections, Brand filter, New Arrivals toggle, Sort, and Clear Filters update `#catalogue` immediately.
- [ ] Touch targets for mobile navigation, filter buttons, and WhatsApp CTAs are at least 44×44 px.
- [ ] Image aspect ratios (`aspect-[4/3]` on categories, `aspect-[4/4]` on products) remain consistent without distortion.

## 7. Commands

- `npm run dev` — start Vite dev server to inspect responsive layouts and interactive flows.
- `npm run build` — confirm production bundle builds cleanly.
