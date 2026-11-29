// Audit 1 v2 - Weilhammer Plumbing (redo after Nick's 29 Nov review). Cut: precise_cut.py (frame-exact, 13 segments,
// end held 0.6 s on his look). Timeline: pk29/README.md. Voice unprocessed (gain only after render). No grade.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./a1_words";
import { Brackets, CanvasCut, Captions, FPS, Move, Strike, buildChunks, clamp, easeOut, focusTransform, sp, track, useT, within } from "./lib29";

export const A1V2_SECONDS = 808 / FPS; // 26.933
const CUTS = [0, 3.1667, 4.9333, 7.4333, 8.7667, 10.4333, 13.3333, 14.6, 17.5333, 18.9667, 22.5, 22.9333, 24.5333];
type Mode = "split" | "face" | "canvas";
const MODES: [number, Mode][] = [[0, "split"], [8.7667, "canvas"], [10.4333, "face"], [14.6, "split"], [18.9667, "face"], [22.9333, "split"], [24.5333, "face"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// ---- screen card (site recording). Page coords = native 2560x1440 px; browser chrome (0-140) is never shown.
const CARD = { x: 30, y: 150, w: 1020, h: 518 };
const S0 = CARD.w / 2560;
const PAGE = { x0: 0, x1: 2560, y0: 140, y1: 1440 };
const C0 = { X: 1280, Y: 790 }; // page centre
const REVIEW = { X: 417, Y: 797 }, GLOVE = { X: 1190, Y: 800 }, EST = { X: 215, Y: 222 };
const SCR: Move[] = [
  { t: 0, z: 1.25, x: 900, y: 800, d: 0 },
  { t: 0, z: 1.0, x: C0.X, y: C0.Y, d: 1.0, e: "out" }, // frame 1 eases out (breathing camera spec)
  { t: 1.95, z: 1.75, x: REVIEW.X, y: REVIEW.Y, d: 0.8 }, // "the reviews"
  { t: 3.1667, z: 1.0, x: C0.X, y: C0.Y, d: 0 }, // cut: header
  { t: 3.55, z: 2.1, x: EST.X, y: EST.Y, d: 0.75 }, // "been around since" -> Established in 1901
  { t: 4.7, z: 1.0, x: C0.X, y: C0.Y, d: 0 }, // page starts scrolling at 4.70 (measured): snap to full view, no zoom during a scroll
  { t: 6.25, z: 1.18, x: 900, y: 900, d: 1.0 }, // "scroll past" settles
  { t: 7.4333, z: 1.18, x: 900, y: 900, d: 0 },
  { t: 7.5, z: 1.95, x: GLOVE.X, y: 900, d: 0.6 }, // lands 8.10, before the brackets (8.15) // "look what's next to it"
  { t: 14.6, z: 1.0, x: C0.X, y: C0.Y, d: 0 }, // cut back to the site
  { t: 15.45, z: 1.65, x: REVIEW.X, y: REVIEW.Y, d: 0.85 }, // "what you should do"
  { t: 17.5333, z: 1.0, x: C0.X, y: C0.Y, d: 0 }, // cut
  { t: 17.6, z: 1.85, x: GLOVE.X, y: GLOVE.Y, d: 0.5 }, // "this fake-looking photo"
  { t: 22.9333, z: 2.6, x: 415, y: 875, d: 0 }, // cut straight in: the tiny review text
  { t: 23.0, z: 2.9, x: 415, y: 875, d: 1.5 },
];
const clampFocus = (z: number, X: number, Y: number) => {
  const hw = 2560 / 2 / z, hh = 1300 / 2 / z;
  return { X: Math.max(PAGE.x0 + hw, Math.min(PAGE.x1 - hw, X)), Y: Math.max(PAGE.y0 + hh, Math.min(PAGE.y1 - hh, Y)) };
};
const scrAt = (t: number) => { const v = track(SCR, t); const c = clampFocus(v.z, v.x, v.y); return { z: v.z, X: c.X, Y: c.Y }; };
/** page point -> composition point, at time t */
const pageToComp = (t: number, X: number, Y: number) => {
  const { z, X: fx, Y: fy } = scrAt(t);
  return { x: CARD.x + CARD.w / 2 + (X - fx) * z * S0, y: CARD.y + CARD.h / 2 + (Y - fy) * z * S0, k: z * S0 };
};

// ---- Nick (face camera). Point (x, y) of his 1080x1920 frame shown at the frame centre, zoom z.
const FACE: Move[] = [
  { t: 10.4333, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 10.45, z: 1.15, x: 540, y: 880, d: 0.55 }, // push in before the card lands (camera or graphic, never both)
  { t: 12.45, z: 1.05, x: 540, y: 930, d: 0.85 }, // "or his crew"
  { t: 13.3333, z: 1.2, x: 540, y: 860, d: 0 }, // jump-cut punch: "So what is the fix here?"
  { t: 13.4, z: 1.08, x: 540, y: 910, d: 1.1, e: "out" },
  { t: 18.9667, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 19.5, z: 1.15, x: 540, y: 880, d: 0.85 }, // "change it"
  { t: 22.5, z: 1.2, x: 540, y: 860, d: 0 }, // "Easy." punch
  { t: 24.5333, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 24.6, z: 1.13, x: 540, y: 890, d: 2.2 }, // slow push to the natural end
];
const faceAt = (t: number) => {
  const v = track(FACE, t);
  return { z: v.z, x: Math.max(540 / v.z, Math.min(1080 - 540 / v.z, v.x)), y: Math.max(960 / v.z, Math.min(1920 - 960 / v.z, v.y)) };
};
const faceToComp = (t: number, X: number, Y: number) => { const f = faceAt(t); return { x: 540 + (X - f.x) * f.z, y: 960 + (Y - f.y) * f.z }; };

const SPEC = [
  "This plumbing *company", "is *wasting", "the *reviews", "they have.", "They've been *around", "since *this *year,", "but their *reviews",
  "make the *customer", "just *scroll *past", "and look what's", "*next to it.",
  "There's a glove giving a thumbs up,",
  "but there's not a", "*single *picture", "from the *owner", "or his *crew.", "So what is", "the *fix here?", "*Instead,", "what you *should do",
  "is make it", "*big and *dark,", "and this", "*fake-looking photo,", "you have to", "*change it", "and put *somebody", "who actually comes",
  "to the *job *site.", "*Easy.", "If *customers", "*can't *read it,", "your *reviews", "do *not *count", "*at *all.",
];
const CHUNKS = buildChunks(WORDS, SPEC, CUTS.slice(1).map((c) => Math.round(c * FPS) / FPS));
const iOf = (w: string, from = 0) => WORDS.findIndex((x, k) => k >= from && x.w === w);

const Nick: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  let transform: string;
  if (m === "face") {
    const f = faceAt(t);
    transform = focusTransform(f.z, f.x, f.y, 540, 960);
  } else {
    // split: lowered under the site card and held still (the screen card carries the motion)
    transform = `translate(0px, 285px)`;
  }
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform }}>
      <OffthreadVideo src={staticFile("e29/a1cam.mp4")} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

