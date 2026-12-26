import type { AuctionLot, AuctionRoom, AuctionSide } from "@/lib/auction-room";

/**
 * What lies on this phone's table, read from the room. The room is a step ahead: the moment a card
 * is sold the next one is open there, while the phone still shows who got it. Same rules and times
 * as in the app: `utils/auctionRoom.ts`, `utils/auctionEngine.ts` and `constants/auction.ts`.
 */

const BUDGET = 20;
export const HAND_SIZE = 5;
export const LOT_COUNT = HAND_SIZE * 2;

/** Time to think before the first bid, to answer a bid, and once nobody else can bid. */
const CLOCK_MS = { opening: 7500, answer: 4600, unchallenged: 1300 } as const;
/** A bid stands this many thirds of the clock: "going once", "going twice", sold. */
const CLOCK_PARTS = 3;
export const DEAL_MS = 480;
/** How long a sold card is celebrated, by how it was sold, before it flies to its owner. */
const SHOW_MS = { sold: 760, unwanted: 1100, leftover: 480 } as const;
/** A mystery needs a moment more: first it opens. */
export const MYSTERY_MS = 900;
export const FLIGHT_MS = 360;

export interface Hand {
  /** Dollars left. */
  budget: number;
  won: readonly AuctionLot[];
}

/** `dealing`: the next card is on its way. `sold`: it is on its way to its new owner. */
export interface AuctionTable {
  phase: "dealing" | "bidding" | "sold" | "over";
  index: number;
  /** The card under the hammer. */
  lot: AuctionLot | null;
  price: number;
  leader: AuctionSide | null;
  /** How often the auctioneer has called since the last bid. */
  calls: number;
  hands: readonly [Hand, Hand];
}

/** The room with its times on this phone's own clock. */
export interface LiveAuctionRoom extends AuctionRoom {
  opensAt: number;
  closesAt: number;
}

export interface AuctionView {
  room: LiveAuctionRoom;
  /** The card on this phone's table. */
  index: number;
  /** It has arrived; before that nobody can bid for it. */
  isDealt: boolean;
  calls: number;
}

export type AuctionViewEvent =
  | { type: "received"; room: LiveAuctionRoom }
  /** A bid is shown before the room has answered; the answer, or a faster bid, replaces it. */
  | { type: "expected"; price: number; leader: AuctionSide; closesAt: number }
  | { type: "dealt" }
  | { type: "called" }
  | { type: "delivered" };

const otherSide = (side: AuctionSide): AuctionSide => (side === 0 ? 1 : 0);
const isFull = ({ won }: Hand) => won.length >= HAND_SIZE;

function handOf(lots: readonly AuctionLot[], side: AuctionSide): Hand {
  const won = lots.filter(({ owner }) => owner === side);
  return { won, budget: won.reduce((money, { price }) => money - price, BUDGET) };
}

export function toTable({ room, index, isDealt, calls }: AuctionView): AuctionTable {
  const delivered = room.lots.slice(0, index);
  const lot = room.lots[index] ?? null;
  const isSold = isDealt && lot !== null && lot.owner !== null;
  const isOpen = isDealt && !isSold && index === room.lot;
  const phase = isSold ? "sold" : isDealt ? "bidding" : "dealing";
  return {
    phase: index === LOT_COUNT ? "over" : phase,
    index,
    lot,
    price: isSold ? lot.price : isOpen ? room.price : 0,
    leader: isSold ? (lot.price > 0 ? lot.owner : null) : isOpen ? room.leader : null,
    calls: isOpen ? calls : 0,
    hands: [handOf(delivered, 0), handOf(delivered, 1)],
  };
}

export function canBid(table: AuctionTable, side: AuctionSide): boolean {
  const hand = table.hands[side];
  return (
    table.phase === "bidding" &&
    table.leader !== side &&
    hand.budget > table.price &&
    !isFull(hand)
  );
}

/** The side that takes every remaining card for free, once the other one is full. */
export function freeRider({ hands }: AuctionTable): AuctionSide | null {
  if (isFull(hands[0])) return 1;
  return isFull(hands[1]) ? 0 : null;
}

/** The whole clock of the open card. */
export function clockMs(table: AuctionTable): number {
  if (table.leader === null) return CLOCK_MS.opening;
  return canBid(table, otherSide(table.leader)) ? CLOCK_MS.answer : CLOCK_MS.unchallenged;
}

/** How long a sold card stays on the table. */
export function showMs(table: AuctionTable): number {
  const base = table.price > 0 ? "sold" : freeRider(table) === null ? "unwanted" : "leftover";
  return SHOW_MS[base] + (table.lot?.isMystery ? MYSTERY_MS : 0);
}

/** Cards were sold while this phone was asleep. What the room settles in one go does not count. */
function hasMissedCards({ index }: AuctionView, room: LiveAuctionRoom): boolean {
  if (room.lot <= index + 1) return false;
  const sold = room.lots.slice(0, index + 1);
  const hands = [handOf(sold, 0), handOf(sold, 1)];
  return !hands.some(isFull) && hands.some(({ budget }) => budget > 0);
}

export function followRoom(view: AuctionView | null, event: AuctionViewEvent): AuctionView | null {
  if (event.type === "received") {
    const { room } = event;
    const isNewTable =
      !view ||
      view.room.phase === "lobby" ||
      view.room.round !== room.round ||
      hasMissedCards(view, room);
    if (isNewTable) return { room, index: room.lot, isDealt: false, calls: 0 };
    const isSameBid =
      view.room.lot === room.lot &&
      view.room.price === room.price &&
      view.room.leader === room.leader;
    // Answers can overtake each other: an older one is dropped, and one without news changes nothing.
    if (room.version < view.room.version) return view;
    if (room.version === view.room.version && isSameBid) return view;
    return { ...view, room, calls: isSameBid ? view.calls : 0 };
  }

  if (!view) return null;
  switch (event.type) {
    case "expected": {
      const { price, leader, closesAt } = event;
      return { ...view, room: { ...view.room, price, leader, closesAt }, calls: 0 };
    }
    case "dealt":
      return { ...view, isDealt: true };
    case "called":
      return { ...view, calls: view.calls + 1 };
    case "delivered":
      return { ...view, index: view.index + 1, isDealt: false, calls: 0 };
  }
}

/** What this phone does next by itself, and when. The room decides the rest. */
export function nextViewStep(
  view: AuctionView,
  now: number,
): { after: number; event: AuctionViewEvent } | null {
  const { room, index, calls } = view;
  if (room.phase === "lobby") return null;
  const table = toTable(view);
  switch (table.phase) {
    case "dealing": {
      const opensIn = index === room.lot ? room.opensAt - now : 0;
      return { after: Math.max(DEAL_MS, opensIn), event: { type: "dealt" } };
    }
    case "bidding": {
      const isLastCall = calls === CLOCK_PARTS - 1;
      if (clockMs(table) !== CLOCK_MS.answer || isLastCall) return null;
      const left = (CLOCK_MS.answer * (CLOCK_PARTS - 1 - calls)) / CLOCK_PARTS;
      return { after: Math.max(0, room.closesAt - left - now), event: { type: "called" } };
    }
    case "sold":
      return { after: showMs(table) + FLIGHT_MS, event: { type: "delivered" } };
    case "over":
      return null;
  }
}
