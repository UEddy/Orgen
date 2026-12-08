import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Die, Label, Paper, Stamp, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Round 1 on the live game: Fight the court, 2d6 rolled [2 2] = 4 against 8.
export const Roll: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="Up close"
          title="Two dice, one verdict."
          sub="Round 1, live: the House chose to fight the Rat King's court. The hero lost 3 HP."
          width={640}
        />
        <div style={{ width: 960, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 60, height: 260, alignItems: "center" }}>
            <Die value={2} size={220} start={170} land={235} seed={1} />
            <Die value={2} size={220} start={176} land={248} seed={4} />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 30, ...rise(frame, 262) }}>
            <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 150, color: C.ink }}>4</span>
            <span style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 64, color: C.inkSoft }}>against 8</span>
          </div>
          <div style={{ marginTop: 10, height: 130 }}>{frame > 322 ? <Stamp word="FAILURE" color={C.madder} at={324} /> : null}</div>
          <div style={{ ...rise(frame, 40), marginTop: 36, textAlign: "center" }}>
            <Label color={C.inkSoft} style={{ fontSize: 22, marginBottom: 14 }}>
              As the realm draws it
            </Label>
            <Img src={staticFile("shots/el-dice.png")} style={{ width: 860, opacity: clampI(frame, [40, 60], [0, 1]) }} />
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
