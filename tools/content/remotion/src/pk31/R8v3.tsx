// Batch 1 reel #8 "zero photos of the owners or the crew" (AUDIT, Piper site), v3 restyle after Nick's 30 Nov review.
// Scene plan: rules/content-ops/plans/r8v3-plan.md (block by block, ref per component). Built on pk31 (lib31 + ui31b).
// Nick: his favourite, calm and peaceful, keep the feel; face share at the low end; NO long tight zoom and NO circle
// closing to black (old ~18 s). Audit layout (skill): the site recording full width at the top (browser bar cropped off),
// Nick centred and pushed down under it; full-frame Nick for the rehook, the short reaction and the last line.
// Camera and screen are 2560x1440 on the same clock (the 30 Nov re-cut cuts both). Voice untouched (loudness.sh after).
// His text selections pop a browser extension menu, so while he selects, the page is held on a clean frame of the same
// scroll position and the edit draws the highlights itself (yellow marker, as he says each name).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./r8_words31";
import { SFX } from "./r8_sfx";
import { BrollStill, Captions31, FPS, GFONT, Kinetic, LightStage, MARKER, Scene, SfxTrack, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, sp, useT } from "./lib31";
import { BrowserWindow, enter } from "./ui31b";

export const R8V3_SECONDS = 1098 / FPS; // 36.6: "right?" ends 36.51
const F = (f: number) => f / FPS;
// footage cuts (frames) of the re-cut: 157, 293, 372, 481, 611, 696, 785, 830, 943
const C1 = F(157), C2 = F(293), C3 = F(372), C4 = F(481), C6 = F(696), C7 = F(785), C9 = F(943), END = R8V3_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;
const DOOR = snap(at("who's") - 0.03); // the door photo from "who's the one coming through their door"

