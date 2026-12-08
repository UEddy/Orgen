import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Label, Paper, Stamp, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Round 2 on orgen/v2. Every choice is checked with the same throw, so
// the page can say what the other roads would have done.
const ROADS = [
  { name: "Run for it", votes: "1 vote · won the tie", check: "6 against 6", word: "SUCCESS", color: C.moss, at: 40 },
  { name: "Swing the torch", votes: "1 vote", check: "6 against 7", word: "WOULD FAIL", color: C.madder, at: 170 },
  { name: "Lie flat and wait", votes: "0 votes", check: "no roll needed", word: "WOULD WORK", color: C.inkSoft, at: 215 },
];

export const Roads: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "100px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="The roads not taken"
          title="Same dice, every road."
          sub="After the roll, the page shows what each other choice would have done. Players who voted for a road that would have worked get credit for calling it."
          width={640}
        />
        <div style={{ width: 1000, display: "flex", flexDirection: "column", gap: 26 }}>
          {ROADS.map((r) => (
            <div
              key={r.name}
              style={{
                ...rise(frame, r.at, 18, 40),
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "26px 40px",
                border: `3px solid ${C.ink}`,
                borderRadius: 12,
                background: r.at === 40 ? C.paperDim : "rgba(255,255,255,.35)",
              }}
            >
              <div>
                <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 52, color: C.ink }}>{r.name}</div>
                <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 34, color: C.inkSoft }}>
                  {r.votes} · {r.check}
                </div>
              </div>
              <div style={{ height: 110, display: "flex", alignItems: "center" }}>
                {frame > r.at + 22 ? <Stamp word={r.word} color={r.color} at={r.at + 24} size={0.62} /> : null}
              </div>
            </div>
          ))}
          <div style={{ ...rise(frame, 252), marginTop: 10, fontFamily: F.serif, fontStyle: "italic", fontSize: 38, color: C.ink }}>
            🔮 A hand that keeps calling it earns the title <b style={{ fontFamily: F.display, fontStyle: "normal" }}>Seer</b>.
          </div>
          <div style={{ ...rise(frame, 290), marginTop: 6 }}>
            <Label color={C.inkSoft} style={{ fontSize: 20, marginBottom: 10 }}>
              As the realm prints it
            </Label>
            <Img src={staticFile("shots/el-roads.png")} style={{ width: 1000, opacity: clampI(frame, [290, 310], [0, 1]) }} />
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
