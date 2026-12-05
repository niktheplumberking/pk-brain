// Batch 2 reel #19 "Tip 2: the 3 Google reviews every plumber needs" (TIP), v2. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// v3 (5 Dec): client name, logo, address bar and reviewer surnames masked (house rule: no names). v2 = reviewer fixes on v1: REAL public Google reviews of Plumbing By Paul (a site we built), landed on the REAL Paul homepage
// (captured with Playwright from plumbing-by-paul.vercel.app, 5 Dec 2026); captions word by word at one y (1350) through ALL
// scenes; effects 8-12 dB under the voice; underline/colour emphasis instead of pink boxes; one canvas per graphic chapter with
// camera moves; no made-up names, listing, domain or AI images.
// Reviews (Google Maps, Plumbing By Paul, read 5 Dec 2026; text copied exactly, long ones clamped the way Maps clamps them):
//   TOWN  Luke Utting (11 months ago): names St. Petersburg.   JOB  Patty Przywara (4 months ago): replaced hot water heater.
//   PHOTO Doriana Atchley (Edited a month ago, Local Guide): welding + water tank, her 2 real photos.
// Beats (from WORDS + footage cut list):
//   S0 face hook: the three real cards fan in above his head on "three reviews", leave on "not";
//   S1+S2 one light canvas: "your listing" Google result (Paul's real name/rating, snippet = Luke's real words), headline
//      "their town + their issue"; the camera pans down to the cards: 1 TOWN, 2 JOB, then pans to the empty "?" slot;
//   S3 face: Doriana's card with her real photos lands on his chest on "review", photos pop on "photo";
//   S4 face, captions; S5+S6 one dark canvas: the 3 cards light on town / job / photo, Paul's real homepage slides up and the
//      cards fly one by one (no overlap) onto its review section; "on your homepage" from "put" to the end.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX, MUSIC } from "./sfx";
import { Cam, FONT, FPS, GFONT, HAND, Scene, Shot, SfxTrack, Stars, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";
import { EnvSfx } from "../../pk31/ui31";
import { BrowserWindow } from "../../pk31/ui31b";

const CAM = "e32/r19/cam.mp4";
const F = (f: number) => f / FPS;
// footage cuts of the v2 re-cut (frames): 76, 126, 230, 278, 376 (gap trimmed here), 480, 583, 654, 708, 762 (825 = last voice frame)
const CJ = F(76), C1 = F(126), C3 = F(480), C4 = F(583), C5 = F(654), C6 = F(762);
export const R19_FRAMES = 829; // 27.63 s: "homepage." ends 27.48, 0.15 s tail
const END = R19_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- camera on the face shots
const SHOTS: Shot[] = [
  { a: 0, b: CJ, z: 1.0, x: 540, y: 960, push: { at: 0, d: CJ, z: 1.04, why: "gentle move from frame 1" } },
  { a: CJ, b: C1, z: 1.1, x: 552, y: 873 },
  { a: C3, b: C4, z: 1.0, x: 540, y: 960, push: { at: C3, d: C4 - C3, z: 1.03, why: "slow push while the card sits on his chest" } },
  { a: C4, b: C5, z: 1.08, x: 552, y: 889 },
];

// ---------------------------------------------------------------- captions: word by word, one fixed y, every scene
const CAP_Y = 1350, CAP_SIZE = 76, CAP_L = 160, CAP_W = 720; // x 160-880: clear of the IG buttons (x > 900)
const SPEC = ["Every plumber needs", "these *three *reviews", "on their *Google,", "and no, not", "just any reviews.",
  "Because the next homeowner", "is looking for their", "*town and their *issue.",
  "The first one names", "your *town, the second", "one names a *job", "you've done, like a", "water heater repair,",
  "and the third one", "is the one that", "most of the plumbers", "completely *forget.",
  "It's a review", "with a *photo of", "the finished job,", "just like one right here.",
  "So next time", "you ask for a", "*customer *review,",
  "make sure that you", "ask for the *town,", "for the *job,", "and for the *photo.",
  "And then just put", "the best ones on", "your *homepage."];
type Cap = { a: number; b: number; words: { i: number; key: boolean }[] };
const CAPS: Cap[] = (() => {
  let i = 0;
  const cs = SPEC.map((line) => ({ a: 0, b: 0, words: line.split(" ").map((tok) => {
    const c = tok.replace(/^\*/, ""); if (W[i].w !== c) throw new Error(`caption mismatch ${c} vs ${W[i].w}`);
    return { i: i++, key: tok.startsWith("*") };
  }) }));
  if (i !== W.length) throw new Error("captions do not cover every word");
  // a chunk comes up at its first word, or up to 0.3 s earlier inside a pause (never before the previous chunk's last word ends)
  cs.forEach((c, k) => { const s = W[c.words[0].i].s; c.a = k === 0 ? 0 : Math.min(s, Math.max(W[cs[k - 1].words.slice(-1)[0].i].e + 0.03, s - 0.3)); });
  cs.forEach((c, k) => { c.b = k + 1 < cs.length ? cs[k + 1].a : END; });
  return cs;
})();
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const Captions: React.FC = () => {
  const t = useT();
  const c = CAPS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  return (
    <div style={{ position: "absolute", left: CAP_L, width: CAP_W, top: CAP_Y, transform: "translateY(-50%)", display: "flex", flexWrap: "wrap",
      justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: CAP_SIZE, letterSpacing: -1.4, lineHeight: 1.08 }}>
      {c.words.map((w) => {
        const s = W[w.i].s - 0.03;
        const p = sp(t, s, { damping: 14, stiffness: 320, mass: 0.45 });
        return (
          <span key={w.i} style={{ margin: `0 ${CAP_SIZE * 0.12}px`, color: w.key ? PINK : "#FFFFFF", opacity: t < s ? 0 : Math.min(1, p * 2.5),
            display: "inline-block", transform: `translateY(${(1 - p) * 14}px) scale(${0.86 + 0.14 * p})`,
            textShadow: `${ring(3.5, CHARCOAL)}, 0 6px 16px rgba(0,0,0,.45)` }}>{W[w.i].w}</span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- emphasis: pink underline that draws, text turns pink
const U: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => {
  const t = useT();
  const p = t < a ? 0 : lerp(t, a, a + 0.3, 0, 1);
  return (
    <span style={{ backgroundImage: `linear-gradient(${PINK}, ${PINK})`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 0.14em`,
      backgroundPosition: "0 96%", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone", color: p > 0 ? "#E0186F" : undefined,
      fontWeight: p > 0 ? 600 : undefined }}>{children}</span>
  );
};

// ---------------------------------------------------------------- the real Google review card (Maps layout, design width 900)
type Rev = { letter: string; color: string; name: string; meta: string; when: string; tag: string; photos?: string[] };
const LUKE: Rev = { letter: "L", color: "#5E35B1", name: "Luke U.", meta: "16 reviews · 1 photo", when: "11 months ago", tag: "TOWN" };
const PATTY: Rev = { letter: "P", color: "#00897B", name: "Patty P.", meta: "12 reviews", when: "4 months ago", tag: "JOB" };
const DORI: Rev = { letter: "D", color: "#C2185B", name: "Doriana A.", meta: "Local Guide · 75 reviews · 795 photos", when: "Edited a month ago", tag: "PHOTO",
  photos: ["e32/r19/dori_heater.jpg", "e32/r19/dori_welding.jpg"] };
const NEVER = 1e9;
/** client name masked with a neutral bar (house rule: our client work is shown with no names); the review text is otherwise exact */
const M: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: "transparent", background: "#D5D8DC", borderRadius: "0.25em", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{children}</span>
);
const lukeText = (town = NEVER) => <><M>Plumbing by Paul</M> Came to my home in <U a={town}>St. Petersburg</U> same day and fixed the leak at my meter box in just a few short hours. Very happy with service provided by Alycia &amp; Phil</>;
const pattyText = (job = NEVER) => <><M>Plumbing by Paul</M> <U a={job}>replaced our hot water heater</U> today. Outstanding service and professionally installed. Removed old unit and left installation immaculate. Thanks to the excellent customer service and crew!</>;
const doriText = (ph = NEVER) => <>Chris &amp; Alex did absolutely incredible job, <U a={ph}>look at the welding!</U> Beautiful 😍 From calling in to schedule the appointment to them cleaning up - everything was perfect!</>;

const Card: React.FC<{ r: Rev; text: React.ReactNode; lines?: number; tagAt?: number; photoH?: number; photoAt?: number; glow?: number; shadow?: boolean }> =
  ({ r, text, lines, tagAt, photoH = 0, photoAt, glow = 0, shadow = true }) => {
    const t = useT();
    const tagS = tagAt === undefined ? 0 : sp(t, tagAt, { damping: 11, stiffness: 260, mass: 0.5 });
    const pop = photoAt === undefined || t < photoAt ? 0 : Math.sin(Math.min(1, (t - photoAt) / 0.4) * Math.PI);
    const flash = photoAt === undefined || t < photoAt ? 0 : lerp(t, photoAt, photoAt + 0.3, 0.85, 0);
    return (
      <div style={{ width: 900, boxSizing: "border-box", padding: "34px 40px 34px", background: "#FFFFFF", borderRadius: 34, fontFamily: GFONT, position: "relative",
        boxShadow: `${shadow ? "0 28px 64px rgba(0,0,0,.28), " : ""}0 0 0 ${7 * glow}px ${PINK}, 0 0 ${70 * glow}px rgba(255,61,139,${0.6 * glow})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ width: 84, height: 84, borderRadius: 99, background: r.color, color: "white", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{r.letter}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 40, fontWeight: 500, color: "#202124" }}>{r.name}</div>
            <div style={{ fontSize: 30, color: "#70757A", marginTop: 2, whiteSpace: "nowrap" }}>{r.meta}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16 }}><Stars size={36} /><span style={{ fontSize: 30, color: "#70757A" }}>{r.when}</span></div>
        <div style={{ marginTop: 14, fontSize: 40, lineHeight: 1.36, color: "#202124", ...(lines ? { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" } : {}) }}>{text}</div>
        {r.photos && photoH ? (
          <div style={{ display: "flex", gap: 10, marginTop: 20, height: photoH, transform: `scale(${1 + 0.04 * pop})`, transformOrigin: "50% 50%" }}>
            {r.photos.map((p, k) => (
              <div key={p} style={{ flex: 1, borderRadius: k === 0 ? "18px 4px 4px 18px" : "4px 18px 18px 4px", overflow: "hidden", position: "relative" }}>
                <Img src={staticFile(p)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: k === 0 ? "50% 55%" : "50% 40%" }} />
                {flash > 0 ? <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} /> : null}
              </div>
            ))}
          </div>
        ) : null}
        {tagAt !== undefined && t >= tagAt ? (
          <div style={{ position: "absolute", top: -30, right: 34, padding: "12px 30px", borderRadius: 16, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 900,
            fontSize: 40, letterSpacing: 2, boxShadow: "0 10px 24px rgba(255,61,139,.35)", transform: `rotate(${-4 + (1 - tagS) * -10}deg) scale(${0.5 + 0.5 * tagS})`, opacity: Math.min(1, tagS * 2) }}>{r.tag}</div>
        ) : null}
      </div>
    );
  };
/** a card placed at screen x/y with a uniform scale (design width 900) */
const Place: React.FC<{ x: number; y: number; s: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, s, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transformOrigin: "0 0", ...style, transform: `scale(${s}) ${style?.transform ?? ""}` }}>{children}</div>
);
const landFrom = (t: number, a: number, dy = -120, rot = -6) => {
  const s = sp(t, a, { damping: 14, stiffness: 210, mass: 0.6 });
  return { opacity: t < a ? 0 : Math.min(1, s * 2.2), transform: `translateY(${(1 - s) * dy}px) rotate(${(1 - s) * rot}deg)` } as React.CSSProperties;
};

// ============ S0 hook: the three real cards fan in above his head ============
const HookFan: React.FC = () => {
  const t = useT();
  const a = on("three"), out = on("not");
  const k = 0.75; // 675 px wide = 62.5% of the frame
  const rows: [Rev, React.ReactNode, number, number][] = [[LUKE, lukeText(), 118, -3], [PATTY, pattyText(), 196, 2.5], [DORI, doriText(), 274, -1]];
  return (
    <>
      {rows.map(([r, txt, y, rot], i) => {
        const go = t < out + i * 0.06 ? 0 : lerp(t, out + i * 0.06, out + i * 0.06 + 0.35, 0, 1, easeInOut);
        const drift = (t - a) * -6;
        const l = landFrom(t, a + i * 0.1, -90, rot * 2);
        return (
          <Place key={r.name} x={202} y={y + drift - go * 140} s={k * (1 + 0.01 * (t - a))} style={{ ...l, opacity: (l.opacity as number) * (1 - go), transform: `${l.transform} rotate(${rot}deg)` }}>
            <Card r={r} text={txt} lines={2} />
          </Place>
        );
      })}
    </>
  );
};

// ============ S1+S2 one light canvas: the listing, then the cards (camera pans down) ============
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
const PAN1 = 7.9, PAN2 = 12.66, B0 = 1300, PAN2_D = 560;
const Canvas1: React.FC = () => {
  const t = useT();
  const tTown = on("town", idx("their", idx("looking"))), tTheir2 = on("their", idx("and", idx("town"))), tIssue = on("issue.");
  const t1 = PAN1 + 0.3, t2 = on("second"), tTownC = on("town,"), tJob = on("job"), tWater = on("water"), tMost = on("most"), tForget = on("forget.");
  const camY = t < PAN2 ? -lerp(t, PAN1, PAN1 + 0.5, 0, B0, easeInOut) : -B0 - lerp(t, PAN2, PAN2 + 0.5, 0, PAN2_D, easeInOut);
  const z = t < PAN1 ? lerp(t, C1, PAN1, 1.0, 1.035, easeInOut) : t < PAN2 ? lerp(t, PAN1 + 0.5, PAN2, 1.0, 1.03, easeInOut) : lerp(t, PAN2 + 0.5, C3, 1.0, 1.05, easeInOut);
  const mb = Math.abs(camY - (t < PAN2 ? -lerp(t - 1 / FPS, PAN1, PAN1 + 0.5, 0, B0, easeInOut) : -B0 - lerp(t - 1 / FPS, PAN2, PAN2 + 0.5, 0, PAN2_D, easeInOut)));
  // query typing
  const q1 = "leak repair ", q2 = "st petersburg";
  const n = Math.max(0, Math.floor(((t - C1 - 0.05) / 0.7) * (q1.length + q2.length)));
  const card = sp(t, C1, { damping: 18, stiffness: 200, mass: 0.6 });
  const kin = (a: number) => ({ opacity: t < a ? 0 : lerp(t, a, a + 0.12, 0, 1), transform: `translateY(${18 * (1 - lerp(t, a, a + 0.3, 0, 1))}px)`, display: "inline-block" });
  const shake = t >= tForget ? Math.max(0, 1 - (t - tForget) / 0.4) : 0;
  const noteOn = t >= tMost ? lerp(t, tMost, tMost + 0.3, 0, 1) : 0;
  const qPulse = 1 + 0.03 * Math.sin(t * 5);
  return (
    <AbsoluteFill style={{ background: "#EEF0F3", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "50% 40%", transform: `scale(${z})`, filter: mb > 6 ? `blur(${Math.min(6, mb / 18)}px)` : undefined }}>
        <AbsoluteFill style={{ transform: `translateY(${camY}px)` }}>
          {/* ---- part A: the homeowner's search ---- */}
          <div style={{ position: "absolute", top: 100, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 96, letterSpacing: -3, color: CHARCOAL, lineHeight: 1.08 }}>
            <div style={{ height: 104 }}><span style={kin(tTown)}>their <span style={{ color: PINK }}>town</span></span></div>
            <div style={{ height: 104 }}><span style={kin(tTheir2)}>+ their <span style={{ color: PINK }}>issue</span></span></div>
          </div>
          <div style={{ position: "absolute", top: 350, left: 50, width: 980, height: 124, borderRadius: 62, background: "white", boxShadow: "0 6px 24px rgba(32,33,36,.16)",
            display: "flex", alignItems: "center", gap: 26, padding: "0 40px", boxSizing: "border-box", fontFamily: GFONT, fontSize: 50, color: "#202124" }}>
            <GGlyph size={58} />
            <span style={{ whiteSpace: "nowrap" }}>
              {n > 0 ? <U a={tIssue}>{q1.slice(0, Math.min(n, q1.length)).trimEnd()}</U> : null}{n > q1.length - 1 ? " " : ""}
              {n > q1.length ? <U a={tTown}>{q2.slice(0, n - q1.length)}</U> : null}
              {t < C1 + 0.9 ? <span style={{ display: "inline-block", width: 4, height: 54, background: "#1A73E8", marginLeft: 4, verticalAlign: "-8px", opacity: Math.floor(t * 4) % 2 ? 0.2 : 1 }} /> : null}
            </span>
          </div>
          <div style={{ position: "absolute", top: 510, left: 50, width: 980, borderRadius: 30, background: "white", boxShadow: "0 2px 14px rgba(32,33,36,.12)", overflow: "hidden",
            fontFamily: GFONT, transform: `translateY(${50 * (1 - card)}px)`, opacity: Math.min(1, card * 2) }}>
            <div style={{ height: 230, position: "relative", overflow: "hidden" }}>
              <svg width={980} height={230} style={{ position: "absolute", inset: 0 }}>
                <rect x={0} y={0} width={980} height={230} fill="#EAF1F0" />
                <path d="M0 120 C200 90 380 160 560 110 S860 60 980 90" stroke="#FFFFFF" strokeWidth={18} fill="none" />
                <path d="M300 0 L360 230" stroke="#FFFFFF" strokeWidth={14} /><path d="M720 0 L650 230" stroke="#FFFFFF" strokeWidth={10} />
                <path d="M0 40 L980 25" stroke="#FFF6D5" strokeWidth={12} />
                <rect x={60} y={150} width={160} height={50} rx={8} fill="#D5E8D4" /><rect x={800} y={130} width={140} height={60} rx={8} fill="#D5E8D4" />
              </svg>
              <Pin x={460} y={70} big /><Pin x={250} y={110} /><Pin x={760} y={80} />
            </div>
            <div style={{ padding: "28px 40px 38px" }}>
              <div style={{ fontSize: 52, color: "#1A0DAB" }}><M>Plumbing By Paul</M></div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10, fontSize: 36, color: "#5f6368" }}>
                <span style={{ color: "#202124" }}>4.9</span><Stars size={36} /><span>(961) · Plumber</span>
              </div>
              <div style={{ fontSize: 36, color: "#5f6368", marginTop: 6 }}>St. Petersburg, FL</div>
              <div style={{ display: "flex", gap: 18, marginTop: 24, fontSize: 44, lineHeight: 1.36, color: "#3c4043" }}>
                <svg width={42} height={42} viewBox="0 0 24 24" style={{ flex: "none", marginTop: 6 }}><path d="M4 4h16v12H8l-4 4z" fill="none" stroke="#70757A" strokeWidth={2} strokeLinejoin="round" /></svg>
                <span>“Came to my home in <b><U a={tTown}>St. Petersburg</U></b> same day and fixed the <b><U a={tIssue}>leak</U></b>…”</span>
              </div>
            </div>
          </div>
          {/* ---- part B: the three slots (camera pans here on "The first") ---- */}
          <Place x={90} y={B0 + 120} s={1} style={landFrom(t, t1)}>
            <Card r={LUKE} text={lukeText(tTownC)} tagAt={tTownC} />
          </Place>
          <Place x={90} y={B0 + 690} s={1} style={landFrom(t, t2)}>
            <Card r={PATTY} text={pattyText(tWater)} lines={4} tagAt={tJob} />
          </Place>
          <div style={{ position: "absolute", left: 90, top: B0 + 1190, width: 900, height: 420, boxSizing: "border-box", borderRadius: 34, border: "6px dashed rgba(20,20,20,.28)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `translateX(${Math.sin(t * 60) * 12 * shake}px)`,
            opacity: lerp(t, PAN2 + 0.25, PAN2 + 0.5, 0, 1) }}>
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 230, lineHeight: 0.85, color: PINK, transform: `scale(${t > PAN2 ? qPulse : 1})` }}>?</div>
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 66, color: CHARCOAL, opacity: noteOn, transform: `rotate(-2deg) translateY(${(1 - noteOn) * 14}px)` }}>most plumbers forget this one</div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S3 the photo review lands on his chest ============
const CHEST = { x: 216, y: 872, s: 0.72 };
const ChestCard: React.FC = () => {
  const t = useT();
  const tRev = on("review", idx("It's")), tPhoto = on("photo", idx("It's")), tRight = on("right");
  const pop = t < tRight ? 0 : Math.sin(Math.min(1, (t - tRight) / 0.35) * Math.PI);
  const s = sp(t, tRev, { damping: 15, stiffness: 230, mass: 0.6 });
  return (
    <>
      {t < tRev + 0.1 ? (
        <div style={{ position: "absolute", left: CHEST.x, top: CHEST.y, width: 900 * CHEST.s, height: 552 * CHEST.s, boxSizing: "border-box", borderRadius: 26,
          border: "5px dashed rgba(255,255,255,.9)", background: "rgba(20,20,20,.35)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - Math.min(1, s * 3) }}>
          <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 180, color: PINK }}>?</span>
        </div>
      ) : null}
      <Place x={CHEST.x} y={CHEST.y} s={CHEST.s * (1 + 0.04 * pop) * (1 + 0.015 * Math.max(0, t - tRev))}
        style={{ opacity: t < tRev ? 0 : Math.min(1, s * 2.2), transform: `translateY(${(1 - s) * 90}px)` }}>
        <Card r={DORI} text={doriText(tPhoto)} lines={2} photoH={200} photoAt={tPhoto} tagAt={tPhoto} />
      </Place>
    </>
  );
};

// ============ S5+S6 one dark canvas: the checklist, then Paul's real homepage ============
const STACK = [{ x: 80, y: 236 }, { x: 352, y: 512 }, { x: 80, y: 788 }], SK = 0.72;
const PAGE = { x: 70, y: 236, w: 940, pageH: 860 };
const IMG_TOP = 20; // paul_reviews.png row shown at the top of the browser viewport (image = section from y 100 css*2)
const IK = PAGE.w / 860;
const BK = PAGE.w / 920; // BrowserWindow scale // image px -> screen px
const ROW = [{ x: 92 }, { x: 402 }, { x: 712 }], RS = 276 / 900, ROW_Y = 236 + 151 + (500 - IMG_TOP) * IK;
const Canvas2: React.FC = () => {
  const t = useT();
  const sure = idx("sure");
  const lit = [on("town,", sure), on("job,", sure), on("photo.", sure)];
  const tPut = on("put"), tUp = C6;
  const pageIn = lerp(t, tUp, tUp + 0.5, 0, 1, easeOut);
  const z = t < C6 ? lerp(t, C5, C6, 1.0, 1.035, easeInOut) : lerp(t, C6, END, 1.0, 1.04, easeInOut);
  const veil = lerp(t, tPut, tPut + 0.3, 0, 1);
  const order = [2, 1, 0]; // bottom card flies first, so no card ever crosses another
  const glowOf = (i: number) => (t < lit[i] ? 0 : i < 2 && t >= lit[i + 1] ? Math.max(0, lerp(t, lit[i + 1], lit[i + 1] + 0.25, 1, 0)) : lerp(t, lit[i], lit[i] + 0.15, 0, 1));
  const texts = [lukeText(lit[0]), pattyText(lit[1]), doriText(lit[2])];
  const revs = [LUKE, PATTY, DORI];
  return (
    <BrandDark>
      <AbsoluteFill style={{ transformOrigin: "50% 45%", transform: `scale(${z})` }}>
        {t >= tUp ? (
          <div style={{ position: "absolute", left: PAGE.x, top: PAGE.y + (1 - pageIn) * 1500 }}>
            <BrowserWindow w={PAGE.w} url={"\u00a0"} tab={"\u00a0"} pageH={PAGE.pageH}>
              <div style={{ position: "absolute", inset: 0, background: "#E8F3F8" }}>
                <Img src={staticFile("e32/r19/paul_reviews.png")} style={{ position: "absolute", left: 0, top: -IMG_TOP * IK, width: PAGE.w }} />
                <div style={{ position: "absolute", left: 0, right: 0, top: (480 - IMG_TOP) * IK, bottom: 0, background: "#E8F3F8", opacity: veil }} />
                <div style={{ position: "absolute", left: 0, right: 0, top: (352 - IMG_TOP) * IK, height: 118 * IK, background: "#E8F3F8" }} />
              </div>
            </BrowserWindow>
            {/* no client names (house rule): neutral bars over the tab title and the address */}
            <div style={{ position: "absolute", left: 178 * BK, top: 26 * BK, width: 300 * BK, height: 22 * BK, borderRadius: 11 * BK, background: "#C4C8CE" }} />
            <div style={{ position: "absolute", left: 246 * BK, top: 64 * BK + 29 * BK, width: 340 * BK, height: 26 * BK, borderRadius: 13 * BK, background: "#C4C8CE" }} />
          </div>
        ) : null}
        {[0, 1, 2].map((i) => {
          const k = order.indexOf(i);
          const a = tPut + k * 0.22;
          const p = lerp(t, a, a + 0.5, 0, 1, easeInOut);
          const enter = landFrom(t, C5 + i * 0.08, -100, -5);
          const x = STACK[i].x + (ROW[i].x - STACK[i].x) * p, y = STACK[i].y + (ROW_Y - STACK[i].y) * p - Math.sin(p * Math.PI) * 80;
          const s = SK + (RS - SK) * p;
          const g = glowOf(i);
          return (
            <Place key={i} x={x} y={y} s={s * (1 + 0.03 * g)} style={{ ...enter, zIndex: 3 + (p > 0 && p < 1 ? 5 : 0), opacity: (enter.opacity as number) * (t >= lit[i] || t >= tUp ? 1 : 0.9) }}>
              <Card r={revs[i]} text={texts[i]} lines={2} tagAt={lit[i]} glow={g} photoH={i === 2 ? 200 : 0} />
            </Place>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 88, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: "#FFFFFF",
        opacity: t < tPut ? 0 : lerp(t, tPut, tPut + 0.15, 0, 1), transform: `translateY(${16 * (1 - lerp(t, tPut, tPut + 0.3, 0, 1))}px)` }}>
        on your <span style={{ color: PINK }}>homepage</span>
      </div>
    </BrandDark>
  );
};

export const R19: React.FC = () => {
  const t = useT();
  const faceOn = (t >= 0 && t < C1) || (t >= C3 && t < C5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={0} b={C1}><HookFan /></Scene>
      <Scene a={C1} b={C3}><Canvas1 /></Scene>
      <Scene a={C3} b={C4}><ChestCard /></Scene>
      <Scene a={C5} b={END}><Canvas2 /></Scene>
      <Captions />
      <Audio src={staticFile("e32/r19/voice.wav")} />
      <SfxTrack rows={SFX as any} dir="sfx32/r19" />
      <EnvSfx rows={MUSIC as any} dir="sfx32/r19" />
    </AbsoluteFill>
  );
};
export const R19_TIMELINE = { CJ, C1, C3, C4, C5, C6, END, CAPS: CAPS.map((c) => ({ a: +c.a.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.words.map((w) => W[w.i].w).join(" ") })) };
