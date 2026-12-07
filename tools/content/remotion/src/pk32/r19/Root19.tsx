import React from "react";
import { Composition } from "remotion";
import { R19, R19_FRAMES } from "./R19";
import { R19v6, R19v6Audio, R19V6_FRAMES } from "./R19v6";
// own entry for batch-2 reel #19 (isolation from other agents: render with src/pk32/r19/index.ts)
export const Root19: React.FC = () => (
  <>
    <Composition id="R19v5" component={R19} durationInFrames={R19_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R19v6" component={R19v6} durationInFrames={R19V6_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R19v6audio" component={R19v6Audio} durationInFrames={R19V6_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
