import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lantern, Paper, Sub } from "../components";
import { C, F, clampI, rise } from "../theme";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const lit = clampI(frame, [14, 50], [0, 1]);
  return (
    <Paper>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div style={{ ...rise(frame, 0, 20, 40) }}>
            <Lantern size={360} lit={lit} />
          </div>
          <div>
            <div
              style={{
                fontFamily: F.display,
                fontWeight: 700,
                fontSize: 230,
                color: C.ink,
                letterSpacing: clampI(frame, [40, 80], [60, 34]),
                opacity: clampI(frame, [40, 66], [0, 1]),
                lineHeight: 1,
              }}
            >
              ORGEN
            </div>
            <svg width="760" height="24" style={{ display: "block", marginTop: 10 }}>
              <path d="M6 14 Q380 6 754 12" fill="none" stroke={C.madder} strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - clampI(frame, [62, 86], [0, 1])} />
            </svg>
            <div style={{ ...rise(frame, 82), marginTop: 22 }}>
              <Sub style={{ fontSize: 56 }}>One hero, played by everyone on Gno.land.</Sub>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
