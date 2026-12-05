// Batch 2 reel #25 "B-roll 1: the careers page" (B-ROLL), v4. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Picture = Nick's real phone footage of the Figma task (3 Dec, 3:34-5:23 of the take: only spans where his hands are on the
// keyboard/mouse and his eyes are on the screen; no reading-steps, no head turns), cut to the meaning of the voiceover.
// Screen inserts: there is NO screen recording and no Careers frame left in the Figma file (searched all 9 pages 5 Dec), so the
// inserts are perspective-corrected crops of the monitor from the 4K phone footage (real: "JOIN OUR CREW" being made, the tech
// line "I stay because they treat us like family." being typed). The truck photo is the real photo already placed in his
// 1st Choice Plumbing design (Figma node 1119:767). Nothing in the UI is redrawn or invented; the pay range was not on screen,
// so it is only a handwritten note ("pay range here"), never a fake UI line.
// v2 (5 Dec, coordinator): no client name/logo/phone/town readable: truck door logos under clean charcoal bars (baked into
// truck.jpg), the site nav bar (logo + call button) cropped off the title still and the title clip.
// v3 (5 Dec, independent review): caption chunks merged to >= 0.75 s; ends 0.14 s after "apply."; title card 2.57 s, "the careers
// page" 2.1 s, truck pill 2.4 s; smeared tech-line crop dropped: the line he typed is set as text over a real medium shot of him
// at the keyboard (raw 4:58.6-5:03.9, slow push); typing sound dropped (no visible typing under it); the close-up at 7.6 s is now
// a 4K medium crop with his hands and the monitor in view; the final board reads as a plan sketch (dashed boxes, "how I'd lay it out").
// v4 (5 Dec, review): title clip ends on its last full "JOIN OUR CREW" frame (held 0.45 s under the card drift, no slip back to
// "CI"); pink pill starts with the photo (2.43 s on screen); new Epidemic bed (bossa piano, r26 keeps eedee402); soft whoosh on the title card landing.
// Signature (this reel only): the careers page assembled section by section from those real pieces.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX, MUSIC } from "./sfx";
import { Cam, FONT, FPS, HAND, Scene, Shot, SfxTrack, easeInOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";

const CAM = "e32/r25/cam.mp4";
// cuts of cam.mp4 (frames 0 85 162 228 303 381 558 609 767 831 894), see edl.json
const F = (f: number) => f / FPS;
const C_TITLE = F(85), C_WIDE2 = F(162), C_HEAD = F(228), C_PUSH = F(303), C_BOARD = F(381), C_HEAD2 = F(558), C_QUOTE = F(609),
  C_WIDE3 = F(767), C_FINAL = F(831);
export const R25_FRAMES = 894; // 29.80 s: "apply." decays by ~29.66 (energy), ends 0.14 s after it
const END = R25_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- camera (B-roll, not face shots: gentle moves only)
// wide shot: monitor centre ~ (270, 1240), his head top ~ y 820; captions sit in the sky above his head
const SHOTS: Shot[] = [
  { a: 0, b: C_TITLE, z: 1.0, x: 540, y: 960, push: { at: 0, d: C_TITLE, z: 1.05, why: "slow move in from frame 1 on the hook" } },
  { a: C_TITLE, b: C_WIDE2, z: 1.0, x: 540, y: 960 },
  { a: C_WIDE2, b: C_HEAD, z: 1.04, x: 560, y: 960 },
  { a: C_HEAD, b: C_PUSH, z: 1.0, x: 540, y: 960, push: { at: C_HEAD, d: C_PUSH - C_HEAD, z: 1.05, why: "slow drift on the 4K medium crop (hands + monitor)" } },
  { a: C_PUSH, b: C_BOARD, z: 1.0, x: 540, y: 960, push: { at: C_PUSH, d: C_BOARD - C_PUSH, z: 1.12, why: "'here's the page': the camera moves toward his screen" } },
  { a: C_BOARD, b: C_HEAD2, z: 1.0, x: 540, y: 960 },
  { a: C_HEAD2, b: C_QUOTE, z: 1.0, x: 540, y: 960, push: { at: C_HEAD2, d: C_QUOTE - C_HEAD2, z: 1.05, why: "'my favorite part': slow move in" } },
  { a: C_QUOTE, b: C_WIDE3, z: 1.0, x: 540, y: 960, push: { at: C_QUOTE, d: C_WIDE3 - C_QUOTE, z: 1.08, why: "the tech's line: slow push on him at the keyboard (no still frames)" } },
  { a: C_WIDE3, b: END + 1, z: 1.04, x: 520, y: 960 },
];
// the push in S4 aims at the screen (bottom-left): shift the focus point while zooming, frame always filled
const pushShot = (t: number): Shot => {
  const z = lerp(t, C_PUSH, C_BOARD, 1.0, 1.12, easeInOut);
  return { a: C_PUSH, b: C_BOARD, z, x: Math.max(540 / z, 540 - (540 - 540 / 1.12) * ((z - 1) / 0.12)), y: Math.min(1920 - 960 / z, 960 + (1920 - 960 / 1.12 - 960) * ((z - 1) / 0.12)) };
};
const boardAt = (t: number) => (t >= C_BOARD && t < C_HEAD2) || t >= C_FINAL;
const cardAt = (t: number) => t >= C_TITLE && t < C_WIDE2;

// ---------------------------------------------------------------- captions: word by word, ONE y in the sky above his head
const CAP_Y = 520, CAP_SIZE = 80, CAP_L = 160, CAP_W = 730; // x 160-890 (IG buttons x > 900); head top >= ~640 at the push's end
const SPEC = ["A lot of plumber", "websites forget", "to add this one page,", "which is *careers *page.",
  "And honestly,", "finding good", "technicians is one", "of the *hardest parts", "of running a plumbing", "company right now.",
  "So here's the page", "and how I would build it.", "First I would", "put the *pay *range", "right on top,", "next to a *photo",
  "of the *truck they'd", "actually drive.", "And then comes", "my *favorite *part.", "I add a short", "line from a *technician",
  "who already works there", "about *why he *stays.", "Because good technicians", "*Google you too,", "so give them a", "*real *reason to apply."];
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
  const fs = Math.min(CAP_SIZE, Math.floor(1420 / c.len)); // one line always (long chunks set a little smaller)
  return (
    <div style={{ position: "absolute", left: CAP_L, width: CAP_W, top: CAP_Y, transform: "translateY(-50%)", display: "flex", flexWrap: "nowrap",
      justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: fs, letterSpacing: -1.4, lineHeight: 1.08, whiteSpace: "nowrap" }}>
      {c.words.map((w) => {
        const s = W[w.i].s - 0.03;
        const p = sp(t, s, { damping: 14, stiffness: 320, mass: 0.45 });
        return (
          <span key={w.i} style={{ margin: `0 ${fs * 0.12}px`, color: w.key ? PINK : "#FFFFFF", opacity: t < s ? 0 : Math.min(1, p * 2.5),
            display: "inline-block", transform: `translateY(${(1 - p) * 14}px) scale(${0.86 + 0.14 * p})`,
            textShadow: `${ring(w.key ? 4 : 3.5, w.key ? "#FFFFFF" : CHARCOAL)}, 0 6px 16px rgba(0,0,0,.45)` }}>{W[w.i].w}</span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- pieces
const handText: React.CSSProperties = { fontFamily: HAND, fontWeight: 700, color: PINK, textShadow: `${ring(3, "#FFFFFF")}, 0 10px 30px rgba(0,0,0,.45)` };
/** a white rounded card holding a real piece of his screen (video or still), with a soft shadow */
const Card: React.FC<{ x: number; y: number; w: number; h: number; glow?: number; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ x, y, w, h, glow = 0, style, children }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "#FFFFFF",
      boxShadow: `0 34px 80px rgba(0,0,0,.5), 0 0 0 4px rgba(255,255,255,.92), 0 0 0 ${4 + 10 * glow}px rgba(255,61,139,${glow}), 0 0 ${110 * glow}px rgba(255,61,139,${0.6 * glow})`, ...style }}>
      {children}
    </div>
  );
/** hand-drawn arrow (pink), draws itself */
const Arrow: React.FC<{ a: number; x: number; y: number; w: number; h: number; d: string; len?: number }> = ({ a, x, y, w, h, d, len = 400 }) => {
  const t = useT();
  if (t < a) return null;
  const p = lerp(t, a, a + 0.35, 0, 1);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: "drop-shadow(0 0 10px rgba(255,61,139,.55))" }}>
      <path d={d} fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

// S1 hook / S2 ... the camera layer: blurred + dimmed behind the title card, plain otherwise
const CamLayer: React.FC = () => {
  const t = useT();
  if (boardAt(t)) return null;
  const shots = SHOTS.map((s) => (s.a === C_PUSH ? pushShot(t) : s));
  const blur = cardAt(t);
  return (
    <AbsoluteFill style={{ filter: blur ? "blur(16px) brightness(0.42) saturate(0.85)" : undefined, transform: blur ? "scale(1.06)" : undefined }}>
      <Cam src={CAM} shots={shots} />
    </AbsoluteFill>
  );
};

// S2 "this one page, which is careers page": the real title being typed in Figma, lifted off his monitor (nav bar cropped off)
const TitleInsert: React.FC = () => {
  const t = useT();
  const p = sp(t, C_TITLE - 0.03, { damping: 15, stiffness: 210, mass: 0.55 });
  const tC = on("careers");
  const lab = sp(t, tC, { damping: 13, stiffness: 240, mass: 0.5 });
  const x = 60 + (1 - p) * -200, y = 760 + (1 - p) * 420, s = (0.45 + 0.55 * p) * lerp(t, C_TITLE, C_WIDE2, 1.0, 1.03, easeInOut);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0% 100%", opacity: Math.min(1, p * 3) }}>
        <Card x={0} y={0} w={960} h={226} glow={t >= tC ? Math.min(1, lab) * 0.8 : 0}>
          <Sequence from={Math.round(C_TITLE * FPS)} layout="none">
            <OffthreadVideo src={staticFile("e32/r25/c_title.mp4")} muted style={{ width: 960, display: "block", marginTop: -30 }} />
          </Sequence>
        </Card>
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: 1060, textAlign: "center", fontSize: 120, lineHeight: 1, ...handText,
        opacity: t < tC ? 0 : Math.min(1, lab * 2), transform: `translateY(${(1 - lab) * 26}px) rotate(-3deg)` }}>the careers page</div>
    </>
  );
};

