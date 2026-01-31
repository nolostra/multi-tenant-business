import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusinessConfig, BUSINESS_SLUGS } from "@/lib/getBusinessConfig";
import { BusinessLayout } from "@/components/layout/BusinessLayout";

type Props = {
  children: React.ReactNode;
  params: Promise<{ business: string }>;
};

export async function generateStaticParams() {
  return BUSINESS_SLUGS.map((business) => ({ business }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { business } = await params;
  const config = getBusinessConfig(business);
  if (!config) return { title: "Not Found" };
  return {
    title: config.seo.title,
    description: config.seo.description,
    keywords: config.seo.keywords?.join(", "),
  };
}

export default async function BusinessLayoutRoute({ children, params }: Props) {
  const { business } = await params;
  const config = getBusinessConfig(business);
  if (!config) notFound();
  return <BusinessLayout config={config}>{children}</BusinessLayout>;
}
