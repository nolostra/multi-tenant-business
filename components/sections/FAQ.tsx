"use client";

import { useState } from "react";
import type { FAQSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { ChevronDown } from "lucide-react";
import { cardStyles } from "@/lib/designStyles";

interface FAQProps {
  section: FAQSectionConfig;
  design?: DesignVariant;
}

export function FAQ({ section, design = "minimal" }: FAQProps) {
  const { title, items } = section;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const titleClass = design === "industrial" ? "text-black" : "text-gray-900";
  const questionClass = design === "industrial" ? "text-black" : "text-gray-900";
  const answerClass = design === "industrial" ? "text-gray-800" : "text-gray-600";
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {title && (
          <h2 className={`text-center text-3xl font-bold ${titleClass}`}>{title}</h2>
        )}
        <ul className="mt-12 space-y-2">
          {items.map((item, i) => (
            <li key={item.question} className={cardStyles[design]}>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className={`flex w-full items-center justify-between px-6 py-4 text-left font-medium ${questionClass}`}
              >
                {item.question}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 opacity-70 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <div className={`border-t px-6 py-4 ${design === "industrial" ? "border-gray-200" : "border-gray-200"} ${answerClass}`}>
                  {item.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
