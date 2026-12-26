import { callSupabase } from "@/lib/supabase-rpc";

export type ImposterRoomPhase = "lobby" | "reveal" | "discuss" | "vote" | "guess" | "result";

export interface ImposterRoomPlayer {
  id: string;
  name: string;
  /** Has a card in the running round; whoever joins later plays from the next one. */
  isPlaying: boolean;
  hasSeen: boolean;
  hasVoted: boolean;
}

/** The room as one player may see it: nobody else's role before the round is over. */
export interface ImposterRoom {
  /** Grows with every change. */
  version: number;
  phase: ImposterRoomPhase;
  discussionSeconds: number;
  /** Null while no clock runs. */
  secondsLeft: number | null;
  starterId: string | null;
  accusedId: string | null;
  me: {
    id: string;
    isPlaying: boolean;
    isImposter: boolean;
    word: string | null;
    voteFor: string | null;
  };
  players: ImposterRoomPlayer[];
  result: {
    winner: "crew" | "imposter";
    word: string;
    guess: string | null;
    imposterIds: string[];
  } | null;
}

/**
 * The room's language, or null when it is closed. The functions live in the app's repository:
 * `supabase/migrations/20261226044425_imposter_rooms.sql`.
 */
export async function getImposterRoomLanguage(code: string): Promise<string | null> {
  const room = await callSupabase<{ language: string } | null>("get_imposter_room", {
    p_code: code,
  });
  return room?.language ?? null;
}

/** Returns the secret token this phone plays with. */
export function joinImposterRoom(code: string, name: string): Promise<string> {
  return callSupabase("join_imposter_room", { p_code: code, p_name: name });
}

/** Null once the room is closed; only the version while nothing changed since `knownVersion`. */
export function getImposterRoom(
  token: string,
  knownVersion: number,
): Promise<ImposterRoom | Pick<ImposterRoom, "version"> | null> {
  return callSupabase("imposter_room_state", { p_token: token, p_version: knownVersion });
}

export function markCardSeen(token: string): Promise<void> {
  return callSupabase("imposter_room_seen", { p_token: token });
}

export function voteFor(token: string, playerId: string): Promise<void> {
  return callSupabase("imposter_room_vote", { p_token: token, p_player_id: playerId });
}

/** The caught imposter's last chance. An empty guess gives up. */
export function guessWord(token: string, guess: string, language: string): Promise<void> {
  return callSupabase("imposter_room_guess", {
    p_token: token,
    p_guess: guess,
    p_guess_key: normalizeWord(guess, language),
  });
}

/** Same rule as the app's `normalizeImposterGuess`: case, accents and spaces do not matter. */
function normalizeWord(value: string, language: string): string {
  return value
    .trim()
    .toLocaleLowerCase(language)
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
}
