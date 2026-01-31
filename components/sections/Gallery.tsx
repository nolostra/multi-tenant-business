"use client";

import type { GallerySectionConfig } from "@/config/types";
import { SectionImage } from "@/components/ui/SectionImage";
import { motion } from "framer-motion";
import { StaggerChildren, StaggerItem } from "@/components/ui/StaggerChildren";

interface GalleryProps {
  section: GallerySectionConfig;
  design?: import("@/config/types").DesignVariant;
}

export function Gallery({ section, design = "minimal" }: GalleryProps) {
  const { title, images } = section;
  const titleClass = design === "industrial" ? "text-black" : "text-gray-900";
  const radiusClass =
    design === "warm" ? "rounded-2xl" : design === "industrial" ? "rounded-lg" : "rounded-xl";
  const imageWrapperClass =
    design === "industrial"
      ? "relative aspect-square overflow-hidden rounded-lg shadow-lg ring-2 ring-gray-200 ring-offset-2 ring-offset-white"
      : `relative aspect-square overflow-hidden ${radiusClass} shadow-md`;
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title && (
          <h2 className={`text-center text-3xl font-bold ${titleClass}`}>{title}</h2>
        )}
        <StaggerChildren className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3" staggerDelay={0.06}>
          {images.map((src, i) => (
            <StaggerItem key={i}>
              <motion.div
                className={imageWrapperClass}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <SectionImage
                  src={src}
                  alt={`${title ?? "Gallery"} image ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </div>
  );
}
