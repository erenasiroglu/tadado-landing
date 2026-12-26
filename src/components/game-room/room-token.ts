import { useSyncExternalStore } from "react";

/**
 * The token of this phone's player, kept per room: a reload, or scanning the code again, comes back
 * as the same player.
 */
const listeners = new Set<() => void>();
/** Private windows may refuse storage; the token then lives as long as the page. */
const memory = new Map<string, string>();

const storageKey = (code: string) => `tadado.room.${code}`;

function read(code: string): string | null {
  try {
    return localStorage.getItem(storageKey(code)) ?? memory.get(code) ?? null;
  } catch {
    return memory.get(code) ?? null;
  }
}

export function saveRoomToken(code: string, token: string | null): void {
  if (token) memory.set(code, token);
  else memory.delete(code);
  try {
    if (token) localStorage.setItem(storageKey(code), token);
    else localStorage.removeItem(storageKey(code));
  } catch {
    // `memory` has it.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useRoomToken(code: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => read(code),
    () => null,
  );
}
