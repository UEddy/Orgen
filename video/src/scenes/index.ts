import React from "react";
import { Agents } from "./Agents";
import { Fallen } from "./Fallen";
import { ForgeFootage } from "./ForgeFootage";
import { Intro } from "./Intro";
import { LivePage } from "./LivePage";
import { Outro } from "./Outro";
import { Premise } from "./Premise";
import { Roads } from "./Roads";
import { Roll } from "./Roll";
import { SoloVote } from "./SoloVote";
import { TeamVote } from "./TeamVote";
import { UnderTheHood } from "./UnderTheHood";
import { Verify } from "./Verify";

export const TRANSITION = 15;

// The narration starts this many frames into the video.
export const VOICE_START = 60;

// Plays public/voiceover.mp3 under the video.
export const NARRATION = false;

// Scene order and length in frames (30 fps). Each length is timed so the
// scene fades in just before its line of narration starts.
export const SCENES: { id: string; Component: React.FC; duration: number }[] = [
  { id: "Intro", Component: Intro, duration: 150 },
  { id: "Premise", Component: Premise, duration: 300 },
  { id: "LivePage", Component: LivePage, duration: 330 },
  { id: "SoloVote", Component: SoloVote, duration: 540 },
  { id: "TeamVote", Component: TeamVote, duration: 480 },
  { id: "Roads", Component: Roads, duration: 360 },
  { id: "Forge", Component: ForgeFootage, duration: 600 },
  { id: "Roll", Component: Roll, duration: 270 },
  { id: "Fallen", Component: Fallen, duration: 360 },
  { id: "Verify", Component: Verify, duration: 300 },
  { id: "Agents", Component: Agents, duration: 330 },
  { id: "UnderTheHood", Component: UnderTheHood, duration: 240 },
  { id: "Outro", Component: Outro, duration: 210 },
];
