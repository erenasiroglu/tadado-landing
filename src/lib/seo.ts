import type { Metadata } from "next";

import { alternativeLanguageAlternates } from "@/lib/alternative-pages/slugs";
import type { AlternativeId } from "@/lib/alternative-pages/types";
import { BRAND } from "@/lib/brand";
import { PRICING_PLAN } from "@/lib/pricing-plan";
import type { DeckKey } from "@/lib/deck-cards";
import { deckLanguageAlternates } from "@/lib/deck-slugs";
import type { DeckPageContent } from "@/lib/deck-page-types";
import type { Dictionary } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/lib/i18n-config";
import { getKeywordsString, getMarketSeoProfile } from "@/lib/seo-keywords";
import { getAppStoreUrl, getPlayStoreUrl } from "@/lib/store-links";
import { SOCIAL_LINKS } from "@/lib/social";

export function buildLanguageAlternates(path = ""): Record<string, string> {
  const clean = path.startsWith("/") ? path : path ? `/${path}` : "";
  const languages: Record<string, string> = {
    "x-default": `${BRAND.domain}/en${clean}`,
  };
  for (const locale of LOCALES) {
    languages[locale] = `${BRAND.domain}/${locale}${clean}`;
  }
  return languages;
}

export function buildDeckLanguageAlternates(key: DeckKey): Record<string, string> {
  const paths = deckLanguageAlternates(key);
  const languages: Record<string, string> = {
    "x-default": `${BRAND.domain}/${paths["x-default"]}`,
  };
  for (const locale of LOCALES) {
    languages[locale] = `${BRAND.domain}/${paths[locale]}`;
  }
  return languages;
}

export function buildDeckHubLanguageAlternates(): Record<string, string> {
  return buildLanguageAlternates("decks");
}

export function buildAlternativeLanguageAlternates(id: AlternativeId): Record<string, string> {
  const paths = alternativeLanguageAlternates(id);
  const languages: Record<string, string> = {
    "x-default": `${BRAND.domain}/${paths["x-default"]}`,
  };
  for (const locale of LOCALES) {
    languages[locale] = `${BRAND.domain}/${paths[locale]}`;
  }
  return languages;
}

