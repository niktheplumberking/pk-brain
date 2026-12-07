// Reel #11 "Designed before paid" v4 (Nick's 7 Dec general notes, BRIEF2; he has not reviewed #11 yet). Changes from v3
// ("Story 11 - v3"), nothing else:
// 1. One attention block: the headlines over the canvas and above his head ("BEFORE HE PAID", "NO PITCH. I DESIGNED IT.",
//    "NAME + NUMBER ON TOP", "THE DESIGN STARTED IT") are gone; captions carry those beats. "1 CALL = YES." stays only while he
//    says "that one call to get a final yes" and the captions hide there; captions also hide behind TRUST ME and on the closing
//    me-vs-you graphic (both are text graphics that tell the point word by word).
// 2. Captions = house component (white+pink on his footage, charcoal+pink on the white canvas), one y (1330) for the reel.
// 3. Our site (Plumbing by Paul): the hook card and the canvas open on the HERO. Only the logo/name and the phones are covered,
//    with clean charcoal bars (also the van and yard signs, which carry the name + number, and the photo caption with names).
//    The pink "HIS NAME / HIS NUMBER" labels are gone (text on the screen next to captions).
// 5. Take check: at the start of "Most people would call that dumb" (cut 3.8 s) he looks down for ~0.4 s and the raw has no
//    other take of the line as scripted (the other two ramble: "And I know that most of the people would say..."). The hook
//    card now grows into the full hero design on the light canvas for "Most people would call that dumb, but" and his face
//    returns on "here's why I did it." (eyes on the lens).
// 6. No zoom jump at "And I guess" (continuous footage): one slow push instead.
// 7. (7 Dec, Nick: client names + logos may show on the hero) hero_clean.png = the hero with NO charcoal bars (logo, phones,
//    van, yard signs all visible). Caption chunk "right at the top." (0.79 s) -> "With the plumber's name" / "and phone number right
//    at the top." (both >= 0.8 s).
// 8. v5 (independent review, 7 Dec): design takes over at 2.40 s (covers the look-away 2.47-2.87); captions ONE line, 46 px, y 1490
//    (clear of his mic hand and his hands on the desk); "= YES." up 1.2 s; thump 2 dB lower.
// 4. Sound: no music; house set only (pop, whoosh, thump), fresh downloads in sfx32/r11/v4.
// Batch 2 reel #11 "My story 1: I designed his site before he paid" (STORY), v1. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Signature (this reel only): a Figma-style design canvas with a cursor and selection boxes on OUR real design work.
// Real work shown: Plumber King's approved Figma design for a client homepage (file QbPRX8MU5AA6peTerdP5gg, page 45:562; screenshots
// taken read-only through the Figma MCP on 5 Dec 2026): the whole-file overview (13 page sections, unreadable at this size), the
// top of "Home - Desktop 1440" (utility bar + header), and the frames "H2 Router" and "H5 Services" (first row only). Per the brief
// only the header, "What's going on at your place?" and "What we fix" are shown. The client's name/logo, phone numbers and licence
// line are covered by clean brand-colour bars baked into the image (pink = name / number, charcoal = other identifiers); nothing
// is blurred. No faces, no staff names. It is never framed as a client review and no client result is claimed.
// Beats: hook face (slide-in + sit-down, filming-doc note) with the whole Figma file above his head -> face -> "TRUST ME" behind his
// head (person matte) -> canvas: frames fill in ("design it myself") -> zoom: cursor selects the name, then the number -> face ->
// canvas scrolls down the sections ("the design started the conversation") -> face with "1 CALL -> YES." above his head ->
// face -> dark stage: his story vs the viewer's (DESIGN / 1 CALL / YES  vs  ESTIMATE / FOLLOW-UP / THE JOB).
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, interpolate } from "remotion";
import { WORDS } from "./words";
import { SFX } from "./sfx_v4";
import { WrapCaptions } from "../house7/WrapCaptions";
import { specChunks } from "../../house/chunks";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, clamp, easeInOut, easeOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";

