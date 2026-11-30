// Batch 1 reel #7 SKIT v4 (Nick 30 Nov 16:40 UTC): picture regenerated on Higgsfield MAGI-2 from a still of his real footage so
// both roles really interact; Nick's REAL voice kept; each clip retimed to his voice (/tmp/claude-0/edit/hf7/tools/warp.py).
// Same labels and captions as v3.
// Plan: rules/content-ops/plans/r7v3-plan.md. Footage: the gaze-planned two-role composite (`e31/r7/cam.mp4`, built by
// /tmp/claude-0/edit/b1v3/r7/tools/comp_v3.py from edl.json: listener picked by measured head pose, no source span reused,
// every line whole from one take). The conversation is the hook, so: a locked two-shot (no punch-in, both people and both
// role labels always in frame), the role labels on screen for the whole reel, low captions at leg level, no graphics and
// no sound effects (logged in the plan). Voice untouched (loudness.sh after render).
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "./r7_words31";
import { Captions31, FONT, FPS, buildChunks31 } from "./lib31";

export const R7V4_SECONDS = 1392 / FPS; // 46.40

// ---- role labels: fixed, straight, above each head for the whole reel ----
// Heads (measured over every frame with MediaPipe on both layers): marketer x 220-310, top of head >= ~750;
// plumber x 645-855, top >= ~740. The window glare is x 0-105 (white), so the marketer label starts right of it.
export const LABEL = { y: 680, size: 74, m: 285, p: 775 };
const Label: React.FC<{ text: string; x: number; y?: number }> = ({ text, x, y = LABEL.y }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", fontFamily: FONT, fontWeight: 900,
    fontSize: LABEL.size, letterSpacing: 1, lineHeight: 1, color: "#FFFFFF", whiteSpace: "nowrap",
    textShadow: "0 3px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.55), 0 0 4px rgba(0,0,0,.6)" }}>{text}</div>
);

// ---- captions: ONE line, 1-3 words, one fixed y at leg level (sync wins, lib31) ----
// Legs run y ~1150-1650 (knees ~1170); IG's bottom UI starts ~1420, so the line centre is 1350 (bottom ~1396).
const CAP_Y = 1350;
const SPEC = [
  "Buddy, you just", "got 40,000", "impressions.", "Oh, that's", "actually cool.", "How many calls", "did we get?",
  "Well, impressions", "are something similar", "to the call.", "How many did", "you get?", "Really? Because",
  "I only got", "like two calls", "and both", "calls were", "from the guys", "similar to you.", "Okay, okay, okay.",
  "I got it.", "I'm gonna buy", "you new leads,", "but it's gonna", "cost you 50", "bucks.", "I don't think",
  "you quite match", "the quality", "you described", "so I'm just", "not gonna continue", "working with you.",
  "And I also need", "you to send me", "back my website", "so that I can", "have full control", "over it.", "Okay?",
  "Okay,", "but are you", "sure about that", "because your", "Google profile", "and website", "are under", "our name",
  "and you've signed", "for a 12-month", "contract.", "And this is", "exactly, guys,", "why you should",
  "never ever ask", "for anything else", "rather than call", "and always", "keep everything", "under your full",
  "ownership.", "Yep,", "he is right.",
];
// Exception (coordinator ruling, round 2): P says "And I also need you to send me back" at ~29 chars/s, so 4-word chunks
// replace a 0.38 s / 0.42 s flash pair ("so that I can" follows the ruling too). Logged in the plan.
export const ALLOW4 = ["And I also need", "you to send me", "so that I can"];
const CHUNKS = buildChunks31(WORDS, SPEC, [[0, R7V4_SECONDS]], ALLOW4);
// who speaks: the spoken word takes the speaker's colour (marketer = pink like his tee, plumber = blue like his jeans) so a
// sound-off viewer knows who talks. Still ONE colour change per word (upcoming white -> spoken colour).
// Fix round (review item 3): white 55% upcoming words could not be read on the light jeans / cream chair, so this reel uses
// lib31's outline look: a solid 4 px charcoal ring + drop shadow on every word, upcoming words solid white, spoken words a
// bright speaker colour. Contrast of each fill against its charcoal ring: white 18.1:1, pink 5.8:1, blue 7.1:1 (all >= 4.5).
export const TINT = { on: true, M: "#FF4D88", P: "#4DA6FF" };
export const LOOK = { upcoming: "#FFFFFF", stroke: "#161616", px: 4 };
const byWho = (who: "M" | "P") => CHUNKS.filter((c) => WORDS[c.words[0].i].who === who)
  .map((c) => ({ ...c, words: c.words.map((w) => ({ ...w, key: TINT.on })) }));
const CH_M = byWho("M"), CH_P = byWho("P");

// Two-camera look (review fix, 30 Nov): the 5 generated clips meet at frames 156, 403, 710 and 1104, and the laptop's
// lid flips grey->silver at frame 867 (closing). A locked shot made those read as glitches, so every one of those frames is
// a hard cut between a wide (1.0x) and a tight (1.15x) framing, like a second camera. Origin (540, 900) keeps both heads,
// both labels and the leg-level captions in frame.
// Extra cuts on speaker turns (2.55, 8.6, 17.65, 45.37 s) so no shot runs much past 8 s.
const CUTS = [76, 156, 258, 403, 529, 710, 867, 1104, 1361];
const TIGHT = 1.15, OX = 540, OY = 900;
export const R7v4: React.FC = () => {
  const f = useCurrentFrame();
  const seg = CUTS.filter((c) => f >= c).length;
  const k = seg % 2 === 1 ? TIGHT : 1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${OX}px ${OY}px` }}>
        <OffthreadVideo src={staticFile("e31/r7/cam_hf.mp4")} muted style={{ width: 1080, height: 1920 }} />
      </AbsoluteFill>
      <Label text="MARKETER" x={OX + k * (LABEL.m - OX)} y={OY + k * (LABEL.y - OY)} />
      <Label text="PLUMBER" x={OX + k * (LABEL.p - OX)} y={OY + k * (LABEL.y - OY)} />
      <Captions31 W={WORDS} chunks={CH_M} y={CAP_Y} accent={TINT.M} look={LOOK} />
      <Captions31 W={WORDS} chunks={CH_P} y={CAP_Y} accent={TINT.P} look={LOOK} />
      <Audio src={staticFile("e31/r7/voice.wav")} />
    </AbsoluteFill>
  );
};
