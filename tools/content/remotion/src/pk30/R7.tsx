// Batch 1 reel #7 - skit: marketer vs plumber (Nick plays both). Two takes from the same locked tripod are composited
// into one frame (left half = MARKETER clip, right half = PLUMBER clip, 40 px feathered seam at x 520 over the lamp, the
// plumber layer shifted 6/4 px with edge-replicated borders and gain-matched per frame) by
// tools/content/edit/skit_split_composite.py; the listener plays idle footage of the other role. Ending per Nick's note: the marketer points at the plumber during the last line, then "Yep, he is right." (he says "Yep": the word stops on a closed lip)
// Comic style: role label over the speaker's side while each talks, punch-in toward the speaker at each cut, prop cards
// in the top band (report, calls, lead price, quality, cancel, website, contract, the lesson). No grade, no sfx.
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./r7_words";
import { CHARCOAL, Captions, FPS, Move, PINK, buildChunks, clamp, focusTransform, sp, track, useT } from "../pk29/lib29";
import { Card, Chip, KeyIcon, LineStrike, Phone, useIn } from "./compB";

export const R7_SECONDS = 1306 / FPS; // 43.53 (pauses over 0.25 s tightened)
// speaker/footage cuts. Pauses tightened inside one take leave 1-2 frame skips (out 307, 521, 786, 1204): each gets a
// hard camera punch (PU) so it reads as a jump cut; PU 837 is a punch only. Captions split at cuts and punches alike.
const CUTF = [74, 152, 252, 392, 435, 506, 601, 677, 801, 946, 984, 1039, 1180, 1271];
const C = CUTF.map((f) => f / FPS);
const PU = [307, 521, 786, 837, 1204].map((f) => f / FPS); // 837: no skip, a punch on "but" (visual change after the long "Okay,")
const SPLITS = [...C, ...PU].sort((x, y) => x - y);
const at = (i: number) => WORDS[i].s;
const GREY = "rgba(20,20,20,.45)";
// speaker per segment (segments start at 0 and at each cut)
const WHO: ("M" | "P")[] = ["M", "P", "M", "P", "M", "M", "P", "P", "P", "M", "M", "M", "P", "P", "M"];
const segAt = (t: number) => { let k = 0; C.forEach((c, i) => { if (t >= c) k = i + 1; }); return k; };

const MX = 330, PX = 760, ZY = 900; // punch-in centres (marketer side, plumber side)
const CAM: Move[] = [
  { t: 0, z: 1.0, x: 540, y: 960, d: 0 }, // establishing: both on the couch
  { t: C[0], z: 1.25, x: PX, y: ZY, d: 0 },
  { t: C[1], z: 1.25, x: MX, y: ZY, d: 0 },
  { t: C[2], z: 1.22, x: PX, y: ZY, d: 0 },
  { t: PU[0], z: 1.36, x: PX, y: ZY, d: 0 }, // jump cut punch (CallsCard enters after it)
  { t: C[3], z: 1.0, x: 540, y: 960, d: 0 }, // "Okay, okay, okay, I got it." wide
  { t: C[4], z: 1.3, x: MX, y: ZY, d: 0 },
  { t: C[5], z: 1.18, x: PX, y: ZY, d: 0 },
  { t: PU[1], z: 1.32, x: PX, y: ZY, d: 0 }, // jump cut punch
  { t: C[6], z: 1.14, x: PX, y: ZY, d: 0 }, // framing change on the plumber-to-plumber cut
  { t: C[7], z: 1.08, x: 600, y: 940, d: 0 },
  { t: PU[2], z: 1.24, x: PX, y: ZY, d: 0 }, // jump cut punch
  { t: C[8], z: 1.16, x: MX, y: ZY, d: 0 },
  { t: PU[3], z: 1.32, x: MX, y: ZY, d: 0 }, // punch on "but are you sure"
  { t: C[9], z: 1.18, x: MX, y: ZY, d: 0 },
  { t: C[10], z: 1.3, x: MX, y: ZY, d: 0 },
  { t: C[11], z: 1.12, x: 620, y: 930, d: 0 }, // plumber to camera
  { t: at(134) - 0.05, z: 1.26, x: PX, y: ZY, d: 0 }, // punch on "guys" (lesson card follows at "never")
  { t: C[12], z: 1.0, x: 540, y: 960, d: 0 }, // wide: the marketer points while he finishes
  { t: PU[4], z: 1.1, x: 560, y: 940, d: 0 }, // jump cut punch (KEEP row enters after it)
  { t: C[13], z: 1.0, x: 540, y: 960, d: 0 },
  { t: C[13] + 0.25, z: 1.08, x: 480, y: 930, d: 0.55 }, // "Yep, he is right." after the label pop; lands 0.37 s before the end
];

