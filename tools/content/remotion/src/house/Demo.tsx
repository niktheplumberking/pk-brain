import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, registerRoot, staticFile } from "remotion";
import { HouseCaptions, autoChunks } from "./Captions";
import { WORDS } from "../pk32/r26/words_v2";
const W = WORDS.map((w) => ({ ...w }));
const C = autoChunks(W, { keys: ["plumbers", "one", "family", "calls", "follow"] });
const Demo: React.FC = () => (
  <AbsoluteFill style={{ background: "#141414" }}>
    <OffthreadVideo src={staticFile("e32/r26/cam_v2.mp4")} muted />
    <HouseCaptions W={W} chunks={C} y={1390} />
  </AbsoluteFill>
);
const Root: React.FC = () => <Composition id="HouseDemo" component={Demo} width={1080} height={1920} fps={30} durationInFrames={300} />;
registerRoot(Root);
