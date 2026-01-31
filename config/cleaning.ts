import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const cleaningConfig: BusinessConfig = {
  slug: "cleaning",
  name: "Sparkle Clean Co",
  design: "minimal",
  theme: {
    primary: "#065f46",
    secondary: "#10b981",
    primaryForeground: "#fff",
    secondaryForeground: "#fff",
  },
  features: {
    showBooking: true,
    showPricing: true,
    showFleet: false,
    showGallery: false,
    showFAQ: true,
  },
  seo: {
    title: "Sparkle Clean Co | Residential & Commercial Cleaning",
    description: "Professional cleaning. Residential and commercial. Eco-friendly options.",
    keywords: ["cleaning", "house cleaning", "office cleaning", "deep clean"],
  },
  footerContact: OWNER_CONTACT_URL,
  nav: [
    { slug: "home", label: "Home" },
    { slug: "services", label: "Services" },
    { slug: "pricing", label: "Pricing" },
    { slug: "book-now", label: "Book Now" },
  ],
  pages: [
    {
      slug: "home",
      title: "Home",
      description: "Sparkle Clean Co - Clean spaces, clear minds",
      sections: [
        {
          type: "Hero",
          title: "Clean Spaces, Clear Minds",
          subtitle: "Residential and commercial cleaning. Regular or one-time. Eco-friendly options.",
          ctaText: "Book a Clean",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        },
        {
          type: "ServicesGrid",
          title: "Our Services",
          subtitle: "What we offer",
          items: [
            { title: "Residential", description: "Homes and apartments. Weekly, bi-weekly, or monthly.", icon: "sparkles" },
            { title: "Commercial", description: "Offices, retail. After-hours available.", icon: "sparkles" },
            { title: "Deep & Move-Out", description: "Deep cleans and move-in/move-out.", icon: "sparkles" },
          ],
        },
        {
          type: "Gallery",
          title: "Our Work",
          images: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
          ],
        },
        {
          type: "Testimonials",
          items: [
            { quote: "Our office has never looked better. Reliable and thorough.", author: "Maria T.", role: "Office Manager" },
            { quote: "I love coming home to a spotless house.", author: "Chris P.", role: "Homeowner" },
          ],
        },
        {
          type: "CTA",
          title: "Ready to Book?",
          ctaText: "Book Now",
          ctaHref: OWNER_CONTACT_URL,
        },
      ],
    },
    {
      slug: "services",
      title: "Services",
      description: "Cleaning services",
      sections: [
        {
          type: "Hero",
          title: "Services",
          subtitle: "Tailored cleaning for your space.",
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        },
        {
          type: "ImageWithText",
          title: "Residential & Commercial",
          body: "From homes to offices, we bring the same high standards. Eco-friendly options available.",
          image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200",
          imagePosition: "right",
        },
        {
          type: "FeatureList",
          layout: "grid",
          items: [
            { title: "Regular Cleaning", description: "Weekly, bi-weekly, or monthly maintenance cleaning." },
            { title: "Deep Cleaning", description: "Thorough top-to-bottom clean for homes and offices." },
            { title: "Move-In / Move-Out", description: "Get your space ready for the next chapter." },
            { title: "Eco-Friendly Options", description: "Green products and methods available." },
          ],
        },
      ],
    },
    {
      slug: "pricing",
      title: "Pricing",
      description: "Cleaning pricing plans",
      sections: [
        {
          type: "Hero",
          title: "Pricing",
          subtitle: "Transparent pricing. No hidden fees.",
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        },
        {
          type: "PricingTable",
          title: "Plans",
          subtitle: "Choose what fits your needs",
          plans: [
            {
              name: "One-Time",
              price: "From $150",
              period: "per visit",
              features: ["Deep clean", "Custom scope", "Ideal for move-out"],
              ctaText: "Get Quote",
              ctaHref: OWNER_CONTACT_URL,
            },
            {
              name: "Bi-Weekly",
              price: "$120",
              period: "per visit",
              features: ["Every 2 weeks", "Consistent schedule", "10% off one-time rate"],
              ctaText: "Book",
              ctaHref: OWNER_CONTACT_URL,
              highlighted: true,
            },
            {
              name: "Weekly",
              price: "$100",
              period: "per visit",
              features: ["Every week", "Priority scheduling", "15% off one-time rate"],
              ctaText: "Book",
              ctaHref: OWNER_CONTACT_URL,
            },
          ],
        },
      ],
    },
    {
      slug: "book-now",
      title: "Book Now",
      description: "Book a cleaning",
      sections: [
        {
          type: "Hero",
          title: "Book a Clean",
          subtitle: "Select your service and we'll confirm availability.",
          image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
        },
        {
          type: "ContactForm",
          title: "Booking Request (UI only)",
          fields: [
            { name: "name", label: "Name", type: "text", placeholder: "Your name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
            { name: "address", label: "Address", type: "text", placeholder: "Service address" },
            { name: "frequency", label: "Frequency", type: "text", placeholder: "One-time, weekly, etc." },
          ],
        },
      ],
    },
  ],
};
