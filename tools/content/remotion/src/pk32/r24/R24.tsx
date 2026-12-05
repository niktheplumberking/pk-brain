// Batch 2 reel #24 "Educational 2: which homepage gets the call, A or B" (EDU), v3. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Signature (this reel only): the A/B split with a pick. Two REAL plumbing homepages, captured with Playwright at 390 px mobile
// (DPR 6) on 5 Dec 2026, names / logos / phone number covered by solid bars in each site's own colour (not our clients):
//   A = a plumber (its copy says "greater Richmond area") whose H1 is "WELCOME TO <name>";  B = a Texas plumber whose H1 is "Quality Plumbers in Groves, TX and
//   the Surrounding Areas". Every word and number visible on them is what the live sites show; nothing is added inside the UI.
// v2 (reviewer 5 Dec): head trimmed 0.40 s; the two head titles at 89% width above his head (hook + answer); full-screen site
// scenes masked above y 1230 so captions never sit on a site; headline "Do you come to MY town?" on the mumbly line; new music
// bed (funk guitar); no typed card on the CTA; clean colour bars instead of blur; "their name" box from the dive.
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX, MUSIC } from "./sfx";
import { Cam, FONT, FPS, HAND, Scene, Shot, SfxTrack, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";
import { interpolate } from "remotion";

const CAM = "e32/r24/cam.mp4";
const IMG_A = "e32/r24/a_m.jpg", IMG_B = "e32/r24/b_m.jpg";
const OW = 1170; // capture basis width (390 css px x 3); the files are 2x that (DPR 6), the maths stays in this basis
// footage cuts of the v2 cut (head trimmed 12 frames; s): 3.8333 5.8333 6.9 10.6 11.7667 12.7333 13.9667 14.7 19.3 21.2 26.0667 27.1333 27.5333
const C_SPLIT = 3.8333, C_FACE2 = 12.7333, C_J1 = 13.9667, C_J2 = 14.7, C_ZOOM = 19.3, C_PAY = 21.2, C_CTA = 26.0667, C_J3 = 27.1333, C_J4 = 27.5333;
export const R24_FRAMES = 870; // 29.00 s: "website." ends 29.00 (audio already at -47 dB)
const END = R24_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- camera on the face shots (face x ~572, head top ~886, chin ~1231)
const SHOTS: Shot[] = [
  { a: 0, b: C_SPLIT, z: 1.0, x: 540, y: 960, push: { at: 0, d: C_SPLIT, z: 1.04, why: "gentle move from frame 1 on the question" } },
  { a: C_FACE2, b: C_J1, z: 1.0, x: 540, y: 960 },
  { a: C_J1, b: C_J2, z: 1.06, x: 560, y: 930 },
  { a: C_J2, b: C_ZOOM, z: 1.0, x: 540, y: 960, push: { at: 15.7, d: 3.5, z: 1.04, why: "slow push from the answer 'B' to 'one thing'" } },
  { a: C_CTA, b: C_J3, z: 1.06, x: 560, y: 930 },
  { a: C_J3, b: C_J4, z: 1.0, x: 540, y: 960 },
  { a: C_J4, b: END + 1, z: 1.06, x: 560, y: 930 },
];
const faceAt = (t: number) => (t < C_SPLIT) || (t >= C_FACE2 && t < C_ZOOM) || t >= C_CTA;

// ---------------------------------------------------------------- captions: word by word, one fixed y, every scene
const CAP_Y = 1350, CAP_SIZE = 76, CAP_L = 150, CAP_W = 740; // x 150-890: clear of the IG buttons (x > 900)
const SPEC = ["Which plumber's home page", "gets the call first?", "Is it A or perhaps *B?",
  "Take a guess", "and try to be real.", "What does each one say?", "The first one says", "*welcome *to and their *name,",
  "while the second one", "has quality plumbers", "in *Groves, *Texas.", "So which one", "gets the call?",
  "Of course it's a *B", "because a homeowner", "in a hurry wants", "to know only one thing.",
  "Do you service?", "Yes, you service.", "Your *name tells them", "who you are,", "but your *head *title", "has to say what",
  "*area you cover.", "Now if you comment", "the word *title,", "I'll write one", "for your website."];
type Cap = { a: number; b: number; words: { i: number; key: boolean }[]; len: number };
const CAPS: Cap[] = (() => {
  let i = 0;
  const cs = SPEC.map((line) => ({ a: 0, b: 0, len: line.replace(/\*/g, "").length, words: line.split(" ").map((tok) => {
    const c = tok.replace(/^\*/, ""); if (W[i].w !== c) throw new Error(`caption mismatch ${c} vs ${W[i].w}`);
    return { i: i++, key: tok.startsWith("*") };
  }) }));
  if (i !== W.length) throw new Error("captions do not cover every word");
  cs.forEach((c, k) => { const s = W[c.words[0].i].s; c.a = k === 0 ? 0 : Math.min(s, Math.max(W[cs[k - 1].words.slice(-1)[0].i].e + 0.03, s - 0.3)); });
  cs.forEach((c, k) => { c.b = k + 1 < cs.length ? cs[k + 1].a : END; });
  return cs;
})();
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const Captions: React.FC = () => {
  const t = useT();
  const c = CAPS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const face = faceAt(t); // pink keywords only off the face shots (his shirt is pink)
  const fs = Math.min(CAP_SIZE, Math.floor(1480 / c.len)); // one line always (long chunks set a little smaller)
  return (
    <div style={{ position: "absolute", left: CAP_L, width: CAP_W, top: CAP_Y, transform: "translateY(-50%)", display: "flex", flexWrap: "nowrap",
      justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: fs, letterSpacing: -1.4, lineHeight: 1.08, whiteSpace: "nowrap" }}>
      {c.words.map((w) => {
        const s = W[w.i].s - 0.03;
        const p = sp(t, s, { damping: 14, stiffness: 320, mass: 0.45 });
        return (
          <span key={w.i} style={{ margin: `0 ${fs * 0.12}px`, color: w.key && !face ? PINK : "#FFFFFF", opacity: t < s ? 0 : Math.min(1, p * 2.5),
            display: "inline-block", transform: `translateY(${(1 - p) * 14}px) scale(${0.86 + 0.14 * p})`,
            textShadow: `${ring(3.5, CHARCOAL)}, 0 6px 16px rgba(0,0,0,.45)` }}>{W[w.i].w}</span>
        );
      })}
    </div>
  );
};
/** a soft charcoal band behind the caption line on bright full-screen UI */
const CapBand: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1170, height: 380,
    background: "linear-gradient(rgba(20,20,20,0), rgba(20,20,20,.92) 36%, rgba(20,20,20,.92) 66%, rgba(20,20,20,0))" }} />
);

