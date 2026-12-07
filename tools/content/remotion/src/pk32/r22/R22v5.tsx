// Reel #22 "Google Ads lead cost" v5 (7 Dec 2026, Nick's general review notes on top of the delivered v4 = R22.tsx):
// - CTA re-cut: the v4 CTA take looked down at the laptop on "I'll check your Google Maps situation"; v5 uses the last
//   raw take (470.82-474.62 s), eyes on camera the whole line, pointing up at the GOOGLE graphic (cut5 = cut4 to frame 912 + it).
// - ONE attention block: captions hidden while a number/text graphic tells the line (hook $130, the whole math canvas, the
//   Maps graphic, the "comment the word GOOGLE" graphic). The hook $130 now leaves on "and honestly" so captions take over;
//   the CTA graphic leaves on "I'll". Website chapter: title dropped, the site image (no text of ours) sits with captions.
// - Our site opens on the HERO: the clean Plumbing by Paul hero (Nick 7 Dec 13:09 UTC: client names and logos may show; no bars).
// - House captions (pink + white / pink + charcoal on the white stage), no music, house sfx (fresh downloads, sfx_v5.ts).
// Below: the v4 header.
// Batch 2 reel #22 "Money 1: what one Google Ads lead costs" (MONEY MATH), v1, built 5 Dec 2026.
// Visual idea (plan 2026-12-05-batch2-ideas.md): the number is BUILT step by step on one dark canvas that a virtual camera
// travels down (M8I continuous canvas): ad click -> $10 -> 8 leads / 100 clicks / $1,000 -> $1,000 / 8 = $125 ~ $130 per lead
// -> 1 lead is not a booked job -> ads switched off, calls line drops to 0. Then the white chapter: our real work (v3: the
// Plumbing by Paul homepage, no people, logo covered) and a Maps pin that keeps ringing. Hook: a giant "$130" BEHIND his head (N21, RVM matte).
// CTA: "comment GOOGLE" above his head in the wall space. Every time comes from the word timings (words.ts) and the footage cuts
// of the cut2 re-cut (frames 323, 501, 761, 951, 1001). Voice untouched (loudness.sh after render).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { WORDS } from "./words_v5";
import { SFX } from "./sfx_v5";
import { HWord } from "../../house/Captions";
import { WrapCaptions } from "../house7/WrapCaptions";
import { specChunks } from "../../house/chunks";
import {
  Captions31, FONT, FPS, GFONT, HAND, Shot, Word, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, shotTransform, sp, useT,
  SfxTrack, FlashDip, PhoneGlyph,
} from "../../pk31/lib31";
import { BrandDark, BrandStage, CARD_SHADOW, CHARCOAL, PINK } from "../../pk31/brand31";

const W = WORDS as unknown as Word[];
const CAM = "e32/r22/cam_v5.mp4";
export const R22V5_FRAMES = 1019; // cut5: 912 frames of cut4 + the new CTA take; review 7 Dec: end tail ~0.15 s after "situation." (ends 33.82)
const R22_FRAMES = R22V5_FRAMES; // v4 was 1031; // v3 cut4 = cut3 minus 3 head frames (voice within 0.1 s of frame 0) plus 5 source frames after "situation." (natural tail)
const END = R22_FRAMES / FPS; // 35.6
const F = (f: number) => (f - 3) / FPS; // frame numbers below are cut3 frames; cut4 starts 3 frames later
const snap = (t: number) => Math.round(t * FPS) / FPS;
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03; // element lands on its word: onset - 0.03 s

// ---- chapters (frame edges) ----
const T_MATH = F(194); // v2: white flash on the join right before "So let's actually do the math"
const FACE2_A = F(420); // "and trust me, that's not even the worst part." on his face
const FACE2_B = F(478); // footage cut; back to the canvas one step further ("That $130")
const T_SOL = F(731); // footage cut = "But if you had your own website": white chapter
const T_MAPS = snap(at("your", idx("Google,")) - 0.03); // "your Google Maps ..."
const T_CTA = F(915); // footage cut: "Now if you comment the word GOOGLE"
const SHOW: [number, number][] = [[0, T_MATH], [FACE2_A, FACE2_B], [T_CTA, END]];

// ---- camera: face centre in cam.mp4 measured (Haar, every 15 f): x 485-524 (median 503), y 898-936 (median 915), w ~208.
// Static framing per shot inside the caps (opening <= 1.08x, face <= 1.30x); pushes only on a reason word.
const SHOTS: Shot[] = [
  { a: 0, b: T_MATH, z: 1.08, x: 503, y: 1031, push: { at: on("lot"), d: 0.7, z: 1.2, why: "a LOT of money for one phone call" } },
  { a: FACE2_A, b: FACE2_B, z: 1.2, x: 503, y: 1048, push: { at: on("worst"), d: 0.5, z: 1.28, why: "not even the WORST part" } },
  // v5: one continuous CTA take (face centre measured x 465-489, y 910-920); slow push from "I'll" to the end (no frozen hold)
  { a: T_CTA, b: END + 1, z: 1.1, x: 494, y: 1040, push: { at: on("I'll"), d: END - on("I'll"), z: 1.2, why: "I'll check YOUR Google Maps (the graphic has left, his face carries the close)" } },
];

