// Batch 1 reel #9 "What one Google lead really costs a plumber" (MONEY MATH, reach job), v3 restyle after Nick's 30 Nov
// review. Scene plan: rules/content-ops/plans/r9v3-plan.md (block by block, ref per component). Built on pk31.
// Every time below is derived from the word timings (r9_words31.ts, the 30 Nov re-cut) and the footage cut list, so a re-cut only needs new
// WORDS + CUTS. Voice untouched (loudness.sh after render). No component from snap_AQNt0.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WORDS } from "./r9_words31";
import { SFX } from "./r9_sfx";
import {
  BrollStill, Cam, Captions31, Check, DarkStage, FONT, FPS, FlashDip, GFONT, GOLD, HAND, INK, Kinetic, LightStage, LsaCard,
  MARKER, PersonIcon, Polaroid, Scene, Shot, SfxTrack, buildChunks31, clamp, easeOut, lerp, sp, useT,
} from "./lib31";
import { interpolate } from "remotion";

const CAM = "e31/r9/cam.mp4";
export const R9V3_SECONDS = 1105 / FPS; // 36.833, the 30 Nov re-cut
// footage cuts of the current master (frames): shots of the cut timeline
const F = (f: number) => f / FPS;
const C0 = F(131), C1 = F(267), C2 = F(378), C4 = F(637), C5 = F(709), C6 = F(859), C7 = F(1024), END = R9V3_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (all on frame edges) ----
const T_PUNCH = snap(at("$69") - 0.04), T_BACK = snap(at("per") - 0.04); // hook: hard punch onto the paper on "$69"
const LEAD_END = snap(at("So") - 0.03); // light canvas covers "And that is SearchLight's average and not the real numbers."
const C3 = snap(at("and", idx("$155,")) - 0.04); // b-roll on "and that's even before you ever touch a wrench"
const S77 = snap(at("7.7%") - 0.03); // hard cut to the 7.7% moment one frame before he says it
const CMP = snap(at("and", idx("job,")) - 0.03); // compare canvas starts on "and then compare it"
const SHOW: [number, number][] = [[0, C0], [LEAD_END, C1], [C4, C5], [C6, CMP], [C7, END]]; // face windows (captions on)

// ---- camera: static centring reframe per shot (face centre measured with a face detector on the footage) ----
// Raw framing puts Nick at x 317-436 of 1080; centring (face x 540 +/- 40) needs z = 540/x at least, so the late
// standing shots sit at 1.6x (= 1.07x of the 1620 px source, no softness). Eased push only on a reason word.
const SHOTS: Shot[] = [
  { a: 0, b: T_PUNCH, z: 1.15, x: 470, y: 1084 }, // hook, face 436 -> 505; paper ends above the caption band
  { a: T_PUNCH, b: T_BACK, z: 1.9, x: 495, y: 1103 }, // the "$69" paper fills the frame (script: "I zoom in on the number")
  { a: T_BACK, b: C0, z: 1.15, x: 470, y: 1084 },
  { a: LEAD_END, b: C1, z: 1.2, x: 450, y: 857 }, // "So let's actually do the math", face 421 -> 505
  { a: C4, b: C5, z: 1.35, x: 400, y: 1025, push: { at: at("only") - 0.25, d: 0.5, z: 1.45, why: "'going ONLY UP'" } },
  { a: C6, b: CMP, z: 1.6, x: 338, y: 782 }, // face 317 -> 506
  { a: C7, b: END, z: 1.6, x: 338, y: 790, push: { at: at("completely") - 0.1, d: 0.7, z: 1.7, why: "payoff 'completely ORGANIC'" } },
];

// ---- captions: ONE fixed y (1240 = 64.6% H), only on face shots; full-screen scenes carry the words as kinetic type ----
const CAP_Y = 1240;
const SPEC = [
  "Did you know that *plumbers", "on *average", "pay *$69", "per each *lead they get?",
  "And that is", "SearchLight's average", "and not the", "real numbers.",
  "So let's actually do the *math.",
  "Let's assume", "that a plumber", "is gonna", "close 45%", "of those leads.",
  "So $69", "divided by", "0.45%", "is actually", "about $155,", "and that's", "even before", "you ever", "touch a wrench.",
  "And *trust me,", "that number is going *only *up.",
  "Plumbers who ran", "these ads", "last October", "paid 7.7%", "more", "this year.",
  "So *track the costs", "per *booked *job,",
  "and then compare it", "to the costs", "that you get", "from ranking", "higher on", "Google,",
  "where *every *lead", "is *completely", "*organic.",
];
const CHUNKS = buildChunks31(WORDS, SPEC, SHOW);

