"use client";

import { useCallback, useMemo, useState } from "react";

import { TrackedOutboundLink } from "@/components/analytics/TrackedOutboundLink";
import { StoreBrandIcon } from "@/components/icons/StoreBrandIcon";
import { RoomGame } from "@/components/imposter-room/RoomGame";
import { Note, RoomButton, RoomInput, RoomScreen } from "@/components/imposter-room/RoomParts";
import { saveRoomToken, useRoomToken } from "@/components/imposter-room/room-token";
import type { Locale } from "@/lib/i18n";
import { getImposterRoomLanguage, joinImposterRoom } from "@/lib/imposter-room";
import {
  createTranslate,
  type ImposterRoomCopy,
  type Translate,
} from "@/lib/imposter-room/translate";
import { getAppStoreUrl, getPlayStoreUrl } from "@/lib/store-links";

const NAME_MAX_LENGTH = 16;

interface ImposterRoomProps {
  code: string;
  isOpen: boolean;
  /** Language of the words, so of the page too. */
  language: string;
  copy: ImposterRoomCopy;
  /** Site locale: picks the store page. */
  locale: Locale;
}

/** Joins a game of Imposter that a friend hosts in the app. Nothing to install, no account. */
export function ImposterRoom({ code, isOpen, language, copy, locale }: ImposterRoomProps) {
  const t = useMemo(() => createTranslate(copy, language), [copy, language]);
  const token = useRoomToken(code);
  const [isClosed, setIsClosed] = useState(!isOpen);

  /** The host closed the room, or only removed this player: then they may come back. */
  const handleGone = useCallback(async () => {
    const roomLanguage = await getImposterRoomLanguage(code).catch(() => null);
    setIsClosed(roomLanguage === null);
    saveRoomToken(code, null);
  }, [code]);

  const storeLinks = <StoreLinks label={t("join_own_game")} locale={locale} />;

  if (isClosed) {
    return (
      <RoomScreen title={t("join_missing_title")} footer={storeLinks}>
        <Note>{t("join_missing_body")}</Note>
      </RoomScreen>
    );
  }
  if (!token) return <JoinForm code={code} t={t} onClosed={() => setIsClosed(true)} />;
  return (
    <RoomGame token={token} language={language} t={t} onGone={handleGone} storeLinks={storeLinks} />
  );
}

function JoinForm({ code, t, onClosed }: { code: string; t: Translate; onClosed: () => void }) {
  const [name, setName] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const join = async () => {
    if (!name.trim() || isJoining) return;
    setIsJoining(true);
    setProblem(null);
    try {
      saveRoomToken(code, await joinImposterRoom(code, name.trim()));
    } catch (error) {
      const reason = error instanceof Error ? error.message : "";
      if (reason === "room_closed") onClosed();
      else setProblem(t(reason === "room_full" ? "join_full" : "join_reconnecting"));
      setIsJoining(false);
    }
  };

  return (
    <RoomScreen title={t("join_title")}>
      <Note>{t("setup_intro")}</Note>
      {/* Right under the title, so the button stays above the keyboard. */}
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void join();
        }}
      >
        <RoomInput
          label={t("room_your_name")}
          value={name}
          onChange={setName}
          maxLength={NAME_MAX_LENGTH}
          autoComplete="given-name"
          autoCapitalize="words"
        />
        <RoomButton type="submit" disabled={!name.trim() || isJoining}>
          {t("join")}
        </RoomButton>
      </form>
      {problem ? <Note>{problem}</Note> : null}
    </RoomScreen>
  );
}

function StoreLinks({ label, locale }: { label: string; locale: Locale }) {
  const stores = [
    { platform: "ios", name: "App Store", href: getAppStoreUrl(locale) },
    { platform: "android", name: "Google Play", href: getPlayStoreUrl(locale) },
  ] as const;
  return (
    <div className="flex flex-col gap-3">
      <Note>{label}</Note>
      <div className="grid grid-cols-2 gap-3">
        {stores.map(({ platform, name, href }) => (
          <TrackedOutboundLink
            key={platform}
            href={href}
            locale={locale}
            downloadPlatform={platform}
            downloadSource="imposter_room"
            className="flex min-h-14 items-center justify-center gap-2 rounded-[22px] bg-[#F4ECE0] text-base font-bold text-[#1B1030]"
          >
            <StoreBrandIcon platform={platform} className="size-5" />
            {name}
          </TrackedOutboundLink>
        ))}
      </div>
    </div>
  );
}
