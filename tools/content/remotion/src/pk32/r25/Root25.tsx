import React from "react";
import { Composition } from "remotion";
import { R25, R25_FRAMES } from "./R25";
// own entry for batch-2 reel #25 (isolation from other agents: render with src/pk32/r25/index.ts)
export const Root25: React.FC = () => (
  <Composition id="R25v1" component={R25} durationInFrames={R25_FRAMES} fps={30} width={1080} height={1920} />
);
