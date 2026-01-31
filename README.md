# Multi-Tenant Business (UI-Only)

A **config-driven**, **UI-only** multi-business website. One codebase supports multiple business types; each has different pages, sections, and themes. No database or backend APIs.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **lucide-react** (icons)

## Routes (Business Types)

| Route | Business |
|-------|----------|
| `/trucking` | Pro Haul Trucking (Home, Services, Fleet, Get Quote, Safety) |
| `/construction` | Solid Ground Construction (Home, Services, Projects, About, Contact) |
| `/cleaning` | Sparkle Clean Co (Home, Services, Pricing, Book Now) |
| `/moving` | Smooth Move Relocation |
| `/auto` | Trusted Auto Care |
| `/medical` | Wellness First Clinic (Home, Treatments, Doctors, Appointments) |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the business index. Click a business to view its site.

## GitHub Pages

The site is set up for **static export** and deploys to GitHub Pages via Actions.

1. **Enable Pages**: In the repo on GitHub, go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
2. **Deploy**: Push to `main`; the workflow builds the static site and deploys to the `github-pages` environment. The site will be at **https://&lt;user&gt;.github.io/multi-tenant-business/**.
3. **Local build**: Run `npm run build`; output is in the `out` folder. Links and assets use base path `/multi-tenant-business` for production.

## How It Works

1. **Route** → `/[business]` or `/[business]/[page]` (e.g. `/trucking/services`).
2. **Config** → `getBusinessConfig(business)` returns that business’s config (theme, pages, nav, SEO).
3. **Page** → The page with matching `slug` is selected; its `sections[]` are rendered in order.
4. **Sections** → `SectionRenderer` maps each section’s `type` to a reusable component (Hero, ServicesGrid, FAQ, etc.).

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for folder structure, config shape, and how to add businesses or section types.

## Config Files

- **`config/types.ts`** – Shared types: `BusinessConfig`, `PageConfig`, `SectionConfig` (discriminated union), `Theme`, `FeatureFlags`.
- **`config/trucking.ts`**, **`config/construction.ts`**, **`config/cleaning.ts`** – Full example configs with multiple pages and section types.
- **`config/moving.ts`**, **`config/auto.ts`**, **`config/medical.ts`** – Stub configs (extend as needed).

## Section Types

| Type | Description |
|------|-------------|
| Hero | Title, subtitle, optional CTA |
| ServicesGrid | Grid of service items (title, description, icon) |
| FeatureList | List/grid/alternate layout of features |
| ImageWithText | Two-column image + text + optional CTA |
| Testimonials | Quote cards |
| Stats | Stat values + labels |
| CTA | Call-to-action block |
| FAQ | Accordion FAQ (client component) |
| Gallery | Image grid (placeholder) |
| PricingTable | Plans with features and CTAs |
| ContactForm | UI-only form (no submission) |

## Images

- **Hero**: optional `image` URL or path (e.g. Unsplash URL or `/images/hero.jpg`).
- **ImageWithText**: `image` (required) for the side image.
- **Gallery**: `images[]` array of URLs or paths.

`components/ui/SectionImage.tsx` wraps Next.js `Image` and supports both external URLs (Unsplash allowed in `next.config.js`) and local paths under `/public`. Add local images to `public/images/` and use paths like `/images/photo.jpg` in config.

## Feature Flags

Per-business flags in `config.features`: `showBooking`, `showPricing`, `showFleet`, `showGallery`, `showFAQ`. Use them to drive which pages or sections appear in config (no backend).

## Theming

Each business defines `theme.primary`, `theme.secondary`, etc. The layout injects these as CSS variables (`--color-primary`, etc.); `.btn-primary` and section components use them.
