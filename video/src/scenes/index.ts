import React from "react";
import { Agents } from "./Agents";
import { Fallen } from "./Fallen";
import { Forge } from "./Forge";
import { Intro } from "./Intro";
import { LivePage } from "./LivePage";
import { Omen } from "./Omen";
import { Outro } from "./Outro";
import { Premise } from "./Premise";
import { RealRoll, ROLL_SHOTS } from "./RealRoll";
import { RealVote, VOTE_SHOTS } from "./RealVote";
import { Roads } from "./Roads";
import { Roll } from "./Roll";
import { UnderTheHood } from "./UnderTheHood";
import { Verify } from "./Verify";
import { footageLength } from "./Footage";

export const TRANSITION = 15;

// The narration starts this many frames into the video.
export const VOICE_START = 60;

// Off until public/voiceover.mp3 is re-recorded for this cut.
export const NARRATION = false;

// Scene order and length in frames (30 fps). Re-time these to the narration
// once the voiceover for this cut is recorded.
export const SCENES: { id: string; Component: React.FC; duration: number }[] = [
  { id: "Intro", Component: Intro, duration: 132 },
  { id: "Premise", Component: Premise, duration: 326 },
  { id: "LivePage", Component: LivePage, duration: 306 },
  { id: "RealVote", Component: RealVote, duration: footageLength(VOTE_SHOTS) },
  { id: "RealRoll", Component: RealRoll, duration: footageLength(ROLL_SHOTS) },
  { id: "Roll", Component: Roll, duration: 373 },
  { id: "Roads", Component: Roads, duration: 330 },
  { id: "Verify", Component: Verify, duration: 250 },
  { id: "Omen", Component: Omen, duration: 323 },
  { id: "Forge", Component: Forge, duration: 353 },
  { id: "Fallen", Component: Fallen, duration: 256 },
  { id: "Agents", Component: Agents, duration: 286 },
  { id: "UnderTheHood", Component: UnderTheHood, duration: 293 },
  { id: "Outro", Component: Outro, duration: 247 },
];
