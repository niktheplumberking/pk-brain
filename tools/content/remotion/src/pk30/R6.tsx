// Batch 1 reel #6 "Steal this 1-star review reply" (steal this, reach job). Landscape 4K source cropped to 9:16
// (crop 1216x2160 at x 1320, scaled 1.5x for clean zooms). Cut: precise_cut.py --align on a condensed window proxy
// (8 lines, last good take of each); the close-up lean-back fills the 0.26 s head; v2 (reviewer 29 Nov): every silence
// > 0.25 s tightened, hard card entrances, stickers inside the IG-safe area, no camera move on a graphic's frame.
// The review is a designed generic card: no business name, no invented review text (grey bars). The reply shows only
// the words Nick says. Modes: face, split (card on top, Nick lowered), canvas. Voice unprocessed.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { WORDS } from "./r6_words";
import { CanvasCut, Captions, FPS, Move, PINK, buildChunks, clamp, easeOut, focusTransform, sp, track, useT } from "../pk29/lib29";
import { CamLayer, PhonePop, Sticker, inStyle } from "./compA";
import { NameChip, ReviewCard } from "./r6_review";

export const R6_SECONDS = 935 / FPS; // 31.167
// the 8 cuts of the first edit (C(0)..C(7)) plus one jump cut from tightening ("reply: | please")
const CUTS = [82, 105, 245, 320, 487, 576, 701, 839].map((f) => f / FPS);
const ALL_CUTS = [...CUTS, 666 / FPS].sort((a, b) => a - b);
const C = (i: number) => CUTS[i];
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;

type Mode = "split" | "face" | "canvas";
const T_SPLIT1 = at("reply") - 0.03; // hook: the 1-star review lands as he says "reply"
const MODES: [number, Mode][] = [[0, "face"], [T_SPLIT1, "split"], [C(0), "face"], [C(1), "split"], [C(2), "face"], [C(3), "split"], [C(4), "canvas"], [C(5), "split"], [C(6), "face"]];
const modeAt = (t: number) => { let m: Mode = "face"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// face camera (1080x1920 layer): face centre about (541, 745); he starts very close and leans back in the hook
const CAM: Move[] = [
  { t: 0, z: 1.0, x: 540, y: 900, d: 0 },
  { t: C(0), z: 1.18, x: 541, y: 780, d: 0 }, // "But why?" punch
  { t: C(2), z: 1.1, x: 541, y: 800, d: 0 }, // "So next time just copy this word for word" (static; the sticker lands on "copy")
  { t: C(6), z: 1.3, x: 660, y: 820, d: 0 }, // payoff: face to the left, the phone on the right
  { t: C(7), z: 1.12, x: 541, y: 800, d: 0 }, // "One calm reply ..." (static; sticker on "calm")
  { t: at("win") - 0.02, z: 1.26, x: 541, y: 770, d: 0 }, // hard punch on "might win you the next job" 
];
const faceT = (t: number) => { const v = track(CAM, t); return focusTransform(v.z, v.x, v.y, 540, 960); };
const SPLIT_T = "translate(0px, 380px)";

const SPEC = [
  "*Steal this *reply", "for your next", "*one-star *review.", "But *why?",
  "Because next *customer", "will *read your *reply", "more *carefully", "than the *other *guy will.",
  "So next time", "just *copy this", "*word for *word.",
  "Start by *writing", "their *first *name", "and a *one *line", "that says", "*sorry this happened", "to you,", "we do *not", "*work this way.",
  "Now to the part", "that most *owners", "get *completely *wrong.",
  "Just *skip", "the *argument", "in *public", "and *add to", "your *reply:", "*please *call me", "*directly.",
  "Now your next", "*potential *customer", "can actually *see", "that you're an *owner", "who *cares", "about their *work.",
  "*One *calm *reply", "might *win you", "the next *job.",
];
const CHUNKS = buildChunks(WORDS, SPEC, ALL_CUTS);

/** Words of a quote appear exactly as he says them (word-synced, not typed ahead of his voice). */
const Said: React.FC<{ from: number; to: number; cap?: boolean }> = ({ from, to, cap = true }) => {
  const t = useT();
  const ws = WORDS.slice(from, to + 1);
  return (
    <>
      {ws.map((w, k) => {
        if (t < w.s - 0.03) return null;
        const s = sp(t, w.s - 0.03, { damping: 18, stiffness: 320, mass: 0.4 });
        let txt = w.w.replace(/[:]/g, "");
        if (k === 0 && cap) txt = txt[0].toUpperCase() + txt.slice(1);
        if (w.w === "you,") txt = "you.";
        if (w.w === "we") txt = "We";
        return <span key={k} style={{ display: "inline-block", marginRight: 10, opacity: Math.min(1, s * 2), transform: `translateY(${8 * (1 - s)}px)` }}>{txt}</span>;
      })}
    </>
  );
};

const CARD_X = 70, CARD_Y = 60, CARD_W = 752, CARD_K = 1.25; // card drawn at 752 px and scaled 1.25 (= 940 px)
const replyBars = (
  <div style={{ display: "grid", gap: 10, paddingTop: 4 }}>
    {["96%", "90%", "55%"].map((x, i) => <div key={i} style={{ width: x, height: 16, borderRadius: 8, background: "rgba(20,20,20,.14)" }} />)}
  </div>
);
const firstLine = (t: number) => (
  <>
    {t >= at("first") - 0.03 ? <NameChip /> : null}
    {t >= at("first") - 0.03 ? <span style={{ marginRight: 10 }}>,</span> : null}
    <Said from={idx("sorry")} to={idx("way.")} />
  </>
);

/** The review card in split mode: one card that changes with the line (land, reply glow, writing, strike, rewrite). */
const SplitCard: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "split") return null;
  let a: number, node: React.ReactNode;
  if (t < C(0)) {
    a = T_SPLIT1;
    const stars = interpolate(t, [at("one-star") - 0.05, at("one-star") + 0.15], [0, 1], { ...clamp, easing: easeOut });
    node = <ReviewCard w={CARD_W} stars={stars} />;
  } else if (t < C(2)) {
    a = C(1);
    const glow = interpolate(t, [at("reply", idx("read")) - 0.03, at("reply", idx("read")) + 0.2], [0, 1], clamp);
    const tag = at("customer", idx("Because")) - 0.03;
    node = <ReviewCard w={CARD_W} reply={replyBars} replyGlow={glow} replyTag={t >= tag ? <span style={{ padding: "4px 14px", borderRadius: 10, background: PINK, color: "white", fontWeight: 900, fontSize: 26 }}>next customer</span> : null} />;
  } else if (t < C(4)) {
    a = C(3);
    node = <ReviewCard w={CARD_W} compact reply={<div style={{ minHeight: 90 }}>{firstLine(t)}</div>} replyGlow={1} />;
  } else {
    a = C(5);
    const strike = interpolate(t, [at("skip") - 0.02, at("skip") + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
    const add = at("add") - 0.03;
    node = t < add ? <ReviewCard w={CARD_W} compact argument={1} argStrike={strike} />
      : <ReviewCard w={CARD_W} compact replyGlow={1} reply={<>{firstLine(t)} {t >= at("please") - 0.03 ? <span style={{ color: PINK }}><Said from={idx("please")} to={idx("directly.")} /></span> : null}</>} />;
  }
  const s = sp(t, a, { damping: 16, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: CARD_X, top: CARD_Y, transformOrigin: "0 0", transform: `translateY(${-40 * (1 - s)}px) scale(${CARD_K})` }}>
      {node}
    </div>
  );
};

