import React from "react";
import { Composition } from "remotion";
import { R22, R22_FRAMES } from "./R22";
import { CapsSheet } from "./CapsSheet";
import { R22v5, R22V5_FRAMES } from "./R22v5";
// #22 only (isolated entry; src/Root.tsx untouched)
export const Root22: React.FC = () => (
  <>
  <Composition id="R22v1" component={R22} durationInFrames={R22_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R22v5" component={R22v5} durationInFrames={R22V5_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="R22caps" component={CapsSheet} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
