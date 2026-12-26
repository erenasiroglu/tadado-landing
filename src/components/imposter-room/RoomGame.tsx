"use client";

import { useState } from "react";

import { RoleCard } from "@/components/imposter-room/RoleCard";
import {
  Kicker,
  NameTiles,
  Note,
  Panel,
  RoomButton,
  RoomInput,
  RoomScreen,
} from "@/components/imposter-room/RoomParts";
import { useRoom, useWakeLock } from "@/components/imposter-room/use-room";
import { guessWord, markCardSeen, voteFor } from "@/lib/imposter-room";
import type { Translate } from "@/lib/imposter-room/translate";
import { cn } from "@/lib/utils";

const GUESS_MAX_LENGTH = 40;

interface RoomGameProps {
  token: string;
  language: string;
  t: Translate;
  onGone: () => void;
  /** Under the result: where to get the app. */
  storeLinks: React.ReactNode;
}

/** One player's phone, from the lobby to the result. The host leads the game in the app. */
export function RoomGame({ token, language, t, onGone, storeLinks }: RoomGameProps) {
  const { room, secondsLeft, isOffline, act } = useRoom(token, onGone);
  const [guess, setGuess] = useState("");
  useWakeLock();

  if (!room) return <RoomScreen title={t("mode_name")}>{null}</RoomScreen>;

  const { me, phase, players } = room;
  const playing = players.filter((player) => player.isPlaying);
  const nameOf = (id: string | null) => players.find((player) => player.id === id)?.name ?? "";
  const connection = isOffline ? <Note>{t("join_reconnecting")}</Note> : null;

  if (phase === "lobby" || (!me.isPlaying && phase !== "result")) {
    return (
      <RoomScreen title={t("mode_name")} footer={connection}>
        <div className="flex min-h-72 flex-1 items-center justify-center rounded-[28px] border-2 border-dashed border-[#C8BAFB]/30 px-8">
          <Note>{t(phase === "lobby" ? "join_waiting" : "join_late")}</Note>
        </div>
        <NameTiles names={players} />
      </RoomScreen>
    );
  }

  if (phase === "reveal") {
    const seen = playing.filter((player) => player.hasSeen);
    const hasSeen = seen.some((player) => player.id === me.id);
    return (
      <RoomScreen title={t("room_look_title")} footer={connection}>
        <RoleCard
          me={me}
          language={language}
          t={t}
          onCovered={hasSeen ? undefined : () => void act(markCardSeen(token))}
        />
        <Note>{t("room_seen", { done: seen.length, total: playing.length })}</Note>
        <NameTiles names={playing.map(({ id, name, hasSeen: isDone }) => ({ id, name, isDone }))} />
      </RoomScreen>
    );
  }

  if (phase === "discuss") {
    const clock = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
    const isLastSeconds = secondsLeft <= 30;
    return (
      <RoomScreen title={t("discuss_title")} footer={connection}>
        {room.discussionSeconds > 0 ? (
          <Panel isAlert={isLastSeconds} className="flex flex-col items-center gap-1">
            <Kicker>{t(secondsLeft === 0 ? "time_up" : "time_left")}</Kicker>
            <p className="text-6xl font-black tabular-nums leading-tight">{clock}</p>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#ECE4FA]/15">
              <div
                className={cn(
                  "h-full origin-left rounded-full transition-transform duration-1000 ease-linear rtl:origin-right",
                  isLastSeconds
                    ? "bg-[linear-gradient(90deg,#C73653,#FF8B76,#F4ECE0)]"
                    : "bg-[linear-gradient(90deg,#7A4AE0,#C8BAFB,#F4ECE0)]",
                )}
                style={{ transform: `scaleX(${secondsLeft / room.discussionSeconds})` }}
              />
            </div>
          </Panel>
        ) : null}
        <Panel className="flex flex-col items-center gap-0.5">
          <Kicker>{t("starts")}</Kicker>
          <p className="text-2xl font-black leading-9">{nameOf(room.starterId)}</p>
        </Panel>
        <RoleCard me={me} language={language} t={t} isCompact />
      </RoomScreen>
    );
  }

  if (phase === "vote") {
    const votes = playing.filter((player) => player.hasVoted).length;
    return (
      <RoomScreen title={t("vote_title")} footer={connection}>
        <Note>{t("room_voted", { done: votes, total: playing.length })}</Note>
        <div className="grid grid-cols-2 gap-3">
          {playing
            .filter((player) => player.id !== me.id)
            .map(({ id, name }) => (
              <RoomButton
                key={id}
                isQuiet={me.voteFor !== id}
                aria-pressed={me.voteFor === id}
                onClick={() => void act(voteFor(token, id))}
                className="min-h-20 break-words text-lg"
              >
                {name}
              </RoomButton>
            ))}
        </div>
      </RoomScreen>
    );
  }

  if (phase === "guess") {
    const isMyGuess = room.accusedId === me.id;
    const send = (word: string) => void act(guessWord(token, word, language));
    return (
      <RoomScreen title={t("caught_title")} footer={connection}>
        <Panel isAlert className="flex flex-col items-center gap-2">
          <p className="text-2xl font-black leading-9">{nameOf(room.accusedId)}</p>
          <p className="text-balance text-center text-base font-medium leading-6">
            {isMyGuess
              ? t("last_chance_type", { count: 1 })
              : t("room_guessing", { name: nameOf(room.accusedId) })}
          </p>
        </Panel>
        {isMyGuess ? (
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (guess.trim()) send(guess.trim());
            }}
          >
            <RoomInput
              label={t("guess_placeholder")}
              value={guess}
              onChange={setGuess}
              maxLength={GUESS_MAX_LENGTH}
            />
            <RoomButton type="submit" disabled={!guess.trim()}>
              {t("guess_submit")}
            </RoomButton>
            <RoomButton isQuiet onClick={() => send("")}>
              {t("guess_give_up")}
            </RoomButton>
          </form>
        ) : null}
      </RoomScreen>
    );
  }

  if (!room.result) return null;
  const { winner, word, guess: finalGuess, imposterIds } = room.result;
  const count = imposterIds.length;
  return (
    <RoomScreen
      title={t(winner === "crew" ? "crew_wins" : "imposter_wins", { count })}
      footer={
        <>
          {storeLinks}
          {connection}
        </>
      }
    >
      <Note>
        {room.accusedId ? t("room_most_votes", { name: nameOf(room.accusedId) }) : t("room_tie")}
      </Note>
      <Panel className="flex flex-col items-center gap-5 py-7 text-center">
        <div>
          <Kicker>{t("secret_word")}</Kicker>
          <p className="break-words text-4xl font-black leading-tight">
            {word.toLocaleUpperCase(language)}
          </p>
        </div>
        <div>
          <Kicker>{t("was", { count })}</Kicker>
          <p className="text-2xl font-black leading-9">{imposterIds.map(nameOf).join(", ")}</p>
        </div>
        {finalGuess ? (
          <div>
            <Kicker>{t("guess_label")}</Kicker>
            <p className="text-xl font-extrabold leading-8">{finalGuess.toLocaleUpperCase(language)}</p>
          </div>
        ) : null}
      </Panel>
      <Note>{t("join_next_round")}</Note>
    </RoomScreen>
  );
}
