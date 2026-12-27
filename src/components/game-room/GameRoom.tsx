"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState, type ReactNode } from "react";

import { TrackedOutboundLink } from "@/components/analytics/TrackedOutboundLink";
import { AppInvite, type Phone } from "@/components/game-room/AppInvite";
import { Note, RoomButton, RoomInput, RoomScreen } from "@/components/game-room/RoomParts";
import { saveRoomToken, useRoomToken } from "@/components/game-room/room-token";
import { StoreBrandIcon } from "@/components/icons/StoreBrandIcon";
import type { DownloadSource } from "@/lib/analytics-events";
import { joinAuctionRoom } from "@/lib/auction-room";
import { getGameRoom, type GameRoom as Room } from "@/lib/game-room";
import { createTranslate, type RoomCopy, type Translate } from "@/lib/game-room/translate";
import type { Locale } from "@/lib/i18n";
import { joinImposterRoom } from "@/lib/imposter-room";
import { joinLetterRoom } from "@/lib/letter-room";
import { getAppStoreUrl, getPlayStoreUrl } from "@/lib/store-links";

type RoomGameName = Room["game"];

/** What every game gets to know about the phone it runs on. */
export interface RoomGameProps {
  token: string;
  language: string;
  t: Translate;
  /** The room is closed, or this player is no longer in it. */
  onGone: () => void;
  /** Under the result: where to get the app. */
  storeLinks: ReactNode;
}

const DOWNLOAD_SOURCES: Record<RoomGameName, DownloadSource> = {
  imposter: "imposter_room",
  auction: "auction_room",
  letters: "letter_room",
};

/** Each game loads only its own code. Names are as long as the app allows them. */
const GAMES = {
  imposter: {
    Game: dynamic(() =>
      import("@/components/imposter-room/ImposterGame").then(({ ImposterGame }) => ImposterGame),
    ),
    join: joinImposterRoom,
    nameMaxLength: 16,
    picture: null,
  },
  auction: {
    Game: dynamic(() =>
      import("@/components/auction-room/AuctionGame").then(({ AuctionGame }) => AuctionGame),
    ),
    join: joinAuctionRoom,
    nameMaxLength: 14,
    picture: "/images/auction/bidder.webp",
  },
  letters: {
    Game: dynamic(() =>
      import("@/components/letter-room/LetterGame").then(({ LetterGame }) => LetterGame),
    ),
    join: joinLetterRoom,
    nameMaxLength: 14,
    picture: "/images/auction/bidder.webp",
  },
} as const;

interface GameRoomProps {
  code: string;
  /** Null when there is no such room, or not any more. */
  room: Room | null;
  copy: RoomCopy;
  /** Site locale: picks the store page. */
  locale: Locale;
  /** Null on a computer, where there is no app to open. */
  phone: Phone | null;
}

/** Joins a game that a friend hosts in the app: in the app too, or right here without it. */
export function GameRoom({ code, room, copy, locale, phone }: GameRoomProps) {
  const language = room?.language ?? locale;
  const t = useMemo(() => createTranslate(copy, language), [copy, language]);
  const token = useRoomToken(code);
  const [isClosed, setIsClosed] = useState(room === null);
  const [staysInBrowser, setStaysInBrowser] = useState(phone === null);

  /** The host closed the room, or only removed this player: then they may come back. */
  const handleGone = useCallback(async () => {
    const stillOpen = await getGameRoom(code).catch(() => null);
    setIsClosed(stillOpen === null);
    saveRoomToken(code, null);
  }, [code]);

  const downloadSource = DOWNLOAD_SOURCES[room?.game ?? "imposter"];
  const storeLinks = (
    <StoreLinks
      label={t("join_own_game")}
      locale={locale}
      downloadSource={downloadSource}
    />
  );

  if (isClosed || !room) {
    return (
      <RoomScreen title={t("join_missing_title")} footer={storeLinks}>
        <Note>{t("join_missing_body")}</Note>
      </RoomScreen>
    );
  }
  if (!token && phone && !staysInBrowser) {
    return (
      <AppInvite
        code={code}
        phone={phone}
        locale={locale}
        downloadSource={downloadSource}
        t={t}
        onSkip={() => setStaysInBrowser(true)}
      />
    );
  }
  if (!token) {
    return <JoinForm code={code} game={room.game} t={t} onClosed={() => setIsClosed(true)} />;
  }
  const { Game } = GAMES[room.game];
  return (
    <Game token={token} language={language} t={t} onGone={handleGone} storeLinks={storeLinks} />
  );
}

interface JoinFormProps {
  code: string;
  game: RoomGameName;
  t: Translate;
  onClosed: () => void;
}

function JoinForm({ code, game, t, onClosed }: JoinFormProps) {
  const { join: joinRoom, nameMaxLength, picture } = GAMES[game];
  const [name, setName] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const join = async () => {
    if (!name.trim() || isJoining) return;
    setIsJoining(true);
    setProblem(null);
    try {
      saveRoomToken(code, await joinRoom(code, name.trim()));
    } catch (error) {
      const reason = error instanceof Error ? error.message : "";
      if (reason === "room_closed") onClosed();
      else setProblem(t(reason === "room_full" ? "join_full" : "join_reconnecting"));
      setIsJoining(false);
    }
  };

  return (
    <RoomScreen title={picture ? t("mode_name") : t("join_title")}>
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
          maxLength={nameMaxLength}
          autoComplete="given-name"
          autoCapitalize="words"
        />
        <RoomButton type="submit" disabled={!name.trim() || isJoining}>
          {t("join")}
        </RoomButton>
      </form>
      {problem ? <Note>{problem}</Note> : null}
      {picture ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={picture} alt="" className="mx-auto mt-auto w-64" />
      ) : null}
    </RoomScreen>
  );
}

interface StoreLinksProps {
  label: string;
  locale: Locale;
  downloadSource: DownloadSource;
}

function StoreLinks({ label, locale, downloadSource }: StoreLinksProps) {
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
            downloadSource={downloadSource}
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
