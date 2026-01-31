"use client";

import { motion } from "framer-motion";
import type { DesignVariant } from "@/config/types";
import { getSectionBgClass } from "@/lib/designStyles";

interface AnimateSectionProps {
  children: React.ReactNode;
  sectionIndex?: number;
  /** Design variant: section background alternation is per-design */
  design?: DesignVariant;
  className?: string;
  /** When true, Hero uses its own full-bleed background (e.g. industrial dark gradient) */
  isHero?: boolean;
}

export function AnimateSection({
  children,
  sectionIndex = 0,
  design = "minimal",
  className = "",
  isHero = false,
}: AnimateSectionProps) {
  const bgClass = getSectionBgClass(design, sectionIndex, isHero);
  const isAboveFold = sectionIndex === 0 && isHero;

  return (
    <motion.section
      initial={isAboveFold ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={isAboveFold ? undefined : { opacity: 1, y: 0 }}
      viewport={isAboveFold ? undefined : { once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`${bgClass} ${className}`.trim()}
    >
      {children}
    </motion.section>
  );
}
