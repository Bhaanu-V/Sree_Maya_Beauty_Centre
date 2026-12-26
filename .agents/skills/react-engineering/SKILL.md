---
name: react-engineering
description: >-
  Defines React 19, TypeScript 5.7, Vite 7, Tailwind CSS v4, and React Router 7
  patterns for Sree Maya Beauty Centre. Use when building or refactoring
  components, hooks, types, routing, or build performance optimizations.
---

# React Engineering Standards

## 1. Activation

Use this skill when writing or refactoring React components, custom hooks, TypeScript interfaces, routing in `src/App.tsx`, or Vite/Tailwind v4 integration. Defer layout and interaction decisions to `sree-maya-ui-ux` and accessibility rules to `accessibility-audit`.

## 2. Execution steps

1. Check `package.json`, `tsconfig.app.json`, and `vite.config.ts` to adhere to React `19.0.0`, TypeScript `~5.7.2` (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`), Vite `7.3.8`, Tailwind CSS `^4.0.6` (`@tailwindcss/vite`), React Router `^7.1.5`, and Lucide React `^0.475.0`.
2. Define or update shared data shapes in `src/types/index.ts` before using them in components or `src/data/`.
3. Keep UI components purely presentational where practical, receiving typed props and callbacks from `HomePage.tsx` or `BrandCollectionPage.tsx`, and keep static data/config out of JSX files.
4. Derive filtered and sorted product lists with `useMemo` rather than duplicating filtered state, and preserve immutability when sorting (`[...list].sort(...)`).
5. Keep external URL construction centralized in `src/utils/whatsapp.ts` (`buildWhatsAppUrl`, `buildProductEnquiryUrl`, `buildTelUrl`, `buildGoogleMapsUrl`, `isSafeExternalUrl`) and avoid `dangerouslySetInnerHTML`.
6. Maintain `vercel.json` SPA rewrite compatibility for React Router `BrowserRouter` routes (`/` and `/brands/:brandSlug`).

## 3. Project file references

- `package.json` — Installed dependencies and npm scripts (`dev`, `build`, `lint`, `preview`).
- `vite.config.ts` — Vite plugin setup (`react()`, `tailwindcss()`).
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `src/vite-env.d.ts` — Strict TypeScript project references and Vite client types.
- `eslint.config.js` — ESLint 9 flat config with `react-hooks` and `react-refresh`.
- `src/App.tsx`, `src/main.tsx` — `BrowserRouter` routes and React 19 `createRoot` entry.
- `src/types/index.ts` — Core interfaces (`Category`, `Brand`, `Product`, `FeaturedCollection`, `BusinessConfig`).
- `src/hooks/useRevealOnScroll.ts` — IntersectionObserver hook.
- `src/utils/whatsapp.ts` — Safe external URL builders.
- `vercel.json` — SPA fallback rewrite to `/index.html`.

## 4. Do

- Use functional React components with explicit TypeScript prop interfaces.
- Keep `useRevealOnScroll.ts` lightweight and disconnect observers on cleanup.
- Use `import type { ... }` for type-only imports to stay compatible with `isolatedModules`.
- Keep all external links using `target="_blank" rel="noopener noreferrer"` and URL-encoded query parameters.

## 5. Don't

- Don't add unrequested state management libraries, backend SDKs (Firebase/MongoDB/Express), or runtime dependencies.
- Don't disable TypeScript strict checks, add `@ts-ignore`, or bypass `eslint-plugin-react-hooks` / `react-refresh`.
- Don't use `dangerouslySetInnerHTML` or construct raw unencoded WhatsApp/Maps URLs inside JSX.
- Don't duplicate data arrays inside components; import from `src/data/` and `src/config/`.

## 6. Verification checklist

- [ ] `tsc -b` reports zero errors under `strict: true` with `noUnusedLocals` and `noUnusedParameters`.
- [ ] `eslint .` passes with zero errors or `react-refresh` warnings.
- [ ] All routes (`/`, `/brands/:brandSlug`, unknown fallback `*`) render cleanly without runtime console errors.
- [ ] Filtered/sorted arrays never mutate imported `products` data in place.

## 7. Commands

- `npm run lint` — run ESLint across all TypeScript/TSX files.
- `npm run build` — run `tsc -b && vite build` to verify typechecking and bundling.
- `npm run dev` — launch Vite development server.
- `npm run preview` — preview production `dist/` bundle locally.
