import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { NARRATION, SCENES, TRANSITION, VOICE_START } from "./scenes";

// The whole demo: every scene in order, with a short cross-fade between them,
// and the narration on top.
export const Main: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      {SCENES.flatMap(({ id, Component, duration }, i) => {
        const seq = (
          <TransitionSeries.Sequence
            key={id}
            name={id}
            durationInFrames={duration}
          >
            <Component />
          </TransitionSeries.Sequence>
        );
        if (i === 0) return [seq];
        return [
          <TransitionSeries.Transition
            key={`${id}-fade`}
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION })}
          />,
          seq,
        ];
      })}
    </TransitionSeries>
    {NARRATION ? (
      <Sequence from={VOICE_START} name="Narration">
        <Audio src={staticFile("voiceover.mp3")} />
      </Sequence>
    ) : null}
  </AbsoluteFill>
);

export const MAIN_DURATION =
  SCENES.reduce((a, s) => a + s.duration, 0) - TRANSITION * (SCENES.length - 1);
