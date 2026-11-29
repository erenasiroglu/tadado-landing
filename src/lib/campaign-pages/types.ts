import type { Locale } from "@/lib/i18n-config";

/** A Forbidden Words card as the app deals it: the word and its forbidden words. */
export interface CampaignCard {
  word: string;
  forbidden: readonly [string, string, string, string];
}

export interface CampaignSectionCopy {
  /** Small chip on the section ("Free", "Live now", "Returns in October"). */
  badge?: string;
  title: string;
  body: string;
  card?: CampaignCard;
}

/**
 * Copy for one marketing page in one language. Written per market (not machine-translated):
 * titles and keywords follow what people search for in that language.
 */
export interface CampaignCopy<S extends string> {
  metaTitle: string;
  metaDescription: string;
  keywords: readonly string[];
  eyebrow: string;
  h1: string;
  intro: string;
  sections: Record<S, CampaignSectionCopy>;
  /** Label for the button that opens a section's deck page or guide. */
  more: string;
  faqTitle: string;
  faq: readonly { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  /** Trademark / non-affiliation note, shown small under the FAQ. */
  disclaimer?: string;
}

export type CampaignCopyByLocale<S extends string> = Record<Locale, CampaignCopy<S>>;
