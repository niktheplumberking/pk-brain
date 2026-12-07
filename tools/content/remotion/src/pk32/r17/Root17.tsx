import React from "react";
import { Composition } from "remotion";
import { R17, R17_FRAMES } from "./R17";
import { R17v4, R17V4_FRAMES } from "./R17v4";
// own entry for batch-2 reel #17 (isolation from other agents: render with src/pk32/r17/index.ts)
// R17voice / R17sfx: audio stems with the exact mix gains, for the per-channel effect level check (v3)
export const Root17: React.FC = () => (
  <>
    <Composition id="R17v1" component={R17} durationInFrames={R17_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R17voice" component={R17} durationInFrames={R17_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ stem: "voice" as const }} />
    <Composition id="R17sfx" component={R17} durationInFrames={R17_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ stem: "sfx" as const }} />
    <Composition id="R17v4" component={R17v4} durationInFrames={R17V4_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
