import React from "react";
import { Composition } from "remotion";
import { OneStarReply, REPLY_SECONDS } from "./OneStarReply";
// own entry (isolation from other agents): render with src/b7/s6/index.ts
export const RootS6: React.FC = () => (
  <Composition id="OneStarReply" component={OneStarReply} durationInFrames={Math.round(REPLY_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
