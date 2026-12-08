import React from "react";
import { FootageScene, Shot } from "./Footage";

// Round 2 on the live game, voted from a real Adena wallet.
export const VOTE_SHOTS: Shot[] = [
  { src: "vote-page.mp4", from: 0, dur: 6.0, caption: "Pick a move and click Vote.", zoom: 1.45, ox: 0, oy: 0.1 },
  { src: "vote-unlock.mp4", from: 0, dur: 2.2, caption: "Adena opens with the call filled in." },
  { src: "vote-approve.mp4", from: 0, dur: 4.6, caption: "Vote, round 2, choice 2. Approve." },
  { src: "vote-submitted.mp4", from: 0, dur: 2.2, caption: "Signed and sent to Onyx." },
  { src: "vote-after.mp4", from: 0, dur: 5.2, caption: "The chalk mark is in, and the 5-minute clock starts.", zoom: 1.45, ox: 0, oy: 0.1 },
];

export const RealVote: React.FC = () => (
  <FootageScene label="Step 1 · Vote" title="One click, one signature." sub="Recorded on the live realm with the Adena wallet. Each address gets one vote a round." shots={VOTE_SHOTS} />
);
