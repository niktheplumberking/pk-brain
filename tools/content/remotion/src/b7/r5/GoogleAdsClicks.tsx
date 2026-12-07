// "Google Ads clicks" (Edu 5, script card edu_ads_badclicks "Bad news if you pay for Google Ads"). 7 Dec 2026 fix of the
// delivered "Edu 5 - v3" (pk31/R5v3.tsx @ 4a20742), Nick's 7 Dec review ("video really good") + BRIEF2:
// 1. SFX: the same whoosh at ~5, 9, 12, 16, 22, 25 s (16 effects) -> house set, 5 in 31 s, never the same within 6 s.
// 2. House captions at ONE y (1350) for the whole reel (was 640 on the hook clip, 1350 after, plus headlines at the top of
//    every canvas that previewed upcoming words in grey). Canvases moved up so nothing sits under the caption line.
// 3. One attention block: captions hide while a text graphic tells the point (the clicks / calls / you-pay counters, the
//    typed search query, the "Click charged" card); the big "DIY how to jobs" words are gone (captions carry them, pink).
// 4. No music (none was in the master). No profile-picture circle in this reel (checked).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WORDS } from "../../pk31/r5_words31";
import { SFX } from "./sfx";
import {
  BrollStill, CANVAS, Cam, FONT, FPS, GOLD, INK, LightStage, MarkWipe, Scene, Shot, SfxTrack,
  easeInOut, lerp, sp, useT,
} from "../../pk31/lib31";
import { GResult, GoogleResults, SearchTermsReport, Tap, TermRow } from "../../pk31/ui31";
import { HouseCaptions } from "../../house/Captions";
import { specChunks } from "../../house/chunks";
import { HouseCaptions2 } from "../../house/Captions2";
/** moves a canvas' content up / down and scales it (origin: top centre), so the caption line (y 1350) stays clear */
const Fit: React.FC<{ dy: number; k?: number; children: React.ReactNode; push?: [number, number, number] }> = ({ dy, k = 1, children, push }) => {
  const t = useT();
  // optional slow LINEAR push [a, b, amount] so a canvas whose captions are hidden never sits frozen (freezedetect)
  const z = push ? k * (1 + push[2] * Math.min(1, Math.max(0, (t - push[0]) / (push[1] - push[0])))) : k;
  return <AbsoluteFill style={{ transformOrigin: "540px 600px", transform: `translateY(${dy}px) scale(${z})` }}>{children}</AbsoluteFill>;
};

const CAM = "e31/r5/cam_j.mp4"; // the re-cut minus output frames 102-106 (handheld swing at the 3.40 room change; review 30 Nov)
export const GA_FRAMES = 924;
export const R5V3_SECONDS = 924 / FPS; // 30.80: the 30 Nov re-cut minus 5 frames at the 3.40 join
const F = (f: number) => f / FPS;
const [C0, C1, C2, C3, C4, C5, C6, C7] = [102, 289, 406, 473, 581, 636, 776, 854].map(F);
const END = R5V3_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;
/** a scene starts on its first word (onset - 0.03 s, snapped) but never before the previous word has ended (sync wins) */
const cutAt = (w: string, from = 0) => { const k = idx(w, from); return Math.max(snap(WORDS[k].s - 0.03), WORDS[k - 1].e); };

// ---- scene boundaries ----
const CLICKS_A = cutAt("some");
const CLICKS_B = cutAt("Someone"); // round 2 review: the DIY still builds with "Someone searching on Google"; the $ lands on "but" and holds to here // "some of your clicks will never call you, but you still have to pay for them."
// C1: the phone swing at the start of "Someone..." is covered by the counters canvas and the DIY still, so no freeze is needed.
const RESULTS_A = cutAt("clicks", idx("faucet")); // "clicks on your ad, and boom! You've just paid for that lead."
const REPORT_A = cutAt("that", idx("Ads", idx("page"))); // "that actually shows you what they typed. It is the search terms report."
const NEG_A = cutAt("negative"); // "negative keywords: DIY, how to, and jobs,"
const SHOW: [number, number][] = [[0, CLICKS_A], [C3, REPORT_A], [C5, NEG_A], [C7, END]];

