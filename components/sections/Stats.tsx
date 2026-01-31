"use client";

import type { StatsSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { motion } from "framer-motion";
import { StaggerChildren, StaggerItem } from "@/components/ui/StaggerChildren";

interface StatsProps {
  section: StatsSectionConfig;
  primaryColor?: string;
  design?: DesignVariant;
}

export function Stats({ section, primaryColor, design = "minimal" }: StatsProps) {
  const { items } = section;
  const color = primaryColor ?? "var(--color-primary)";
  const isIndustrial = design === "industrial";
  return (
    <div className={`relative py-12 sm:py-16 ${isIndustrial ? "border-y border-gray-200 bg-gray-50" : ""}`}>
      {isIndustrial && <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--color-secondary)]" aria-hidden />}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <StaggerChildren className="grid gap-8 sm:grid-cols-3" staggerDelay={0.15}>
          {items.map((item) => (
            <StaggerItem key={item.label}>
              <motion.div
                className={`text-center ${isIndustrial ? "rounded-lg border border-gray-200 bg-white px-6 py-8 shadow-sm hover:border-[var(--color-secondary)]" : ""}`}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <p
                  className="text-4xl font-bold sm:text-5xl"
                  style={{ color: isIndustrial ? "var(--color-secondary)" : color }}
                >
                  {item.value}
                </p>
                <p className={`mt-2 font-medium ${isIndustrial ? "text-gray-800" : "text-gray-600"}`}>
                  {item.label}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </div>
  );
}
