// Batch 1 reel #5 - Google Ads bad clicks (5 clips, cut with precise_cut.py --align, end held 0.6 s). Voice unprocessed
// (gain/limit after render), no grade. Clips 2-5 were filmed mirrored (front camera) and are flipped back in the proxy.
// Timeline: hook clip (his own visual hook) -> click card -> search bar typed as he speaks -> charged card -> search
// terms report -> negative keywords chips strike the bad rows -> leads vs lessons. Camera only moves when no graphic does.
import React from "react";
import { AbsoluteFill, Audio, Freeze, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "./r5_words";
import { CHARCOAL, Captions, FPS, Move, PINK, buildChunks, focusTransform, track, useT } from "../pk29/lib29";
import { Card, Chip, Cursor, LineStrike, Mag, Phone, SpokenText, useIn } from "./compB";

export const R5_SECONDS = 915 / FPS; // 30.5
// 30 Nov: every silence > 0.25 s tightened to 0.2 s (new jump cuts at 369 and 707), clip 2 starts after the phone swing
const CUTF = [101, 288, 369, 401, 467, 568, 624, 678, 707, 754, 830];
const FREEZE: [number, number, number] = [288, 292, 292]; // clip 3 opens on a phone swing under "Someone": hold its first steady frame
const C = CUTF.map((f) => f / FPS);
const at = (i: number) => WORDS[i].s;

const CAM: Move[] = [
  { t: 0, z: 1.0, x: 540, y: 960, d: 0 }, // hook clip: his own camera move
  { t: C[0], z: 1.0, x: 540, y: 960, d: 0 },
  { t: C[0] + 0.12, z: 1.1, x: 540, y: 930, d: 0.85 }, // "you must be wondering"
  { t: 5.44, z: 1.18, x: 540, y: 900, d: 0.7 }, // "Well, it's simply because" (lands 6.14, before the click card at 6.52)
  { t: C[1], z: 1.08, x: 540, y: 920, d: 0 }, // cut: punch
  { t: C[2], z: 1.0, x: 540, y: 960, d: 0 }, // jump cut: "clicks on your ad"
  { t: C[3], z: 1.16, x: 540, y: 900, d: 0 }, // "and boom!"
  { t: C[4], z: 1.0, x: 540, y: 960, d: 0 },
  { t: C[4] + 0.08, z: 1.1, x: 540, y: 930, d: 0.75 }, // "a page on Google Ads" (lands 16.40, card at 17.06)
  { t: C[5], z: 1.14, x: 540, y: 900, d: 0 }, // "It is the search terms report"
  { t: C[6], z: 1.04, x: 540, y: 940, d: 0 },
  { t: C[7], z: 1.12, x: 540, y: 910, d: 0 },
  { t: C[8], z: 1.2, x: 540, y: 890, d: 0 }, // jump cut: "how to"
  { t: C[9], z: 1.04, x: 540, y: 940, d: 0 },
  { t: C[10], z: 1.0, x: 540, y: 960, d: 0 },
  { t: 29.9, z: 1.08, x: 540, y: 930, d: 0.5 }, // natural end (after the Lessons strike)
];

const SPEC = [
  "*Plumbers,", "if you're still *paying", "for *Google *Ads,", "I have *terrible *news", "to tell you.", "Now you must be *wondering,",
  "*why did I say this?", "Well, it's simply because", "some of your *clicks", "will *never *call you,", "but you *still have to *pay", "for them.",
  "Someone *searching", "on *Google", "how to *fix a *leaking *faucet", "*clicks on your *ad,", "and *boom!", "You've just *paid", "for that *lead.",
  "But there is a *page", "on *Google *Ads", "that actually *shows you", "what they *typed.", "It is the", "*search *terms *report.",
  "Just add these", "*negative *keywords:", "*DIY,", "*how *to,", "and *jobs,", "and your ad will *stop", "being *shown", "for these *guys.",
  "*Only *pay", "for the *leads", "and *not for the *lessons.",
];
const CHUNKS = buildChunks(WORDS, SPEC, C);

const Cam: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const v = track(CAM, t);
  const z = v.z, x = Math.max(540 / z, Math.min(1080 - 540 / z, v.x)), y = Math.max(960 / z, Math.min(1920 - 960 / z, v.y));
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: focusTransform(z, x, y, 540, 960) }}>
      {f >= FREEZE[0] && f < FREEZE[1] ? (
        <Freeze frame={FREEZE[2]}><OffthreadVideo src={staticFile("e30/r5/cam.mp4")} muted style={{ width: 1080, height: 1920 }} /></Freeze>
      ) : <OffthreadVideo src={staticFile("e30/r5/cam.mp4")} muted style={{ width: 1080, height: 1920 }} />}
    </AbsoluteFill>
  );
};

