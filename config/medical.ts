import type { BusinessConfig } from "./types";
import { OWNER_CONTACT_URL } from "./types";

export const medicalConfig: BusinessConfig = {
  slug: "medical",
  name: "Wellness First Clinic",
  design: "clinical",
  theme: { primary: "#0e7490", secondary: "#06b6d4", primaryForeground: "#fff", secondaryForeground: "#fff" },
  features: { showBooking: true, showPricing: false, showFleet: false, showGallery: true, showFAQ: true },
  seo: { title: "Wellness First Clinic", description: "Primary care and preventive medicine." },
  footerContact: OWNER_CONTACT_URL,
  nav: [
    { slug: "home", label: "Home" },
    { slug: "treatments", label: "Treatments" },
    { slug: "doctors", label: "Doctors" },
    { slug: "appointments", label: "Appointments" },
  ],
  pages: [
    {
      slug: "home",
      title: "Home",
      sections: [
        {
          type: "Hero",
          title: "Your Health, Our Priority",
          subtitle: "Primary care and preventive medicine. Same-day appointments available.",
          ctaText: "Request an Appointment",
          ctaHref: OWNER_CONTACT_URL,
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200",
        },
        {
          type: "ImageWithText",
          title: "Comprehensive Care",
          body: "From annual exams to chronic care management. We take time to listen and create a plan that works for you.",
          image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1200",
          imagePosition: "left",
        },
        {
          type: "Gallery",
          title: "Our Clinic",
          images: [
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
            "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800",
            "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800",
            "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800",
            "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800",
          ],
        },
        { type: "ServicesGrid", items: [{ title: "Primary Care", description: "Annual exams, sick visits." }, { title: "Preventive Care", description: "Screenings, vaccinations." }] },
      ],
    },
    {
      slug: "treatments",
      title: "Treatments",
      sections: [
        {
          type: "Hero",
          title: "Treatments",
          subtitle: "Our treatment options.",
          image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200",
        },
      ],
    },
    {
      slug: "doctors",
      title: "Doctors",
      sections: [
        {
          type: "Hero",
          title: "Our Doctors",
          subtitle: "Meet our team.",
          image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200",
        },
      ],
    },
    {
      slug: "appointments",
      title: "Appointments",
      sections: [
        {
          type: "Hero",
          title: "Request an Appointment",
          subtitle: "We'll confirm by phone or email.",
          image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=1200",
        },
        { type: "ContactForm", title: "Appointment Request", fields: [{ name: "name", label: "Name", type: "text" }, { name: "phone", label: "Phone", type: "tel" }] },
      ],
    },
  ],
};
