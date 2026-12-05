import React from "react";
import { Composition } from "remotion";
import { R26, R26_FRAMES } from "./R26";
// own entry for batch-2 reel #26 (isolation from other agents: render with src/pk32/r26/index.ts)
export const Root26: React.FC = () => (
  <Composition id="R26v1" component={R26} durationInFrames={R26_FRAMES} fps={30} width={1080} height={1920} />
);
