import { useCallback, useEffect, useEffectEvent, useMemo, useReducer, useRef, useState } from "react";

import {
  bidInAuctionRoom,
  getAuctionRoom,
  settleAuctionRoom,
  watchAuctionRoom,
  type AuctionRoom,
  type AuctionSide,
} from "@/lib/auction-room";
import { canBid, clockMs, followRoom, nextViewStep, toTable } from "@/lib/auction-room/table";

/** Realtime tells of every change at once; asking now and then only catches what got lost. */
const POLL_MS = 2500;
/** A last bid may still be on its way when the time is up; the room waits for it, too. */
const SETTLE_AFTER_MS = 200;
const SETTLE_AGAIN_MS = 500;

/** Keeps the phone of `side` in step with its auction room. */
export function useAuctionRoom(token: string, side: AuctionSide) {
  const [view, send] = useReducer(followRoom, null);
  const [isClosed, setIsClosed] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const table = useMemo(() => (view ? toTable(view) : null), [view]);
  const knownVersion = useRef(0);
  const roomId = view?.room.id;
  const closesAt = view?.room.closesAt ?? 0;
  const isBidding = table?.phase === "bidding";
  const index = table?.index ?? 0;

  const receive = useCallback((room: AuctionRoom) => {
    const now = Date.now();
    knownVersion.current = Math.max(knownVersion.current, room.version);
    setIsOffline(false);
    send({
      type: "received",
      room: { ...room, opensAt: now + room.msToOpen, closesAt: now + room.msLeft },
    });
  }, []);

  useEffect(() => {
    if (isClosed) return;
    let isActive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => {
      clearTimeout(timer);
      try {
        if (document.visibilityState === "visible") {
          const room = await getAuctionRoom(token, knownVersion.current);
          if (!isActive) return;
          setIsOffline(false);
          if (!room) setIsClosed(true);
          else if ("phase" in room) receive(room);
        }
      } catch {
        setIsOffline(true);
      }
      clearTimeout(timer);
      if (isActive) timer = setTimeout(poll, POLL_MS);
    };
    void poll();
    document.addEventListener("visibilitychange", poll);
    return () => {
      isActive = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [isClosed, receive, token]);

  useEffect(() => {
    if (!roomId || isClosed) return;
    return watchAuctionRoom(roomId, (room) => {
      if (room.phase === "closed") setIsClosed(true);
      else receive(room);
    });
  }, [isClosed, receive, roomId]);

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

  // The time is up: say so until the room has sold the card.
  useEffect(() => {
    if (!isBidding) return;
    let timer = setTimeout(function settle() {
      void settleAuctionRoom(token, index)
        .then(receive)
        .catch(() => undefined);
      timer = setTimeout(settle, SETTLE_AGAIN_MS);
    }, closesAt - Date.now() + SETTLE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [closesAt, index, isBidding, receive, token]);

  /** One dollar more for the open card. */
  const bid = async () => {
    if (!table || !canBid(table, side)) return;
    const price = table.price + 1;
    const time = clockMs({ ...table, price, leader: side });
    send({ type: "expected", price, leader: side, closesAt: Date.now() + time });
    try {
      receive(await bidInAuctionRoom(token, table.index, price));
    } catch {
      // It did not arrive: the next answer shows the room as it really is.
      knownVersion.current = 0;
      setIsOffline(true);
    }
  };

  return { room: view?.room ?? null, table, isClosed, isOffline, bid };
}
