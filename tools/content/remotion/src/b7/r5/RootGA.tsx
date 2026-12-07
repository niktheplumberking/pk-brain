import React from "react";
import { Composition } from "remotion";
import { GoogleAdsClicks, GA_FRAMES } from "./GoogleAdsClicks";
// own entry (isolation from other agents): render with src/b7/r5/index.ts
export const RootGA: React.FC = () => (
  <Composition id="GoogleAdsClicks" component={GoogleAdsClicks} durationInFrames={GA_FRAMES} fps={30} width={1080} height={1920} />
);
