import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Paper, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// One shot of screen footage: a file in public/footage, where to start in it
// (seconds), how long to show it (seconds) and the caption under the screen.
export type Shot = { src: string; from: number; dur: number; caption: string; zoom?: number; ox?: number; oy?: number };

const LEAD = 18; // frames before the first shot appears

export const footageLength = (shots: Shot[], fps = 30, tail = 20) =>
  LEAD + shots.reduce((a, s) => a + Math.round(s.dur * fps), 0) + tail;

// A screen recording of the live game, shown in a browser-like frame next to
// a headline. Every shot is real footage of the Onyx testnet.
export const FootageScene: React.FC<{ label: string; title: string; sub: string; shots: Shot[] }> = ({ label, title, sub, shots }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 1180;
  const H = Math.round((W * 864) / 1536);
  let at = LEAD;
  const placed = shots.map((s) => {
    const start = at;
    const len = Math.round(s.dur * fps);
    at += len;
    return { ...s, start, len };
  });
  const current = placed.find((s) => frame >= s.start && frame < s.start + s.len) ?? placed[placed.length - 1];
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "0 90px", flexDirection: "row", alignItems: "center", gap: 60 }}>
        <TitleBlock label={label} title={title} sub={sub} width={520} />
        <div style={{ width: W, opacity: clampI(frame, [4, 18], [0, 1]), translate: `0px ${clampI(frame, [4, 22], [50, 0])}px` }}>
          <div style={{ width: W, height: H, borderRadius: 14, overflow: "hidden", border: `3px solid ${C.ink}`, boxShadow: "0 30px 70px rgba(42,36,32,.35)", background: "#111", position: "relative" }}>
            {placed.map((s) => (
              <Sequence key={s.src + s.start} from={s.start} durationInFrames={s.len} layout="none">
                <AbsoluteFill style={{ transform: `scale(${s.zoom ?? 1})`, transformOrigin: `${(s.ox ?? 0.5) * 100}% ${(s.oy ?? 0.5) * 100}%` }}>
                  <Video src={staticFile(`footage/${s.src}`)} trimBefore={Math.round(s.from * fps)} muted style={{ width: W, height: H, objectFit: "cover" }} />
                </AbsoluteFill>
              </Sequence>
            ))}
            <div style={{ position: "absolute", top: 14, right: 14, background: C.madder, color: "white", fontFamily: F.sans, fontWeight: 700, fontSize: 18, letterSpacing: 2, padding: "6px 12px", borderRadius: 6 }}>
              LIVE ON ONYX · REAL FOOTAGE
            </div>
          </div>
          <div key={current.caption} style={{ marginTop: 26, fontFamily: F.serif, fontStyle: "italic", fontSize: 40, color: C.ink, ...rise(frame, current.start, 8, 14) }}>
            {current.caption}
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