// "some of your clicks will never call you, but you still have to pay for them"
const ClickCard: React.FC = () => {
  const a = at(32) - 0.06, b = C[1];
  const t = useT();
  const callIn = useIn(at(34)), payIn = useIn(at(42) - 0.1);
  const click = t >= a + 0.25 && t < a + 0.45 ? 0.86 : 1;
  return (
    <Card a={a} b={b} x={110} y={120} w={860}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 22, background: "#F1F3F4", transform: `scale(${click})` }}>
          <Cursor size={54} /><span style={{ fontWeight: 900, fontSize: 52 }}>Click</span>
        </div>
        <span style={{ fontWeight: 900, fontSize: 56, color: "rgba(20,20,20,.25)", opacity: callIn }}>&rarr;</span>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, opacity: callIn, transform: `translateX(${20 * (1 - callIn)}px)` }}>
          <Phone size={50} color="rgba(20,20,20,.35)" /><span style={{ fontWeight: 900, fontSize: 52, color: "rgba(20,20,20,.35)" }}>No call</span>
        </div>
      </div>
      <div style={{ marginTop: 22, height: 4, background: "rgba(20,20,20,.07)", borderRadius: 4 }} />
      <div style={{ marginTop: 20, fontWeight: 900, fontSize: 50, color: PINK, opacity: payIn, transform: `translateY(${14 * (1 - payIn)}px)` }}>You still pay</div>
    </Card>
  );
};

// "Someone searching on Google how to fix a leaking faucet clicks on your ad"
const SearchCard: React.FC = () => {
  const a = at(45) + 0.08, b = C[3];
  const t = useT();
  const q = WORDS.slice(49, 55).map((w) => ({ w: w.w.replace(/[,.]/g, ""), s: w.s }));
  const adIn = useIn(at(55) - 0.04);
  const clickT = at(57);
  const pressed = t >= clickT && t < clickT + 0.2;
  return (
    <Card a={a} b={b} x={90} y={110} w={900} pad={26}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 26px", borderRadius: 999, border: "2px solid #DFE1E5", fontSize: 44, fontWeight: 700, minHeight: 60 }}>
        <Mag size={44} /><SpokenText words={q} caret={t < at(55)} />
      </div>
      {t >= at(55) - 0.04 ? (
        <div style={{ position: "relative", marginTop: 22, padding: "18px 24px", borderRadius: 22, background: pressed ? "#FDE7F0" : "#F8F9FA", opacity: adIn,
          transform: `translateY(${18 * (1 - adIn)}px)` }}>
          <div style={{ fontSize: 44, fontWeight: 900, display: "flex", alignItems: "center" }}><span style={{ fontSize: 30, padding: "2px 10px", borderRadius: 8, border: `2px solid ${CHARCOAL}`, marginRight: 16 }}>Ad</span>Your ad</div>
          <div style={{ position: "absolute", right: 70, top: 58, transform: `scale(${pressed ? 0.85 : 1}) translateY(${30 * (1 - adIn)}px)` }}><Cursor size={70} /></div>
        </div>
      ) : null}
    </Card>
  );
};

