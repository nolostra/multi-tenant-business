"use client";

import type { CTASectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { motion } from "framer-motion";

interface CTAProps {
  section: CTASectionConfig;
  design?: DesignVariant;
}

export function CTA({ section, design = "minimal" }: CTAProps) {
  const { title, subtitle, ctaText, ctaHref } = section;
  const isIndustrial = design === "industrial";
  const titleClass = isIndustrial ? "text-black" : "text-gray-900";
  const subtitleClass = isIndustrial ? "text-gray-800" : "text-gray-600";
  return (
    <div
      className={`relative py-16 sm:py-20 ${isIndustrial ? "bg-gray-100 border-t-2 border-[var(--color-secondary)]" : ""}`}
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.h2
          className={`text-3xl font-bold sm:text-4xl ${titleClass}`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            className={`mt-4 text-lg ${subtitleClass}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {subtitle}
          </motion.p>
        )}
        <motion.a
          href={ctaHref}
          className="mt-8 inline-block rounded-lg px-8 py-3.5 text-base font-semibold btn-primary"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {ctaText}
        </motion.a>
      </div>
    </div>
  );
}
