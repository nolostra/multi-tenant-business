import type { Metadata } from "next";
import "./globals.css";

/**
 * Root layout: minimal. Business-specific metadata and theme
 * are set per-route in [slug]/layout.tsx and page.tsx.
 */
export const metadata: Metadata = {
  title: { default: "Multi-Tenant Business", template: "%s" },
  description: "One codebase, multiple business types.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
