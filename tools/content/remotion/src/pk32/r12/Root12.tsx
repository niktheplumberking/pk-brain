import React from "react";
import { Composition } from "remotion";
import { R12, R12_FRAMES } from "./R12";
import { R12v2, R12V2_FRAMES } from "./R12v2";
// own entry for batch-2 reel #12 (isolation from other agents: render with src/pk32/r12/index.ts)
export const Root12: React.FC = () => (
  <>
    <Composition id="R12v1" component={R12} durationInFrames={R12_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R12v2" component={R12v2} durationInFrames={R12V2_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
