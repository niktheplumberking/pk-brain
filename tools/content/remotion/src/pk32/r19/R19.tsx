// Batch 2 reel #19 "Tip 2: the 3 Google reviews every plumber needs" (TIP), v1. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Visual idea (plans/2026-12-05-batch2-ideas.md #19): three review cards land one by one (town / job / photo of finished work),
// come back once more as the "ask for" checklist, then fly onto a homepage reviews section. Signature component (this reel
// only): the review-card stack that ends on a homepage.
// Beats (every time from WORDS + the footage cut list, never typed seconds):
//   S0 face hook, 3 small review cards land in the wall space above his head on "three reviews", drop away on "not just any";
//   S1 what the homeowner searches: Google search + local result whose review snippet matches the query (town, then issue);
//   S2 white flash into the dark stack: 3 numbered slots, a virtual camera travels slot to slot; card 1 TOWN, card 2 JOB,
//      slot 3 stays a "?" ("most plumbers completely forget");
//   S3 face: slot 3 sits on his chest and fills into the review WITH A PHOTO ("just like one right here");
//   S4 face "So next time you ask for a customer review," (captions);
//   S5 dark stack again: each card lights as he names town / job / photo;
//   S6 the cards fly onto a homepage reviews section ("put the best ones on your homepage").
// Business, reviewers and town (Katy, TX) are illustrative, not a real client. Photo: Higgsfield image (object only, no person).
// Voice untouched (loudness.sh after render). Music + 3 sfx from Epidemic via Higgsfield (sfx.ts).
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "./words";
import { SFX, MUSIC } from "./sfx";
import { Cam, Chunk, FONT, FPS, FlashDip, GFONT, HAND, Scene, Shot, SfxTrack, Stars, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";
import { BrowserWindow, Typed } from "../../pk31/ui31b";
import { interpolate } from "remotion";

const CAM = "e32/r19/cam.mp4";
const F = (f: number) => f / FPS;
// footage cuts of the re-cut (frames): 76, 126, 230, 278, 376, 489, 592, 663, 717, 771 (834 = last voice frame)
const CJ = F(76), C1 = F(126), C2 = F(230), C3 = F(489), C4 = F(592), C5 = F(663), C6 = F(771);
export const R19_FRAMES = 846; // 28.2 s: the homepage holds 0.4 s past the last word (music loop ends on 28.08)
const END = R19_FRAMES / FPS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03; // elements land 1 frame before the word

// ---------------------------------------------------------------- camera (face measured with Haar: x 540-560, box top ~650)
const SHOTS: Shot[] = [
  { a: 0, b: CJ, z: 1.0, x: 540, y: 960 }, // he steps back from the lens on "Every plumber": no zoom on the opening
  { a: CJ, b: C1, z: 1.1, x: 552, y: 873 }, // jump cut hidden by a 10% scale jump (N21)
  { a: C3, b: C4, z: 1.0, x: 540, y: 960 }, // the photo card sits on his chest
  { a: C4, b: C5, z: 1.08, x: 552, y: 889 },
];
const SHOW: [number, number][] = [[0, C1], [C4, C5]]; // captions only on the full face shots

// ---------------------------------------------------------------- captions (one line, one y, one change per word)
// The shirt is dark grey and the background bright, so the pk31 charcoal "spoken" state does not read here: upcoming words are
// white 50% with a dark ring, the spoken word turns solid white (keywords pink), same ring. One change per word, 2-frame cut.
const CAP_Y = 1350, CAP_SIZE = 84;
const SPEC = [
  "Every plumber needs", "these *three *reviews", "on their *Google,", "and no, not", "just any reviews.",
  "Because the", "next homeowner", "is looking", "for their", "town and", "their issue.",
  "The first", "one names", "your town,", "the second", "one names", "a job", "you've done,", "like a", "water heater", "repair, and",
  "the third", "one is", "the one", "that most", "of the", "plumbers", "completely", "forget.",
  "It's a", "review with", "a photo", "of the", "finished job,", "just like", "one right", "here.",
  "So next time", "you ask for", "a *customer *review,",
  "make sure", "that you", "ask for", "the town,", "for the", "job, and", "for the", "photo.",
  "And then", "just put", "the best", "ones on", "your homepage.",
];
const CHUNKS: Chunk[] = buildChunks31(WORDS, SPEC, SHOW);
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const Captions: React.FC = () => {
  const t = useT();
  const c = CHUNKS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const op = interpolate(t, [c.a, c.a + 2 / FPS, c.b - 2 / FPS, c.b], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: CAP_Y, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
      fontFamily: FONT, fontWeight: 800, fontSize: CAP_SIZE, letterSpacing: -1.6, lineHeight: 1.1, whiteSpace: "nowrap", opacity: op }}>
      {c.words.map((w) => {
        const spoken = t >= WORDS[w.i].s;
        return (
          <span key={w.i} style={{ margin: `0 ${CAP_SIZE * 0.12}px`, color: spoken ? (w.key ? PINK : "#FFFFFF") : "rgba(255,255,255,.5)",
            textShadow: `${ring(3.5, spoken ? CHARCOAL : "rgba(20,20,20,.45)")}, 0 6px 16px rgba(0,0,0,.45)` }}>{WORDS[w.i].w}</span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the review card (Google Maps review layout, generic people)
type Rev = { letter: string; color: string; name: string; when: string; text: React.ReactNode; tag: string; photo?: boolean };
const REVS: Rev[] = [
  { letter: "S", color: "#0F9D58", name: "Sarah M.", when: "2 weeks ago", tag: "TOWN", text: null },
  { letter: "D", color: "#4285F4", name: "David R.", when: "1 month ago", tag: "JOB", text: null },
  { letter: "J", color: "#DB4437", name: "Jessica T.", when: "a week ago", tag: "PHOTO", text: null, photo: true },
];
/** pink highlight behind words inside a review: white on pink (brand rule), fades in over 4 frames from `a` */
const Hi: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => {
  const t = useT();
  const p = t < a ? 0 : lerp(t, a, a + 4 / FPS, 0, 1);
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 0.14em", margin: "0 -0.04em", borderRadius: "0.18em",
      background: `rgba(255,61,139,${p})`, color: p > 0.5 ? "#FFFFFF" : "#202124", fontWeight: p > 0.5 ? 600 : 400 }}>{children}</span>
  );
};
const ReviewCard: React.FC<{ r: Rev; w: number; text: React.ReactNode; tagAt?: number; photoAt?: number; photoH?: number; glow?: number; empty?: boolean; minH?: number }> =
  ({ r, w, text, tagAt, photoAt, photoH = 240, glow = 0, empty, minH }) => {
    const t = useT();
    const k = w / 900;
    const tagS = tagAt === undefined ? 0 : sp(t, tagAt, { damping: 12, stiffness: 260, mass: 0.5 });
    const ph = photoAt === undefined ? 0 : sp(t, photoAt, { damping: 16, stiffness: 220, mass: 0.6 });
    const flash = photoAt === undefined || t < photoAt ? 0 : lerp(t, photoAt, photoAt + 0.25, 1, 0);
    return (
      <div style={{ width: w, boxSizing: "border-box", padding: `${34 * k}px ${40 * k}px ${36 * k}px`, background: "#FFFFFF", borderRadius: 36 * k, fontFamily: GFONT,
        boxShadow: `0 30px 70px rgba(0,0,0,.35), 0 0 0 ${6 * k * glow}px ${PINK}, 0 0 ${60 * glow}px rgba(255,61,139,${0.55 * glow})`, position: "relative", opacity: empty ? 0 : 1, minHeight: minH }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 * k }}>
          <span style={{ width: 84 * k, height: 84 * k, borderRadius: 99, background: r.color, color: "white", fontSize: 42 * k, fontWeight: 500,
            display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{r.letter}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 40 * k, fontWeight: 500, color: "#202124" }}>{r.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 * k, marginTop: 4 * k }}>
              <Stars size={34 * k} /><span style={{ fontSize: 30 * k, color: "#70757A" }}>{r.when}</span>
            </div>
          </div>
          {tagAt !== undefined && t >= tagAt ? (
            <span style={{ padding: `${10 * k}px ${24 * k}px`, borderRadius: 99, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 800,
              fontSize: 36 * k, letterSpacing: 1.5, transform: `scale(${0.6 + 0.4 * tagS}) rotate(${(1 - tagS) * -8}deg)`, opacity: Math.min(1, tagS * 2) }}>{r.tag}</span>
          ) : null}
        </div>
        <div style={{ marginTop: 22 * k, fontSize: 44 * k, lineHeight: 1.32, color: "#202124" }}>{text}</div>
        {r.photo ? (
          <div style={{ marginTop: 22 * k, height: photoH * k, borderRadius: 20 * k, overflow: "hidden", position: "relative",
            background: photoAt !== undefined && t >= photoAt ? "#ddd" : "repeating-linear-gradient(135deg, #F1F3F4 0 18px, #E8EAED 18px 36px)" }}>
            {photoAt !== undefined && t >= photoAt ? (
              <div style={{ position: "absolute", inset: 0, transformOrigin: "52% 14%", transform: `scale(${1.4 - 0.12 * ph})`, opacity: Math.min(1, ph * 2) }}>
                <Img src={staticFile("e32/r19/water_heater.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
              </div>
            ) : null}
            {flash > 0 ? <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} /> : null}
          </div>
        ) : null}
      </div>
    );
  };
const T1 = (a?: number) => <>Best plumber in <Hi a={a ?? 1e9}>Katy</Hi>. Showed up in under an hour.</>;
const T2 = (a?: number) => <>Fixed our <Hi a={a ?? 1e9}>water heater</Hi> the same day. Fair price.</>;
const T3 = (a?: number) => <>Super clean install. <Hi a={a ?? 1e9}>Look at this!</Hi></>;

/** dashed empty slot with a handwritten number or "?" */
const Slot: React.FC<{ w: number; h: number; label: string; children?: React.ReactNode; shake?: number }> = ({ w, h, label, children, shake = 0 }) => {
  const t = useT();
  const dx = shake ? Math.sin(t * 60) * 10 * shake : 0;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", borderRadius: 36, border: "5px dashed rgba(255,255,255,.38)", background: "rgba(255,255,255,.04)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `translateX(${dx}px)` }}>
      <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: label === "?" ? 220 : 160, lineHeight: 0.9, color: PINK, textShadow: "0 0 30px rgba(255,61,139,.45)" }}>{label}</div>
      {children}
    </div>
  );
};

