import React from "react";
import { Composition } from "remotion";
import { R7v4, R7V4_SECONDS } from "../pk31/R7v4";
export const Root7: React.FC = () => <Composition id="R7v4" component={R7v4} width={1080} height={1920} fps={30} durationInFrames={Math.round(R7V4_SECONDS * 30)} />;
