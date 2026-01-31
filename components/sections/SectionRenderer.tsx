/**
 * Renders a section by type from config. Wraps in AnimateSection for scroll-in
 * animation and design variation (alternating section backgrounds by index).
 */

import type { SectionConfig } from "@/config/types";
import { AnimateSection } from "@/components/ui/AnimateSection";
import { Hero } from "./Hero";
import { ServicesGrid } from "./ServicesGrid";
import { FeatureList } from "./FeatureList";
import { ImageWithText } from "./ImageWithText";
import { Testimonials } from "./Testimonials";
import { Stats } from "./Stats";
import { CTA } from "./CTA";
import { FAQ } from "./FAQ";
import { Gallery } from "./Gallery";
import { PricingTable } from "./PricingTable";
import { ContactForm } from "./ContactForm";

interface SectionRendererProps {
  section: SectionConfig;
  primaryColor?: string;
  sectionIndex?: number;
  design?: import("@/config/types").DesignVariant;
}

export function SectionRenderer({ section, primaryColor, sectionIndex = 0, design = "minimal" }: SectionRendererProps) {
  const content = (() => {
    switch (section.type) {
      case "Hero":
        return <Hero section={section} design={design} />;
      case "ServicesGrid":
        return <ServicesGrid section={section} primaryColor={primaryColor} design={design} />;
      case "FeatureList":
        return <FeatureList section={section} primaryColor={primaryColor} design={design} />;
      case "ImageWithText":
        return <ImageWithText section={section} primaryColor={primaryColor} design={design} />;
      case "Testimonials":
        return <Testimonials section={section} design={design} />;
      case "Stats":
        return <Stats section={section} primaryColor={primaryColor} design={design} />;
      case "CTA":
        return <CTA section={section} design={design} />;
      case "FAQ":
        return <FAQ section={section} design={design} />;
      case "Gallery":
        return <Gallery section={section} design={design} />;
      case "PricingTable":
        return <PricingTable section={section} primaryColor={primaryColor} design={design} />;
      case "ContactForm":
        return <ContactForm section={section} design={design} />;
      default:
        return null;
    }
  })();

  return (
    <AnimateSection
      sectionIndex={sectionIndex}
      design={design}
      isHero={section.type === "Hero"}
    >
      {content}
    </AnimateSection>
  );
}
