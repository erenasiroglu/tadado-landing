import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Link from "@/components/ui/app-link";

import { PostCta } from "@/components/blog/PostCta";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { getAllBlogSlugs, getBlogPost } from "@/lib/blog";
import { BLOG_LOCALES, hasLocale, localeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-server";
import { getKeywordsString } from "@/lib/seo-keywords";
import { buildBlogPostJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return getAllBlogSlugs().map(({ locale, slug }) => ({ lang: locale, slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) return {};
  const post = await getBlogPost(lang as Locale, slug);
  if (!post) return {};

  const languages: Record<string, string> = {
    "x-default": `https://tadado.app/en/blog/${post.alternates.find((a) => a.locale === "en")?.slug ?? slug}`,
  };
  for (const alt of post.alternates) {
    languages[alt.locale] = `https://tadado.app/${alt.locale}/blog/${alt.slug}`;
  }
  if (!languages[lang]) {
    languages[lang] = `https://tadado.app/${lang}/blog/${slug}`;
  }

  return {
    title: `${post.title} | Tadado`,
    description: post.description,
    keywords: getKeywordsString(lang as Locale),
    robots: { index: true, follow: true },
    alternates: {
      canonical: `https://tadado.app/${lang}/blog/${slug}`,
      languages,
      types: {
        "text/plain": "https://tadado.app/llms-full.txt",
      },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      locale: lang,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) notFound();

  const locale = lang as Locale;
  const post = await getBlogPost(locale, slug);
  if (!post) notFound();

  const dict = await getDictionary(locale);
  const jsonLd = buildBlogPostJsonLd(locale, post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header locale={locale} dict={dict} />
      <main className="section-shell flex-1 py-16">
        <nav
          className="mx-auto max-w-3xl text-sm text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={localeHref(locale)} className="hover:text-ink">
                Tadado
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={localeHref(locale, "blog")} className="hover:text-ink">
                {dict.blog.title}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="line-clamp-1 text-foreground">{post.title}</li>
          </ol>
        </nav>
        <article className="prose-blog mx-auto mt-8 max-w-3xl">
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.date}>{post.date}</time>
            {post.author ? <> · {post.author}</> : null}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold text-foreground">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
          <div className="mt-10" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          <PostCta locale={locale} dict={dict} />
        </article>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
