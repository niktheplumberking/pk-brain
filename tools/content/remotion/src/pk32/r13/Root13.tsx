import React from "react";
import { Composition } from "remotion";
import { R13, R13_FRAMES } from "./R13";
import { Measure13 } from "./Measure13";
// own entry for batch-2 reel #13 (isolation from other agents: render with src/pk32/r13/index.ts)
export const Root13: React.FC = () => (
  <>
    <Composition id="R13v1" component={R13} durationInFrames={R13_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R13measure" component={Measure13} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ rows: [] as string[] }} />
  </>
);
