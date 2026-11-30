import React from "react";
import { Composition } from "remotion";
import { R5v3, R5V3_SECONDS } from "../pk31/R5v3";
import { R9v3, R9V3_SECONDS } from "../pk31/R9v3";
import { R3v3, R3V3_SECONDS } from "../pk31/R3v3";
import { R10v3, R10V3_SECONDS } from "../pk31/R10v3";
export const Root: React.FC = () => (
  <>
    <Composition id="R5v3" component={R5v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R5V3_SECONDS * 30)} />
    <Composition id="R9v3" component={R9v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R9V3_SECONDS * 30)} />
    <Composition id="R3v3" component={R3v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R3V3_SECONDS * 30)} />
    <Composition id="R10v3" component={R10v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R10V3_SECONDS * 30)} />
  </>
);
