import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Label, Paper, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// A forged card, built with the realm's own formula:
// DC = 6 + 2*risk + 2*band, damage = foe + risk + band, gold = 2*(risk+1)*(band+1).
const parts = [
  ["Foe", "Bog Witch"],
  ["Depth", "The Deeps"],
  ["Reward", "Gold"],
  ["Risk", "Medium"],
];

export const Forge: React.FC = () => {
  const frame = useCurrentFrame();
  const merge = clampI(frame, [110, 140], [0, 1]);
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 80 }}>
        <TitleBlock
          label="The Forge"
          title="Players build the dungeon."
          sub="Once a day, anyone can forge an encounter from fixed parts. The next day everyone votes, and the winner joins the deck."
          width={660}
        />
        <div style={{ width: 900, position: "relative", height: 760 }}>
          {parts.map(([k, v], i) => (
            <div
              key={k}
              style={{
                position: "absolute",
                left: (i % 2) * 450,
                top: Math.floor(i / 2) * 150,
                width: 420,
                ...rise(frame, 16 + i * 14, 16, 30),
                opacity: clampI(frame, [16 + i * 14, 30 + i * 14], [0, 1]) * (1 - merge * 0.55),
                background: "#FFFDF7",
                border: `3px solid ${C.ink}`,
                borderRadius: 12,
                padding: "18px 26px",
                boxShadow: "6px 6px 0 rgba(42,36,32,.12)",
              }}
            >
              <Label color={C.inkSoft} style={{ fontSize: 20 }}>
                {k}
              </Label>
              <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 52, color: C.ink }}>{v}</div>
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 330,
              width: 820,
              opacity: merge,
              translate: `0px ${(1 - merge) * 60}px`,
              background: C.paper,
              border: `4px solid ${C.ink}`,
              outline: `1.5px solid ${C.ink}`,
              outlineOffset: -14,
              borderRadius: 10,
              padding: "36px 46px",
              boxShadow: "0 24px 50px rgba(42,36,32,.25)",
            }}
          >
            <Label>New encounter · The Deeps</Label>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 66, color: C.ink, marginTop: 10 }}>A Bog Witch Bars the Way</div>
            <div style={{ display: "flex", gap: 34, marginTop: 18, fontFamily: F.sans, fontWeight: 600, fontSize: 32, color: C.ink, whiteSpace: "nowrap" }}>
              <span>Fight · 2d6 vs 10</span>
              <span style={{ color: C.brass }}>win: +8 gold</span>
              <span style={{ color: C.madder }}>lose: −5 HP</span>
            </div>
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 36, color: C.inkSoft, marginTop: 18 }}>
              The card carries its forger's address. One formula sets every number, so no card can break the game.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
