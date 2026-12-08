import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Label, Paper, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Chalk tally marks: groups of four strokes and a slash.
const Tally: React.FC<{ n: number; start: number; color: string }> = ({ n, start, color }) => {
  const frame = useCurrentFrame();
  const marks = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5);
    const k = i % 5;
    const x0 = g * 120;
    const p = clampI(frame, [start + i * 4, start + i * 4 + 6], [0, 1]);
    marks.push(
      k < 4 ? (
        <line key={i} x1={x0 + 14 + k * 22} y1={10} x2={x0 + 14 + k * 22} y2={10 + 90 * p} stroke={color} strokeWidth="7" strokeLinecap="round" />
      ) : (
        <line key={i} x1={x0} y1={84} x2={x0 + (104 * p)} y2={84 - 64 * p} stroke={color} strokeWidth="7" strokeLinecap="round" />
      ),
    );
  }
  return (
    <svg width="380" height="110">
      {marks}
    </svg>
  );
};

const Card: React.FC<{ title: string; children: React.ReactNode; start: number; tint?: string }> = ({ title, children, start, tint }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...rise(frame, start, 18, 30), width: 400, minHeight: 330, background: tint ?? C.slate, borderRadius: 14, border: `9px solid #6B4A2E`, padding: "26px 30px", color: C.chalk }}>
      <Label color="#C9D2CB" style={{ fontSize: 22, letterSpacing: 5 }}>
        {title}
      </Label>
      <div style={{ marginTop: 16 }}>{children}</div>
    </div>
  );
};

export const Omen: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", justifyContent: "center" }}>
        <TitleBlock label="The Omen" title="Come back, and the hero gets luckier." width={1500} />
        <div style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 70 }}>
          <Card title="Yesterday" start={24}>
            <Tally n={10} start={34} color={C.chalk} />
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 38, marginTop: 8 }}>10 hands played</div>
          </Card>
          <div style={{ fontFamily: F.display, fontSize: 90, color: C.brass, ...rise(frame, 70) }}>→</div>
          <Card title="Today" start={74}>
            <Tally n={6} start={84} color={C.glow} />
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 38, marginTop: 8 }}>6 came back · 60%</div>
          </Card>
          <div style={{ fontFamily: F.display, fontSize: 90, color: C.brass, ...rise(frame, 116) }}>→</div>
          <Card title="Tomorrow" start={120} tint="#34503C">
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 120, lineHeight: 1 }}>+1</div>
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 38, marginTop: 12 }}>on every roll</div>
          </Card>
        </div>
        <div style={{ ...rise(frame, 150), marginTop: 50, fontFamily: F.serif, fontStyle: "italic", fontSize: 44, color: C.inkSoft }}>
          Half or more come back: <b style={{ color: C.moss, fontStyle: "normal" }}>+1</b>. Under a fifth: <b style={{ color: C.madder, fontStyle: "normal" }}>−1</b>. Coming back is part of the game.
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