// ---- camera: one static framing per shot (Nick: no face-follow). Opening = the hook clip at 1.0x (its own laptop + face PIP).
// Selfie takes: face x 472-540, y 869-925, w 344-512 (Haar, 1080 space); z 1.2 puts his eyes near the upper third. ----
const SHOTS: Shot[] = [
  { a: 0, b: C0, z: 1.0, x: 540, y: 960 },
  { a: C0, b: CLICKS_A, z: 1.2, x: 472, y: 1120, push: { at: snap(at("say") - 0.1), d: 0.6, z: 1.26, why: "'why did I say this?': the question" } },
  { a: C3, b: REPORT_A, z: 1.2, x: 540, y: 1120 },
  { a: C5, b: NEG_A, z: 1.2, x: 537, y: 1120 },
  { a: C7, b: END, z: 1.2, x: 540, y: 1120, push: { at: snap(at("not", idx("and", idx("leads"))) - 0.1), d: 0.6, z: 1.27, why: "'not for the lessons': the payoff" } },
];

// ---- house captions: ONE y for the whole reel. Review 7 Dec: at 1350 they sat on the lav mic (closing shot) and the notebook
// (selfie); his head top is at y >= 325 in every face shot, so the captions sit in the top band (line 1 y 200, line 2 ends
// ~y 300) and the canvases keep that band free. The hook clip has its own face inset at top right (x 690+, y < 510): there the
// caption column is x 40-680. ----
const CAP_Y = 200;
const xAt = (t: number): [number, number] | null => (t < C0 ? [40, 680] : null);
const SPEC = [
  "Plumbers, if", "you're still paying", "for Google", "Ads, I have", "terrible news", "to tell you.",
  "Now you must", "be wondering, |", "why did I", "say this? |", "Well,", "it's simply because",
  "some of your", "clicks will never", "call you,", "but you still", "have to pay", "for them.",
  "Someone searching", "on Google", "how to fix", "a leaking faucet", "clicks on your", "ad, and boom!", "You've just", "paid for", "that lead.",
  "But there is", "a page on", "Google Ads", "that actually", "shows you what", "they typed.", "It is the", "search terms report.",
  "Just add these", "negative keywords:", "*DIY,", "*how *to,", "and *jobs,", "and your ad", "will stop being", "shown for these", "guys.",
  "Only pay for", "the leads", "and not for", "the lessons.",
];
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const CHUNKS = specChunks(W, SPEC, { cuts: [C0, CLICKS_A, CLICKS_B, RESULTS_A, C3, REPORT_A, C5, NEG_A, C6, C7, at("boom!") - 0.03], mergeChars: 24, lineChars: 22, minDur: 0.8 });
const LIGHT: [number, number][] = [[CLICKS_A, CLICKS_B], [RESULTS_A, C3], [REPORT_A, C5], [NEG_A, C6], [C6, C7]];
const theme = (t: number) => (LIGHT.some(([a, b]) => t >= a && t < b) ? "light" : "dark") as "light" | "dark";
// one attention block: the counters, the typed query and the "Click charged" card carry the words there
const HIDE: [number, number][] = [[CLICKS_A, CLICKS_B], [CLICKS_B, RESULTS_A], [at("boom!") - 0.03, C3]];

