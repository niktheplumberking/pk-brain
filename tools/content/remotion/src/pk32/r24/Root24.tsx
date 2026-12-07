import React from "react";
import { Composition } from "remotion";
import { R24, R24_FRAMES } from "./R24";
import { R24v7, R24_FRAMES as R24v7_FRAMES } from "./R24v7";
// own entry for reel #24 "Homepage A or B" (isolation from other agents: render with src/pk32/r24/index.ts)
export const Root24: React.FC = () => (
  <>
    <Composition id="R24v3" component={R24} durationInFrames={R24_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R24v7" component={R24v7} durationInFrames={R24v7_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
