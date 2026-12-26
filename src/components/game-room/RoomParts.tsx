import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Night stage of the app, full screen: title on top, the action under the thumb. */
export function RoomScreen({
  title,
  footer,
  children,
}: {
  title: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header className="flex flex-col items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/tadado-icon-160.png" alt="Tadado" width={40} height={40} className="rounded-xl" />
        <h1 className="text-balance text-center text-[26px] font-black leading-8 tracking-tight">{title}</h1>
      </header>
      <div className="flex flex-1 flex-col gap-4">{children}</div>
      {footer ? <footer className="flex flex-col gap-2.5">{footer}</footer> : null}
    </div>
  );
}

export function Panel({ isAlert = false, className, children }: { isAlert?: boolean; className?: string; children: ReactNode }) {
  return (
    <section
      className={cn(
        "rounded-[26px] p-5",
        isAlert
          ? "bg-[linear-gradient(145deg,#6A1636,#45102A)]"
          : "bg-[linear-gradient(145deg,#4A2482,#3A1C6C_55%,#2A1450)]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold leading-5 text-[#C8BAFB]">{children}</p>;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-balance text-center text-base font-medium leading-6 text-[#C8BAFB]">{children}</p>;
}

export function RoomButton({
  isQuiet = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { isQuiet?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "min-h-14 w-full cursor-pointer rounded-[22px] px-5 text-[17px] font-bold transition active:scale-[0.985] disabled:pointer-events-none disabled:opacity-45",
        isQuiet ? "bg-[#ECE4FA]/10 text-[#F4ECE0]" : "bg-[#F4ECE0] text-[#1B1030]",
        className,
      )}
      {...props}
    />
  );
}

interface RoomInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "className"> {
  label: string;
  onChange: (value: string) => void;
}

export function RoomInput({ label, onChange, ...props }: RoomInputProps) {
  return (
    <input
      onChange={(event) => onChange(event.target.value)}
      placeholder={label}
      aria-label={label}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="go"
      className="h-14 w-full rounded-[22px] border-[1.5px] border-[#C8BAFB]/45 bg-[#0A0516]/45 px-5 text-center text-lg font-bold text-[#F4ECE0] outline-none placeholder:text-base placeholder:font-semibold placeholder:text-[#A994D0] focus:border-[#C8BAFB]"
      {...props}
    />
  );
}

/** Names as soft tiles; dimmed while the room waits for them. */
export function NameTiles({ names }: { names: readonly { id: string; name: string; isDone?: boolean }[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {names.map(({ id, name, isDone = true }) => (
        <li
          key={id}
          className={cn(
            "rounded-full bg-[#ECE4FA]/10 px-4 py-2 text-[15px] font-semibold leading-5 transition-opacity duration-300",
            !isDone && "opacity-45",
          )}
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
