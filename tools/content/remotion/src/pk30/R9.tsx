// Batch 1 reel #9 "What one Google lead really costs" (money math, reach job). Cut: precise_cut.py --align on a 1.5x
// condensed window proxy; first segment starts 0.5 s earlier so the "$69" paper drop is in; a repeated "and trust me"
// was cut; end held 0.35 s. Numbers shown are only the ones he says ($69, 45%, 0.45, about $155, 7.7%).
// Modes: face (camera moves), split (graphic panel on top, Nick lowered), canvas (light cutaway). Voice unprocessed.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { WORDS } from "./r9_words";
import { CHARCOAL, CanvasCut, Captions, FONT, FPS, Move, PINK, buildChunks, clamp, easeOut, focusTransform, sp, track, useT } from "../pk29/lib29";
import { CamLayer, Panel, Sticker, countUp, inStyle, io } from "./compA";

export const R9_SECONDS = 1118 / FPS; // 37.267
const CUTS = [151, 279, 393, 573, 644, 715, 863, 1028].map((f) => f / FPS);
const C = (i: number) => CUTS[i];
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const AT69B = at("$69", idx("So")); // second "$69" (the math)

type Mode = "split" | "face" | "canvas";
const MODES: [number, Mode][] = [[0, "face"], [C(0), "split"], [C(1), "canvas"], [C(2), "split"], [C(3), "face"], [C(5), "split"], [C(7), "face"]];
const modeAt = (t: number) => { let m: Mode = "face"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// face camera (1080x1920 layer): face about x 360-450, y 530-780; the paper sits at chest (440, 1185) after the drop
const CAM: Move[] = [
  { t: 0, z: 1.3, x: 450, y: 700, d: 0 }, // paper up in front of his face, then the drop
  { t: at("$69") - 0.02, z: 2.0, x: 440, y: 1170, d: 0 }, // hard punch onto the "$69" paper
  { t: at("per") - 0.02, z: 1.3, x: 430, y: 720, d: 0 }, // back to his face for "per each lead"
  { t: C(3), z: 1.35, x: 400, y: 700, d: 0 }, // "and that's even before you ever touch a wrench"
  { t: C(3) + 0.15, z: 1.6, x: 380, y: 680, d: 1.4, e: "inout" }, // slow push
  { t: C(4), z: 1.3, x: 380, y: 720, d: 0 }, // "trust me, that number is going only up" (chart on the right)
  { t: C(7), z: 1.5, x: 360, y: 660, d: 0 }, // payoff
  { t: at("completely") - 0.02, z: 1.7, x: 350, y: 640, d: 0 },
];
const faceT = (t: number) => { const v = track(CAM, t); return focusTransform(v.z, v.x, v.y, 540, 960); };
const SPLIT_T = "translate(60px, 380px)";

const SPEC = [
  "Did you *know", "that *plumbers", "on *average", "pay *$69", "per each *lead", "they get?",
  "And that is", "*SearchLight's", "*average", "and *not the", "*real *numbers.", "So let's actually", "do the *math.",
  "Let's *assume", "that a *plumber", "is going to", "*close *45%", "of those *leads.",
  "So *$69", "*divided by", "*0.45", "is actually", "*about *$155,", "and that's",
  "even *before", "you ever", "touch a *wrench.",
  "And *trust me,", "that *number", "is going", "*only *up.",
  "*Plumbers who ran", "these *ads", "last *October", "paid *7.7%", "*more", "this *year.",
  "So *track", "the *costs", "per *booked *job,", "and then *compare it", "to the *costs", "that you get", "from *ranking", "*higher on", "*Google,",
  "where *every *lead", "is *completely", "*organic.",
];
const CHUNKS = buildChunks(WORDS, SPEC, CUTS);

const small: React.CSSProperties = { fontWeight: 700, fontSize: 34, opacity: 0.7, letterSpacing: 0.5 };

/** Split 1 (C0-C1): the stat as a card, its source, then "not the real number". */
const StatCard: React.FC = () => {
  const t = useT();
  const a = C(0), b = C(1);
  if (t < a || t >= b) return null;
  const strike = interpolate(t, [at("not") - 0.02, at("not") + 5 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const src = at("SearchLight's") - 0.03;
  const ss = sp(t, src, { damping: 16, stiffness: 280, mass: 0.5 });
  return (
    <>
      <Panel a={a + 0.03} b={b} x={90} y={110} w={900} pad={44}>
        <div style={small}>Average cost per lead</div>
        <div style={{ position: "relative", display: "inline-block", fontWeight: 900, fontSize: 230, letterSpacing: -10, lineHeight: 1, marginTop: 10 }}>
          $69
          {strike > 0 ? <div style={{ position: "absolute", left: -10, top: "52%", height: 18, borderRadius: 9, background: PINK, width: `calc(${strike * 100}% + 20px)` }} /> : null}
        </div>
        {t >= src ? (
          <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 14, padding: "12px 22px", borderRadius: 16, background: "rgba(255,255,255,.1)",
            fontWeight: 800, fontSize: 34, transform: `translateX(${-24 * (1 - ss)}px)`, opacity: Math.min(1, ss * 2) }}>
            <span style={{ opacity: 0.6, fontWeight: 700 }}>Source:</span> SearchLight average
          </div>
        ) : null}
      </Panel>
      <Sticker a={at("not") + 0.12} b={b} x={500} y={260} text="not the real number" size={46} rot={-6} />
    </>
  );
};

/** Canvas (C1-C2): 20 leads, 9 of them (45%) turn into booked jobs. */
const LeadGrid: React.FC = () => {
  const t = useT();
  const a = C(1) + 0.15, closeAt = at("close") - 0.05, pct = at("45%") - 0.03;
  const cols = 5, n = 20, booked = 9, cell = 150, gap = 22;
  return (
    <div style={{ position: "absolute", left: (1080 - (cols * cell + (cols - 1) * gap)) / 2, top: 1010, fontFamily: FONT }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap }}>
        {Array.from({ length: n }).map((_, i) => {
          const on = a + i * 0.04;
          const s = sp(t, on, { damping: 16, stiffness: 300, mass: 0.5 });
          const bk = i < booked ? sp(t, closeAt + i * 0.06, { damping: 14, stiffness: 320, mass: 0.5 }) : 0;
          return (
            <div key={i} style={{ height: 96, borderRadius: 22, background: bk > 0.5 ? PINK : "white", border: `2px solid ${bk > 0.5 ? PINK : "rgba(20,20,20,.12)"}`,
              boxShadow: "0 10px 24px rgba(20,20,40,.10)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transform: `scale(${(0.7 + 0.3 * s) * (1 + 0.08 * Math.sin(Math.min(1, bk) * Math.PI))})`, opacity: Math.min(1, s * 2) }}>
              <div style={{ width: 26, height: 26, borderRadius: 99, background: bk > 0.5 ? "white" : "rgba(20,20,20,.25)" }} />
              <div style={{ width: 54, height: 12, borderRadius: 6, background: bk > 0.5 ? "rgba(255,255,255,.8)" : "rgba(20,20,20,.15)" }} />
            </div>
          );
        })}
      </div>
      {t >= pct ? (
        <div style={{ marginTop: 34, textAlign: "center", fontWeight: 900, fontSize: 64, color: CHARCOAL, letterSpacing: -1.5, ...inStyle(sp(t, pct), 0, 20) }}>
          <span style={{ color: PINK }}>{countUp(t, pct, 45)}%</span> of leads booked
          <div style={{ fontWeight: 700, fontSize: 32, color: "rgba(20,20,20,.5)", letterSpacing: 0, marginTop: 4 }}>assumption</div>
        </div>
      ) : null}
    </div>
  );
};

/** Split 2 (C2-C3): the math, built term by term. */
const MathCard: React.FC = () => {
  const t = useT();
  const a = C(2), b = C(3);
  if (t < a || t >= b) return null;
  const pop = (w: number) => { const s = sp(t, w, { damping: 15, stiffness: 300, mass: 0.5 }); return { opacity: t < w ? 0 : Math.min(1, s * 2), transform: `translateY(${30 * (1 - s)}px) scale(${0.85 + 0.15 * s})`, display: "inline-block" } as React.CSSProperties; };
  const tDiv = at("divided") - 0.03, tQ = at("0.45") - 0.03, tAb = at("about") - 0.03, t155 = at("$155,") - 0.03;
  return (
    <Panel a={a + 0.03} b={b} x={70} y={110} w={940} pad={44}>
      <div style={small}>Cost per booked job</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 14, fontWeight: 900, fontSize: 150, letterSpacing: -6, lineHeight: 1 }}>
        <span style={pop(AT69B - 0.03)}>$69</span>
        <span style={{ ...pop(tDiv), color: PINK, fontSize: 120 }}>÷</span>
        <span style={pop(tQ)}>0.45</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,.18)", margin: "30px 0 24px", width: interpolate(t, [tAb, tAb + 6 / FPS], [0, 852], { ...clamp, easing: easeOut }) }} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, fontWeight: 900 }}>
        <span style={{ ...pop(tAb), fontSize: 64, opacity: t < tAb ? 0 : 0.75 }}>about</span>
        <span style={{ ...pop(t155), fontSize: 190, letterSpacing: -8, color: PINK, lineHeight: 1 }}>${t >= t155 ? countUp(t, t155, 155, 0.5) : 0}</span>
      </div>
    </Panel>
  );
};

