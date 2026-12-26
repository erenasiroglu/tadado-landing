import { useCallback, useEffect, useRef, useState } from "react";

import { getImposterRoom, type ImposterRoom } from "@/lib/imposter-room";

const POLL_MS = 1500;
/** Nothing but the clock moves while the group talks. */
const POLL_WHILE_TALKING_MS = 3000;
const CLOCK_TICK_MS = 250;

/** Keeps this phone in step with the room by asking for changes; sleeps while the page is hidden. */
export function useRoom(token: string, onGone: () => void) {
  const [room, setRoom] = useState<ImposterRoom | null>(null);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const versionRef = useRef(0);
  const interval = room?.phase === "discuss" ? POLL_WHILE_TALKING_MS : POLL_MS;

  const refresh = useCallback(async () => {
    try {
      const next = await getImposterRoom(token, versionRef.current);
      setIsOffline(false);
      if (!next) {
        onGone();
        return;
      }
      // Answers can overtake each other: an older one is dropped.
      if (!("phase" in next) || next.version <= versionRef.current) return;
      versionRef.current = next.version;
      setRoom(next);
      setEndsAt(next.secondsLeft === null ? null : Date.now() + next.secondsLeft * 1000);
    } catch {
      setIsOffline(true);
    }
  }, [onGone, token]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let isActive = true;
    const poll = async () => {
      if (document.visibilityState === "visible") await refresh();
      clearTimeout(timer);
      if (isActive) timer = setTimeout(poll, interval);
    };
    void poll();
    document.addEventListener("visibilitychange", poll);
    return () => {
      isActive = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [interval, refresh]);

  /** Sends one action and shows its effect at once. */
  const act = useCallback(
    async (action: Promise<void>) => {
      await action.catch(() => setIsOffline(true));
      await refresh();
    },
    [refresh],
  );

  return { room, secondsLeft: useSecondsLeft(endsAt), isOffline, act };
}

function useSecondsLeft(endsAt: number | null): number {
  const [secondsLeft, setSecondsLeft] = useState(0);
  useEffect(() => {
    if (endsAt === null) return;
    const tick = () => setSecondsLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, CLOCK_TICK_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [endsAt]);
  return secondsLeft;
}

/** The screen stays on while the page is open: a phone that locks itself misses its turn. */
export function useWakeLock() {
  useEffect(() => {
    let lock: WakeLockSentinel | undefined;
    const request = async () => {
      if (document.visibilityState !== "visible") return;
      lock = await navigator.wakeLock?.request("screen").catch(() => undefined);
    };
    void request();
    document.addEventListener("visibilitychange", request);
    return () => {
      document.removeEventListener("visibilitychange", request);
      void lock?.release();
    };
  }, []);
}
