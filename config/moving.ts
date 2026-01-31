import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const movingConfig: BusinessConfig = {
  slug: "moving",
  name: "Smooth Move Relocation",
  design: "bold",
  theme: { primary: "#4c1d95", secondary: "#8b5cf6", primaryForeground: "#fff", secondaryForeground: "#fff" },
  features: { showBooking: true, showPricing: false, showFleet: false, showGallery: true, showFAQ: false },
  seo: { title: "Smooth Move Relocation", description: "Local and long-distance moves." },
  footerContact: OWNER_CONTACT_URL,
  nav: [{ slug: "home", label: "Home" }, { slug: "services", label: "Services" }],
  pages: [
    {
      slug: "home",
      title: "Home",
      sections: [
        {
          type: "Hero",
          title: "Move Without the Stress",
          subtitle: "Local and long-distance moves. Packing, loading, delivery.",
          ctaText: "Get a Quote",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        },
        {
          type: "ImageWithText",
          title: "Full-Service Moving",
          body: "We handle packing, loading, transport, and unloading. Licensed and insured.",
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
          imagePosition: "left",
        },
        {
          type: "Gallery",
          title: "Recent Moves",
          images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800",
          ],
        },
        { type: "ServicesGrid", items: [{ title: "Local Moves", description: "Same-day and short-distance." }, { title: "Long Distance", description: "Cross-state relocation." }] },
      ],
    },
    {
      slug: "services",
      title: "Services",
      sections: [
        {
          type: "Hero",
          title: "Our Services",
          subtitle: "Full-service moving. Packing and supplies available.",
          image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200",
        },
      ],
    },
  ],
};
