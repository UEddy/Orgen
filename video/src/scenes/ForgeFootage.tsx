import React from "react";
import { FootageScene, Shot } from "./Footage";

// The Forge on orgen/v2: one card forged from a real wallet, then waiting at
// the door until the hero meets it.
export const FORGE_SHOTS: Shot[] = [
  { src: "forge-form.mp4", from: 0, dur: 5.0, caption: "Pick a foe, a depth, a reward and a risk." },
  { src: "forge-approve.mp4", from: 1.0, dur: 2.0, caption: "Sign it in Adena." },
  { src: "forge-table.mp4", from: 0, dur: 4.0, caption: "One formula sets the numbers.", zoom: 1.3, ox: 0, oy: 0.3 },
  { src: "forge-line.mp4", from: 0, dur: 3.0, caption: "The card waits at the door.", zoom: 1.5, ox: 0, oy: 0.35 },
  { src: "forge-next.mp4", from: 0, dur: 4.6, caption: "The hero meets it next, with the forger's name on it.", zoom: 1.5, ox: 0, oy: 0.4 },
];

export const ForgeFootage: React.FC = () => (
  <FootageScene label="The Forge" title="Players build the dungeon." sub="Once a day, any address can forge an encounter from fixed parts. No card can break the game." shots={FORGE_SHOTS} />
);
