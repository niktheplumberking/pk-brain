// Batch 1 reel #9 "What one Google lead really costs" (money math, reach job). Cut: precise_cut.py --align on a 1.5x
// condensed window proxy; a repeated "and trust me" was cut; then every silence > 0.25 s was tightened on the cut
// (v2, reviewer 29 Nov). The "$69" paper drop fills the 0.29 s head. End held 0.39 s.
// Graphics show only what he says, in his words: $69, "on average", SearchLight, 45%, "$69 ÷ 0.45%", about $155, 7.7%.
// Numbers land as said (no count-ups through numbers he never says). Captions never sit on the paper he shows.
// Modes: face (camera moves), split (panel on top, Nick lowered), canvas (light cutaway). Voice unprocessed.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { WORDS } from "./r9_words";
import { CHARCOAL, CanvasCut, Captions, FONT, FPS, Move, PINK, buildChunks, clamp, easeOut, focusTransform, sp, track, useT } from "../pk29/lib29";
import { CamLayer, Mark, Panel, Sticker, inStyle, io } from "./compA";

export const R9_SECONDS = 1099 / FPS; // 36.633
// the 8 cuts of the first edit (C(0)..C(7)) plus one jump cut from tightening ("about | $155")
const CUTS = [139, 267, 381, 557, 628, 696, 844, 1009].map((f) => f / FPS);
const JUMP = 513 / FPS;
const ALL_CUTS = [...CUTS, JUMP].sort((a, b) => a - b);
const C = (i: number) => CUTS[i];
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const AT69B = at("$69", idx("So")); // second "$69" (the math)

type Mode = "split" | "face" | "canvas";
const MODES: [number, Mode][] = [[0, "face"], [C(0), "split"], [C(1), "canvas"], [C(2), "split"], [C(3), "face"], [C(5), "split"], [C(7), "face"]];
const modeAt = (t: number) => { let m: Mode = "face"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// face camera (1080x1920 layer): face about x 360-450, y 530-780; the paper sits at chest (440, 1185) after the drop
// on the same frame as the caption chunk that starts there (chunks start 0.04 s before their first word), so no caption crosses a punch
const T_PUNCH = at("pay") - 0.045, T_BACK = at("per") - 0.045;
const CAM: Move[] = [
  // hook at z 1.5 (y 645 is the lowest centre that keeps the frame filled): his hair sits ~y 400, under the hook captions
  { t: 0, z: 1.5, x: 450, y: 645, d: 0 }, // paper up in front of his face, then the drop
  { t: T_PUNCH, z: 2.0, x: 440, y: 1170, d: 0 }, // hard punch onto the "$69" paper ("pay $69")
  { t: T_BACK, z: 1.5, x: 430, y: 645, d: 0 }, // back to his face for "per each lead"
  { t: C(3), z: 1.35, x: 400, y: 700, d: 0 }, // "and that's even before you ever touch a wrench"
  { t: C(3) + 0.15, z: 1.6, x: 380, y: 680, d: 1.3, e: "inout" }, // slow push (no graphic during it)
  { t: C(4), z: 1.3, x: 380, y: 720, d: 0 }, // "trust me, that number is going only up" (chart top right)
  { t: C(7), z: 1.5, x: 360, y: 660, d: 0 }, // payoff: static; the sticker lands later on its own
];
// generic clamp: the 1080x1920 layer always covers the frame (no black strip on any side, at any zoom)
const fillClamp = (v: number, half: number, size: number) => Math.min(size - half, Math.max(half, v));
const faceT = (t: number) => { const v = track(CAM, t); return focusTransform(v.z, fillClamp(v.x, 540 / v.z, 1080), fillClamp(v.y, 960 / v.z, 1920), 540, 960); };
const SPLIT_T = "translate(0px, 380px)"; // no x offset: the layer fills the frame width (no black strip)

const SPEC = [
  "Did you *know", "that *plumbers", "on *average", "pay *$69", "per each *lead", "they get?",
  "And that is", "*SearchLight's", "*average", "and *not the", "*real *numbers.", "So let's actually", "do the *math.",
  "Let's *assume", "that a *plumber", "is gonna", "*close *45%", "of those *leads.",
  "So *$69", "*divided by", "*0.45%", "is actually", "*about *$155,", "and that's",
  "even *before", "you ever", "touch a *wrench.",
  "And *trust me,", "that *number", "is going", "*only *up.",
  "*Plumbers who ran", "these *ads", "last *October", "paid *7.7%", "*more", "this *year.",
  "So *track", "the *costs", "per *booked *job,", "and then *compare it", "to the *costs", "that you get", "from *ranking", "*higher on", "*Google,",
  "where *every *lead", "is *completely", "*organic.",
];
const CHUNKS = buildChunks(WORDS, SPEC, ALL_CUTS);

const small: React.CSSProperties = { fontWeight: 700, fontSize: 34, opacity: 0.7, letterSpacing: 0.5 };
/** a word or number that lands as he says it (fast spring, no count-up). */
const land = (t: number, w: number): React.CSSProperties => {
  const s = sp(t, w, { damping: 15, stiffness: 300, mass: 0.5 });
  return { display: "inline-block", opacity: t < w ? 0 : 1, transform: `translateY(${24 * (1 - s)}px) scale(${0.85 + 0.15 * s})` };
};

/** Split 1 (C0-C1): "$69 on average, per each lead", SearchLight's average, then struck: "not the real numbers". */
const StatCard: React.FC = () => {
  const t = useT();
  const a = C(0), b = C(1);
  if (t < a || t >= b) return null;
  const strike = interpolate(t, [at("not") - 0.02, at("not") + 5 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const src = at("SearchLight's") - 0.03, notAt = at("real") - 0.03;
  const ss = sp(t, src, { damping: 16, stiffness: 280, mass: 0.5 });
  return (
    <Panel a={a} b={b} x={90} y={70} w={900} pad={40} hard>
      <div style={small}>On average, per each lead</div>
      <div style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 6 }}>
        <div style={{ position: "relative", fontWeight: 900, fontSize: 210, letterSpacing: -9, lineHeight: 1 }}>
          $69
          {strike > 0 ? <div style={{ position: "absolute", left: -10, top: "52%", height: 16, borderRadius: 8, background: PINK, width: `calc(${strike * 100}% + 20px)` }} /> : null}
        </div>
        {t >= notAt ? (
          <div style={{ ...land(t, notAt), padding: "14px 24px", borderRadius: 18, background: PINK, fontWeight: 900, fontSize: 44, lineHeight: 1.1 }}>not the<br />real numbers</div>
        ) : null}
      </div>
      {t >= src ? (
        <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 14, padding: "12px 22px", borderRadius: 16, background: "rgba(255,255,255,.1)",
          fontWeight: 800, fontSize: 34, transform: `translateX(${-24 * (1 - ss)}px)` }}>
          SearchLight's average
        </div>
      ) : null}
    </Panel>
  );
};