const CAM = "e32/r11/cam.mp4";
export const R11V4_FRAMES = 902; // 30.07 s: "job." ends 29.97 (natural end), 3 frames of tail
const END = R11V4_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- scene windows (from the words + the cut list in cut3/edl3.json)
const T_CARD = on("plumber's");             // 1.45 the real header frame lands above his head (v2: one big readable thing)
const T_CARD_END = 2.4; // v5 (review 7 Dec): the full-screen design takes over at 2.40 s, before he looks away (2.47-2.87, "website / before") - v4 was on("Most")
const S2 = on("Most");                      // 3.89 face (footage cut at 3.80)
const S3 = on("Since");
const T_BACK = on("here's"); // v4: face returns here (he looks down at the start of the shot, 3.8-4.3 s)                     // 6.57 TRUST ME behind him
const S4 = on("I", idx("me", 30));          // 9.69 canvas (v2: on "I" so NO PITCH holds 2.84 s)
const S5 = on("the", idx("With"));          // 12.53 zoom on the header (headline swap)
const S6 = on("And", idx("top."));          // 15.01 face
const S7 = on("The", idx("me.", 60));       // 16.49 canvas scrolls
const S8 = on("but", idx("me", 70));        // 19.09 face, 1 CALL -> YES
const S9 = on("And", idx("yes."));          // 21.92 face
const S10 = on("That", idx("you."));        // 23.29 dark stage

// ---------------------------------------------------------------- camera on the face shots (face x ~540, eyes y ~1010 seated)
const SHOTS: Shot[] = [
  { a: 0, b: S2, z: 1.0, x: 540, y: 960, push: { at: 0.9, d: 2.9, z: 1.05, why: "slow push as he sits down into the hook" } },
  { a: S2, b: S3, z: 1.14, x: 540, y: 1010 },
  { a: S3, b: S4, z: 1.0, x: 540, y: 960, push: { at: S3, d: S4 - S3, z: 1.03, why: "breathing push under TRUST ME (matte moves with it)" } },
  { a: S6, b: S7, z: 1.14, x: 540, y: 1010, push: { at: S6, d: S7 - S6, z: 1.18, why: "lean in on 'here's what it taught me'" } },
  // v4: one slow push from "but I still needed" to the end of "goes for you." (v3 jumped 1.0 -> 1.14 at "And I guess" with no
  // footage cut: a zoom jump while he keeps talking reads as a fake cut, Nick's Edu 4 note)
  { a: S8, b: S10, z: 1.0, x: 540, y: 960, push: { at: S8, d: S10 - S8, z: 1.07, why: "slow push to the YES and 'same goes for you'" } },
];
const faceAt = (t: number) => (t < S4 && !(t >= T_CARD_END && t < T_BACK)) || (t >= S6 && t < S7) || (t >= S8 && t < S10);

// ---------------------------------------------------------------- captions: word by word, ONE y (1330), x 150-890, every scene
const CAP_Y = 1490, CAP_SIZE = 54; // v6: ONE line at 54 px (v5 46 px was too small) on the laptop lid: below the mic hand (y <= ~1400), above his hands on the desk (y >= ~1540) and the IG overlay (> 1580)
const SPEC = ["I designed the plumber's", "whole website before", "he even *paid me.", "Most people would call that", "*dumb but here's why I did it.", "Since pretty much every", "agency nowadays tells", "to the plumber *trust *me", "I decided to stop *pitching and", "to design the website *myself.", "With the plumber's name", "and phone number", "right at the *top.", "And here's what it taught me.", "The *design and upfront", "value started the", "conversation for me", "but I still needed that", "*one *call to get a final *yes.", "And I guess", "the same goes for you.", "That *estimate that you gave", "to your customer is", "gonna open the doors", "for you but you still have", "to give them a *follow-up *call", "in order to close the *job."];
const CUTS = [0.9, 3.8, 6.4333, 16.4667]; // footage cuts on his face (cut3/edl3.json); 12.33, 14.17, 14.9 fall under the canvas (audio-only)
// v6: caption cuts = only the cuts the viewer sees (3.8 s and T_BACK sit under the design hold; S6 = canvas -> face right before "And")
const CHUNKS = specChunks(W, SPEC, { cuts: [0.9, 6.4333, 16.4667, S4, S7, S8, S10].sort((x, y) => x - y) });
const T_ONE = on("one");
const CAP_HIDE: [number, number][] = [[on("agency"), S4], [T_ONE, S9], [S10, END + 1]];
const capTheme = (t: number): "dark" | "light" => ((t >= T_CARD_END && t < T_BACK) || (t >= S4 && t < S6) || (t >= S7 && t < S8) ? "light" : "dark");

