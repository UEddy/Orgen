import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SCENES, TRANSITION } from "./scenes";

// The whole demo: every scene in order, with a short cross-fade between them.
export const Main: React.FC = () => (
  <TransitionSeries>
    {SCENES.flatMap(({ id, Component, duration }, i) => {
      const seq = (
        <TransitionSeries.Sequence key={id} name={id} durationInFrames={duration}>
          <Component />
        </TransitionSeries.Sequence>
      );
      if (i === 0) return [seq];
      return [<TransitionSeries.Transition key={`${id}-fade`} presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />, seq];
    })}
  </TransitionSeries>
);

export const MAIN_DURATION = SCENES.reduce((a, s) => a + s.duration, 0) - TRANSITION * (SCENES.length - 1);