// ---- captions v5: house component, ONE y (1350) through all scenes, x 160-900. Display words without , and . (spec tokens match).
const CAP_Y = 1350, CAP_SIZE = 60; // 60 so a 5-word chunk fits x 160-900 (fewer, longer chunks: >= ~0.8 s where his pace allows)
const WD: HWord[] = W.map((x) => ({ ...x, w: x.w.replace(/[.,]$/, "") }));
const CHUNK_SPEC = [
  "One Google Ads lead", "costs plumbers around", "*$130", "and honestly", "that is a lot of money", "for a single phone call",
  "So let's actually do", "the math here", "One click on a", "plumbing ad costs", "about *$10", "and only eight out", "of 100 clicks",
  "turn into an", "actual lead", "and trust me that's not even the *worst part", "That *$130", "only gets you one", "lead and not even",
  "a booked job", "and the moment", "you stop paying", "for the ad spend", "the calls stop coming", "in as well", "But if you had your *own",
  "website to rank higher", "on *Google", "your Google Maps", "would continue", "getting you the calls", "organically",
  "Now if you comment", "the word GOOGLE", "I'll check your Google Maps situation",
];
const CHUNKS = specChunks(WD, CHUNK_SPEC, { cuts: [T_MATH, FACE2_A, FACE2_B, T_SOL, T_MAPS, T_CTA] });
export const CAP_SIZE_PX = CAP_SIZE;
export const CAP_CHUNK_TEXT = CHUNKS.map((c) => c.text);
// one attention block: captions off while a graphic with its own text tells the line
const HOOK_OUT = at("and"); // the hook $130 has left when "and honestly" starts (captions take over on that word)
const CTA_OUT = at("I'll") + 0.2; // review 7 Dec: the comment-GOOGLE graphic holds through "I'll" (fade ends 0.2 s after its onset)
// review 7 Dec: "a lot of money | for a single phone call" has the only take's pause cut at 5.40 s and his eyes go down from ~5.0 s:
// a "$130 = 1 phone call" card covers his face from "money" to the math canvas (the audio join is no longer on his face)
const P_A = on("money");
const HIDE: [number, number][] = [
  [0, HOOK_OUT],          // the $130 builds behind his head and lands (it IS the line)
  [P_A, T_MATH],               // review 7 Dec: the "$130 = 1 phone call" card tells "money for a single phone call"
  [T_MATH, FACE2_A],            // math canvas part 1 (title, ad click, 1 click = $10, leads/clicks/ad spend)
  [FACE2_B, T_SOL],             // math canvas part 2 ($130 per lead, 1 lead != booked job, ads off -> 0 calls)
  [T_MAPS, T_CTA],              // the Maps graphic (title, pin, incoming calls, Ad spend $0)
  [T_CTA, CTA_OUT],             // "comment the word GOOGLE" graphic
];
const capTheme = (t: number) => (t >= T_SOL && t < T_CTA ? "light" : "dark") as "light" | "dark";
// review 7 Dec: WrapCaptions (balanced two lines only when a chunk is wider than one line; "and trust me that's not even the worst part")
const Captions: React.FC = () => <WrapCaptions W={WD} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} theme={capTheme} hide={HIDE} />;

