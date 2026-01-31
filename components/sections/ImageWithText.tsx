"use client";

import type { ImageWithTextSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { SectionImage } from "@/components/ui/SectionImage";
import { motion } from "framer-motion";

interface ImageWithTextProps {
  section: ImageWithTextSectionConfig;
  primaryColor?: string;
  design?: DesignVariant;
}

export function ImageWithText({ section, primaryColor, design = "minimal" }: ImageWithTextProps) {
  const { title, body, image, imagePosition = "left", ctaText, ctaHref } = section;
  const isLeft = imagePosition === "left";
  const isIndustrial = design === "industrial";
  const titleClass = isIndustrial ? "text-black" : "text-gray-900";
  const bodyClass = isIndustrial ? "text-gray-800" : "text-gray-600";

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            className={`relative aspect-video w-full overflow-hidden rounded-xl ${isLeft ? "lg:order-2" : ""}`}
            initial={{ opacity: 0, x: isLeft ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
          >
            <SectionImage
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          <motion.div
            className={isLeft ? "lg:order-1" : ""}
            initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className={`text-3xl font-bold ${titleClass}`}>{title}</h2>
            <p className={`mt-4 ${bodyClass}`}>{body}</p>
            {ctaText && ctaHref && (
              <motion.a
                href={ctaHref}
                className="mt-6 inline-block rounded-lg px-6 py-3 font-medium text-white"
                style={{ backgroundColor: primaryColor ?? "var(--color-primary)" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {ctaText}
              </motion.a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