// ---------------------------------------------------------------- pieces
const Badge: React.FC<{ l: string; size: number; style?: React.CSSProperties }> = ({ l, size, style }) => (
  <div style={{ position: "absolute", width: size, height: size, borderRadius: 999, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 900,
    fontSize: size * 0.62, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${size * 0.08}px ${size * 0.25}px rgba(0,0,0,.35)`,
    border: `${Math.max(2, size * 0.05)}px solid #FFFFFF`, ...style }}>{l}</div>
);
/** a real phone capture shown in a rounded window: x,y,w,h in the parent's units; the capture is scaled to the window width */
const Phone: React.FC<{ src: string; x: number; y: number; w: number; h: number; label: string; style?: React.CSSProperties; glow?: number }> =
  ({ src, x, y, w, h, label, style, glow = 0 }) => {
    const k = w / 1080;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 56 * k, overflow: "hidden", background: "#000",
          boxShadow: `0 ${40 * k}px ${90 * k}px rgba(0,0,0,.45), 0 0 0 ${Math.max(2, 10 * k)}px rgba(255,255,255,.9), 0 0 0 ${(10 + 16 * glow) * k}px rgba(255,61,139,${glow}), 0 0 ${120 * k * glow}px rgba(255,61,139,${0.7 * glow})` }}>
          <Img src={staticFile(src)} style={{ width: w, display: "block" }} />
        </div>
        <Badge l={label} size={190 * k} style={{ left: -50 * k, top: -50 * k }} />
      </div>
    );
  };

