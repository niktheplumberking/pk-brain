import React from "react";
import { Composition } from "remotion";
import { PiperAudit, PIPER_SECONDS } from "./PiperAudit";
// own entry (isolation from other agents): render with src/b7/a8/index.ts
export const RootA8: React.FC = () => (
  <Composition id="PiperAudit" component={PiperAudit} durationInFrames={Math.round(PIPER_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
