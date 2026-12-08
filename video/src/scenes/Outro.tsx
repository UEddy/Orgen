import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Label, Lantern, Paper } from "../components";
import { C, F, rise } from "../theme";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={rise(frame, 0, 20, 30)}>
          <Lantern size={230} lit={1} />
        </div>
        <div style={{ ...rise(frame, 10), fontFamily: F.display, fontWeight: 700, fontSize: 150, letterSpacing: 30, color: C.ink, marginTop: 6, marginRight: -30 }}>ORGEN</div>
        <div style={{ ...rise(frame, 24), fontFamily: F.serif, fontStyle: "italic", fontSize: 54, color: C.inkSoft, marginTop: 6 }}>
          The hero is waiting for your vote.
        </div>
        <div
          style={{
            ...rise(frame, 40),
            marginTop: 46,
            fontFamily: F.mono,
            fontSize: 34,
            color: C.ink,
            background: "#FFFDF7",
            border: `3px solid ${C.ink}`,
            borderRadius: 12,
            padding: "18px 34px",
          }}
        >
          onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen/v2
        </div>
        <div style={{ ...rise(frame, 56), marginTop: 34 }}>
          <Label color={C.inkSoft} style={{ fontSize: 24 }}>
            Onyx testnet · Adena wallet · free test GNOT from the faucet
          </Label>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
