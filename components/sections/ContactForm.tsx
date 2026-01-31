import type { ContactFormSectionConfig } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { OWNER_CONTACT_URL } from "@/config/types";
import { cardStyles } from "@/lib/designStyles";

interface ContactFormProps {
  section: ContactFormSectionConfig;
  design?: DesignVariant;
}

/**
 * UI-only contact form: renders fields from config. No submission logic.
 */
export function ContactForm({ section, design = "minimal" }: ContactFormProps) {
  const { title, subtitle, fields = [] } = section;
  const isIndustrial = design === "industrial";
  const common = isIndustrial
    ? "w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-black placeholder-gray-500 shadow-sm focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)]"
    : "w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-primary focus:ring-1 focus:ring-primary";
  const labelClass = isIndustrial ? "text-gray-900" : "text-gray-700";

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        {title && (
          <h2 className={`text-center text-3xl font-bold ${isIndustrial ? "text-black" : "text-gray-900"}`}>{title}</h2>
        )}
        {subtitle && (
          <p className={`mt-2 text-center ${isIndustrial ? "text-gray-800" : "text-gray-600"}`}>{subtitle}</p>
        )}
        <p className="mt-4 text-center text-sm">
          To submit your query, please{" "}
          <a href={OWNER_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="font-medium underline hover:opacity-80">
            contact the owner
          </a>
          .
        </p>
        <form className={`mt-8 space-y-4 p-6 ${cardStyles[design]}`}>
          {fields.map((f) => (
            <div key={f.name}>
              <label
                htmlFor={f.name}
                className={`mb-1 block text-sm font-medium ${labelClass}`}
              >
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={f.name}
                  name={f.name}
                  placeholder={f.placeholder}
                  rows={3}
                  className={common}
                  disabled
                  aria-label={`${f.label} (UI only)`}
                />
              ) : (
                <input
                  type={f.type}
                  id={f.name}
                  name={f.name}
                  placeholder={f.placeholder}
                  className={common}
                  disabled
                  aria-label={`${f.label} (UI only)`}
                />
              )}
            </div>
          ))}
          <a href={OWNER_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full block text-center">
            Contact Owner
          </a>
        </form>
      </div>
    </section>
  );
}
