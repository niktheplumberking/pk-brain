import React from "react";
import { Composition } from "remotion";
import { LeadCost, LEADCOST_SECONDS } from "./LeadCost";
// own entry (isolation from other agents): render with src/b7/m9/index.ts
export const RootM9: React.FC = () => (
  <Composition id="LeadCost" component={LeadCost} durationInFrames={Math.round(LEADCOST_SECONDS * 30)} fps={30} width={1080} height={1920} />
);
