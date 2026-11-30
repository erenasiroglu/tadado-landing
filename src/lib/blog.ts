import "server-only";

import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

import {
  findArticleBySlug,
  getArticleAlternates,
  type ArticleId,
} from "@/lib/article-registry";
import { getArticleSlug } from "@/lib/article-registry";
import { CONTENT_FALLBACK_LOCALE, mayUseEnglishContentFallback } from "@/lib/i18n-fallback";
import { BLOG_LOCALES, type Locale } from "@/lib/i18n-config";
import { listContentSlugs, readContentFile } from "@/lib/content-store";
import { ARTICLE_CATEGORY, BLOG_CATEGORIES, type BlogCategory } from "@/lib/blog-copy";

export interface BlogPostSchemaHowTo {
  name: string;
  steps: string[];
}

export interface BlogPost {
  slug: string;
  locale: Locale;
  articleId?: ArticleId;
  title: string;
  description: string;
  date: string;
  author?: string;
  schemaItemList?: string[];
  schemaHowTo?: BlogPostSchemaHowTo;
  alternates: { slug: string; locale: Locale }[];
  /** Two-sentence direct answer shown above the article (GEO: what AI answers quote). */
  summary?: string;
  category: BlogCategory;
  /** Last content update (front matter `updated`), defaults to `date`. */
  updated: string;
  keywords: string[];
  /** Trademark / non-affiliation note shown under the article. */
  disclaimer?: string;
  featured: boolean;
  readingMinutes: number;
  wordCount: number;
  /** H2 headings with their anchor ids, for the table of contents. */
  toc: { id: string; text: string }[];
  /** True when the body is the English fallback for a secondary locale. */
  isFallback: boolean;
  contentHtml: string;
  /** Raw Markdown body (front matter stripped), served to AI agents at `<url>.md`. */
  contentMarkdown: string;
}

async function readPostFile(
  contentLocale: Locale,
  slug: string,
): Promise<{ data: Record<string, unknown>; contentHtml: string; content: string } | null> {
  const raw = readContentFile("blog", contentLocale, slug);
  if (raw === null) return null;

  const { data, content } = matter(raw);
  // Content is our own MDX in the repo, so raw HTML (tables) is trusted; the default sanitizer drops it.
  const processed = await remark().use(html, { sanitize: false }).process(content);
  return { data, contentHtml: processed.toString(), content };
}

function slugifyHeading(text: string): string {
  return (
    text
      .toLocaleLowerCase("en")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || "section"
  );
}

const stripTags = (value: string) =>
  value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .trim();

