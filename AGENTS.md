# AGENTS.md — Sree Maya Beauty Centre

## Architecture Summary

- **Project Type:** Static single-page retail and wholesale showcase website for **Sree Maya Beauty Centre** (Trichy, Tamil Nadu, India). Not an e-commerce store.
- **Frontend:** React `^19.0.0`, TypeScript `~5.7.2`, Vite (`vite` `7.3.8`, `@vitejs/plugin-react` `^4.3.4`), Tailwind CSS `^4.0.6` (`@tailwindcss/vite`), React Router DOM `^7.1.5` (`/` and `/brands/:brandSlug`), and Lucide React `^0.475.0`.
- **Backend & Database:** None in repository. All store configuration and catalogue entries live in local TypeScript files (`src/config/` and `src/data/`).
- **3D Layer:** None. Motion uses lightweight CSS transitions and an `IntersectionObserver` hook (`src/hooks/useRevealOnScroll.ts`).
- **Deployment Target:** Vercel static hosting configured with SPA fallback rewrites in `vercel.json`.

## Always-On Project Rules

1. **No E-Commerce Features:** Never add prices, stock quantities, availability/unavailability badges, fake reviews or ratings, shopping carts, checkout flows, or online payments.
2. **No Unverified Claims or Fabrication:** Never invent store addresses, phone numbers, WhatsApp numbers, opening hours, founding dates, awards, customer testimonials, brand partnerships, or product inventory. Mark unconfirmed items as `provisional`, `sample`, or `TODO: verify`.
3. **Preserve Existing Contracts & Interfaces:** Keep TypeScript interfaces in `src/types/index.ts`, URL patterns (`/` and `/brands/:brandSlug`), and WhatsApp/Maps/tel link builders in `src/utils/whatsapp.ts` backward-compatible unless an explicit change is requested.
4. **No Secrets in Code or Docs:** Never commit credentials, tokens, or `.env` values. Reference environment variable names only if added in the future (none exist today).
5. **Stay Within Scope:** Only modify files directly required by the active task; do not alter unrelated components, styles, or dependencies.

## Skill Index

Read the relevant `SKILL.md` inside `.agents/skills/` **before** editing an area:

- `sree-maya-brand-system`: Use when editing colours, typography, logos, taglines, or brand voice (`src/index.css`, `index.html`, `src/components/BrandLogo.tsx`, `public/favicon.svg`, `src/config/siteConfig.ts`).
- `sree-maya-ui-ux`: Use when designing or adjusting layouts, responsive grids, navigation, filters, motion, or mobile touch targets across `src/pages/` and `src/components/`.
- `react-engineering`: Use when creating or refactoring React components, hooks, TypeScript types, routing, or Vite/Tailwind build patterns.
- `content-management`: Use when updating store contact info, announcements, categories, collections, brands, sample products, or image URLs (`src/config/`, `src/data/`, `src/utils/whatsapp.ts`).
- `accessibility-audit`: Use when auditing or modifying keyboard navigation, focus states, ARIA attributes, semantic landmarks, form labels, colour contrast, or reduced-motion behaviour.
- `seo-optimization`: Use when editing `index.html` metadata, Open Graph tags, canonical/sitemap/robots setup, structured data, or image loading attributes.
- `regression-testing`: Use after any code or content change to run the ordered quality gate (`tsc -b`, `eslint`, `vite build`, preview/responsive/link/console checks).
