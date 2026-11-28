import "server-only";

import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

import { CONTENT_FALLBACK_LOCALE, mayUseEnglishContentFallback } from "@/lib/i18n-fallback";
import { LOCALES, type Locale } from "@/lib/i18n-config";
import { readContentFile } from "@/lib/content-store";

export type LegalPageId = "terms-of-use" | "privacy-policy";

export interface LegalPage {
  id: LegalPageId;
  locale: Locale;
  title: string;
  description: string;
  updated: string;
  contentHtml: string;
}

export async function getLegalPage(
  locale: Locale,
  id: LegalPageId,
): Promise<LegalPage | null> {
  let raw = readContentFile("legal", locale, id);
  if (raw === null && mayUseEnglishContentFallback(locale)) {
    raw = readContentFile("legal", CONTENT_FALLBACK_LOCALE, id);
  }
  if (raw === null) return null;

  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);

  return {
    id,
    locale,
    title: String(data.title ?? id),
    description: String(data.description ?? ""),
    updated: String(data.updated ?? ""),
    contentHtml: processed.toString(),
  };
}

export function getAllLegalPaths(): { locale: Locale; id: LegalPageId }[] {
  const ids: LegalPageId[] = ["terms-of-use", "privacy-policy"];
  const result: { locale: Locale; id: LegalPageId }[] = [];
  for (const locale of LOCALES) {
    for (const id of ids) {
      result.push({ locale, id });
    }
  }
  return result;
}
