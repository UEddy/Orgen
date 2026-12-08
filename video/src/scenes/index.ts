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

// The narration starts this many frames into the video.
export const VOICE_START = 60;

// Scene order and length in frames (30 fps). Each length is timed so the
// scene fades in just before its line of narration starts.
export const SCENES: { id: string; Component: React.FC; duration: number }[] = [
  { id: "Intro", Component: Intro, duration: 132 },
  { id: "Premise", Component: Premise, duration: 326 },
  { id: "LivePage", Component: LivePage, duration: 306 },
  { id: "Vote", Component: Vote, duration: 314 },
  { id: "Roll", Component: Roll, duration: 373 },
  { id: "Verify", Component: Verify, duration: 250 },
  { id: "Omen", Component: Omen, duration: 323 },
  { id: "Forge", Component: Forge, duration: 353 },
  { id: "Fallen", Component: Fallen, duration: 256 },
  { id: "Agents", Component: Agents, duration: 286 },
  { id: "UnderTheHood", Component: UnderTheHood, duration: 293 },
  { id: "Outro", Component: Outro, duration: 247 },
];
