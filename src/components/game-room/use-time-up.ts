import { useEffect, useEffectEvent } from "react";

/** An answer may still be on its way when the time is up; the room waits for it, too. */
const SETTLE_AFTER_MS = 200;
const SETTLE_AGAIN_MS = 500;

/** The time is up: tells the room so until it has gone on. */
export function useTimeUp(isRunning: boolean, closesAt: number, onTimeUp: () => void) {
  const tell = useEffectEvent(onTimeUp);
  useEffect(() => {
    if (!isRunning) return;
    let timer = setTimeout(function settle() {
      tell();
      timer = setTimeout(settle, SETTLE_AGAIN_MS);
    }, closesAt - Date.now() + SETTLE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [closesAt, isRunning]);
}