// ============ face layer: video + (hook) giant "$130" behind his head + person matte, all in one camera transform ============
const HookNumber: React.FC = () => {
  const t = useT();
  // v2: builds behind his head from the first word (one glyph per word: One / Google / Ads / lead), lands on "$130," (boom)
  const a = on("$130,");
  const build = [on("One"), on("Google"), on("Ads"), on("lead")];
  if (t < build[0] || t >= HOOK_OUT) return null;
  const out = lerp(t, HOOK_OUT - 0.25, HOOK_OUT, 1, 0, easeInOut); // v5: leaves on "and honestly" (captions take over)
  const glyphs = ["$", "1", "3", "0"];
  const land = t >= a ? sp(t, a, { damping: 11, stiffness: 200, mass: 0.7 }) : 0;
  const drift = lerp(t, build[0], T_MATH, 1, 1.07, Easing.linear) * (t >= a ? 1 + 0.12 * (1 - land) : 1);
  return (
    // layer coords: centre x 503 / y 735 -> screen (540, ~640) at 1.08x; the head (top ~ y 800 layer) covers its lower middle
    <div style={{ position: "absolute", left: 503 - 600, width: 1200, top: 735 - 230, height: 460, display: "flex", justifyContent: "center", alignItems: "center",
      transform: `scale(${drift})`, opacity: out, fontFamily: FONT, fontWeight: 900, fontSize: 400, letterSpacing: -6, lineHeight: 1 }}>
      {glyphs.map((g, k) => {
        const p0 = lerp(t, build[k], build[k] + 8 / FPS, 0, 1, easeOut);
        const p = p0 * (0.42 + 0.58 * Math.min(1, land * 1.4)); // ghosted while building, full on the landing
        const dollar = g === "$";
        return (
          <span key={k} style={{ display: "inline-block", opacity: p, transform: `scale(${1.35 - 0.35 * p0}) translateY(${(1 - p0) * -30}px)`,
            filter: `blur(${(1 - p0) * 14}px) drop-shadow(0 14px 40px rgba(0,0,0,.45))`, fontSize: dollar ? 280 : 400, marginRight: dollar ? 10 : 0,
            color: dollar ? PINK : "transparent",
            backgroundImage: dollar ? undefined : "repeating-linear-gradient(0deg, #FFFFFF 0 10px, rgba(255,255,255,.62) 10px 14px)",
            WebkitBackgroundClip: dollar ? undefined : "text", backgroundClip: dollar ? undefined : "text" }}>{g}</span>
        );
      })}
    </div>
  );
};
const FaceLayer: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      <OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} />
      {t < T_MATH ? (
        <>
          <HookNumber />
          {/* person matte (RVM, cam frames 0-201) on top of the number = the number sits behind his head */}
          <Sequence from={-3} durationInFrames={202} layout="none">
            <AbsoluteFill><OffthreadVideo src={staticFile("e32/r22/person_hook.webm")} transparent muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============ the math canvas (one tall dark canvas, virtual camera travels down it) ============
// stations: camera Y offset (canvas px at the top of the screen) and when the camera starts moving there
const STATIONS: [number, number][] = [
  [T_MATH, 0], // title + ad card + "1 click = $10"
  [on("and", idx("$10,")), 750], // "1 click = $10" stays on top, leads / clicks / ad spend below
  [FACE2_B + 0.04, 1420], // AD SPEND $1,000 on top, $1,000 / 8 = $125 ~ $130 per lead
  [on("gets"), 2700], // 1 lead is not a booked job (v2: pan starts on "gets", no 2 s hold)
  [on("and", idx("job,")) - 0.05, 3570], // ads switched off, calls drop
];
const PAN = 0.45;
const camY = (t: number) => {
  let y = STATIONS[0][1];
  for (let i = 1; i < STATIONS.length; i++) {
    const [a, v] = STATIONS[i];
    if (t >= a) y = interpolate(t, [a, a + PAN], [STATIONS[i - 1][1], v], { ...clamp, easing: easeInOut });
  }
  // v2: a slow continuous drift (14 px/s) between moves, so no station ever freezes
  const st = [...STATIONS].reverse().find(([a]) => t >= a + PAN);
  return y + (st ? (t - st[0] - PAN) * 14 : 0);
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44, letterSpacing: 5, color: "#9A9A9A" }}>{children}</div>
);
const pop = (t: number, a: number, cfg = { damping: 13, stiffness: 210, mass: 0.6 }) => sp(t, a, cfg);
const fmt = (n: number) => n.toLocaleString("en-US");

const Cursor: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <svg width={78} height={78} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - 0.14 * press})`, transformOrigin: "10% 10%",
    filter: "drop-shadow(0 6px 10px rgba(0,0,0,.35))" }}>
    <path d="M4 2.5l15 9.2-6.6 1.3 3.9 7.3-2.9 1.5-3.9-7.4-5.5 4.4z" fill="#FFFFFF" stroke="#141414" strokeWidth={1.3} strokeLinejoin="round" />
  </svg>
);

const AdCard: React.FC = () => {
  const t = useT();
  const a = on("One", idx("here."));
  const tClick = on("click");
  const p = lerp(t, a, a + 0.3, 0, 1);
  if (t < a || t >= STATIONS[1][0]) return null; // v2: unmounted when the pan starts
  // cursor glides onto the ad title, presses on "click"
  const cx = interpolate(t, [a, tClick - 0.05], [860, 420], { ...clamp, easing: easeInOut });
  const cy = interpolate(t, [a, tClick - 0.05], [760, 330], { ...clamp, easing: easeInOut });
  const press = t >= tClick && t < tClick + 0.16 ? Math.sin(((t - tClick) / 0.16) * Math.PI) : 0;
  const ring = t >= tClick ? lerp(t, tClick, tClick + 0.5, 0, 1) : 0;
  const hover = t >= tClick - 0.25;
  return (
    <div style={{ position: "absolute", left: 80, top: 530, width: 920, transform: `translateY(${70 * (1 - p)}px)` }}>
      <div style={{ background: "white", borderRadius: 34, padding: "34px 40px 38px", boxSizing: "border-box", fontFamily: GFONT, boxShadow: "0 30px 80px rgba(0,0,0,.45)",
        transform: `scale(${1 - 0.012 * press})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, height: 84, borderRadius: 42, border: "2px solid #DFE1E5", padding: "0 30px", fontSize: 38, color: "#202124" }}>
          <svg width={36} height={36} viewBox="0 0 24 24"><circle cx={10.5} cy={10.5} r={6.5} fill="none" stroke="#5F6368" strokeWidth={2.2} /><path d="M15.5 15.5L21 21" stroke="#5F6368" strokeWidth={2.2} strokeLinecap="round" /></svg>
          plumber near me
        </div>
        <div style={{ marginTop: 30, fontSize: 30, fontWeight: 700, color: "#202124" }}>Sponsored</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          <span style={{ width: 52, height: 52, borderRadius: 99, background: "#E8F0FE", display: "flex", alignItems: "center", justifyContent: "center" }}><PhoneGlyph size={28} color="#1A73E8" /></span>
          <div><div style={{ fontSize: 30, color: "#202124" }}>Local Plumbing Co.</div><div style={{ fontSize: 26, color: "#4D5156" }}>www.yourplumbing.com</div></div>
        </div>
        <div style={{ marginTop: 16, fontSize: 48, color: "#1A0DAB", lineHeight: 1.2, textDecoration: hover ? "underline" : "none" }}>24/7 Emergency Plumber | Same-Day Service</div>
        <div style={{ marginTop: 10, fontSize: 32, color: "#4D5156", lineHeight: 1.35 }}>Upfront prices. Call now for a fast, local plumber.</div>
      </div>
      {ring > 0 && ring < 1 ? <div style={{ position: "absolute", left: 420 + 8 - 70 * ring, top: 330 + 8 - 70 * ring, width: 140 * ring, height: 140 * ring, borderRadius: 999,
        border: `6px solid ${PINK}`, opacity: 1 - ring }} /> : null}
      <Cursor x={cx} y={cy} press={press} />
    </div>
  );
};

