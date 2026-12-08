import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Label, Paper, TitleBlock } from "../components";
import { C, F, rise } from "../theme";

const boxes = [
  ["p/dice/v0", "Dice notation and rolls anyone can recompute. No state. Reusable."],
  ["p/roundvote/v0", "One time-boxed vote, one ballot per address. No state. Reusable."],
  ["r/orgen/v2", "The game, every page it renders, and read-only getters for other realms."],
];

const facts = ["51 tests", "CI on every commit", "Vote ≈ 17M gas", "Gas stays flat after idle days", "No money at stake"];

export const UnderTheHood: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", justifyContent: "center" }}>
        <TitleBlock label="Under the hood" title="Two small packages and one realm." width={1500} />
        <div style={{ display: "flex", gap: 40, marginTop: 64 }}>
          {boxes.map(([name, text], i) => (
            <div
              key={name}
              style={{
                ...rise(frame, 24 + i * 16, 18, 30),
                flex: 1,
                background: "#FFFDF7",
                border: `3px solid ${C.ink}`,
                borderRadius: 12,
                padding: "30px 34px",
                boxShadow: "8px 8px 0 rgba(42,36,32,.12)",
              }}
            >
              <div style={{ fontFamily: F.mono, fontWeight: 600, fontSize: 40, color: i === 2 ? C.madder : C.woad }}>{name}</div>
              <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 38, color: C.inkSoft, marginTop: 14, lineHeight: 1.3 }}>{text}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 56 }}>
          {facts.map((f, i) => (
            <div key={f} style={{ ...rise(frame, 90 + i * 10, 14, 16), border: `2.5px solid ${C.ink}`, borderRadius: 40, padding: "12px 28px" }}>
              <Label color={C.ink} style={{ fontSize: 24, letterSpacing: 3 }}>
                {f}
              </Label>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
