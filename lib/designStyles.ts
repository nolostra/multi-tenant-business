/**
 * Design tokens per business. Each design variant drives distinct
 * header, footer, section, hero, and card styling.
 */

import type { DesignVariant } from "@/config/types";

export const headerStyles: Record<DesignVariant, string> = {
  industrial:
    "sticky top-0 z-50 border-b-2 border-[var(--color-secondary)] bg-white text-black shadow-lg",
  warm: "sticky top-0 z-50 border-b-2 border-amber-200 bg-amber-50/95 backdrop-blur shadow-sm",
  minimal:
    "sticky top-0 z-50 border-b border-gray-200 bg-white/98 backdrop-blur",
  bold: "sticky top-0 z-50 border-b-4 bg-white shadow-md",
  corporate:
    "sticky top-0 z-50 border-b border-gray-200 bg-gray-50/95 backdrop-blur",
  clinical:
    "sticky top-0 z-50 border-b border-cyan-100 bg-white/98 backdrop-blur",
};

export const headerNavStyles: Record<DesignVariant, string> = {
  industrial: "text-gray-800 hover:text-[var(--color-secondary)]",
  warm: "text-amber-900/80 hover:text-amber-900",
  minimal: "text-gray-600 hover:text-gray-900",
  bold: "text-gray-600 hover:text-gray-900",
  corporate: "text-gray-600 hover:text-gray-900",
  clinical: "text-cyan-900/80 hover:text-cyan-900",
};

export const footerStyles: Record<DesignVariant, string> = {
  industrial: "border-t-2 border-[var(--color-secondary)] bg-gray-100 text-black py-10",
  warm: "border-t-2 border-amber-200 bg-amber-50 py-10",
  minimal: "border-t border-gray-200 bg-white py-8",
  bold: "border-t-4 bg-gray-900 text-gray-300 py-10",
  corporate: "border-t border-gray-200 bg-gray-100 py-10",
  clinical: "border-t border-cyan-100 bg-cyan-50/50 py-10",
};

export const footerTextStyles: Record<DesignVariant, string> = {
  industrial: "text-gray-900",
  warm: "text-amber-800/70",
  minimal: "text-gray-500",
  bold: "text-gray-400",
  corporate: "text-gray-600",
  clinical: "text-cyan-800/70",
};

/** Section wrapper background by design (alternating when sectionIndex is used).
 *  Pass isHero=true to skip background for Hero sections (e.g. industrial dark gradient). */
export function getSectionBgClass(
  design: DesignVariant,
  sectionIndex: number,
  isHero?: boolean
): string {
  if (isHero && design === "industrial") return "bg-transparent";
  const even: Record<DesignVariant, string> = {
    industrial: "bg-white",
    warm: "bg-amber-50/50",
    minimal: "bg-white",
    bold: "bg-gray-50",
    corporate: "bg-white",
    clinical: "bg-white",
  };
  const odd: Record<DesignVariant, string> = {
    industrial: "bg-gray-50",
    warm: "bg-white",
    minimal: "bg-gray-50/80",
    bold: "bg-white",
    corporate: "bg-gray-50/80",
    clinical: "bg-cyan-50/30",
  };
  return sectionIndex % 2 === 0 ? even[design] : odd[design];
}

/** Hero container style */
export const heroStyles: Record<DesignVariant, string> = {
  industrial:
    "bg-gradient-to-b from-gray-100 to-white text-black py-24 sm:py-32 relative",
  warm: "bg-gradient-to-b from-amber-50 to-white py-20 sm:py-28",
  minimal: "bg-white py-20 sm:py-28",
  bold: "bg-gradient-to-b from-purple-50 to-white py-24 sm:py-32",
  corporate: "bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28",
  clinical: "bg-gradient-to-b from-cyan-50/50 to-white py-20 sm:py-28",
};

/** Hero title color */
export const heroTitleStyles: Record<DesignVariant, string> = {
  industrial: "text-black",
  warm: "text-gray-900",
  minimal: "text-gray-900",
  bold: "text-gray-900",
  corporate: "text-gray-900",
  clinical: "text-gray-900",
};

/** Hero subtitle color */
export const heroSubtitleStyles: Record<DesignVariant, string> = {
  industrial: "text-gray-900",
  warm: "text-amber-900/80",
  minimal: "text-gray-600",
  bold: "text-gray-600",
  clinical: "text-gray-600",
  corporate: "text-gray-600",
};

/** Card / service item style */
export const cardStyles: Record<DesignVariant, string> = {
  industrial:
    "rounded-lg border-2 border-gray-200 bg-white p-6 text-black shadow-lg",
  warm: "rounded-2xl border border-amber-200 bg-white p-6 shadow-md",
  minimal: "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
  bold: "rounded-xl border-2 border-purple-200 bg-white p-6 shadow-md",
  corporate: "rounded-lg border border-gray-200 bg-white p-6 shadow",
  clinical: "rounded-xl border border-cyan-100 bg-white p-6 shadow-sm",
};

/** Card hover (add to cardStyles when interactive) */
export const cardHoverStyles: Record<DesignVariant, string> = {
  industrial: "hover:border-[var(--color-secondary)] hover:shadow-xl",
  warm: "hover:shadow-lg hover:border-amber-300",
  minimal: "hover:shadow-md hover:border-gray-300",
  bold: "hover:border-purple-400 hover:shadow-lg",
  corporate: "hover:shadow-md hover:border-gray-300",
  clinical: "hover:border-cyan-200 hover:shadow-md",
};

/** Main content wrapper (e.g. body background) */
export const mainStyles: Record<DesignVariant, string> = {
  industrial: "bg-gray-50",
  warm: "bg-amber-50/30",
  minimal: "bg-gray-50",
  bold: "bg-gray-50",
  corporate: "bg-gray-50",
  clinical: "bg-white",
};