// ---------------------------------------------------------------- shared pieces
/** one headline per scene, charcoal (or white on dark) Urbanist 900, the *word in pink; lands on its scene's first frame */
const Headline: React.FC<{ a: number; text: string; y: number; size?: number; dark?: boolean }> = ({ a, text, y, size = 78, dark = false }) => {
  const t = useT();
  const p = sp(t, a, { damping: 16, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: size,
      lineHeight: 1.02, letterSpacing: -2, color: dark ? "#FFFFFF" : CHARCOAL, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 26}px)` }}>
      {text.split(" ").map((w, k) => (
        <span key={k} style={{ color: w.startsWith("*") ? PINK : undefined }}>{w.replace(/^\*/, "")}{" "}</span>
      ))}
    </div>
  );
};
/** the OS arrow cursor, tip at (x, y) in screen px */
const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <svg width={54} height={74} viewBox="0 0 18 25" style={{ position: "absolute", left: x - 2, top: y - 2, transform: `scale(${1 - 0.12 * press})`, transformOrigin: "2px 2px",
    filter: "drop-shadow(0 4px 6px rgba(0,0,0,.35))" }}>
    <path d="M1 1 L1 19 L5.6 14.8 L8.6 22 L11.6 20.7 L8.7 13.7 L15 13.7 Z" fill="#111" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
);
const FIG_BLUE = "#0D99FF"; // Figma's selection blue
/** Figma selection: 2 px blue box, 4 white handles, the size pill under it (screen px) */
const Selection: React.FC<{ x: number; y: number; w: number; h: number; p: number; size: string }> = ({ x, y, w, h, p, size }) => {
  if (p <= 0) return null;
  const hd = 14;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", inset: -3, border: `4px solid ${FIG_BLUE}` }} />
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([u, v], k) => (
        <div key={k} style={{ position: "absolute", left: u * w - hd / 2 - 1, top: v * h - hd / 2 - 1, width: hd, height: hd, background: "#fff", border: `3px solid ${FIG_BLUE}` }} />
      ))}
      <div style={{ position: "absolute", left: "50%", top: h + 18, transform: "translateX(-50%)", background: FIG_BLUE, color: "#fff", fontFamily: FONT,
        fontWeight: 700, fontSize: 30, padding: "4px 12px", borderRadius: 6, whiteSpace: "nowrap" }}>{size}</div>
    </div>
  );
};

// ---------------------------------------------------------------- S1: the real homepage header (our Figma frame), big and readable
// crop of "Home - Desktop 1440": design x 108-530, y 26-160 (ends after "Service areas", before "Our work": no cut words) (logo covered by the pink HIS NAME bar + the nav menu)
const HookCard: React.FC = () => {
  const t = useT();
  if (t < T_CARD || t >= T_CARD_END) return null;
  const p = sp(t, T_CARD, { damping: 15, stiffness: 190, mass: 0.7 });
  const drift = lerp(t, T_CARD, T_CARD_END, 1.0, 1.05, easeInOut);
  // v4: the HERO of our design (design x 100-1340, y 0-860), logo/phones under charcoal bars, no headline (one block)
  const X0 = 100, Y0 = 0, CW = 1240, CH = 860, W0 = 800, s = W0 / CW, H0 = Math.round(CH * s);
  return (
    <div style={{ position: "absolute", left: 140, top: 210, width: W0, height: H0, borderRadius: 26, overflow: "hidden", background: "#FFFFFF",
      boxShadow: "0 30px 70px rgba(20,20,20,.35), 0 0 0 6px #FFFFFF", opacity: Math.min(1, p * 2),
      transform: `translateY(${(1 - p) * -120}px) rotate(${(1 - p) * -3}deg)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${drift})`, transformOrigin: "30% 40%" }}>
        <Img src={staticFile("e32/r11/hero_clean.png")} style={{ position: "absolute", left: -X0 * s, top: -Y0 * s, width: 1440 * s, height: 1400 * s, maxWidth: "none" }} />
      </div>
    </div>
  );
};

// v4: "Most people would call that dumb, but": the hero design full width on the light canvas (image only, captions below it)
const DesignHold: React.FC = () => {
  const t = useT();
  const a = T_CARD_END;
  const p = sp(t, a, { damping: 18, stiffness: 220, mass: 0.6 });
  const z = lerp(t, a, T_BACK, 1.0, 1.05, easeInOut);
  const W0 = 1040, s = W0 / 1440, H0 = Math.round(1000 * s);
  return (
    <AbsoluteFill style={{ background: "#F5F5F5" }}>
      <div style={{ position: "absolute", left: 20, top: 260, width: W0, height: H0, borderRadius: 22, overflow: "hidden", background: "#FFFFFF",
        boxShadow: "0 24px 60px rgba(20,20,20,.18)", transform: `scale(${(0.86 + 0.14 * p) * z})`, transformOrigin: "50% 40%", opacity: Math.min(1, p * 2) }}>
        <Img src={staticFile("e32/r11/hero_clean.png")} style={{ position: "absolute", left: 0, top: 0, width: 1440 * s, height: 1400 * s, maxWidth: "none" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S3: TRUST ME behind his head (person matte on top)
const MATTE_F0 = 195; // matte webm = cam frames 195-296
const TrustBehind: React.FC = () => {
  const t = useT();
  const a = on("agency"), fill = on("trust");
  const p = sp(t, a, { damping: 17, stiffness: 160, mass: 0.8 });
  const f = sp(t, fill, { damping: 12, stiffness: 300, mass: 0.5 });
  const z = lerp(t, a, S4, 0.96, 1.04, easeInOut);
  const line = (txt: string, top: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 300, lineHeight: 1,
      letterSpacing: -10, color: f > 0 ? `rgba(255,61,139,${Math.min(1, f * 1.5)})` : "rgba(0,0,0,0)", WebkitTextStroke: `6px ${f > 0.5 ? PINK : CHARCOAL}` }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p * 2), transform: `scale(${z * (1 + 0.06 * Math.sin(Math.PI * Math.min(1, f)))})`, transformOrigin: "50% 40%" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 92, color: CHARCOAL }}>
        what every agency says:</div>
      {line("TRUST", 370)}
      {line("ME.", 650)}
    </AbsoluteFill>
  );
};
const MatteCam: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      <Sequence from={MATTE_F0} layout="none">
        <OffthreadVideo src={staticFile("e32/r11/matte_trust.webm")} transparent muted style={{ width: 1080, height: 1920 }} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the design canvas (one continuous object for S4, S5, S7)
// canvas units = design px of the 1440 frame. Frames: F1 = top of "Home - Desktop 1440" (utility bar + header, 0-128),
// F2 = "H2 Router" (0-530), F3 = "H5 Services" (0-760, heading + first row). Gaps of 160 between frames, as on a Figma page.
const F1 = { y: 0, h: 1000 }, F2 = { y: 1160, h: 530 }, F3 = { y: 1850, h: 760 }; // v4: F1 = header + HERO
type CamS = { cx: number; cy: number; z: number };
const YC = 730; // screen y of the camera centre (graphics live in y 285-1262; captions below)
const V_ALL: CamS = { cx: 720, cy: 1305, z: 0.35 };
const V_OPEN: CamS = { cx: 720, cy: 500, z: 0.74 }; // v3: the canvas opens on header + "What's going on", full width
const V_LOGO: CamS = { cx: 330, cy: 92, z: 1.75 };
const V_PHONE: CamS = { cx: 1060, cy: 86, z: 1.75 };
const V_TOP: CamS = V_OPEN;
const V_F2: CamS = { cx: 720, cy: F2.y + 265, z: 0.7 };
const V_F3: CamS = { cx: 720, cy: F3.y + 400, z: 0.68 };
const mix = (a: CamS, b: CamS, p: number, dip = 0): CamS => ({ cx: a.cx + (b.cx - a.cx) * p, cy: a.cy + (b.cy - a.cy) * p, z: (a.z + (b.z - a.z) * p) * (1 - dip * Math.sin(Math.PI * p)) });
const T_F1 = on("pitching"), T_F2 = on("design", idx("and", idx("pitching"))), T_F3 = on("website", idx("pitching")), T_IN = on("myself.");
const T_SEL1 = at("name") - 0.06, T_PAN = on("and", idx("name")), T_SEL2 = at("phone") + 0.04, T_OUT = on("right");
const canvasCam = (t: number): CamS => {
  if (t < S6) {
    if (t < T_F2) return { ...V_OPEN, z: V_OPEN.z * lerp(t, S4, T_F2, 1, 1.04, easeInOut) };
    if (t < T_IN) return mix({ ...V_OPEN, z: V_OPEN.z * 1.04 }, V_ALL, lerp(t, T_F2, T_F2 + 0.45, 0, 1, easeInOut)); // zooms out as H5 lands
    if (t < T_PAN) return mix(V_ALL, V_LOGO, lerp(t, T_IN, T_IN + 0.62, 0, 1, easeInOut));
    if (t < T_OUT) return mix(V_LOGO, V_PHONE, lerp(t, T_PAN, T_PAN + 0.4, 0, 1, easeInOut), 0.25);
    const c = mix(V_PHONE, V_TOP, lerp(t, T_OUT, T_OUT + 0.55, 0, 1, easeInOut));
    return { ...c, z: c.z * lerp(t, T_OUT + 0.55, S6, 1, 1.04, easeInOut) };
  }
  // S7: scroll down through the sections while he says the design started the conversation
  const a1 = S7 + 0.25, a2 = on("started"), a3 = on("conversation");
  if (t < a2) return mix(V_TOP, V_F2, lerp(t, a1, a1 + 0.7, 0, 1, easeInOut));
  const c = mix(V_F2, V_F3, lerp(t, a2, a3 + 0.3, 0, 1, easeInOut));
  return { ...c, z: c.z * lerp(t, a3 + 0.3, S8, 1, 1.05, easeInOut) };
};
const toScreen = (c: CamS, x: number, y: number) => ({ x: 540 + (x - c.cx) * c.z, y: YC + (y - c.cy) * c.z });
// v2: a frame is never shown empty: it appears complete (content and box together) on its word; labels hide while zoomed in
// (at z > 0.72 the left edge of the frames leaves the screen and the labels would be cut off).
const FrameBox: React.FC<{ y: number; h: number; label: string; fillAt: number; z: number; children: React.ReactNode }> = ({ y, h, label, fillAt, z, children }) => {
  const t = useT();
  if (t < fillAt) return null;
  const p = sp(t, fillAt, { damping: 16, stiffness: 260, mass: 0.5 });
  const lab = interpolate(z, [0.7, 0.73], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1440, height: h, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 40}px)` }}>
      <div style={{ position: "absolute", left: 0, top: -44, fontFamily: FONT, fontWeight: 600, fontSize: 30, color: "#7A7A7A", whiteSpace: "nowrap", opacity: lab }}>{label}</div>
      <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", boxShadow: "0 2px 10px rgba(0,0,0,.08)", overflow: "hidden" }}>{children}</div>
    </div>
  );
};
const Canvas: React.FC = () => {
  const t = useT();
  const c = canvasCam(t);
  // cursor path (screen px): during the build it visits each frame as it fills, then rides to the logo and the phone
  const scr = (x: number, y: number) => toScreen(c, x, y);
  let cur = scr(1300, 900);
  const path: [number, number, number][] = [[S4, 1300, 100], [T_F1, 1000, 520], [T_F2, 1100, 1400], [T_IN, 1100, 1400],
    [T_SEL1 - 0.25, 182, 94], [T_PAN, 182, 94], [T_SEL2 - 0.12, 1200, 84], [S6, 1200, 84]];
  if (t < S6) {
    for (let k = 0; k < path.length - 1; k++) {
      const [a, x0, y0] = path[k], [b, x1, y1] = path[k + 1];
      if (t >= a && t < b) {
        const q = lerp(t, a, Math.min(b, a + 0.45), 0, 1, easeInOut);
        cur = scr(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q);
      }
    }
  }
  const press = (a: number) => (t >= a && t < a + 0.14 ? 1 : 0);
  const sel1 = t >= T_SEL1 && t < S6 ? sp(t, T_SEL1, { damping: 20, stiffness: 400, mass: 0.4 }) : 0;
  const sel2 = t >= T_SEL2 && t < S6 ? sp(t, T_SEL2, { damping: 20, stiffness: 400, mass: 0.4 }) : 0;
  const L = toScreen(c, 118, 34), P = toScreen(c, 1142, 60);
  return (
    <AbsoluteFill style={{ background: "#F5F5F5" }}>
      {/* the canvas lives in y 285-1262 so it never runs under the caption line */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1262, overflow: "hidden",
        WebkitMaskImage: "linear-gradient(rgba(0,0,0,0) 200px, #000 250px, #000 1200px, rgba(0,0,0,0) 1262px)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 1800, transformOrigin: "0 0",
          transform: `translate(${540 - c.cx * c.z}px, ${YC - c.cy * c.z}px) scale(${c.z})` }}>
          <FrameBox y={F1.y} h={F1.h} label="Home - Desktop 1440" fillAt={S4} z={c.z}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 1000, overflow: "hidden" }}>
              <Img src={staticFile("e32/r11/hero_clean.png")} style={{ width: 1440, height: 1400 }} />
            </div>
          </FrameBox>
          <FrameBox y={F2.y} h={F2.h} label="H2 Router" fillAt={T_F2} z={c.z}>
            <Img src={staticFile("e32/r11/h2_router.png")} style={{ width: 1440, height: 530 }} />
          </FrameBox>
          <FrameBox y={F3.y} h={F3.h} label="H5 Services" fillAt={T_F3} z={c.z}>
            <Img src={staticFile("e32/r11/h5_services.png")} style={{ width: 1440, height: 760 }} />
          </FrameBox>
        </div>
        <Selection x={L.x} y={L.y} w={128 * c.z} h={120 * c.z} p={sel1} size="128 × 120" />
        <Selection x={P.x} y={P.y} w={168 * c.z} h={48 * c.z} p={sel2} size="168 × 48" />
        {t < S6 ? <Cursor x={cur.x} y={cur.y} press={press(T_SEL1) + press(T_SEL2)} /> : null}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S8: 1 CALL -> YES. in the wall space above his head
