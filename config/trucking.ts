import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const truckingConfig: BusinessConfig = {
  slug: "trucking",
  name: "Pro Haul Trucking",
  design: "industrial",
  theme: {
    primary: "#0f172a",
    secondary: "#f59e0b",
    primaryForeground: "#fff",
    secondaryForeground: "#0f172a",
    accent: "#38bdf8",
  },
  features: {
    showFleet: true,
    showPricing: false,
    showBooking: true,
    showGallery: true,
    showFAQ: true,
  },
  seo: {
    title: "Pro Haul Trucking | Freight & Logistics",
    description: "Reliable freight and logistics. FTL, LTL, expedited. Get a quote.",
    keywords: ["trucking", "freight", "logistics", "FTL", "LTL"],
  },
  footerContact: OWNER_CONTACT_URL,
  footerTagline: "Licensed • Insured • DOT Compliant",
  nav: [
    { slug: "home", label: "Home" },
    { slug: "services", label: "Services" },
    { slug: "fleet", label: "Fleet" },
    { slug: "get-quote", label: "Get Quote" },
    { slug: "safety", label: "Safety" },
  ],
  pages: [
    {
      slug: "home",
      title: "Home",
      description: "Pro Haul Trucking - Reliable freight and logistics",
      sections: [
        {
          type: "Hero",
          title: "Reliable Freight & Logistics",
          subtitle: "Cross-country and regional hauling. On time, every time.",
          ctaText: "Get a Quote",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200",
        },
        {
          type: "Stats",
          items: [
            { value: "15+", label: "Years Experience" },
            { value: "500+", label: "Happy Clients" },
            { value: "99%", label: "On-Time Delivery" },
          ],
        },
        {
          type: "ServicesGrid",
          title: "Our Services",
          subtitle: "Full-service freight solutions",
          items: [
            { title: "Full Truckload (FTL)", description: "Dedicated trailers for large shipments.", icon: "truck" },
            { title: "Less Than Truckload (LTL)", description: "Cost-effective shared freight.", icon: "truck" },
            { title: "Expedited & Hot Shot", description: "Time-critical deliveries.", icon: "truck" },
          ],
        },
        {
          type: "Gallery",
          title: "Fleet & Operations",
          images: [
            "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800",
            "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800",
            "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800",
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
            "https://images.unsplash.com/photo-1605152276897-4f618f831968?w=800",
          ],
        },
        {
          type: "Testimonials",
          title: "What Clients Say",
          items: [
            { quote: "They delivered our machinery on schedule. Professional from start to finish.", author: "Sarah M.", role: "Operations Manager" },
            { quote: "Best rates and communication we've had with a carrier.", author: "James L.", role: "Logistics Coordinator" },
            { quote: "Reliable LTL options that saved us time and money. Highly recommend.", author: "Maria K.", role: "Supply Chain Director" },
          ],
        },
        {
          type: "CTA",
          title: "Ready to Ship?",
          subtitle: "Get a free quote in minutes.",
          ctaText: "Get a Quote",
          ctaHref: OWNER_CONTACT_URL,
        },
      ],
    },
    {
      slug: "services",
      title: "Services",
      description: "Freight and logistics services",
      sections: [
        {
          type: "Hero",
          title: "Our Services",
          subtitle: "Full-service freight and logistics solutions.",
          image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200",
        },
        {
          type: "FeatureList",
          title: "What We Offer",
          layout: "grid",
          items: [
            { title: "Full Truckload", description: "Dedicated capacity for your entire shipment." },
            { title: "LTL", description: "Share trailer space and save on smaller loads." },
            { title: "Expedited", description: "Priority dispatch for time-sensitive freight." },
            { title: "Warehousing", description: "Short- and long-term storage options." },
          ],
        },
      ],
    },
    {
      slug: "fleet",
      title: "Fleet",
      description: "Our fleet and equipment",
      sections: [
        {
          type: "Hero",
          title: "Our Fleet",
          subtitle: "Modern equipment, maintained to the highest standards.",
          image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200",
        },
        {
          type: "ImageWithText",
          title: "Dry Van Trailers",
          body: "Our dry van fleet handles general freight with temperature-controlled options available. All trailers are GPS-tracked.",
          image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200",
          imagePosition: "left",
        },
        {
          type: "Stats",
          items: [
            { value: "200+", label: "Tractors" },
            { value: "400+", label: "Trailers" },
            { value: "24/7", label: "Tracking" },
          ],
        },
      ],
    },
    {
      slug: "get-quote",
      title: "Get Quote",
      description: "Request a freight quote",
      sections: [
        {
          type: "Hero",
          title: "Get a Quote",
          subtitle: "Tell us about your shipment. We'll respond within 24 hours.",
          image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200",
        },
        {
          type: "ContactForm",
          title: "Quote Request",
          subtitle: "Fill out the form (UI only – no submission).",
          fields: [
            { name: "name", label: "Contact Name", type: "text", placeholder: "Your name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
            { name: "origin", label: "Origin", type: "text", placeholder: "City, State" },
            { name: "destination", label: "Destination", type: "text", placeholder: "City, State" },
            { name: "weight", label: "Approx. Weight (lbs)", type: "text", placeholder: "e.g. 10000" },
          ],
        },
      ],
    },
    {
      slug: "safety",
      title: "Safety",
      description: "Safety and compliance",
      sections: [
        {
          type: "Hero",
          title: "Safety First",
          subtitle: "Our commitment to safety and compliance.",
          image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200",
        },
        {
          type: "FeatureList",
          title: "Safety Program",
          layout: "list",
          items: [
            { title: "CSA Compliance", description: "We maintain top CSA scores and continuous monitoring." },
            { title: "Driver Training", description: "Ongoing safety and defensive driving training." },
            { title: "Maintenance", description: "Preventive maintenance and pre-trip inspections." },
          ],
        },
        {
          type: "FAQ",
          title: "Safety FAQ",
          items: [
            { question: "What is your safety rating?", answer: "We maintain a CSA score well below the intervention threshold." },
            { question: "Do you drug test drivers?", answer: "Yes. Pre-employment and random testing per FMCSA requirements." },
          ],
        },
      ],
    },
  ],
};