// ---- helpers ----
const land = (t: number, w: number, cfg = { damping: 14, stiffness: 260, mass: 0.6 }): React.CSSProperties => {
  const s = sp(t, w, cfg);
  return { opacity: t < w ? 0 : Math.min(1, s * 2.5), transform: `translateY(${30 * (1 - s)}px) scale(${0.86 + 0.14 * s})`, display: "inline-block",
    filter: `blur(${(1 - Math.min(1, s * 1.6)) * 8}px)` };
};
// PIP focus per shot (Nick's face in the 1080 layer)
const pipFocus = (t: number) => (t < C2 ? { x: 357, y: 840, z: 0.5 } : t < C5 ? { x: 332, y: 850, z: 0.5 } : { x: 334, y: 700, z: 0.44 });

// ============ S1 lead: light canvas (Db), "$69 per lead / SearchLight's average / not the real number" ============
const LeadCanvas: React.FC = () => {
  const t = useT();
  const a = C0;
  const s69 = sp(t, a, { damping: 16, stiffness: 240, mass: 0.6 });
  const src = at("SearchLight's") - 0.03;
  return (
    <LightStage a={C0} b={LEAD_END}>
      <div style={{ position: "absolute", top: 440, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 54, color: "#8B8790", letterSpacing: -0.5,
        opacity: t < src ? 0 : 1 }}>
        <span style={land(t, src)}>SearchLight's average</span>
      </div>
      <div style={{ position: "absolute", top: 530, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK,
        transform: `translateY(${40 * (1 - s69)}px)`, opacity: Math.min(1, s69 * 2) }}>
        <div style={{ fontWeight: 900, fontSize: 420, letterSpacing: -21, lineHeight: 0.95 }}>$69</div>
        <div style={{ fontWeight: 800, fontSize: 84, letterSpacing: -2, marginTop: 6 }}>per lead</div>
      </div>
      <Kinetic W={WORDS} from={idx("and", idx("average"))} to={idx("numbers.")} size={112} mark={["real", "numbers"]} hideUnspoken
        style={{ position: "absolute", top: 1180, left: 70, right: 70 }} />
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 36, color: "#A29EA8",
        opacity: t < src ? 0 : 1 }}>Google Local Services Ads, plumbing</div>
    </LightStage>
  );
};

