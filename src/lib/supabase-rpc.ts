/** Public Supabase project the app uses. The publishable key is safe to ship to browsers. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://ztgofrwncdclgbvurclf.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_wsa8FpiD_thxc6Y52GmsVQ_Bnyu4x6p";

/** Runs a public database function; throws with its message when it refuses. */
export async function callSupabase<Result>(
  name: string,
  args: Record<string, unknown>,
): Promise<Result> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;
  if (!response.ok) throw new Error(body?.message ?? `${name} failed (${response.status})`);
  return body as Result;
}
