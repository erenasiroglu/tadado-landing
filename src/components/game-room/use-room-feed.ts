import { useCallback, useEffect, useRef, useState } from "react";

/** Realtime tells of every change at once; asking now and then only catches what got lost. */
const POLL_MS = 2500;

interface RoomFeedOptions<Room> {
  token: string;
  /** Known once the first answer is here. */
  roomId: string | undefined;
  /** Null once the room is closed; only the version while nothing changed since `knownVersion`. */
  getRoom: (token: string, knownVersion: number) => Promise<Room | { version: number } | null>;
  watchRoom: (roomId: string, onChange: (room: Room | { phase: "closed" }) => void) => () => void;
  onRoom: (room: Room) => void;
}

/** Keeps a phone in step with its room. All functions have to be stable. */
export function useRoomFeed<Room extends { version: number; phase: string }>({
  token,
  roomId,
  getRoom,
  watchRoom,
  onRoom,
}: RoomFeedOptions<Room>) {
  const knownVersion = useRef(0);
  const [isClosed, setIsClosed] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const receive = useCallback(
    (room: Room) => {
      knownVersion.current = Math.max(knownVersion.current, room.version);
      setIsOffline(false);
      onRoom(room);
    },
    [onRoom],
  );

  useEffect(() => {
    if (isClosed) return;
    let isActive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => {
      clearTimeout(timer);
      try {
        if (document.visibilityState === "visible") {
          const room = await getRoom(token, knownVersion.current);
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
  }, [getRoom, isClosed, receive, token]);

  useEffect(() => {
    if (!roomId || isClosed) return;
    return watchRoom(roomId, (room) => {
      if (room.phase === "closed") setIsClosed(true);
      else receive(room as Room);
    });
  }, [isClosed, receive, roomId, watchRoom]);

  /** Sends one action. If it does not arrive, the next answer shows the room as it really is. */
  const act = async (action: Promise<Room>) => {
    try {
      receive(await action);
    } catch {
      knownVersion.current = 0;
      setIsOffline(true);
    }
  };

  return { receive, act, isClosed, isOffline };
}
