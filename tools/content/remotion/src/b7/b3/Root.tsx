import React from "react";
import { Composition } from "remotion";
import { Scoreboard, SCORE_SECONDS } from "./Scoreboard";
// own entry (isolation from other agents): render with src/b7/b3/index.ts
export const RootB3: React.FC = () => (
  <Composition id="Scoreboard" component={Scoreboard} durationInFrames={Math.round(SCORE_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
