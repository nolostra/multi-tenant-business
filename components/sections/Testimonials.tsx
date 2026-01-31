"use client";

import type { TestimonialsSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { motion } from "framer-motion";
import { StaggerChildren, StaggerItem } from "@/components/ui/StaggerChildren";
import { cardStyles, cardHoverStyles } from "@/lib/designStyles";

interface TestimonialsProps {
  section: TestimonialsSectionConfig;
  design?: DesignVariant;
}

export function Testimonials({ section, design = "minimal" }: TestimonialsProps) {
  const { title, subtitle, items } = section;
  const titleClass = design === "industrial" ? "text-black" : "text-gray-900";
  const subtitleClass = design === "industrial" ? "text-gray-800" : "text-gray-600";
  const quoteClass = design === "industrial" ? "text-gray-800" : "text-gray-700";
  const citeClass = design === "industrial" ? "text-black" : "text-gray-900";
  const roleClass = design === "industrial" ? "text-gray-700" : "text-gray-500";
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title && (
          <h2 className={`text-center text-3xl font-bold ${titleClass}`}>{title}</h2>
        )}
        {subtitle && (
          <p className={`mx-auto mt-2 max-w-2xl text-center ${subtitleClass}`}>
            {subtitle}
          </p>
        )}
        <StaggerChildren className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
          {items.map((t) => (
            <StaggerItem key={t.author}>
              <motion.blockquote
                className={`${cardStyles[design]} ${cardHoverStyles[design]}`}
                whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <p className={quoteClass}>&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4">
                  <cite className={`not-italic font-medium ${citeClass}`}>
                    {t.author}
                  </cite>
                  {t.role && (
                    <span className={`ml-2 text-sm ${roleClass}`}>— {t.role}</span>
                  )}
                </footer>
              </motion.blockquote>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </div>
  );
}
