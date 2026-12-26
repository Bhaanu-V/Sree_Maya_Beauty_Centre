---
name: regression-testing
description: >-
  Runs the ordered quality gate for Sree Maya Beauty Centre covering typecheck,
  lint, production build, responsive layout checks, console errors, and link
  verification. Use after code, style, or data edits before committing.
---

# Regression Testing & Quality Gate

## 1. Activation

Use this skill after any change to `src/`, `index.html`, `public/`, or build configuration, and before committing or pushing to `main`. Other skills defer test execution order to this skill.

## 2. Execution steps

Execute the quality gate in this strict order using only tools and scripts present in the repository:

1. **Typecheck & Production Build Gate:** Run `npm run build` (which executes `tsc -b && vite build` per `package.json`). Confirm exit code `0` and clean `dist/` output.
2. **Lint Gate:** Run `npm run lint` (`eslint .` using `eslint.config.js`). Confirm zero errors and zero `react-refresh` warnings.
3. **Unit & E2E Tests:** `Not present in repo; see Gaps` (no Vitest, Jest, Playwright, or Cypress suite exists in `package.json`).
4. **Local Preview / Dev Server Check:** Launch `npm run preview` (or `npm run dev`) to serve the built application locally.
5. **Responsive & Functional Check:** Verify desktop (`1440px`), tablet (`768px`), and mobile (`390px`) layouts have zero horizontal overflow; test navigation links, mobile hamburger drawer, category filtering, brand search, `/brands/:brandSlug` routing, product search/sort/clear, and zero console errors.
6. **Link & Media Verification:** Verify generated `https://wa.me/...`, `tel:...`, Google Maps, and Instagram links match `src/config/siteConfig.ts`, and verify all external image URLs in `src/config/images.ts` return HTTP 200 image responses.

## 3. Project file references

- `package.json` — Scripts: `dev` (`vite`), `build` (`tsc -b && vite build`), `lint` (`eslint .`), `preview` (`vite preview`).
- `eslint.config.js` — ESLint 9 configuration.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` — TypeScript project build settings.
- `src/config/images.ts`, `src/config/siteConfig.ts`, `src/utils/whatsapp.ts` — Targets for link and image verification.
- Unit, integration, API, and E2E test suites: **Not present in repo; see Gaps**.

## 4. Do

- Run `npm run lint` and `npm run build` after the final edit and report exact command results.
- Verify `/brands/vgr` and fallback routes work cleanly under `npm run preview`.
- Report unverified checks explicitly if a headless browser or remote environment is unavailable.

## 5. Don't

- Don't claim a check passed unless it was run after the final file edit.
- Don't invent test scripts (`npm test`, `vitest`, `playwright`) that do not exist in `package.json`.
- Don't wire `scripts/validate-skills.sh` into `npm run build`.

## 6. Verification checklist

- [ ] `npm run lint` exits with code `0`.
- [ ] `npm run build` (`tsc -b && vite build`) exits with code `0` and emits `dist/`.
- [ ] All 27 image URLs in `src/config/images.ts` return HTTP 200 with `image/*` content type.
- [ ] WhatsApp, `tel:`, Google Maps, and Instagram links resolve with properly encoded targets.
- [ ] Zero runtime console errors and zero horizontal overflow on desktop and mobile.

## 7. Commands

- `npm run lint` — ESLint check.
- `npm run build` — TypeScript project build (`tsc -b`) and Vite production bundle (`vite build`).
- `npm run dev` — Vite development server.
- `npm run preview` — Serve `dist/` locally for post-build verification.
