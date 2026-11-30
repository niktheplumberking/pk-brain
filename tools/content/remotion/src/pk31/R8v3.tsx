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
import { BrollStill, CANVAS, Captions31, FPS, GFONT, LightStage, MARKER, Scene, SfxTrack, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, sp, useT } from "./lib31";
import { KineticW as Kinetic } from "./pink31";
import { BrowserWindow, enter } from "./ui31b";

export const R8V3_SECONDS = 1095 / FPS; // 36.5: "right?" ends 36.41 (final pass: 3 silent frames removed before the 23.2 cut)
const F = (f: number) => f / FPS;
// footage cuts (frames) of the re-cut: 157, 293, 372, 481, 611, 696, 785, 830, 943; final pass: frames 693-695 (silence before
// the 23.2 cut) removed from cam, scr and voice, so the cut is now 693 and every later cut is 3 frames earlier
const C1 = F(157), C2 = F(293), C3 = F(372), C4 = F(481), C6 = F(693), C7 = F(782), C9 = F(940), END = R8V3_SECONDS;
// the split returns exactly on the take cut C6 (23.20): one cut, no micro-jump in the small face
const SPL = C6;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;
const DOOR = snap(at("who's") - 0.03); // the door photo from "who's the one coming through their door"
const FAM = snap(at("nice") - 0.03); // back to the site on "nice family business": the site's own "Family owned & operated"
const REAL = snap(at("real") - 0.03), REAL_E = snap(at("that", idx("guess")) - 0.03); // "real plumbers, but I guess": the fixed page

