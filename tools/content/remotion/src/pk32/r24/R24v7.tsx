// Reel #24 "Homepage A or B" (Educational 2: which plumber homepage gets the call first, A or B; comment word TITLE).
// v7 = Nick's review 7 Dec 2026 applied to v3 (R24.tsx keeps v3 for history). What changed and why:
// 1. He points UP-RIGHT on "A" and UP-LEFT on "B" (frames 2.2-3.6 s): so A sits RIGHT and B LEFT everywhere (hook, split,
//    canvas, face). The hook shows the two real homepages (hero screens) side by side above his head, not text crops.
//    Fresh unmasked captures (Playwright 390 px mobile, DPR 6, 7 Dec): names may show for these prospect sites (Nick OK'd),
//    so no cover boxes. A = smithcoplumbing.com ("WELCOME TO SMITH CO PLUMBING LLC"), B = jimsnellmasterplumber.com
//    ("Quality Plumbers in Groves, TX and the Surrounding Areas"). Nothing is added inside the UI.
// 2+3. New take for "Of course it's a B ... only one thing. Do you cover his service area?" (raw 301.9-308.6 s): one
//    continuous eyes-on-camera take replaces the stumbled "homeowner" take and the mumbled "Do you service?" line.
// 4. CTA: the second attempt (raw 365.2-368.3 s, eyes on camera, pointing) replaces the first one where he turned away.
// v7 review fixes (independent review 7 Dec, same file/composition): new eyes-on-camera take of "So which one gets the call?"
// (raw 249.8-251.67) with no inner cut (the v3 one had a punch-in over a cut inside the phrase); the canvas holds over "So"
// (he turns into the lens) and the face starts on "which"; the H take keeps its pause after "B," (no inner jump) and the
// split holds over "Of course it's a" (eyes down while smiling) until he is back on the lens at "B"; 0.067 s of the real
// pause restored before "quality"; payoff graphic held until "comment" ("what area you cover" ~2.3 s), comment card from
// there to the end (captions hidden); B window clear of his crown; merged caption chunks; tail 0.13 s.
// General: no music; house captions (one y); one attention block (captions hidden while the payoff and TITLE graphics
// talk; no hand-written labels / headline over captions); house sfx (4 in 29 s, fresh downloads).
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, interpolate } from "remotion";
import { WORDS9 } from "./words9";
import { SFX9 } from "./sfx9";
import { Cam, FONT, FPS, HAND, Scene, Shot, SfxTrack, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";
import { HouseCaptions, HChunk, HWord } from "../../house/Captions";

const DIR = "e32/r24/v9";
const CAM = `${DIR}/cam.mp4`;
const IMG_A = `${DIR}/a.jpg`, IMG_B = `${DIR}/b.jpg`;
const OW = 1170; // capture basis width (390 css px x 3); the files are 2x that (DPR 6), the maths stays in this basis
// v8 cut (s): v3 0-12.80 | "So which one gets the call?" take 12.80-14.667 | H take 14.667-19.467 | 19.467-21.167 (cut at the
// sentence end "thing. | Do you", under the screen change) | payoff 21.167-26.033 | CTA footage 26.033-29.00
// v9 polish: the two pauses around "So which one gets the call?" trimmed by 2 frames each (~0.22 s), so everything from
// 12.80 s moves -0.067 s and everything from the H take -0.133 s
const C_SPLIT = 3.8333, C_FACE2 = 13.4333, C_H = 14.5333, C_FACE3 = 15.3667, C_ZOOM = 19.3333;
export const R24_FRAMES = 866; // 28.87 s: tail 0.10 s after "website." decays
const END = R24_FRAMES / FPS;
const W = WORDS9 as unknown as HWord[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;
const C_PAY = on("Your"); // the payoff graphic starts on "Your" (both sides are graphics, so the scene change needs no footage cut)
const C_CTA = on("comment"); // payoff graphic holds over "Now if you"; the face + comment card start on "comment" (eyes on lens)

// ---------------------------------------------------------------- camera on the face shots (face x ~572, head top ~886, chin ~1231)
const SHOTS: Shot[] = [
  { a: 0, b: C_SPLIT, z: 1.0, x: 540, y: 960, push: { at: 0, d: C_SPLIT, z: 1.04, why: "gentle move from frame 1 on the question" } },
  { a: C_FACE2, b: C_H, z: 1.0, x: 540, y: 960 },
  { a: C_FACE3, b: C_ZOOM, z: 1.0, x: 540, y: 960, push: { at: C_FACE3, d: C_ZOOM - C_FACE3, z: 1.04, why: "slow push from the answer 'B' to 'one thing'" } },
  { a: C_CTA, b: END + 1, z: 1.0, x: 540, y: 960, push: { at: C_CTA, d: END - C_CTA, z: 1.04, why: "slow push on the ask" } },
];
const faceAt = (t: number) => (t < C_SPLIT) || (t >= C_FACE2 && t < C_H) || (t >= C_FACE3 && t < C_ZOOM) || t >= C_CTA;

// ---------------------------------------------------------------- captions: house component, one y for the whole reel
const CAP_Y = 1350, CAP_SIZE = 56; // 56: the longest chunk ("So which one gets the call?", 27 chars) stays inside x 160-900
// merged chunks (review): >= 0.8 s where speech allows; he speaks ~18-23 chars/s in places, so a few stay above 17 cps
const SPEC = ["Which plumber's home page", "gets the call first?", "Is it *A or perhaps *B?",
  "Take a guess and", "try to be real.", "What does each one say?", "The first one says", "*welcome *to and their *name,",
  "while the second one has", "quality plumbers", "in *Groves, *Texas.", "So which one gets the call?",
  "Of course it's a *B", "because a homeowner", "in a hurry wants to know", "only one thing.",
  "Do you cover", "his *service *area?", "Your name tells them", "who you are,", "but your head title", "has to say",
  "what area you cover.", "Now if you comment", "the word title,", "I'll write one", "for your website."];
const CHUNKS: HChunk[] = (() => {
  let i = 0;
  const cs = SPEC.map((line) => ({ text: line.replace(/\*/g, ""), a: 0, b: 0, words: line.split(" ").map((tok) => {
    const c = tok.replace(/^\*/, ""); if (!W[i] || W[i].w !== c) throw new Error(`caption mismatch ${c} vs ${W[i]?.w}`);
    return { i: i++, key: tok.startsWith("*") };
  }) }));
  if (i !== W.length) throw new Error("captions do not cover every word");
  cs.forEach((c, k) => { c.a = k === 0 ? 0 : W[c.words[0].i].s - 0.03; });
  // a chunk shorter than 0.8 s may hold up to 0.1 s into the next word: the next chunk then shows a beat late (never early)
  cs.forEach((c, k) => { const n = cs[k + 1]; if (n && n.a - c.a < 0.8) n.a = Math.min(c.a + 0.8, W[n.words[0].i].s + 0.1); });
  cs.forEach((c, k) => { const last = W[c.words[c.words.length - 1].i]; c.b = k + 1 < cs.length ? cs[k + 1].a : END; c.b = Math.min(c.b, Math.max(last.e + 0.6, c.a + 0.8)); });
  return cs;
})();
// one attention block: the payoff graphic (its own words) and then the comment card replace the captions to the end
const HIDE: [number, number][] = [[C_PAY, END + 1]];

// ---------------------------------------------------------------- pieces
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const Badge: React.FC<{ l: string; size: number; style?: React.CSSProperties }> = ({ l, size, style }) => (
  <div style={{ position: "absolute", width: size, height: size, borderRadius: 999, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 900,
    fontSize: size * 0.62, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${size * 0.08}px ${size * 0.25}px rgba(0,0,0,.35)`,
    border: `${Math.max(2, size * 0.05)}px solid #FFFFFF`, ...style }}>{l}</div>
);
/** a real phone capture in a rounded window: x,y,w,h in the parent's units; the capture is scaled to the window width */
const Phone: React.FC<{ src: string; x: number; y: number; w: number; h: number; label: string; style?: React.CSSProperties; glow?: number; badge?: number }> =
  ({ src, x, y, w, h, label, style, glow = 0, badge }) => {
    const k = w / 1080;
    const bs = badge ?? 190 * k;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: Math.max(18, 56 * k), overflow: "hidden", background: "#000",
          boxShadow: `0 ${40 * k}px ${90 * k}px rgba(0,0,0,.45), 0 0 0 ${Math.max(3, 10 * k)}px rgba(255,255,255,.92), 0 0 0 ${Math.max(3, 10 * k) + 14 * glow}px rgba(255,61,139,${glow}), 0 0 ${110 * glow}px rgba(255,61,139,${0.7 * glow})` }}>
          <Img src={staticFile(src)} style={{ width: w, display: "block" }} />
        </div>
        <Badge l={label} size={bs} style={{ left: -bs * 0.28, top: -bs * 0.28 }} />
      </div>
    );
  };
/** a pink line that draws under a word (canvas or screen units) */
const Under: React.FC<{ a: number; x0: number; x1: number; y: number; h: number }> = ({ a, x0, x1, y, h }) => {
  const t = useT();
  if (t < a) return null;
  const p = lerp(t, a, a + 0.3, 0, 1);
  return <div style={{ position: "absolute", left: x0, top: y, width: (x1 - x0) * p, height: h, borderRadius: h, background: PINK, boxShadow: "0 4px 18px rgba(255,61,139,.55)" }} />;
};
// capture-basis boxes (measured on the 1170-wide capture; same layout as the 5 Dec captures, checked side by side 7 Dec)
const A_WELCOME = { x0: 247, x1: 924, y1: 494 }, A_NAME = { x0: 150, y0: 520, x1: 1020, y1: 800 };
const B_GROVES = { x0: 747, x1: 1083, y0: 1386, y1: 1469 };

// ---------------------------------------------------------------- S0 + S4/S5 (face): the two homepages above his head, B LEFT, A RIGHT
const HW = 470, HH = 703; // hero window: capture basis 0-1750 (A: header + WELCOME TO + name; B: reviews bar, logo, buttons, H1)
const HY = 90, XB_L = 40, XA_R = 1080 - 40 - HW;
const DIM = "brightness(0.45) saturate(0.6)";
/** S0 hook: the windows land (B from the left, A from the right); each lights up when he says it and points at it */
const HookPair: React.FC = () => {
  const t = useT();
  const tA = on("A"), tB = on("B?");
  const lb = sp(t, 0.0, { damping: 15, stiffness: 190, mass: 0.6 }), la = sp(t, 0.1, { damping: 15, stiffness: 190, mass: 0.6 });
  const aOn = t >= tA && t < tB, bOn = t >= tB;
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, lb * 2), filter: aOn ? DIM : undefined,
        transform: `translateX(${(1 - lb) * -520}px) rotate(${(1 - lb) * -6}deg) scale(${1 + (bOn ? 0.05 * sp(t, tB) : 0)})`, transformOrigin: `${XB_L + HW / 2}px ${HY + HH / 2}px` }}>
        <Phone src={IMG_B} label="B" x={XB_L} y={HY} w={HW} h={HH} glow={bOn ? 0.9 : 0} badge={96} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, la * 2), filter: bOn ? DIM : undefined,
        transform: `translateX(${(1 - la) * 520}px) rotate(${(1 - la) * 6}deg) scale(${1 + (aOn ? 0.05 * sp(t, tA) : 0)})`, transformOrigin: `${XA_R + HW / 2}px ${HY + HH / 2}px` }}>
        <Phone src={IMG_A} label="A" x={XA_R} y={HY} w={HW} h={HH} glow={aOn ? 0.9 : 0} badge={96} />
      </div>
    </>
  );
};
/** S4/S5 (face): same pair; on "B" A falls away to the right, then B moves to the centre and grows; "Groves" underlined on "one" */
const FacePair: React.FC<{ from: number }> = ({ from }) => {
  const t = useT();
  const tB = on("B", idx("course")), tOne = on("one", idx("only"));
  const pin = sp(t, from - 0.05, { damping: 16, stiffness: 220, mass: 0.6 });
  const fall = t < tB ? 0 : lerp(t, tB, tB + 0.3, 0, 1, easeInOut);
  const tMove = tB + 0.32;
  const glow = t < tB ? 0 : Math.min(1, sp(t, tB, { damping: 13, stiffness: 200, mass: 0.6 }));
  const win = t < tMove ? 0 : sp(t, tMove, { damping: 15, stiffness: 190, mass: 0.6 });
  const tHurry = on("hurry");
  const pulse = t < tHurry ? 0 : Math.sin(Math.min(1, (t - tHurry) / 0.5) * Math.PI);
  // grown B: 500 x 748 at y 55 -> bottom 803 (814 with the pulse); his crown sits at >= ~845 on screen (src ~850-872 at z <= 1.04)
  const w = HW + 30 * win, h = HH + 45 * win, x = XB_L + ((1080 - (HW + 30)) / 2 - XB_L) * win, y = HY - 35 * win;
  const kk = w / OW;
  return (
    <>
      {fall < 1 ? (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: (1 - fall) * Math.min(1, pin * 2),
          transform: `translate(${fall * 700}px, ${fall * 40}px) rotate(${fall * 10}deg)`, transformOrigin: `${XA_R + HW / 2}px ${HY + HH / 2}px`,
          filter: t >= tB ? `grayscale(${fall}) brightness(${1 - 0.5 * fall})` : undefined }}>
          <Phone src={IMG_A} label="A" x={XA_R} y={HY} w={HW} h={HH} badge={96} style={{ transform: `scale(${0.95 + 0.05 * pin})` }} />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, pin * 2), transform: `scale(${1 + 0.03 * pulse})`, transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}>
        <Phone src={IMG_B} label="B" x={x} y={y} w={w} h={h} glow={glow} badge={96} style={{ transform: `scale(${0.95 + 0.05 * pin})` }} />
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
          <Under a={tOne} x0={B_GROVES.x0 * kk} x1={B_GROVES.x1 * kk} y={B_GROVES.y1 * kk + 2} h={8} />
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- the A/B canvas (one continuous object, 3.83 - 12.73 s); B LEFT, A RIGHT
const PW = 1080, PH = 2246, XA = 1140, XB = 0, S = PW / OW;
type CamS = { cx: number; cy: number; z: number };
const SPLIT: CamS = { cx: 1110, cy: 1706, z: 0.463 }; // phones y 170-1210
const A_VIEW: CamS = { cx: XA + 540, cy: 947, z: 1.0 };
const B_VIEW: CamS = { cx: XB + 540, cy: 1771, z: 1.0 };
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
/** a pink bracket around the business name (shape only: no hand-written label over the captions) */
const NameBracket: React.FC<{ a: number }> = ({ a }) => {
  const t = useT();
  if (t < a) return null;
  const p = sp(t, a, { damping: 13, stiffness: 240, mass: 0.5 });
  const x0 = XA + A_NAME.x0 * S, y0 = A_NAME.y0 * S, w = (A_NAME.x1 - A_NAME.x0) * S, h = (A_NAME.y1 - A_NAME.y0) * S;
  return (
    <div style={{ position: "absolute", left: x0 - 14, top: y0 - 10, width: w + 28, height: h + 20, borderRadius: 26, border: `10px solid ${PINK}`,
      boxShadow: "0 0 40px rgba(255,61,139,.5)", opacity: Math.min(1, p * 2), transform: `scale(${1.12 - 0.12 * p})` }} />
  );
};
/** an undecided pointer that drifts between B and A on "take a guess" */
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
const ABCanvas: React.FC = () => {
  const t = useT();
  const tWelcome = on("welcome"), tName = on("name,"), tGroves = on("Groves,");
  if (t < T_DIVE) {
    const sa = rectOf(SPLIT, XA), sb = rectOf(SPLIT, XB);
    const g = sp(t, C_SPLIT - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
    return (
      <AbsoluteFill style={SITE_MASK}>
        <AbsoluteFill style={{ transform: `scale(${0.94 + 0.06 * g})`, transformOrigin: "50% 40%" }}>
          <Phone src={IMG_B} label="B" {...sb} />
          <Phone src={IMG_A} label="A" {...sa} />
          {t >= C_SPLIT + 0.35 ? <Cursor /> : null}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const c = canvasCam(t);
  return (
    <AbsoluteFill style={SITE_MASK}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - c.cx * c.z}px, ${960 - c.cy * c.z}px) scale(${c.z})` }}>
        <Phone src={IMG_B} label="B" x={XB} y={0} w={PW} h={PH} />
        <Phone src={IMG_A} label="A" x={XA} y={0} w={PW} h={PH} />
        <Under a={tWelcome} x0={XA + A_WELCOME.x0 * S} x1={XA + A_WELCOME.x1 * S} y={A_WELCOME.y1 * S + 6} h={16} />
        <NameBracket a={tName} />
        <Under a={tGroves} x0={XB + B_GROVES.x0 * S} x1={XB + B_GROVES.x1 * S} y={B_GROVES.y1 * S + 4} h={16} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S5a: the split again over "Of course it's a" (his eyes are down while he smiles; face returns on "B")
const PairSplit: React.FC = () => {
  const t = useT();
  const g = sp(t, C_H - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
  const z = lerp(t, C_H, C_FACE3, 1.0, 1.03, easeInOut);
  const sa = rectOf(SPLIT, XA), sb = rectOf(SPLIT, XB);
  return (
    <BrandDark>
      <AbsoluteFill style={SITE_MASK}>
        <AbsoluteFill style={{ transform: `scale(${(0.96 + 0.04 * g) * z})`, transformOrigin: "50% 40%" }}>
          <Phone src={IMG_B} label="B" {...sb} />
          <Phone src={IMG_A} label="A" {...sa} />
        </AbsoluteFill>
      </AbsoluteFill>
    </BrandDark>
  );
};

// ---------------------------------------------------------------- S6: "Do you cover his service area?" - B's head title, a hand-drawn ring on "Groves, TX"
const ServiceZoom: React.FC = () => {
  const t = useT();
  const z = lerp(t, C_ZOOM, C_PAY, 1.0, 1.06, easeInOut), cx = XB + 540, cy = 1066 + 530 / z;
  const tRing = on("service");
  const ringP = t < tRing ? 0 : lerp(t, tRing, tRing + 0.45, 0, 1, easeOut);
  const gx = XB + ((B_GROVES.x0 + B_GROVES.x1) / 2) * S, gy = ((B_GROVES.y0 + B_GROVES.y1) / 2) * S;
  const L = 2 * Math.PI * 135;
  return (
    <BrandDark>
      <AbsoluteFill style={SITE_MASK}>
        <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - cx * z}px, ${960 - cy * z}px) scale(${z})` }}>
          <Phone src={IMG_B} label="B" x={XB} y={0} w={PW} h={PH} />
          <Under a={-1} x0={XB + B_GROVES.x0 * S} x1={XB + B_GROVES.x1 * S} y={B_GROVES.y1 * S + 4} h={16} />
          <svg width={560} height={260} viewBox="-280 -130 560 260" style={{ position: "absolute", left: gx - 280, top: gy - 130, overflow: "visible" }}>
            <ellipse cx={-12} cy={0} rx={172} ry={78} fill="none" stroke={PINK} strokeWidth={11} strokeLinecap="round" transform="rotate(-4)"
              strokeDasharray={L} strokeDashoffset={L * (1 - ringP)} style={{ filter: "drop-shadow(0 0 14px rgba(255,61,139,.7))" }} />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    </BrandDark>
  );
};