/** Face (C4-C5): "that number is going only up": a rising line on the right. */
const UpChart: React.FC = () => {
  const t = useT();
  const a = at("number", idx("trust")) - 0.03, b = C(5);
  const v = io(t, a, b);
  if (!v) return null;
  const p = interpolate(t, [a + 0.05, at("up.") + 0.1], [0, 1], { ...clamp, easing: easeOut });
  const pts = [[0, 210], [70, 190], [130, 196], [200, 150], [270, 128], [330, 80], [400, 30]];
  const len = 560;
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <div style={{ position: "absolute", left: 590, top: 260, width: 440, padding: 22, borderRadius: 30, background: "rgba(24,24,22,.86)", border: "1px solid rgba(255,255,255,.12)",
      boxShadow: "0 24px 60px rgba(0,0,0,.35)", fontFamily: FONT, color: "white", ...inStyle(v.s, v.out, 30) }}>
      <div style={{ ...small, fontSize: 30 }}>Cost per lead</div>
      <svg width={400} height={240} viewBox="-10 0 420 240" style={{ marginTop: 10, overflow: "visible" }}>
        <path d={d} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
        {p > 0.97 ? <path d="M 372 20 L 404 26 L 396 58" fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </svg>
    </div>
  );
};

/** Split 3 (C5-C6): last October vs this year, +7.7%. Bars are only relative (100 vs 107.7). */
const YearBars: React.FC = () => {
  const t = useT();
  const a = C(5), b = C(6);
  if (t < a || t >= b) return null;
  const b1 = at("ads") - 0.03, b2 = at("7.7%") - 0.03;
  const W = 600;
  const bar = (label: string, on: number, frac: number, hot: boolean) => {
    const g = interpolate(t, [on, on + 9 / FPS], [0, 1], { ...clamp, easing: easeOut });
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, height: 110, opacity: t < on ? 0.25 : 1 }}>
        <div style={{ width: 200, fontWeight: 800, fontSize: 38, opacity: hot ? 1 : 0.75 }}>{label}</div>
        <div style={{ height: 64, borderRadius: 16, background: hot ? PINK : "rgba(255,255,255,.35)", width: Math.max(8, W * frac * g) }} />
      </div>
    );
  };
  return (
    <Panel a={a + 0.03} b={b} x={70} y={110} w={940} pad={44}>
      <div style={small}>Cost per lead, same advertisers</div>
      <div style={{ marginTop: 16 }}>
        {bar("Last Oct", b1, 0.9, false)}
        {bar("This year", b2, 0.9 * 1.077, true)}
      </div>
      <div style={{ marginTop: 8, fontWeight: 900, fontSize: 130, letterSpacing: -5, color: PINK, lineHeight: 1, opacity: t < b2 ? 0 : 1 }}>
        +{t >= b2 ? countUp(t, b2, 7.7, 0.5, 1) : "0.0"}%
      </div>
    </Panel>
  );
};