// ---- the one story's cast (generic names, no real brands) ----
const QUERY = "how to fix a leaking faucet";
const AD: GResult = { site: "Ridgeway Plumbing", url: "ridgewayplumbing.com", title: "Leaking Faucet? Same-Day Plumber Near You", line: "Licensed local plumbers. Upfront pricing. Call now." };
const ORGANIC: GResult[] = [
  { site: "Home Repair Guide", url: "homerepairguide.com › faucets", title: "How to Fix a Leaking Faucet in 5 Easy Steps", line: "Turn off the water, take the handle off, swap the washer…" },
  { site: "DIY Fix Videos", url: "diyfixvideos.com › watch", title: "Fix a Dripping Faucet Yourself (10-Minute Video)", line: "No plumber needed. All you need is a wrench and…" },
];
const TERMS: TermRow[] = [
  { term: QUERY, clicks: 14 }, { term: "emergency plumber near me", clicks: 9 }, { term: "diy toilet repair", clicks: 11 },
  { term: "plumber jobs near me", clicks: 6 }, { term: "how to unclog a drain", clicks: 8 }, { term: "water heater repair cost", clicks: 5 },
];

// ============ S1 "some of your clicks will never call you, but you still have to pay for them." (Db counters) ============
// review 30 Nov: the "You pay" marker is the shared MarkWipe (one left-to-right wipe, white text only on the pink), not its own span
const Stat: React.FC<{ label: string; value: string; on: number; t: number; mark?: number; grow?: number }> = ({ label, value, on, t, mark, grow = 1 }) => {
  const s = sp(t, on, { damping: 15, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: "0 70px", height: 250, opacity: t < on ? 0 : Math.min(1, s * 2),
      transform: `translateY(${30 * (1 - s)}px)` }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 92, color: "#6E6A73", letterSpacing: -2.5 }}>{label}</div>
      <div style={{ position: "relative", fontFamily: FONT, fontWeight: 900, fontSize: 210, color: INK, letterSpacing: -9, fontVariantNumeric: "tabular-nums", lineHeight: 1.3,
        transform: `scale(${grow})`, transformOrigin: "100% 60%" }}>{/* 1.3: the band (MARK_TOP below the box top) then clears the top of the "$" */}
        {mark !== undefined ? <MarkWipe m={mark} base={INK} under={1} pad={16}>{value}</MarkWipe> : value}
      </div>
    </div>
  );
};
const ClicksScene: React.FC = () => {
  const t = useT();
  const tC = at("clicks") - 0.03, tCall = at("call") - 0.03, tBut = at("but") - 0.03, tPay = at("pay") - 0.03;
  const clicks = Math.round(lerp(t, tC, tBut, 0, 37, (x) => x));
  const cost = Math.round(lerp(t, tCall, tBut, 0, 1184, easeInOut)); // round 3: the row lands on "call" (rows build 1-2-3), the count ends on "but", marker on "pay"
  return (
    <LightStage a={CLICKS_A} b={CLICKS_B} breathe={0.03}>
      <Fit dy={-270} push={[CLICKS_A, CLICKS_B, 0.05]}>
      <div style={{ position: "absolute", top: 640, left: 0, right: 0 }}>
        <Stat label="Clicks" value={String(clicks)} on={CLICKS_A} t={t} />{/* 7 Dec: on the cut frame (no empty canvas); counts from "clicks" */}
        <div style={{ height: 3, background: "#E3DEE6", margin: "0 70px" }} />
        <Stat label="Calls" value="0" on={tCall} t={t} />
        <div style={{ height: 3, background: "#E3DEE6", margin: "0 70px" }} />
        <Stat label="You pay" value={`$${cost.toLocaleString("en-US")}`} on={tCall} t={t} mark={t < tPay ? 0 : lerp(t, tPay, tPay + 5 / FPS, 0, 1)}
          grow={lerp(t, tPay + 5 / FPS, CLICKS_B, 1, 1.08)} />{/* re-review 30 Nov: a slow scale to the cut, so 9.17-9.80 is not frozen */}
      </div>
      </Fit>
    </LightStage>
  );
};

