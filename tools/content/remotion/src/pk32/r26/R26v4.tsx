// Reel #26 "Plumbers only" v4 (7 Dec 2026): Nick's general review notes applied to the delivered v3 (R26v3.tsx), rest kept.
// - ONE attention block per moment (big kinetic words behind him vs captions): the kinetic phrase TELLS the line and captions
//   hide for: the hook ("WHY?" -> "PLUMBERS ONLY", until "and the answer"), "FOR YOU?", the "2" + "FAMILY / PLUMBING / BUSINESS"
//   (one more reason -> my family runs a plumbing business), "CALLS / AUTOMATICALLY" and "PLUMBER? / FOLLOW". Dropped kinetic
//   words (captions tell those lines): "ONE THING / EVERY DAY", "ONE PLUMBER / EVERYBODY KNOWS", "WHAT THEY LOOK FOR FIRST", "ON TOP".
// - The punch-in at "and the calls" (scale jump inside one continuous take = a fake cut, Nick's Edu 4 note) is gone: one shot
//   with a slow push from the family stage to the CTA cut.
// - Website cutaway opens on a HERO: Mike's Plumbing hero (our build, rotated away from Paul, which #22 and the Herr audit use),
//   logo + every phone + the owner's name under clean charcoal bars; the "Water where it shouldn't be?" bar on top of the page
//   is ringed on "leak" (= what a homeowner with a leak looks for first, right on top).
// - House captions, no music, house sfx (fresh downloads, sfx_v4.ts).
// Below: the v3 header.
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
import { SFX } from "./sfx_v4";
import { HWord } from "../../house/Captions";
import { WrapCaptions } from "../house7/WrapCaptions";
import { specChunks } from "../../house/chunks";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, easeInOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";
import { CHARCOAL, PINK } from "../../pk31/brand31";

const CAM = "e32/r26/cam_v3.mp4"; // cut4 = cut3 + 8 still frames at the end (he holds the look)
const MATTE = "e32/r26/matte_v3.webm"; // RVM person matte of cam_v3 (frames 0-829), original pixels + alpha
export const R26V4_FRAMES = 822; // review 7 Dec: end tail ~0.15 s after "button." (27.26) // 27.67 s = cut4 (work/cut4/edl.json); "button." ends 27.26, then he holds still
const END = R26V4_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const clean = (s: string) => s.replace(/[.,?!]/g, "");
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && clean(x.w) === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- scenes = footage segments of the cut (edl out_s)
// video boundaries of cut3 (audio boundary of C2 is 7.8333 and of C7 is 15.9: the picture runs on 3 / 7 frames, L-cut)
const FS_B0 = 18.8667; // family stage end (see FS_B)
const C1 = 4.6333, C2 = 7.9333, C3 = 9.7667, C5 = 12.8333, C6 = 14.6667, C7 = 16.1333, C8 = 18.3333, C9 = 24.5667;
const COVER = 14.97;                     // "2" stage hides his look-off at the head of take 4 (14.67-14.97)
const COVER2 = 16.40;                    // v3: charcoal under the "2" -> FAMILY hand-over hides him looking down at the head of take 5 (16.13-16.35)
const L1 = C3;                           // cutaway: the real section (he looks down while saying it)
const L2 = C5;                           // the section rises to the top
const C8B = on("and", idx("thing", 80)); // 22.21 "and the calls": v4 no scale jump here any more (CALLS lands, captions hide)

const SHOTS: Shot[] = [
  { a: 0, b: C1, z: 1.0, x: 540, y: 960, push: { at: 0, d: C1, z: 1.04, why: "slow push through the hook" } },
  { a: C1, b: C2, z: 1.0, x: 540, y: 960 },
  { a: C2, b: L1, z: 1.08, x: 540, y: 900 },
  { a: COVER, b: C7, z: 1.0, x: 540, y: 960 },
  { a: COVER2, b: C8, z: 1.06, x: 540, y: 910 },
  { a: C8, b: C9, z: 1.0, x: 540, y: 960, push: { at: FS_B0, d: C9 - FS_B0, z: 1.08, why: "v4: one continuous take, slow push (no punch-in inside the sentence)" } },
  { a: C9, b: END + 1, z: 1.0, x: 540, y: 960, push: { at: on("make"), d: 0.5, z: 1.04, why: "small push as FOLLOW lands" } },
];
const faceAt = (t: number) => t < L1 || (t >= COVER && t < C7) || t >= COVER2;