const Screen: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "split") return null;
  const { z, X, Y } = scrAt(t);
  const k = z * S0;
  // big dark review card ("make it big and dark"): the REAL card crop lifts off the page, grows, turns dark.
  const bigA = 16.5, bigB = 17.5333;
  const big = t >= bigA && t < bigB;
  return (
    <>
      <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,.45)", filter: big ? `brightness(${interpolate(t, [bigA, bigA + 0.15], [1, 0.3], clamp)}) blur(${interpolate(t, [bigA, bigA + 0.15], [0, 10], clamp)}px)` : undefined }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, transformOrigin: "0 0",
          transform: `translate(${CARD.w / 2 - X * k}px, ${CARD.h / 2 - Y * k}px) scale(${k})` }}>
          <OffthreadVideo src={staticFile("e29/a1scr.mp4")} muted style={{ width: 2560, height: 1440 }} />
        </div>
      </div>
      {big ? <BigDark /> : null}
    </>
  );
};

const BigDark: React.FC = () => {
  const t = useT();
  const a = 16.5;
  const s = sp(t, a, { damping: 17, stiffness: 170, mass: 0.7 });
  const from = pageToComp(a, 92, 652); // card's top-left on the page at that moment
  const w0 = 650 * from.k, w1 = 960;
  const w = w0 + (w1 - w0) * s, h = w * (290 / 650);
  const x = from.x + (60 - from.x) * s, y = from.y + (CARD.y + (CARD.h - 290 * w1 / 650) / 2 - from.y) * s;
  const dark = interpolate(t, [a + 0.12, a + 0.32], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26 * s + 6, overflow: "hidden",
      boxShadow: `0 ${30 * s}px ${80 * s}px rgba(0,0,0,.55)`, background: "#0f1418" }}>
      <Img src={staticFile("e29/card.png")} style={{ width: "100%", height: "100%", filter: `invert(${dark}) hue-rotate(${180 * dark}deg) contrast(${1 + 0.15 * dark})` }} />
    </div>
  );
};

