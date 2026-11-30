import React from "react";
import { Composition } from "remotion";
import { R3v3, R3V3_SECONDS } from "../pk31/R3v3";
import { R10v3, R10V3_SECONDS } from "../pk31/R10v3";
export const Root: React.FC = () => (
  <>
    <Composition id="R3v3" component={R3v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R3V3_SECONDS * 30)} />
    <Composition id="R10v3" component={R10v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R10V3_SECONDS * 30)} />
  </>
);