// ---------------------------------------------------------------- the A/B canvas (one continuous object, 0 - 13.13 s)
const PW = 1080, PH = 2246, BX = 1140, S = PW / OW; // phone width/height in canvas px, B's x, capture -> canvas scale
type CamS = { cx: number; cy: number; z: number };
const SPLIT: CamS = { cx: 1110, cy: 1706, z: 0.463 }; // phones y 170-1210
const A_VIEW: CamS = { cx: 540, cy: 947, z: 1.0 };
const B_VIEW: CamS = { cx: BX + 540, cy: 1771, z: 1.0 };
const rectOf = (c: CamS, x: number) => ({ x: 540 + (x - c.cx) * c.z, y: 960 + (0 - c.cy) * c.z, w: PW * c.z, h: PH * c.z });
/** site scenes never reach the caption line: everything below y 1150 fades out by y 1235 */
const SITE_MASK: React.CSSProperties = { WebkitMaskImage: "linear-gradient(#000 0px, #000 1150px, transparent 1235px)", maskImage: "linear-gradient(#000 0px, #000 1150px, transparent 1235px)" };
const T_DIVE = 5.90, T_PAN = 9.34;
const mixCam = (a: CamS, b: CamS, p: number, dip = 0): CamS => ({ cx: a.cx + (b.cx - a.cx) * p, cy: a.cy + (b.cy - a.cy) * p, z: a.z + (b.z - a.z) * p - dip * Math.sin(Math.PI * p) });
const canvasCam = (t: number): CamS => {
  if (t < T_DIVE) return SPLIT;
  if (t < T_PAN) {
    const p = lerp(t, T_DIVE, T_DIVE + 0.55, 0, 1, easeInOut);
    const c = mixCam(SPLIT, A_VIEW, p);
    return { ...c, z: c.z * (1 + 0.05 * lerp(t, T_DIVE + 0.55, T_PAN, 0, 1, easeInOut)) };
  }
  const zA = 1.05;
  const p = lerp(t, T_PAN, T_PAN + 0.6, 0, 1, easeInOut);
  const c = mixCam({ ...A_VIEW, z: zA }, B_VIEW, p, 0.3);
  return { ...c, z: c.z * (1 + 0.06 * lerp(t, T_PAN + 0.6, C_FACE2, 0, 1, easeInOut)) };
};
/** a pink line that draws under a word (canvas or screen units) */
const Under: React.FC<{ a: number; x0: number; x1: number; y: number; h: number }> = ({ a, x0, x1, y, h }) => {
  const t = useT();
  if (t < a) return null;
  const p = lerp(t, a, a + 0.3, 0, 1);
  return <div style={{ position: "absolute", left: x0, top: y, width: (x1 - x0) * p, height: h, borderRadius: h, background: PINK, boxShadow: "0 4px 18px rgba(255,61,139,.55)" }} />;
};
const handText: React.CSSProperties = { fontFamily: HAND, fontWeight: 700, color: PINK, textShadow: `${ring(3, "#FFFFFF")}, 0 10px 30px rgba(0,0,0,.45)` };

// capture-basis boxes (measured on the 1170-wide capture)
const A_WELCOME = { x0: 247, x1: 924, y1: 494 }, A_NAME = { x0: 190, y0: 532, x1: 994, y1: 787 };
const B_GROVES = { x0: 747, x1: 1083, y0: 1386, y1: 1469 };