/** Split 4 (C6-C7): track cost per booked job, compare to ranking higher on Google. */
const Compare: React.FC = () => {
  const t = useT();
  const a = C(6), b = C(7);
  if (t < a || t >= b) return null;
  const tTrack = at("costs") - 0.03, tCmp = at("compare") - 0.03, tRank = at("ranking") - 0.03, tG = at("Google,") - 0.03;
  const row = (on: number, children: React.ReactNode) => { const s = sp(t, on, { damping: 16, stiffness: 280, mass: 0.5 }); return t < on ? null : <div style={{ transform: `translateX(${-30 * (1 - s)}px)`, opacity: Math.min(1, s * 2) }}>{children}</div>; };
  // mini Google results: "your site" climbs from #4 to #1 at "higher"
  const climb = interpolate(t, [at("higher"), at("higher") + 0.5], [3, 0], { ...clamp, easing: easeOut });
  return (
    <Panel a={a + 0.03} b={b} x={70} y={90} w={940} pad={40}>
      {row(a + 0.03, <div style={{ ...small }}>Track this</div>)}
      {row(tTrack, (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 6 }}>
          <span style={{ fontWeight: 900, fontSize: 52 }}>Ads: cost per booked job</span>
          <span style={{ fontWeight: 900, fontSize: 64, color: PINK }}>~$155</span>
        </div>
      ))}
      {row(tCmp, <div style={{ ...small, marginTop: 26 }}>Compare it to</div>)}
      {row(tRank, (
        <div style={{ marginTop: 10 }}>
          <div style={{ fontWeight: 900, fontSize: 52, marginBottom: 14 }}>Ranking higher on <span style={{ color: PINK }}>Google</span></div>
          <div style={{ position: "relative", height: 4 * 62, background: "white", borderRadius: 20, overflow: "hidden" }}>
            {[0, 1, 2].map((k) => {
              const slot = k < climb ? k : k + 1; // others shift down as "your site" passes them
              return <div key={k} style={{ position: "absolute", left: 20, right: 20, top: 12 + slot * 60, height: 40, borderRadius: 10, background: "rgba(20,20,20,.08)" }} />;
            })}
            <div style={{ position: "absolute", left: 14, right: 14, top: 8 + climb * 60, height: 48, borderRadius: 12, background: t >= tG ? PINK : "rgba(255,61,139,.75)",
              display: "flex", alignItems: "center", paddingLeft: 18, color: "white", fontWeight: 900, fontSize: 30 }}>Your site</div>
          </div>
        </div>
      ))}
    </Panel>
  );
};

export const R9: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {m === "canvas" ? null : <CamLayer src="e30/r9/cam.mp4" transform={m === "split" ? SPLIT_T : faceT(t)} />}
      {/* hook: "per each lead" tag next to his face, after the punch on the paper */}
      <Sticker a={at("lead") - 0.03} b={C(0)} x={720} y={320} text="per lead" size={58} rot={-5} />
      <StatCard />
      <CanvasCut a={C(1)} b={C(2)} WORDS={WORDS} from={idx("Let's")} to={idx("leads.")} keyWords={["45%", "close"]}>
        <LeadGrid />
      </CanvasCut>
      <MathCard />
      <UpChart />
      <YearBars />
      <Compare />
      <Sticker a={at("completely") - 0.03} b={R9_SECONDS + 1} x={560} y={330} text="completely organic" size={54} rot={-5} />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(tt) => {
        const mm = modeAt(tt);
        if (mm === "canvas") return null;
        return mm === "split" ? { y: 1460, mode: "two" } : { y: 1330, mode: "two" };
      }} />
      <Audio src={staticFile("e30/r9/voice.wav")} />
    </AbsoluteFill>
  );
};