const MathCanvas: React.FC = () => {
  const t = useT();
  const y = camY(t);
  // motion blur on the camera move (velocity from a 1-frame difference)
  const v = Math.abs(camY(t + 1 / FPS) - y);
  const blur = Math.min(9, v * 0.12);
  const tMath = on("math"), tClick = on("click"), t10 = on("$10,");
  const tEight = on("eight"), tOut = on("out", idx("eight")), t100 = at("100"), tClicks = on("clicks");
  const tThat = FACE2_B, t130 = on("$130", idx("trust"));
  const tOne = on("one", idx("$130", idx("trust"))), tJob = on("booked");
  const tStop = on("stop", idx("moment")), tCalls = on("calls", idx("spend,")), tStop2 = on("stop", idx("calls", idx("spend,"))); // "0 calls" on "the calls STOP"
  // counters
  const clicks = Math.round(interpolate(t, [tOut, t100 + 0.45], [1, 100], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) }));
  const spend = Math.round(interpolate(t, [tClicks, tClicks + 0.9], [0, 1000], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) }) / 10) * 10;
  const p8 = pop(t, tEight), p130 = pop(t, t130, { damping: 11, stiffness: 190, mass: 0.7 });
  const write = lerp(t, STATIONS[2][0] + PAN, STATIONS[2][0] + PAN + 0.4, 0, 1, Easing.linear); // v2: written once the camera has arrived
  const strike = t >= tJob ? lerp(t, tJob, tJob + 0.22, 0, 1) : 0;
  const off = t >= tStop ? lerp(t, tStop, tStop + 0.18, 0, 1) : 0;
  const drop = t >= tCalls ? lerp(t, tCalls, tCalls + 0.45, 0, 1, easeInOut) : 0;
  const draw = lerp(t, STATIONS[4][0], STATIONS[4][0] + 0.55, 0.0, 0.62, Easing.linear); // the line has been running...
  const tail = t >= tStop ? lerp(t, tStop, tCalls + 0.5, 0.62, 1, Easing.linear) : draw; // ...and runs on after the switch
  // chart path: busy weeks while ads run, then calls fall to 0 after the switch-off
  const pts: [number, number][] = [[0, 0.35], [0.08, 0.5], [0.16, 0.42], [0.24, 0.62], [0.32, 0.55], [0.4, 0.72], [0.48, 0.64], [0.56, 0.78], [0.62, 0.74]];
  const cw = 820, ch = 380;
  const yv = (v2: number) => ch - v2 * ch;
  const shown = pts.filter(([x]) => x <= tail);
  const lastX = Math.min(tail, 0.62);
  let d = shown.map(([x, v2], k) => `${k ? "L" : "M"}${x * cw},${yv(v2)}`).join(" ");
  if (tail > 0.62) {
    // flat while the calls are still in the pipeline, then down to 0 on "the calls stop"
    const xDrop = 0.7;
    const xNow = tail;
    const yHold = 0.74;
    d += ` L${Math.min(xNow, xDrop) * cw},${yv(yHold)}`;
    if (xNow > xDrop) d += ` L${xNow * cw},${yv(yHold - (yHold - 0.02) * drop)}`;
  }
  const lead = (txt: string, sub: string, icon: React.ReactNode, style: React.CSSProperties) => (
    <div style={{ width: 400, height: 330, borderRadius: 36, background: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16,
      boxShadow: "0 30px 70px rgba(0,0,0,.45)", ...style }}>
      {icon}
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: CHARCOAL, letterSpacing: -1.5 }}>{txt}</div>
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 34, color: "#6B6B6B" }}>{sub}</div>
    </div>
  );
  return (
    <BrandDark>
      {/* the canvas fades out under the IG top band (rows that scroll away never sit cut at the top edge) and, v3, above the caption
          band (y 1240+): nothing on the canvas ever passes behind or through the captions, even mid-pan */}
      <AbsoluteFill style={{ WebkitMaskImage: "linear-gradient(180deg, transparent 0px, transparent 200px, #000 320px, #000 1180px, transparent 1240px)", maskImage: "linear-gradient(180deg, transparent 0px, transparent 200px, #000 320px, #000 1180px, transparent 1240px)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 4800, transform: `translateY(${-y}px)`, filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
        {/* station 0: the title + the ad click + "1 click = $10" */}
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 130, color: "white", lineHeight: 1 }}>
          let's do <span style={{ color: PINK, position: "relative" }}>the math
            <svg width={430} height={40} viewBox="0 0 430 40" style={{ position: "absolute", left: 0, bottom: -26 }}>
              <path d="M6 26 C 120 8, 300 6, 424 18" fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round"
                strokeDasharray={460} strokeDashoffset={460 * (1 - lerp(t, tMath, tMath + 0.4, 0, 1))} />
            </svg></span>
        </div>
        <AdCard />
        <div style={{ position: "absolute", top: 1040, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 34, fontFamily: FONT, fontWeight: 900, color: "white" }}>
          <span style={{ fontSize: 120, letterSpacing: -3, opacity: t >= tClick ? 1 : 0, transform: `scale(${t >= tClick ? 0.85 + 0.15 * pop(t, tClick) : 1})`, display: "inline-block" }}>1 click</span>
          <span style={{ fontSize: 120, opacity: t >= t10 ? 1 : 0 }}>=</span>
          <span style={{ fontSize: 170, letterSpacing: -5, color: PINK, textShadow: "0 0 34px rgba(255,61,139,.45)", opacity: t >= t10 ? 1 : 0,
            transform: `scale(${t >= t10 ? 0.6 + 0.4 * pop(t, t10) : 1})`, display: "inline-block" }}>$10</span>
        </div>

        {/* station 1: the funnel, in the order he says it (8 leads, out of 100 clicks, = $1,000 of ads) */}
        <div style={{ position: "absolute", top: 1330, left: 90, width: 900 }}>
          {[
            { k: "LEADS", a: tEight, v: <span style={{ color: PINK, textShadow: `0 0 ${40 * p8}px rgba(255,61,139,.5)`, display: "inline-block", transform: `scale(${0.6 + 0.4 * p8})` }}>8</span> },
            { k: "CLICKS", a: tOut, v: <span>{clicks}</span> },
            { k: "AD SPEND", a: tClicks, v: <span>${fmt(spend)}</span>, note: "100 × $10" },
          ].map((r, i) => {
            if (t < r.a || (i < 2 && t >= STATIONS[2][0] + PAN)) return <div key={i} style={{ height: 210 }} />;
            const p = lerp(t, r.a, r.a + 0.25, 0, 1);
            return (
              <div key={i} style={{ height: 210, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: i ? "3px solid #2B2B2B" : "none",
                transform: `translateX(${60 * (1 - p)}px)` }}>
                <div><Label>{r.k}</Label>{r.note ? <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 60, color: "#CFCFCF", marginTop: 4 }}>{r.note}</div> : null}</div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 160, letterSpacing: -5, color: "white", fontVariantNumeric: "tabular-nums" }}>{r.v}</div>
              </div>
            );
          })}
        </div>

        {/* station 2: the division, written by hand, then the rounded answer lands on "That $130" */}
        {/* v3 (reviewer): ONE honest route to his spoken "$130": the published plumbing cost per lead (LocaliQ 2025 benchmarks,
            median $129.02), rounded. No "$1,000 / 8 = $125" line (it contradicted the $130). */}
        <div style={{ position: "absolute", top: 2030, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ display: "inline-block", fontFamily: HAND, fontWeight: 700, fontSize: 96, color: "white", lineHeight: 1.15, clipPath: `inset(-20% ${(1 - write) * 100}% -20% 0)` }}>
            plumbers pay $129.02
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT, fontWeight: 900, color: PINK, lineHeight: 1, opacity: t >= t130 ? 1 : 0,
            transform: `scale(${0.7 + 0.3 * p130})`, textShadow: `0 0 ${46 * p130}px rgba(255,61,139,.42)` }}>
            <span style={{ fontSize: 160, verticalAlign: "top", position: "relative", top: 34, marginRight: 16, fontWeight: 800 }}>≈</span>
            <span style={{ fontSize: 260, letterSpacing: -10 }}>$130</span>
          </div>
          <div style={{ marginTop: 4, fontFamily: FONT, fontWeight: 800, fontSize: 80, color: "white", letterSpacing: -2, lineHeight: 1.1, opacity: t >= t130 + 0.45 ? 1 : 0, transform: `translateY(${20 * (1 - lerp(t, t130 + 0.45, t130 + 0.75, 0, 1))}px)` }}>per lead</div>
          <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 600, fontSize: 30, color: "#8A8A8A", letterSpacing: 1, opacity: write >= 1 ? 1 : 0 }}>Source: LocaliQ 2025 plumbing search ads benchmarks</div>
        </div>

        {/* station 3: one lead is not a booked job */}
        <div style={{ position: "absolute", top: 3100, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, color: "white", letterSpacing: -2, opacity: lerp(t, STATIONS[3][0] + PAN * 0.55, STATIONS[3][0] + PAN, 0, 1) }}>
          <span style={{ color: PINK }}>$130</span> gets you
        </div>
        <div style={{ position: "absolute", top: 3270, left: 60, width: 960, height: 360 }}>
          {t >= tOne ? lead("1 lead", "a phone call", <span style={{ width: 96, height: 96, borderRadius: 99, background: PINK, display: "flex", alignItems: "center", justifyContent: "center" }}><PhoneGlyph size={54} color="white" /></span>,
            { position: "absolute", left: 0, top: 0, transform: `scale(${0.85 + 0.15 * pop(t, tOne)})` }) : null}
          {t >= tOne ? (
            <svg width={120} height={60} viewBox="0 0 120 60" style={{ position: "absolute", left: 420, top: 135 }}>
              <path d="M8 30 H100 M80 12 L104 30 L80 48" fill="none" stroke="#7A7A7A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : null}
          {t >= tOne ? (
            <div style={{ position: "absolute", left: 560, top: 0, opacity: 1 - 0.45 * strike, transform: strike > 0 && strike < 1 ? `translateX(${Math.sin(strike * Math.PI * 4) * 10}px)` : undefined }}>
              {lead("booked job", "money in", <svg width={96} height={96} viewBox="0 0 24 24"><rect x={3.5} y={5} width={17} height={15} rx={2.5} fill="none" stroke={CHARCOAL} strokeWidth={1.8} /><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke={CHARCOAL} strokeWidth={1.8} strokeLinecap="round" /></svg>,
                { position: "relative" })}
            </div>
          ) : null}
          {strike > 0 ? (
            <svg width={460} height={360} viewBox="0 0 460 360" style={{ position: "absolute", left: 530, top: -15 }}>
              <path d="M40 320 L420 40" fill="none" stroke={PINK} strokeWidth={22} strokeLinecap="round" strokeDasharray={480} strokeDashoffset={480 * (1 - strike)} />
            </svg>
          ) : null}
        </div>

        {/* station 4: the ads switch off and the calls line drops */}
        <div style={{ position: "absolute", top: 3900, left: 80, width: 920, background: "white", borderRadius: 34, padding: "34px 40px 40px", boxSizing: "border-box", fontFamily: GFONT,
          boxShadow: "0 30px 80px rgba(0,0,0,.45)", display: t >= STATIONS[4][0] ? "block" : "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 30, color: "#5F6368" }}>Google Ads · Campaign</div>
              <div style={{ fontSize: 46, color: "#202124", fontWeight: 500 }}>Plumbing - Local</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: off > 0.5 ? "#9AA0A6" : PINK }}>{off > 0.5 ? "OFF" : "ON"}</span>
              <div style={{ width: 136, height: 76, borderRadius: 38, background: off > 0.5 ? "#BDC1C6" : PINK, position: "relative" }}>
                <div style={{ position: "absolute", top: 8, left: 8 + 60 * (1 - off), width: 60, height: 60, borderRadius: 99, background: "white", boxShadow: "0 2px 6px rgba(0,0,0,.25)" }} />
              </div>
            </div>
          </div>
          <div style={{ marginTop: 34, borderTop: "2px solid #ECEEF1", paddingTop: 26, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 36, color: "#202124", fontWeight: 500 }}>Calls from ads</span>
            {t >= tStop2 ? <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: PINK }}>0 calls</span> : null}
          </div>
          <svg width={cw} height={ch + 20} viewBox={`0 -10 ${cw} ${ch + 20}`} style={{ marginTop: 18, overflow: "visible" }}>
            {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={0} x2={cw} y1={yv(g)} y2={yv(g)} stroke="#EEF0F2" strokeWidth={2} />)}
            <line x1={0} x2={cw} y1={ch} y2={ch} stroke="#BDC1C6" strokeWidth={3} />
            {t >= tStop ? <line x1={0.62 * cw} x2={0.62 * cw} y1={0} y2={ch} stroke="#9AA0A6" strokeWidth={3} strokeDasharray="10 10" /> : null}
            {t >= tStop ? <text x={0.62 * cw + 14} y={34} fontFamily={GFONT} fontSize={30} fill="#5F6368">ads off</text> : null}
            <path d={d} fill="none" stroke={drop > 0 ? CHARCOAL : "#1A73E8"} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            {(() => { const lx = (tail > 0.62 ? tail : lastX) * cw; const ly = tail > 0.7 ? yv(0.74 - 0.72 * drop) : yv(tail > 0.62 ? 0.74 : (shown[shown.length - 1]?.[1] ?? 0.35));
              return <circle cx={lx} cy={ly} r={14} fill={drop > 0 ? PINK : "#1A73E8"} />; })()}
          </svg>
        </div>
      </div>
      </AbsoluteFill>
    </BrandDark>
  );
};

