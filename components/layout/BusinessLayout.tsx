/**
 * Shared layout for a business: injects theme CSS vars and design-specific
 * wrapper. Nav and design (header/footer/main style) come from config.
 */

import type { BusinessConfig } from "@/config/types";
import { mainStyles } from "@/lib/designStyles";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface BusinessLayoutProps {
  config: BusinessConfig;
  children: React.ReactNode;
}

function getNav(config: BusinessConfig) {
  if (config.nav && config.nav.length > 0) return config.nav;
  return config.pages.map((p) => ({
    slug: p.slug,
    label: p.title,
  }));
}

export function BusinessLayout({ config, children }: BusinessLayoutProps) {
  const { theme, name, slug, design } = config;
  const nav = getNav(config);

  return (
    <div
      className={`min-h-screen flex flex-col ${mainStyles[design]}`}
      data-design={design}
      style={
        {
          "--color-primary": theme.primary,
          "--color-secondary": theme.secondary,
          "--color-primary-foreground": theme.primaryForeground ?? "#fff",
          "--color-secondary-foreground": theme.secondaryForeground ?? "#fff",
          "--color-accent": theme.accent ?? theme.secondary,
        } as React.CSSProperties
      }
    >
      <Header
        businessSlug={slug}
        businessName={name}
        nav={nav}
        primaryColor={theme.primary}
        design={design}
      />
      <main className="flex-1">{children}</main>
      <Footer config={config} />
    </div>
  );
}
