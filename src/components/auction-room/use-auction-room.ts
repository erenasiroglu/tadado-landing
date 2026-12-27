import { useCallback, useEffect, useEffectEvent, useMemo, useReducer } from "react";

import { useRoomFeed } from "@/components/game-room/use-room-feed";
import { useTimeUp } from "@/components/game-room/use-time-up";
import {
  bidInAuctionRoom,
  getAuctionRoom,
  settleAuctionRoom,
  watchAuctionRoom,
  type AuctionRoom,
  type AuctionSide,
} from "@/lib/auction-room";
import { canBid, clockMs, followRoom, nextViewStep, toTable } from "@/lib/auction-room/table";

/** Keeps the phone of `side` in step with its auction room. */
export function useAuctionRoom(token: string, side: AuctionSide) {
  const [view, send] = useReducer(followRoom, null);
  const table = useMemo(() => (view ? toTable(view) : null), [view]);
  const closesAt = view?.room.closesAt ?? 0;
  const isBidding = table?.phase === "bidding";
  const index = table?.index ?? 0;

  const handleRoom = useCallback((room: AuctionRoom) => {
    const now = Date.now();
    send({
      type: "received",
      room: { ...room, opensAt: now + room.msToOpen, closesAt: now + room.msLeft },
    });
  }, []);
  const { receive, act, isClosed, isOffline } = useRoomFeed({
    token,
    roomId: view?.room.id,
    getRoom: getAuctionRoom,
    watchRoom: watchAuctionRoom,
    onRoom: handleRoom,
  });

  // Cards arrive, are called and leave by themselves, on this phone's own clock.
  const planNextStep = useEffectEvent(() => {
    const step = view && nextViewStep(view, Date.now());
    return step ? setTimeout(() => send(step.event), step.after) : undefined;
  });
  useEffect(() => {
    const timer = planNextStep();
    return () => clearTimeout(timer);
  }, [
    view?.room.round,
    table?.phase,
    table?.index,
    table?.price,
    table?.leader,
    table?.calls,
  ]);

  useTimeUp(isBidding, closesAt, () => {
    void settleAuctionRoom(token, index)
      .then(receive)
      .catch(() => undefined);
  });

  /** One dollar more for the open card. */
  const bid = () => {
    if (!table || !canBid(table, side)) return;
    const price = table.price + 1;
    const time = clockMs({ ...table, price, leader: side });
    send({ type: "expected", price, leader: side, closesAt: Date.now() + time });
    void act(bidInAuctionRoom(token, table.index, price));
  };

  return { room: view?.room ?? null, table, isClosed, isOffline, bid };
}
