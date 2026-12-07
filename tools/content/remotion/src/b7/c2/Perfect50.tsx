// "Perfect 5.0" (Contrarian 2, script card contra_perfect "Stop chasing a perfect 5.0"). 7 Dec 2026 fix of the delivered
// "Contrarian 2 - v3" (pk29/Contra2v2.tsx @ 22fb6b9), Nick's 7 Dec review + BRIEF2:
// 1. "between 4.2 and 4.5 stars" plays UNCUT: the last take of the line (src 321.67-329.83, the one he called good) is one
//    segment now; the old cut list removed 3 pauses inside it (one inside "4 | point 5"). Same for "And second of all, never
//    ever buy fake reviews just to cover it up" (3 cuts + 3 punch zooms inside the phrase removed). Cut: /tmp/claude-0/edit/b7/c2/cut.
// 2. "Real reviews with a few honest, prepared ones" canvas: words appear only as he says them, house pop, inside the same
//    white card as the score bars = ONE block (was a big grey-preview headline + a separate card).
// 3. House captions (one y for the whole reel: y 300, above his head; 0.6-10 s he holds the 5.0 / 4.2-4.5 notebook on his
//    chest, so a low caption would cover it), hidden while a text graphic tells the point (one attention block).
// 4. No music (there was none). House sfx: thump on "But.", pop on the 5.0 card, pop on rule 2, whoosh into the canvas.
// Camera: the old instant punch-ins at the removed cuts are gone (no fake cuts); only slow pushes and real cuts remain.
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX } from "./sfx";
import { CANVAS as CANVAS_BG, CHARCOAL, FONT, FPS, Glass, Move, PINK, Pin, StarRow, focusTransform, sp, track, useT } from "../../pk29/lib29";
import { SfxTrack } from "../../pk31/lib31";
import type { HChunk } from "../../house/Captions";
import { specChunks } from "../../house/chunks";
import { HouseCaptions2 } from "../../house/Captions2";

export const P50_FRAMES = 984; // 32.80 s: ends 0.13 s after "job." decays (same tail as the approved v3 end cut)
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;

// footage cuts (out_s of cut/edl.json)
const CUTS = [0.5667, 2.1, 10.2667, 12.0667, 15.4667, 18.6667, 21.7, 26.5667];
const CANVAS: [number, number] = [26.5667, 29.3833]; // covers him straightening up at the start of the last take
const BUT: [number, number] = [10.2667, 10.8667]; // full-frame "But." while he walks into frame (held to 10.87: he is settled and on the lens; review 7 Dec)
// J-cuts (review 7 Dec, eyes on the lens at every shot start): the AUDIO cuts stay between sentences (12.0667, 15.4667); the
// VIDEO of the previous shot runs on (his silent hold after the sentence) and the next shot starts once he is on the lens.
// Camera file e29/c2cam_p50j.mp4 = cut/cam.mp4 with out frames 308-559 rebuilt: src 12271-12334 | 13075-13175 + 8 held
// frames of 13175 (under the 5.0 card, with a slow push) | 13955-14033.
const VCUT1 = 12.4, VCUT2 = 16.0333;

