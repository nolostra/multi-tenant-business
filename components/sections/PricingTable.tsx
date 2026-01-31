import type { PricingTableSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { Check } from "lucide-react";
import { cardStyles } from "@/lib/designStyles";

interface PricingTableProps {
  section: PricingTableSectionConfig;
  primaryColor?: string;
  design?: DesignVariant;
}

export function PricingTable({ section, primaryColor, design = "minimal" }: PricingTableProps) {
  const { title, subtitle, plans } = section;
  const color = primaryColor ?? "var(--color-primary)";
  const titleClass = design === "industrial" ? "text-black" : "text-gray-900";
  const subtitleClass = design === "industrial" ? "text-gray-800" : "text-gray-600";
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
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 ${
                plan.highlighted
                  ? "border-2 shadow-lg rounded-xl"
                  : cardStyles[design]
              }`}
              style={
                plan.highlighted
                  ? { borderColor: color, backgroundColor: "var(--tw-color-gray-50)" }
                  : undefined
              }
            >
              <h3 className={`text-lg font-semibold ${design === "industrial" && !plan.highlighted ? "text-black" : "text-gray-900"}`}>{plan.name}</h3>
              <p className="mt-2">
                <span className="text-3xl font-bold" style={{ color: design === "industrial" && !plan.highlighted ? "#0f172a" : color }}>{plan.price}</span>
                {plan.period && (
                  <span className={design === "industrial" && !plan.highlighted ? "text-gray-700" : "text-gray-600"}> / {plan.period}</span>
                )}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 ${design === "industrial" && !plan.highlighted ? "text-gray-800" : "text-gray-600"}`}>
                    <Check className="h-5 w-5 shrink-0 text-green-600" />
                    {f}
                  </li>
                ))}
              </ul>
              {plan.ctaText && plan.ctaHref && (
                <a
                  href={plan.ctaHref}
                  className="mt-6 block w-full rounded-lg py-2 text-center font-medium text-white"
                  style={{
                    backgroundColor: plan.highlighted ? color : "var(--color-secondary)",
                  }}
                >
                  {plan.ctaText}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
