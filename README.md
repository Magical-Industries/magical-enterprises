# Magical Enterprises

Home of **[Magical Enterprises](https://magical.enterprises)** — a store hub and company site for printed magic, everyday wizards.

**Live:** [https://magical.enterprises](https://magical.enterprises)

## What’s here

A modern static marketing site (Astro) that:

- Showcases the three storefronts: **Etsy**, **Shopify**, and **Redbubble**
- Highlights featured products with original brand assets
- Tells the Magical Enterprises story (family business, designed & made in the USA)
- Offers a contact form and social links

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

## Deploy

Pushes to `main` build and deploy to GitHub Pages. Custom domain: `magical.enterprises` (see `public/CNAME`).

## Staging

Design and content previews ship first to
[staging.magical.enterprises](https://staging.magical.enterprises)
(`Magical-Industries/staging-magical-enterprises`).
