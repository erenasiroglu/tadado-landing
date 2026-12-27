import { watchChannel } from "@/lib/realtime-channel";
import { callSupabase } from "@/lib/supabase-rpc";

/** 0 is the host, who plays in the app; 1 the friend, who plays here. */
export type LetterSide = 0 | 1;

/** A letter of the circle. Its question comes along when it is asked, and stays for the results. */
export interface RoomLetter {
  letter: string;
  /** Who knew it; null while it is still to come, and when nobody did. */
  owner: LetterSide | null;
  id?: string;
  answer?: string;
  clue?: string;
}

/** The duel as both phones see it. */
export interface LetterRoom {
  id: string;
  /** Grows with every change. */
  version: number;
  phase: "lobby" | "playing" | "over";
  /** Games played in this room, the running one included. */
  round: number;
  topic: string;
  names: readonly [string, string | null];
  /** The letter that is asked next, or right now. */
  index: number;
  passedBy: LetterSide | null;
  msToOpen: number;
  msLeft: number;
  letters: readonly RoomLetter[];
}

/**
 * Returns the secret token this phone plays with. The functions live in the app's repository:
 * `supabase/migrations/20261227090000_letter_rooms.sql`.
 */
export function joinLetterRoom(code: string, name: string): Promise<string> {
  return callSupabase("join_letter_room", { p_code: code, p_name: name });
}

/** Null once the room is closed; only the version while nothing changed since `knownVersion`. */
export function getLetterRoom(
  token: string,
  knownVersion: number,
): Promise<LetterRoom | Pick<LetterRoom, "version"> | null> {
  return callSupabase("letter_room_state", { p_token: token, p_version: knownVersion });
}

/** This phone knows the word. The room decides who was first. */
export function solveInLetterRoom(token: string, letter: number): Promise<LetterRoom> {
  return callSupabase("letter_room_solve", { p_token: token, p_letter: letter });
}

/** Gives the letter up. When both do, nobody gets it. */
export function passInLetterRoom(token: string, letter: number): Promise<LetterRoom> {
  return callSupabase("letter_room_pass", { p_token: token, p_letter: letter });
}

/** The time for a letter is up. Both phones say so, the first one counts. */
export function settleLetterRoom(token: string, letter: number): Promise<LetterRoom> {
  return callSupabase("letter_room_settle", { p_token: token, p_letter: letter });
}

/** Hears of every change the moment it happens. Returns how to stop. */
export function watchLetterRoom(
  roomId: string,
  onChange: (room: LetterRoom | { phase: "closed" }) => void,
): () => void {
  return watchChannel(`letters:${roomId}`, "state", onChange);
}
