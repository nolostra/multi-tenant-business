/**
 * Business sub-page: resolved by page slug from config.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBusinessConfig } from "@/lib/getBusinessConfig";
import { SectionRenderer } from "@/components/sections/SectionRenderer";

type Props = {
  params: Promise<{ business: string; page: string }>;
};

export async function generateStaticParams() {
  const { BUSINESS_SLUGS, getBusinessConfig } = await import("@/lib/getBusinessConfig");
  const params: { business: string; page: string }[] = [];
  for (const business of BUSINESS_SLUGS) {
    const config = getBusinessConfig(business);
    if (!config) continue;
    for (const p of config.pages) {
      if (p.slug !== "home") params.push({ business, page: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { business, page } = await params;
  const config = getBusinessConfig(business);
  if (!config) return { title: "Not Found" };
  const pageConfig = config.pages.find((p) => p.slug === page);
  if (!pageConfig) return { title: "Not Found" };
  return {
    title: `${pageConfig.title} | ${config.name}`,
    description: pageConfig.description ?? config.seo.description,
  };
}

export default async function BusinessSubPage({ params }: Props) {
  const { business, page } = await params;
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
