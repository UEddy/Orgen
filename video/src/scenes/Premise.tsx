import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Headline, Label, Paper } from "../components";
import { C, clampI, rise } from "../theme";

const lines = ["There is one hero.", "Anyone on Gno.land can play it.", "Each round, each address gets one vote."];

export const Premise: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "150px 150px", flexDirection: "row", alignItems: "center", gap: 80 }}>
        <div style={{ width: 860 }}>
          <div style={rise(frame, 0)}>
            <Label>The game</Label>
          </div>
          {lines.map((l, i) => (
            <div key={l} style={{ ...rise(frame, 12 + i * 34), marginTop: i === 0 ? 24 : 30 }}>
              <Headline style={{ fontSize: i === 0 ? 104 : 74, color: i === 2 ? C.madder : C.ink }}>{l}</Headline>
            </div>
          ))}
        </div>
        <div
          style={{
            opacity: clampI(frame, [30, 56], [0, 1]),
            translate: `${clampI(frame, [30, 70], [120, 0])}px 0px`,
            rotate: `${clampI(frame, [30, 70], [4, 1.5])}deg`,
          }}
        >
          <Img src={staticFile("shots/el-hero.png")} style={{ width: 780, filter: "drop-shadow(0 24px 40px rgba(42,36,32,.3))" }} />
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
