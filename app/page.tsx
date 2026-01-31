import Link from "next/link";
import { getBusinessConfig, BUSINESS_SLUGS } from "@/lib/getBusinessConfig";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Multi-Business Sites
        </h1>
        <p className="mt-4 text-gray-600">
          Config-driven, UI-only. Choose a business:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-4">
          {BUSINESS_SLUGS.map((slug) => {
            const config = getBusinessConfig(slug);
            if (!config) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  className="inline-flex rounded-lg border border-gray-200 bg-white px-6 py-3 font-medium text-gray-700 shadow-sm transition hover:border-gray-300 hover:bg-gray-50"
                >
                  {config.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