const CAM: Move[] = [
  { t: 0, z: 1.08, x: 530, y: 920, d: 0 }, // opening zoom 1.08 (review 7 Dec: was 1.25)
  { t: 0, z: 1.0, x: 540, y: 960, d: 0.55, e: "out" },
  { t: 0.5667, z: 1.0, x: 540, y: 960, d: 0 }, // cut: notebook in
  { t: 0.62, z: 1.08, x: 540, y: 900, d: 1.2 }, // slow push, notebook stays in frame
  { t: 2.1, z: 1.12, x: 525, y: 880, d: 0 }, // cut: punch (a real cut)
  { t: 2.5, z: 1.0, x: 540, y: 960, d: 1.4, e: "out" },
  { t: 4.5, z: 1.1, x: 530, y: 900, d: 1.6 }, // slow push through "...between 4.2 and 4.5 stars" (one take, no cuts)
  { t: 10.2667, z: 1.0, x: 540, y: 960, d: 0 }, // cut under the But card
  { t: 10.75, z: 1.12, x: 530, y: 890, d: 0.9 }, // "the reason is very simple"
  { t: VCUT1, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 13.15, z: 1.15, x: 525, y: 880, d: 0.9 }, // "a perfect score"
  { t: 15.3, z: 1.19, x: 525, y: 875, d: 0.73 }, // slow push through the held tail frames (never frozen)
  { t: VCUT2, z: 1.12, x: 525, y: 880, d: 0 }, // "So what does..."
  { t: VCUT2 + 0.05, z: 1.0, x: 540, y: 960, d: 1.2, e: "out" },
  { t: 18.6667, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 20.05, z: 1.12, x: 530, y: 890, d: 0.8 }, // "do not panic"
  { t: 21.7, z: 1.0, x: 540, y: 960, d: 0 }, // cut between sentences
  { t: 22.9, z: 1.1, x: 530, y: 900, d: 1.6 }, // slow push "never ever buy fake reviews" (was 3 jump cuts + punches)
  { t: 25.1, z: 1.18, x: 525, y: 875, d: 1.2 }, // "just to cover it up"
  { t: 29.3833, z: 1.0, x: 540, y: 960, d: 0 }, // back from the canvas
  { t: 30.28, z: 1.13, x: 530, y: 900, d: 0.8 }, // "natural"
  { t: 31.88, z: 1.22, x: 525, y: 880, d: 1.3 }, // "wins you the job" -> natural end
];
const camAt = (t: number) => {
  const v = track(CAM, t);
  return { z: v.z, x: Math.max(540 / v.z, Math.min(1080 - 540 / v.z, v.x)), y: Math.max(960 / v.z, Math.min(1920 - 960 / v.z, v.y)) };
};

const SPEC = [
  "Flash news.", "Five stars", "can cost you *jobs now.", "A research center", "proved that", "customers are more likely",
  "to call plumbers", "who have ratings", "between *4.2", "and *4.5 +stars |", "over the ones", "that have *five stars.",
  "But", "the reason", "is very simple.", "Believe it or not,", "a *perfect score", "looks too good", "to be true.",
  "So what does", "this actually mean", "for your *Google profile?", "First of all,", "do not *panic", "over one bad review.",
  "And second of all,", "*never ever", "buy *fake reviews", "just to cover it up.",
  "Real reviews with a few", "honest, prepared ones",
  "make the business", "feel more *natural. |", "And *natural", "wins you the *job.",
];
const CAP_Y = 300;

const Cam: React.FC = () => {
  const t = useT();
  const c = camAt(t);
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: focusTransform(c.z, c.x, c.y, 540, 960) }}>
      <OffthreadVideo src={staticFile("e29/c2cam_p50j.mp4")} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

const ButPunch: React.FC = () => {
  const t = useT();
  if (t < BUT[0] || t >= BUT[1]) return null;
  const s = sp(t, BUT[0], { damping: 16, stiffness: 300, mass: 0.5 });
  return (
    <AbsoluteFill style={{ background: CHARCOAL, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 300, letterSpacing: -12, color: "white", transform: `scale(${0.86 + 0.14 * s})` }}>
        But<span style={{ color: PINK }}>.</span>
      </div>
    </AbsoluteFill>
  );
};

