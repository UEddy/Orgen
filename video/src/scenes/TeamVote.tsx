import React from "react";
import { FootageScene, Shot } from "./Footage";

// Round 2 on orgen/v2: the example agent voted Run for it, then a player in
// Adena voted Swing the torch. A 2-way tie, broken by a public d2.
export const TEAM_SHOTS: Shot[] = [
  { src: "duo-waiting.mp4", from: 0, dur: 5.5, caption: "The agent voted. The round waits for the other hand.", zoom: 1.5, ox: 0, oy: 0.3 },
  { src: "duo-approve.mp4", from: 0.3, dur: 3.2, caption: "The second player signs." },
  { src: "forge-next.mp4", from: 0.5, dur: 5.5, caption: "A tie. A public d2 breaks it, and Run for it wins.", zoom: 1.5, ox: 0, oy: 0.62 },
];

export const TeamVote: React.FC = () => (
  <FootageScene label="Step 2 · Play together" title="Everyone in, then the dice." sub="The round rolls when every hand from the last two rounds has voted, or when the minute runs out." shots={TEAM_SHOTS} />
);
