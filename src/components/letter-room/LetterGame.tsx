"use client";

import { useEffect, useState } from "react";

import type { RoomGameProps } from "@/components/game-room/GameRoom";
import { Note, RoomScreen } from "@/components/game-room/RoomParts";
import { useWakeLock } from "@/components/game-room/use-wake-lock";
import { FACES, LetterDuel } from "@/components/letter-room/LetterDuel";
import { LetterResults } from "@/components/letter-room/LetterResults";
import { useLetterRoom } from "@/components/letter-room/use-letter-room";
import type { RoomLetter } from "@/lib/letter-room";

/** The host plays in the app, the friend on this page. */
const FRIEND = 1;

interface FinishedDuel {
  round: number;
  names: readonly [string, string];
  letters: readonly RoomLetter[];
}

/** The friend's phone in a duel from A to Z, from the lobby to the result. */
export function LetterGame({ token, language, t, onGone, storeLinks }: RoomGameProps) {
  const { room, isAsking, isClosed, isOffline, solve, pass } = useLetterRoom(token);
  const [finished, setFinished] = useState<FinishedDuel | null>(null);
  useWakeLock();

  const isOver = room?.phase === "over";
  const showsResults = finished !== null && finished.round === room?.round;

  useEffect(() => {
    if (!isOver || !room || finished?.round === room.round) return;
    const { round, letters } = room;
    const names = [room.names[0], room.names[1] ?? ""] as const;
    // The last answer stays for as long as all the others did.
    const timer = setTimeout(
      () => setFinished({ round, names, letters }),
      room.opensAt - Date.now(),
    );
    return () => clearTimeout(timer);
  }, [finished, isOver, room]);

  // Whoever still reads the results keeps them when the host goes home.
  useEffect(() => {
    if (isClosed && !isOver) onGone();
  }, [isClosed, isOver, onGone]);

  if (!room) return <RoomScreen title={t("mode_name")}>{null}</RoomScreen>;

  if (showsResults) {
    return (
      <LetterResults
        names={finished.names}
        letters={finished.letters}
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
      <LetterDuel
        room={room}
        names={[room.names[0], room.names[1] ?? ""]}
        side={FRIEND}
        language={language}
        t={t}
        isAsking={isAsking}
        isOffline={isOffline}
        onSolve={solve}
        onPass={pass}
      />
    );
  }

  return (
    <RoomScreen
      title={room.topic}
      footer={isOffline ? <Note>{t("join_reconnecting")}</Note> : null}
    >
      <div className="my-auto flex flex-col gap-8">
        <div className="flex justify-center gap-4">
          {([0, 1] as const).map((side) => (
            <div key={side} className="flex w-32 flex-col items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FACES[side]} alt="" className="size-24 rounded-full" />
              <p className="w-full truncate text-center font-bold">{room.names[side]}</p>
            </div>
          ))}
        </div>
        <Note>{t("setup_intro")}</Note>
        <Note>{t("join_waiting")}</Note>
      </div>
    </RoomScreen>
  );
}