// Re-review 7 Dec (lip-sync at the J-cuts): both picture gaps are now under FULL-FRAME graphics, so his face never shows
// while the next sentence is already voiced. 1) "Believe it or not," on a charcoal card from the audio cut (12.07) until
// after "not," (the picture cut at 12.4 happens under it). 2) The 5.0 card is full-frame from "looks" to the picture cut 16.03.
const end = (w: string, from = 0) => W[idx(w, from)].e;
const BELIEVE: [number, number] = [CUTS[3], Math.round((end("not,") + 0.1) * FPS) / FPS];
const BelieveCard: React.FC = () => {
  const t = useT();
  const [a, b] = BELIEVE;
  if (t < a || t >= b) return null;
  const s = sp(t, a, { damping: 16, stiffness: 300, mass: 0.5 });
  const ws = W.slice(idx("Believe"), idx("not,") + 1);
  return (
    <AbsoluteFill style={{ background: CHARCOAL, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, letterSpacing: -5, lineHeight: 1.05, color: "white", textAlign: "center",
        transform: `scale(${0.9 + 0.1 * s})` }}>
        {ws.map((w, k) => (
          <React.Fragment key={k}>
            <span style={{ opacity: t >= w.s - 0.02 ? 1 : 0.18, color: w.w === "not," && t >= w.s - 0.02 ? PINK : "white" }}>{w.w.replace(",", "")}</span>
            {k === 1 ? <br /> : " "}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const PERFECT: [number, number] = [at("looks") - 0.03, VCUT2]; // ~1.85 s on screen, full-frame (re-review 7 Dec)
const PerfectCard: React.FC = () => {
  const [a, b] = PERFECT;
  const t = useT();
  if (t < a || t >= b) return null;
  const s = sp(t, a, { damping: 16, stiffness: 260, mass: 0.6 });
  const tr = at("true.");
  const p = Math.min(1, Math.max(0, (t - tr) / (6 / FPS)));
  const push = 1 + 0.12 * Math.min(1, (t - a) / (b - a)); // slow linear push: never frozen (0.04 tripped freezedetect)
  return (
    <AbsoluteFill style={{ background: CANVAS_BG }}>
      <div style={{ position: "absolute", left: 90, top: 760, width: 900, height: 400, background: "white", borderRadius: 44, boxSizing: "border-box",
        padding: "60px 64px", fontFamily: FONT, color: CHARCOAL, boxShadow: "0 30px 80px rgba(20,20,40,.16), 0 6px 16px rgba(20,20,40,.08)",
        transform: `translateY(${40 * (1 - s)}px) scale(${(0.94 + 0.06 * s) * push})`, opacity: Math.min(1, s * 2) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <span style={{ fontWeight: 900, fontSize: 180, letterSpacing: -7, lineHeight: 1 }}>5.0</span>
          <StarRow fill={5} size={92} empty="rgba(0,0,0,.12)" />
        </div>
        <div style={{ fontWeight: 700, fontSize: 52, color: "rgba(20,20,20,.55)", marginTop: 14 }}>Perfect score</div>
        {t >= tr ? (/* the pink strike stays until the card leaves (re-review 7 Dec) */
          <svg width={900} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <line x1={30} y1={290} x2={30 + 840 * p} y2={290 - 190 * p} stroke={PINK} strokeWidth={18} strokeLinecap="round" style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,.35))" }} />
          </svg>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const PROFILE: [number, number] = [at("mean") - 0.04, 18.6667]; // from "mean for your Google profile?": 1.73 s (review 7 Dec: was 1.48 s)
const ProfileCard: React.FC = () => (
  <Glass a={PROFILE[0]} b={PROFILE[1]} x={140} y={150} w={800} light>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <Pin size={84} />
      <div>
        <div style={{ fontWeight: 900, fontSize: 52, letterSpacing: -1.5 }}>Your Google profile</div>
        <div style={{ marginTop: 6 }}><StarRow fill={4.5} size={42} empty="rgba(0,0,0,.12)" /></div>
      </div>
    </div>
  </Glass>
);

const RULES: [number, number] = [at("First") - 0.04, CANVAS[0]];
const Rules: React.FC = () => {
  const t = useT();
  const [a, b] = RULES;
  const t2 = at("second"), nev = at("never");
  if (t < a || t >= b) return null;
  const item = (n: number, on: number, active: boolean, text: React.ReactNode) => {
    const s = sp(t, on, { damping: 18, stiffness: 260, mass: 0.6 });
    if (t < on) return null;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: n === 2 ? 18 : 0, opacity: (active ? 1 : 0.45) * Math.min(1, s * 2),
        transform: `translateY(${16 * (1 - s)}px)`, filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8}px)` }}>
        <span style={{ width: 70, height: 70, borderRadius: 99, background: active ? PINK : "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 40, flex: "0 0 auto" }}>{n}</span>
        <span style={{ fontWeight: 800, fontSize: 54, letterSpacing: -1 }}>{text}</span>
      </div>
    );
  };
  const nevPulse = t >= nev ? 1 + 0.08 * Math.sin(Math.min(1, (t - nev) / 0.3) * Math.PI) : 1;
  return (
    <Glass a={a} b={b} x={70} y={90} w={940}>
      {item(1, a, t < t2, "Don't panic over one bad review")}
      {item(2, t2, t >= t2, <><span style={{ color: PINK, display: "inline-block", transform: `scale(${nevPulse})` }}>Never</span> buy fake reviews</>)}
    </Glass>
  );
};

/** ONE block: a white card with the spoken line on top (house caption style, light theme: each word appears when he says it,
 *  current word pink with the pop) and the review-score bars under it; the 1-2 star bars turn pink on "honest". */
const CANVAS_CHUNKS: HChunk[] = (() => {
  const r = idx("Real"), h = idx("honest,"), o = idx("ones", idx("prepared"));
  const mk = (from: number, to: number, a: number, b: number): HChunk => ({ a, b, text: W.slice(from, to + 1).map((w) => w.w).join(" "),
    words: Array.from({ length: to - from + 1 }, (_, k) => ({ i: from + k, key: W[from + k].w === "honest," })) });
  return [mk(r, h - 1, CANVAS[0], W[h].s), mk(h, o, W[h].s, CANVAS[1])];
})();
const CanvasCard: React.FC = () => {
  const t = useT();
  if (t < CANVAS[0] || t >= CANVAS[1]) return null;
  const a = CANVAS[0];
  const rows = [0.86, 0.34, 0.12, 0.05, 0.08];
  const hon = at("honest,");
  const s = sp(t, a, { damping: 18, stiffness: 220, mass: 0.6 });
  return (
    <AbsoluteFill style={{ background: CANVAS_BG }}>
      <div style={{ position: "absolute", left: 90, top: 740, width: 900, height: 440, background: "white", borderRadius: 44, boxSizing: "border-box",
        boxShadow: "0 30px 80px rgba(20,20,40,.16), 0 6px 16px rgba(20,20,40,.08)", fontFamily: FONT, transform: `translateY(${30 * (1 - s)}px) scale(${1 + 0.1 * Math.min(1, (t - a) / (CANVAS[1] - a))})` }}>{/* slow linear push: the card never sits frozen (0.035 tripped freezedetect once the captions left the card) */}
        <div style={{ position: "absolute", left: 60, right: 60, top: 81 }}>
          {rows.map((r, i) => {
            const star = 5 - i;
            const g = sp(t, a + 0.08 + i * 0.07, { damping: 20, stiffness: 200, mass: 0.6 });
            const lit = star <= 2 && t >= hon;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: i ? 22 : 0 }}>
                <span style={{ width: 40, fontWeight: 900, fontSize: 48, color: CHARCOAL }}>{star}</span>
                <div style={{ flex: 1, height: 38, borderRadius: 19, background: "rgba(20,20,20,.08)", overflow: "hidden" }}>
                  <div style={{ width: `${r * 100 * g}%`, height: "100%", borderRadius: 19, background: lit ? PINK : "#FFB400" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// one attention block: captions hide while a text graphic tells the point
// FLASH NEWS pill dropped (review 7 Dec: 0.57 s, too small to read): the caption carries "Flash news." (0.06-0.57, at a hard cut)
const HIDE: [number, number][] = [BUT, BELIEVE, PERFECT, PROFILE, RULES, CANVAS]; // "But" is carried by the card
const CHUNKS = specChunks(W, SPEC, { cuts: [...CUTS, BUT[1], BELIEVE[1], VCUT2, PERFECT[0], PERFECT[1], PROFILE[0], PROFILE[1], RULES[0], CANVAS[1]], mergeChars: 28, lineChars: 26, minDur: 0.8 }); // top line: no IG buttons up here

export const Perfect50: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Cam />
    <ButPunch />
    <BelieveCard />
    <PerfectCard />
    <ProfileCard />
    <Rules />
    <CanvasCard />
    <HouseCaptions2 W={W} chunks={CHUNKS} y={CAP_Y} theme="dark" hide={HIDE} size={62} x0={90} x1={990} />
    {/* the canvas card's spoken line uses the SAME caption position as the rest of the reel (re-review 7 Dec: one y only) */}
    <HouseCaptions2 W={W} chunks={CANVAS_CHUNKS} y={CAP_Y} theme="light" hide={[[0, CANVAS[0]], [CANVAS[1], 99]]} size={62} x0={90} x1={990} />
    <Audio src={staticFile("e29/c2voice_p50.wav")} />
    <SfxTrack rows={SFX} dir="sfx33/c2" />
  </AbsoluteFill>
);

export const P50_TIMELINE = { CUTS, CANVAS, BUT, BELIEVE, PERFECT, PROFILE, RULES, HIDE, CHUNKS: CHUNKS.map((c) => ({ a: +c.a.toFixed(3), b: +c.b.toFixed(3), text: c.text, br: c.br })) };
