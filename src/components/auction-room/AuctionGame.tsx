"use client";

import { useEffect, useState } from "react";

import { AuctionResults } from "@/components/auction-room/AuctionResults";
import { AuctionTable } from "@/components/auction-room/AuctionTable";
import { SIDES } from "@/components/auction-room/auction-sides";
import { useAuctionRoom } from "@/components/auction-room/use-auction-room";
import type { RoomGameProps } from "@/components/game-room/GameRoom";
import { Note, Panel, RoomScreen } from "@/components/game-room/RoomParts";
import { useWakeLock } from "@/components/game-room/use-wake-lock";
import type { AuctionTable as Table } from "@/lib/auction-room/table";

/** The host plays in the app, the friend on this page. */
const FRIEND = 1;
/** The last card lands before the table makes room for the results. */
const RESULTS_DELAY_MS = 500;
const RULES = ["rule_bid", "rule_take", "rule_win"] as const;

interface FinishedAuction {
  round: number;
  names: readonly [string, string];
  hands: Table["hands"];
}

/** The friend's phone in an auction, from the lobby to the result. */
export function AuctionGame({ token, language, t, onGone, storeLinks }: RoomGameProps) {
  const { room, table, isClosed, isOffline, bid } = useAuctionRoom(token, FRIEND);
  const [finished, setFinished] = useState<FinishedAuction | null>(null);
  useWakeLock();

  const isOver = table?.phase === "over";
  const showsResults = finished !== null && finished.round === room?.round;

  useEffect(() => {
    if (!isOver || !room || !table || finished?.round === room.round) return;
    const { round, names } = room;
    const game = { round, names: [names[0], names[1] ?? ""] as const, hands: table.hands };
    const timer = setTimeout(() => setFinished(game), RESULTS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [finished, isOver, room, table]);

  // Whoever still reads the results keeps them when the host goes home.
  useEffect(() => {
    if (isClosed && !isOver) onGone();
  }, [isClosed, isOver, onGone]);

  if (!room || !table) return <RoomScreen title={t("mode_name")}>{null}</RoomScreen>;

  if (showsResults) {
    return (
      <AuctionResults
        key={finished.round}
        names={finished.names}
        hands={finished.hands}
        t={t}
        footer={
          <>
            {isClosed ? null : <Note>{t("join_next_round", { name: finished.names[0] })}</Note>}
            {storeLinks}
          </>
        }
      />
    );
  }

  if (room.phase !== "lobby") {
    return (
      <AuctionTable
        room={room}
        table={table}
        side={FRIEND}
        language={language}
        t={t}
        isOffline={isOffline}
        onBid={() => void bid()}
      />
    );
  }

  return (
    <RoomScreen
      title={room.question}
      footer={isOffline ? <Note>{t("join_reconnecting")}</Note> : null}
    >
      <div className="flex justify-center gap-4 py-2">
        {([0, 1] as const).map((side) => (
          <div key={side} className="flex w-32 flex-col items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SIDES[side].face} alt="" className="size-24 rounded-full [@media(max-height:640px)]:size-16" />
            <p className="w-full truncate text-center font-bold">{room.names[side]}</p>
          </div>
        ))}
      </div>
      <Note>{t("setup_intro")}</Note>
      <Panel>
        <ol className="flex flex-col gap-3">
          {RULES.map((rule, index) => (
            <li key={rule} className="flex items-center gap-3 font-semibold leading-6">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F4ECE0] text-sm font-black text-[#1B1030]">
                {index + 1}
              </span>
              {t(rule)}
            </li>
          ))}
        </ol>
      </Panel>
      <Note>{t("join_waiting")}</Note>
    </RoomScreen>
  );
}
