import React from "react";
import { Agents } from "./Agents";
import { Fallen } from "./Fallen";
import { Forge } from "./Forge";
import { Intro } from "./Intro";
import { LivePage } from "./LivePage";
import { Omen } from "./Omen";
import { Outro } from "./Outro";
import { Premise } from "./Premise";
import { RealRoll } from "./RealRoll";
import { RealVote } from "./RealVote";
import { Roads } from "./Roads";
import { Roll } from "./Roll";
import { UnderTheHood } from "./UnderTheHood";
import { Verify } from "./Verify";

export const TRANSITION = 15;

// The narration starts this many frames into the video.
export const VOICE_START = 60;

// Plays public/voiceover.mp3 under the video.
export const NARRATION = true;

// Scene order and length in frames (30 fps). Each length is timed so the
// scene fades in just before its line of narration starts.
export const SCENES: { id: string; Component: React.FC; duration: number }[] = [
  { id: "Intro", Component: Intro, duration: 152 },
  { id: "Premise", Component: Premise, duration: 325 },
  { id: "LivePage", Component: LivePage, duration: 337 },
  { id: "RealVote", Component: RealVote, duration: 642 },
  { id: "RealRoll", Component: RealRoll, duration: 423 },
  { id: "Roll", Component: Roll, duration: 266 },
  { id: "Roads", Component: Roads, duration: 448 },
  { id: "Verify", Component: Verify, duration: 248 },
  { id: "Omen", Component: Omen, duration: 194 },
  { id: "Forge", Component: Forge, duration: 292 },
  { id: "Fallen", Component: Fallen, duration: 259 },
  { id: "Agents", Component: Agents, duration: 322 },
  { id: "UnderTheHood", Component: UnderTheHood, duration: 267 },
  { id: "Outro", Component: Outro, duration: 210 },
];
