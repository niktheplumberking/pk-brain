// Plumber King brand stages for R3v4 / R10v4 (Nick 1 Dec: "feel like the Plumber King brand, down to the small details").
// Palette: charcoal #141414, white, hot pink #FF3D8B accent (about 60/30/10), Urbanist. Same motion as lib31 LightStage /
// DarkStage (layouts and timing untouched); only the colours change. Local file so the other reels rendering from lib31 stay as
// they are.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { lerp, useT } from "./lib31";

export const CHARCOAL = "#141414";
export const PINK = "#FF3D8B";
export const BRAND_WHITE = "#FFFFFF";
/** charcoal-tinted card shadow (replaces the lavender-tinted rgba(30,30,60) shadows) */
export const CARD_SHADOW = "0 40px 90px rgba(20,20,20,.16), 0 8px 20px rgba(20,20,20,.09)";

/** lib31 LightStage on a WHITE canvas (was the lavender #F6F3F7): same slow breathe-out zoom. */
export const BrandStage: React.FC<{ a: number; b: number; children: React.ReactNode; breathe?: number }> = ({ a, b, children, breathe = 0.06 }) => {
  const t = useT();
  const z = lerp(t, a, b, 1.0, 1 - breathe, Easing.bezier(0.33, 0, 0.2, 1));
  return (
    <AbsoluteFill style={{ background: BRAND_WHITE }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
/** lib31 DarkStage on brand charcoal #141414 (was the brown-black #0A0806) with the pink glow from the bottom edge and grain. */
export const BrandDark: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 3);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {/* the pink glow breathes slowly (review 1 Dec: no still frames on the payoff) */}
      <AbsoluteFill style={{ background: `radial-gradient(120% ${38 + 6 * Math.sin(f / 30 * 1.6)}% at 50% 104%, rgba(255,61,139,.30) 0%, rgba(255,61,139,.10) 38%, rgba(20,20,20,0) 70%)` }} />
      {/* film grain that boils at 10 fps, visible on charcoal (lib31's overlay grain vanished on the dark base and in the encode) */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.09, pointerEvents: "none" }}>
        <filter id={`bg${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={2} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter={`url(#bg${seed})`} />
      </svg>
      {children}
    </AbsoluteFill>
  );
};
