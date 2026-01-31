import type { BusinessConfig } from "@/config/types";
import { footerStyles, footerTextStyles } from "@/lib/designStyles";

interface FooterProps {
  config: BusinessConfig;
}

export function Footer({ config }: FooterProps) {
  const { name, footerContact, footerTagline, design } = config;
  const textClass = footerTextStyles[design];
  return (
    <footer className={footerStyles[design]}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className={`text-sm font-medium ${textClass}`}>{name}</p>
        {footerContact && (
          <p className={`mt-1 text-sm ${textClass}`}>
            {footerContact.startsWith("http") ? (
              <a href={footerContact} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
                Contact owner for inquiries
              </a>
            ) : (
              footerContact
            )}
          </p>
        )}
        {footerTagline && (
          <p className={`mt-2 text-xs font-medium tracking-wide ${design === "industrial" ? "text-[var(--color-secondary)]" : textClass}`}>
            {footerTagline}
          </p>
        )}
        <p className={`mt-4 text-xs opacity-80 ${textClass}`}>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
