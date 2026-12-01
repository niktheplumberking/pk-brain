import React from "react";
import { Composition } from "remotion";
import { Reel, reelSchemaDefaults, ReelProps } from "./Reel";
import { EffectsDemo } from "./EffectsDemo";
import { Audit1, A1_SECONDS } from "./pk25/Audit1";
import { Contra2, C2_SECONDS } from "./pk25/Contra2";
import { Audit1v2, A1V2_SECONDS } from "./pk29/Audit1v2";
import { Contra2v2, C2V2_SECONDS } from "./pk29/Contra2v2";
import { R3, R3_SECONDS } from "./pk30/R3";
import { R4, R4_SECONDS } from "./pk30/R4";
import { R5, R5_SECONDS } from "./pk30/R5";
import { R6, R6_SECONDS } from "./pk30/R6";
import { R7, R7_SECONDS } from "./pk30/R7";
import { R8, R8_SECONDS } from "./pk30/R8";
import { R9, R9_SECONDS } from "./pk30/R9";
import { R10, R10_SECONDS } from "./pk30/R10";
import { R9v3, R9V3_SECONDS } from "./pk31/R9v3";
import { R3v3, R3V3_SECONDS } from "./pk31/R3v3";
import { R4v3, R4V3_SECONDS } from "./pk31/R4v3";
import { R5v3, R5V3_SECONDS } from "./pk31/R5v3";
import { R10v3, R10V3_SECONDS } from "./pk31/R10v3";
import { R3v4, R3V4_SECONDS } from "./pk31/R3v4";
import { R10v4, R10V4_SECONDS } from "./pk31/R10v4";
import { R6v3, R6V3_SECONDS } from "./pk31/R6v3";
import { R8v3, R8V3_SECONDS } from "./pk31/R8v3";
import { R7v3, R7V3_SECONDS } from "./pk31/R7v3";

// Global constraints: 1080x1920, 30 fps. Duration comes from props (seconds).
export const Root: React.FC = () => (
  <>
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={150}
    defaultProps={reelSchemaDefaults}
    calculateMetadata={({ props }: { props: ReelProps }) => ({ durationInFrames: Math.round(props.seconds * 30) })}
  />
  <Composition id="EffectsDemo" component={EffectsDemo} width={1080} height={1920} fps={30} durationInFrames={630} />
  <Composition id="Audit1" component={Audit1} width={1080} height={1920} fps={30} durationInFrames={Math.round(A1_SECONDS * 30)} />
  <Composition id="Contra2" component={Contra2} width={1080} height={1920} fps={30} durationInFrames={Math.round(C2_SECONDS * 30)} />
  <Composition id="Audit1v2" component={Audit1v2} width={1080} height={1920} fps={30} durationInFrames={Math.round(A1V2_SECONDS * 30)} />
  <Composition id="Contra2v2" component={Contra2v2} width={1080} height={1920} fps={30} durationInFrames={Math.round(C2V2_SECONDS * 30)} />
  <Composition id="R3" component={R3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R3_SECONDS * 30)} />
  <Composition id="R4" component={R4} width={1080} height={1920} fps={30} durationInFrames={Math.round(R4_SECONDS * 30)} />
  <Composition id="R5" component={R5} width={1080} height={1920} fps={30} durationInFrames={Math.round(R5_SECONDS * 30)} />
  <Composition id="R6" component={R6} width={1080} height={1920} fps={30} durationInFrames={Math.round(R6_SECONDS * 30)} />
  <Composition id="R7" component={R7} width={1080} height={1920} fps={30} durationInFrames={Math.round(R7_SECONDS * 30)} />
  <Composition id="R8" component={R8} width={1080} height={1920} fps={30} durationInFrames={Math.round(R8_SECONDS * 30)} />
  <Composition id="R9" component={R9} width={1080} height={1920} fps={30} durationInFrames={Math.round(R9_SECONDS * 30)} />
  <Composition id="R8v3" component={R8v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R8V3_SECONDS * 30)} />
  <Composition id="R6v3" component={R6v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R6V3_SECONDS * 30)} />
  <Composition id="R10v3" component={R10v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R10V3_SECONDS * 30)} />
  <Composition id="R3v3" component={R3v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R3V3_SECONDS * 30)} />
  <Composition id="R3v4" component={R3v4} width={1080} height={1920} fps={30} durationInFrames={Math.round(R3V4_SECONDS * 30)} />
  <Composition id="R10v4" component={R10v4} width={1080} height={1920} fps={30} durationInFrames={Math.round(R10V4_SECONDS * 30)} />
  <Composition id="R4v3" component={R4v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R4V3_SECONDS * 30)} />
  <Composition id="R5v3" component={R5v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R5V3_SECONDS * 30)} />
  <Composition id="R7v3" component={R7v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R7V3_SECONDS * 30)} />
  <Composition id="R9v3" component={R9v3} width={1080} height={1920} fps={30} durationInFrames={Math.round(R9V3_SECONDS * 30)} />
  <Composition id="R10" component={R10} width={1080} height={1920} fps={30} durationInFrames={Math.round(R10_SECONDS * 30)} />
  </>
);
