#!/usr/bin/env node
/**
 * Bundles content/ (blog + legal MDX) and the OG image assets into
 * src/generated/content-manifest.json so server code can import them.
 *
 * Why: on Cloudflare Workers (OpenNext) there is no real filesystem at
 * request time, so fs.readFileSync("content/...") fails and pages 404.
 * Runs automatically before `npm run dev` and `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "src/generated/content-manifest.json");

/** { blog: { en: { slug: rawMdx } }, legal: { en: { id: rawMdx } } } */
const content = {};
for (const segment of ["blog", "legal"]) {
  content[segment] = {};
  const segDir = path.join(root, "content", segment);
  if (!fs.existsSync(segDir)) continue;
  for (const locale of fs.readdirSync(segDir).sort()) {
    const locDir = path.join(segDir, locale);
    if (!fs.statSync(locDir).isDirectory()) continue;
    const files = {};
    for (const file of fs.readdirSync(locDir).sort()) {
      if (!file.endsWith(".mdx")) continue;
      files[file.replace(/\.mdx$/, "")] = fs.readFileSync(path.join(locDir, file), "utf8");
    }
    content[segment][locale] = files;
  }
}

const assets = {};
for (const [key, rel] of Object.entries({
  ogIcon: "public/images/tadado-og-icon.png",
  poppins500: "src/assets/fonts/Poppins-500.ttf",
  poppins800: "src/assets/fonts/Poppins-800.ttf",
})) {
  assets[key] = fs.readFileSync(path.join(root, rel)).toString("base64");
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify({ content, assets }));

const count = Object.values(content).flatMap((s) => Object.values(s)).reduce(
  (n, files) => n + Object.keys(files).length,
  0,
);
console.log(`content manifest: ${count} MDX files -> ${path.relative(root, outFile)}`);
