/**
 * Business sub-page: resolved by page slug from config.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { REDIRECT_ONLY_SLUGS } from "@/config/types";
import { getBusinessConfig } from "@/lib/getBusinessConfig";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { RedirectToContact } from "@/components/RedirectToContact";

type Props = {
  params: Promise<{ business: string; page: string }>;
};

export async function generateStaticParams() {
  const { BUSINESS_SLUGS, getBusinessConfig } = await import("@/lib/getBusinessConfig");
  const { REDIRECT_ONLY_SLUGS } = await import("@/config/types");
  const params: { business: string; page: string }[] = [];
  const seen = new Set<string>();
  for (const business of BUSINESS_SLUGS) {
    const config = getBusinessConfig(business);
    if (!config) continue;
    for (const p of config.pages) {
      if (p.slug !== "home") {
        const key = `${business}/${p.slug}`;
        if (!seen.has(key)) {
          seen.add(key);
          params.push({ business, page: p.slug });
        }
      }
    }
    for (const slug of REDIRECT_ONLY_SLUGS) {
      const key = `${business}/${slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        params.push({ business, page: slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { business, page } = await params;
  const config = getBusinessConfig(business);
  if (!config) return { title: "Not Found" };
  if (REDIRECT_ONLY_SLUGS.includes(page as (typeof REDIRECT_ONLY_SLUGS)[number])) {
    return { title: `Contact | ${config.name}` };
  }
  const pageConfig = config.pages.find((p) => p.slug === page);
  if (!pageConfig) return { title: "Not Found" };
  return {
    title: `${pageConfig.title} | ${config.name}`,
    description: pageConfig.description ?? config.seo.description,
  };
}

export default async function BusinessSubPage({ params }: Props) {
  const { business, page } = await params;
  if (REDIRECT_ONLY_SLUGS.includes(page as (typeof REDIRECT_ONLY_SLUGS)[number])) {
    return <RedirectToContact />;
  }
  const config = getBusinessConfig(business);
  const pageConfig = config?.pages.find((p) => p.slug === page);
  if (!config || !pageConfig) notFound();

  return (
    <>
      {pageConfig.sections.map((section, i) => (
        <SectionRenderer
          key={`${pageConfig.slug}-${i}`}
          section={section}
          primaryColor={config.theme.primary}
          sectionIndex={i}
          design={config.design}
        />
      ))}
    </>
  );
}
