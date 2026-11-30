// Batch 1 reel #10 - who owns your website (1 clip, portrait, one static angle; cut with precise_cut.py --align, a repeated
// "if your agency holds your domain" restart dropped, first segment starts at the laptop lid close (his visual hook),
// end held 0.35 s). Voice unprocessed (gain/limit after render), no grade.
// Timeline: lid close + push -> domain held by the agency, leaves when you stop paying -> CHECK 1 -> domain lookup with
// the registrant row -> CHECK 2 + push on "scarier" -> admin logins (Google profile, website) -> NOT your website ->
// both in under 24 hours (ring) -> comment OWNER -> the checklist (the reel's own checks) -> push to the end.
// Cards live in the top band above his head; captions two-tier over his chest. Camera only moves when no graphic does.
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile } from "remotion";
import { WORDS } from "./r10_words";
import { CHARCOAL, Captions, FPS, Move, PINK, buildChunks, focusTransform, track, useT } from "../pk29/lib29";
import { Card, KeyIcon, Mag, Person, SweepRing, Typed, useIn } from "./compB";

export const R10_SECONDS = 1069 / FPS; // 35.633
// 30 Nov: every silence > 0.25 s tightened to 0.2 s (the lid-close hook beat kept), new jump cuts at 658, 710, 730, 1017
const CUTF = [79, 135, 224, 280, 346, 419, 525, 658, 710, 730, 755, 848, 894, 1017];
const C = CUTF.map((f) => f / FPS);
const at = (i: number) => WORDS[i].s;
const GREY = "rgba(20,20,20,.45)";

const CAM: Move[] = [
  { t: 0, z: 1.0, x: 540, y: 960, d: 0 }, // lid close, then the website card (no camera move in the hook)
  { t: C[0], z: 1.04, x: 540, y: 940, d: 0 },
  { t: C[1], z: 1.12, x: 540, y: 910, d: 0 }, // jump cut punch
  { t: C[2], z: 1.0, x: 540, y: 960, d: 0 }, // "Here's the first thing"
  { t: C[3], z: 1.08, x: 540, y: 930, d: 0 }, // lookup card
  { t: C[4], z: 1.14, x: 540, y: 910, d: 0 }, // jump cut punch
  { t: C[5], z: 1.0, x: 540, y: 960, d: 0 }, // "But unfortunately"
  { t: 16.45, z: 1.26, x: 540, y: 860, d: 0.7 }, // "much, much scarier" (CHECK 2 card gone at 16.35)
  { t: C[6], z: 1.04, x: 540, y: 940, d: 0 }, // "Ask the agency"
  { t: C[6] + 0.06, z: 1.12, x: 540, y: 910, d: 1.1 }, // lands 18.66, admin card at 18.94
  { t: C[7], z: 1.08, x: 540, y: 925, d: 0 }, // jump cut: "Because if you"
  { t: C[8], z: 1.16, x: 540, y: 900, d: 0 }, // jump cut: "it's not"
  { t: C[9], z: 1.06, x: 540, y: 935, d: 0 }, // jump cut: "your website"
  { t: C[10], z: 1.0, x: 540, y: 960, d: 0 }, // "And did you know"
  { t: C[10] + 0.06, z: 1.1, x: 540, y: 920, d: 0.9 }, // lands 26.13, both card at 26.38
  { t: C[11], z: 1.06, x: 540, y: 940, d: 0 }, // "Now if you comment"
  { t: C[12], z: 1.0, x: 540, y: 960, d: 0 }, // "I'll send you"
  { t: C[13], z: 1.08, x: 540, y: 930, d: 0 }, // jump cut: "as a plumber"
  { t: 34.3, z: 1.16, x: 540, y: 900, d: 1.0 }, // "business owner" (checklist gone at 34.2)
];