// S5 board 1: the page starts to come together (real title -> pay range note -> real truck photo)
const TITLE_W = 900, TITLE_H = 167; // title_still.png is 1000x185 (site nav bar cropped off: logo/phone)
const TRUCK_W = 820, TRUCK_H = Math.round(820 * 951 / 1440);
const Board1: React.FC = () => {
  const t = useT();
  const a0 = sp(t, C_BOARD - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
  const tPay = on("pay"), tPhoto = on("photo");
  const pay = sp(t, tPay, { damping: 13, stiffness: 240, mass: 0.5 });
  const ph = sp(t, tPhoto, { damping: 15, stiffness: 190, mass: 0.6 });
  const tr = sp(t, tPhoto, { damping: 13, stiffness: 240, mass: 0.5 });
  const zoom = lerp(t, C_BOARD, C_HEAD2, 1.0, 1.03, easeInOut);
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 90, top: 640, opacity: Math.min(1, a0 * 2), transform: `translateY(${(1 - a0) * 60}px) scale(${0.94 + 0.06 * a0})` }}>
          <Card x={0} y={0} w={TITLE_W} h={TITLE_H}><Img src={staticFile("e32/r25/title_still.png")} style={{ width: TITLE_W, display: "block" }} /></Card>
        </div>
        {/* pay range: a handwritten note pointing at the top of the page (it was not on his screen yet, so no fake UI line) */}
        <Arrow a={tPay + 0.1} x={150} y={800} w={140} h={130} d="M 110 120 C 60 100, 30 60, 40 10 M 18 38 L 40 8 L 66 34" len={260} />
        <div style={{ position: "absolute", left: 290, top: 822, fontSize: 104, lineHeight: 1, ...handText, opacity: t < tPay ? 0 : Math.min(1, pay * 2),
          transform: `translateY(${(1 - pay) * 24}px) rotate(-2deg)` }}>pay range on top</div>
        {t >= tPhoto ? (
          <div style={{ position: "absolute", left: 130, top: 960, opacity: Math.min(1, ph * 2), transform: `translateY(${(1 - ph) * 700}px) rotate(${(1 - ph) * 4 - 1.2}deg)` }}>
            <Card x={0} y={0} w={TRUCK_W} h={TRUCK_H}><Img src={staticFile("e32/r25/truck.jpg")} style={{ width: TRUCK_W, height: TRUCK_H, objectFit: "cover", display: "block" }} /></Card>
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 150, top: 990, padding: "6px 22px", borderRadius: 14, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 800,
          fontSize: 56, letterSpacing: -0.5, opacity: t < tPhoto ? 0 : Math.min(1, tr * 2), transform: `scale(${0.8 + 0.2 * tr}) rotate(-3deg)`, transformOrigin: "0 50%",
          boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>the truck they'd drive</div>
      </AbsoluteFill>
    </BrandDark>
  );
};