/** Adds anchor ids to h2s, wraps tables for horizontal scroll, opens external links in a new tab. */
function enhanceHtml(html: string): { html: string; toc: { id: string; text: string }[] } {
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  let out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = stripTags(inner);
    let id = slugifyHeading(text);
    let n = 2;
    while (used.has(id)) id = `${slugifyHeading(text)}-${n++}`;
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  out = out.replace(/<table>/g, '<div class="bp-table"><table>').replace(/<\/table>/g, "</table></div>");
  out = out.replace(/<a href="(https?:\/\/(?!tadado\.app)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
  return { html: out, toc };
}

function countWords(markdown: string): number {
  const text = markdown.replace(/<[^>]+>/g, " ").replace(/[#*_>|`\-\[\]()]/g, " ");
  const cjk = (text.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) ?? []).length;
  const words = text.split(/\s+/).filter(Boolean).length;
  return words + Math.round(cjk / 2);
}

const asString = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

async function parsePost(locale: Locale, slug: string): Promise<BlogPost | null> {
  const match = findArticleBySlug(locale, slug);
  let contentLocale: Locale = locale;
  let contentSlug = slug;

  let file = await readPostFile(contentLocale, contentSlug);
  if (!file && mayUseEnglishContentFallback(locale) && match) {
    const enSlug = getArticleSlug(match.articleId, CONTENT_FALLBACK_LOCALE);
    if (enSlug) {
      const enFile = await readPostFile(CONTENT_FALLBACK_LOCALE, enSlug);
      if (enFile) {
        contentLocale = CONTENT_FALLBACK_LOCALE;
        contentSlug = enSlug;
        file = enFile;
      }
    }
  }

  if (!file) return null;

  const alternates = match ? getArticleAlternates(match.articleId, locale) : [];

  const schemaItemList = Array.isArray(file.data.itemList)
    ? file.data.itemList.map(String)
    : undefined;
  const author =
    typeof file.data.author === "string" && file.data.author.trim()
      ? file.data.author.trim()
      : undefined;

  let schemaHowTo: BlogPostSchemaHowTo | undefined;
  const rawHowTo = file.data.howTo;
  if (rawHowTo && typeof rawHowTo === "object" && !Array.isArray(rawHowTo)) {
    const name = (rawHowTo as { name?: unknown }).name;
    const steps = (rawHowTo as { steps?: unknown }).steps;
    if (typeof name === "string" && Array.isArray(steps) && steps.length > 0) {
      schemaHowTo = { name, steps: steps.map(String) };
    }
  }

  const { html: contentHtml, toc } = enhanceHtml(file.contentHtml);
  const wordCount = countWords(file.content);
  const date = String(file.data.date ?? new Date().toISOString().slice(0, 10));
  const rawCategory = asString(file.data.category) as BlogCategory | undefined;
  const category =
    rawCategory && (BLOG_CATEGORIES as readonly string[]).includes(rawCategory)
      ? rawCategory
      : match
        ? ARTICLE_CATEGORY[match.articleId]
        : "game-night";
  const keywords = Array.isArray(file.data.keywords) ? file.data.keywords.map(String) : [];

  return {
    slug,
    locale,
    articleId: match?.articleId,
    summary: asString(file.data.summary),
    category,
    updated: asString(file.data.updated) ?? date,
    keywords,
    disclaimer: asString(file.data.disclaimer),
    featured: file.data.featured === true,
    readingMinutes: Math.max(2, Math.round(wordCount / 220)),
    wordCount,
    toc,
    isFallback: contentLocale !== locale,
    title: String(file.data.title ?? slug),
    description: String(file.data.description ?? ""),
    date,
    author,
    schemaItemList,
    schemaHowTo,
    alternates,
    contentHtml,
    contentMarkdown: file.content.trim(),
  };
}

export async function getBlogPosts(locale: Locale): Promise<BlogPost[]> {
  if (!BLOG_LOCALES.includes(locale)) return [];

  const slugs = listContentSlugs("blog", locale);

  const posts = await Promise.all(slugs.map((slug) => parsePost(locale, slug)));
  return posts
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => b.updated.localeCompare(a.updated) || b.date.localeCompare(a.date));
}

export async function getBlogPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  return parsePost(locale, slug);
}

export function getAllBlogSlugs(): { locale: Locale; slug: string }[] {
  const result: { locale: Locale; slug: string }[] = [];
  for (const locale of BLOG_LOCALES) {
    for (const slug of listContentSlugs("blog", locale)) {
      result.push({ locale, slug });
    }
  }
  return result;
}

/** Front-matter `date` of a post, for sitemap `lastModified`. */
export function getBlogPostDate(locale: Locale, slug: string): string | undefined {
  const raw = readContentFile("blog", locale, slug);
  if (raw === null) return undefined;
  const { data } = matter(raw);
  if (typeof data.updated === "string") return data.updated;
  return typeof data.date === "string" ? data.date : undefined;
}

/** Sync front-matter titles for llms.txt (no Markdown rendering). */
export function getBlogPostHeadlines(locale: Locale): { slug: string; title: string; description: string }[] {
  return listContentSlugs("blog", locale).map((slug) => {
    const raw = readContentFile("blog", locale, slug) ?? "";
    const { data } = matter(raw);
    return { slug, title: String(data.title ?? slug), description: String(data.summary ?? data.description ?? "") };
  });
}
