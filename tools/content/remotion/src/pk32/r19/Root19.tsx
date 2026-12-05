import React from "react";
import { Composition } from "remotion";
import { R19, R19_FRAMES } from "./R19";
// own entry for batch-2 reel #19 (isolation from other agents: render with src/pk32/r19/index.ts)
export const Root19: React.FC = () => (
  <Composition id="R19v4" component={R19} durationInFrames={R19_FRAMES} fps={30} width={1080} height={1920} />
);