const ABCanvas: React.FC = () => {
  const t = useT();
  const tWelcome = on("welcome"), tName = T_DIVE + 0.5, tGroves = on("Groves,"); // reviewer: "their name" box from the dive
  if (t < T_DIVE) {
    // the full-screen split (charcoal), masked above y 1230
    const sa = rectOf(SPLIT, 0), sb = rectOf(SPLIT, BX);
    const g = sp(t, C_SPLIT - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
    return (
      <AbsoluteFill style={SITE_MASK}>
        <AbsoluteFill style={{ transform: `scale(${0.94 + 0.06 * g})`, transformOrigin: "50% 40%" }}>
          <Phone src={IMG_A} label="A" {...sa} />
          <Phone src={IMG_B} label="B" {...sb} />
          {t >= C_SPLIT + 0.35 ? <Cursor /> : null}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const c = canvasCam(t);
  return (
    <AbsoluteFill style={SITE_MASK}>
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - c.cx * c.z}px, ${960 - c.cy * c.z}px) scale(${c.z})` }}>
      <Phone src={IMG_A} label="A" x={0} y={0} w={PW} h={PH} />
      <Phone src={IMG_B} label="B" x={BX} y={0} w={PW} h={PH} />
      <Under a={tWelcome} x0={A_WELCOME.x0 * S} x1={A_WELCOME.x1 * S} y={A_WELCOME.y1 * S + 6} h={16} />
      <NameBracket a={tName} />
      <Under a={tGroves} x0={BX + B_GROVES.x0 * S} x1={BX + B_GROVES.x1 * S} y={B_GROVES.y1 * S + 4} h={16} />
    </AbsoluteFill>
    </AbsoluteFill>
  );
};
const NameBracket: React.FC<{ a: number }> = ({ a }) => {
  const t = useT();
  if (t < a) return null;
  const p = sp(t, a, { damping: 13, stiffness: 240, mass: 0.5 });
  const x0 = A_NAME.x0 * S, y0 = A_NAME.y0 * S, w = (A_NAME.x1 - A_NAME.x0) * S, h = (A_NAME.y1 - A_NAME.y0) * S;
  return (
    <>
      <div style={{ position: "absolute", left: x0 - 14, top: y0 - 10, width: w + 28, height: h + 20, borderRadius: 26, border: `10px solid ${PINK}`,
        boxShadow: "0 0 40px rgba(255,61,139,.5)", opacity: Math.min(1, p * 2), transform: `scale(${1.12 - 0.12 * p})` }} />
      <div style={{ position: "absolute", left: x0, width: w, top: y0 + h + 26, textAlign: "center", fontSize: 120, lineHeight: 1, ...handText,
        opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px) rotate(-3deg)` }}>their name</div>
    </>
  );
};
/** an undecided pointer that drifts between A and B on "take a guess" */
const Cursor: React.FC = () => {
  const t = useT();
  const t0 = C_SPLIT + 0.35, e = Math.min(1, (t - t0) / 0.3);
  const x = 540 + 200 * Math.sin((t - t0) * 3.2) - 20, y = 760 + 40 * Math.sin((t - t0) * 2.1);
  return (
    <svg width={88} height={110} viewBox="0 0 24 30" style={{ position: "absolute", left: x, top: y, opacity: e, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.5))" }}>
      <path d="M2 2 L2 24 L8 18.5 L12 28 L16 26.3 L12 17 L20 17 Z" fill="#FFFFFF" stroke={CHARCOAL} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
};

// ---------------------------------------------------------------- the two head titles as crops (face payoff + split payoff)
const CROP_A = { x0: 150, y0: 370, x1: 1020, y1: 800 }, CROP_B = { x0: 40, y0: 1340, x1: 1130, y1: 1630 };
type Crop = typeof CROP_A;
const TitleCrop: React.FC<{ src: string; c: Crop; w: number; label: string; glow?: number; under?: number; style?: React.CSSProperties }> =
  ({ src, c, w, label, glow = 0, under, style }) => {
    const k = w / (c.x1 - c.x0), h = (c.y1 - c.y0) * k;
    return (
      <div style={{ position: "relative", width: w, height: h, ...style }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 28, overflow: "hidden",
          boxShadow: `0 30px 70px rgba(0,0,0,.42), 0 0 0 4px rgba(255,255,255,.9), 0 0 0 ${4 + 10 * glow}px rgba(255,61,139,${glow}), 0 0 ${90 * glow}px rgba(255,61,139,${0.7 * glow})` }}>
          <Img src={staticFile(src)} style={{ position: "absolute", width: OW * k, left: -c.x0 * k, top: -c.y0 * k }} />
        </div>
        {under !== undefined ? <Under a={under} x0={(B_GROVES.x0 - c.x0) * k} x1={(B_GROVES.x1 - c.x0) * k} y={(B_GROVES.y1 - c.y0) * k + 2} h={12} /> : null}
        <Badge l={label} size={104} style={{ left: -38, top: -38 }} />
      </div>
    );
  };

