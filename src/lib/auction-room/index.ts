import { watchChannel } from "@/lib/realtime-channel";
import { callSupabase } from "@/lib/supabase-rpc";

/** 0 is the host, who plays in the app; 1 the friend, who plays here. */
export type AuctionSide = 0 | 1;

export interface AuctionLot {
  id: string;
  /** Null while a mystery is not sold. */
  name: string | null;
  isMystery: boolean;
  /** Null while the card is not sold. */
  owner: AuctionSide | null;
  price: number;
  /** Only when the game is over. */
  value: number | null;
}

/** The auction as both phones may see it. */
export interface AuctionRoom {
  id: string;
  /** Grows with every change. */
  version: number;
  phase: "lobby" | "playing" | "over";
  /** Games played in this room, the running one included. */
  round: number;
  question: string;
  names: readonly [string, string | null];
  /** The card that is open to bids, its highest bid and who made it. */
  lot: number;
  price: number;
  leader: AuctionSide | null;
  msToOpen: number;
  msLeft: number;
  /** The cards of this game up to the open one. */
  lots: readonly AuctionLot[];
}

/**
 * Returns the secret token this phone plays with. The functions live in the app's repository:
 * `supabase/migrations/20261226190000_auction_rooms.sql`.
 */
export function joinAuctionRoom(code: string, name: string): Promise<string> {
  return callSupabase("join_auction_room", { p_code: code, p_name: name });
}

/** Null once the room is closed; only the version while nothing changed since `knownVersion`. */
export function getAuctionRoom(
  token: string,
  knownVersion: number,
): Promise<AuctionRoom | Pick<AuctionRoom, "version"> | null> {
  return callSupabase("auction_room_state", { p_token: token, p_version: knownVersion });
}

/** Bids `price` for a card. Changes nothing when the other side was faster. */
export function bidInAuctionRoom(token: string, lot: number, price: number): Promise<AuctionRoom> {
  return callSupabase("auction_room_bid", { p_token: token, p_lot: lot, p_price: price });
}

/** The time for a card is up. Both phones say so, the first one counts. */
export function settleAuctionRoom(token: string, lot: number): Promise<AuctionRoom> {
  return callSupabase("auction_room_settle", { p_token: token, p_lot: lot });
}

/** Hears of every change the moment it happens. Returns how to stop. */
export function watchAuctionRoom(
  roomId: string,
  onChange: (room: AuctionRoom | { phase: "closed" }) => void,
): () => void {
  return watchChannel(`auction:${roomId}`, "state", onChange);
}
