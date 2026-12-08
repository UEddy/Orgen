import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Die, Label, Paper, Stamp, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Round 14 on orgen/v2: Press on in the dark, 2d6 rolled [2 6] +2 items = 10 against 12.
export const Roll: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="Round 14"
          title="Heroes die."
          sub="Maelis had 3 HP left in the Abyss. The table chose to press on in the dark: 2d6 plus 2 for items, against 12."
          width={640}
        />
        <div style={{ width: 960, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
          <Img src={staticFile("shots/el-r14-table.png")} style={{ position: "absolute", top: 220, left: 0, width: 960, borderRadius: 8, boxShadow: "0 20px 50px rgba(42,36,32,.25)", opacity: clampI(frame, [16, 36, 236, 252], [0, 1, 1, 0]) }} />
          <div style={{ display: "flex", gap: 60, height: 260, alignItems: "center" }}>
            <Die value={2} size={220} start={255} land={280} seed={1} />
            <Die value={6} size={220} start={257} land={286} seed={4} />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 30, ...rise(frame, 286) }}>
            <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 150, color: C.ink }}>10</span>
            <span style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 64, color: C.inkSoft }}>against 12</span>
          </div>
          <div style={{ marginTop: 10, height: 130 }}>{frame > 318 ? <Stamp word="FAILURE" color={C.madder} at={320} /> : null}</div>
          <div style={{ ...rise(frame, 340), marginTop: 36, textAlign: "center" }}>
            <Label color={C.inkSoft} style={{ fontSize: 22, marginBottom: 14 }}>
              As the realm draws it
            </Label>
            <Img src={staticFile("shots/el-dice.png")} style={{ width: 860, opacity: clampI(frame, [340, 360], [0, 1]) }} />
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