/** Canvas (C1-C2): 20 leads, 9 of them (45%) closed. */
const LeadGrid: React.FC = () => {
  const t = useT();
  const a = C(1) + 0.15, closeAt = at("close") - 0.05, pct = at("45%") - 0.03;
  const cols = 5, n = 20, booked = 9, cell = 140, gap = 20; // grid x 150-930 (+shadow) under y 1000
  return (
    <div style={{ position: "absolute", left: (1080 - (cols * cell + (cols - 1) * gap)) / 2, top: 1010, fontFamily: FONT }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap }}>
        {Array.from({ length: n }).map((_, i) => {
          const on = a + i * 0.04;
          const s = sp(t, on, { damping: 16, stiffness: 300, mass: 0.5 });
          const bk = i < booked ? sp(t, closeAt + i * 0.05, { damping: 14, stiffness: 320, mass: 0.5 }) : 0;
          return (
            <div key={i} style={{ height: 96, borderRadius: 22, background: bk > 0.5 ? PINK : "white", border: `2px solid ${bk > 0.5 ? PINK : "rgba(20,20,20,.12)"}`,
              boxShadow: "0 10px 24px rgba(20,20,40,.10)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transform: `scale(${(0.7 + 0.3 * s) * (1 + 0.08 * Math.sin(Math.min(1, bk) * Math.PI))})`, opacity: t < on ? 0 : 1 }}>
              <div style={{ width: 26, height: 26, borderRadius: 99, background: bk > 0.5 ? "white" : "rgba(20,20,20,.25)" }} />
              <div style={{ width: 54, height: 12, borderRadius: 6, background: bk > 0.5 ? "rgba(255,255,255,.8)" : "rgba(20,20,20,.15)" }} />
            </div>
          );
        })}
      </div>
      {t >= pct ? (
        <div style={{ marginTop: 34, width: cols * cell + (cols - 1) * gap, textAlign: "center", fontWeight: 900, fontSize: 64, color: CHARCOAL, letterSpacing: -1.5, ...land(t, pct) }}>
          close <span style={{ color: PINK }}>45%</span> of those leads
        </div>
      ) : null}
    </div>
  );
};

/** Split 2 (C2-C3): the math as he says it: "$69 divided by 0.45%" ... "about $155". */
const MathCard: React.FC = () => {
  const t = useT();
  const a = C(2), b = C(3);
  if (t < a || t >= b) return null;
  const tDiv = at("divided") - 0.03, tQ = at("0.45%") - 0.03, tAb = at("about") - 0.03, t155 = at("$155,") - 0.03;
  return (
    <Panel a={a} b={b} x={70} y={70} w={940} pad={40} hard>
      <div style={small}>Let's do the math</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 10, fontWeight: 900, fontSize: 140, letterSpacing: -6, lineHeight: 1 }}>
        <span style={land(t, AT69B - 0.03)}>$69</span>
        <span style={{ ...land(t, tDiv), color: PINK, fontSize: 110 }}>÷</span>
        <span style={land(t, tQ)}>0.45%</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,.18)", margin: "26px 0 20px", width: interpolate(t, [tAb, tAb + 6 / FPS], [0, 852], { ...clamp, easing: easeOut }) }} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, fontWeight: 900, minHeight: 170 }}>
        <span style={{ ...land(t, tAb), fontSize: 64, color: "rgba(255,255,255,.75)" }}>about</span>
        <span style={{ ...land(t, Math.max(t155, JUMP + 2 / FPS)), fontSize: 180, letterSpacing: -8, color: PINK, lineHeight: 1 }}>$155</span>
      </div>
    </Panel>
  );
};

