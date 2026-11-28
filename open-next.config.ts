import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	// Serve prerendered (SSG) pages from Workers static assets instead of
	// re-rendering them on every request. Site has no ISR/revalidate.
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
