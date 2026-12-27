import { callSupabase } from "@/lib/supabase-rpc";

export interface GameRoom {
  game: "imposter" | "auction" | "letters";
  /** Language of the cards, so of the page too. */
  language: string;
}

/**
 * What is played in a room, or null when it is closed. The function lives in the app's repository:
 * `supabase/migrations/20261227090000_letter_rooms.sql`.
 */
export function getGameRoom(code: string): Promise<GameRoom | null> {
  return callSupabase("get_game_room", { p_code: code });
}
