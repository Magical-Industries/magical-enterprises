# Magical Enterprises

Home of **[Magical Enterprises](https://magical.enterprises)** — a store hub and company site for printed magic, everyday wizards.

**Live:** [https://magical.enterprises](https://magical.enterprises)

## What’s here

A modern static marketing site (Astro) that:

- Showcases the three storefronts: **Etsy**, **Shopify**, and **Redbubble**
- Highlights featured products with original brand assets
- Tells the Magical Enterprises story (family business, designed & made in the USA)
- Offers a contact form and social links
- Publishes product guides at permanent URLs that always open the latest version (`/guides/goal-racers/`)

Brand colors are drawn from the logo (deep purple, gold, coral). Backgrounds and product imagery use original brand assets.

## Stack

- [Astro](https://astro.build) — static site generation
- Plain CSS design system
- GitHub Pages via GitHub Actions

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Guides

Each guide has one public URL, `/guides/<slug>/`, which always embeds the newest PDF inside the site header. Files themselves stay versioned.

To publish a new edition:

1. Add `public/guides/<slug>/<version>.pdf`. Do not overwrite an older file.
2. Insert a new entry at the **start** of that guide’s `versions` list in `src/data/guides.ts`.

The slug stays the same, so links, QR codes, and the printed address keep working. `/guides/<slug>/<older-version>/` still opens that exact file in the same frame, with a link back to the latest.

## Deploy

Pushes to `main` build and deploy to GitHub Pages. Custom domain: `magical.enterprises` (see `public/CNAME`).

## Staging

Design and content previews ship first to
[staging.magical.enterprises](https://staging.magical.enterprises)
(`Magical-Industries/staging-magical-enterprises`).
