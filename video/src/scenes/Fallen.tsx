import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Paper, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

// Real pages from orgen/v2: Maelis's stone (:fallen/1) and the next hero's
// card on the home page, carrying the Shadow Cloak Maelis left.
export const Fallen: React.FC = () => {
  const frame = useCurrentFrame();
  const heir = 150;
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "100px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="The Hall of the Fallen"
          title="The stone remembers. The next hero inherits."
          sub="Every dead hero gets a stone naming the hands that carried them. Their newest item passes to the next hero."
          width={640}
        />
        <div style={{ width: 1000, position: "relative", height: 900 }}>
          <div style={{ position: "absolute", left: clampI(frame, [heir, heir + 24], [120, 220]), top: 0, opacity: clampI(frame, [14, 40], [0, 1]), translate: `0px ${clampI(frame, [14, 60], [120, 0])}px` }}>
            <Img src={staticFile("shots/stone.png")} style={{ width: clampI(frame, [heir, heir + 24], [760, 560]), filter: "drop-shadow(0 24px 40px rgba(42,36,32,.3))" }} />
          </div>
          <div style={{ position: "absolute", left: 0, top: 440, opacity: clampI(frame, [heir, heir + 20], [0, 1]), translate: `0px ${clampI(frame, [heir, heir + 30], [80, 0])}px` }}>
            <Img src={staticFile("shots/el-hero.png")} style={{ width: 1000, filter: "drop-shadow(0 24px 40px rgba(42,36,32,.35))" }} />
            <div style={{ marginTop: 22, fontFamily: F.serif, fontStyle: "italic", fontSize: 32, color: C.ink, ...rise(frame, heir + 24) }}>
              Brannoc of the Short Straw carries the Shadow Cloak, left by Maelis the Well-Meaning, who fell to The Last Lamp.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
