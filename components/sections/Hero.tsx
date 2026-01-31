"use client";

import type { HeroSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { SectionImage } from "@/components/ui/SectionImage";
import { heroStyles, heroTitleStyles, heroSubtitleStyles } from "@/lib/designStyles";
import { motion } from "framer-motion";

interface HeroProps {
  section: HeroSectionConfig;
  design?: DesignVariant;
}

export function Hero({ section, design = "minimal" }: HeroProps) {
  const { title, subtitle, ctaText, ctaHref, image } = section;
  const isIndustrial = design === "industrial";
  return (
    <div className={`relative w-full overflow-hidden ${heroStyles[design]}`}>
      {isIndustrial && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--color-secondary)]" aria-hidden />
      )}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16 lg:text-left">
          <div
            className={`flex-1 text-center lg:text-left ${isIndustrial ? "text-black" : ""}`}
          >
            <motion.h1
              className={`text-4xl font-bold tracking-tight sm:text-5xl ${isIndustrial ? "sm:text-6xl" : ""} ${heroTitleStyles[design]}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {title}
            </motion.h1>
            <motion.p
              className={`mt-4 text-lg sm:text-xl max-w-xl ${isIndustrial ? "lg:max-w-none" : ""} ${heroSubtitleStyles[design]}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              {subtitle}
            </motion.p>
            {ctaText && ctaHref && (
              <motion.div
                className="mt-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              >
                <motion.a
                  href={ctaHref}
                  className="btn-primary inline-block rounded-lg px-8 py-3.5 text-base font-semibold shadow-lg"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {ctaText}
                </motion.a>
                {isIndustrial && (
                  <span className="text-sm text-gray-800">
                    Licensed &amp; insured • 24/7 dispatch
                  </span>
                )}
              </motion.div>
            )}
          </div>
          {image && (
            <motion.div
              className={`relative w-full flex-shrink-0 overflow-hidden shadow-2xl ${isIndustrial ? "max-w-xl rounded-xl ring-2 ring-gray-300 ring-offset-2 ring-offset-white" : "max-w-lg rounded-2xl ring-2 ring-white/20"}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <div className="relative aspect-[4/3] w-full">
                <SectionImage
                  src={image}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 512px"
                  priority
                />
                {isIndustrial && (
                  <div className="absolute inset-0 bg-gradient-to-l from-gray-900/40 to-transparent pointer-events-none" aria-hidden />
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
