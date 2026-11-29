import type { CSSProperties, ReactNode } from "react";

import type { HomeCopy } from "@/lib/home-copy";

/**
 * Static phone trio from the App Store hero art (Forehead Guess landscape, Forbidden Words,
 * Imposter agent). Pure HTML/CSS, no client JS. Sizes are in `--u` units of an 850-wide canvas,
 * so the whole stage scales with its container.
 */

const INK = "#1A1028";
const CREAM_LINE = "#FFF4DC";

type IconName = "up" | "down" | "x" | "check" | "skip" | "people" | "exit" | "eyeoff";

function Icon({ name, color, size }: { name: IconName; color: string; size: number }) {
  const common = { fill: "none", stroke: color, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, ReactNode> = {
    up: <path {...common} strokeWidth={3} d="M12 19V5M5 12l7-7 7 7" />,
    down: <path {...common} strokeWidth={3} d="M12 5v14M19 12l-7 7-7-7" />,
    x: <path {...common} strokeWidth={3} d="M6 6l12 12M18 6L6 18" />,
    check: <path {...common} strokeWidth={3} d="M5 12.5l4.5 4.5L19 7.5" />,
    skip: <path {...common} strokeWidth={2.4} d="M5 6l8 6-8 6zM13 6l6 6-6 6" />,
    people: (
      <g fill={color}>
        <circle cx="9" cy="8" r="3.4" />
        <circle cx="17" cy="9" r="2.6" />
        <path d="M2.5 19c.6-3.6 3.4-5.5 6.5-5.5s5.9 1.9 6.5 5.5z" />
        <path d="M15.2 13.8c2.9-.4 5.6 1.2 6.3 5.2h-4.6c-.2-2-.8-3.7-1.7-5.2z" />
      </g>
    ),
    exit: <path {...common} strokeWidth={2.2} d="M10 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9" />,
    eyeoff: (
      <g {...common} strokeWidth={2.2}>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <path d="M1 1l22 22" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" style={{ width: u(size), height: u(size) }} className="shrink-0" aria-hidden>
      {paths[name]}
    </svg>
  );
}

function u(n: number) {
  return `calc(var(--u) * ${n})`;
}

function Phone({
  x,
  y,
  w,
  h,
  rot,
  children,
  screen,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  children: ReactNode;
  screen: CSSProperties;
}) {
  return (
    <div
      className="hp-phone"
      style={{
        insetInlineStart: u(x),
        top: u(y),
        width: u(w),
        height: u(h),
        transform: `rotate(${rot}deg)`,
      }}
    >
      <div className="hp-screen" style={screen}>
        {children}
      </div>
    </div>
  );
}

function Chip({ cx, top, rot, children }: { cx: number; top: number; rot: number; children: ReactNode }) {
  return (
    <div
      className="hp-chip home-display"
      style={{ insetInlineStart: u(cx), top: u(top), transform: `translateX(-50%) rotate(${rot}deg)` }}
    >
      {children}
    </div>
  );
}

function AgentTado() {
  return (
    <svg viewBox="-170 -300 1111 1150" width="100%" height="100%" aria-hidden>
      <defs>
        <linearGradient id="hp-brim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B0614" stopOpacity=".6" />
          <stop offset="1" stopColor="#0B0614" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hp-body">
          <rect x="128" y="30" width="460" height="590" rx="60" />
        </clipPath>
      </defs>
      <image href="/images/home/tado.webp" x="-8" y="-8" width="787" height="817" />
      <rect x="128" y="20" width="460" height="215" fill="url(#hp-brim)" clipPath="url(#hp-body)" />
      <g transform="rotate(-8 360 40)">
        <path d="M 160 -30 C 160 -180, 215 -240, 360 -240 C 505 -240, 560 -180, 560 -30 Z" fill="#241536" stroke={CREAM_LINE} strokeWidth="40" strokeLinejoin="round" />
        <path d="M 160 -30 C 160 -180, 215 -240, 360 -240 C 505 -240, 560 -180, 560 -30 Z" fill="#241536" stroke={INK} strokeWidth="18" strokeLinejoin="round" />
        <path d="M 166 -62 L 554 -62 L 556 -6 L 164 -6 Z" fill="#E6D2A8" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path d="M 300 -230 C 330 -192, 390 -192, 420 -230" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M 20 14 C 120 -36, 600 -36, 700 14 C 650 66, 70 66, 20 14 Z" fill="#241536" stroke={CREAM_LINE} strokeWidth="40" strokeLinejoin="round" />
        <path d="M 20 14 C 120 -36, 600 -36, 700 14 C 650 66, 70 66, 20 14 Z" fill="#241536" stroke={INK} strokeWidth="18" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function HomePhones({
  copy,
  modeNames,
}: {
  copy: HomeCopy;
  modeNames: { forbidden: string; imposter: string };
}) {
  const p = copy.phones;
  const roundBtn = (bg: string, border: string, icon: ReactNode) => (
    <div
      className="flex items-center justify-center rounded-full"
      style={{ width: u(58), height: u(58), background: bg, border: `1.5px solid ${border}` }}
    >
      {icon}
    </div>
  );

  return (
    <div className="hp-stage" aria-hidden>
      <div className="hp-canvas">
        {/* Forehead Guess (landscape) */}
        <Phone
          x={20}
          y={10}
          w={610}
          h={290}
          rot={-3}
          screen={{ background: "linear-gradient(160deg,#140B20 0%,#1F1033 40%,#2E1A4A 100%)" }}
        >
          <div className="hp-island" style={{ insetInlineStart: u(12), top: "50%", width: u(26), height: u(84), transform: "translateY(-50%)" }} />
          <div className="absolute flex items-center" style={{ insetInlineStart: u(56), insetInlineEnd: u(30), top: u(18), gap: u(12) }}>
            <div
              className="flex items-center rounded-full font-extrabold whitespace-nowrap text-[#EDE9FE]"
              style={{ gap: u(8), padding: `${u(5)} ${u(14)}`, background: "rgba(200,186,251,.12)", border: "1.5px solid rgba(200,186,251,.25)", fontSize: u(19) }}
            >
              <Icon name="people" color="#C4B5FD" size={20} />
              {p.team}
            </div>
            <div className="mx-auto rounded-full font-extrabold text-white" style={{ padding: `${u(5)} ${u(18)}`, background: "rgba(255,255,255,.12)", fontSize: u(21) }}>
              0:42
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center" style={{ paddingInline: `${u(64)} ${u(20)}` }}>
            <div className="hp-word font-black whitespace-nowrap text-white" style={{ fontSize: u(p.foreheadWord.length > 12 ? 46 : 58), letterSpacing: u(1.5) }}>
              {p.foreheadWord}
            </div>
          </div>
          <div className="absolute" style={{ insetInlineStart: u(52), bottom: u(16) }}>
            {roundBtn("rgba(239,68,68,.16)", "rgba(252,165,165,.3)", <Icon name="up" color="#FECACA" size={24} />)}
          </div>
          <div className="absolute" style={{ insetInlineEnd: u(18), bottom: u(16) }}>
            {roundBtn("rgba(34,197,94,.18)", "rgba(134,239,172,.32)", <Icon name="down" color="#BBF7D0" size={24} />)}
          </div>
        </Phone>
        <Chip cx={325} top={262} rot={-3}>
          {p.forehead}
        </Chip>

        {/* Forbidden Words (portrait) */}
        <Phone
          x={60}
          y={360}
          w={280}
          h={550}
          rot={-5}
          screen={{ background: "linear-gradient(180deg,#1F1033,#2E1A4A)", padding: `${u(52)} ${u(16)} ${u(14)}`, display: "flex", flexDirection: "column" }}
        >
          <div className="hp-island" style={{ left: "50%", top: u(12), width: u(86), height: u(24), transform: "translateX(-50%)" }} />
          <div className="relative flex items-center justify-between" style={{ height: u(34) }}>
            <div className="flex items-center justify-center" style={{ width: u(32), height: u(32), borderRadius: u(9), background: "rgba(255,255,255,.07)", border: "1px solid rgba(196,181,253,.22)" }}>
              <Icon name="exit" color="rgba(237,233,254,.9)" size={18} />
            </div>
            <div className="absolute inset-x-0 text-center font-black text-[#F4ECE0]" style={{ fontSize: u(19) }}>
              {p.team}
            </div>
            <div className="flex items-center justify-center font-black text-white" style={{ width: u(34), height: u(34), borderRadius: u(10), fontSize: u(18), background: "linear-gradient(135deg,rgba(237,233,254,.18),rgba(167,139,250,.16))" }}>
              3
            </div>
          </div>
          <div className="flex items-center" style={{ gap: u(8), margin: `${u(12)} ${u(2)} 0` }}>
            <div className="flex-1 rounded" style={{ height: u(8), background: "rgba(255,255,255,.14)" }}>
              <div className="h-full rounded bg-white" style={{ width: "64%" }} />
            </div>
            <div className="font-extrabold text-[#EDE9FE]" style={{ fontSize: u(14) }}>
              0:42
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center" style={{ padding: `${u(6)} 0` }}>
            <div className="w-full" style={{ background: "#540D2B", borderRadius: u(22), padding: `${u(18)} ${u(14)} ${u(16)}`, boxShadow: "0 18px 30px rgba(0,0,0,.35)" }}>
              <div
                className="overflow-hidden text-center font-black whitespace-nowrap text-[#F4ECE0]"
                style={{ background: "#C73653", borderRadius: u(14), padding: `${u(10)} ${u(6)}`, fontSize: u(p.tabooWord.length > 11 ? 18 : 24), marginBottom: u(12) }}
              >
                {p.tabooWord}
              </div>
              {p.tabooRows.map((row) => (
                <div key={row} className="relative text-center font-bold text-[#F4ECE0]" style={{ background: "#C73653", borderRadius: u(12), padding: `${u(6)} 0`, marginTop: u(9), fontSize: u(18) }}>
                  {row}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-around" style={{ padding: `${u(4)} 0 ${u(26)}` }}>
            {roundBtn("rgba(251,113,133,.26)", "rgba(251,113,133,.42)", <Icon name="x" color="#FECDD3" size={28} />)}
            {roundBtn("rgba(196,181,253,.24)", "rgba(196,181,253,.38)", <Icon name="skip" color="#EDE9FE" size={24} />)}
            {roundBtn("rgba(167,139,250,.3)", "rgba(167,139,250,.5)", <Icon name="check" color="#fff" size={30} />)}
          </div>
        </Phone>
        <Chip cx={205} top={872} rot={-5}>
          {modeNames.forbidden}
        </Chip>

        {/* Imposter (portrait) */}
        <Phone
          x={520}
          y={330}
          w={280}
          h={550}
          rot={5}
          screen={{
            background: "radial-gradient(60% 50% at 50% 38%, rgba(240,98,125,.30), transparent 70%), linear-gradient(180deg,#1A0C26,#120818)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: `${u(56)} ${u(18)} ${u(22)}`,
          }}
        >
          <div className="hp-island" style={{ left: "50%", top: u(12), width: u(86), height: u(24), transform: "translateX(-50%)" }} />
          <div className="flex items-center justify-between self-stretch" style={{ gap: u(8) }}>
            <div className="truncate font-extrabold" style={{ fontSize: u(12), letterSpacing: u(2), color: "rgba(200,186,251,.7)" }}>
              {p.secret}
            </div>
            <div className="font-extrabold whitespace-nowrap" style={{ border: "1.5px solid rgba(240,98,125,.56)", background: "rgba(18,9,32,.82)", borderRadius: u(7), padding: `${u(3)} ${u(8)}`, fontSize: u(11), letterSpacing: u(1.5), color: "#F0627D" }}>
              {p.agent}
            </div>
          </div>
          <div className="w-full" style={{ height: u(280), marginTop: u(4) }}>
            <AgentTado />
          </div>
          <div className="flex items-center font-extrabold" style={{ gap: u(8), marginTop: u(2), fontSize: u(15), letterSpacing: u(2.5), color: "#F0627D" }}>
            <Icon name="eyeoff" color="#F0627D" size={20} />
            {p.youTop}
          </div>
          <div className="font-black whitespace-nowrap" style={{ fontSize: u(p.youBig.length > 9 ? 28 : 38), color: "#F0627D", marginTop: u(2) }}>
            {p.youBig}
          </div>
          <div style={{ width: "70%", height: u(9), borderRadius: u(3), background: "#F0627D", opacity: 0.85, marginTop: u(12) }} />
        </Phone>
        <Chip cx={660} top={842} rot={5}>
          {modeNames.imposter}
        </Chip>

        <span className="hp-spark" style={{ insetInlineStart: u(760), top: u(-10), fontSize: u(46) }}>✦</span>
        <span className="hp-spark" style={{ insetInlineStart: u(430), top: u(350), fontSize: u(34), opacity: 0.5 }}>✦</span>
        <span className="hp-spark" style={{ insetInlineStart: u(-10), top: u(250), fontSize: u(30), opacity: 0.5 }}>✦</span>
      </div>
    </div>
  );
}