/** Face (C4-C5): "that number is going only up": a rising line, top right, above his head. */
const UpChart: React.FC = () => {
  const t = useT();
  const a = at("number", idx("trust")) - 0.03, b = C(5);
  const v = io(t, a, b);
  if (!v) return null;
  const p = interpolate(t, [a + 0.05, at("up.") + 0.1], [0, 1], { ...clamp, easing: easeOut });
  const pts = [[0, 170], [70, 150], [130, 156], [200, 115], [270, 98], [330, 60], [390, 20]];
  const len = 520;
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <div style={{ position: "absolute", left: 560, top: 50, width: 440, boxSizing: "border-box", padding: 22, borderRadius: 30, background: "rgba(24,24,22,.86)",
      border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 24px 60px rgba(0,0,0,.35)", fontFamily: FONT, color: "white", ...inStyle(v.s, v.out, 30) }}>
      <div style={{ ...small, fontSize: 30 }}>That number</div>
      <svg width={396} height={190} viewBox="-10 0 420 190" style={{ marginTop: 6, overflow: "visible" }}>
        <path d={d} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
        {p > 0.97 ? <path d="M 362 12 L 394 16 L 388 48" fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </svg>
      <div style={{ fontWeight: 900, fontSize: 44, opacity: t < at("only") - 0.03 ? 0 : 1 }}>going only <span style={{ color: PINK }}>up</span></div>
    </div>
  );
};

/** Split 3 (C5-C6): "Plumbers who ran these ads": last October vs this year, +7.7%. Bars are only relative (100 vs 107.7). */
const YearBars: React.FC = () => {
  const t = useT();
  const a = C(5), b = C(6);
  if (t < a || t >= b) return null;
  const b1 = at("October") - 0.03, b2 = at("7.7%") - 0.03, tMore = at("more") - 0.03, tYear = at("this") - 0.03;
  const W = 560;
  const bar = (label: React.ReactNode, on: number, frac: number, hot: boolean, labelAt = on) => { // label shows only once he says it
    const g = interpolate(t, [on, on + 9 / FPS], [0, 1], { ...clamp, easing: easeOut });
    if (t < on) return null; // rows appear only when he says them: the card never shows empty rows
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, height: 96 }}>
        <div style={{ width: 250, fontWeight: 800, fontSize: 38, opacity: t < labelAt ? 0 : 1 }}>{label}</div>
        <div style={{ height: 60, borderRadius: 16, background: hot ? PINK : "rgba(255,255,255,.35)", width: t < on ? 0 : Math.max(8, W * frac * g) }} />
      </div>
    );
  };
  const arrow = sp(t, tMore, { damping: 14, stiffness: 300, mass: 0.5 });
  return (
    <Panel a={a} b={b} x={70} y={70} w={940} pad={40} hard>
      <div style={small}>Plumbers who ran these ads</div>
      <div style={{ marginTop: 12 }}>
        {bar("Last October", b1, 0.9, false)}
        {bar(<Mark at={tYear}>This year</Mark>, b2, 0.9 * 1.077, true, tYear)}
      </div>
      {t < b2 ? null : <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 4, minHeight: 130 }}>
        <span style={{ ...land(t, b2), fontWeight: 900, fontSize: 124, letterSpacing: -5, color: PINK, lineHeight: 1 }}>+7.7%</span>
        {t >= tMore ? (
          <span style={{ fontWeight: 900, fontSize: 64, transform: `translateY(${30 * (1 - arrow)}px)`, display: "inline-block" }}>more</span>
        ) : null}
      </div>}
    </Panel>
  );
};