// ---- layout modes (round after Nick's 30 Nov note "bad sfx and lots of things going on, face too zoomed") ----
// The 2560x1440 take can only fill the 9:16 frame at 1.33x (its full height), so the full-frame face shots were as wide as
// the footage allows and still read "too zoomed". They are gone: Nick stays in the audit split (face ~296 px, under the
// site) for the whole reel, and the ending keeps the split with the FIXED page on top ("after"). That also removes six layout
// switches and the rehook push (calmer). Logged departure from the 25 Nov audit layout rule (full-frame rehook/last line).
// split: site panel y 150-1250 (full width), Nick below (face ~296 px wide, eyes at y 1567, centred x 540)
// face: full-frame Nick (the 2560x1440 take filled to 1920 high: the minimum fill, face centred x 540, static)
// scene: door photo (N21) and the Meet Our Team fix (Db canvas)
type Mode = "split" | "after" | "scene";
const MODES: [number, Mode][] = [[0, "split"], [DOOR, "scene"], [SPL, "split"], [C7, "scene"], [C9, "after"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };
const SHOW: [number, number][] = [[0, DOOR], [SPL, C7], [C9, END]]; // captions on the split, kinetic on scenes
void C1; void C3; void C4; void REAL; void REAL_E;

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
const SPLIT_S = 0.6, SPLIT_EYES = 1567; // face ~296 px, hair top ~1410: clear of the caption line (1304-1396)

// ---- site panel: page coords are the native 2560x1440 recording; browser chrome (y < 205, measured) is never shown ----
const PANEL = { top: 150, h: 1100 };
const K0 = 1080 / 1220; // page content x 680-1900 = the panel width at z 1
const PAGE_TOP = 205, PAGE_BOT = 1415; // usable page rows: browser bar above, the screen's black bottom edge below (measured)
const ZB = 1.05, YB = 810; // base view: page y 218-1402, content x 709-1871
const TEAM_Z = 1.6, TEAM_X = 1030, TEAM_Y = 1026; // the Meet the Team names and bios (left column), page y 638-1414
const FAM_ROW: Box = [976, 256, 1228, 290]; // the site's "Family owned & operated" (page coords, static until his scroll at 13.0)
const FZ = { z0: 2.2, z: 650 / (FAM_ROW[2] - FAM_ROW[0]) / K0, X: (FAM_ROW[0] + FAM_ROW[2]) / 2, Y: (FAM_ROW[1] + FAM_ROW[3]) / 2 + 70 }; // row lands at screen y ~520 (below the top 25% band), less white above the page
const FZ_IN_E = at("family") + 0.06, FZ_OUT_A = 12.3, FZ_OUT_E = 12.9;
const view0 = (t: number) => {
  if (t < C2) { // block A: one zoom in on the team after his scroll (1.0-1.3), held to the cut
    const p = interpolate(t, [1.6, 2.3], [0, 1], { ...clamp, easing: easeInOut });
    return { z: ZB + (TEAM_Z - ZB) * p, X: 1290 + (TEAM_X - 1290) * p, Y: YB + (TEAM_Y - YB) * p };
  }
  if (t < C4) { // block B: on "nice family" a slow eased zoom onto the site's own "Family owned & operated" row (650 px wide,
    // text ~52 px, row at screen y ~520), landing on "family"; fully back out 12.30-12.90, before his real scroll at 13.0
    if (t >= FZ_OUT_E || t < FAM) return { z: ZB, X: 1290, Y: YB }; // C2..FAM: the page as he recorded it (split stays)
    const pin = interpolate(t, [FAM, FZ_IN_E], [0, 1], { ...clamp, easing: easeInOut });
    const pout = interpolate(t, [FZ_OUT_A, FZ_OUT_E], [0, 1], { ...clamp, easing: easeInOut });
    const z = ZB + (FZ.z - ZB) * pin, X = 1290 + (FZ.X - 1290) * pin, Y = YB + (FZ.Y - YB) * pin;
    return { z: z + (ZB - z) * pout, X: X + (1290 - X) * pout, Y: Y + (YB - Y) * pout };
  }
  const p = interpolate(t, [24.8, 25.4], [0, 1], { ...clamp, easing: easeInOut }); // block C: "bold names like this" (final pass: -0.1 s with the cut)
  return { z: ZB + (TEAM_Z - ZB) * p, X: 1290 + (TEAM_X - 1290) * p, Y: YB + (TEAM_Y - YB) * p };
};
// final pass (review: the page sat still 14.5-18.6 s): a slow linear push on the page from 14.4 s to the door cut, so the
// picture keeps moving (centre fixed, so the view only shrinks inside the page)
const view = (t: number) => {
  const v = view0(t);
  if (t < 14.4 || t >= DOOR) return v;
  return { ...v, z: v.z * (1 + 0.06 * interpolate(t, [14.4, DOOR], [0, 1], clamp)) };
};
// [from, to, frame]: frame 45 (1.5 s) is the team view with no cursor on the page (same scroll as 24.2 s)
// [C2, FAM]: the split now stays on through "and this all seems like a" (was a face shot): the recording scrolls there, so the
// page is held on the clean frame it shows at FAM (same scroll as the family zoom that follows)
const HOLD: [number, number, number][] = [[1.4, C2, 45], [C2, FAM, Math.round(FAM * FPS) + 1], [23.45, C7, 45]];
type Box = [number, number, number, number];
const HEAD: Record<string, Box> = { james: [700, 990, 1000, 1018], jr: [700, 1130, 952, 1158], austin: [700, 1269, 1105, 1297] };
const NAME: Record<string, Box> = { james: [700, 990, 773, 1018], jr: [700, 1130, 810, 1158], austin: [700, 1269, 787, 1297] };
const ROLE: Record<string, Box> = { james: [788, 990, 1000, 1018], jr: [824, 1130, 952, 1158], austin: [801, 1269, 1105, 1297] };
// ONE pass per block: every mark lands on its word and stays until the block ends (nothing is cleared and re-marked)
const MARKS: { a: number; b: number; r: Box; outline?: boolean }[] = [
  // final pass (review: the outline ran off the right edge): the block runs past the zoomed view (page x 649-1411), so the
  // outline closes at page x 1370 (~45 px inside the frame edge)
  { a: at("zero") - 0.03, b: C2, r: [684, 930, 1370, 1396], outline: true }, // "zero photos": the Meet the Team block
  // (role marks on "owners"/"crew" removed: calmer, one mark per spoken name only)
  { a: at("James") - 0.03, b: C2, r: NAME.james }, { a: at("James", idx("James") + 1) - 0.03, b: C2, r: NAME.jr }, { a: at("Austin") - 0.03, b: C2, r: NAME.austin },
  { a: at("family") - 0.03, b: FZ_OUT_E, r: FAM_ROW }, // "family business": the site's own "Family owned & operated", gone before the scroll
  { a: at("names") - 0.03, b: C7, r: NAME.james }, { a: at("names") + 0.05, b: C7, r: NAME.jr }, { a: at("names") + 0.13, b: C7, r: NAME.austin },
];
const MarkBox: React.FC<{ r: Box; a: number; outline?: boolean; k: number }> = ({ r, a, outline, k }) => {
  const t = useT();
  const p = interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const pad = 6;
  if (outline) return <div style={{ position: "absolute", left: r[0] - pad, top: r[1] - pad, width: r[2] - r[0] + 2 * pad, height: r[3] - r[1] + 2 * pad,
    border: `${5 / k}px solid ${MARKER}`, borderRadius: 14 / k, opacity: p, boxShadow: `0 0 0 ${2 / k}px rgba(0,0,0,.08)` }} />;
  // pink underline under the site's own text (Nick 30 Nov: white text on pink only, so no fill behind the page's dark text)
  return <div style={{ position: "absolute", left: r[0] - 2, top: r[3] + 1, height: 6, width: (r[2] - r[0] + 4) * p, background: MARKER, borderRadius: 3 }} />;
};
const Panel: React.FC = () => {
  const t = useT();
  const { z, X, Y } = view(t);
  const k = K0 * z;
  const hold = HOLD.find(([a, b]) => t >= a && t < b);
  const vid = <OffthreadVideo src={staticFile("e31/r8/scr.mp4")} muted style={{ width: 2560, height: 1440 }} />;
  const famZoom = t >= FAM && t < FZ_OUT_E; // only the "family" zoom may look above the page top: the chrome is clipped to white
  if ((!famZoom && Y - PANEL.h / 2 / k < PAGE_TOP - 0.5) || Y + PANEL.h / 2 / k > PAGE_BOT + 0.5) throw new Error(`panel view leaves the page at ${t.toFixed(2)}`);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: PANEL.top + PANEL.h, background: "white", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.18)" }}>
      <div style={{ position: "absolute", left: 0, top: PANEL.top, width: 1080, height: PANEL.h, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, transformOrigin: "0 0", transform: `translate(${540 - X * k}px, ${PANEL.h / 2 - Y * k}px) scale(${k})` }}>
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(${PAGE_TOP}px 0 ${1440 - PAGE_BOT}px 0)` }}>{hold ? <Freeze frame={hold[2]}>{vid}</Freeze> : vid}</div>
          {MARKS.filter((m) => t >= m.a && t < m.b).map((m, i) => <MarkBox key={i} r={m.r} a={m.a} outline={m.outline} k={k} />)}
        </div>
      </div>
    </div>
  );
};

// ---- captions: one line of 1-3 words at ONE y for the whole reel (1350): above his hair in the split (hair ~1410), on his
// chest under the chin in the face shots (chin ~1240) ----
const CAP_Y = 1350;
const SPEC = [
  "This plumbing company", "right here shows", "exactly zero", "photos of the", "owners or", "the crew.",
  "We've got our", "buddy James B.,", "we've got James", "B. Jr.,", "and we've got", "Austin B.,",
  "and this all", "seems like a", "nice family", "business, but there", "is not a", "single photo", "throughout the", "whole website.",
  "Look plumbers,", "homeowners want", "to actually see",
  "who's the one", "coming through", "their door", "and who's gonna", "help them", "with their", "plumbing issues.",
  "So what you", "can actually do", "instead of having", "bold names", "like this,",
  "next time you're", "on a", "job site,", "take a couple", "of photos", "and use those", "under the", "Meet Our Team", "section.",
  "I mean, customers", "usually call", "real plumbers,", "but I guess", "that is simply", "the point, right?",
];
const CHUNKS = buildChunks31(WORDS, SPEC, SHOW);
// "So what you" alone would read 0.38 s (23.29-23.67): "can" is moved into it after the build (reviewer's regroup, 30 Nov),
// so "So what you can" reads 23.29-23.85 (0.56 s) and "actually do" 23.85-24.39 (0.54 s). Nothing shows before "So".
{
  const k = CHUNKS.findIndex((x) => x.text === "So what you"); const n = CHUNKS[k + 1];
  if (k < 0 || !n || n.text !== "can actually do") throw new Error("So what you / can actually do");
  const can = n.words.shift()!; CHUNKS[k].words.push(can); CHUNKS[k].text = "So what you can"; CHUNKS[k].b = WORDS[n.words[0].i].s;
  n.a = WORDS[n.words[0].i].s; n.text = "actually do";
}
// ============ the door: who is coming through their door (N21 photoreal still) ============
const Door: React.FC = () => {
  const t = useT();
  const tAnd = at("and", idx("door")) - 0.03;
  const k = (from: string, to: string, gold: string[], fa: number) =>
    <Kinetic W={WORDS} from={idx(from, fa)} to={idx(to, fa)} size={90} dark gold={gold} hideUnspoken style={{ position: "absolute", top: 1170, left: 60, right: 60 }} />;
  return (
    <BrollStill a={DOOR} b={SPL} src="img31/r8/door.jpg" from={1.0} to={1.05} origin="45% 30%">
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
  const ph = lerp(t, C7, C7 + 0.3, 0, 1); // settles 40 px upward; fully opaque on the cut frame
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
        boxShadow: t >= tUse ? "none" : "0 40px 90px rgba(30,30,60,.22), 0 8px 20px rgba(30,30,60,.12)", transform: `translateY(${40 * (1 - ph)}px)` }}>
        <Img src={staticFile("img31/r8/team.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${push})` }} />
        <AbsoluteFill style={{ background: "white", opacity: flash }} />
      </div>
    </LightStage>
  );
};