// ============ S2 N21 still: "Someone searching on Google how to fix a leaking faucet" (he types the query) ============
const SearchStill: React.FC = () => {
  const t = useT();
  const tq = at("how"), tqE = WORDS[idx("faucet")].e;
  const typed = lerp(t, tq - 0.05, tqE, 0, QUERY.length + 1, (x) => x);
  const s = sp(t, at("searching") - 0.03, { damping: 18, stiffness: 220, mass: 0.6 });
  return (
    <BrollStill a={CLICKS_B} b={RESULTS_A} src="img31/r5/diy.jpg" from={1.0} to={1.06} origin="45% 30%">
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.5) 36%, rgba(0,0,0,0) 56%)" }} />
      <div style={{ position: "absolute", top: 1080, left: 50, width: 980, height: 150, borderRadius: 75, background: "#fff", display: "flex", alignItems: "center",
        padding: "0 46px", gap: 28, boxShadow: "0 20px 60px rgba(0,0,0,.45)", fontFamily: "Roboto, Arial, sans-serif", fontSize: 52, color: "#202124",
        opacity: Math.min(1, s * 2), transform: `translateY(${(1 - s) * 40}px)` }}>
        <svg width={54} height={54} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} fill="none" stroke="#5F6368" strokeWidth={2.4} /><path d="M15 15l6 6" stroke="#5F6368" strokeWidth={2.4} strokeLinecap="round" /></svg>
        <span>{QUERY.slice(0, Math.floor(typed))}<span style={{ borderLeft: "5px solid #1A73E8", marginLeft: 3, opacity: Math.floor(t * 3) % 2 ? 1 : 0.2 }} /></span>
      </div>
    </BrollStill>
  );
};

// ============ S3 the same search: YOUR ad on top, he taps it; "boom!" -> you've just paid for that lead ============
const ResultsScene: React.FC = () => {
  const t = useT();
  const tTap = at("ad,") - 0.03, tBoom = at("boom!") - 0.03;
  const s = sp(t, RESULTS_A, { damping: 18, stiffness: 220, mass: 0.6 });
  const press = lerp(t, tTap - 0.08, tTap, 0, 1) * (t < tTap + 0.25 ? 1 : lerp(t, tTap + 0.25, tTap + 0.45, 1, 0));
  const boom = sp(t, tBoom, { damping: 11, stiffness: 260, mass: 0.6 });
  const dim = lerp(t, tBoom, tBoom + 0.2, 0, 1);
  return (
    <LightStage a={RESULTS_A} b={C3} breathe={0.02}>
      <Fit dy={-70} push={[RESULTS_A, C3, 0.05]}>
      <div style={{ position: "absolute", top: 440, left: 50, opacity: Math.min(1, s * 2), transform: `translateY(${(1 - s) * 50}px)`, filter: `saturate(${1 - 0.6 * dim})` }}>
        <GoogleResults w={980} h={900} query={QUERY} ad={AD} press={press} results={ORGANIC} />
        <AbsoluteFill style={{ background: `rgba(246,243,247,${0.55 * dim})`, borderRadius: 47 }} />
      </div>
      <Tap x={540} y={440 + 520} t={t} at={tTap} />
      {t >= tBoom ? (
        // re-review 30 Nov: only "Click charged" (2 words, readable in its 1.95 s), 92 px, opaque from its first frame
        <div style={{ position: "absolute", top: 600, left: 110, width: 860, borderRadius: 44, background: "#fff", padding: "50px 40px 56px", boxSizing: "border-box",
          boxShadow: "0 50px 120px rgba(20,20,50,.28)", display: "flex", flexDirection: "column", alignItems: "center", gap: 26, transform: `scale(${0.8 + 0.2 * boom})` }}>
          <div style={{ width: 170, height: 170, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", flex: "none",
            fontFamily: FONT, fontWeight: 900, fontSize: 120, color: "#FFFFFF", boxShadow: "0 0 50px rgba(255,61,139,.5)" }}>$</div>
          <div style={{ fontFamily: "Roboto, Arial, sans-serif", textAlign: "center", lineHeight: 1.1 }}>
            <div style={{ fontSize: 92, fontWeight: 700, color: "#202124", letterSpacing: -1 }}>Click charged</div>
          </div>
        </div>
      ) : null}
      </Fit>
    </LightStage>
  );
};

