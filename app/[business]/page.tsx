/**
 * Business home page: first page with slug 'home', or first page in config.
 */

import { notFound } from "next/navigation";
import { getBusinessConfig } from "@/lib/getBusinessConfig";
import { SectionRenderer } from "@/components/sections/SectionRenderer";

type Props = { params: Promise<{ business: string }> };

function getHomePage(config: ReturnType<typeof getBusinessConfig>) {
  if (!config) return null;
  const home = config.pages.find((p) => p.slug === "home");
  return home ?? config.pages[0] ?? null;
}

export default async function BusinessHomePage({ params }: Props) {
  const { business } = await params;
  const config = getBusinessConfig(business);
  const page = getHomePage(config);
  if (!config || !page) notFound();

  return (
    <>
      {page.sections.map((section, i) => (
        <SectionRenderer
          key={`${page.slug}-${i}`}
          section={section}
          primaryColor={config.theme.primary}
          sectionIndex={i}
          design={config.design}
        />
      ))}
    </>
  );
}