// S4 + S5 (face): the titles above his head; "B" wins, A falls away
const T_W = 960, T_X = 60, TA_Y = 70, TB_Y = 600; // 89% of the width: A 70-544, B 600-855 (head top ~886)
const DIM = "brightness(0.42) saturate(0.6)";
/** S0 hook: the two real head titles land above his head; each lights up on "A" / "B" */
const HookTitles: React.FC = () => {
  const t = useT();
  const tA = on("A"), tB = on("B?");
  const la = sp(t, 0.0, { damping: 15, stiffness: 190, mass: 0.6 }), lb = sp(t, 0.12, { damping: 15, stiffness: 190, mass: 0.6 });
  const aOn = t >= tA && t < tB, bOn = t >= tB;
  return (
    <>
      <div style={{ position: "absolute", left: T_X, top: TA_Y, opacity: Math.min(1, la * 2), filter: bOn ? DIM : undefined,
        transform: `translateY(${(1 - la) * -120}px) rotate(${(1 - la) * -5}deg) scale(${1 + (aOn ? 0.04 * sp(t, tA) : 0)})` }}>
        <TitleCrop src={IMG_A} c={CROP_A} w={T_W} label="A" glow={aOn ? 0.9 : 0} />
      </div>
      <div style={{ position: "absolute", left: T_X, top: TB_Y, opacity: Math.min(1, lb * 2), filter: aOn ? DIM : undefined,
        transform: `translateY(${(1 - lb) * -120}px) rotate(${(1 - lb) * 5}deg) scale(${1 + (bOn ? 0.04 * sp(t, tB) : 0)})` }}>
        <TitleCrop src={IMG_B} c={CROP_B} w={T_W} label="B" glow={bOn ? 0.9 : 0} />
      </div>
    </>
  );
};
/** S4 + S5 (face): the same two titles; on "B" A falls away and B takes the top */
const FaceTitles: React.FC = () => {
  const t = useT();
  const tB = on("B", idx("course")), tOne = on("one", idx("only"));
  const pin = sp(t, C_FACE2 - 0.05, { damping: 16, stiffness: 220, mass: 0.6 });
  // v3: A leaves completely (0.3 s, fully off-frame) before B moves; no frame where they overlap
  const fall = t < tB ? 0 : lerp(t, tB, tB + 0.3, 0, 1, Easing2);
  const tMove = tB + 0.32;
  const glow = t < tB ? 0 : Math.min(1, sp(t, tB, { damping: 13, stiffness: 200, mass: 0.6 }));
  const win = t < tMove ? 0 : sp(t, tMove, { damping: 15, stiffness: 190, mass: 0.6 });
  const tHurry = on("hurry");
  const pulse = t < tHurry ? 0 : Math.sin(Math.min(1, (t - tHurry) / 0.5) * Math.PI); // B settles with a small beat on "hurry"
  const wB = T_W + 40 * win, xB = T_X - 20 * win, yB = TB_Y - 330 * win;
  return (
    <>
      {fall < 1 ? (
        <div style={{ position: "absolute", left: T_X, top: TA_Y, opacity: (1 - fall) * Math.min(1, pin * 2),
          transform: `translate(${-fall * 1150}px, ${fall * 40}px) rotate(${-fall * 10}deg) scale(${0.95 + 0.05 * pin})`, filter: t >= tB ? `grayscale(${fall}) brightness(${1 - 0.5 * fall})` : undefined }}>
          <TitleCrop src={IMG_A} c={CROP_A} w={T_W} label="A" />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: xB, top: yB, opacity: Math.min(1, pin * 2), transform: `scale(${(0.95 + 0.05 * pin) * (1 + 0.035 * pulse)})`, transformOrigin: "50% 50%" }}>
        <TitleCrop src={IMG_B} c={CROP_B} w={wB} label="B" glow={glow} under={tOne} />
      </div>
    </>
  );
};
const Easing2 = easeInOut;