// ============ S0 hook: three small review cards land above his head ============
const MiniCard: React.FC<{ a: number; rot: number; gone: number; dim: number; i: number }> = ({ a, rot, gone, dim, i }) => {
  const t = useT();
  const s = sp(t, a, { damping: 13, stiffness: 240, mass: 0.55 });
  if (t < a) return null;
  const g = t < gone ? 0 : lerp(t, gone, gone + 0.3, 0, 1, easeInOut);
  const d = t < dim ? 0 : lerp(t, dim, dim + 0.15, 0, 1);
  return (
    <div style={{ width: 280, height: 190, borderRadius: 26, background: "white", padding: "22px 24px", boxSizing: "border-box",
      boxShadow: "0 24px 50px rgba(0,0,0,.30)", transform: `translateY(${(1 - s) * -70 + g * 60}px) rotate(${rot + (1 - s) * rot * 2 + g * rot * 3}deg) scale(${(0.8 + 0.2 * s) * (1 - 0.15 * g)})`,
      opacity: Math.min(1, s * 2) * (1 - g), filter: `grayscale(${d})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ width: 46, height: 46, borderRadius: 99, background: ["#0F9D58", "#4285F4", "#DB4437"][i], flex: "none" }} />
        <span style={{ height: 16, width: 120, borderRadius: 8, background: "#DADCE0" }} />
      </div>
      <div style={{ marginTop: 16, opacity: 1 - 0.5 * d }}><Stars size={36} /></div>
      <div style={{ marginTop: 14, height: 14, width: 220, borderRadius: 7, background: "#E8EAED" }} />
      <div style={{ marginTop: 10, height: 14, width: 150, borderRadius: 7, background: "#E8EAED" }} />
    </div>
  );
};
const HookCards: React.FC = () => {
  const a = on("three"), gone = on("reviews.", idx("any")), dim = on("not");
  return (
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 34 }}>
      <MiniCard i={0} a={a} rot={-5} gone={gone} dim={dim} />
      <MiniCard i={1} a={a + 0.12} rot={0} gone={gone + 0.05} dim={dim} />
      <MiniCard i={2} a={a + 0.24} rot={5} gone={gone + 0.1} dim={dim} />
    </div>
  );
};

// ============ S1 what the homeowner searches (Google mobile results, generic business) ============
const GGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.9 6.6-9.5 6.6-16.2z" />
    <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z" />
    <path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.8-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2.2 20.4 2.2 24s.8 7 2.3 10l7.3-5.7z" />
    <path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-8.9 12.2-8.9z" /></svg>
);
const Pin: React.FC<{ x: number; y: number; big?: boolean }> = ({ x, y, big }) => (
  <svg width={big ? 56 : 40} height={big ? 70 : 50} viewBox="0 0 24 30" style={{ position: "absolute", left: x, top: y }}>
    <path d="M12 29s9-9.6 9-16.5A9 9 0 0 0 3 12.5C3 19.4 12 29 12 29z" fill="#EA4335" stroke="#B31412" strokeWidth={1} /><circle cx={12} cy={12.5} r={3.4} fill="#7A0C0C" /></svg>
);
const Search: React.FC = () => {
  const t = useT();
  const q1 = "water heater repair ", q2 = "katy tx";
  const tType = C1 + 0.03, tTown = on("town", idx("their")), tIssue = on("issue.");
  const settle = lerp(t, C1, C1 + 0.35, 0, 1);
  const n1 = Math.min(q1.length, Math.max(0, Math.floor(((t - tType) / 0.6) * (q1.length + q2.length))));
  const n2 = Math.max(0, Math.min(q2.length, Math.floor(((t - tType) / 0.6) * (q1.length + q2.length)) - q1.length));
  const card = sp(t, C1, { damping: 18, stiffness: 200, mass: 0.6 }); // result card on the cut frame (a scene never opens empty)
  const kin = (a: number) => ({ opacity: t < a ? 0 : Math.min(1, lerp(t, a, a + 0.12, 0, 1)), transform: `translateY(${16 * (1 - lerp(t, a, a + 0.25, 0, 1))}px)`, display: "inline-block" });
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", fontFamily: GFONT }}>
      <AbsoluteFill style={{ transform: `scale(${lerp(t, C1, C2, 1.04, 1.0, easeInOut)})`, transformOrigin: "50% 30%" }}>
        {/* search pill */}
        <div style={{ position: "absolute", top: 210, left: 50, width: 980, height: 128, borderRadius: 64, background: "white", boxShadow: "0 6px 24px rgba(32,33,36,.18)",
          display: "flex", alignItems: "center", gap: 26, padding: "0 40px", boxSizing: "border-box", transform: `translateY(${30 * (1 - settle)}px)`, fontSize: 50, color: "#202124" }}>
          <GGlyph size={58} />
          <span style={{ whiteSpace: "nowrap" }}>
            {t < tIssue ? q1.slice(0, n1) : <Hi a={tIssue}>water heater</Hi>}{t < tIssue ? null : " repair "}
            {n2 > 0 ? (t < tTown ? q2.slice(0, n2) : <Hi a={tTown}>katy tx</Hi>) : null}
            {t < tType + 0.8 ? <span style={{ display: "inline-block", width: 4, height: 54, background: "#1A73E8", marginLeft: 4, verticalAlign: "-8px", opacity: Math.floor(t * 4) % 2 ? 0.2 : 1 }} /> : null}
          </span>
        </div>
        <div style={{ position: "absolute", top: 380, left: 70, display: "flex", gap: 54, fontSize: 36, color: "#5f6368" }}>
          <span style={{ color: "#1A73E8", borderBottom: "5px solid #1A73E8", paddingBottom: 12 }}>All</span><span>Maps</span><span>Images</span><span>Videos</span><span>News</span>
        </div>
        <div style={{ position: "absolute", top: 452, left: 0, right: 0, height: 2, background: "#EBEBEB" }} />
        {/* local result */}
        <div style={{ position: "absolute", top: 500, left: 50, width: 980, borderRadius: 30, background: "white", boxShadow: "0 2px 14px rgba(32,33,36,.14)", overflow: "hidden",
          opacity: 1, transform: `translateY(${50 * (1 - card)}px)` }}>
          <div style={{ padding: "30px 40px 10px", fontSize: 44, color: "#202124" }}>Places</div>
          <div style={{ height: 300, position: "relative", background: "#E8EEF2", overflow: "hidden" }}>
            <svg width={980} height={300} style={{ position: "absolute", inset: 0 }}>
              <rect x={0} y={0} width={980} height={300} fill="#EAF1F0" />
              <path d="M0 150 C200 120 380 190 560 140 S860 90 980 120" stroke="#FFFFFF" strokeWidth={18} fill="none" />
              <path d="M300 0 L360 230" stroke="#FFFFFF" strokeWidth={14} />
              <path d="M720 0 L650 230" stroke="#FFFFFF" strokeWidth={10} />
              <path d="M0 60 L980 40" stroke="#FFF6D5" strokeWidth={12} />
              <rect x={60} y={170} width={160} height={60} rx={8} fill="#D5E8D4" /><rect x={800} y={150} width={140} height={70} rx={8} fill="#D5E8D4" />
            </svg>
            <Pin x={430} y={90} big /><Pin x={250} y={140} /><Pin x={760} y={100} />
          </div>
          <div style={{ padding: "30px 40px 40px" }}>
            <div style={{ fontSize: 54, color: "#1A0DAB" }}>Your Plumbing Co.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12, fontSize: 38, color: "#5f6368" }}>
              <span style={{ color: "#202124" }}>4.9</span><Stars size={38} /><span>(128) · Plumber</span>
            </div>
            <div style={{ fontSize: 38, color: "#5f6368", marginTop: 8 }}>Katy, TX · Open 24 hours</div>
            {/* review snippet: Google shows a review line that matches the search words */}
            <div style={{ display: "flex", gap: 18, marginTop: 30, fontSize: 48, lineHeight: 1.35, color: "#3c4043" }}>
              <svg width={44} height={44} viewBox="0 0 24 24" style={{ flex: "none", marginTop: 4 }}><path d="M4 4h16v12H8l-4 4z" fill="none" stroke="#70757A" strokeWidth={2} strokeLinejoin="round" /></svg>
              <span>“Fixed our <Hi a={tIssue}><b>water heater</b></Hi> in <Hi a={tTown}><b>Katy</b></Hi> the same day.”</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
      {/* his words, the two things the homeowner looks for */}
      <div style={{ position: "absolute", top: 1320, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: CHARCOAL }}>
        <span style={kin(tTown)}>their <span style={{ color: PINK }}>town</span></span>
        <span style={{ ...kin(tIssue), marginLeft: 30 }}>+ their <span style={{ color: PINK }}>issue</span></span>
      </div>
    </AbsoluteFill>
  );
};

// ============ S2 the stack: 3 slots, a virtual camera travels slot to slot ============
const CW = 900, CX = 90, SLOT_Y = [400, 750, 1100], SLOT_H = 310;
const land = (t: number, a: number) => {
  const s = sp(t, a, { damping: 14, stiffness: 210, mass: 0.6 });
  return { s, style: { opacity: t < a ? 0 : Math.min(1, s * 2.2), transform: `translateY(${(1 - s) * -160}px) rotate(${(1 - s) * -7}deg) scale(${0.92 + 0.08 * s})` } as React.CSSProperties };
};
/** headline above the stack: his rule for the active slot, cut in on its word */
const StackHead: React.FC<{ n: string; text: React.ReactNode; a: number }> = ({ n, text, a }) => {
  const t = useT();
  const p = lerp(t, a, a + 0.3, 0, 1);
  return (
    <div style={{ position: "absolute", top: 190, left: 40, right: 40, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 88, letterSpacing: -3,
      color: "#FFFFFF", lineHeight: 1.05, opacity: Math.min(1, p * 2), transform: `translateY(${18 * (1 - p)}px)` }}>
      <span style={{ color: PINK, marginRight: 22 }}>{n}.</span>{text}
    </div>
  );
};
const Stack: React.FC = () => {
  const t = useT();
  const t1 = on("first"), t2 = on("second"), t3 = on("third"), tMost = on("most"), tForget = on("forget.");
  // the virtual camera drifts toward the active slot (M8I continuous canvas, calm: max 1.06x)
  const fy = t < t2 ? SLOT_Y[0] + SLOT_H / 2 : t < t3 ? lerp(t, t2, t2 + 0.5, SLOT_Y[0] + SLOT_H / 2, SLOT_Y[1] + SLOT_H / 2, easeInOut)
    : lerp(t, t3, t3 + 0.5, SLOT_Y[1] + SLOT_H / 2, SLOT_Y[2] + SLOT_H / 2, easeInOut);
  const z = lerp(t, C2, C3, 1.0, 1.06, easeInOut);
  const l1 = land(t, t1), l2 = land(t, t2);
  const shake = t >= tForget ? Math.max(0, 1 - (t - tForget) / 0.35) : 0;
  const noteOn = t >= tMost ? lerp(t, tMost, tMost + 0.3, 0, 1) : 0;
  const glow3 = t >= t3 ? lerp(t, t3, t3 + 0.3, 0, 1) : 0;
  return (
    <BrandDark>
      {t < t2 ? <StackHead n="1" a={C2} text={<>names your <span style={{ color: PINK }}>town</span></>} />
        : t < t3 ? <StackHead n="2" a={t2} text={<>names the <span style={{ color: PINK }}>job</span></>} />
        : <StackHead n="3" a={t3} text={<>the one most <span style={{ color: PINK }}>forget</span></>} />}
      <AbsoluteFill style={{ transformOrigin: `50% ${fy}px`, transform: `scale(${z})` }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: CX, top: SLOT_Y[i], filter: i === 2 && glow3 ? `drop-shadow(0 0 ${24 * glow3}px rgba(255,61,139,.6))` : undefined }}>
            <Slot w={CW} h={SLOT_H} label={i === 2 ? "?" : String(i + 1)} shake={i === 2 ? shake : 0}>
              {i === 2 ? <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 64, color: "#FFFFFF", marginTop: -10, opacity: noteOn,
                transform: `rotate(-2deg) translateY(${(1 - noteOn) * 14}px)` }}>most plumbers forget this one</div> : null}
            </Slot>
          </div>
        ))}
        <div style={{ position: "absolute", left: CX, top: SLOT_Y[0], ...l1.style }}>
          <ReviewCard r={REVS[0]} w={CW} minH={SLOT_H} text={T1(on("town,"))} tagAt={on("town,")} />
        </div>
        <div style={{ position: "absolute", left: CX, top: SLOT_Y[1], ...l2.style }}>
          <ReviewCard r={REVS[1]} w={CW} minH={SLOT_H} text={T2(on("water"))} tagAt={on("job")} />
        </div>
      </AbsoluteFill>
    </BrandDark>
  );
};

// ============ S3 the third review lands on his chest: the one with the photo ============
const CHEST = { x: 150, y: 940, w: 750 };
const ChestCard: React.FC = () => {
  const t = useT();
  const tRev = on("review", idx("It's")), tPhoto = on("photo", idx("It's")), tRight = on("right");
  const s = sp(t, tRev, { damping: 15, stiffness: 230, mass: 0.6 });
  const pop = t < tRight ? 0 : Math.sin(Math.min(1, (t - tRight) / 0.35) * Math.PI);
  const filled = t >= tRev;
  return (
    <div style={{ position: "absolute", left: CHEST.x, top: CHEST.y, width: CHEST.w, transformOrigin: "50% 30%", transform: `scale(${1 + 0.05 * pop})` }}>
      {!filled ? (
        <div style={{ height: 470, borderRadius: 34, border: "5px dashed rgba(255,255,255,.85)", background: "rgba(20,20,20,.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 200, color: PINK, textShadow: "0 0 30px rgba(255,61,139,.5)" }}>?</span>
        </div>
      ) : (
        <div style={{ transform: `translateY(${(1 - s) * 70}px) scale(${0.94 + 0.06 * s})`, opacity: Math.min(1, s * 2.2) }}>
          <ReviewCard r={REVS[2]} w={CHEST.w} text={T3(tRight)} tagAt={tPhoto} photoAt={tPhoto} photoH={330} />
        </div>
      )}
    </div>
  );
};

// ============ S5 the stack comes back: each card lights as he names it ============
const STACK2 = { y: [260, 600, 940], w: 840, x: 120 };
const AskStack: React.FC = () => {
  const t = useT();
  const a = [on("town,", idx("ask", idx("sure"))), on("job,", idx("sure")), on("photo.", idx("sure"))];
  const lit = (i: number) => {
    if (t < a[i]) return 0;
    const next = i < 2 ? a[i + 1] : 1e9;
    return t < next ? lerp(t, a[i], a[i] + 0.15, 0, 1) : Math.max(0.0, lerp(t, next, next + 0.2, 1, 0));
  };
  const z = lerp(t, C5, C6, 1.0, 1.04, easeInOut);
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 45%" }}>
        {[0, 1, 2].map((i) => {
          const g = lit(i);
          const done = t >= a[i];
          return (
            <div key={i} style={{ position: "absolute", left: STACK2.x, top: STACK2.y[i], transformOrigin: "50% 50%",
              transform: `scale(${(done ? 1 : 0.97) + 0.05 * g})`, opacity: done ? 1 : 0.88, zIndex: g > 0 ? 2 : 1 }}>
              <ReviewCard r={REVS[i]} w={STACK2.w} text={[T1, T2, T3][i](done ? a[i] : undefined)} tagAt={a[i]} glow={g}
                photoAt={i === 2 ? C5 - 1 : undefined} photoH={260} minH={i < 2 ? 300 : undefined} />
            </div>
          );
        })}
      </AbsoluteFill>
    </BrandDark>
  );
};

// ============ S6 the cards fly onto a homepage reviews section ============
const PAGE = { x: 70, y: 330, w: 940 };
const SLOTS_PAGE = [{ x: 30 }, { x: 325 }, { x: 620 }]; // inside the page, each 280 wide, top 660 in page coordinates
const Homepage: React.FC = () => {
  const t = useT();
  const tFly = on("best"), tHome = on("homepage.");
  const k = PAGE.w / 920;
  return (
    <AbsoluteFill style={{ background: "#F3F3F3" }}>
      <AbsoluteFill style={{ transform: `scale(${lerp(t, C6, END, 1.0, 1.05, easeInOut)})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: PAGE.x, top: PAGE.y, transform: `translateY(${40 * (1 - lerp(t, C6, C6 + 0.35, 0, 1))}px)` }}>
          <BrowserWindow w={PAGE.w} url="yourplumbing.com" tab="Your Plumbing Co. | Katy, TX" pageH={880}>
            <div style={{ position: "absolute", inset: 0, background: "#FFFFFF" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: PAGE.w, height: 500, overflow: "hidden" }}>
                <Img src={staticFile("e32/r19/hero_van.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(20,20,20,.82) 0%, rgba(20,20,20,.35) 70%, rgba(20,20,20,.1) 100%)" }} />
                <div style={{ position: "absolute", left: 50, top: 120, fontFamily: FONT, color: "white" }}>
                  <div style={{ fontWeight: 800, fontSize: 70, letterSpacing: -2, lineHeight: 1.02 }}>Katy’s 24/7<br />plumber</div>
                  <div style={{ marginTop: 30, display: "inline-block", padding: "18px 38px", borderRadius: 99, background: PINK, fontWeight: 800, fontSize: 34 }}>Call now</div>
                </div>
              </div>
              <div style={{ position: "absolute", left: 40, top: 545, fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: -1, color: CHARCOAL }}>What Katy homeowners say</div>
              {SLOTS_PAGE.map((s, i) => (
                <div key={i} style={{ position: "absolute", left: s.x * k, top: 640, width: 280, height: 190, borderRadius: 18, border: "3px dashed #DADCE0", boxSizing: "border-box",
                  opacity: lerp(t, tFly + i * 0.1 + 0.45, tFly + i * 0.1 + 0.6, 1, 0) }} />
              ))}
            </div>
          </BrowserWindow>
        </div>
        {/* the three cards: start as the stack (centre), fly into the reviews row on "the best ones" */}
        {[0, 1, 2].map((i) => {
          const a = tFly + i * 0.1;
          const p = lerp(t, a, a + 0.5, 0, 1, easeInOut);
          const fromX = 120, fromY = 300 + i * 260, fromS = 0.93;
          const toX = PAGE.x + SLOTS_PAGE[i].x * k, toY = PAGE.y + (64 + 84) * k + 640, toS = 280 / 840;
          const x = fromX + (toX - fromX) * p, y = fromY + (toY - fromY) * p - Math.sin(p * Math.PI) * 120, s = fromS + (toS - fromS) * p;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, transformOrigin: "0 0", transform: `scale(${s}) rotate(${Math.sin(p * Math.PI) * (i - 1) * 6}deg)`,
              zIndex: 3 - i }}>
              <ReviewCard r={REVS[i]} w={840} text={[T1, T2, T3][i](0)} tagAt={0} photoAt={i === 2 ? 0 : undefined} photoH={i === 2 ? 200 : 200} />
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: CHARCOAL,
        opacity: t < tHome ? 0 : lerp(t, tHome, tHome + 0.12, 0, 1), transform: `translateY(${16 * (1 - lerp(t, tHome, tHome + 0.25, 0, 1))}px)` }}>
        on your <span style={{ color: PINK }}>homepage</span>
      </div>
    </AbsoluteFill>
  );
};

export const R19: React.FC = () => {
  const t = useT();
  const faceOn = (t >= 0 && t < C1) || (t >= C3 && t < C5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={0} b={C1}><HookCards /></Scene>
      <Scene a={C1} b={C2}><Search /></Scene>
      <Scene a={C2} b={C3}><Stack /></Scene>
      <Scene a={C3} b={C4}><ChestCard /></Scene>
      <Scene a={C5} b={C6}><AskStack /></Scene>
      <Scene a={C6} b={END}><Homepage /></Scene>
      <FlashDip at={C2} />
      <Captions />
      <Audio src={staticFile("e32/r19/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx32/r19" />
      <EnvSfx rows={MUSIC} dir="sfx32/r19" />
    </AbsoluteFill>
  );
};
export const R19_TIMELINE = { CJ, C1, C2, C3, C4, C5, C6, END, SHOW, CHUNKS: chunkReport(WORDS, CHUNKS) };
