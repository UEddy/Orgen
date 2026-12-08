import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Browser, Paper, TitleBlock } from "../components";
import { clampI } from "../theme";

// home.png is 2880 x 4198; shown 1000px wide, so 1px of image = 0.347px.
export const LivePage: React.FC = () => {
  const frame = useCurrentFrame();
  const scroll = clampI(frame, [60, 150, 210, 300], [0, 230, 230, 420]);
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "130px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="Live on the Onyx testnet"
          title="The whole game is one realm page."
          sub="Hero, omen, encounter and live votes, all drawn by the realm itself. No app server, no frontend."
          width={620}
        />
        <div style={{ opacity: clampI(frame, [10, 30], [0, 1]), translate: `0px ${clampI(frame, [10, 40], [60, 0])}px` }}>
          <Browser src="shots/home.png" url="gno.land/r/g1xs8g…pacv/orgen/v2" width={1000} height={800} scroll={scroll} imgWidth={1000} />
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