// ---------------------------------------------------------------- captions v4: house component, ONE y (1366), x 160-900
const CAP_Y = 1366, CAP_SIZE = 60;
const WD: HWord[] = W.map((x) => ({ ...x, w: x.w.replace(/[.,]$/, "") }));
const SPEC = ["People usually ask me why", "do you build websites", "for *plumbers *only", "and the answer is really *simple",
  "You see when you do *one *thing *every *day", "you get really *good at it", "But what does this", "actually mean for *you?",
  "I already know what", "a homeowner with a", "*leak looks for *first", "so I put it right", "on *top of your website",
  "But there is one", "more *reason", "My *family also", "runs a local *plumbing", "business", "So I guess the goal is to become that *one",
  "*plumber that everybody", "knows for *one *thing", "and the *calls", "they will start", "coming in *automatically",
  "And if you are a *plumber", "make sure to hit", "that *follow button"];
// cuts for captions = picture cuts (C5 is an audio-only join under the website cutaway, so a chunk may run across it)
const CAPS = specChunks(WD, SPEC, { cuts: [C1, C2, L1, C6, C7, C9] });
const HIDE: [number, number][] = [
  [0, at("and")],                       // hook: "WHY?" -> "PLUMBERS ONLY" tells "people ask me why ... plumbers only"
  [at("But", idx("it")) - 0.03, L1],    // "FOR YOU?" tells "But what does this actually mean for you?"
  [C6, FS_B0],                          // "2" + FAMILY / PLUMBING / BUSINESS (held to the cut back to his face, review 7 Dec)
  [C8B, END + 1],                       // "CALLS / AUTOMATICALLY" then "PLUMBER? / FOLLOW"
];
// review 7 Dec: WrapCaptions = house style + balanced two-line break only when a chunk is wider than one line (chunks >= 0.8 s)
const Captions: React.FC = () => <WrapCaptions W={WD} chunks={CAPS} y={CAP_Y} size={CAP_SIZE} theme="dark" hide={HIDE} />;
export const R26V4_TIMELINE = { CAPS, HIDE, END };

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

