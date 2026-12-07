import React from "react";
import { Composition } from "remotion";
import { R11, R11_FRAMES } from "./R11";
import { R11v4, R11v4Audio, R11V4_FRAMES } from "./R11v4";
// own entry for batch-2 reel #11 (isolation from other agents: render with src/pk32/r11/index.ts)
export const Root11: React.FC = () => (
  <>
    <Composition id="R11v1" component={R11} durationInFrames={R11_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R11v4" component={R11v4} durationInFrames={R11V4_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R11v4audio" component={R11v4Audio} durationInFrames={R11V4_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