const SPEC = [
  "Do you *actually *own", "your *plumbing", "*website?",
  "If your *agency", "*holds your", "*domain,",
  "your *website can *go", "with *them", "the *moment you", "*stop *paying.",
  "Here's the *first *thing", "you should *check.",
  "*Look *up", "who your *domain", "is *registered to,",
  "and if it's", "in *their *name,", "that might be", "a *problem.",
  "But *unfortunately,", "the *second *thing", "for you to *check", "is *much, *much", "*scarier.",
  "*Ask the *agency", "who has the", "*admin *logins", "to your *Google *profile", "and to your *website.",
  "Because if you", "do *not *have *them,", "it's *not", "your *website.",
  "And did you *know", "that you can", "get *both", "in less than", "*24 *hours?",
  "Now if you *comment", "the word *OWNER,",
  "I'll *send you", "the *full *checklist", "on *everything", "you have to do", "to *secure your", "*website", "as a *plumber", "*business *owner.",
];
const CHUNKS = buildChunks(WORDS, SPEC, C);
// a chunk never starts before the cut it follows (frame-exact)
CHUNKS.forEach((c) => { const cut = C.find((x) => x > c.a && x <= WORDS[c.words[0].i].s); if (cut !== undefined) c.a = cut; });

const Cam: React.FC = () => {
  const t = useT();
  const v = track(CAM, t);
  const z = v.z, x = Math.max(540 / z, Math.min(1080 - 540 / z, v.x)), y = Math.max(960 / z, Math.min(1920 - 960 / z, v.y));
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: focusTransform(z, x, y, 540, 960) }}>
      <OffthreadVideo src={staticFile("e30/r10/cam.mp4")} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 4, color: GREY }}>{children}</div>
);

// "If your agency holds your domain, your website can go with them the moment you stop paying."
const DomainCard: React.FC = () => {
  const a = 0.85, b = C[2]; // in the hook, right after the lid closes (no camera move then)
  const t = useT();
  const ownT = at(3) - 0.04, own = useIn(ownT);
  const heldIn = useIn(at(10) - 0.04);
  const goT = at(16) - 0.04;
  const go = useIn(goT);
  const stopT = at(22) - 0.04, stopIn = useIn(stopT);
  const gone = t >= goT;
  const held = t >= at(10) - 0.04;
  return (
    <Card a={a} b={b} x={110} y={110} w={860} pad={28}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <Label>{t >= at(12) - 0.04 ? "YOUR DOMAIN" : "YOUR WEBSITE"}</Label>
        <span style={{ fontSize: 22, fontWeight: 700, color: "rgba(20,20,20,.35)" }}>example</span>
      </div>
      <div style={{ position: "relative", marginTop: 14, height: 96 }}>
        {gone ? <div style={{ position: "absolute", inset: 0, borderRadius: 26, border: "4px dashed #C9CCD1", opacity: go, display: "flex", alignItems: "center", padding: "0 26px",
          fontSize: 44, fontWeight: 800, color: "rgba(20,20,20,.3)" }}>go with them</div> : null}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 18, padding: "0 26px", borderRadius: 26, background: "#F1F3F4",
          transform: `translateX(${gone ? 980 * go : 0}px)`, opacity: gone ? 1 - go * 0.6 : 1 }}>
          <span style={{ fontSize: 50, fontWeight: 900 }}>yourplumbing.com</span>
          {held ? (
            <span style={{ marginLeft: "auto", padding: "8px 20px", borderRadius: 999, background: CHARCOAL, color: "white", fontSize: 30, fontWeight: 800,
              transform: `scale(${0.6 + 0.4 * heldIn})`, opacity: Math.min(1, heldIn * 2) }}>held by agency</span>
          ) : t >= ownT ? (
            <span style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 999, border: `4px solid ${PINK}`, color: PINK, fontSize: 32, fontWeight: 900,
              transform: `scale(${0.6 + 0.4 * own})`, opacity: Math.min(1, own * 2) }}>own it?</span>
          ) : null}
        </div>
      </div>
      {t >= stopT ? (
        <div style={{ marginTop: 18, display: "flex", justifyContent: "center", opacity: stopIn, transform: `translateY(${12 * (1 - stopIn)}px)` }}>
          <span style={{ padding: "8px 28px", borderRadius: 999, background: PINK, color: "white", fontSize: 40, fontWeight: 900 }}>you stop paying</span>
        </div>
      ) : null}
    </Card>
  );
};

