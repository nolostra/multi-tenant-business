/**
 * Resolve business config by route slug.
 * Single entry point: route → config → pages/sections/theme.
 */

import type { BusinessConfig, BusinessSlug } from "@/config/types";
import { truckingConfig } from "@/config/trucking";
import { constructionConfig } from "@/config/construction";
import { cleaningConfig } from "@/config/cleaning";
import { movingConfig } from "@/config/moving";
import { autoConfig } from "@/config/auto";
import { medicalConfig } from "@/config/medical";

const configs: Record<BusinessSlug, BusinessConfig> = {
  trucking: truckingConfig,
  construction: constructionConfig,
  cleaning: cleaningConfig,
  moving: movingConfig,
  auto: autoConfig,
  medical: medicalConfig,
};

export const BUSINESS_SLUGS: BusinessSlug[] = [
  "trucking",
  "construction",
  "cleaning",
  "moving",
  "auto",
  "medical",
];

export function getBusinessConfig(slug: string): BusinessConfig | undefined {
  return configs[slug as BusinessSlug];
}

export function getBusinessConfigOrThrow(slug: string): BusinessConfig {
  const config = getBusinessConfig(slug);
  if (!config) throw new Error(`Unknown business: ${slug}`);
  return config;
}
