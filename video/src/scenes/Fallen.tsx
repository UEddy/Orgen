import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Paper, TitleBlock } from "../components";
import { clampI } from "../theme";

// tomb.svg is drawn by the realm's own epitaphCard code (a sample run).
export const Fallen: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 140px", flexDirection: "row", alignItems: "center", gap: 90 }}>
        <TitleBlock
          label="Permadeath"
          title="Heroes die. The stone remembers who carried them."
          sub="At 0 HP the run goes into the Hall of the Fallen with what killed it, every address that voted, and the players who warned against the fatal move."
          width={760}
        />
        <div style={{ opacity: clampI(frame, [14, 40], [0, 1]), translate: `0px ${clampI(frame, [14, 60], [140, 0])}px` }}>
          <Img src={staticFile("shots/tomb.svg")} style={{ width: 760, filter: "drop-shadow(0 24px 40px rgba(42,36,32,.3))" }} />
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
