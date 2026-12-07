import React from "react";
import { Composition } from "remotion";
import { Weilhammer, WEIL_SECONDS } from "./Weilhammer";
// own entry (isolation from other agents): render with src/b7/a1/index.ts
export const RootA1: React.FC = () => (
  <Composition id="Weilhammer" component={Weilhammer} durationInFrames={Math.round(WEIL_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
