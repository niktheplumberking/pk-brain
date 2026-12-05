import React from "react";
import { Composition } from "remotion";
import { R14, R14_FRAMES } from "./R14";
// own entry for batch-2 reel #14 (isolation from other agents: render with src/pk32/r14/index.ts)
export const Root14: React.FC = () => (
  <Composition id="R14v1" component={R14} durationInFrames={R14_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ stem: "all" }} />
);
