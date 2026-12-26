import { useEffect, useEffectEvent, useRef } from "react";

import styles from "@/components/auction-room/auction.module.css";
import { dollars, SIDES } from "@/components/auction-room/auction-sides";
import { LotCard } from "@/components/auction-room/LotCard";
import { Seat } from "@/components/auction-room/Seat";
import type { AuctionSide } from "@/lib/auction-room";
import {
  canBid,
  clockMs,
  freeRider,
  HAND_SIZE,
  LOT_COUNT,
  type AuctionTable as Table,
  type LiveAuctionRoom,
} from "@/lib/auction-room/table";
import type { Translate } from "@/lib/game-room/translate";
import { cn } from "@/lib/utils";

interface AuctionTableProps {
  room: LiveAuctionRoom;
  table: Table;
  /** Whose phone this is. */
  side: AuctionSide;
  language: string;
  t: Translate;
  isOffline: boolean;
  onBid: () => void;
}

/** The auction on a friend's phone: the card, its price and clock, both sides and one button. */
export function AuctionTable({
  room,
  table,
  side,
  language,
  t,
  isOffline,
  onBid,
}: AuctionTableProps) {
  const { phase, index, lot, price, leader, calls, hands } = table;
  const names = [room.names[0], room.names[1] ?? ""] as const;
  const isBidding = phase === "bidding";

  const message = (() => {
    if (isOffline) return t("join_reconnecting");
    const rider = freeRider(table);
    if (rider !== null && phase !== "over") return t("hint_rest", { name: names[rider] });
    if (phase === "sold" && price === 0 && lot?.owner != null) {
      return t("hint_unwanted", { name: names[lot.owner] });
    }
    if (index > 0 || !canBid(table, side)) return null;
    return leader === null ? t("hint_own") : t("hint_outbid", { name: names[leader] });
  })();

  return (
    <div
      dir="ltr"
      className={cn(
        styles.table,
        "mx-auto flex h-dvh w-full max-w-md flex-col gap-2 overflow-hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))]",
      )}
    >
      <header className="flex flex-col gap-2">
        <h1 className="text-balance text-center text-[17px] font-bold leading-[22px]">
          {room.question}
        </h1>
        <ol className="flex justify-center gap-1.5" aria-hidden>
          {Array.from({ length: LOT_COUNT }, (_, place) => (
            <li
              key={place}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                place === index
                  ? "w-5 bg-[#F4ECE0]"
                  : place < index
                    ? "w-1.5 bg-[#C8BAFB]"
                    : "w-1.5 bg-[#ECE4FA]/15",
              )}
            />
          ))}
        </ol>
      </header>

      <div className={cn(styles.stage, "relative z-10 min-h-0 flex-1")}>
        {lot ? <LotCard key={lot.id} table={table} lot={lot} language={language} t={t} /> : null}
      </div>

      <Clock room={room} table={table} />
      <p
        className="flex h-10 items-center justify-center text-balance text-center text-[15px] font-medium leading-5 text-[#C8BAFB]"
        aria-live="polite"
      >
        {calls > 0 ? (
          <strong
            key={calls}
            className={cn(
              styles.call,
              "text-2xl font-black leading-8",
              calls > 1 && "text-[#F4ECE0]",
            )}
          >
            {t(`call_${calls}`)}
          </strong>
        ) : (
          message
        )}
      </p>

      <div className="grid h-[clamp(12.5rem,35dvh,19rem)] grid-cols-2 gap-2">
        {([0, 1] as const).map((seat) => (
          <Seat
            key={seat}
            side={seat}
            name={names[seat]}
            hand={hands[seat]}
            isLeading={isBidding && leader === seat}
            dir={language === "ar" ? "rtl" : "ltr"}
          />
        ))}
      </div>

      <BidButton table={table} side={side} t={t} onBid={onBid} />
    </div>
  );
}

/** Melts from both ends while the card is open; every bid fills it again. */
function Clock({ room, table }: { room: LiveAuctionRoom; table: Table }) {
  const { phase, index, price, leader } = table;
  const bar = useRef<HTMLDivElement>(null);
  const isRunning = phase === "bidding";

  const run = useEffectEvent(() => {
    const ms = Math.max(0, room.closesAt - Date.now());
    const left = Math.min(1, ms / clockMs(table));
    return bar.current?.animate([{ transform: `scaleX(${left})` }, { transform: "scaleX(0)" }], {
      duration: ms,
      fill: "forwards",
    });
  });
  useEffect(() => {
    if (!isRunning) return;
    const animation = run();
    return () => animation?.cancel();
  }, [index, isRunning, leader, price]);

  return (
    <div className={cn(styles.clock, !isRunning && "opacity-0")}>
      <div ref={bar} style={{ background: leader === null ? "#F4ECE0" : SIDES[leader].accent }} />
    </div>
  );
}

interface BidButtonProps {
  table: Table;
  side: AuctionSide;
  t: Translate;
  onBid: () => void;
}

/** One dollar more, the moment the finger lands. A note in a frame while there is nothing to bid. */
function BidButton({ table, side, t, onBid }: BidButtonProps) {
  const { phase, price, leader, hands } = table;
  const isOpen = canBid(table, side);
  const isWaiting = phase !== "bidding";
  const isLeading = !isWaiting && leader === side;

  const label = (() => {
    if (hands[side].won.length === HAND_SIZE) return t("full");
    if (isLeading) return t("leading");
    if (isWaiting) return t("bid", { price: dollars(1) });
    return isOpen ? t("bid", { price: dollars(price + 1) }) : t("no_money");
  })();
  const bid = () => {
    if (!isOpen) return;
    navigator.vibrate?.(12);
    onBid();
  };

  return (
    <button
      type="button"
      aria-disabled={!isOpen}
      onPointerDown={bid}
      // A keyboard has no pointer; a finger has already bid.
      onClick={(event) => {
        if (event.detail === 0) bid();
      }}
      className={cn(
        styles.bid,
        "h-16 w-full shrink-0 px-4",
        isOpen || isWaiting
          ? "bg-[#F4ECE0] text-[27px] font-black text-[#140B20]"
          : "border-2 border-[#F4ECE0]/15 text-lg font-bold text-[#F4ECE0]/70",
        isLeading && "border-[#E6C487] text-[#F4ECE0]",
        isWaiting && "opacity-50",
      )}
    >
      {label}
    </button>
  );
}
