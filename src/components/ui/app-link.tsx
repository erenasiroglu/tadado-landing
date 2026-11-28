import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link with prefetching off by default.
 *
 * Prerendered pages are served as Cloudflare static assets (see
 * scripts/export-static-pages.mjs), so a prefetch for `/<page>?_rsc=…` gets
 * the full HTML instead of an RSC payload and is thrown away. Leaving
 * prefetch on would make every page view download each visible link's HTML.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