// "and boom! You've just paid for that lead."
const ChargedCard: React.FC = () => {
  const a = at(60) - 0.04, b = C[4];
  const t = useT();
  const stamp = useIn(at(63) - 0.04);
  return (
    <Card a={a} b={b} x={140} y={130} w={800}>
      <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 4, color: "rgba(20,20,20,.5)" }}>AD CLICK</div>
      <div style={{ fontSize: 44, fontWeight: 900, marginTop: 6 }}>"how to fix a leaking faucet"</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 18, minHeight: 80 }}>
        {t >= at(63) - 0.04 ? (
          <span style={{ padding: "10px 26px", borderRadius: 16, border: `5px solid ${PINK}`, color: PINK, fontWeight: 900, fontSize: 52, letterSpacing: 3,
            transform: `rotate(-6deg) scale(${1.5 - 0.5 * stamp})`, opacity: Math.min(1, stamp * 2) }}>PAID</span>
        ) : null}
      </div>
    </Card>
  );
};

// search terms report: the one search he names, shown on "a page ... shows you what they typed", titled on "search terms
// report"; the negative keywords he lists pop in, "how to" lights up inside the search, and the row is struck on "stop"
const ReportCard: React.FC = () => {
  const a = at(75) - 0.05, b = C[10];
  const t = useT();
  const title = useIn(at(85) - 0.05);
  const negOn = at(91) - 0.08, stopT = at(102) - 0.05, hlT = at(94) - 0.04;
  const negIn = useIn(negOn);
  const rowIn = useIn(at(77));
  const hl = useIn(hlT);
  const off = t >= stopT;
  return (
    <Card a={a} b={b} x={90} y={96} w={900} pad={26}>
      <span style={{ position: "relative", fontSize: 40, fontWeight: 900 }}>
        Search terms
        <span style={{ position: "absolute", left: 0, bottom: -6, height: 6, borderRadius: 6, background: PINK, width: `${title * 100}%` }} />
      </span>
      {t >= at(77) ? (
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", borderRadius: 18, background: "#F8F9FA",
          opacity: rowIn * (off ? 0.45 : 1), transform: `translateX(${24 * (1 - rowIn)}px)` }}>
          <Mag size={38} />
          <span style={{ position: "relative", fontSize: 44, fontWeight: 900 }}>
            <span style={{ padding: "0 6px", borderRadius: 10, background: t >= hlT ? `rgba(255,61,139,${0.22 * hl})` : "transparent" }}>how to</span> fix a leaking faucet
            <LineStrike a={stopT} h={6} />
          </span>
        </div>
      ) : null}
      {t >= negOn ? (
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: "2px dashed #DFE1E5", display: "flex", alignItems: "center", flexWrap: "nowrap",
          opacity: negIn, transform: `translateY(${12 * (1 - negIn)}px)` }}>
          <span style={{ fontSize: 30, fontWeight: 800, color: "rgba(20,20,20,.55)", marginRight: 18 }}>Negative keywords</span>
          <Chip a={at(93)} size={32}>DIY</Chip>
          <Chip a={at(94)} size={32}>how to</Chip>
          <Chip a={at(97)} size={32}>jobs</Chip>
        </div>
      ) : null}
    </Card>
  );
};

// "Only pay for the leads and not for the lessons."
const LeadsCard: React.FC = () => {
  const a = at(112) - 0.06, b = R5_SECONDS + 1;
  const lessIn = useIn(at(117) - 0.05);
  const t = useT();
  return (
    <Card a={a} b={b} x={150} y={150} w={780} dark>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
        <span style={{ fontSize: 84, fontWeight: 900, color: PINK, letterSpacing: -2 }}>Leads</span>
        <span style={{ position: "relative", fontSize: 84, fontWeight: 900, letterSpacing: -2, color: "rgba(255,255,255,.75)", opacity: t >= at(117) - 0.05 ? lessIn : 0 }}>
          Lessons<LineStrike a={at(117) + 0.3} h={9} />
        </span>
      </div>
    </Card>
  );
};

export const R5: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Cam />
    <ClickCard />
    <SearchCard />
    <ChargedCard />
    <ReportCard />
    <LeadsCard />
    <Captions WORDS={WORDS} chunks={CHUNKS} layout={(t) => (t < C[0] ? { y: 590, mode: "one" } : t < at(29) - 0.04 ? { y: 440, mode: "one" } : { y: 1420, mode: "two" })} />
    <Audio src={staticFile("e30/r5/voice.wav")} />
  </AbsoluteFill>
);
