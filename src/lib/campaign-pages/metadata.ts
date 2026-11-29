import type { Metadata } from "next";

import { BRAND } from "@/lib/brand";
import type { Locale } from "@/lib/i18n-config";
import { buildLanguageAlternates } from "@/lib/seo";

import type { CampaignCopy } from "./types";

export function campaignMetadata<S extends string>(locale: Locale, path: string, copy: CampaignCopy<S>): Metadata {
  const canonical = `${BRAND.domain}/${locale}/${path}`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    keywords: [...copy.keywords],
    alternates: { canonical, languages: buildLanguageAlternates(path) },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonical,
      siteName: BRAND.name,
      locale,
      type: "website",
      images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: copy.h1 }],
    },
    twitter: { card: "summary_large_image", title: copy.metaTitle, description: copy.metaDescription },
  };
}
