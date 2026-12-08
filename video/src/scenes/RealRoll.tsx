import React from "react";
import { FootageScene, Shot } from "./Footage";

// Round 1 on the live game: the House chose Fight the court; 2d6 came up [2 2].
export const ROLL_SHOTS: Shot[] = [
  { src: "roll-timeup.mp4", from: 0, dur: 5.2, caption: "Time is up. Anyone can roll the dice.", zoom: 1.45, ox: 0, oy: 0.1 },
  { src: "roll-approve.mp4", from: 0, dur: 4.4, caption: "Adena signs Advance, the call that rolls." },
  { src: "roll-result.mp4", from: 0, dur: 6.6, caption: "Fight the court: [2 2], 4 against 8. Failure.", zoom: 1.45, ox: 0, oy: 0.1 },
];

export const RealRoll: React.FC = () => (
  <FootageScene label="Step 2 · Roll" title="The round closes. The dice decide." sub="The first call after the deadline rolls on-chain. The page shows the dice, the verdict and the cost." shots={ROLL_SHOTS} />
);
