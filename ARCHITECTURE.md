# Architecture: Route → Config → UI

This is a **UI-only**, **config-driven** multi-business website. No database, no backend APIs. All content, pages, sections, and theming are driven by route + config.

## Flow

```
URL (e.g. /trucking/services)
    → [business] = trucking, [page] = services
    → getBusinessConfig("trucking") → BusinessConfig
    → config.pages.find(p => p.slug === "services") → PageConfig
    → page.sections[] → SectionConfig[]
    → SectionRenderer(section) → Hero | ServicesGrid | ... (reusable section component)
```

- **Route**: `/[business]` (home) or `/[business]/[page]` (sub-page).
- **Config**: One config file per business in `config/` (e.g. `trucking.ts`). `lib/getBusinessConfig.ts` returns the config for a given `business` slug.
- **Layout**: `app/[business]/layout.tsx` wraps all business routes with `BusinessLayout`, which injects theme CSS variables and renders `Header` (nav from config) + `Footer`.
- **Pages**: Each business has a list of `pages` in config. Each page has `slug`, `title`, and `sections[]`. The home route shows the page with `slug === "home"` (or the first page). Sub-routes show the page whose `slug` matches `[page]`.
- **Sections**: Each section has a `type` (e.g. `Hero`, `ServicesGrid`) and type-specific props. `SectionRenderer` maps `section.type` to a reusable section component and passes `section` + `primaryColor` from theme.

## Folder Structure

```
app/
  layout.tsx              # Root layout
  page.tsx                # Index: list of business links
  [business]/
    layout.tsx            # Business layout (theme + nav + footer), generateMetadata
    page.tsx              # Business home (first/home page)
    [page]/
      page.tsx            # Business sub-pages, generateMetadata per page
  globals.css
components/
  layout/
    BusinessLayout.tsx    # Wraps theme + Header + Footer
    Header.tsx            # Nav from config, active route highlight (client)
    Footer.tsx            # Name + footerContact from config
  sections/
    SectionRenderer.tsx  # type → component
    Hero.tsx
    ServicesGrid.tsx
    FeatureList.tsx
    ImageWithText.tsx
    Testimonials.tsx
    Stats.tsx
    CTA.tsx
    FAQ.tsx               # Client: accordion
    Gallery.tsx
    PricingTable.tsx
    ContactForm.tsx       # UI only, no submission
config/
  types.ts                # BusinessConfig, PageConfig, SectionConfig (discriminated union), Theme, FeatureFlags
  trucking.ts             # Full example: Home, Services, Fleet, Get Quote, Safety
  construction.ts         # Full example: Home, Services, Projects, About, Contact
  cleaning.ts             # Full example: Home, Services, Pricing, Book Now
  moving.ts | auto.ts | medical.ts  # Stub configs
lib/
  getBusinessConfig.ts    # getBusinessConfig(slug), BUSINESS_SLUGS
```

## Config Shape

- **BusinessConfig**: `slug`, `name`, `theme` (primary, secondary, etc.), `features` (showBooking, showPricing, showFleet, showGallery, showFAQ), `pages[]`, `nav?` (optional; else derived from pages), `seo`, `footerContact`.
- **PageConfig**: `slug`, `title`, `description?`, `sections[]`.
- **SectionConfig**: Discriminated union by `type`: `Hero`, `ServicesGrid`, `FeatureList`, `ImageWithText`, `Testimonials`, `Stats`, `CTA`, `FAQ`, `Gallery`, `PricingTable`, `ContactForm`. Each type has its own props (e.g. Hero: title, subtitle, ctaText, ctaHref).

## Theming

- Theme is stored in config (`theme.primary`, `theme.secondary`, etc.).
- `BusinessLayout` sets CSS custom properties (`--color-primary`, etc.) on the wrapper div.
- `globals.css` defines `.btn-primary` / `.btn-secondary` using these variables.
- Section components receive `primaryColor` where needed for inline styles (e.g. icons, stats).

## Navigation

- Nav items come from `config.nav` if present; otherwise derived from `config.pages` (slug + title).
- `Header` is a client component: uses `usePathname()` to highlight the active route. Links: `/[business]` for home, `/[business]/[page]` for others.

## SEO (Static)

- `app/[business]/layout.tsx`: `generateMetadata` uses `config.seo` (title, description, keywords).
- `app/[business]/[page]/page.tsx`: `generateMetadata` uses `page.title`, `page.description`, and `config.name` for per-page titles/descriptions.

## Feature Flags

- Stored in `config.features` (showBooking, showPricing, showFleet, showGallery, showFAQ). Used to conditionally show/hide parts of the UI or entire pages in config (e.g. only include a Pricing page when `showPricing` is true). No backend; purely for driving which pages/sections you define per business.

## Adding a New Business

1. Add slug to `BusinessSlug` in `config/types.ts`.
2. Create `config/<slug>.ts` with `BusinessConfig` (theme, pages, nav, seo, etc.).
3. Register in `lib/getBusinessConfig.ts` (import config and add to `configs` + `BUSINESS_SLUGS`).

## Adding a New Section Type

1. Add the section config type to the `SectionConfig` union in `config/types.ts`.
2. Create a component in `components/sections/` that accepts that config.
3. Add a case in `SectionRenderer` mapping `section.type` to the component.
