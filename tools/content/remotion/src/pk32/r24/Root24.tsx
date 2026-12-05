import React from "react";
import { Composition } from "remotion";
import { R24, R24_FRAMES } from "./R24";
// own entry for batch-2 reel #24 (isolation from other agents: render with src/pk32/r24/index.ts)
export const Root24: React.FC = () => (
  <Composition id="R24v2" component={R24} durationInFrames={R24_FRAMES} fps={30} width={1080} height={1920} />
);
