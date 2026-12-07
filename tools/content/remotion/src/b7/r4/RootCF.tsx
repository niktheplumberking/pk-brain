import React from "react";
import { Composition } from "remotion";
import { ContactFormReel, CF_FRAMES } from "./ContactForm";
// own entry (isolation from other agents): render with src/b7/r4/index.ts
export const RootCF: React.FC = () => (
  <Composition id="ContactForm" component={ContactFormReel} durationInFrames={CF_FRAMES} fps={30} width={1080} height={1920} />
);
