import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const constructionConfig: BusinessConfig = {
  slug: "construction",
  name: "Solid Ground Construction",
  design: "warm",
  theme: {
    primary: "#78350f",
    secondary: "#f59e0b",
    primaryForeground: "#fff",
    secondaryForeground: "#fff",
  },
  features: {
    showFleet: false,
    showPricing: false,
    showBooking: false,
    showGallery: true,
    showFAQ: true,
  },
  seo: {
    title: "Solid Ground Construction | Residential & Commercial",
    description: "Licensed construction and renovation. New builds, remodels, repairs.",
    keywords: ["construction", "renovation", "remodel", "contractor"],
  },
  footerContact: OWNER_CONTACT_URL,
  nav: [
    { slug: "home", label: "Home" },
    { slug: "services", label: "Services" },
    { slug: "projects", label: "Projects" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Contact" },
  ],
  pages: [
    {
      slug: "home",
      title: "Home",
      description: "Solid Ground Construction - Build it right",
      sections: [
        {
          type: "Hero",
          title: "Build It Right",
          subtitle: "Residential and commercial construction. Licensed, insured, on budget.",
          ctaText: "Start Your Project",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200",
        },
        {
          type: "ServicesGrid",
          title: "What We Do",
          subtitle: "From foundation to finish",
          items: [
            { title: "New Builds", description: "Residential and light commercial.", icon: "hardHat" },
            { title: "Renovations", description: "Kitchens, bathrooms, additions.", icon: "hardHat" },
            { title: "Repairs", description: "Structural, roofing, siding.", icon: "hardHat" },
          ],
        },
        {
          type: "Testimonials",
          title: "What Clients Say",
          items: [
            { quote: "Our kitchen remodel came in on budget and ahead of schedule.", author: "Lisa K.", role: "Homeowner" },
            { quote: "Professional crew. Clean job site.", author: "David R.", role: "Property Manager" },
          ],
        },
        {
          type: "CTA",
          title: "Ready to Build?",
          subtitle: "Free estimates. No obligation.",
          ctaText: "Contact Us",
          ctaHref: OWNER_CONTACT_URL,
        },
      ],
    },
    {
      slug: "services",
      title: "Services",
      description: "Construction and renovation services",
      sections: [
        {
          type: "Hero",
          title: "Our Services",
          subtitle: "Full-service construction and renovation.",
          image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1200",
        },
        {
          type: "FeatureList",
          title: "Service Areas",
          layout: "alternate",
          items: [
            { title: "New Construction", description: "Residential and light commercial from foundation to finish." },
            { title: "Renovation & Remodel", description: "Kitchens, bathrooms, basements, and whole-house remodels." },
            { title: "Repairs & Maintenance", description: "Structural repairs, roofing, siding, and routine upkeep." },
          ],
        },
      ],
    },
    {
      slug: "projects",
      title: "Projects",
      description: "Recent projects and gallery",
      sections: [
        {
          type: "Hero",
          title: "Our Projects",
          subtitle: "A selection of recent work.",
        },
        {
          type: "Gallery",
          title: "Project Gallery",
          images: [
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800",
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
          ],
        },
      ],
    },
    {
      slug: "about",
      title: "About",
      description: "About Solid Ground Construction",
      sections: [
        {
          type: "Hero",
          title: "About Us",
          subtitle: "Family-owned. Quality-driven. Licensed and insured.",
        },
        {
          type: "ImageWithText",
          title: "Our Story",
          body: "We've been building and renovating in the community for over 20 years. Our team brings experience, integrity, and a commitment to doing the job right.",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200",
          imagePosition: "right",
        },
        {
          type: "Stats",
          items: [
            { value: "20+", label: "Years in Business" },
            { value: "1000+", label: "Projects Completed" },
            { value: "100%", label: "Licensed & Insured" },
          ],
        },
      ],
    },
    {
      slug: "contact",
      title: "Contact",
      description: "Get in touch",
      sections: [
        {
          type: "Hero",
          title: "Contact Us",
          subtitle: "Get a free estimate. We'll respond within 24 hours.",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200",
        },
        {
          type: "ContactForm",
          title: "Send a Message",
          fields: [
            { name: "name", label: "Name", type: "text", placeholder: "Your name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
            { name: "phone", label: "Phone", type: "tel", placeholder: "(555) 000-0000" },
            { name: "message", label: "Project Details", type: "textarea", placeholder: "Describe your project..." },
          ],
        },
      ],
    },
  ],
};