// ============ the ending ("I mean, customers usually call real plumbers, but I guess that is simply the point, right?"):
// the audit split stays, with the FIXED page (Meet Our Team + the crew photo) where the site was, so the reel ends on the
// result, calm, with no more layout switches. Same page as the fix scene, moved up into the panel (one cut at C9). ============
const AFTER_DY = 252 - WIN.top; // the 896 px tall page group sits centred in the panel band (150-1250)
const After: React.FC = () => {
  const t = useT();
  // final pass (review: 5.2 s static ending): a slow linear push on the fixed page, the picture keeps moving to the end
  const z = lerp(t, C9, END, 1, 1.08, (x) => x);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: PANEL.top + PANEL.h, background: CANVAS, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.18)" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${AFTER_DY}px) scale(${z})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: WIN.left, top: WIN.top }}>
          <BrowserWindow w={WIN.w} url="yourplumbing.com/about" tab="Meet Our Team | Your Plumbing Co." pageH={771}>
            <div style={{ padding: "34px 34px 0", fontFamily: GFONT, fontSize: 62, lineHeight: "72px", fontWeight: 700, color: "#202124" }}>Meet Our Team</div>
          </BrowserWindow>
        </div>
        <div style={{ position: "absolute", left: PHOTO.left, top: PHOTO.top, width: PHOTO.w, height: PHOTO.h, borderRadius: 18, overflow: "hidden" }}>
          <Img src={staticFile("img31/r8/team.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.05)" }} />
        </div>
      </div>
    </div>
  );
};

export const R8v3: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#F2EEE8" }}>
      {m === "split" ? <><LandCam s={SPLIT_S} eyesY={SPLIT_EYES} /><Panel /></> : null}
      {m === "after" ? <><LandCam s={SPLIT_S} eyesY={SPLIT_EYES} /><After /></> : null}
      <Scene a={DOOR} b={SPL}><Door /></Scene>
      <Scene a={C7} b={C9}><Fix /></Scene>
      <Captions31 W={WORDS} chunks={CHUNKS} y={CAP_Y} />
      <Audio src={staticFile("e31/r8/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx31/r8" />
    </AbsoluteFill>
  );
};

export const R8V3_TIMELINE = { C1, C2, C3, C4, C6, SPL, C7, C9, END, DOOR, FAM, REAL, REAL_E, SHOW, CHUNKS: chunkReport(WORDS, CHUNKS) };
