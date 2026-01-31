import type { FeatureListSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { Check } from "lucide-react";
import { cardStyles } from "@/lib/designStyles";

interface FeatureListProps {
  section: FeatureListSectionConfig;
  primaryColor?: string;
  design?: DesignVariant;
}

export function FeatureList({ section, primaryColor, design = "minimal" }: FeatureListProps) {
  const { title, subtitle, items, layout = "list" } = section;
  const bg = primaryColor ?? "var(--color-primary)";
  const isIndustrial = design === "industrial";
  const titleClass = isIndustrial ? "text-black" : "text-gray-900";
  const subtitleClass = isIndustrial ? "text-gray-800" : "text-gray-600";
  const itemTitleClass = layout !== "alternate" && design === "industrial" ? "text-black" : "text-gray-900";
  const itemDescClass = layout !== "alternate" && design === "industrial" ? "text-gray-800" : "text-gray-600";
  const listCardClass = layout !== "alternate" ? cardStyles[design] : "";

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title && (
          <h2 className={`text-center text-3xl font-bold ${titleClass}`}>{title}</h2>
        )}
        {subtitle && (
          <p className={`mx-auto mt-2 max-w-2xl text-center ${subtitleClass}`}>
            {subtitle}
          </p>
        )}
        <ul
          className={
            layout === "grid"
              ? "mt-12 grid gap-8 sm:grid-cols-2"
              : layout === "alternate"
                ? "mt-12 space-y-12"
                : "mt-12 space-y-6"
          }
        >
          {items.map((item, i) => (
            <li
              key={item.title}
              className={
                layout === "alternate"
                  ? `flex flex-col gap-4 sm:flex-row sm:items-center ${i % 2 === 1 ? "sm:flex-row-reverse" : ""}`
                  : `flex gap-4 ${listCardClass}`
              }
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: bg }}
              >
                <Check className="h-4 w-4" />
              </span>
              <div>
                <h3 className={`font-semibold ${itemTitleClass}`}>{item.title}</h3>
                <p className={`mt-1 ${itemDescClass}`}>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