// ---------------------------------------------------------------- S7: the payoff - name (who you are) vs head title (what area you cover); captions hidden
const CROP_A = { x0: 150, y0: 370, x1: 1020, y1: 800 }, CROP_B = { x0: 40, y0: 1340, x1: 1130, y1: 1630 };
type Crop = typeof CROP_A;
const TitleCrop: React.FC<{ src: string; c: Crop; w: number; label: string; glow?: number; under?: number }> = ({ src, c, w, label, glow = 0, under }) => {
  const k = w / (c.x1 - c.x0), h = (c.y1 - c.y0) * k;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, overflow: "hidden",
        boxShadow: `0 30px 70px rgba(0,0,0,.42), 0 0 0 4px rgba(255,255,255,.9), 0 0 0 ${4 + 10 * glow}px rgba(255,61,139,${glow}), 0 0 ${90 * glow}px rgba(255,61,139,${0.7 * glow})` }}>
        <Img src={staticFile(src)} style={{ position: "absolute", width: OW * k, left: -c.x0 * k, top: -c.y0 * k }} />
      </div>
      {under !== undefined ? <Under a={under} x0={(B_GROVES.x0 - c.x0) * k} x1={(B_GROVES.x1 - c.x0) * k} y={(B_GROVES.y1 - c.y0) * k + 2} h={12} /> : null}
      <Badge l={label} size={104} style={{ left: -38, top: -38 }} />
    </div>
  );
};
const handText: React.CSSProperties = { fontFamily: HAND, fontWeight: 700, color: PINK, textShadow: `${ring(3, "#FFFFFF")}, 0 10px 30px rgba(0,0,0,.45)` };
const Payoff: React.FC = () => {
  const t = useT();
  const tWho = on("who"), tBut = on("but", idx("are,")), tHead = on("head"), tArea = on("say"); // "what area you cover" from "say" (~2 s read until "comment")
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

// ---------------------------------------------------------------- S8 (face): the comment word, from "comment" to the end; captions hidden
const REASON = Array.from({ length: 6 }, (_, k) => idx("I'll") + k); // I'll write one for your website.
const CTA: React.FC = () => {
  const t = useT();
  const tC = on("comment"), tT = on("title,");
  const c = sp(t, C_CTA, { damping: 14, stiffness: 240, mass: 0.5 });
  const k = sp(t, tC, { damping: 12, stiffness: 220, mass: 0.55 });
  const hit = t < tT ? 0 : Math.sin(Math.min(1, (t - tT) / 0.4) * Math.PI);
  return ( // up from "comment" to the end (~2.6 s); captions hidden
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: "#FFFFFF",
        letterSpacing: 2, textShadow: `${ring(3, CHARCOAL)}, 0 8px 22px rgba(0,0,0,.45)`, opacity: Math.min(1, c * 2), transform: `translateY(${(1 - c) * 20}px)` }}>
        comment the word</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 236, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 250, lineHeight: 1,
        color: PINK, letterSpacing: interpolate(k, [0, 1], [70, -6], clamp), textShadow: `${ring(5, "#FFFFFF")}, 0 18px 50px rgba(0,0,0,.45)`,
        opacity: t < tC ? 0 : Math.min(1, k * 2), transform: `scale(${(0.85 + 0.15 * k) * (1 + 0.08 * hit)})` }}>TITLE</div>
      {/* same card, one block: the reason, word by word as he says it (sound-off viewers) */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 506, display: "flex", justifyContent: "center", flexWrap: "nowrap", whiteSpace: "nowrap",
        fontFamily: FONT, fontWeight: 800, fontSize: 58, letterSpacing: -0.5, color: "#FFFFFF", textShadow: `${ring(3, CHARCOAL)}, 0 8px 22px rgba(0,0,0,.45)` }}>
        {REASON.map((i) => {
          const p = sp(t, W[i].s - 0.03, { damping: 13, stiffness: 260, mass: 0.5 });
          return <span key={i} style={{ margin: "0 11px", display: "inline-block", opacity: t < W[i].s - 0.03 ? 0 : Math.min(1, p * 2),
            transform: `translateY(${(1 - p) * 14}px)`, color: W[i].w === "website." ? PINK : "#FFFFFF" }}>{W[i].w}</span>;
        })}
      </div>
    </div>
  );
};