// S6: "Do you service?" - the camera sits on B's head title, a hand-drawn ring on "Groves, TX" on "Yes"
const ServiceZoom: React.FC = () => {
  const t = useT();
  const z = lerp(t, C_ZOOM, C_PAY, 1.0, 1.05, easeInOut), cx = BX + 540, cy = 1066 + 530 / z; // hero card top at y 430
  const tYes = on("Yes,");
  const q = sp(t, C_ZOOM - 0.03, { damping: 15, stiffness: 230, mass: 0.5 }); // one headline held for the whole scene
  const ringP = t < tYes ? 0 : lerp(t, tYes, tYes + 0.45, 0, 1, easeOut);
  const gx = BX + ((B_GROVES.x0 + B_GROVES.x1) / 2) * S, gy = ((B_GROVES.y0 + B_GROVES.y1) / 2) * S;
  const L = 2 * Math.PI * 135; // approx perimeter of the ellipse
  return (
    <BrandDark>
      <AbsoluteFill style={SITE_MASK}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - cx * z}px, ${960 - cy * z}px) scale(${z})` }}>
        <Phone src={IMG_B} label="B" x={BX} y={0} w={PW} h={PH} />
        <Under a={-1} x0={BX + B_GROVES.x0 * S} x1={BX + B_GROVES.x1 * S} y={B_GROVES.y1 * S + 4} h={16} />
        <svg width={560} height={260} viewBox="-280 -130 560 260" style={{ position: "absolute", left: gx - 280, top: gy - 130, overflow: "visible" }}>
          <ellipse cx={-12} cy={0} rx={172} ry={78} fill="none" stroke={PINK} strokeWidth={11} strokeLinecap="round" transform="rotate(-4)"
            strokeDasharray={L} strokeDashoffset={L * (1 - ringP)} style={{ filter: "drop-shadow(0 0 14px rgba(255,61,139,.7))" }} />
        </svg>
      </AbsoluteFill>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 470, background: `linear-gradient(${CHARCOAL} 0%, ${CHARCOAL} 80%, rgba(20,20,20,0) 100%)` }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 120, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 112, lineHeight: 1.04,
        letterSpacing: -2, color: "#FFFFFF", opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 24}px)` }}>
        Do you come to<br /><span style={{ color: PINK }}>MY town?</span></div>
    </BrandDark>
  );
};