// ---- layout modes ----
// split: site panel y 150-1150 (full width), Nick below (face ~316 px wide, eyes at y 1520, centred x 540)
// face: full-frame Nick (the 2560x1440 take filled to 1920 high: the minimum fill, face centred x 540, static)
// scene: door photo (N21) and the Meet Our Team fix (Db canvas)
type Mode = "split" | "face" | "scene";
const MODES: [number, Mode][] = [[0, "split"], [C2, "face"], [C3, "split"], [C4, "face"], [DOOR, "scene"], [C6, "split"], [C7, "scene"], [C9, "face"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };
const SHOW: [number, number][] = [[0, DOOR], [C6, C7], [C9, END]]; // captions on split and face, kinetic on scenes

// ---- camera (source face: x 1273-1326, eyes y 545-637, face box 494 px wide) ----
const FACE = { x: 1300, eyes: 585 };
const LandCam: React.FC<{ s: number; eyesY: number }> = ({ s, eyesY }) => {
  const left = 540 - FACE.x * s, top = eyesY - FACE.eyes * s;
  if (left > 0 || left + 2560 * s < 1080 || top + 1440 * s < 1920) throw new Error(`LandCam does not fill (s ${s})`);
  return (
    <div style={{ position: "absolute", left, top, width: 2560, height: 1440, transformOrigin: "0 0", transform: `scale(${s})` }}>
      <OffthreadVideo src={staticFile("e31/r8/cam.mp4")} muted style={{ width: 2560, height: 1440 }} />
    </div>
  );
};
const FULL_S = 1920 / 1440; // face shots: fill exactly, top edge at 0
const FullFace: React.FC = () => <LandCam s={FULL_S} eyesY={FACE.eyes * FULL_S} />;
const SPLIT_S = 0.64, SPLIT_EYES = 1520; // hair top ~1350, clear of the caption line (1194-1286)

// ---- site panel: page coords are the native 2560x1440 recording; browser chrome (y < 205, measured) is never shown ----
const PANEL = { top: 150, h: 1000 };
const K0 = 1080 / 1220; // z 1: page content x 680-1900 fills the width
const TEAM_Z = 1.6, TEAM_X = 1030, TEAM_Y = 1087; // the Meet the Team names and bios (left column), page y 734-1440
const view = (t: number) => {
  if (t < C2) { // block A: one zoom in on the team after his scroll (1.0-1.3), held to the cut
    const p = interpolate(t, [1.6, 2.3], [0, 1], { ...clamp, easing: easeInOut });
    return { z: 1 + (TEAM_Z - 1) * p, X: 1290 + (TEAM_X - 1290) * p, Y: 770 + (TEAM_Y - 770) * p };
  }
  if (t < C4) return { z: 1, X: 1290, Y: 770 }; // block B: his real scrolls, no zoom
  const p = interpolate(t, [24.9, 25.5], [0, 1], { ...clamp, easing: easeInOut }); // block C: "bold names like this"
  return { z: 1 + (TEAM_Z - 1) * p, X: 1290 + (TEAM_X - 1290) * p, Y: 770 + (TEAM_Y - 770) * p };
};
const HOLD: [number, number, number][] = [[2.7, C2, 75], [24.3, C7, 726]]; // [from, to, clean frame]
type Box = [number, number, number, number];
const HEAD: Record<string, Box> = { james: [700, 990, 1000, 1018], jr: [700, 1130, 952, 1158], austin: [700, 1269, 1105, 1297] };
const NAME: Record<string, Box> = { james: [700, 990, 773, 1018], jr: [700, 1130, 810, 1158], austin: [700, 1269, 787, 1297] };
const MARKS: { a: number; b: number; r: Box; outline?: boolean }[] = [
  { a: at("zero") - 0.03, b: C2, r: [684, 930, 1890, 1396], outline: true }, // "zero photos": the whole Meet the Team block
  { a: at("owners") - 0.03, b: C1, r: HEAD.james }, // "the owners"
  { a: at("crew.") - 0.03, b: C1, r: HEAD.jr }, { a: at("crew.") + 0.05, b: C1, r: HEAD.austin }, // "or the crew"
  { a: at("James") - 0.03, b: C2, r: NAME.james }, { a: at("James", idx("James") + 1) - 0.03, b: C2, r: NAME.jr }, { a: at("Austin") - 0.03, b: C2, r: NAME.austin },
  { a: at("names") - 0.03, b: C7, r: NAME.james }, { a: at("names") + 0.05, b: C7, r: NAME.jr }, { a: at("names") + 0.13, b: C7, r: NAME.austin },
];
const MarkBox: React.FC<{ r: Box; a: number; outline?: boolean; k: number }> = ({ r, a, outline, k }) => {
  const t = useT();
  const p = interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const pad = 6;
  if (outline) return <div style={{ position: "absolute", left: r[0] - pad, top: r[1] - pad, width: r[2] - r[0] + 2 * pad, height: r[3] - r[1] + 2 * pad,
    border: `${5 / k}px solid ${MARKER}`, borderRadius: 14 / k, opacity: p, boxShadow: `0 0 0 ${2 / k}px rgba(0,0,0,.08)` }} />;
  return <div style={{ position: "absolute", left: r[0] - pad, top: r[1] - 2, height: r[3] - r[1] + 4, width: (r[2] - r[0] + 2 * pad) * p, background: MARKER, mixBlendMode: "multiply", borderRadius: 4 }} />;
};
const Panel: React.FC = () => {
  const t = useT();
  const { z, X, Y } = view(t);
  const k = K0 * z;
  const hold = HOLD.find(([a, b]) => t >= a && t < b);
  const vid = <OffthreadVideo src={staticFile("e31/r8/scr.mp4")} muted style={{ width: 2560, height: 1440 }} />;
  if (Y - PANEL.h / 2 / k < 205 - 0.5 || Y + PANEL.h / 2 / k > 1440.5) throw new Error(`panel view leaves the page at ${t.toFixed(2)}`);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: PANEL.top + PANEL.h, background: "white", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.18)" }}>
      <div style={{ position: "absolute", left: 0, top: PANEL.top, width: 1080, height: PANEL.h, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, transformOrigin: "0 0", transform: `translate(${540 - X * k}px, ${PANEL.h / 2 - Y * k}px) scale(${k})` }}>
          {hold ? <Freeze frame={hold[2]}>{vid}</Freeze> : vid}
          {MARKS.filter((m) => t >= m.a && t < m.b).map((m, i) => <MarkBox key={i} r={m.r} a={m.a} outline={m.outline} k={k} />)}
        </div>
      </div>
    </div>
  );
};

// ---- captions: one line of 1-3 words at ONE y for the whole reel (1240): above his hair in the split, under his chin in the face shots ----
const CAP_Y = 1240;
const SPEC = [
  "This plumbing company", "right here shows", "exactly zero", "photos of the", "owners or", "the crew.",
  "We've got our", "buddy James B.,", "we've got", "James B. Jr.,", "and we've got", "Austin B.,",
  "and this all", "seems like a", "nice family", "business, but there", "is not a", "single photo", "throughout the", "whole website.",
  "Look plumbers,", "homeowners", "want to", "actually see",
  "who's the one", "coming through", "their door", "and who's gonna", "help them", "with their", "plumbing issues.",
  "So what you", "can actually do", "instead of", "having bold names", "like this,",
  "next time you're", "on a", "job site,", "take a couple", "of photos", "and use those", "under the", "Meet Our Team", "section.",
  "I mean,", "customers usually", "call real", "plumbers,", "but I guess", "that is simply", "the point, right?",
];
const CHUNKS = buildChunks31(WORDS, SPEC, SHOW);

