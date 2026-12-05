// Batch 2 reel #26 "Walking 1: why I only build websites for plumbers" (follow job), v1. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Signature (this reel only): BIG KINETIC WORDS in the room space above and beside him, set BEHIND him with a person matte
// (RVM, public/e32/r26/matte.webm), no cards. Each line lands on its spoken word with a letter stagger / tracking collapse.
// One real-work cutaway: Plumbing by Paul's "What's going on at your place?" section (our design; the H2 Router frame already
// used read-only in #11, no name, logo, phone, licence, staff or town on it), cropped below the header. Never United Plumbing.
// Beats: hook "WHY? / PLUMBERS ONLY" -> "ONE THING / EVERY DAY" -> "WHAT DOES IT MEAN / FOR YOU?" -> [cutaway] the leak card,
// then it rises to the top: "RIGHT ON TOP" -> giant pink "2" + "reason" -> "my FAMILY / PLUMBING BUSINESS" -> "the goal: ONE
// PLUMBER / EVERYBODY KNOWS" -> punch-in "CALLS / COMING IN / AUTOMATICALLY" -> "PLUMBER? / FOLLOW".
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX, MUSIC } from "./sfx";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, easeInOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";
import { CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";

const CAM = "e32/r26/cam.mp4";
const MATTE = "e32/r26/matte.webm"; // RVM person matte of the whole cut (frames 0-825), original pixels + alpha
export const R26_FRAMES = 826; // 27.53 s = the cut (work/cut2/edl.json); "button." ends 27.37
const END = R26_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const clean = (s: string) => s.replace(/[.,?!]/g, "");
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && clean(x.w) === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- scenes = footage segments of the cut (edl out_s)
const C1 = 4.6333, C2 = 7.8333, C3 = 9.9, C5 = 12.9667, C6 = 14.8, C7 = 16.0333, C8 = 18.4667, C9 = 24.7;
const L1 = C3;                           // cutaway: the real section (he looks down while saying it)
const L2 = C5;                           // the section rises to the top
const C8B = on("and", idx("thing", 80)); // 22.64 punch-in on "and the calls" (same take, scale jump)

const SHOTS: Shot[] = [
  { a: 0, b: C1, z: 1.0, x: 540, y: 960, push: { at: 0, d: C1, z: 1.04, why: "slow push through the hook" } },
  { a: C1, b: C2, z: 1.0, x: 540, y: 960 },
  { a: C2, b: L1, z: 1.08, x: 540, y: 900 },
  { a: C6, b: C7, z: 1.0, x: 540, y: 960 },
  { a: C7, b: C8, z: 1.06, x: 540, y: 910 },
  { a: C8, b: C8B, z: 1.0, x: 540, y: 960 },
  { a: C8B, b: C9, z: 1.12, x: 540, y: 860 },
  { a: C9, b: END + 1, z: 1.0, x: 540, y: 960, push: { at: on("follow"), d: 0.5, z: 1.04, why: "small push on FOLLOW" } },
];
const faceAt = (t: number) => t < L1 || t >= C6;

// ---------------------------------------------------------------- captions: word by word, ONE y (1390), x 170-890, every scene
const CAP_Y = 1390, CAP_SIZE = 72, CAP_L = 170, CAP_W = 720;
const SPEC = ["People usually ask me", "why do you build websites", "for *plumbers *only", "and the answer is", "really *simple.",
  "You see, when you", "do *one *thing", "*every *day, you get", "really *good at it.", "But what does this", "actually mean for *you?",
  "I already know", "what a homeowner", "with a *leak", "looks for *first,", "so I put it", "right on *top", "of your website.",
  "But there is one", "more *reason.", "My *family also", "runs a local", "*plumbing business.", "So I guess the goal", "is to become that",
  "*one *plumber that", "everybody knows", "for *one *thing", "and the *calls,", "they will start coming", "in *automatically.",
  "And if you are", "a *plumber,", "make sure to hit", "that *follow button."];
type Cap = { a: number; b: number; words: { i: number; key: boolean }[]; len: number };
const CAPS: Cap[] = (() => {
  let i = 0;
  const cs = SPEC.map((line) => ({ a: 0, b: 0, len: line.replace(/\*/g, "").length, words: line.split(" ").map((tok) => {
    const c = tok.replace(/^\*/, ""); if (W[i].w !== c) throw new Error(`caption mismatch ${c} vs ${W[i].w}`);
    return { i: i++, key: tok.startsWith("*") };
  }) }));
  if (i !== W.length) throw new Error("captions do not cover every word");
  cs.forEach((c) => { c.a = W[c.words[0].i].s - 0.03; });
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
  const fs = Math.min(CAP_SIZE, Math.floor(CAP_W / (0.56 * c.len)));
  return (
    <div style={{ position: "absolute", left: CAP_L, width: CAP_W, top: CAP_Y, transform: "translateY(-50%)", display: "flex", flexWrap: "nowrap",
      justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: fs, letterSpacing: -1.2, lineHeight: 1.08, whiteSpace: "nowrap" }}>
      {c.words.map((w) => {
        const s = W[w.i].s - 0.03;
        const p = sp(t, s, { damping: 14, stiffness: 320, mass: 0.45 });
        return (
          <span key={w.i} style={{ margin: `0 ${fs * 0.12}px`, color: w.key ? PINK : "#FFFFFF", opacity: t < s ? 0 : Math.min(1, p * 2.5),
            display: "inline-block", transform: `translateY(${(1 - p) * 14}px) scale(${0.86 + 0.14 * p})`,
            textShadow: `${ring(3.5, CHARCOAL)}, 0 6px 16px rgba(0,0,0,.45)` }}>{clean(W[w.i].w)}</span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the signature: kinetic lines behind him
type Line = { text: string; a: number; y: number; size: number; color?: string; hand?: boolean; mode?: "stagger" | "track" | "slideL" | "slideR"; stroke?: boolean; x?: number; rot?: number };
const shade = "0 14px 40px rgba(0,0,0,.35)";
const KLine: React.FC<{ l: Line }> = ({ l }) => {
  const t = useT();
  if (t < l.a) return null;
  const mode = l.mode ?? "stagger";
  const col = l.color ?? "#FFFFFF";
  const base: React.CSSProperties = { position: "absolute", left: 0, right: 0, top: l.y, textAlign: "center", whiteSpace: "nowrap",
    fontFamily: l.hand ? HAND : FONT, fontWeight: l.hand ? 700 : 900, fontSize: l.size, lineHeight: 1, color: l.stroke ? "rgba(0,0,0,0)" : col,
    WebkitTextStroke: l.stroke ? `5px ${col}` : undefined, textShadow: l.stroke ? undefined : shade,
    transform: `${l.x ? `translateX(${l.x}px) ` : ""}${l.rot ? `rotate(${l.rot}deg)` : ""}` };
  if (mode === "track") {
    const p = sp(t, l.a, { damping: 20, stiffness: 170, mass: 0.7 });
    return <div style={{ ...base, letterSpacing: lerp(p, 0, 1, l.size * 0.35, -l.size * 0.04), opacity: Math.min(1, p * 2) }}>{l.text}</div>;
  }
  if (mode === "slideL" || mode === "slideR") {
    const p = sp(t, l.a, { damping: 17, stiffness: 230, mass: 0.55 });
    const dx = (mode === "slideL" ? -1 : 1) * (1 - p) * 900;
    return <div style={{ ...base, letterSpacing: -l.size * 0.04, transform: `translateX(${dx + (l.x ?? 0)}px)` }}>{l.text}</div>;
  }
  return (
    <div style={{ ...base, letterSpacing: l.hand ? 0 : -l.size * 0.04 }}>
      {l.text.split("").map((ch, k) => {
        const p = sp(t, l.a + k * 0.022, { damping: 13, stiffness: 260, mass: 0.5 });
        return <span key={k} style={{ display: "inline-block", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 70}px) scale(${0.7 + 0.3 * p})` }}>{ch === " " ? " " : ch}</span>;
      })}
    </div>
  );
};
const Behind: React.FC<{ a: number; b: number; lines: Line[]; breathe?: number }> = ({ a, b, lines, breathe = 0.03 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const z = lerp(t, a, b, 1, 1 + breathe, easeInOut);
  return <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 20%" }}>{lines.map((l, k) => <KLine key={k} l={l} />)}</AbsoluteFill>;
};
const MatteCam: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      <OffthreadVideo src={staticFile(MATTE)} transparent muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

// giant pink "2" behind his head (one more reason)
const Two: React.FC = () => {
  const t = useT();
  const a = on("one", idx("there"));
  if (t < C6 || t >= C7) return null;
  const p = sp(t, a, { damping: 12, stiffness: 150, mass: 0.8 });
  return (
    <AbsoluteFill>
      {t >= a ? <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 640, lineHeight: 1,
        color: PINK, letterSpacing: -20, opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -8}deg)`, transformOrigin: "50% 60%",
        textShadow: "0 20px 80px rgba(255,61,139,.45)" }}>2</div> : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cutaway: the real "What's going on at your place?" section
// crop of h2_router.png (Plumbing by Paul H2 Router frame, 1440x530): x 110-880, y 190-520 (heading + cards 1-2, card 3 fades out at the right edge)
const X0 = 110, Y0 = 190, CW = 770, CH = 330, SW = 1000, S = SW / CW, SH = Math.round(CH * S);
const Section: React.FC = () => {
  const t = useT();
  if (t < L1 || t >= C6) return null;
  const pin = sp(t, L1, { damping: 18, stiffness: 200, mass: 0.7 });
  const up = lerp(t, L2 + 0.1, L2 + 0.75, 0, 1, easeInOut);
  const top = 560 + (250 - 560) * up;
  const leak = on("leak");
  const r = sp(t, leak, { damping: 14, stiffness: 260, mass: 0.5 });
  // card 1 "Something's leaking": x 120-402, y 328-505 in the image
  const cx = (120 - X0) * S, cy = (328 - Y0) * S, cw = 282 * S, ch = 177 * S;
  const drift = lerp(t, L1, C6, 1.0, 1.03, easeInOut);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      <div style={{ position: "absolute", left: 40, top, width: SW, height: SH + 40, borderRadius: 30, background: "#FFFFFF", overflow: "hidden",
        boxShadow: "0 40px 90px rgba(0,0,0,.5)", opacity: Math.min(1, pin * 2), transform: `translateY(${(1 - pin) * 260}px) scale(${(0.9 + 0.1 * pin) * drift})` }}>
        <div style={{ position: "absolute", left: 0, top: 20, width: SW, height: SH, overflow: "hidden",
          WebkitMaskImage: "linear-gradient(90deg, #000 93%, rgba(0,0,0,0) 100%)" }}>
          <Img src={staticFile("e32/r26/h2_router.png")} style={{ position: "absolute", left: -X0 * S, top: -Y0 * S, width: 1440 * S, height: 530 * S, maxWidth: "none" }} />
          {t >= leak ? (
            <div style={{ position: "absolute", left: cx - 10, top: cy - 10, width: cw + 20, height: ch + 20, borderRadius: 30, border: `8px solid ${PINK}`,
              opacity: Math.min(1, r * 2), transform: `scale(${1.25 - 0.25 * r})`, boxShadow: "0 0 40px rgba(255,61,139,.55)" }} />
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
const SectionWords: React.FC = () => {
  const t = useT();
  if (t >= L1 && t < L2) {
    return <Behind a={L1} b={L2} breathe={0} lines={[
      { text: "WHAT THEY LOOK", a: L1, y: 200, size: 104, mode: "track" },
      { text: "FOR FIRST", a: L1 + 0.25, y: 320, size: 104, mode: "track", color: PINK },
    ]} />;
  }
  if (t >= L2 && t < C6) {
    return <Behind a={L2} b={C6} breathe={0} lines={[
      { text: "right", a: on("right"), y: 735, size: 120, hand: true, rot: -6, x: -300 },
      { text: "ON TOP", a: on("top"), y: 860, size: 230, color: PINK },
    ]} />;
  }
  return null;
};

// full-screen beat on "plumbing business": covers the end of take 5, where he turns away and steps toward the camera (18.2-18.8)
const FS_A = on("plumbing", idx("local")), FS_B = 18.85; // he faces the camera again from ~18.8 (start of take 6)
const FamilyStage: React.FC = () => {
  const t = useT();
  if (t < FS_A || t >= FS_B) return null;
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      <KLine l={{ text: "a local", a: FS_A, y: 430, size: 120, hand: true, rot: -5, x: -200 }} />
      <KLine l={{ text: "PLUMBING", a: FS_A, y: 540, size: 200, color: PINK }} />
      <KLine l={{ text: "BUSINESS", a: on("business"), y: 740, size: 200, mode: "track" }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- composition
export const R26: React.FC = () => {
  const t = useT();
  const face = faceAt(t);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {face ? <Cam src={CAM} shots={SHOTS} /> : null}
      {/* words that live behind him (drawn over the footage, then the matte puts him back in front) */}
      <Behind a={0} b={on("plumbers")} lines={[{ text: "WHY?", a: 0, y: 130, size: 260, mode: "track" }]} />
      <Behind a={on("plumbers")} b={C1} lines={[
        { text: "PLUMBERS", a: on("plumbers"), y: 110, size: 196 },
        { text: "ONLY", a: on("only"), y: 290, size: 196, color: PINK },
      ]} />
      <Behind a={C1} b={C2} lines={[
        { text: "ONE THING", a: on("one"), y: 120, size: 170, color: PINK },
        { text: "EVERY DAY", a: on("every"), y: 290, size: 150, mode: "track" },
      ]} />
      <Behind a={C2} b={L1} lines={[
        { text: "what does it mean", a: on("what"), y: 120, size: 100, hand: true },
        { text: "FOR YOU?", a: on("for", idx("mean")), y: 220, size: 200, color: PINK },
      ]} />
      <Two />
      {t >= C6 && t < C7 ? <Behind a={C6} b={C7} lines={[{ text: "reason", a: on("reason"), y: 300, size: 130, hand: true, rot: -7, x: 300 }]} /> : null}
      <Behind a={C7} b={C8} lines={[
        { text: "my", a: on("My"), y: 40, size: 100, hand: true, x: -400, rot: -8 },
        { text: "FAMILY", a: on("family"), y: 130, size: 230 },
      ]} />
      <Behind a={C8} b={C8B} lines={[
        { text: "the goal:", a: on("goal"), y: 100, size: 100, hand: true },
        { text: "ONE PLUMBER", a: on("one", idx("become")), y: 200, size: 150, color: PINK },
        { text: "EVERYBODY KNOWS", a: on("everybody"), y: 360, size: 104, mode: "track" },
      ]} />
      <Behind a={C8B} b={C9} breathe={0.02} lines={[
        { text: "CALLS", a: on("calls"), y: 110, size: 230 },
        { text: "COMING IN", a: on("coming"), y: 340, size: 130, mode: "slideL", stroke: true },
        { text: "AUTOMATICALLY", a: on("automatically"), y: 470, size: 118, color: PINK, mode: "track" },
      ]} />
      <Behind a={C9} b={END + 1} lines={[
        { text: "PLUMBER?", a: on("plumber", idx("are")), y: 120, size: 180 },
        { text: "FOLLOW", a: on("follow"), y: 300, size: 220, color: PINK },
      ]} />
      {face ? <MatteCam /> : null}
      <FamilyStage />
      <Section />
      <SectionWords />
      <Captions />
      <Audio src={staticFile("e32/r26/voice.wav")} />
      <EnvSfx rows={MUSIC} dir="sfx32/r26" />
      <SfxTrack rows={SFX} dir="sfx32/r26" />
    </AbsoluteFill>
  );
};