// S7: the payoff - name (who you are) vs head title (what area you cover)
const Payoff: React.FC = () => {
  const t = useT();
  const tWho = on("who"), tBut = on("but", idx("are,")), tHead = on("head"), tArea = on("area");
  const a0 = sp(t, C_PAY - 0.05, { damping: 16, stiffness: 220, mass: 0.6 });
  const bIn = sp(t, tBut, { damping: 15, stiffness: 200, mass: 0.6 });
  const who = sp(t, tWho, { damping: 13, stiffness: 240, mass: 0.5 });
  const area = sp(t, tArea, { damping: 13, stiffness: 240, mass: 0.5 });
  const head = sp(t, tHead, { damping: 13, stiffness: 240, mass: 0.5 });
  const dimA = t < tBut ? 1 : 1 - 0.45 * Math.min(1, bIn);
  return (
    <BrandDark>
      <div style={{ position: "absolute", left: 50, top: 130, opacity: Math.min(1, a0 * 2) * dimA, transform: `scale(${0.94 + 0.06 * a0})` }}>
        <TitleCrop src={IMG_A} c={CROP_A} w={980} label="A" />
      </div>
      <div style={{ position: "absolute", left: 50, width: 980, top: 628, textAlign: "center", fontSize: 104, lineHeight: 1, ...handText,
        opacity: (t < tWho ? 0 : Math.min(1, who * 2)) * dimA, transform: `translateY(${(1 - who) * 24}px) rotate(-2deg)` }}>who you are</div>
      {t >= tBut ? (
        <>
          <div style={{ position: "absolute", left: 50, width: 980, top: 752, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, letterSpacing: 6,
            color: "#FFFFFF", opacity: t < tHead ? 0 : Math.min(1, head * 2) }}>YOUR HEAD TITLE</div>
          <div style={{ position: "absolute", left: 50, top: 826, opacity: Math.min(1, bIn * 2), transform: `translateY(${(1 - bIn) * 260}px)` }}>
            <TitleCrop src={IMG_B} c={CROP_B} w={980} label="B" glow={t >= tHead ? Math.min(1, head) : 0} under={tArea} />
          </div>
          <div style={{ position: "absolute", left: 60, width: 960, top: 1106, textAlign: "center", fontSize: 104, lineHeight: 1, ...handText,
            opacity: t < tArea ? 0 : Math.min(1, area * 2), transform: `translateY(${(1 - area) * 24}px) rotate(-2deg)` }}>what area you cover</div>
        </>
      ) : null}
    </BrandDark>
  );
};

// S8 (face): the comment word
const CTA: React.FC = () => {
  const t = useT();
  const tC = on("comment"), tT = on("title,");
  const c = sp(t, tC, { damping: 14, stiffness: 240, mass: 0.5 });
  const k = sp(t, tC, { damping: 12, stiffness: 220, mass: 0.55 }); // v3: TITLE comes up together with "comment the word"
  const hit = t < tT ? 0 : Math.sin(Math.min(1, (t - tT) / 0.4) * Math.PI); // and gets a beat when he says "title" (pop sfx)
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: "#FFFFFF",
        letterSpacing: 2, textShadow: `${ring(3, CHARCOAL)}, 0 8px 22px rgba(0,0,0,.45)`, opacity: t < tC ? 0 : Math.min(1, c * 2), transform: `translateY(${(1 - c) * 20}px)` }}>
        comment the word</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 236, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 250, lineHeight: 1,
        color: PINK, letterSpacing: interpolate(k, [0, 1], [70, -6], clamp), textShadow: `${ring(5, "#FFFFFF")}, 0 18px 50px rgba(0,0,0,.45)`,
        opacity: t < tC ? 0 : Math.min(1, k * 2), transform: `scale(${(0.85 + 0.15 * k) * (1 + 0.08 * hit)})` }}>TITLE</div>
    </>
  );
};

export const R24: React.FC = () => {
  const t = useT();
  const face = faceAt(t);

  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {face ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C_SPLIT} b={C_FACE2}><BrandDark>{null}</BrandDark></Scene>
      <Scene a={0} b={C_SPLIT}><HookTitles /></Scene>
      <Scene a={C_SPLIT} b={C_FACE2}><ABCanvas /></Scene>
      <Scene a={C_FACE2} b={C_ZOOM}><FaceTitles /></Scene>
      <Scene a={C_ZOOM} b={C_PAY}><ServiceZoom /></Scene>
      <Scene a={C_PAY} b={C_CTA}><Payoff /></Scene>
      <Scene a={C_CTA} b={END + 1}><CTA /></Scene>
      <Captions />
      <Audio src={staticFile("e32/r24/voice.wav")} />
      <SfxTrack rows={SFX as any} dir="sfx32/r24" />
      <EnvSfx rows={MUSIC as any} dir="sfx32/r24" />
    </AbsoluteFill>
  );
};
export const R24_TIMELINE = { C_SPLIT, T_DIVE, T_PAN, C_FACE2, C_ZOOM, C_PAY, C_CTA, END,
  CAPS: CAPS.map((c) => ({ a: +c.a.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.words.map((w) => W[w.i].w).join(" ") })) };