const SPEC = [
  "*Buddy, you just got", "*40,000 *impressions.",
  "Oh, that's actually *cool.", "How many *calls", "did we *get?",
  "*Well, *impressions are", "something *similar", "to the *call.", "How many did *you *get?",
  "*Really?", "Because I only got like", "*two *calls,", "and *both *calls were", "from the *guys", "*similar to *you.",
  "*Okay, *okay, *okay,", "I *got *it.",
  "I'm gonna *buy you", "*new *leads,", "but it's gonna *cost you", "*50 *bucks.",
  "I *don't", "*think you", "quite *match the *quality", "you *described,",
  "so I'm *just *not", "gonna *continue", "*working with you.",
  "And I *also need you", "to *send me *back", "my *website", "so that I can have", "*full *control over it,", "*okay?",
  "*Okay,", "but are you *sure", "about *that?", "Because your", "*Google *profile",
  "and *website", "are *under *our *name,", "and you've *signed", "for a *12-month", "*contract.",
  "And this is *exactly,", "*guys,", "why you should", "*never *ever *ask", "for *anything *else", "rather than *call,",
  "and *always", "*keep *everything", "under your", "*full *ownership.",
  "*Yep, he is *right.",
];
const CHUNKS = buildChunks(WORDS, SPEC, SPLITS);
CHUNKS.forEach((c) => { const cut = SPLITS.find((x) => x > c.a && x <= WORDS[c.words[0].i].s); if (cut !== undefined) c.a = cut; });

const Cam: React.FC = () => {
  const t = useT();
  const v = track(CAM, t);
  const z = v.z, x = Math.max(540 / z, Math.min(1080 - 540 / z, v.x)), y = Math.max(960 / z, Math.min(1920 - 960 / z, v.y));
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: focusTransform(z, x, y, 540, 960) }}>
      <OffthreadVideo src={staticFile("e30/r7/cam.mp4")} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

// role label over the speaker's side; pops when the speaker changes, hard switch at the cut
const RoleLabel: React.FC = () => {
  const t = useT();
  const k = segAt(t);
  const who = WHO[k];
  let k0 = k; while (k0 > 0 && WHO[k0 - 1] === who) k0--;
  const a = k0 === 0 ? 0 : C[k0 - 1];
  const s = sp(t, a, { damping: 15, stiffness: 320, mass: 0.5 });
  const M = who === "M";
  return (
    <div style={{ position: "absolute", top: 500, left: M ? 120 : undefined, right: M ? undefined : 120, padding: "10px 30px", borderRadius: 16,
      background: M ? PINK : "white", color: M ? "white" : CHARCOAL, fontFamily: "Urbanist, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 4,
      boxShadow: "0 10px 30px rgba(0,0,0,.35)", transform: `scale(${0.6 + 0.4 * s}) rotate(${M ? -3 : 3}deg)`, opacity: Math.min(1, s * 2) }}>
      {M ? "MARKETER:" : "PLUMBER:"}
    </div>
  );
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 4, color: GREY }}>{children}</div>
);

// "Buddy, you just got 40,000 impressions." / "How many calls did we get?" / "impressions are something similar to the call"
const ReportCard: React.FC = () => {
  const a = at(0) - 0.05, b = C[2];
  const t = useT();
  const n = Math.round(40000 * interpolate(t, [at(4) - 0.1, at(4) + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) }));
  const callsT = at(12) - 0.04, callsIn = useIn(callsT);
  const simT = at(20) - 0.04, simIn = useIn(simT);
  return (
    <Card a={a} b={b} x={150} y={90} w={780} pad={28}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 10 }}>
        <span style={{ fontSize: 44, fontWeight: 800 }}>Impressions</span>
        <span style={{ fontSize: 64, fontWeight: 900, color: PINK, fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("en-US")}</span>
      </div>
      {t >= simT ? (
        <div style={{ textAlign: "center", fontSize: 56, fontWeight: 900, color: PINK, lineHeight: 1, margin: "2px 0", transform: `scale(${0.6 + 0.4 * simIn})`, opacity: simIn }}>&asymp;</div>
      ) : <div style={{ height: 4, marginTop: 10, background: "#F1F3F4", borderRadius: 4 }} />}
      {t >= callsT ? (
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 8, opacity: callsIn, transform: `translateY(${12 * (1 - callsIn)}px)` }}>
          <span style={{ fontSize: 44, fontWeight: 800 }}>Calls</span>
          <span style={{ fontSize: 64, fontWeight: 900, color: "rgba(20,20,20,.3)" }}>?</span>
        </div>
      ) : null}
    </Card>
  );
};

