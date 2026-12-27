import { useCallback, useEffect, useState } from "react";

import { useRoomFeed } from "@/components/game-room/use-room-feed";
import { useTimeUp } from "@/components/game-room/use-time-up";
import {
  getLetterRoom,
  passInLetterRoom,
  settleLetterRoom,
  solveInLetterRoom,
  watchLetterRoom,
  type LetterRoom,
} from "@/lib/letter-room";

/** The room with its times on this phone's own clock. */
export interface LiveLetterRoom extends LetterRoom {
  opensAt: number;
  closesAt: number;
}

/** Keeps the friend's phone in step with a duel from A to Z. */
export function useLetterRoom(token: string) {
  const [room, setRoom] = useState<LiveLetterRoom | null>(null);
  /** The question this phone has already opened, as "round/index". */
  const [opened, setOpened] = useState("");

  const handleRoom = useCallback((next: LetterRoom) => {
    const now = Date.now();
    setRoom((current) =>
      // Answers can overtake each other: an older one is dropped.
      current && next.version <= current.version
        ? current
        : { ...next, opensAt: now + next.msToOpen, closesAt: now + next.msLeft },
    );
  }, []);
  const { receive, act, isClosed, isOffline } = useRoomFeed({
    token,
    roomId: room?.id,
    getRoom: getLetterRoom,
    watchRoom: watchLetterRoom,
    onRoom: handleRoom,
  });

  const index = room?.index ?? 0;
  const opensAt = room?.opensAt ?? 0;
  const question = `${room?.round}/${index}`;
  const isPlaying = room?.phase === "playing";
  const isAsking = isPlaying && opened === question;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => setOpened(question), opensAt - Date.now());
    return () => clearTimeout(timer);
  }, [isPlaying, opensAt, question]);

  useTimeUp(isAsking, room?.closesAt ?? 0, () => {
    void settleLetterRoom(token, index)
      .then(receive)
      .catch(() => undefined);
  });

  return {
    room,
    isAsking,
    isClosed,
    isOffline,
    solve: () => void act(solveInLetterRoom(token, index)),
    pass: () => void act(passInLetterRoom(token, index)),
  };
}
