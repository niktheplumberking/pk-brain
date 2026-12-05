// Batch 2 reel #26 "Walking 1: why I only build websites for plumbers" (follow job), v3: v2 + no frozen holds (card push 1.00->1.08,
// stage zoom), charcoal hand-over until he looks up at 16.40, caption chunks all >= 0.75 s, 8-frame still end hold. v1 = R26.tsx, v2 = R26v2.tsx. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Signature (this reel only): BIG KINETIC WORDS in the room space above and beside him, set BEHIND him with a person matte
// (RVM, public/e32/r26/matte.webm), no cards. Each line lands on its spoken word with a letter stagger / tracking collapse.
// One real-work cutaway: Plumbing by Paul's "What's going on at your place?" section (our design; the H2 Router frame already
// used read-only in #11, no name, logo, phone, licence, staff or town on it), cropped below the header. Never United Plumbing.
// Beats (v2): hook "WHY? / PLUMBERS ONLY" -> "ONE THING / EVERY DAY" -> "FOR YOU?" -> [cutaway] the leak card under "WHAT THEY LOOK
// FOR FIRST", then it rises to the top: "ON TOP" -> giant pink "2" (lands on charcoal, then behind him) -> "FAMILY" behind him,
// carried onto a full-screen "FAMILY / PLUMBING / BUSINESS" -> "ONE PLUMBER / EVERYBODY KNOWS" -> punch-in "CALLS / AUTOMATICALLY"
// -> "PLUMBER? / FOLLOW".
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "./words_v2";
import { SFX, MUSIC } from "./sfx_v3";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, easeInOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";
import { CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";

const CAM = "e32/r26/cam_v3.mp4"; // cut4 = cut3 + 8 still frames at the end (he holds the look)
const MATTE = "e32/r26/matte_v3.webm"; // RVM person matte of cam_v3 (frames 0-829), original pixels + alpha
export const R26V3_FRAMES = 830; // 27.67 s = cut4 (work/cut4/edl.json); "button." ends 27.26, then he holds still
const END = R26V3_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const clean = (s: string) => s.replace(/[.,?!]/g, "");
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && clean(x.w) === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- scenes = footage segments of the cut (edl out_s)
// video boundaries of cut3 (audio boundary of C2 is 7.8333 and of C7 is 15.9: the picture runs on 3 / 7 frames, L-cut)
const C1 = 4.6333, C2 = 7.9333, C3 = 9.7667, C5 = 12.8333, C6 = 14.6667, C7 = 16.1333, C8 = 18.3333, C9 = 24.5667;
const COVER = 14.97;                     // "2" stage hides his look-off at the head of take 4 (14.67-14.97)
const COVER2 = 16.40;                    // v3: charcoal under the "2" -> FAMILY hand-over hides him looking down at the head of take 5 (16.13-16.35)
const L1 = C3;                           // cutaway: the real section (he looks down while saying it)
const L2 = C5;                           // the section rises to the top
const C8B = on("and", idx("thing", 80)); // 22.21 punch-in on "and the calls" (same take, scale jump)

const SHOTS: Shot[] = [
  { a: 0, b: C1, z: 1.0, x: 540, y: 960, push: { at: 0, d: C1, z: 1.04, why: "slow push through the hook" } },
  { a: C1, b: C2, z: 1.0, x: 540, y: 960 },
  { a: C2, b: L1, z: 1.08, x: 540, y: 900 },
  { a: COVER, b: C7, z: 1.0, x: 540, y: 960 },
  { a: COVER2, b: C8, z: 1.06, x: 540, y: 910 },
  { a: C8, b: C8B, z: 1.0, x: 540, y: 960 },
  { a: C8B, b: C9, z: 1.12, x: 540, y: 860 },
  { a: C9, b: END + 1, z: 1.0, x: 540, y: 960, push: { at: on("make"), d: 0.5, z: 1.04, why: "small push as FOLLOW lands" } },
];
const faceAt = (t: number) => t < L1 || (t >= COVER && t < C7) || t >= COVER2;

// ---------------------------------------------------------------- captions: word by word, ONE y (1390), x 170-890, every scene
const CAP_Y = 1366, CAP_SIZE = 60, CAP_L = 160, CAP_W = 740; // one size for every chunk; all caption pixels end above y 1420
const SPEC = ["People usually ask me why", "do you build websites", "for *plumbers *only", "and the answer is", "really *simple.",
  "You see, when you do", "*one *thing *every *day,", "you get really *good", "at it. But what does this", "actually mean for *you?",
  "I already know", "what a homeowner with a", "*leak looks for *first,", "so I put it right on", "*top of your website. But",
  "there is one more *reason.", "My *family also", "runs a local *plumbing", "business. So I guess", "the goal is to become",
  "that *one *plumber that", "everybody knows for", "*one *thing and the", "*calls, they will start", "coming in *automatically.",
  "And if you are a *plumber,", "make sure to hit that", "*follow button."];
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
  const fs = CAP_SIZE;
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

// giant pink "2": lands on the first frame of the "one more reason" shot on charcoal (covers his look-off, 14.67-14.97), then stays
// behind his head (matte) until just before FAMILY lands. Hold 1.53 s.
const TWO_B = on("family") - 0.02;
const Two: React.FC = () => {
  const t = useT();
  const a = C6 - 0.12;
  if (t < C6 || t >= TWO_B) return null;
  const p = sp(t, a, { damping: 12, stiffness: 150, mass: 0.8 });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 640, lineHeight: 1,
        color: PINK, letterSpacing: -20, opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -8}deg)`, transformOrigin: "50% 60%",
        textShadow: "0 20px 80px rgba(255,61,139,.45)" }}>2</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cutaway: the real "What's going on at your place?" section
// crop of h2_router.png (Plumbing by Paul H2 Router frame, 1440x530): x 110-880, y 190-520 (heading + cards 1-2, card 3 fades out at the right edge)
const X0 = 110, Y0 = 190, CW = 770, CH = 330, SW = 1000, S = SW / CW, SH = Math.round(CH * S);
const Section: React.FC = () => {
  const t = useT();
  if (t < L1 || t >= C6) return null;
  const pin = sp(t, L1 - 0.12, { damping: 18, stiffness: 200, mass: 0.7 }); // already moving on the first frame (no empty charcoal)
  const up = lerp(t, L2, L2 + 0.5, 0, 1, easeInOut);
  const top = 560 + (250 - 560) * up;
  const leak = on("leak");
  const r = sp(t, leak, { damping: 14, stiffness: 260, mass: 0.5 });
  // card 1 "Something's leaking": x 120-402, y 328-505 in the image
  const cx = (120 - X0) * S, cy = (328 - Y0) * S, cw = 282 * S, ch = 177 * S;
  const drift = lerp(t, L1, C6, 1.0, 1.08, (x) => x); // v3: a steady visible push through the whole cutaway (no frozen hold)
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      <div style={{ position: "absolute", left: 40, top, width: SW, height: SH + 40, borderRadius: 30, background: "#FFFFFF", overflow: "hidden",
        boxShadow: "0 40px 90px rgba(0,0,0,.5)", opacity: 1, transform: `translateY(${(1 - pin) * 260}px) scale(${(0.9 + 0.1 * pin) * drift})` }}>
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
    return <Behind a={L1} b={L2} breathe={0.05} lines={[
      { text: "WHAT THEY LOOK", a: L1 - 0.12, y: 200, size: 104, mode: "track" },
      { text: "FOR FIRST", a: L1 - 0.12, y: 320, size: 104, mode: "track", color: PINK },
    ]} />;
  }
  if (t >= L2 && t < C6) {
    return <Behind a={L2} b={C6} breathe={0.05} lines={[
      { text: "ON TOP", a: L2 - 0.12, y: 1030, size: 230, color: PINK }, // under the card, never over it while it rises
    ]} />;
  }
  return null;
};

// FAMILY lands behind him on "family"; on "runs" the picture goes full screen (charcoal) and the same FAMILY line carries on with
// PLUMBING / BUSINESS under it: "FAMILY PLUMBING BUSINESS". The stage also covers the end of take 5, where he turns away and steps
// toward the camera (18.1-18.33), and the head of take 6 (he faces the camera from ~18.67). Phrase complete 17.02-19.12.
const FAM_A = on("family"), FS_A = on("runs"), FS_B = 19.12;
const FamilyStage: React.FC = () => {
  const t = useT();
  if (t < FS_A || t >= FS_B) return null;
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
     <AbsoluteFill style={{ transform: `scale(${lerp(t, FS_A, FS_B, 1, 1.08, (x) => x)})`, transformOrigin: "50% 25%" }}>
      <KLine l={{ text: "FAMILY", a: FAM_A - 0.1, y: 130, size: 230 }} />
      <KLine l={{ text: "PLUMBING", a: FS_A - 0.1, y: 400, size: 200, color: PINK }} />
      <KLine l={{ text: "BUSINESS", a: FS_A + 0.15, y: 610, size: 200, mode: "track" }} />
     </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- composition
export const R26v3: React.FC = () => {
  const t = useT();
  const face = faceAt(t);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {face ? <Cam src={CAM} shots={SHOTS} /> : null}
      {/* words that live behind him (drawn over the footage, then the matte puts him back in front) */}
      <Behind a={0} b={on("plumbers")} lines={[{ text: "WHY?", a: -0.12, y: 130, size: 260, mode: "track" }]} />
      <Behind a={on("plumbers")} b={C1} lines={[
        { text: "PLUMBERS", a: on("plumbers"), y: 110, size: 196 },
        { text: "ONLY", a: on("only"), y: 290, size: 196, color: PINK },
      ]} />
      <Behind a={C1} b={C2} lines={[
        { text: "ONE THING", a: on("one"), y: 120, size: 170, color: PINK },
        { text: "EVERY DAY", a: on("every"), y: 290, size: 150, mode: "track" },
      ]} />
      <Behind a={C2} b={L1} lines={[{ text: "FOR YOU?", a: C2 - 0.12, y: 150, size: 230, color: PINK }]} />
      <Two />
      <Behind a={TWO_B} b={FS_A} lines={[{ text: "FAMILY", a: FAM_A - 0.1, y: 130, size: 230 }]} />
      <Behind a={FS_B} b={C8B} lines={[
        { text: "ONE PLUMBER", a: on("become"), y: 130, size: 150, color: PINK },
        { text: "EVERYBODY KNOWS", a: on("everybody"), y: 300, size: 120, mode: "track" },
      ]} />
      <Behind a={C8B} b={on("plumber", idx("are")) - 0.05} breathe={0.02} lines={[
        { text: "CALLS", a: C8B, y: 110, size: 230 },
        { text: "AUTOMATICALLY", a: on("automatically"), y: 360, size: 118, color: PINK, mode: "track" },
      ]} />
      <Behind a={on("plumber", idx("are"))} b={END + 1} lines={[
        { text: "PLUMBER?", a: on("plumber", idx("are")), y: 120, size: 180 },
        { text: "FOLLOW", a: on("make"), y: 300, size: 220, color: PINK },
      ]} />
      {face ? <MatteCam /> : null}
      <FamilyStage />
      <Section />
      <SectionWords />
      <Captions />
      <Audio src={staticFile("e32/r26/voice_v3.wav")} />
      <EnvSfx rows={MUSIC} dir="sfx32/r26/v3" />
      <SfxTrack rows={SFX} dir="sfx32/r26/v3" />
    </AbsoluteFill>
  );
};
