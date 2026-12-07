import React from "react";
import { Composition } from "remotion";
import { R26, R26_FRAMES } from "./R26";
import { R26v2, R26V2_FRAMES } from "./R26v2";
import { R26v3, R26V3_FRAMES } from "./R26v3";
import { R26v4, R26V4_FRAMES } from "./R26v4";
// own entry for batch-2 reel #26 (isolation from other agents: render with src/pk32/r26/index.ts)
export const Root26: React.FC = () => (
  <>
    <Composition id="R26v1" component={R26} durationInFrames={R26_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R26v2" component={R26v2} durationInFrames={R26V2_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R26v3" component={R26v3} durationInFrames={R26V3_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R26v4" component={R26v4} durationInFrames={R26V4_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
