// Contrarian 2 v2 - "Five stars can cost you jobs" (redo after Nick's 29 Nov review). Cut: precise_cut.py --align
// (15 segments, hidden triple restart removed, end held 0.5 s). Camera is the mirrored-back phone clip. Timeline: pk29/README.md.
// Spoken fact "4.2-4.5 stars": Spiegel Research Center + PowerReviews 2015 study (purchase likelihood peaks at 4.2-4.5; later Spiegel work says 4.0-4.7).
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./c2_words";
import { CHARCOAL, CanvasCut, Captions, FONT, FPS, Glass, Move, PINK, Pin, StarRow, Strike, buildChunks, clamp, easeOut, focusTransform, sp, track, useT } from "./lib29";

// 30 Nov fix render (Contrarian 2 v3 delivery) used lib29 as of c190a93 (the look of the approved master); later lib29 caption commits change the caption fit slightly.
export const C2V2_SECONDS = 950 / FPS; // 31.667: ends 0.13 s after "job." decays (31.53; mouth closed 31.57); was 964 (0.6 s silent stare, caption gone for the last 4 frames) - Nick 30 Nov "slightly better cut at the end"
const CANVAS: [number, number] = [25.4333, 28.25]; // covers him straightening up at the start of the last take

const CAM: Move[] = [
  { t: 0, z: 1.25, x: 520, y: 900, d: 0 },
  { t: 0, z: 1.06, x: 530, y: 930, d: 0.55, e: "out" }, // frame 1 eases out
  { t: 0.5667, z: 1.0, x: 540, y: 960, d: 0 }, // cut: notebook in
  { t: 0.62, z: 1.08, x: 540, y: 900, d: 1.2 }, // slow push, notebook stays in frame
  { t: 2.1, z: 1.12, x: 525, y: 880, d: 0 }, // cut: punch
  { t: 2.5, z: 1.0, x: 540, y: 960, d: 1.4, e: "out" }, // pull out (research card already landed)
  { t: 4.5, z: 1.14, x: 525, y: 880, d: 1.0 }, // "more likely to call plumbers"
  { t: 7.0, z: 1.0, x: 540, y: 960, d: 0 }, // cuts carry the motion while the scale graphic plays
  { t: 7.4, z: 1.1, x: 530, y: 900, d: 0 },
  { t: 8.0667, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 9.6667, z: 1.0, x: 540, y: 960, d: 0 }, // he walks in on "But": the ButPunch card covers 9.6667-9.9333, then him, wide
  { t: 10.15, z: 1.12, x: 530, y: 890, d: 0.9 }, // then push in: "the reason is very simple"
  { t: 11.4667, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 12.55, z: 1.15, x: 525, y: 880, d: 0.9 }, // "a perfect score"
  { t: 14.8667, z: 1.12, x: 525, y: 880, d: 0 }, // "So what does this..."
  { t: 14.92, z: 1.0, x: 540, y: 960, d: 1.2, e: "out" },
  { t: 18.0667, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 19.45, z: 1.12, x: 530, y: 890, d: 0.8 }, // "do not panic"
  { t: 21.1, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 21.9667, z: 1.12, x: 530, y: 890, d: 0 }, // hard punches on the jump cuts
  { t: 22.7, z: 1.0, x: 540, y: 960, d: 0 },
  { t: 23.2333, z: 1.12, x: 530, y: 890, d: 0 },
  { t: 24.0, z: 1.2, x: 525, y: 870, d: 1.0 }, // slow push "just to cover it up" (no graphic moves 24.0-25.0)
  { t: 28.25, z: 1.0, x: 540, y: 960, d: 0 }, // back from the canvas
  { t: 29.15, z: 1.13, x: 530, y: 900, d: 0.8 }, // "natural"
  { t: 30.75, z: 1.22, x: 525, y: 880, d: 1.3 }, // "wins you the job" -> natural end
];
const camAt = (t: number) => {
  const v = track(CAM, t);
  return { z: v.z, x: Math.max(540 / v.z, Math.min(1080 - 540 / v.z, v.x)), y: Math.max(960 / v.z, Math.min(1920 - 960 / v.z, v.y)) };
};

const SPEC = [
  "*Flash *news.", "*Five *stars", "can cost you *jobs *now.", "A *research *center", "*proved that", "customers are *more *likely",
  "to call *plumbers", "who have *ratings", "*between", "*4.2", "and *4.5 stars", "over the ones", "that have *five *stars.",
  "But the *reason", "is very *simple.", "Believe it or not,", "a *perfect *score", "looks *too *good", "to be *true.",
  "So what does", "this *actually mean", "for your *Google *profile?", "*First of all,", "do not *panic", "over *one *bad review.",
  "And *second of all,", "*never", "*ever", "buy *fake *reviews", "just to *cover it up.",
  "Real reviews with a few honest, prepared ones",
  "make the *business", "feel more *natural.", "And *natural", "*wins you", "the *job.",
];
const CUTS = [17, 63, 210, 222, 242, 290, 344, 446, 542, 633, 659, 681, 697, 763].map((f) => f / FPS); // from C2F/edl.json
const CHUNKS = buildChunks(WORDS, SPEC, [...CUTS, 9.9333].sort((a, b) => a - b));
const at = (w: string, from = 0) => WORDS[WORDS.findIndex((x, k) => k >= from && x.w === w)].s;
const idx = (w: string, from = 0) => WORDS.findIndex((x, k) => k >= from && x.w === w);

