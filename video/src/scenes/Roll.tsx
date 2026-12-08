import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Die, Label, Paper, Stamp, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Round 1 on the live game: Sneak past, 2d6 rolled [1 5] = 6 against 6.
export const Roll: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="Step 2"
          title="The round closes. The dice decide."
          sub="The next call after the deadline rolls on-chain. Round 1, live: the House chose Sneak past."
          width={640}
        />
        <div style={{ width: 960, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 60, height: 260, alignItems: "center" }}>
            <Die value={1} size={220} start={170} land={235} seed={1} />
            <Die value={5} size={220} start={176} land={248} seed={4} />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 30, ...rise(frame, 262) }}>
            <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 150, color: C.ink }}>6</span>
            <span style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 64, color: C.inkSoft }}>against 6</span>
          </div>
          <div style={{ marginTop: 10, height: 130 }}>{frame > 322 ? <Stamp word="SUCCESS" color={C.moss} at={324} /> : null}</div>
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
