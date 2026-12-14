# Sree Maya Beauty Centre

Official retail and wholesale brand website for **Sree Maya Beauty Centre** in Trichy, Tamil Nadu, India.

Built with React, TypeScript, Vite, Tailwind CSS, React Router, and Lucide React.

> **Important:** This is a physical retail store showcase (not an e-commerce site). No prices, stock quantities, carts, checkouts, or online payments are displayed.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
```

## Where to Configure Store Details & Catalogue Data

- **Store contact, WhatsApp number, address, hours, Maps & social links:** `src/config/siteConfig.ts`
- **Centralized image URLs:** `src/config/images.ts`
- **Product categories (7 core departments):** `src/data/categories.ts`
- **Featured collections:** `src/data/collections.ts`
- **Brand directory (including provisional/sample flags):** `src/data/brands.ts`
- **Product catalogue items:** `src/data/products.ts`

## Deployment (Vercel)

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- SPA Routing: Configured via `vercel.json`
