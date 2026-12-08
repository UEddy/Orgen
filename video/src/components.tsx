import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, F, clampI, rise } from "./theme";

// Parchment page with a soft vignette and a hand-inked double frame.
export const Paper: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <AbsoluteFill
    style={{
      backgroundColor: dark ? C.slate : C.paper,
      backgroundImage: dark
        ? "radial-gradient(ellipse at 50% 40%, #3A4842 0%, #26302C 75%)"
        : "radial-gradient(ellipse at 50% 45%, #F8F2E6 0%, #F1E7D4 60%, #E4D5BA 100%)",
    }}
  >
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
      <rect x="28" y="28" width="1864" height="1024" rx="6" fill="none" stroke={dark ? C.chalk : C.ink} strokeOpacity={dark ? 0.35 : 0.85} strokeWidth="3" />
      <rect x="40" y="40" width="1840" height="1000" rx="4" fill="none" stroke={dark ? C.chalk : C.ink} strokeOpacity={0.3} strokeWidth="1.2" />
      {[
        [40, 40],
        [1880, 40],
        [40, 1040],
        [1880, 1040],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 9} l9 9 l-9 9 l-9 -9 Z`} fill={C.madder} />
      ))}
    </svg>
    {children}
  </AbsoluteFill>
);

// Small spaced capitals, like the realm's labels.
export const Label: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color, style }) => (
  <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: color ?? C.madder, ...style }}>
    {children}
  </div>
);

export const Headline: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; color?: string }> = ({ children, style, color }) => (
  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 92, lineHeight: 1.05, color: color ?? C.ink, ...style }}>{children}</div>
);

export const Sub: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; color?: string }> = ({ children, style, color }) => (
  <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 50, lineHeight: 1.25, color: color ?? C.inkSoft, ...style }}>{children}</div>
);

// A hand-inked underline that draws itself.
export const InkRule: React.FC<{ start: number; width: number; color?: string }> = ({ start, width, color }) => {
  const frame = useCurrentFrame();
  const p = clampI(frame, [start, start + 20], [0, 1]);
  return (
    <svg width={width} height="16" style={{ display: "block" }}>
      <path d={`M4 9 Q${width / 2} 4 ${width - 4} 8`} fill="none" stroke={color ?? C.madder} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
    </svg>
  );
};

// The Orgen lantern. `lit` goes from 0 (dark) to 1 (burning).
export const Lantern: React.FC<{ size: number; lit: number }> = ({ size, lit }) => {
  const frame = useCurrentFrame();
  const flicker = 1 + 0.06 * Math.sin(frame / 2.3) + 0.04 * Math.sin(frame / 1.3);
  const rays = [155, 185, 215, 325, 355, 25];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <circle cx="50" cy="54" r={44 * (0.6 + 0.4 * lit)} fill={C.glow} opacity={0.28 * lit} />
      <circle cx="50" cy="54" r={30 * (0.6 + 0.4 * lit) * flicker} fill={C.glow} opacity={0.38 * lit} />
      {rays.map((d, i) => {
        const r = (d * Math.PI) / 180;
        const p = Math.max(0, Math.min(1, lit * 1.6 - i * 0.08));
        return (
          <line key={d} x1={50 + 36 * Math.cos(r)} y1={54 + 36 * Math.sin(r)} x2={50 + (36 + 10 * p) * Math.cos(r)} y2={54 + (36 + 10 * p) * Math.sin(r)} stroke={C.brass} strokeWidth="3" strokeLinecap="round" opacity={p} />
        );
      })}
      <g strokeLinejoin="round" strokeLinecap="round">
        <circle cx="50" cy="10" r="5" fill="none" stroke={C.ink} strokeWidth="3" />
        <path d="M35 27 L50 15 L65 27 Z" fill={C.brass} stroke={C.ink} strokeWidth="2.6" />
        <rect x="31" y="26" width="38" height="6" rx="2" fill={C.brass} stroke={C.ink} strokeWidth="2.6" />
        <rect x="35" y="32" width="30" height="40" rx="3" fill={lit > 0.05 ? "#FBEBC0" : "#D9CDB6"} stroke={C.ink} strokeWidth="2.6" />
        <g style={{ transformOrigin: "50px 65px", scale: `${lit * flicker}` }}>
          <path d="M50 41 C57 50 58 57 50 65 C42 57 43 50 50 41 Z" fill={C.flame} stroke={C.madder} strokeWidth="1.6" />
          <path d="M50 52 C53 56 53 59 50 62 C47 59 47 56 50 52 Z" fill="#F7D36B" />
        </g>
        <line x1="43" y1="32" x2="43" y2="72" stroke={C.ink} strokeWidth="1.4" />
        <line x1="57" y1="32" x2="57" y2="72" stroke={C.ink} strokeWidth="1.4" />
        <rect x="31" y="72" width="38" height="7" rx="2" fill={C.brass} stroke={C.ink} strokeWidth="2.6" />
        <rect x="37" y="79" width="26" height="5" rx="1" fill={C.ink} />
      </g>
    </svg>
  );
};

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

// A pip die that tumbles until `land`, then shows `value`.
export const Die: React.FC<{ value: number; size: number; start: number; land: number; seed: number }> = ({ value, size, start, land, seed }) => {
  const frame = useCurrentFrame();
  const rolling = frame < land;
  const face = rolling ? 1 + (Math.floor((frame + seed * 7) / 3) * 5 + seed) % 6 : value;
  const t = clampI(frame, [start, land], [0, 1]);
  const bounce = rolling ? -Math.abs(Math.sin(t * Math.PI * 3)) * 90 * (1 - t) : 0;
  const settle = clampI(frame, [land, land + 10], [1.15, 1]);
  return (
    <div
      style={{
        width: size,
        height: size,
        translate: `${(1 - t) * -500}px ${bounce}px`,
        rotate: `${rolling ? (1 - t) * 720 + seed * 40 : 0}deg`,
        scale: `${rolling ? 1 : settle}`,
        opacity: clampI(frame, [start, start + 6], [0, 1]),
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        <rect x="5" y="5" width="90" height="90" rx="16" fill="#FFFDF7" stroke={C.ink} strokeWidth="4" />
        <rect x="9" y="9" width="82" height="82" rx="13" fill="none" stroke={C.ink} strokeOpacity=".25" strokeWidth="1.5" />
        {PIPS[face].map(([x, y], i) => (
          <circle key={i} cx={50 + x * 24} cy={50 + y * 24} r="9" fill={C.ink} />
        ))}
      </svg>
    </div>
  );
};

// A rotated ink stamp that slams down at `at`.
export const Stamp: React.FC<{ word: string; color: string; at: number; size?: number }> = ({ word, color, at, size = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-block",
        padding: `${14 * size}px ${34 * size}px`,
        border: `${6 * size}px solid ${color}`,
        outline: `${2 * size}px solid ${color}`,
        outlineOffset: `-${14 * size}px`,
        borderRadius: 10,
        color,
        fontFamily: F.sans,
        fontWeight: 800,
        fontSize: 58 * size,
        letterSpacing: 10 * size,
        rotate: "-8deg",
        opacity: clampI(frame, [at, at + 4], [0, 1]),
        scale: `${clampI(frame, [at, at + 8], [1.8, 1])}`,
      }}
    >
      {word}
    </div>
  );
};

// Text that types itself from `start` at `cps` characters per second.
export const Typed: React.FC<{ text: string; start: number; cps?: number; style?: React.CSSProperties; cursor?: boolean }> = ({ text, start, cps = 40, style, cursor }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.floor(((frame - start) / 30) * cps));
  const shown = text.slice(0, n);
  const blink = cursor && n < text.length + 20 && Math.floor(frame / 8) % 2 === 0;
  return (
    <span style={{ whiteSpace: "pre-wrap", wordBreak: "break-all", ...style }}>
      {shown}
      {blink ? "▌" : ""}
    </span>
  );
};

// A chalk-slate terminal.
export const Terminal: React.FC<{ children: React.ReactNode; title: string; style?: React.CSSProperties }> = ({ children, title, style }) => (
  <div style={{ background: C.slate, borderRadius: 14, border: `10px solid #6B4A2E`, boxShadow: "0 24px 60px rgba(42,36,32,.35)", overflow: "hidden", ...style }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 22px", background: "#26302C" }}>
      {[C.madder, C.brass, C.moss].map((c) => (
        <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
      ))}
      <div style={{ marginLeft: 14, fontFamily: F.mono, fontSize: 22, color: "#A9B3AC" }}>{title}</div>
    </div>
    <div style={{ padding: "26px 32px", fontFamily: F.mono, fontSize: 30, lineHeight: 1.5, color: C.chalk }}>{children}</div>
  </div>
);

