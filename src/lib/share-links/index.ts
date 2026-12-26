import { cache } from "react";

import { callSupabase } from "@/lib/supabase-rpc";

export interface SharedDeckSample {
  word: string;
  forbidden_words: string[] | null;
}

export interface SharedDeckPreview {
  code: string;
  name: string;
  description: string | null;
  content_language: string | null;
  creator_name: string | null;
  card_count: number;
  samples: SharedDeckSample[];
}

/** Same rules as the app's normalizeShareCode: uppercase, letters and digits only, 4 to 12 long. */
export function normalizeShareCode(raw: string | string[] | undefined | null): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const code = value?.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return code && code.length >= 4 && code.length <= 12 ? code : null;
}

export function normalizeReferralSource(raw: string | string[] | undefined | null): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value === "deck" || value === "game_result" || value === "screenshot" ? value : "invite";
}

/** Deduped per request, so metadata and the page share one RPC call (it counts opens). */
export const getSharedDeckPreview = cache(async (code: string): Promise<SharedDeckPreview | null> => {
  try {
    const deck = await callSupabase<SharedDeckPreview | null>("get_shared_deck_preview", {
      p_code: code,
    });
    return deck?.name ? deck : null;
  } catch {
    return null;
  }
});

/** Custom-scheme link that opens the app on the matching expo-router screen. */
export function buildAppDeepLink(path: string, params: Record<string, string | null | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return `tadado://${path}${query ? `?${query}` : ""}`;
}

export { fillTemplate, getShareLinkCopy, type ShareLinkCopy } from "./copy";