export const R24v7: React.FC = () => {
  const t = useT();
  const face = faceAt(t);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {face ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C_SPLIT} b={C_FACE2}><BrandDark>{null}</BrandDark></Scene>
      <Scene a={0} b={C_SPLIT}><HookPair /></Scene>
      <Scene a={C_SPLIT} b={C_FACE2}><ABCanvas /></Scene>
      <Scene a={C_FACE2} b={C_H}><FacePair from={C_FACE2} /></Scene>
      <Scene a={C_H} b={C_FACE3}><PairSplit /></Scene>
      <Scene a={C_FACE3} b={C_ZOOM}><FacePair from={C_FACE3} /></Scene>
      <Scene a={C_ZOOM} b={C_PAY}><ServiceZoom /></Scene>
      <Scene a={C_PAY} b={C_CTA}><Payoff /></Scene>
      <Scene a={C_CTA} b={END + 1}><CTA /></Scene>
      <HouseCaptions W={W} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} theme="dark" hide={HIDE} />
      <Audio src={staticFile(`${DIR}/voice.wav`)} />
      <SfxTrack rows={SFX9 as any} dir="sfx32/r24/v7" />
    </AbsoluteFill>
  );
};
export const R24v7_TIMELINE = { C_SPLIT, T_DIVE, T_PAN, C_FACE2, C_H, C_FACE3, C_ZOOM, C_PAY, C_CTA, END, HIDE,
  CAPS: CHUNKS.map((c) => ({ a: +c.a.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.text })) };
