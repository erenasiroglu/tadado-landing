import type { MetadataRoute } from "next";

import {
  findArticleBySlug,
  getArticleAlternates,
} from "@/lib/article-registry";
import { getAllBlogSlugs, getBlogPostDate } from "@/lib/blog";
import { BRAND } from "@/lib/brand";
import { LOCALES, type Locale } from "@/lib/i18n-config";
import { SEO_DECK_KEYS } from "@/lib/deck-catalog";
import { deckSlugFor } from "@/lib/deck-slugs";
import {
  buildAlternativeLanguageAlternates,
  buildDeckHubLanguageAlternates,
  buildDeckLanguageAlternates,
  buildLanguageAlternates,
} from "@/lib/seo";
import { allAlternativeSlugParams } from "@/lib/alternative-pages";
import {
  getGameComparisons,
  gameComparisonHref,
  gameComparisonLanguageAlternates,
} from "@/lib/game-comparisons";
import { alternativeIdFromSlug } from "@/lib/alternative-pages/slugs";
import { getSeoGuides } from "@/lib/seo-guides";
import {
  MODE_PAGE_IDS,
  modePageHref,
  modePageLanguageAlternates,
  modesHubHref,
} from "@/lib/mode-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BRAND.domain;
  const entries: MetadataRoute.Sitemap = [];
  const landingLanguages = buildLanguageAlternates();

  for (const locale of LOCALES) {
    entries.push({
      url: `${base}/${locale}`,
      changeFrequency: "weekly",
      priority: locale === "en" ? 1 : 0.9,
      alternates: { languages: landingLanguages },
    });
  }

  const halloweenLanguages = buildLanguageAlternates("halloween");
  for (const locale of LOCALES) {
    entries.push({
      url: `${base}/${locale}/halloween`,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: halloweenLanguages },
    });
  }

  const modesHubLanguages = modePageLanguageAlternates();
  for (const locale of LOCALES) {
    entries.push({
      url: `${base}${modesHubHref(locale)}`,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: { languages: modesHubLanguages },
    });
    for (const id of MODE_PAGE_IDS) {
      entries.push({
        url: `${base}${modePageHref(locale, id)}`,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: { languages: modePageLanguageAlternates(id) },
      });
    }
  }

  const affiliateLanguages = buildLanguageAlternates("affiliate");
  const partnershipsLanguages = buildLanguageAlternates("partnerships");
  const openLanguages = buildLanguageAlternates("open");
  const compareLanguages = buildLanguageAlternates("compare");
  const guidesLanguages = buildLanguageAlternates("guides");
  const teamLanguages = buildLanguageAlternates("team");
  const trendingLanguages = buildLanguageAlternates("trending");
  const eventsLanguages = buildLanguageAlternates("events");
  const comicsLanguages = buildLanguageAlternates("comics");
  const supportLanguages = buildLanguageAlternates("support");
  const marketingLanguages = buildLanguageAlternates("marketing");

  for (const locale of LOCALES) {
    entries.push(
      {
        url: `${base}/${locale}/affiliate`,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: affiliateLanguages },
      },
      {
        url: `${base}/${locale}/partnerships`,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: partnershipsLanguages },
      },
      {
        url: `${base}/${locale}/open`,
        changeFrequency: "weekly",
        priority: 0.5,
        alternates: { languages: openLanguages },
      },
      {
        url: `${base}/${locale}/compare`,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages: compareLanguages },
      },
      {
        url: `${base}/${locale}/guides`,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages: guidesLanguages },
      },
      {
        url: `${base}/${locale}/team`,
        changeFrequency: "monthly",
        priority: 0.65,
        alternates: { languages: teamLanguages },
      },
      {
        url: `${base}/${locale}/trending`,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: { languages: trendingLanguages },
      },
      {
        url: `${base}/${locale}/events`,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: { languages: eventsLanguages },
      },
      {
        url: `${base}/${locale}/comics`,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: { languages: comicsLanguages },
      },
      {
        url: `${base}/${locale}/support`,
        changeFrequency: "monthly",
        priority: 0.65,
        alternates: { languages: supportLanguages },
      },
      {
        url: `${base}/${locale}/marketing`,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: marketingLanguages },
      },
    );
  }

  entries.push({
    url: `${base}/llms.txt`,
    changeFrequency: "weekly",
    priority: 0.5,
  });

  entries.push({
    url: `${base}/llms-full.txt`,
    changeFrequency: "weekly",
    priority: 0.5,
  });

  const termsLanguages = buildLanguageAlternates("terms-of-use");
  const privacyLanguages = buildLanguageAlternates("privacy-policy");

  for (const locale of LOCALES) {
    entries.push(
      {
        url: `${base}/${locale}/terms-of-use`,
        changeFrequency: "yearly",
        priority: 0.3,
        alternates: { languages: termsLanguages },
      },
      {
        url: `${base}/${locale}/privacy-policy`,
        changeFrequency: "yearly",
        priority: 0.3,
        alternates: { languages: privacyLanguages },
      },
    );
  }

  const blogLocales = new Set<string>();
  for (const { locale, slug } of getAllBlogSlugs()) {
    blogLocales.add(locale);
    const article = findArticleBySlug(locale, slug);
    const date = getBlogPostDate(locale, slug);
    entries.push({
      url: `${base}/${locale}/blog/${slug}`,
      ...(date ? { lastModified: new Date(date) } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
      ...(article
        ? {
            alternates: {
              languages: Object.fromEntries(
                getArticleAlternates(article.articleId, locale).map((alt) => [
                  alt.locale,
                  `${base}/${alt.locale}/blog/${alt.slug}`,
                ]),
              ),
            },
          }
        : {}),
    });
  }

  for (const locale of blogLocales) {
    entries.push({
      url: `${base}/${locale}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  const deckHubLanguages = buildDeckHubLanguageAlternates();

  for (const locale of LOCALES) {
    entries.push({
      url: `${base}/${locale}/decks`,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: { languages: deckHubLanguages },
    });
  }

  for (const locale of LOCALES) {
    for (const key of SEO_DECK_KEYS) {
      const slug = deckSlugFor(locale as Locale, key);
      entries.push({
        url: `${base}/${locale}/decks/${slug}`,
        changeFrequency: "monthly",
        priority: key === "midnight" ? 0.8 : 0.75,
        alternates: { languages: buildDeckLanguageAlternates(key) },
      });
    }
  }

  for (const locale of LOCALES) {
    for (const guide of getSeoGuides(locale as Locale)) {
      entries.push({
        url: `${base}/${locale}/guides/${guide.slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  for (const locale of LOCALES) {
    for (const page of getGameComparisons(locale as Locale)) {
      entries.push({
        url: `${base}${gameComparisonHref(locale as Locale, page.slug)}`,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages: gameComparisonLanguageAlternates(page.id) },
      });
    }
  }

  for (const { lang, slug } of allAlternativeSlugParams()) {
    const id = alternativeIdFromSlug(lang as Locale, slug);
    entries.push({
      url: `${base}/${lang}/alternatives/${slug}`,
      changeFrequency: "monthly",
      priority: id === "nebuu" ? 0.78 : 0.72,
      alternates: id
        ? { languages: buildAlternativeLanguageAlternates(id) }
        : undefined,
    });
  }

  return entries;
}