// ============ S4 "that actually shows you what they typed. It is the search terms report." (real Google Ads report) ============
const ReportScene: React.FC = () => {
  const t = useT();
  const s = sp(t, REPORT_A, { damping: 18, stiffness: 220, mass: 0.6 });
  const tTyped = at("typed.") - 0.03, tS = at("search", idx("the", idx("is"))) - 0.03;
  return (
    <LightStage a={REPORT_A} b={C5} breathe={0.02}>
      <Fit dy={-100} push={[REPORT_A, C5, 0.05]}>
      <div style={{ position: "absolute", top: 470, left: 50, opacity: Math.min(1, s * 2), transform: `translateY(${(1 - s) * 50}px)` }}>
        <SearchTermsReport w={980} rows={TERMS} titleMark={lerp(t, tS, tS + 0.3, 0, 1)}
          hi={(i) => (i === 0 ? lerp(t, tTyped, tTyped + 0.2, 0, 1) : 0)} />
      </div>
      </Fit>
    </LightStage>
  );
};

// ============ S5 "negative keywords: DIY, how to, and jobs," (rows with those words are excluded as he names them) ============
const NegScene: React.FC = () => {
  const t = useT();
  const tD = at("DIY,") - 0.03, tH = at("how", idx("DIY,")) - 0.03, tJ = at("jobs,") - 0.03;
  const kill = (i: number) => {
    const w = i === 2 ? tD : i === 0 || i === 4 ? tH : i === 3 ? tJ : 99;
    return lerp(t, w, w + 0.3, 0, 1);
  };
  return (
    <LightStage a={NEG_A} b={C6} breathe={0.02}>
      <Fit dy={-150}>
      <div style={{ position: "absolute", top: 520, left: 50 }}>
        <SearchTermsReport w={980} rows={TERMS} out={kill} />
      </div>
      </Fit>
    </LightStage>
  );
};

// ============ S6 "and your ad will stop being shown for these guys." (the same search, the ad is gone) ============
const StopScene: React.FC = () => {
  const t = useT();
  const tStop = at("stop") - 0.03;
  return (
    <LightStage a={C6} b={C7} breathe={0.02}>
      {/* review 30 Nov: 27.80-28.47 froze on "for these guys"; the line now carries those words as he says them */}
      <Fit dy={-150}>
      <div style={{ position: "absolute", top: 520, left: 50 }}>
        <GoogleResults w={980} h={900} query={QUERY} ad={AD} adGone={lerp(t, tStop, tStop + 0.45, 0, 1, easeInOut)} results={ORGANIC} />
      </div>
      </Fit>
    </LightStage>
  );
};

export const GoogleAdsClicks: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: CANVAS }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={CLICKS_A} b={CLICKS_B}><ClicksScene /></Scene>
      <Scene a={CLICKS_B} b={RESULTS_A}><SearchStill /></Scene>
      <Scene a={RESULTS_A} b={C3}><ResultsScene /></Scene>
      <Scene a={REPORT_A} b={C5}><ReportScene /></Scene>
      <Scene a={NEG_A} b={C6}><NegScene /></Scene>
      <Scene a={C6} b={C7}><StopScene /></Scene>
      <HouseCaptions2 W={W} chunks={CHUNKS} y={CAP_Y} theme={theme} hide={HIDE} size={58} xAt={xAt} />
      {/* voice: untouched except the APPROVED light EQ on the hook clip 0-3.40 s (Nick, 30 Nov 07:26 UTC), see the r5 plan */}
      <Audio src={staticFile("e31/r5/voice_hookeq_j.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/r5" />
    </AbsoluteFill>
  );
};

export const GA_TIMELINE = { C0, C1, C2, C3, C4, C5, C6, C7, END, CLICKS_A, RESULTS_A, REPORT_A, NEG_A, SHOW, HIDE, CHUNKS: CHUNKS.map((c) => ({ a: +c.a.toFixed(3), b: +c.b.toFixed(3), text: c.text, br: c.br })) };