/** Split 4 (C6-C7): track the costs per booked job, compare it to ranking higher on Google. */
const Compare: React.FC = () => {
  const t = useT();
  // the panel is on screen, steady, from the cut frame (no entrance motion); only its text reveals, on his words
  const a = C(6), b = C(7);
  if (t < a || t >= b) return null;
  const tTrack = at("track") - 0.03, tCosts = at("costs") - 0.03, tPer = at("per", idx("costs")) - 0.03, tJob = at("booked") - 0.03, tCmp = at("compare") - 0.03, tRank = at("ranking") - 0.03, tG = at("Google,") - 0.03;
  const row = (on: number, children: React.ReactNode) => { const s = sp(t, on, { damping: 16, stiffness: 280, mass: 0.5 }); return <div style={{ opacity: t < on ? 0 : 1, transform: `translateX(${t < on ? 0 : -30 * (1 - s)}px)` }}>{children}</div>; }; // hidden rows keep their space: the panel never changes size
  // mini results list: one result climbs from 4th to 1st at "higher"
  const climb = interpolate(t, [at("higher"), at("higher") + 0.5], [3, 0], { ...clamp, easing: easeOut });
  return (
    <Panel a={a} b={b} x={70} y={70} w={940} pad={40} hard from={0}>
      {row(tTrack, <div style={{ fontWeight: 900, fontSize: 56 }}><span style={{ opacity: t >= tTrack ? 1 : 0 }}>Track </span><span style={{ opacity: t >= tCosts ? 1 : 0 }}>the costs </span><span style={{ opacity: t >= tPer ? 1 : 0 }}>per </span><span style={{ color: PINK, opacity: t >= tJob ? 1 : 0 }}>booked job</span></div>)}
      {row(tCmp, <div style={{ ...small, marginTop: 22 }}>compare it to</div>)}
      {row(tRank, (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontWeight: 900, fontSize: 52, marginBottom: 14 }}>ranking higher on <span style={{ color: t >= tG ? PINK : "white" }}>Google</span></div>
          <div style={{ position: "relative", height: 4 * 48, background: "white", borderRadius: 20, overflow: "hidden" }}>
            {[0, 1, 2].map((k) => {
              const slot = k < climb ? k : k + 1;
              return <div key={k} style={{ position: "absolute", left: 20, right: 20, top: 10 + slot * 46, height: 30, borderRadius: 10, background: "rgba(20,20,20,.08)" }} />;
            })}
            <div style={{ position: "absolute", left: 14, right: 14, top: 6 + climb * 46, height: 38, borderRadius: 12, background: PINK }} />
          </div>
        </div>
      ))}
    </Panel>
  );
};

/** caption place: never on the paper he shows. Hook: one line between chin and paper (below the paper during the punch). */
const capL = (t: number): { y: number; mode: "one" | "two" } | null => {
  const m = modeAt(t);
  if (m === "canvas") return null;
  // placed from measured face boxes (hair top / chin, full res) with >= 30 px clearance; never on the paper or his hands
  if (m === "split") return t < C(1) ? { y: 550, mode: "one" } // between the $69 card (ends ~y 370) and his hair (~730)
    : t < C(3) ? { y: 725, mode: "one" } // between the math card (ends ~y 580) and his hair (~880)
    // splits 3-4: between the card (ends ~y 530 / 545) and his hair (>= ~712 / 736), clear of the paper he turns at his chest
    : t < C(6) ? { y: 622, mode: "one" } : { y: 640, mode: "one" };
  if (t < C(0)) return t >= T_PUNCH && t < T_BACK ? { y: 1480, mode: "one" } : { y: 290, mode: "one" }; // hook: above his head (hair >= ~380)
  if (t < C(5)) return { y: 520, mode: "one" }; // close face (chin ~1560-1670): above his hair (>= ~628)
  return { y: 400, mode: "one" }; // last face shot: above his hair (>= ~495), clear of the raised pen / hand
};

export const R9: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {m === "canvas" ? null : <CamLayer src="e30/r9/cam.mp4" transform={m === "split" ? SPLIT_T : faceT(t)} />}
      {/* hook: "per each lead" tag above his head, after the camera is back on his face */}
      <Sticker a={at("lead") - 0.03} b={C(0)} x={570} y={105} text="per each lead" size={46} rot={-5} />
      <StatCard />
      <CanvasCut a={C(1)} b={C(2)} WORDS={WORDS} from={idx("Let's")} to={idx("leads.")} keyWords={["45%", "close"]}>
        <LeadGrid />
      </CanvasCut>
      <MathCard />
      <UpChart />
      <YearBars />
      <Compare />
      <Sticker a={at("completely") - 0.03} b={R9_SECONDS + 1} x={470} y={150} text="completely organic" size={50} rot={-5} />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={capL} />
      <Audio src={staticFile("e30/r9/voice.wav")} />
    </AbsoluteFill>
  );
};