const CheckCard: React.FC<{ a: number; b: number; n: number; word: string }> = ({ a, b, n, word }) => (
  <Card a={a} b={b} x={250} y={150} w={580} dark>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
      <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 6, color: "rgba(255,255,255,.7)" }}>{word}</span>
      <span style={{ width: 96, height: 96, borderRadius: 999, background: PINK, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 900 }}>{n}</span>
    </div>
  </Card>
);

// "Look up who your domain is registered to, and if it's in their name, that might be a problem."
const LookupCard: React.FC = () => {
  const a = C[3], b = C[5];
  const t = useT();
  const rowIn = useIn(at(37) - 0.04);
  const nameT = at(43) - 0.04;
  const nameIn = useIn(nameT);
  const probT = at(49) - 0.04;
  const prob = useIn(probT);
  return (
    <Card a={a} b={b} x={90} y={100} w={900} pad={26}>
      <Label>DOMAIN LOOKUP</Label>
      <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 18, padding: "16px 26px", borderRadius: 999, border: "2px solid #DFE1E5", fontSize: 44, fontWeight: 700 }}>
        <Mag size={42} /><Typed text="yourplumbing.com" a={at(31) + 0.02} dur={0.75} caret={t < at(37) - 0.04} />
      </div>
      {t >= at(37) - 0.04 ? (
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 8px 4px", borderTop: "2px solid #F1F3F4",
          opacity: rowIn, transform: `translateY(${14 * (1 - rowIn)}px)` }}>
          <span style={{ fontSize: 36, fontWeight: 800, color: GREY }}>Registrant</span>
          <span style={{ position: "relative", padding: "8px 22px", borderRadius: 16, fontSize: 42, fontWeight: 900,
            background: t >= nameT ? "#FDE7F0" : "#F1F3F4", color: t >= nameT ? CHARCOAL : "rgba(20,20,20,.3)",
            boxShadow: t >= probT ? `0 0 0 ${5 * prob}px ${PINK}` : "none" }}>
            {t >= nameT ? <span style={{ opacity: nameIn }}>Your agency</span> : "..."}
          </span>
        </div>
      ) : null}
    </Card>
  );
};

// "Ask the agency who has the admin logins to your Google profile and to your website. Because if you do not have them,
// it's not your website."
const AdminRow: React.FC<{ a: number; label: string; notT: number }> = ({ a, label, notT }) => {
  const t = useT();
  const s = useIn(a);
  const n = useIn(notT);
  if (t < a) return null;
  const not = t >= notT;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "12px 4px", borderTop: "2px solid #F1F3F4", opacity: s, transform: `translateX(${24 * (1 - s)}px)` }}>
      <KeyIcon size={44} />
      <span style={{ fontSize: 42, fontWeight: 900 }}>{label}</span>
      <span style={{ marginLeft: "auto", padding: "8px 20px", borderRadius: 999, fontSize: 32, fontWeight: 800,
        border: `3px solid ${not ? PINK : "#DFE1E5"}`, color: not ? PINK : GREY, transform: `scale(${not ? 0.85 + 0.15 * n : 1})` }}>{not ? "Not you" : "Who has it?"}</span>
    </div>
  );
};
const AdminCard: React.FC = () => {
  const a = at(69) - 0.05, b = C[10];
  const t = useT();
  const notT = at(83) - 0.04;
  const endT = at(86) - 0.04;
  const endIn = useIn(endT);
  const notPop = useIn(at(87) - 0.04);
  return (
    <Card a={a} b={b} x={90} y={96} w={900} pad={26}>
      <Label>ADMIN LOGINS</Label>
      <div style={{ marginTop: 8 }}>
        <AdminRow a={at(73) - 0.04} label="Google profile" notT={notT} />
        <AdminRow a={at(78) - 0.04} label="Website" notT={notT + 0.12} />
      </div>
      {t >= endT ? (
        <div style={{ marginTop: 8, paddingTop: 12, borderTop: "2px dashed #DFE1E5", textAlign: "center", fontSize: 56, fontWeight: 900, letterSpacing: -1,
          opacity: endIn, transform: `translateY(${12 * (1 - endIn)}px)` }}>
          {t >= at(87) - 0.04 ? <span style={{ display: "inline-block", color: PINK, marginRight: 16, transform: `scale(${0.6 + 0.4 * notPop})` }}>NOT</span> : null}
          your website
        </div>
      ) : null}
    </Card>
  );
};