// ============ S2 math: dark gold explainer (M8I) with speaker polaroid ============
const ORDER = [0, 6, 2, 13, 8, 19, 11, 4, 16]; // the 9 booked leads (45% of 20), spread over the grid
const DarkMath: React.FC = () => {
  const t = useT();
  const a = C1, b = C3;
  const tClose = at("close"), t45 = at("45%");
  const tSo = at("So", idx("leads.")) - 0.03;
  // phase B: the grid + 45% shrink to the top as context while the equation builds
  const k = lerp(t, tSo, tSo + 0.5, 0, 1);
  const gridScale = 1 - 0.55 * k, gridY = 560 - 400 * k;
  const t69 = at("$69", idx("So", idx("leads."))) - 0.03, tDiv = at("divided") - 0.03, tQ = at("0.45%") - 0.03;
  const tIs = at("is", idx("0.45%")) - 0.03, tAb = at("about") - 0.03, t155 = at("$155,") - 0.03;
  const line = lerp(t, tIs, tIs + 0.35, 0, 1);
  const g155 = sp(t, t155, { damping: 12, stiffness: 200, mass: 0.7 });
  return (
    <DarkStage>
      {/* heading (phase A): his words, word by word */}
      <div style={{ opacity: 1 - k }}>
        <Kinetic W={WORDS} from={idx("Let's", idx("math."))} to={idx("leads.")} size={66} dark gold={["close", "45%"]} weight={800} faint={0.22}
          style={{ position: "absolute", top: 210, left: 80, right: 80 }} />
      </div>
      {/* 20 leads, 9 booked */}
      <div style={{ position: "absolute", left: 0, right: 0, top: gridY, display: "flex", flexDirection: "column", alignItems: "center",
        transform: `scale(${gridScale})`, transformOrigin: "50% 0%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 132px)", gap: 30 }}>
          {Array.from({ length: 20 }).map((_, i) => {
            const on = a + 0.12 + i * 0.035;
            const s = sp(t, on, { damping: 16, stiffness: 260, mass: 0.5 });
            const bi = ORDER.indexOf(i);
            const lit = bi >= 0 ? sp(t, tClose + bi * 0.05, { damping: 12, stiffness: 300, mass: 0.5 }) : 0;
            return (
              <div key={i} style={{ position: "relative", opacity: Math.min(1, s * 2) * (bi < 0 && t > tClose ? 0.55 : 1), transform: `scale(${(0.6 + 0.4 * s) * (1 + 0.12 * Math.sin(Math.min(1, lit) * Math.PI))})` }}>
                <PersonIcon size={132} color={lit > 0.5 ? GOLD : "rgba(255,194,61,.55)"} fill={lit > 0.5 ? GOLD : "none"} glow={lit > 0.5 ? 18 : 0} stroke={2.6} />
                {lit > 0.5 ? <div style={{ position: "absolute", right: -6, top: -6, width: 46, height: 46, borderRadius: 23, background: "white", display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,.4)" }}><Check size={32} /></div> : null}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 40, display: "flex", alignItems: "baseline", gap: 28, fontFamily: HAND, color: GOLD, textShadow: "0 0 40px rgba(255,170,40,.6)" }}>
          <span style={{ ...land(t, t45 - 0.03), fontSize: 250, fontWeight: 700, lineHeight: 0.9 }}>45%</span>
          <span style={{ ...land(t, t45 + 0.12), fontSize: 82, fontWeight: 700, color: "rgba(255,255,255,.85)" }}>closed</span>
        </div>
      </div>
      {/* phase B: the math, as he says it */}
      {t >= tSo ? (
        <div style={{ position: "absolute", top: 690, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: "white" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 34, fontWeight: 900, fontSize: 200, letterSpacing: -9, lineHeight: 1 }}>
            <span style={land(t, t69)}>$69</span>
            <span style={{ ...land(t, tDiv), color: GOLD, fontSize: 160 }}>÷</span>
            <span style={land(t, tQ)}>0.45</span>
          </div>
          <div style={{ margin: "34px auto 0", height: 8, borderRadius: 4, background: GOLD, boxShadow: "0 0 24px rgba(255,170,40,.7)", width: 800 * line }} />
          <div style={{ marginTop: 26, fontWeight: 800, fontSize: 70, color: "rgba(255,255,255,.8)", opacity: t < tAb ? 0 : 1 }}><span style={land(t, tAb)}>about</span></div>
          <div><span style={{ fontWeight: 900, fontSize: 330, letterSpacing: -16, lineHeight: 0.95, color: GOLD, textShadow: `0 0 ${60 * g155}px rgba(255,170,40,.7)`,
            ...land(t, t155, { damping: 12, stiffness: 200, mass: 0.7 }) }}>$155</span></div>
          <div><span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 88, color: "white", marginTop: 4, ...land(t, t155 + 0.25) }}>per booked job</span></div>
        </div>
      ) : null}
      <Polaroid src={CAM} x={790} y={1560} w={200} h={236} rot={5} focus={pipFocus} enter={a + 0.2} />
    </DarkStage>
  );
};

// ============ S3 b-roll (N21): closed toolbox, "$155 before you even touch a wrench" ============
const Broll: React.FC = () => {
  const t = useT();
  return (
    <BrollStill a={C3} b={C4} src="img31/r9/toolbox.jpg" from={1.0} to={1.08} origin="50% 75%">
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 210, letterSpacing: -10,
        color: GOLD, textShadow: "0 0 50px rgba(255,170,40,.5)" }}>$155</div>
      <Kinetic W={WORDS} from={idx("and", idx("$155,"))} to={idx("wrench.")} size={82} dark gold={["touch", "wrench"]} weight={800} faint={0.25}
        style={{ position: "absolute", top: 520, left: 90, right: 90 }} />
    </BrollStill>
  );
};

// ============ S4 "these ads": light canvas with the Google Local Services ad unit (real-UI replica) ============
const AdsCanvas: React.FC = () => {
  const t = useT();
  const card = sp(t, C5 + 0.1, { damping: 18, stiffness: 220, mass: 0.6 });
  const iP = idx("Plumbers"), iAds = idx("ads");
  return (
    <LightStage a={C5} b={S77}>
      <Kinetic W={WORDS} from={iP} to={iAds} size={96} mark={["ads"]} style={{ position: "absolute", top: 190, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 452, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 38, color: "#8B8790",
        opacity: Math.min(1, card * 2) }}>Google Local Services Ads</div>
      <div style={{ position: "absolute", top: 530, left: 110, transform: `translateY(${50 * (1 - card)}px)`, opacity: Math.min(1, card * 2) }}>
        <LsaCard w={860} photo="img31/r9/plumber.jpg" name="Your Plumbing Co." lines={["Plumber · 12 years in business", "Open 24 hours"]} />
      </div>
      <Kinetic W={WORDS} from={idx("last")} to={idx("October")} size={104} hideUnspoken style={{ position: "absolute", top: 1440, left: 60, right: 60 }} />
    </LightStage>
  );
};

// ============ S5 the 7.7% moment: dark gold, giant number + true-scale bars (M8I + De number punch) ============
const SevenSeven: React.FC = () => {
  const t = useT();
  const t77 = at("7.7%") - 0.02;
  const s = sp(t, t77, { damping: 11, stiffness: 190, mass: 0.7 });
  const grow = lerp(t, t77, t77 + 0.6, 1.0, 1.077);
  const W0 = 560;
  return (
    <DarkStage>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 62, color: "rgba(255,255,255,.9)", letterSpacing: -1.5 }}>
        Plumbers who ran these ads paid
      </div>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 380, letterSpacing: -20, lineHeight: 1,
        color: GOLD, textShadow: `0 0 ${80 * s}px rgba(255,170,40,.65)`, opacity: Math.min(1, s * 2.5), transform: `scale(${0.7 + 0.3 * s})`, filter: `blur(${(1 - Math.min(1, s * 1.6)) * 12}px)` }}>
        +7.7%
      </div>
      <Kinetic W={WORDS} from={idx("more")} to={idx("year.")} size={96} dark gold={["this", "year"]} weight={900} faint={0.2}
        style={{ position: "absolute", top: 850, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 1110, left: 110, width: 860, fontFamily: FONT }}>
        {[["Last October", 1.0, "rgba(255,255,255,.32)"], ["This year", grow, GOLD]].map(([label, f, col], i) => (
          <div key={i} style={{ marginBottom: 34 }}>
            <div style={{ fontWeight: 800, fontSize: 46, color: i ? "white" : "rgba(255,255,255,.7)", marginBottom: 12 }}>{label as string}</div>
            <div style={{ height: 78, borderRadius: 18, background: col as string, width: W0 * (f as number), boxShadow: i ? "0 0 30px rgba(255,170,40,.45)" : undefined }} />
          </div>
        ))}
        <div style={{ position: "absolute", left: W0, top: 0, bottom: 34, borderLeft: "3px dashed rgba(255,255,255,.35)" }} />
        <div style={{ position: "absolute", left: 290, top: 148, whiteSpace: "nowrap", fontFamily: HAND, fontWeight: 700, fontSize: 64, color: GOLD, opacity: t < t77 + 0.5 ? 0 : 1 }}>+7.7% per lead</div>
      </div>
      <Polaroid src={CAM} x={790} y={1560} w={200} h={236} rot={-4} focus={pipFocus} enter={S77 + 0.1} />
    </DarkStage>
  );
};