const Cam: React.FC = () => {
  const t = useT();
  const c = camAt(t);
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: focusTransform(c.z, c.x, c.y, 540, 960) }}>
      <OffthreadVideo src={staticFile("e29/c2cam.mp4")} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 5, color: "rgba(255,255,255,.6)", textTransform: "uppercase" }}>{children}</div>
);

const FlashPill: React.FC = () => {
  const t = useT();
  if (t >= 0.5667) return null;
  const s = 1; // static: the camera eases in 0-0.55, so the pill does not animate in (camera or graphic, never both)
  const dot = 0.35 + 0.65 * Math.abs(Math.cos(t * Math.PI * 2.2));
  return (
    <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${-30 * (1 - s)}px)`, opacity: Math.min(1, s * 2),
      filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(24,24,22,.86)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 999,
        padding: "16px 34px", fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 4, color: "white", boxShadow: "0 18px 50px rgba(0,0,0,.35)" }}>
        <span style={{ width: 20, height: 20, borderRadius: 99, background: PINK, opacity: dot, boxShadow: `0 0 18px ${PINK}` }} />FLASH NEWS
      </div>
    </div>
  );
};

// "But": full-frame punch word while he is still walking into frame (9.6667-9.9333, measured on the frames).
const BUT: [number, number] = [9.6667, 9.9333];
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

const PerfectCard: React.FC = () => {
  const a = at("looks") - 0.03, b = 14.8667;
  const t = useT();
  return (
    <>
      <Glass a={a} b={b} x={190} y={140} w={700} light>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <span style={{ fontWeight: 900, fontSize: 104, letterSpacing: -4 }}>5.0</span>
          <StarRow fill={5} size={64} empty="rgba(0,0,0,.12)" />
        </div>
        <div style={{ fontWeight: 700, fontSize: 32, color: "rgba(20,20,20,.55)", marginTop: 2 }}>Perfect score</div>
      </Glass>
      {t >= at("true.") ? <Strike a={at("true.")} b={b - 3 / FPS} x1={210} y1={300} x2={870} y2={220} /> : null}
    </>
  );
};

const ProfileCard: React.FC = () => {
  const a = at("Google") - 0.04, b = 18.0667;
  return (
    <Glass a={a} b={b} x={140} y={150} w={800} light>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <Pin size={84} />
        <div>
          <div style={{ fontWeight: 900, fontSize: 52, letterSpacing: -1.5 }}>Your Google profile</div>
          <div style={{ marginTop: 6 }}><StarRow fill={4.5} size={42} empty="rgba(0,0,0,.12)" /></div>
        </div>
      </div>
    </Glass>
  );
};

/** Two rules list at the top: item 1 lights on "First", item 2 on "second"; the active one is full, the other dims. */
const Rules: React.FC = () => {
  const t = useT();
  const a = at("First") - 0.04, b = 25.4333;
  const t2 = at("second");
  const nev = at("never");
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

/** Light canvas: a review-score breakdown like the one on a real profile (no invented numbers). */
const Breakdown: React.FC = () => {
  const t = useT();
  const a = CANVAS[0] + 0.12;
  const rows = [0.86, 0.34, 0.12, 0.05, 0.08];
  const hon = at("honest,");
  return (
    <div style={{ position: "absolute", left: 100, top: 980, width: 880, background: "white", borderRadius: 40, padding: "44px 52px", boxSizing: "border-box",
      boxShadow: "0 30px 80px rgba(20,20,40,.16), 0 6px 16px rgba(20,20,40,.08)", fontFamily: FONT, transform: `translateY(${40 * (1 - sp(t, a))}px)`, opacity: Math.min(1, sp(t, a) * 2) }}>
      {rows.map((r, i) => {
        const star = 5 - i;
        const g = sp(t, a + 0.08 + i * 0.07, { damping: 20, stiffness: 200, mass: 0.6 });
        const low = star <= 2;
        const lit = low && t >= hon;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: i ? 18 : 0 }}>
            <span style={{ width: 40, fontWeight: 900, fontSize: 48, color: CHARCOAL }}>{star}</span>
            <div style={{ flex: 1, height: 34, borderRadius: 17, background: "rgba(20,20,20,.08)", overflow: "hidden" }}>
              <div style={{ width: `${r * 100 * g}%`, height: "100%", borderRadius: 17, background: lit ? PINK : "#FFB400" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};


export const Contra2v2: React.FC = () => {
  const rFrom = idx("Real"), rTo = idx("ones", idx("prepared"));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Cam />
      <FlashPill />
      <ButPunch />
      <PerfectCard />
      <ProfileCard />
      <Rules />
      <CanvasCut a={CANVAS[0]} b={CANVAS[1]} WORDS={WORDS} from={rFrom} to={rTo} keyWords={["honest"]}>
        <Breakdown />
      </CanvasCut>
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(t) => {
        if (t >= CANVAS[0] && t < CANVAS[1]) return null;
        if (t >= BUT[0] && t < BUT[1]) return null; // the punch word carries "But"
        if (t >= 0.5667 && t < 9.6667) return { y: 300, mode: "one" }; // notebook on his chest: captions go above his head
        return { y: 1290, mode: "two" };
      }} />
      <Audio src={staticFile("e29/c2voice.wav")} />
    </AbsoluteFill>
  );
};