export const R6: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {m === "canvas" ? null : <CamLayer src="e30/r6/cam.mp4" transform={m === "split" ? SPLIT_T : faceT(t)} />}
      <SplitCard />
      <Sticker a={at("copy") - 0.03} b={C(3)} x={510} y={70} text="copy word for word" size={44} rot={-5} />
      <CanvasCut a={C(4)} b={C(5)} WORDS={WORDS} from={idx("Now")} to={idx("wrong.")} keyWords={["owners", "wrong"]}>
        <ArgumentPeek />
      </CanvasCut>
      {/* payoff: the finished reply, on a phone, as the next customer sees it */}
      <PhonePop a={C(6)} b={C(7)} x={660} y={240} w={320} rot={5} from="right">
        <div style={{ transform: "scale(0.33)", transformOrigin: "0 0", width: 940, padding: "70px 0 0", display: "grid", gap: 40, background: "#efeaf1", minHeight: 2200 }}>
          <ReviewCard w={940} replyGlow={t >= at("actually") - 0.03 ? 1 : 0} reply={<><NameChip />, Sorry this happened to you. We do not work this way. <span style={{ color: PINK }}>Please call me directly.</span></>} />
          <div style={{ opacity: 0.45 }}><ReviewCard w={940} stars={5} /></div>
          <div style={{ opacity: 0.45 }}><ReviewCard w={940} stars={5} /></div>
        </div>
      </PhonePop>
      <Sticker a={at("cares") - 0.03} b={C(7)} x={640} y={922} text="an owner who cares" size={32} rot={-4} />
      <Sticker a={at("calm") - 0.03} b={R6_SECONDS + 1} x={560} y={80} text="one calm reply" size={48} rot={-5} />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(tt) => {
        const mm = modeAt(tt);
        if (mm === "canvas") return null;
        return mm === "split" ? { y: 1510, mode: "two" } : { y: 1330, mode: "two" };
      }} />
      <Audio src={staticFile("e30/r6/voice.wav")} />
    </AbsoluteFill>
  );
};

/** Canvas: the long public argument most owners post (grey, unreadable on purpose). */
function ArgumentPeek() {
  const t = useT();
  const a = at("owners") - 0.03;
  if (t < a) return null;
  const s = sp(t, a, { damping: 16, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 120, top: 1020, ...inStyle(s, 0, 40) }}>
      <ReviewCard w={840} argument={1} />
    </div>
  );
}
