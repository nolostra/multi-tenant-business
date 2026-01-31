/**
 * Config-driven multi-business types.
 * Route → config → pages → sections. No backend; UI only.
 * All contact/quote inquiries redirect to owner's portfolio.
 */

export const OWNER_CONTACT_URL = "https://nolostra.github.io/nolostra";

/** Slugs that redirect to OWNER_CONTACT_URL (used for static export; no server redirects on GitHub Pages) */
export const REDIRECT_ONLY_SLUGS = ["get-quote", "contact", "book-now", "appointments"] as const;

export type BusinessSlug =
  | "trucking"
  | "construction"
  | "cleaning"
  | "moving"
  | "auto"
  | "medical";

/** Design variant: drives header, footer, section, and card styling per business */
export type DesignVariant =
  | "industrial"  // trucking: dark header, strong borders
  | "warm"        // construction: amber accents, rounded
  | "minimal"     // cleaning: lots of white, thin borders
  | "bold"        // moving: purple bar, high contrast
  | "corporate"   // auto: structured, red accents
  | "clinical";  // medical: crisp white, teal accents

export interface Theme {
  primary: string;
  secondary: string;
  primaryForeground?: string;
  secondaryForeground?: string;
  /** Optional: accent for highlights */
  accent?: string;
}

export interface FeatureFlags {
  showBooking?: boolean;
  showPricing?: boolean;
  showFleet?: boolean;
  showGallery?: boolean;
  showFAQ?: boolean;
}

export interface NavItem {
  slug: string;
  label: string;
}

export interface PageConfig {
  slug: string;
  title: string;
  /** SEO: used in generateMetadata */
  description?: string;
  sections: SectionConfig[];
}

/** Section configs: discriminated union by type */
export type SectionConfig =
  | HeroSectionConfig
  | ServicesGridSectionConfig
  | FeatureListSectionConfig
  | ImageWithTextSectionConfig
  | TestimonialsSectionConfig
  | StatsSectionConfig
  | CTASectionConfig
  | FAQSectionConfig
  | GallerySectionConfig
  | PricingTableSectionConfig
  | ContactFormSectionConfig;

export interface HeroSectionConfig {
  type: "Hero";
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
  /** Optional image path or URL */
  image?: string;
}

export interface ServicesGridSectionConfig {
  type: "ServicesGrid";
  title?: string;
  subtitle?: string;
  items: { title: string; description: string; icon?: string }[];
}

export interface FeatureListSectionConfig {
  type: "FeatureList";
  title?: string;
  subtitle?: string;
  items: { title: string; description: string; icon?: string }[];
  /** Layout: 'list' | 'grid' | 'alternate' */
  layout?: "list" | "grid" | "alternate";
}

export interface ImageWithTextSectionConfig {
  type: "ImageWithText";
  title: string;
  body: string;
  image: string;
  imagePosition?: "left" | "right";
  ctaText?: string;
  ctaHref?: string;
}

export interface TestimonialsSectionConfig {
  type: "Testimonials";
  title?: string;
  subtitle?: string;
  items: { quote: string; author: string; role?: string }[];
}

export interface StatsSectionConfig {
  type: "Stats";
  items: { value: string; label: string }[];
}

export interface CTASectionConfig {
  type: "CTA";
  title: string;
  subtitle?: string;
  ctaText: string;
  ctaHref: string;
}

export interface FAQSectionConfig {
  type: "FAQ";
  title?: string;
  items: { question: string; answer: string }[];
}

export interface GallerySectionConfig {
  type: "Gallery";
  title?: string;
  /** Image URLs or paths */
  images: string[];
}

export interface PricingTableSectionConfig {
  type: "PricingTable";
  title?: string;
  subtitle?: string;
  plans: {
    name: string;
    price: string;
    period?: string;
    features: string[];
    ctaText?: string;
    ctaHref?: string;
    highlighted?: boolean;
  }[];
}

export interface ContactFormSectionConfig {
  type: "ContactForm";
  title?: string;
  subtitle?: string;
  /** UI-only: field definitions for display (no submission) */
  fields?: { name: string; label: string; type: string; placeholder?: string }[];
}

export interface BusinessConfig {
  slug: BusinessSlug;
  name: string;
  theme: Theme;
  /** Design variant: distinct header, cards, sections per business */
  design: DesignVariant;
  features: FeatureFlags;
  /** Ordered list of pages; first with slug 'home' is root, or first page */
  pages: PageConfig[];
  /** Nav items; if omitted, derived from pages */
  nav?: NavItem[];
  /** Default SEO for site */
  seo: {
    title: string;
    description: string;
    keywords?: string[];
  };
  /** Footer contact line */
  footerContact?: string;
  /** Optional footer tagline (e.g. "Licensed • Insured • DOT Compliant") */
  footerTagline?: string;
}