const Overlays: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  const out: React.ReactNode[] = [];
  // brackets on "Established in 1901" while he says "since this year"
  if (t >= 4.31 && t < 4.7) {
    const p0 = pageToComp(t, 66, 192), p1 = pageToComp(t, 362, 252);
    out.push(<Brackets key="est" a={4.31} b={4.7} x={p0.x} y={p0.y} w={p1.x - p0.x} h={p1.y - p0.y} color="#FF3D8B" />);
  }
  // brackets on the glove: "next to it"
  if (t >= 8.15 && t < 8.7667) {
    const p0 = pageToComp(t, 1010, 700), p1 = pageToComp(t, 1370, 1110);
    out.push(<Brackets key="glove" a={8.15} b={8.7667} x={p0.x} y={p0.y} w={p1.x - p0.x} h={p1.y - p0.y} color="white" />);
  }
  // strike through the fake-looking photo
  if (t >= 18.12 && t < 18.9667) { // after the zoom lands (18.10), on "fake-looking"
    const p0 = pageToComp(18.2, 1040, 640), p1 = pageToComp(18.2, 1340, 980);
    out.push(<Strike key="fake" a={18.12} b={18.9667} x1={Math.max(40, p0.x)} y1={Math.max(170, p0.y)} x2={Math.min(1040, p1.x)} y2={Math.min(660, p1.y)} />);
  }
  // viewfinder on Nick: "somebody who actually comes to the job site"
  if (m === "face" && t >= 20.47 && t < 22.5) {
    const a = faceToComp(t, 340, 520), b = faceToComp(t, 720, 1150);
    out.push(<Brackets key="vf" a={20.47} b={22.5} x={a.x} y={a.y} w={b.x - a.x} h={b.y - a.y} color="white" rec />);
  }
  return <>{out}</>;
};

// the real review card above his head: "not a single picture from the owner or his crew"
const CardAbove: React.FC = () => {
  const t = useT();
  const a = 11.0, b = 13.3333;
  if (t < a || t >= b) return null;
  const s = sp(t, a, { damping: 16, stiffness: 240, mass: 0.6 });
  const w = 880, h = w * 290 / 650;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: 110, width: w, height: h, borderRadius: 30, overflow: "hidden",
      boxShadow: "0 24px 70px rgba(0,0,0,.45)", transform: `translateY(${-50 * (1 - s)}px) scale(${0.94 + 0.06 * s})`,
      opacity: Math.min(1, s * 2), filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8}px)` }}>
      <Img src={staticFile("e29/card.png")} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

export const Audit1v2: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  const gi0 = iOf("There's"), gi1 = iOf("up,");
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Nick />
      <Screen />
      <CardAbove />
      <Overlays />
      <CanvasCut a={8.7667} b={10.4333} WORDS={WORDS} from={gi0} to={gi1} img="e29/glove.png" imgW={820} imgRatio={410 / 570} keyWords={["glove", "thumbs", "up"]} />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(tt) => {
        const mm = modeAt(tt);
        if (mm === "canvas") return null;
        if (mm === "split") return { y: 768, mode: "one" };
        return tt >= 18.9667 && tt < 22.9333 ? { y: 1450, mode: "two" } : { y: 1330, mode: "two" }; // under the viewfinder box
      }} />
      <Audio src={staticFile("e29/a1voice.wav")} />
    </AbsoluteFill>
  );
};
