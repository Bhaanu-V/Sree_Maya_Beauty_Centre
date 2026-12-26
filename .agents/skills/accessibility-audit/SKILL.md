---
name: accessibility-audit
description: >-
  Audits and enforces WCAG 2.2 AA accessibility across keyboard navigation,
  focus states, semantic HTML, ARIA labels, form controls, contrast, and
  prefers-reduced-motion. Use when reviewing or modifying interactive UI or
  motion.
---

# Accessibility Audit (WCAG 2.2 AA)

## 1. Activation

Use this skill whenever adding, reviewing, or refactoring interactive controls, forms, navigation menus, modal/drawer toggles, headings, imagery, colour pairings, or motion behaviour. This skill owns all reduced-motion rules referenced by `sree-maya-ui-ux`.

## 2. Execution steps

1. Verify semantic landmarks and heading hierarchy across `src/pages/HomePage.tsx` and `src/pages/BrandCollectionPage.tsx`: `<header>`, `<main>`, `<footer>`, `<nav>`, single `<h1>` per page, and sequential `<h2>` / `<h3>` levels.
2. Audit keyboard reachability and visible focus indicators (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A45B]`) on all links, buttons, selects, and inputs in `Navbar.tsx`, `ProductFilters.tsx`, `ProductCard.tsx`, `WhatsAppButton.tsx`, `StoreLocation.tsx`, `ContactSection.tsx`, and `Footer.tsx`.
3. Verify form labels and accessible names: every `<input>`, `<select>`, and `<textarea>` in `Navbar.tsx`, `ProductFilters.tsx`, `BrandSection.tsx`, `BrandCollectionPage.tsx`, and `ContactSection.tsx` must have a matching `<label htmlFor="...">` (visible or `sr-only`).
4. Verify icon-only links and decorative elements: decorative Lucide icons and SVG marks carry `aria-hidden="true"`, while icon-only links (`FloatingWhatsAppButton`, footer social buttons, mobile menu toggle) provide explicit `aria-label` and `aria-expanded` attributes.
5. Verify reduced-motion parity in both `src/index.css` (`@media (prefers-reduced-motion: reduce)`) and `src/hooks/useRevealOnScroll.ts` (initializes `isVisible` to `true` when `prefers-reduced-motion: reduce` matches, and `AnnouncementBar.tsx` disables auto-rotation).
6. Check foreground/background colour contrast (>= 4.5:1 normal text, >= 3:1 large text): flag any small text rendered in `#C5A45B` on `#FFFFFF` or `#F7F1E8` (light surfaces should use `#151515` or `#791D38` for small body/label text).

## 3. Project file references

- `src/index.css` — Global `@media (prefers-reduced-motion: reduce)` override for `scroll-behavior` and `.reveal-section`.
- `src/hooks/useRevealOnScroll.ts` — Reduced-motion media query check before attaching `IntersectionObserver`.
- `src/components/AnnouncementBar.tsx` — `role="region"` and reduced-motion auto-cycle guard.
- `src/components/Navbar.tsx` — `aria-label` landmarks, `aria-expanded` mobile toggle, and `sr-only` search labels.
- `src/components/ProductFilters.tsx` — Explicit `<label htmlFor>` bindings for search, category, brand, and sort controls.
- `src/components/ContactSection.tsx` — Explicit `<label htmlFor>` bindings for WhatsApp enquiry form fields.
- `src/components/WhatsAppButton.tsx` & `src/components/Footer.tsx` — `aria-label` on icon-only controls and `focus-visible` rings.
- `src/components/StoreLocation.tsx` — Verify text contrast where `#C5A45B` appears on `#FFFFFF`.

## 4. Do

- Use native `<button type="button">` for in-page actions and `<a href="...">` for navigation or external destinations.
- Provide descriptive `alt` text on every meaningful `<img>` via `src/config/images.ts` (`imageAlt`).
- Test Tab / Shift+Tab / Enter / Space keyboard traversal across header, mobile drawer, filter controls, and forms.
- Ensure small text on `#F7F1E8` or `#FFFFFF` uses `#151515` or `#791D38` rather than light gold.

## 5. Don't

- Don't use clickable `<div>` or `<span>` elements in place of `<button>` or `<a>`.
- Don't remove focus outlines without replacing them with high-contrast `:focus-visible` styles.
- Don't run auto-advancing timers or scroll-reveal transforms when `prefers-reduced-motion: reduce` is enabled.
- Don't render empty `alt=""` on product, category, or collection photography unless the image is strictly decorative.

## 6. Verification checklist

- [ ] Every page has one `<main>`, one `<h1>`, and non-skipping heading levels (`h1` → `h2` → `h3`).
- [ ] All interactive controls are operable via keyboard alone with visible `:focus-visible` outlines.
- [ ] Mobile menu toggle in `Navbar.tsx` updates `aria-expanded` accurately.
- [ ] All form controls in `ProductFilters.tsx`, `ContactSection.tsx`, `BrandSection.tsx`, and `Navbar.tsx` have programmatic labels.
- [ ] `prefers-reduced-motion: reduce` disables `.reveal-section` animation, smooth scrolling, and `AnnouncementBar` auto-cycling.
- [ ] Contrast audit checks `#C5A45B` small text on `#FFFFFF` (known contrast risk in `StoreLocation.tsx` eyebrow) meets 4.5:1 or is darkened/enlarged.

## 7. Commands

- `npm run lint` — run ESLint (`eslint-plugin-react-hooks` + TypeScript checks).
- `npm run build` — verify TSX compiles cleanly after accessibility updates.
- `npm run dev` — inspect keyboard focus, ARIA states, and reduced-motion emulation in browser DevTools.