// ============ the door: who is coming through their door (N21 photoreal still) ============
const Door: React.FC = () => {
  const t = useT();
  const tAnd = at("and", idx("door")) - 0.03;
  const k = (from: string, to: string, gold: string[], fa: number) =>
    <Kinetic W={WORDS} from={idx(from, fa)} to={idx(to, fa)} size={90} dark gold={gold} hideUnspoken style={{ position: "absolute", top: 1170, left: 60, right: 60 }} />;
  return (
    <BrollStill a={DOOR} b={C6} src="img31/r8/door.jpg" from={1.0} to={1.05} origin="45% 30%">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.6) 66%, rgba(0,0,0,.7) 100%)" }} />
      {t < tAnd ? k("who's", "door", ["door"], idx("actually", idx("want"))) : k("and", "issues.", ["help"], idx("door"))}
    </BrollStill>
  );
};

// ============ the fix: take photos on the job site, put them under Meet Our Team (Db canvas + team photo + Chrome page) ============
const WIN = { left: 50, top: 540, w: 980 };
const PHOTO = { left: 84, top: 829, w: 912, h: 607 }; // exactly where the page puts it under the heading
const Fix: React.FC = () => {
  const t = useT();
  const tTake = at("take") - 0.03, tUse = at("use") - 0.03, tMeet = at("Meet") - 0.03;
  const kin = (from: string, to: string, fa: number, mark: string[] = []) =>
    <Kinetic W={WORDS} from={idx(from, fa)} to={idx(to, fa)} size={88} hideUnspoken mark={mark} style={{ position: "absolute", top: 236, left: 60, right: 60 }} />;
  const flash = interpolate(t, [tTake, tTake + 0.05, tTake + 0.35], [0, 1, 0], clamp);
  const ph = sp(t, C7, { damping: 18, stiffness: 200, mass: 0.6 });
  const win = sp(t, tUse, { damping: 18, stiffness: 220, mass: 0.6 });
  const push = lerp(t, C7, C9, 1, 1.05);
  return (
    <LightStage a={C7} b={C9} breathe={0.02}>
      {t < tTake ? kin("next", "site,", 0) : t < tUse ? kin("take", "photos", idx("site,")) : kin("and", "section.", idx("take"), ["Meet", "Our", "Team"])}
      {t >= tUse ? (
        <div style={{ position: "absolute", left: WIN.left, top: WIN.top, opacity: Math.min(1, win * 2), transform: `scale(${0.97 + 0.03 * win})`, transformOrigin: "50% 40%" }}>
          <BrowserWindow w={WIN.w} url="yourplumbing.com/about" tab="Meet Our Team | Your Plumbing Co." pageH={771}>
            <div style={{ padding: "34px 34px 0", fontFamily: GFONT }}>
              <div style={{ fontSize: 62, lineHeight: "72px", fontWeight: 700, color: "#202124", ...enter(t, tMeet, 14) }}>Meet Our Team</div>
            </div>
          </BrowserWindow>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: PHOTO.left, top: PHOTO.top, width: PHOTO.w, height: PHOTO.h, borderRadius: t >= tUse ? 18 : 30, overflow: "hidden",
        boxShadow: t >= tUse ? "none" : "0 40px 90px rgba(30,30,60,.22), 0 8px 20px rgba(30,30,60,.12)", opacity: Math.min(1, ph * 2), transform: `translateY(${40 * (1 - ph)}px)` }}>
        <Img src={staticFile("img31/r8/team.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${push})` }} />
        <AbsoluteFill style={{ background: "white", opacity: flash }} />
      </div>
    </LightStage>
  );
};

export const R8v3: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#F2EEE8" }}>
      {m === "face" ? <FullFace /> : null}
      {m === "split" ? <><LandCam s={SPLIT_S} eyesY={SPLIT_EYES} /><Panel /></> : null}
      <Scene a={DOOR} b={C6}><Door /></Scene>
      <Scene a={C7} b={C9}><Fix /></Scene>
      <Captions31 W={WORDS} chunks={CHUNKS} y={CAP_Y} />
      <Audio src={staticFile("e31/r8/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx31/r8" />
    </AbsoluteFill>
  );
};

export const R8V3_TIMELINE = { C1, C2, C3, C4, C6, C7, C9, END, DOOR, SHOW, CHUNKS: chunkReport(WORDS, CHUNKS) };