// "And did you know that you can get both in less than 24 hours?"
const BothCard: React.FC = () => {
  const a = at(98) - 0.05, b = C[11];
  const t = useT();
  const ringT = at(102) - 0.04;
  const ringIn = useIn(ringT);
  return (
    <Card a={a} b={b} x={110} y={110} w={860} pad={28}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ flex: 1 }}>
          <Label>GET BOTH</Label>
          {["Domain", "Admin logins"].map((x, i) => (
            <div key={x} style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 14, fontSize: 42, fontWeight: 900 }}>
              {i ? <KeyIcon size={40} /> : <Mag size={40} color={CHARCOAL} />}{x}
            </div>
          ))}
        </div>
        <div style={{ opacity: t >= ringT ? ringIn : 0 }}>
          <SweepRing a={ringT} dur={0.55} size={230}>
            <span style={{ fontSize: 28, fontWeight: 800, color: GREY }}>less than</span>
            <span style={{ fontSize: 76, fontWeight: 900, lineHeight: 1 }}>24</span>
            <span style={{ fontSize: 30, fontWeight: 800, color: GREY }}>hours</span>
          </SweepRing>
        </div>
      </div>
    </Card>
  );
};

// "Now if you comment the word OWNER"
const CommentCard: React.FC = () => {
  const a = at(107) - 0.05, b = C[12]; // ends hard on the cut (no exit just after it)
  const t = useT();
  const typeT = at(110) - 0.08;
  const sent = t >= typeT + 0.24; // Post turns pink 6 frames before the cut, card steady until its exit
  return (
    <Card a={a} b={b} x={110} y={150} w={860} pad={24}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 76, height: 76, borderRadius: 999, background: "#F1F3F4", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <Person size={70} color="rgba(20,20,20,.3)" />
        </div>
        <div style={{ flex: 1, padding: "16px 26px", borderRadius: 999, border: "2px solid #DFE1E5", fontSize: 46, fontWeight: 900, minHeight: 56 }}>
          {t < typeT ? <span style={{ color: "rgba(20,20,20,.35)", fontWeight: 700 }}>Add a comment...</span> : <Typed text="OWNER" a={typeT} dur={0.22} />}
        </div>
        <span style={{ fontSize: 40, fontWeight: 900, color: sent ? PINK : "rgba(20,20,20,.25)" }}>Post</span>
      </div>
    </Card>
  );
};

// "I'll send you the full checklist on everything you have to do to secure your website" (rows = this reel's checks only)
const ROWS = ["Domain", "Google profile", "Website"]; // the reel's own checks, his words
const ChecklistCard: React.FC = () => {
  const a = at(115) - 0.05, b = 34.2;
  const RT = [at(116), at(118), at(124)].map((x) => x - 0.04); // "checklist", "everything", "secure"
  const ins = RT.map((x) => useIn(x));
  return (
    <Card a={a} b={b} x={110} y={100} w={860} pad={26}>
      <Label>FULL CHECKLIST</Label>
      {ROWS.map((r, i) => (
        <div key={r} style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 900, opacity: ins[i], transform: `translateX(${24 * (1 - ins[i])}px)` }}>
          <span style={{ width: 38, height: 38, borderRadius: 10, border: `4px solid ${PINK}`, flex: "none" }} />{r}
        </div>
      ))}
    </Card>
  );
};

export const R10: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Cam />
    <DomainCard />
    <CheckCard a={at(26) - 0.05} b={C[3]} n={1} word="CHECK" />
    <LookupCard />
    <CheckCard a={at(53) - 0.05} b={at(60) - 0.1} n={2} word="CHECK" />
    <AdminCard />
    <BothCard />
    <CommentCard />
    <ChecklistCard />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 560px 240px at 540px 1420px, rgba(0,0,0,.3), rgba(0,0,0,0))" }} />
    <Captions WORDS={WORDS} chunks={CHUNKS} layout={() => ({ y: 1420, mode: "two" })} />
    <Audio src={staticFile("e30/r10/voice.wav")} />
  </AbsoluteFill>
);