export function buildDeckPageJsonLd(
  locale: Locale,
  key: DeckKey,
  content: DeckPageContent,
  deckDisplayName: string,
  slug: string,
) {
  const pageUrl = `${BRAND.domain}/${locale}/decks/${slug}`;
  const hubUrl = `${BRAND.domain}/${locale}/decks`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: BRAND.name,
          item: `${BRAND.domain}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Decks",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: deckDisplayName,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: content.metaTitle,
      description: content.metaDescription,
      url: pageUrl,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", name: BRAND.name, url: BRAND.domain },
      about: {
        "@type": "SoftwareApplication",
        name: BRAND.name,
        applicationCategory: "GameApplication",
        operatingSystem: "iOS, Android",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: BRAND.name,
      operatingSystem: "iOS, Android",
      applicationCategory: "GameApplication",
      description: content.whatIsBody,
      downloadUrl: [getAppStoreUrl(locale), getPlayStoreUrl(locale)],
    },
    ...(content.faq?.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        ]
      : []),
  ];
}

export function buildPageMetadata(
  locale: Locale,
  dict: Dictionary,
  path = "",
): Metadata {
  const canonical = `${BRAND.domain}/${locale}${path ? `/${path}` : ""}`;
  const keywords = getKeywordsString(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords,
    metadataBase: new URL(BRAND.domain),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical,
      languages: buildLanguageAlternates(path),
      types: {
        "text/plain": `${BRAND.domain}/llms.txt`,
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: canonical,
      siteName: BRAND.name,
      locale,
      type: "website",
      images: [
        {
          url: `/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: BRAND.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/${locale}/twitter-image`],
    },
    other: {
      "apple-itunes-app": "app-id=6753135485",
    },
  };
}

export function buildLandingJsonLd(
  locale: Locale,
  dict: Dictionary,
  { halloween = false, christmas }: { halloween?: boolean; christmas?: { deck: string; body: string } } = {},
) {
  const market = getMarketSeoProfile(locale);

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: BRAND.name,
      url: `${BRAND.domain}/${locale}`,
      inLanguage: locale,
      description: dict.meta.description,
      keywords: market.keywords.join(", "),
      publisher: { "@type": "Organization", name: BRAND.developer },
      potentialAction: {
        "@type": "ReadAction",
        target: `${BRAND.domain}/llms.txt`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: dict.meta.title,
      description: dict.meta.description,
      url: `${BRAND.domain}/${locale}`,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", name: BRAND.name, url: BRAND.domain },
      about: {
        "@type": "SoftwareApplication",
        name: BRAND.name,
        applicationCategory: market.applicationCategory,
        operatingSystem: "iOS, Android",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: BRAND.developer,
      alternateName: BRAND.name,
      url: BRAND.domain,
      email: BRAND.supportEmail,
      sameAs: [
        SOCIAL_LINKS.instagram.href,
        SOCIAL_LINKS.tiktok.href,
        getAppStoreUrl(locale),
        getPlayStoreUrl(locale),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": ["MobileApplication", "VideoGame"],
      name: BRAND.name,
      author: { "@type": "Organization", name: BRAND.developer },
      gamePlatform: ["iOS", "Android"],
      playMode: ["MultiPlayer", "CoOp"],
      genre: ["Party game", "Word game"],
      operatingSystem: "iOS, Android",
      applicationCategory: market.applicationCategory,
      applicationSubCategory: "Word Game",
      keywords: market.keywords.join(", "),
      featureList: market.featureList,
      inLanguage: locale,
      offers: [
        {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          name: PRICING_PLAN.mix.name,
          description: PRICING_PLAN.mix.description,
        },
        ...(halloween
          ? [
              {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                name: `${dict.halloween.card.deck} deck`,
                description: dict.halloween.deckBody,
              },
            ]
          : []),
        ...(christmas
          ? [
              {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                name: `${christmas.deck} deck`,
                description: christmas.body,
              },
            ]
          : []),
        {
          "@type": "Offer",
          price: String(PRICING_PLAN.premiumWeekly.priceUsd),
          priceCurrency: "USD",
          name: PRICING_PLAN.premiumWeekly.name,
          description: PRICING_PLAN.premiumWeekly.description,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(PRICING_PLAN.premiumWeekly.priceUsd),
            priceCurrency: "USD",
            billingDuration: "P1W",
            unitCode: "WEE",
          },
        },
        ...PRICING_PLAN.aiCreditPacks.map((pack) => ({
          "@type": "Offer",
          price: String(pack.priceUsd),
          priceCurrency: "USD",
          name: pack.name,
          description: PRICING_PLAN.aiCreditDescription,
        })),
      ],
      description: dict.meta.description,
      downloadUrl: [getAppStoreUrl(locale), getPlayStoreUrl(locale)],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: dict.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];
}

export function buildBlogPostJsonLd(
  locale: Locale,
  post: {
    title: string;
    description: string;
    slug: string;
    date: string;
    updated?: string;
    author?: string;
    summary?: string;
    keywords?: string[];
    category?: string;
    wordCount?: number;
    schemaItemList?: string[];
    schemaHowTo?: { name: string; steps: string[] };
    alternateSlug?: string;
    alternateLocale?: Locale;
    contentHtml?: string;
  },
  labels: { home: string; blog: string } = { home: "Tadado", blog: "Blog" },
) {
  const url = `${BRAND.domain}/${locale}/blog/${post.slug}`;
  const publisher = {
    "@type": "Organization",
    "@id": `${BRAND.domain}/#organization`,
    name: BRAND.developer,
    url: BRAND.domain,
    logo: { "@type": "ImageObject", url: `${BRAND.domain}/icon.png` },
  };
  const app = {
    "@type": "MobileApplication",
    "@id": `${BRAND.domain}/#app`,
    name: BRAND.name,
    applicationCategory: "GameApplication",
    operatingSystem: "iOS, Android",
    url: `${BRAND.domain}/${locale}`,
    downloadUrl: [getAppStoreUrl(locale), getPlayStoreUrl(locale)],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const graph: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      abstract: post.summary ?? post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: locale,
      url,
      image: `${BRAND.domain}/${locale}/opengraph-image`,
      ...(post.keywords && post.keywords.length > 0 ? { keywords: post.keywords.join(", ") } : {}),
      ...(post.category ? { articleSection: post.category } : {}),
      ...(post.wordCount ? { wordCount: post.wordCount } : {}),
      author: post.author
        ? { "@type": "Person", name: post.author, worksFor: { "@id": `${BRAND.domain}/#organization` } }
        : publisher,
      publisher,
      about: app,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@type": "Blog", "@id": `${BRAND.domain}/${locale}/blog#blog`, name: `${BRAND.name} Blog` },
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".bp-h1", ".bp-tldr"] },
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: labels.home,
          item: `${BRAND.domain}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: labels.blog,
          item: `${BRAND.domain}/${locale}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: url,
        },
      ],
    },
  ];

  if (post.schemaItemList && post.schemaItemList.length > 0) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: post.title,
      numberOfItems: post.schemaItemList.length,
      itemListElement: post.schemaItemList.map((name, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
      })),
    });
  }

  if (post.schemaHowTo && post.schemaHowTo.steps.length > 0) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: post.schemaHowTo.name,
      step: post.schemaHowTo.steps.map((text) => ({
        "@type": "HowToStep",
        text,
      })),
    });
  }

  const faq = post.contentHtml ? extractFaqPairs(post.contentHtml) : [];
  if (faq.length >= 2) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return graph;
}