// S7 the line he typed ("I stay because they treat us like family.", read off his screen at raw 5:04-5:09), set as text over a
// real medium shot of him at the keyboard; pink underline on "why he stays"
const QuoteOver: React.FC = () => {
  const t = useT();
  const a = on("short");
  if (t < a) return null;
  const p = sp(t, a, { damping: 14, stiffness: 220, mass: 0.5 });
  const tWhy = on("why");
  const u = t < tWhy ? 0 : lerp(t, tWhy, tWhy + 0.35, 0, 1);
  const drift = lerp(t, a, C_WIDE3, 1.0, 1.03, easeInOut);
  return (
    <div style={{ position: "absolute", left: 50, width: 760, top: 630, padding: "26px 34px", borderRadius: 28, background: "rgba(20,20,20,.80)",
      boxShadow: "0 24px 60px rgba(0,0,0,.45)", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px) scale(${drift})`, transformOrigin: "0 0",
      fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.14, letterSpacing: -1.1, color: "#FFFFFF" }}>
      <span style={{ color: PINK }}>“</span>I stay because they<br />
      <span style={{ position: "relative", display: "inline-block" }}>treat us like family.
        <span style={{ position: "absolute", left: 0, bottom: -6, height: 11, borderRadius: 11, width: `${100 * u}%`, background: PINK, boxShadow: "0 4px 18px rgba(255,61,139,.6)" }} />
      </span><span style={{ color: PINK }}>”</span>
    </div>
  );
};

// S9 the plan: a sketch of how he'd lay the page out, built from the real pieces (dashed boxes, handwritten labels, no site chrome)
const DASH = "4px dashed rgba(255,255,255,.75)";
const Board2: React.FC = () => {
  const t = useT();
  const tReal = on("real");
  const DONE = END - 0.2; // all motion settles before the last frames
  const k = sp(t, C_FINAL - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
  const k2 = sp(t, C_FINAL + 0.15, { damping: 16, stiffness: 220, mass: 0.6 });
  const k3 = sp(t, C_FINAL + 0.3, { damping: 16, stiffness: 220, mass: 0.6 });
  const g = t < tReal ? 0 : lerp(t, tReal, Math.min(tReal + 0.4, DONE), 0, 1);
  const zoom = lerp(t, C_FINAL, DONE, 1.0, 1.025, easeInOut);
  const X = 70, Y = 730, Wd = 940;
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: X, width: Wd, top: 616, textAlign: "center", fontSize: 92, lineHeight: 1, ...handText, opacity: Math.min(1, k * 2),
          transform: `rotate(-2deg) translateY(${(1 - k) * 20}px)` }}>how I'd lay it out</div>
        {/* outer sketch frame */}
        <div style={{ position: "absolute", left: X, top: Y, width: Wd, height: 700, borderRadius: 30, border: DASH, opacity: Math.min(1, k * 2),
          boxShadow: `0 0 0 ${10 * g}px rgba(255,61,139,${0.9 * g}), 0 0 ${120 * g}px rgba(255,61,139,${0.6 * g})` }} />
        {/* real title (from his screen) */}
        <div style={{ position: "absolute", left: X + 30, top: Y + 30, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 40}px)` }}>
          <Img src={staticFile("e32/r25/title_still.png")} style={{ width: Wd - 60, display: "block", borderRadius: 16 }} />
        </div>
        {/* pay range: a sketch box (it is a plan, not built yet) */}
        <div style={{ position: "absolute", left: X + 30, top: Y + 230, width: 340, height: 250, borderRadius: 20, border: `4px dashed ${PINK}`, display: "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: Math.min(1, k2 * 2), transform: `scale(${0.9 + 0.1 * k2})` }}>
          <div style={{ ...handText, fontSize: 80, lineHeight: 1, textShadow: "none" }}>pay range</div>
          <div style={{ ...handText, fontSize: 54, lineHeight: 1.1, textShadow: "none", color: "#FFFFFF" }}>goes here</div>
        </div>
        {/* the real truck photo from his design */}
        <div style={{ position: "absolute", left: X + 400, top: Y + 230, opacity: Math.min(1, k2 * 2), transform: `translateX(${(1 - k2) * 300}px)` }}>
          <Img src={staticFile("e32/r25/truck.jpg")} style={{ width: 510, height: 250, objectFit: "cover", display: "block", borderRadius: 18 }} />
        </div>
        {/* the line he typed */}
        <div style={{ position: "absolute", left: X + 30, top: Y + 515, width: Wd - 60, height: 150, borderRadius: 20, border: DASH, padding: "18px 26px", boxSizing: "border-box",
          fontFamily: FONT, fontWeight: 800, fontSize: 41, lineHeight: 1.12, letterSpacing: -0.8, color: "#FFFFFF",
          opacity: Math.min(1, k3 * 2), transform: `translateY(${(1 - k3) * 40}px)` }}>
          <span style={{ color: PINK }}>“</span>I stay because they treat us like family.<span style={{ color: PINK }}>”</span>
        </div>
      </AbsoluteFill>
    </BrandDark>
  );
};

export const R25: React.FC = () => (
  <AbsoluteFill style={{ background: CHARCOAL }}>
    <CamLayer />
    <Scene a={C_TITLE} b={C_WIDE2}><TitleInsert /></Scene>
    <Scene a={C_BOARD} b={C_HEAD2}><Board1 /></Scene>
    <Scene a={C_QUOTE} b={C_WIDE3}><QuoteOver /></Scene>
    <Scene a={C_FINAL} b={END + 1}><Board2 /></Scene>
    <Captions />
    <Audio src={staticFile("e32/r25/voice.wav")} />
    <SfxTrack rows={SFX as any} dir="sfx32/r25" />
    <EnvSfx rows={MUSIC as any} dir="sfx32/r25" />
  </AbsoluteFill>
);
export const R25_TIMELINE = { C_TITLE, C_WIDE2, C_HEAD, C_PUSH, C_BOARD, C_HEAD2, C_QUOTE, C_WIDE3, C_FINAL, END,
  CAPS: CAPS.map((c) => ({ a: +c.a.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.words.map((w) => W[w.i].w).join(" ") })) };
