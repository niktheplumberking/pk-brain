import React from "react";
import { Composition } from "remotion";
import { Perfect50, P50_FRAMES } from "./Perfect50";
// own entry (isolation from other agents): render with src/b7/c2/index.ts
export const RootP50: React.FC = () => (
  <Composition id="Perfect50" component={Perfect50} durationInFrames={P50_FRAMES} fps={30} width={1080} height={1920} />
);
