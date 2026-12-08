import React from "react";
import { FootageScene, Shot } from "./Footage";

// Round 1 on orgen/v2, voted from a real Adena wallet by the only player.
export const SOLO_SHOTS: Shot[] = [
  { src: "solo-table.mp4", from: 0, dur: 5.0, caption: "Every move shows its odds and its stakes.", zoom: 1.5, ox: 0, oy: 0.55 },
  { src: "solo-click.mp4", from: 0, dur: 2.4, caption: "Pick one and click Vote." },
  { src: "solo-approve.mp4", from: 1.2, dur: 3.8, caption: "Adena fills in the call. Approve." },
  { src: "solo-result.mp4", from: 0.5, dur: 5.5, caption: "Alone? The dice roll at once. 12 against 7.", zoom: 1.45, ox: 0, oy: 0.12 },
];

export const SoloVote: React.FC = () => (
  <FootageScene label="Step 1 · Vote" title="One click, one signature." sub="Recorded on the live realm with the Adena wallet. Each address gets one vote a round." shots={SOLO_SHOTS} />
);
