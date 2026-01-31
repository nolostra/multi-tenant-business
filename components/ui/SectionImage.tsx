"use client";

import Image from "next/image";

interface SectionImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders section images. Supports:
 * - External URLs (e.g. Unsplash) when next.config.js remotePatterns allow
 * - Local paths under / (e.g. /images/hero.jpg)
 */
export function SectionImage({
  src,
  alt,
  fill = false,
  className = "",
  sizes,
  priority = false,
}: SectionImageProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        sizes={sizes ?? "100vw"}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={630}
      className={className}
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      priority={priority}
    />
  );
}