/** Question-style `<h3>` headings followed by a paragraph, as written in blog FAQ sections. */
function extractFaqPairs(html: string): { q: string; a: string }[] {
  const strip = (value: string) => value.replace(/<[^>]+>/g, "").trim();
  const pairs: { q: string; a: string }[] = [];
  const pattern = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g;
  for (const match of html.matchAll(pattern)) {
    const q = strip(match[1]);
    if (/[?？]$/.test(q)) pairs.push({ q, a: strip(match[2]) });
  }
  return pairs;
}

export function buildHalloweenPageJsonLd(locale: Locale, dict: Dictionary) {
  const page = dict.halloweenPage;
  const url = `${BRAND.domain}/${locale}/halloween`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND.name, item: `${BRAND.domain}/${locale}` },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.metaTitle,
      description: page.metaDescription,
      url,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", name: BRAND.name, url: BRAND.domain },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#halloween-answer"] },
      about: { "@type": "Thing", name: "Halloween party games" },
    },
    {
      "@context": "https://schema.org",
      "@type": ["MobileApplication", "VideoGame"],
      name: BRAND.name,
      url,
      operatingSystem: "iOS, Android",
      applicationCategory: "GameApplication",
      gamePlatform: ["iOS", "Android"],
      playMode: ["MultiPlayer", "CoOp"],
      genre: ["Party game", "Word game"],
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: 3 },
      description: page.answer,
      featureList: page.modes.map((mode) => mode.title),
      inLanguage: locale,
      author: { "@type": "Organization", name: BRAND.developer },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: `${dict.halloween.card.deck} deck`,
      },
      downloadUrl: [getAppStoreUrl(locale), getPlayStoreUrl(locale)],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: page.hostTitle,
      inLanguage: locale,
      totalTime: "PT5M",
      supply: [{ "@type": "HowToSupply", name: page.facts[1]?.value ?? "Phone" }],
      step: page.hostSteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.body,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
}