// ---------------------------------------------------------------- cutaway v4: Mike's Plumbing HERO (our build), covered
// public/e32/r26/mikes_hero_cov.png = real31/r10v4/mikes_desk_970.jpg (real 1440 px capture) with charcoal bars over the logo
// (header + photo badge), every phone number and both "Text Mike" buttons and the owner caption. Shown x 100-1340, y 0-930.
const X0 = 100, CW = 1240, SW = 1040, S = SW / CW, SH = Math.round(930 * S);
const Section: React.FC = () => {
  const t = useT();
  if (t < L1 || t >= C6) return null;
  const pin = sp(t, L1 - 0.12, { damping: 18, stiffness: 200, mass: 0.7 }); // already moving on the first frame
  const leak = on("leak"), top = on("top");
  const r = sp(t, leak, { damping: 14, stiffness: 260, mass: 0.5 });
  const pulse = t >= top ? sp(t, top, { damping: 9, stiffness: 240, mass: 0.5 }) : 0; // "right on TOP": the ring pops again
  // the "Water where it shouldn't be?" bar: x 100-1320, y 136-180 in the capture
  const bx = (100 - X0) * S, by = 136 * S, bw = 1220 * S, bh = 44 * S;
  // steady push toward the top of the page through the whole cutaway (no frozen hold)
  const drift = lerp(t, L1, C6, 1.0, 1.06, (x) => x);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      <div style={{ position: "absolute", left: 20, top: 300, width: SW, height: SH, borderRadius: 30, background: "#0E0E0E", overflow: "hidden",
        boxShadow: "0 40px 90px rgba(0,0,0,.5), 0 0 0 2px rgba(255,255,255,.14)", transform: `translateY(${(1 - pin) * 260}px) scale(${(0.9 + 0.1 * pin) * drift})`, transformOrigin: "50% 10%" }}>
        <Img src={staticFile("e32/r26/mikes_hero_cov.png")} style={{ position: "absolute", left: -X0 * S, top: 0, width: 1440 * S, height: 970 * S, maxWidth: "none" }} />
        {t >= leak ? (
          <div style={{ position: "absolute", left: bx - 8, top: by - 8, width: bw + 16, height: bh + 16, borderRadius: 16, border: `6px solid ${PINK}`,
            opacity: Math.min(1, r * 2), transform: `scale(${(1.15 - 0.15 * r) * (1 + 0.04 * Math.sin(pulse * Math.PI))})`, boxShadow: "0 0 36px rgba(255,61,139,.6)" }} />
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
// FAMILY lands behind him on "family"; on "runs" the picture goes full screen (charcoal) and the same FAMILY line carries on with
// PLUMBING / BUSINESS under it: "FAMILY PLUMBING BUSINESS". The stage also covers the end of take 5, where he turns away and steps
// toward the camera (18.1-18.33), and the head of take 6 (he faces the camera from ~18.67). Phrase complete 17.02-19.12.
const FAM_A = on("family"), FS_A = on("runs"), FS_B = 18.8667; // v4: back on his face at 18.87 (eyes on the lens from there; v3 held the empty stage to 19.12 = 0.63 s freeze)
const FamilyStage: React.FC = () => {
  const t = useT();
  if (t < FS_A || t >= FS_B) return null;
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
     <AbsoluteFill style={{ transform: `scale(${lerp(t, FS_A, FS_B, 1, 1.08, (x) => x)})`, transformOrigin: "50% 25%",
       /* review 7 Dec: the words hold to the cut back to his face (no empty charcoal) */ }}>
      <KLine l={{ text: "FAMILY", a: FAM_A - 0.1, y: 130, size: 230 }} />
      <KLine l={{ text: "PLUMBING", a: FS_A - 0.1, y: 400, size: 200, color: PINK }} />
      <KLine l={{ text: "BUSINESS", a: FS_A + 0.15, y: 610, size: 200, mode: "track" }} />
     </AbsoluteFill>
    </AbsoluteFill>
  );
};

// review 7 Dec: charcoal cover stages carrying the SAME kinetic line, so the cut to his face is seamless (the word stays put):
// - opening 0-0.633 s: his lids are down at the head of the only full hook take ("People" starts 0.08 s); eyes on the lens from 0.63
// - 7.84-8.267 s: the head of take 2 ("But what does this") has his eyes rolled up/aside until ~8.27
const OPEN_B = 19 / FPS, FY_A = at("But", idx("it")) - 0.03, FY_B = 8.2667;
const CoverStage: React.FC<{ a: number; b: number; l: Line }> = ({ a, b, l }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  return <AbsoluteFill style={{ background: CHARCOAL }}><KLine l={l} /></AbsoluteFill>;
};

// ---------------------------------------------------------------- composition
export const R26v4: React.FC = () => {
  const t = useT();
  const face = faceAt(t);
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      {face ? <Cam src={CAM} shots={SHOTS} /> : null}
      {/* words that live behind him (drawn over the footage, then the matte puts him back in front) */}
      <Behind a={0} b={on("plumbers")} lines={[{ text: "WHY?", a: -0.12, y: 130, size: 260, mode: "track" }]} />
      <Behind a={on("plumbers")} b={at("and") - 0.02} lines={[
        { text: "PLUMBERS", a: on("plumbers"), y: 110, size: 196 },
        { text: "ONLY", a: on("only"), y: 290, size: 196, color: PINK },
      ]} />
      {/* v4: "ONE THING / EVERY DAY" dropped (captions tell that line) */}
      <Behind a={at("But", idx("it")) - 0.03} b={L1} lines={[{ text: "FOR YOU?", a: at("But", idx("it")) - 0.03, y: 150, size: 230, color: PINK }]} />
      <Two />
      <Behind a={TWO_B} b={FS_A} lines={[{ text: "FAMILY", a: FAM_A - 0.1, y: 130, size: 230 }]} />
      {/* v4: "ONE PLUMBER / EVERYBODY KNOWS" dropped (captions tell that line) */}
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
      <CoverStage a={0} b={OPEN_B} l={{ text: "WHY?", a: -0.12, y: 130, size: 260, mode: "track" }} />
      <CoverStage a={FY_A} b={FY_B} l={{ text: "FOR YOU?", a: FY_A, y: 150, size: 230, color: PINK }} />
      <Section />
      <Captions />
      <Audio src={staticFile("e32/r26/voice_v3.wav")} />
      <SfxTrack rows={SFX} dir="sfx32/r26/v4" />
    </AbsoluteFill>
  );
};