const OneCall: React.FC = () => {
  const t = useT();
  const a = T_ONE, y = on("to", idx("one")); // v5: "= YES." lands on "to get a final yes" (1.2 s up, was 0.47 s)
  const p = sp(t, a, { damping: 16, stiffness: 220, mass: 0.6 });
  const q = sp(t, y, { damping: 11, stiffness: 320, mass: 0.5 });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: FONT, fontWeight: 900, lineHeight: 0.95 }}>
      <div style={{ fontSize: 190, letterSpacing: -6, color: CHARCOAL, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)` }}>1 CALL</div>
      <div style={{ fontSize: 210, letterSpacing: -6, color: PINK, opacity: t < y ? 0 : Math.min(1, q * 2), transform: `scale(${0.7 + 0.3 * q})`,
        textShadow: "0 10px 40px rgba(255,61,139,.45)" }}>= YES.</div>
    </div>
  );
};

// ---------------------------------------------------------------- S10: his story vs the viewer's (dark stage)
const Node: React.FC<{ x: number; y: number; text: string; a: number; dim?: boolean; hot?: boolean }> = ({ x, y, text, a, dim, hot }) => {
  const t = useT();
  const p = sp(t, a, { damping: 15, stiffness: 260, mass: 0.55 });
  if (t < a) return null;
  return (
    <div style={{ position: "absolute", left: x - 260, width: 520, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 84,
      letterSpacing: -2, color: hot ? PINK : "#FFFFFF", opacity: (dim ? 0.42 : 1) * Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px) scale(${0.85 + 0.15 * p})`,
      textShadow: hot ? "0 0 40px rgba(255,61,139,.6)" : undefined }}>{text}</div>
  );
};
const Arrow: React.FC<{ x: number; y0: number; y1: number; a: number; dim?: boolean }> = ({ x, y0, y1, a, dim }) => {
  const t = useT();
  const p = lerp(t, a, a + 0.35, 0, 1);
  if (p <= 0) return null;
  const y = y0 + (y1 - y0) * p;
  return (
    <svg width={80} height={1920} style={{ position: "absolute", left: x - 40, top: 0, opacity: dim ? 0.42 : 1 }}>
      <line x1={40} y1={y0} x2={40} y2={y} stroke={dim ? "#FFFFFF" : PINK} strokeWidth={8} strokeLinecap="round" />
      {p > 0.95 ? <path d={`M18 ${y1 - 22} L40 ${y1} L62 ${y1 - 22}`} stroke={dim ? "#FFFFFF" : PINK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};
const Story: React.FC = () => {
  const t = useT();
  const z = lerp(t, S10, END, 1.0, 1.04, easeInOut);
  const LX = 280, RX = 790, R1 = 470, R2 = 720, R3 = 970;
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 40%" }}>
        <Headline a={S10} text="SAME FOR *YOU" y={150} size={96} dark />
        <div style={{ position: "absolute", left: LX - 200, width: 400, top: 330, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 88, color: "rgba(255,255,255,.55)" }}>me</div>
        <div style={{ position: "absolute", left: RX - 200, width: 400, top: 330, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 88, color: PINK }}>you</div>
        <Node x={LX} y={R1} text="DESIGN" a={S10} dim />
        <Arrow x={LX} y0={R1 + 105} y1={R2 - 15} a={S10} dim />
        <Node x={LX} y={R2} text="1 CALL" a={S10} dim />
        <Arrow x={LX} y0={R2 + 105} y1={R3 - 15} a={S10} dim />
        <Node x={LX} y={R3} text="YES" a={S10} dim />
        <Node x={RX} y={R1} text="ESTIMATE" a={on("estimate")} />
        <Arrow x={RX} y0={R1 + 105} y1={R2 - 15} a={on("open")} />
        <Node x={RX} y={R2} text="FOLLOW-UP" a={on("follow-up")} />
        <Arrow x={RX} y0={R2 + 105} y1={R3 - 15} a={on("order")} />
        <Node x={RX} y={R3} text="THE JOB" a={on("close")} hot />
      </AbsoluteFill>
    </BrandDark>
  );
};

// ---------------------------------------------------------------- composition
export const R11v4: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {faceAt(t) ? <Cam src={CAM} shots={SHOTS} /> : null}
      {t >= S3 && t < S4 ? <><TrustBehind /><MatteCam /></> : null}
      <HookCard />
      {t >= T_CARD_END && t < T_BACK ? <DesignHold /> : null}
      {(t >= S4 && t < S6) || (t >= S7 && t < S8) ? <Canvas /> : null}
      {t >= T_ONE && t < S9 ? <OneCall /> : null}
      {t >= S10 ? <Story /> : null}
      <WrapCaptions W={W} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} theme={capTheme} hide={CAP_HIDE} x0={160} x1={900} maxLines={1} />
      <Audio src={staticFile("e32/r11/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx32/r11/v4" />
    </AbsoluteFill>
  );
};
/** audio only (voice + effects, exactly the mix gains of R11v4): fast level fixes without re-rendering the frames */
export const R11v4Audio: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("e32/r11/voice.wav")} />
    <SfxTrack rows={SFX} dir="sfx32/r11/v4" />
  </AbsoluteFill>
);