// "I only got like two calls, and both calls were from the guys similar to you."
const CallsCard: React.FC = () => {
  const a = at(35) + 0.05, b = C[3]; // after the PU[0] punch
  const t = useT();
  const tagT = at(43) - 0.04;
  const rows = [useIn(at(38) - 0.04), useIn(at(39) - 0.04)];
  const tag = useIn(tagT);
  return (
    <Card a={a} b={b} x={150} y={90} w={780} pad={28}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <Label>CALLS</Label><span style={{ fontSize: 64, fontWeight: 900, lineHeight: 1 }}>2</span>
      </div>
      {[0, 1].map((i) => t >= at(38 + i) - 0.04 ? (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10, padding: "10px 4px", borderTop: "2px solid #F1F3F4", opacity: rows[i], transform: `translateX(${24 * (1 - rows[i])}px)` }}>
          <Phone size={38} /><span style={{ fontSize: 40, fontWeight: 900 }}>Call {i + 1}</span>
          {t >= tagT ? <span style={{ marginLeft: "auto", padding: "6px 18px", borderRadius: 999, background: PINK, color: "white", fontSize: 30, fontWeight: 800,
            transform: `scale(${0.6 + 0.4 * tag})`, opacity: tag }}>the guys similar to you</span> : null}
        </div>
      ) : null)}
    </Card>
  );
};

// "I'm gonna buy you new leads, but it's gonna cost you 50 bucks."
const LeadCard: React.FC = () => {
  const a = at(57) - 0.05, b = C[5];
  const t = useT();
  const pT = at(64) - 0.04, p = useIn(pT);
  return (
    <Card a={a} b={b} x={190} y={110} w={700} pad={30}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 56, fontWeight: 900 }}>New leads</span>
        {t >= pT ? (
          <span style={{ padding: "8px 26px", borderRadius: 18, border: `5px solid ${PINK}`, color: PINK, fontWeight: 900, fontSize: 56,
            transform: `rotate(-6deg) scale(${1.5 - 0.5 * p})`, opacity: Math.min(1, p * 2) }}>50 bucks</span>
        ) : null}
      </div>
    </Card>
  );
};

// "I don't think you quite match the quality you described" (his words only: you, not a match, the quality you described)
const QualityCard: React.FC = () => {
  const a = at(69) - 0.05, b = C[6];
  const t = useT();
  const neT = at(71) - 0.04, ne = useIn(neT);
  const qT = at(73) - 0.04, q = useIn(qT);
  return (
    <Card a={a} b={b} x={130} y={100} w={820} pad={26}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ padding: "14px 26px", borderRadius: 20, background: "#F1F3F4", fontSize: 44, fontWeight: 900 }}>You</div>
        <div style={{ width: 70, textAlign: "center", fontSize: 72, fontWeight: 900, color: PINK, lineHeight: 1, opacity: t >= neT ? ne : 0,
          transform: `scale(${0.6 + 0.4 * ne})` }}>&ne;</div>
        <div style={{ flex: 1, padding: "14px 18px", borderRadius: 20, background: "#FDE7F0", opacity: t >= qT ? q : 0, transform: `translateX(${20 * (1 - q)}px)` }}>
          <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.15 }}>the quality <span style={{ color: PINK }}>you described</span></div>
        </div>
      </div>
    </Card>
  );
};

// "so I'm just not gonna continue working with you."
const CancelCard: React.FC = () => {
  const a = C[6] + 0.1, b = C[7];
  const t = useT();
  const offT = at(79) - 0.04; // "not gonna continue"
  const wT = at(82) - 0.04, wIn = useIn(wT); // "working with you"
  const off = interpolate(t, [offT, offT + 5 / FPS], [0, 1], clamp);
  return (
    <Card a={a} b={b} x={170} y={120} w={740} pad={30}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ minHeight: 110 }}>
          {t >= offT ? <div style={{ fontSize: 48, fontWeight: 900, color: PINK }}>not gonna continue</div> : null}
          {t >= wT ? <div style={{ fontSize: 36, fontWeight: 800, marginTop: 4, color: GREY, opacity: wIn }}>working with you</div> : null}
        </div>
        <div style={{ width: 150, height: 84, borderRadius: 999, background: off > 0.5 ? "#DFE1E5" : CHARCOAL, position: "relative" }}>
          <div style={{ position: "absolute", top: 8, left: 8 + 66 * (1 - off), width: 68, height: 68, borderRadius: 999, background: "white", boxShadow: "0 3px 8px rgba(0,0,0,.25)" }} />
        </div>
      </div>
    </Card>
  );
};

