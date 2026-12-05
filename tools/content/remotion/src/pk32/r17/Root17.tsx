import React from "react";
import { Composition } from "remotion";
import { R17, R17_FRAMES } from "./R17";
// own entry for batch-2 reel #17 (isolation from other agents: render with src/pk32/r17/index.ts)
export const Root17: React.FC = () => (
  <Composition id="R17v1" component={R17} durationInFrames={R17_FRAMES} fps={30} width={1080} height={1920} />
);
