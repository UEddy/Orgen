import React from "react";
import { Composition, Folder } from "remotion";
import { MAIN_DURATION, Main } from "./Main";
import { SCENES } from "./scenes";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="OrgenDemo" component={Main} width={1920} height={1080} fps={30} durationInFrames={MAIN_DURATION} />
    <Folder name="Scenes">
      {SCENES.map(({ id, Component, duration }) => (
        <Composition key={id} id={id} component={Component} width={1920} height={1080} fps={30} durationInFrames={duration} />
      ))}
    </Folder>
  </>
);