// "send me back my website so that I can have full control over it"
const WebsiteCard: React.FC = () => {
  const a = at(91) - 0.05, b = C[8];
  const t = useT();
  const moveT = at(93) - 0.04;
  const mv = interpolate(t, [moveT, moveT + 0.4], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const ctrlT = at(101) - 0.04, ctrl = useIn(ctrlT);
  return (
    <Card a={a} b={b} x={110} y={100} w={860} pad={26}>
      <div style={{ display: "flex", justifyContent: "space-between" }}><Label>AGENCY</Label><Label>YOU</Label></div>
      <div style={{ position: "relative", height: 96, marginTop: 10, borderRadius: 24, background: "#F1F3F4" }}>
        <div style={{ position: "absolute", top: 10, left: 10 + 400 * mv, width: 390, height: 76, borderRadius: 18, background: "white", boxShadow: "0 4px 12px rgba(0,0,0,.15)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 900 }}>My website</div>
      </div>
      {t >= ctrlT ? <div style={{ marginTop: 14, textAlign: "right" }}><Chip a={ctrlT + 0.02} size={36}>Full control</Chip></div> : null}
    </Card>
  );
};

// "your Google profile and website are under our name, and you've signed for a 12-month contract"
const ContractCard: React.FC = () => {
  const a = at(113) - 0.05, b = C[11];
  const t = useT();
  const r1 = useIn(at(115) - 0.04), r2 = useIn(at(118) - 0.04);
  const nameT = at(121) - 0.04, nm = useIn(nameT);
  const cT = at(128) - 0.04, cIn = useIn(cT);
  const Row: React.FC<{ s: number; on: boolean; label: string }> = ({ s, on, label }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 4px", borderTop: "2px solid #F1F3F4", opacity: s, transform: `translateX(${24 * (1 - s)}px)` }}>
      <KeyIcon size={40} /><span style={{ fontSize: 40, fontWeight: 900 }}>{label}</span>
      <span style={{ marginLeft: "auto", fontSize: 32, fontWeight: 800, padding: "6px 18px", borderRadius: 999, border: `3px solid ${PINK}`, color: PINK,
        transform: `scale(${0.6 + 0.4 * nm})`, opacity: on ? nm : 0 }}>our name</span>
    </div>
  );
  return (
    <Card a={a} b={b} x={110} y={80} w={860} pad={24}>
      <div style={{ marginTop: 6 }}>
        {t >= at(115) - 0.04 ? <Row s={r1} on={t >= nameT} label="Google profile" /> : null}
        {t >= at(118) - 0.04 ? <Row s={r2} on={t >= nameT} label="Website" /> : null}
      </div>
      {t >= cT ? (
        <div style={{ marginTop: 6, paddingTop: 10, borderTop: "2px dashed #DFE1E5", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: cIn, transform: `translateY(${12 * (1 - cIn)}px)` }}>
          <span style={{ fontSize: 40, fontWeight: 900 }}>Signed</span>
          <span style={{ fontSize: 44, fontWeight: 900, color: PINK }}>12-month contract</span>
        </div>
      ) : null}
    </Card>
  );
};

// "never ever ask for anything else rather than call, and always keep everything under your full ownership" (his words)
const LessonCard: React.FC = () => {
  const a = at(138) - 0.05, b = C[13];
  const t = useT();
  const elseT = at(142) - 0.04, els = useIn(elseT);
  const callT = at(146) - 0.04, call = useIn(callT);
  const ownT = at(150) - 0.04, own = useIn(ownT); // after the PU[4] punch
  return (
    <Card a={a} b={b} x={110} y={90} w={860} pad={26} dark>
      <div style={{ display: "flex", alignItems: "center", gap: 20, minHeight: 70 }}>
        <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: 3, color: "rgba(255,255,255,.6)" }}>ASK FOR</span>
        {t >= elseT ? <span style={{ position: "relative", fontSize: 46, fontWeight: 900, color: "rgba(255,255,255,.6)", opacity: els }}>anything else<LineStrike a={at(144) - 0.04} h={6} /></span> : null}
        {t >= callT ? <span style={{ fontSize: 56, fontWeight: 900, color: PINK, transform: `scale(${0.6 + 0.4 * call})`, opacity: call }}>call</span> : null}
      </div>
      {t >= ownT ? (
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: "2px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", gap: 20, opacity: own, transform: `translateY(${12 * (1 - own)}px)` }}>
          <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: 3, color: "rgba(255,255,255,.6)" }}>KEEP</span>
          <span style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.15 }}>everything under your <span style={{ color: PINK }}>full ownership</span></span>
        </div>
      ) : null}
    </Card>
  );
};

export const R7: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Cam />
    <ReportCard />
    <CallsCard />
    <LeadCard />
    <QualityCard />
    <CancelCard />
    <WebsiteCard />
    <ContractCard />
    <LessonCard />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 600px 170px at 540px 650px, rgba(0,0,0,.35), rgba(0,0,0,0))" }} />
    <RoleLabel />
    <Captions WORDS={WORDS} chunks={CHUNKS} layout={() => ({ y: 650, mode: "one" })} />
    <Audio src={staticFile("e30/r7/voice.wav")} />
  </AbsoluteFill>
);
