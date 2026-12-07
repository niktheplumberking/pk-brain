import React from "react";
import { Composition } from "remotion";
import { WhoOwns, OWNS_SECONDS } from "./WhoOwns";
// own entry (isolation from other agents): render with src/b7/e10/index.ts
export const RootE10: React.FC = () => (
  <Composition id="WhoOwns" component={WhoOwns} durationInFrames={Math.round(OWNS_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