// A plain browser window showing a page screenshot, scrolled by `scroll` px.
export const Browser: React.FC<{ src: string; url: string; width: number; height: number; scroll: number; imgWidth: number }> = ({ src, url, width, height, scroll, imgWidth }) => (
  <div style={{ width, height, borderRadius: 14, overflow: "hidden", background: "white", boxShadow: "0 30px 70px rgba(42,36,32,.35)", border: `2px solid ${C.ink}` }}>
    <div style={{ height: 58, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", background: "#EDE6D8", borderBottom: `2px solid ${C.ink}` }}>
      {[C.madder, C.brass, C.moss].map((c) => (
        <div key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c }} />
      ))}
      <div style={{ marginLeft: 16, flex: 1, height: 36, borderRadius: 18, background: "white", display: "flex", alignItems: "center", padding: "0 18px", fontFamily: F.sans, fontSize: 21, color: C.inkSoft }}>{url}</div>
    </div>
    <div style={{ height: height - 58, overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: imgWidth, translate: `0px ${-scroll}px` }} />
    </div>
  </div>
);

// A headline block used by most scenes: label, headline, ink rule, sub.
export const TitleBlock: React.FC<{ label: string; title: React.ReactNode; sub?: React.ReactNode; start?: number; width?: number }> = ({ label, title, sub, start = 0, width = 820 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width }}>
      <div style={rise(frame, start)}>
        <Label>{label}</Label>
      </div>
      <div style={{ ...rise(frame, start + 6), marginTop: 18 }}>
        <Headline>{title}</Headline>
      </div>
      <div style={{ marginTop: 18 }}>
        <InkRule start={start + 16} width={Math.min(width, 520)} />
      </div>
      {sub ? (
        <div style={{ ...rise(frame, start + 22), marginTop: 26 }}>
          <Sub>{sub}</Sub>
        </div>
      ) : null}
    </div>
  );
};
