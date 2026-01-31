import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const autoConfig: BusinessConfig = {
  slug: "auto",
  name: "Trusted Auto Care",
  design: "corporate",
  theme: { primary: "#b91c1c", secondary: "#ef4444", primaryForeground: "#fff", secondaryForeground: "#fff" },
  features: { showBooking: true, showPricing: false, showFleet: false, showGallery: true, showFAQ: true },
  seo: { title: "Trusted Auto Care", description: "Auto repair and maintenance." },
  footerContact: OWNER_CONTACT_URL,
  nav: [{ slug: "home", label: "Home" }, { slug: "services", label: "Services" }],
  pages: [
    {
      slug: "home",
      title: "Home",
      sections: [
        {
          type: "Hero",
          title: "Expert Auto Repair & Maintenance",
          subtitle: "Honest pricing. Diagnostics, repairs, preventive care.",
          ctaText: "Schedule Service",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200",
        },
        {
          type: "ImageWithText",
          title: "Quality Service",
          body: "ASE-certified technicians. We use quality parts and stand behind our work.",
          image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200",
          imagePosition: "right",
        },
        {
          type: "Gallery",
          title: "Our Shop",
          images: [
            "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800",
            "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
            "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800",
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
            "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800",
          ],
        },
        { type: "ServicesGrid", items: [{ title: "Repairs", description: "Engine, brakes, transmission." }, { title: "Maintenance", description: "Oil changes, tires." }] },
      ],
    },
    {
      slug: "services",
      title: "Services",
      sections: [
        {
          type: "Hero",
          title: "Our Services",
          subtitle: "Repair and maintenance. Honest diagnostics.",
          image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200",
        },
      ],
    },
  ],
};
