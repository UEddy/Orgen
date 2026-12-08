import React from "react";
import { Agents } from "./Agents";
import { Fallen } from "./Fallen";
import { Forge } from "./Forge";
import { Intro } from "./Intro";
import { LivePage } from "./LivePage";
import { Omen } from "./Omen";
import { Outro } from "./Outro";
import { Premise } from "./Premise";
import { Roll } from "./Roll";
import { UnderTheHood } from "./UnderTheHood";
import { Verify } from "./Verify";
import { Vote } from "./Vote";

export const TRANSITION = 15;

// Scene order and length in frames (30 fps).
export const SCENES: { id: string; Component: React.FC; duration: number }[] = [
  { id: "Intro", Component: Intro, duration: 170 },
  { id: "Premise", Component: Premise, duration: 230 },
  { id: "LivePage", Component: LivePage, duration: 320 },
  { id: "Vote", Component: Vote, duration: 270 },
  { id: "Roll", Component: Roll, duration: 290 },
  { id: "Verify", Component: Verify, duration: 330 },
  { id: "Omen", Component: Omen, duration: 270 },
  { id: "Forge", Component: Forge, duration: 300 },
  { id: "Fallen", Component: Fallen, duration: 240 },
  { id: "Agents", Component: Agents, duration: 290 },
  { id: "UnderTheHood", Component: UnderTheHood, duration: 270 },
  { id: "Outro", Component: Outro, duration: 240 },
];