// ============ the white chapter: our real work, then the Maps pin that keeps ringing ============
// v5: OUR real work opens on its HERO (Nick 7 Dec): Plumbing by Paul hero, real 1440x900 capture, shown clean (Nick 7 Dec
// 13:09 UTC: our clients' names and logos may show; public/e32/r12/paul_hero.png, uncovered). No title over it (one attention block:
// the site is an image, the captions tell the line). Slow push, no scroll, nothing blurred.
const PAGE_W = 1000, SRC_X0 = 110, SRC_X1 = 1330; // v5: page cropped to its content column, card 1000 px wide (x 40-1040)
const Website: React.FC = () => {
  const t = useT();
  const k = PAGE_W / (SRC_X1 - SRC_X0);
  const h = Math.round(900 * k);
  const p = lerp(t, T_SOL, T_SOL + 0.3, 0, 1);
  const push = lerp(t, T_SOL, T_MAPS, 1.0, 1.07, Easing.linear);
  return (
    <BrandStage a={T_SOL} b={T_MAPS} breathe={0.03}>
      <div style={{ position: "absolute", top: 1180 / 2 + 250 / 2 - h / 2 + 10, left: 40, transform: `translateY(${50 * (1 - p)}px) scale(${push})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "relative", width: PAGE_W, height: h, borderRadius: 30, overflow: "hidden", background: "white", boxShadow: CARD_SHADOW }}>
          <Img src={staticFile("e32/r12/paul_hero.png")} style={{ position: "absolute", left: -SRC_X0 * k, top: 0, width: 1440 * k, height: 900 * k }} />
        </div>
      </div>
    </BrandStage>
  );
};

const MapArt: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <rect width={w} height={h} fill="#EEF0EC" />
    <path d={`M${w * 0.62} 0 C ${w * 0.7} ${h * 0.2}, ${w * 0.9} ${h * 0.25}, ${w} ${h * 0.22} L${w} 0 Z`} fill="#AECBFA" />
    <path d={`M30 ${h * 0.62} q 120 -70 240 -10 t 150 120 q -60 120 -230 90 t -160 -200 z`} fill="#CDE8C7" />
    {[0.12, 0.3, 0.5, 0.72, 0.9].map((g) => <line key={`h${g}`} x1={0} x2={w} y1={h * g} y2={h * g + 30} stroke="white" strokeWidth={18} />)}
    {[0.15, 0.38, 0.6, 0.84].map((g) => <line key={`v${g}`} x1={w * g} x2={w * g - 40} y1={0} y2={h} stroke="white" strokeWidth={18} />)}
    <path d={`M0 ${h * 0.42} C ${w * 0.3} ${h * 0.36}, ${w * 0.55} ${h * 0.5}, ${w} ${h * 0.44}`} fill="none" stroke="#FCE8B2" strokeWidth={30} />
    <path d={`M0 ${h * 0.42} C ${w * 0.3} ${h * 0.36}, ${w * 0.55} ${h * 0.5}, ${w} ${h * 0.44}`} fill="none" stroke="#F9D776" strokeWidth={4} />
  </svg>
);
const CallPill: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const t = useT();
  if (t < a) return null;
  const p = pop(t, a, { damping: 12, stiffness: 240, mass: 0.5 });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 16, padding: "16px 30px 16px 16px", borderRadius: 60, background: "white",
      boxShadow: "0 16px 40px rgba(20,20,20,.22)", fontFamily: GFONT, fontSize: 38, color: "#202124", transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: "0% 50%" }}>
      <span style={{ width: 64, height: 64, borderRadius: 99, background: "#1E8E3E", display: "flex", alignItems: "center", justifyContent: "center" }}><PhoneGlyph size={36} color="white" /></span>
      Incoming call
    </div>
  );
};
const Maps: React.FC = () => {
  const t = useT();
  const tPin = on("Maps", idx("your", idx("Google,"))), tC = on("continue"), tCalls = on("calls", idx("the", idx("getting"))), tOrg = tCalls; // v2: "Ad spend: $0" pops on "calls" so it holds >= 1.8 s
  const drop = pop(t, tPin, { damping: 10, stiffness: 220, mass: 0.6 });
  const mw = 920, mh = 780, px = 440, py = 430;
  const push = lerp(t, T_MAPS, T_CTA, 1, 1.08, Easing.linear); // v2: slow push, no freeze
  return (
    <BrandStage a={T_MAPS} b={T_CTA} breathe={0.03}>
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 120, color: CHARCOAL, lineHeight: 1 }}>
        your <span style={{ color: PINK }}>Google Maps</span>
      </div>
      <div style={{ position: "absolute", top: 450, left: 80, width: mw, height: mh, borderRadius: 40, overflow: "hidden", boxShadow: CARD_SHADOW, transform: `scale(${push})`, transformOrigin: "50% 40%" }}>
        <MapArt w={mw} h={mh} />
        {/* the pin keeps ringing: rings pulse out from it once it lands */}
        {t >= tPin + 0.2 ? [0, 0.6].map((o) => {
          const ph = ((t - tPin - 0.2 + o) % 1.2) / 1.2;
          return <div key={o} style={{ position: "absolute", left: px - 160 * ph, top: py - 160 * ph, width: 320 * ph, height: 320 * ph, borderRadius: 999,
            border: `5px solid ${PINK}`, opacity: 0.7 * (1 - ph) }} />;
        }) : null}
        {t >= tPin ? (
          <svg width={110} height={150} viewBox="0 0 24 33" style={{ position: "absolute", left: px - 55, top: py - 146 - 220 * (1 - drop), filter: "drop-shadow(0 10px 12px rgba(0,0,0,.3))" }}>
            <path d="M12 1C5.9 1 1 5.8 1 11.8 1 20 12 32 12 32s11-12 11-20.2C23 5.8 18.1 1 12 1z" fill="#EA4335" />
            <circle cx={12} cy={11.8} r={4.2} fill="#A50E0E" />
          </svg>
        ) : null}
        {t >= tPin ? <div style={{ position: "absolute", left: px + 70, top: py - 120, padding: "12px 24px", background: "white", borderRadius: 16, fontFamily: GFONT, fontSize: 36, fontWeight: 500,
          color: "#202124", boxShadow: "0 8px 20px rgba(0,0,0,.18)", opacity: Math.min(1, drop * 2) }}>Your Plumbing Co.</div> : null}
        <CallPill a={tC} x={60} y={500} />
        <CallPill a={tC + 0.42} x={380} y={590} />
        <CallPill a={tCalls - 0.35} x={120} y={680} />
        {t >= tOrg ? <div style={{ position: "absolute", left: 40, top: 40, padding: "14px 28px", background: CHARCOAL, color: "white", borderRadius: 18, fontFamily: FONT, fontWeight: 800, fontSize: 46,
          transform: `scale(${0.7 + 0.3 * pop(t, tOrg)})`, transformOrigin: "0 0" }}>Ad spend: <span style={{ color: PINK }}>$0</span></div> : null}
      </div>
    </BrandStage>
  );
};

// ============ CTA: "comment GOOGLE" in the wall space above his head ============
const Cta: React.FC = () => {
  const t = useT();
  // review 7 Dec: "comment the word" in on "Now", GOOGLE lands on "comment" (earliest the words allow), both hold through "I'll";
  // set higher (top 200) so his raised finger (up to y ~640 on screen) stays below the text
  const tCom = on("Now", idx("organically.")), tG = on("comment");
  if (t < tCom || t >= CTA_OUT) return null;
  const pc = lerp(t, tCom, tCom + 0.25, 0, 1);
  const fade = lerp(t, CTA_OUT - 0.2, CTA_OUT, 1, 0, easeInOut); // leaves during "I'll" (captions take over)
  const letters = "GOOGLE".split("");
  return (
    <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", opacity: fade }}>
      <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 104, color: "white", lineHeight: 1, opacity: pc, transform: `translateY(${20 * (1 - pc)}px)`,
        textShadow: "0 4px 24px rgba(0,0,0,.55)" }}>comment the word</div>
      <div style={{ marginTop: 6, fontFamily: FONT, fontWeight: 900, fontSize: 190, letterSpacing: -4, lineHeight: 1 }}>
        {letters.map((g, k) => {
          const p = t < tG + k * 1.5 / FPS ? 0 : lerp(t, tG + k * 1.5 / FPS, tG + k * 1.5 / FPS + 7 / FPS, 0, 1, easeOut);
          return <span key={k} style={{ display: "inline-block", color: PINK, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${1.25 - 0.25 * p})`,
            textShadow: "0 0 40px rgba(255,61,139,.55), 0 6px 24px rgba(0,0,0,.45)", filter: `blur(${(1 - p) * 8}px)` }}>{g}</span>;
        })}
      </div>
    </div>
  );
};

