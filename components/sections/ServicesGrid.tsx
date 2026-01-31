"use client";

import type { ServicesGridSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { Truck, HardHat, Sparkles, Wrench, HeartPulse, Package } from "lucide-react";
import { motion } from "framer-motion";
import { StaggerChildren, StaggerItem } from "@/components/ui/StaggerChildren";
import { cardStyles, cardHoverStyles } from "@/lib/designStyles";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  truck: Truck,
  hardHat: HardHat,
  sparkles: Sparkles,
  wrench: Wrench,
  heartPulse: HeartPulse,
  package: Package,
};

interface ServicesGridProps {
  section: ServicesGridSectionConfig;
  primaryColor?: string;
  design?: DesignVariant;
}

export function ServicesGrid({ section, primaryColor, design = "minimal" }: ServicesGridProps) {
  const { title, subtitle, items } = section;
  const titleClass = design === "industrial" ? "text-black" : "text-gray-900";
  const subtitleClass = design === "industrial" ? "text-gray-800" : "text-gray-600";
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
        <StaggerChildren className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {items.map((item) => {
            const Icon = item.icon ? iconMap[item.icon] : null;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  className={`${cardStyles[design]} ${cardHoverStyles[design]} transition-all ${design === "industrial" ? "text-black border-l-4 border-l-[var(--color-secondary)]" : ""}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {Icon && (
                    <div
                      className="inline-flex rounded-lg p-2 text-white"
                      style={{ backgroundColor: primaryColor ?? "var(--color-primary)" }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  )}
                  <h3 className={`mt-4 text-lg font-semibold ${design === "industrial" ? "text-black" : "text-gray-900"}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 ${design === "industrial" ? "text-gray-800" : "text-gray-600"}`}>{item.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </div>
  );
}