// ============ S6 compare: light canvas, ads cost per booked job vs ranking higher on Google ============
const RESULTS = [
  { site: "rapidflowplumbing.com", name: "Rapid Flow Plumbing", title: "24/7 Emergency Plumber" },
  { site: "mainstreetdrain.com", name: "Main Street Plumbing & Drain", title: "Drain Cleaning & Repair" },
  { site: "citywideplumbers.com", name: "Citywide Plumbers", title: "Licensed Local Plumbers" },
  { site: "yourplumbing.co", name: "Your Plumbing Co.", title: "Your Local Plumber, Booked Today", you: true },
];
const Compare: React.FC = () => {
  const t = useT();
  const tCmp = at("compare") - 0.03, tHi = at("higher") - 0.03;
  const tile = sp(t, tCmp, { damping: 18, stiffness: 240, mass: 0.6 });
  const tCosts = at("costs", idx("compare")) - 0.03;
  const list = sp(t, tCosts, { damping: 18, stiffness: 240, mass: 0.6 });
  const climb = lerp(t, tHi, tHi + 0.55, 3, 0); // "Your Plumbing Co." from 4th to 1st
  const ROW = 196;
  return (
    <LightStage a={CMP} b={C7} breathe={0.04}>
      <Kinetic W={WORDS} from={idx("and", idx("job,"))} to={idx("Google,")} size={66} mark={["ranking", "higher"]} faint={0.14}
        style={{ position: "absolute", top: 150, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 450, left: 80, width: 920, height: 230, background: "white", borderRadius: 34, boxShadow: "0 30px 70px rgba(30,30,60,.14)",
        display: "flex", alignItems: "center", padding: "0 50px", boxSizing: "border-box", fontFamily: FONT, color: INK, gap: 34,
        transform: `translateY(${40 * (1 - tile)}px)`, opacity: Math.min(1, tile * 2) }}>
        <div style={{ fontWeight: 900, fontSize: 130, letterSpacing: -6 }}>$155</div>
        <div style={{ fontWeight: 800, fontSize: 50, color: "#6d6873", lineHeight: 1.15 }}>per booked job<br />from ads</div>
      </div>
      <div style={{ position: "absolute", top: 720, left: 80, width: 920, background: "white", borderRadius: 34, boxShadow: "0 30px 70px rgba(30,30,60,.14)",
        overflow: "hidden", fontFamily: GFONT, transform: `translateY(${50 * (1 - list)}px)`, opacity: Math.min(1, list * 2) }}>
        <div style={{ margin: 30, height: 92, borderRadius: 46, background: "#F1F3F4", display: "flex", alignItems: "center", gap: 22, padding: "0 34px", fontSize: 44, color: "#202124" }}>
          <svg width={40} height={40} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} fill="none" stroke="#5f6368" strokeWidth={2.4} /><path d="M15 15l5 5" stroke="#5f6368" strokeWidth={2.4} strokeLinecap="round" /></svg>
          plumber near me
        </div>
        <div style={{ position: "relative", height: ROW * 4 + 20 }}>
          {RESULTS.map((r, i) => {
            const yy = r.you ? climb : i + Math.max(0, Math.min(1, i + 1 - climb)); // others step down as it passes
            return (
              <div key={i} style={{ position: "absolute", left: 30, right: 30, top: 10 + yy * ROW, height: ROW - 18, borderRadius: 22, padding: "16px 22px", boxSizing: "border-box",
                background: r.you ? "#FFF6D6" : "transparent", border: r.you ? `3px solid ${MARKER}` : "none", zIndex: r.you ? 2 : 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, color: "#4d5156" }}>
                  <div style={{ width: 54, height: 54, borderRadius: 27, background: r.you ? INK : "#E8EAED", color: r.you ? MARKER : "#5f6368", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 30, fontWeight: 500 }}>{r.name[0]}</div>
                  <div><div style={{ color: "#202124", fontSize: 34 }}>{r.name}</div><div style={{ fontSize: 28 }}>{r.site}</div></div>
                </div>
                <div style={{ color: "#1a0dab", fontSize: 50, marginTop: 10, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    </LightStage>
  );
};

export const R9v3: React.FC = () => {
  const t = useT();
  void interpolate; void clamp; void easeOut; void AbsoluteFill;
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C0} b={LEAD_END}><LeadCanvas /></Scene>
      <Scene a={C1} b={C3}><DarkMath /></Scene>
      <Scene a={C3} b={C4}><Broll /><FlashDip at={C3} /></Scene>
      <Scene a={C5} b={S77}><AdsCanvas /></Scene>
      <Scene a={S77} b={C6}><SevenSeven /></Scene>
      <Scene a={CMP} b={C7}><Compare /></Scene>
      <Captions31 W={WORDS} chunks={CHUNKS} y={CAP_Y} hide={[[T_PUNCH, T_BACK]]} flat={[[0, T_PUNCH]]} />
      <Audio src={staticFile("e31/r9/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx31/r9" />
    </AbsoluteFill>
  );
};

// exported for the plan/reading-time checker
export const R9V3_TIMELINE = { C0, C1, C3, C4, C5, C6, C7, END, T_PUNCH, T_BACK, LEAD_END, S77, CMP, SHOW, CHUNKS };