// ============ review 7 Dec: "$130 = 1 phone call" card over the spliced, eyes-down end of line 2 ============
const PhoneCard: React.FC = () => {
  const t = useT();
  const tPhone = on("phone", idx("single"));
  const p = pop(t, P_A, { damping: 14, stiffness: 220, mass: 0.6 });
  const q = t >= tPhone ? pop(t, tPhone, { damping: 12, stiffness: 240, mass: 0.5 }) : 0;
  const ring = t >= tPhone ? Math.sin((t - tPhone) * 2 * Math.PI * 5) * Math.max(0, 1 - (t - tPhone) / 0.6) * 10 : 0;
  const z = lerp(t, P_A, T_MATH, 1, 1.05, Easing.linear); // slow push, no frozen hold
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 40%" }}>
        <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 300, letterSpacing: -10,
          color: PINK, lineHeight: 1, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * p})`, textShadow: "0 0 50px rgba(255,61,139,.45)" }}>$130</div>
        <div style={{ position: "absolute", top: 830, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30,
          opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 40}px)` }}>
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 110, color: "white", letterSpacing: -3 }}>= 1</span>
          <span style={{ width: 130, height: 130, borderRadius: 99, background: PINK, display: "flex", alignItems: "center", justifyContent: "center",
            transform: `rotate(${ring}deg)` }}><PhoneGlyph size={70} color="white" /></span>
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 110, color: "white", letterSpacing: -3 }}>call</span>
        </div>
      </AbsoluteFill>
    </BrandDark>
  );
};

const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  return t >= a && t < b ? <>{children}</> : null;
};

export const R22v5: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <FaceLayer /> : null}
      <Scene a={T_MATH} b={FACE2_A}><MathCanvas /></Scene>
      <Scene a={FACE2_B} b={T_SOL}><MathCanvas /></Scene>
      <Scene a={T_SOL} b={T_MAPS}><Website /></Scene>
      <Scene a={T_MAPS} b={T_CTA}><Maps /></Scene>
      <Scene a={P_A} b={T_MATH}><PhoneCard /></Scene>
      <Scene a={T_CTA} b={END}><Cta /></Scene>
      <FlashDip at={T_MATH} />
      <FlashDip at={T_SOL} />
      <Captions />
      <Audio src={staticFile("e32/r22/voice_v5.wav")} />
      <SfxTrack rows={SFX} dir="sfx32/r22/v5" />
    </AbsoluteFill>
  );
};

export const R22V5_TIMELINE = { T_MATH, FACE2_A, FACE2_B, T_SOL, T_MAPS, T_CTA, END, SHOW, STATIONS, CHUNKS, HIDE };
