"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/config/types";
import type { DesignVariant } from "@/config/types";
import { headerStyles, headerNavStyles } from "@/lib/designStyles";

interface HeaderProps {
  businessSlug: string;
  businessName: string;
  nav: NavItem[];
  primaryColor: string;
  design: DesignVariant;
}

export function Header({ businessSlug, businessName, nav, primaryColor, design }: HeaderProps) {
  const pathname = usePathname();
  const isDarkHeader = design === "industrial" ? false : design === "bold";
  const activeColor = isDarkHeader ? "white" : primaryColor;

  return (
    <header
      className={headerStyles[design]}
      style={design === "bold" ? { borderBottomColor: primaryColor } : undefined}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={`/${businessSlug}`}
          className="text-xl font-bold tracking-tight"
          style={{ color: design === "industrial" ? "#000" : isDarkHeader ? "white" : primaryColor }}
        >
          {businessName}
        </Link>
        <nav className={`flex gap-6 text-sm font-medium ${headerNavStyles[design]}`}>
          {nav.map((item) => {
            const href = item.slug === "home" ? `/${businessSlug}` : `/${businessSlug}/${item.slug}`;
            const isActive =
              item.slug === "home"
                ? pathname === `/${businessSlug}` || pathname === `/${businessSlug}/`
                : pathname === href;
            return (
              <Link
                key={item.slug}
                href={href}
                className={isActive ? "font-semibold" : ""}
                style={isActive ? { color: activeColor } : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
