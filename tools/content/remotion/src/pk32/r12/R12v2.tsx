// Batch 2 reel #12 "Audit 1: Herr Plumbing, the old website" (Audit 12 - v1). Visual idea (plan 2026-12-05 batch2-ideas):
// the REAL screen recording of herrplumbing.com (desktop, browser chrome cropped) is the main picture, synced to his words
// (screen = face raw time - 0.8 s, see cut4/scrmap.json); his face carries the human beats (If I was a homeowner / the rehook /
// the next guy). Signature: a running yearly-loss counter over the dimmed screen that builds 2 jobs x $300 x 52 weeks ->
// $31,200 a year, labelled "let's say" (estimate). Ending: Herr's page next to one of OUR sites (Plumbing by Paul, real capture,
// no header / phone / licence / towns / people names: a clean Paul-navy bar sits where the header would be).
// Brand: charcoal, white, PK pink #FF3D8B. Captions: ONE y (1360) through every scene, inside x 180-900, never on a graphic.
// Every time comes from the forced-aligned words (words.ts) and the footage cut list. Voice untouched (loudness.sh after).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./words_v2";
import { SFX, MUSIC } from "./sfx_v2";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { EnvSfx } from "../../pk31/ui31";

const CHAR = "#141414", PINK = "#FF3D8B", PAUL_NAVY = "#15183A";
const CAM = "e32/r12/cam_v2.mp4", SCREEN = "e32/r12/screen_v2.mp4";
export const R12V2_FRAMES = 1344;
const END = R12V2_FRAMES / FPS;
const F = (f: number) => f / FPS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- footage cuts of cut5 (v2, frames): 101 141 181 249 336 446 561 664 766 853 911 1020 1132 1154 (face and screen cut together)
const S2 = F(141), S3 = F(249), S4 = F(446), S5 = F(561), S6 = F(664), S7 = F(766), S8 = F(853), S11 = F(1154);
const C1 = F(101), C3b = F(336);

// ---- caption line: one y for the whole reel, max width 720 (x 180-900)
const CAP_Y = 1360, CAP_SIZE = 58, CAP_MAXW = 740, CAP_X = 160;
const SPEC = ["How many jobs is", "this plumber losing", "just because of this", "website? Let's actually", "take a look.",
  "This is what a homeowner", "sees when they", "open their website.", "If I was a homeowner", "from this plumber's", "local area,",
  "I wouldn't be really", "*convinced or *sold", "by the looks of", "the website.", "Now you must be wondering,", "why would an *old website",
  "cost actual *jobs?", "Well, it's simply because", "if your website looks *old", "like this one,", "people can think that", "your plumbing is as *old",
  "as this website.", "So they will most probably", "call the *next guy", "down the road.", "But how much is this", "website costing the",
  "plumber? Let's say", "they lose *two jobs", "a week at *$300 each.", "That is a little over", "*$30,000 a year.", "And trust me,",
  "a brand new website", "like this one right here", "costs far *less", "than the old website", "is currently losing", "on a yearly basis."];
type Chunk = { a: number; b: number; words: { i: number; key: boolean }[]; text: string };
const CHUNKS: Chunk[] = (() => {
  let i = 0;
  const raw = SPEC.map((line) => {
    const words = line.split(" ").map((tok) => {
      const key = tok.startsWith("*"); const clean = tok.replace(/^\*/, "");
      if (!WORDS[i] || WORDS[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${WORDS[i]?.w}" (#${i})`);
      return { i: i++, key };
    });
    return { a: WORDS[words[0].i].s, b: 0, words, text: words.map((w) => WORDS[w.i].w).join(" ") };
  });
  if (i !== WORDS.length) throw new Error(`caption spec covers ${i} of ${WORDS.length}`);
  raw.forEach((c, k) => {
    const last = WORDS[c.words[c.words.length - 1].i];
    c.b = k + 1 < raw.length ? raw[k + 1].a : END;
    if (c.b < last.e - 0.001) throw new Error(`caption "${c.text}" leaves before its last word ends`);
    if (c.text.length * CAP_SIZE * 0.48 > CAP_MAXW) throw new Error(`caption "${c.text}" too wide`);
  });
  return raw;
})();
const FACE_WIN: [number, number][] = [[S3, S4], [S7, S8]]; // v2: 14.87-18.7 is the screen (cursor circle on "an old website")
const onFace = (t: number) => FACE_WIN.some(([a, b]) => t >= a && t < b);
const Captions: React.FC = () => {
  const t = useT();
  const c = CHUNKS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const light = onFace(t); // on his pink shirt: charcoal spoken words with a white glow; elsewhere on charcoal: white spoken words
  const op = interpolate(t, [c.a, c.a + 2 / FPS, c.b - 2 / FPS, c.b], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: CAP_X, width: CAP_MAXW, top: CAP_Y, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
      fontFamily: FONT, fontWeight: 800, fontSize: CAP_SIZE, letterSpacing: -1.4, lineHeight: 1.1, whiteSpace: "nowrap", opacity: op }}>
      {c.words.map((w) => {
        const spoken = t >= WORDS[w.i].s;
        const col = light ? (spoken ? (w.key ? PINK : "#111111") : "rgba(255,255,255,.6)") : (spoken ? (w.key ? PINK : "#FFFFFF") : "rgba(255,255,255,.42)");
        const sh = light ? (spoken ? (w.key ? "0 0 3px #fff, 0 0 3px #fff, 0 0 3px #fff, 0 2px 12px rgba(0,0,0,.25)" : "0 0 16px rgba(255,255,255,.95), 0 0 5px rgba(255,255,255,.95)")
          : "0 2px 10px rgba(0,0,0,.45), 0 0 3px rgba(0,0,0,.35)") : "0 3px 14px rgba(0,0,0,.5)";
        return <span key={w.i} style={{ margin: `0 ${CAP_SIZE * 0.12}px`, color: col, textShadow: sh }}>{WORDS[w.i].w}</span>;
      })}
    </div>
  );
};

// ---- headline: one per scene, held the whole scene; keywords wait faint and turn pink on their spoken onset
type Key = { w: string; at: number };
const Headline: React.FC<{ a: number; text: string; keys: Key[]; y: number; ink?: boolean; size?: number }> = ({ a, text, keys, y, ink, size = 84 }) => {
  const t = useT();
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  const op = interpolate(t, [a, a + 2 / FPS], [0, 1], clamp);
  let k = 0;
  return (
    <div style={{ position: "absolute", top: y, left: 40, right: 40, transform: "translateY(-50%)", textAlign: "center", fontFamily: FONT, fontWeight: 800,
      fontSize: size, letterSpacing: -size * 0.03, lineHeight: 1.05, color: ink ? CHAR : "white", whiteSpace: "nowrap", opacity: op,
      textShadow: ink ? "0 0 18px rgba(255,255,255,.75), 0 0 4px rgba(255,255,255,.8)" : "0 4px 24px rgba(0,0,0,.45)" }}>
      {parts.map((p, i) => {
        if (!p.startsWith("*")) return <span key={i}>{p}</span>;
        const ka = keys[k++].at - 0.03;
        const on = t >= ka;
        const s = sp(t, ka, { damping: 12, stiffness: 260, mass: 0.5 });
        return <span key={i} style={{ display: "inline-block", color: on ? PINK : ink ? "rgba(20,20,20,.28)" : "rgba(255,255,255,.34)",
          transform: `scale(${on ? 1.12 - 0.12 * s : 1})`, textShadow: on ? `0 0 ${26 * s}px rgba(255,61,139,.45)${ink ? ", 0 0 4px rgba(255,255,255,.9)" : ""}` : undefined }}>{p.slice(1, -1)}</span>;
      })}
    </div>
  );
};

// ---- the screen recording view. Crop coords = source minus (480, 142); 1600 x 1270. Window: x 0-1080, y 200-1290.
const WIN = { top: 200, h: 1090, cx: 540, cy: 745 };
const S0 = 1080 / 960; // base view shows crop x 290-1250 (Herr's whole page width) and rows 0-969 (down to the footer)
type View = { z: number; x: number; y: number };
const BASE: View = { z: 1, x: 770, y: 484.5 };
const LOGO: View = { z: 1.45, x: 760, y: 334 }; // logo, tiled header, phone art and the nav pipes
const PIPE: View = { z: 1.8, x: 1100, y: 420 }; // the old pipe photo beside "Welcome to Herr Plumbing"
const mix = (a: View, b: View, p: number): View => ({ z: a.z + (b.z - a.z) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p });
const tween = (t: number, t0: number, t1: number) => interpolate(t, [t0, t1], [0, 1], { ...clamp, easing: easeInOut });
// zooms (one at a time, in-hold-out, out before every screen cut; ~2x max):
const Z1_OUT = [2.72, 3.3] as const; // hook: on the logo from frame 1 until the name is shown; out before the 3.367 cut
// v2: the pipe zoom runs on "think that your plumbing" and is fully out before his cursor circles "as old as this website" (23.95-24.8)
const Z2_IN = [at("can", idx("people")) - 0.05, at("can", idx("people")) + 0.45] as const, Z2_OUT = [23.38, 23.92] as const;
const WIDE: View = { z: 0.92, x: 780, y: 560 }; // v2 rehook: wide enough to show his whole cursor circle
const viewAt = (t: number): View => {
  if (t < S2) {
    const hold = mix(LOGO, { ...LOGO, z: 1.5 }, lerp(t, 0, Z1_OUT[0], 0, 1, Easing.linear)); // slow push while held
    const drift = { ...BASE, z: lerp(t, C1, S2, 1.0, 1.025, Easing.linear) };
    return t < Z1_OUT[0] ? hold : mix(hold, drift, tween(t, Z1_OUT[0], Z1_OUT[1]));
  }
  if (t < S3) return { ...BASE, z: lerp(t, S2, S3, 1.0, 1.05, Easing.linear) };
  if (t < S5) return { ...WIDE, z: lerp(t, S4, S5, 0.92, 0.96, Easing.linear) };
  if (t < S6) return { ...BASE, z: lerp(t, S5, S6, 1.0, 1.035, Easing.linear) };
  if (t < S7) {
    const base = { ...BASE, z: lerp(t, S6, Z2_IN[0], 1.0, 1.02, Easing.linear) };
    const held = mix(PIPE, { ...PIPE, z: 2.0 }, lerp(t, Z2_IN[1], Z2_OUT[0], 0, 1, Easing.linear));
    if (t < Z2_OUT[0]) return mix(base, held, tween(t, Z2_IN[0], Z2_IN[1]));
    return mix(held, { ...BASE, z: lerp(t, Z2_OUT[1], S7, 1.0, 1.03, Easing.linear) }, tween(t, Z2_OUT[0], Z2_OUT[1]));
  }
  return { ...BASE, z: lerp(t, S8, S11, 1.0, 1.06, Easing.linear) }; // money: the page sits dimmed behind the counter, slow push
};
const ScreenView: React.FC<{ dim?: number }> = ({ dim = 0 }) => {
  const t = useT();
  const v = viewAt(t);
  const s = S0 * v.z;
  // clamp so the crop always fills the window
  const x = Math.min(Math.max(v.x, 540 / s), 1600 - 540 / s), y = Math.min(Math.max(v.y, (WIN.h / 2) / s), 1270 - (WIN.h / 2) / s);
  return (
    <div style={{ position: "absolute", left: 0, top: WIN.top, width: 1080, height: WIN.h, overflow: "hidden", background: "#B4CCDA" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 1270, transformOrigin: "0 0",
        transform: `translate(${540 - x * s}px, ${WIN.h / 2 - y * s}px) scale(${s})`, filter: dim ? `brightness(${1 - dim}) blur(${3 * dim}px) saturate(${1 - 0.4 * dim})` : undefined }}>
        <OffthreadVideo src={staticFile(SCREEN)} muted style={{ width: 1600, height: 1270 }} />
      </div>
    </div>
  );
};
/** white flash dip: the "screenshot" of what a homeowner sees (1 white frame, fades over 10 f) */
const Flash: React.FC<{ at: number }> = ({ at: a }) => {
  const t = useT();
  if (t < a || t >= a + 11 / FPS) return null;
  return <AbsoluteFill style={{ background: "white", opacity: t < a + 1 / FPS ? 0.9 : interpolate(t, [a + 1 / FPS, a + 11 / FPS], [0.9, 0], { ...clamp, easing: easeOut }) }} />;
};
const Band: React.FC = () => <AbsoluteFill style={{ background: CHAR }} />;

// ---- scenes
const SiteScene: React.FC<{ head?: React.ReactNode; flash?: number }> = ({ head, flash }) => (
  <AbsoluteFill>
    <Band />
    <ScreenView />
    {head}
    {flash !== undefined ? <Flash at={flash} /> : null}
  </AbsoluteFill>
);

// money: the counter over the dimmed screen (signature)
const T_COST = at("costing"), T_SAY = at("Let's", idx("plumber?")), T_TWO = at("two"), T_300 = at("$300"), T_52 = at("That"),
  T_ROLL = at("little"), T_LAND = at("a", idx("$30,000")) - 0.28, /* v2: "thirty thousand" ends ~36.86 (envelope); the aligner end is unreliable on the number */ T_YEAR = at("year.");
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const Row: React.FC<{ a: number; y: number; children: React.ReactNode }> = ({ a, y, children }) => {
  const t = useT();
  if (t < a - 0.03) return null;
  const s = sp(t, a - 0.03, { damping: 16, stiffness: 230, mass: 0.6 });
  const push = 1.08 - 0.08 * s; // v2: each line builds in with a small push
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 84, color: "white",
    letterSpacing: -2, opacity: Math.min(1, s * 2.5), transform: `translateX(${70 * (1 - s)}px) scale(${push})`, textShadow: "0 4px 24px rgba(0,0,0,.5)" }}>{children}</div>;
};
const Money: React.FC = () => {
  const t = useT();
  const enter = lerp(t, S8, S8 + 0.35, 0, 1);
  const roll = interpolate(t, [T_ROLL, T_LAND], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  const val = 31200 * roll;
  const landed = t >= T_LAND;
  const pop = sp(t, T_LAND, { damping: 10, stiffness: 240, mass: 0.6 });
  // v2: no frozen holds: the whole card layer pushes in slowly through the scene, the counter keeps its own slow push
  const layer = lerp(t, S8, S11, 1.0, 1.06, Easing.linear);
  const cpush = lerp(t, S8, S11, 1.0, 1.08, Easing.linear);
  return (
    <AbsoluteFill>
      <Band />
      <ScreenView dim={0.62 * enter} />
      {/* a soft charcoal veil so the white type reads on the page */}
      <div style={{ position: "absolute", left: 0, top: WIN.top, width: 1080, height: WIN.h, background: `rgba(20,20,20,${0.45 * enter})` }} />
      <AbsoluteFill style={{ transform: `scale(${layer})`, transformOrigin: "50% 40%" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 255, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 80, color: "rgba(255,255,255,.85)", letterSpacing: -1.5 }}>
        What this site costs
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 210, letterSpacing: -7,
        fontVariantNumeric: "tabular-nums", color: landed ? PINK : "white", transform: `scale(${(landed ? 1 + 0.1 * (1 - pop) : 1) * cpush})`,
        textShadow: landed ? "0 0 40px rgba(255,61,139,.55), 0 6px 30px rgba(0,0,0,.5)" : "0 6px 30px rgba(0,0,0,.5)" }}>
        <span style={{ position: "relative", display: "inline-block" }}>{t < T_ROLL - 0.03 ? <span style={{ opacity: 0.55 }}>$ ?</span> : money(val)}<span style={{ position: "absolute", left: "100%", bottom: 34, fontSize: 70, letterSpacing: -2, color: "white", whiteSpace: "nowrap", opacity: t >= T_YEAR - 0.03 ? 1 : 0 }}>/yr</span></span>
      </div>
      {t >= T_SAY - 0.03 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 612, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 88, color: PINK,
          transform: `rotate(-3deg) scale(${0.9 + 0.1 * sp(t, T_SAY - 0.03)})`, opacity: Math.min(1, sp(t, T_SAY - 0.03) * 2.5) }}>let's say (an estimate)</div>
      ) : null}
      <Row a={T_TWO} y={790}>2 jobs a week</Row>
      <Row a={T_300} y={900}><span style={{ color: PINK }}>×</span> $300 each</Row>
      <Row a={T_52} y={1010}><span style={{ color: PINK }}>×</span> 52 weeks</Row>
      <div style={{ position: "absolute", left: 250, right: 250, top: 1135, height: 6, borderRadius: 3, background: "rgba(255,255,255,.5)", transformOrigin: "50% 50%",
        transform: `scaleX(${lerp(t, T_ROLL - 0.1, T_ROLL + 0.25, 0, 1)})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 80, color: "rgba(255,255,255,.8)",
        opacity: lerp(t, T_LAND, T_LAND + 0.2, 0, 1) }}>= $31,200</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// compare: Herr's page (old) next to one of OUR sites (Plumbing by Paul, real capture of what we built)
const T_BRAND = at("brand"), T_HERE = at("right"), T_OLDW = at("old", idx("than")), T_LESS = at("less");
const Compare: React.FC = () => {
  const t = useT();
  const pin = sp(t, T_BRAND - 0.05, { damping: 17, stiffness: 150, mass: 0.8 });
  const glow = lerp(t, T_HERE - 0.03, T_HERE + 0.25, 0, 1);
  const herrDim = lerp(t, T_OLDW - 0.03, T_OLDW + 0.3, 0, 1);
  const tag = sp(t, T_OLDW - 0.03, { damping: 12, stiffness: 220, mass: 0.6 });
  const scroll = interpolate(t, [T_BRAND + 0.4, END], [0, 230], { ...clamp, easing: Easing.bezier(0.4, 0, 0.3, 1) });
  const k = 960 / 1260;
  const drift = lerp(t, S11, END, 1, 1.03, Easing.linear);
  return (
    <AbsoluteFill style={{ background: CHAR }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 40% at 50% 104%, rgba(255,61,139,.22) 0%, rgba(255,61,139,.07) 40%, rgba(20,20,20,0) 70%)" }} />
      {/* Herr, the old page (crop x 290-1250, rows 0-480 of the same recording) */}
      <div style={{ position: "absolute", left: 110, top: 120, width: 860, height: 430, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,.5)",
        transform: `scale(${drift})`, filter: `brightness(${1 - 0.35 * herrDim}) saturate(${1 - 0.5 * herrDim})` }}>
        <Img src={staticFile("e32/r12/herr_still.png")} style={{ position: "absolute", left: -290 * 0.896, top: 0, width: 1600 * 0.896, height: 1270 * 0.896 }} />
      </div>
      {t >= T_OLDW - 0.03 ? (
        <div style={{ position: "absolute", right: 90, top: 470, padding: "14px 30px", borderRadius: 18, background: PINK, color: "white", fontFamily: FONT, fontWeight: 800,
          fontSize: 54, letterSpacing: -1, boxShadow: "0 14px 34px rgba(0,0,0,.4)", transform: `scale(${0.6 + 0.4 * tag}) rotate(-2deg)`, opacity: Math.min(1, tag * 2) }}>−$31,200 a year</div>
      ) : null}
      {/* OUR work: Plumbing by Paul (real 1440 px capture, 5 Dec). Header (logo, phone, licence, reviews) replaced by a clean Paul-navy bar;
          only "What's going on at your place?" + "What we fix" are shown (no towns, no staff names, nothing blurred). */}
      {t >= T_BRAND - 0.05 ? (
        <div style={{ position: "absolute", left: 60, top: 600, width: 960, height: 670, borderRadius: 30, overflow: "hidden", background: "white",
          transform: `translateY(${(1 - pin) * 900}px)`, boxShadow: `0 0 0 ${5 * glow}px ${PINK}, 0 0 ${50 * glow}px rgba(255,61,139,.45), 0 40px 90px rgba(0,0,0,.55)` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, background: PAUL_NAVY, zIndex: 2 }} />
          <Img src={staticFile("e32/r12/paul_home.jpg")} style={{ position: "absolute", left: -90 * k, top: 64 + 24 - scroll, width: 1440 * k, height: 1010 * k }} />
        </div>
      ) : null}
      {void T_LESS}
    </AbsoluteFill>
  );
};

// ---- face shots (static framings; cap 1.08 opening / 1.30 face shots); face centre x 454-554, eyes ~ y 800
const SHOTS: Shot[] = [
  { a: S3, b: C3b, z: 1.06, x: 512, y: 910 },
  { a: C3b, b: S4, z: 1.14, x: 540, y: 880 },
  { a: S4, b: S5, z: 1.04, x: 540, y: 930, push: { at: S4, d: S5 - S4, z: 1.08, why: "rehook: slow push while he asks the question" } },
  { a: S7, b: S8, z: 1.1, x: 520, y: 900 },
];

const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  return t >= a && t < b ? <>{children}</> : null;
};
export const R12v2: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: CHAR }}>
      {onFace(t) ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={0} b={S2}><SiteScene head={<div style={{ position: "absolute", top: 100, left: 0, right: 0, transform: "translateY(-50%)", textAlign: "center",
        fontFamily: FONT, fontWeight: 700, fontSize: 64, color: "rgba(255,255,255,.75)", letterSpacing: -1 }}>herrplumbing.com</div>} /></Scene>
      <Scene a={S2} b={S3}><SiteScene flash={S2} head={<Headline a={S2} y={100} text="What a homeowner *sees*" keys={[{ w: "sees", at: at("sees") }]} />} /></Scene>
      <Scene a={S3} b={S4}><Headline a={S3} y={330} ink text="Not *convinced.* Not *sold.*" keys={[{ w: "c", at: at("convinced") }, { w: "s", at: at("sold") }]} /></Scene>
      <Scene a={S4} b={S5}><SiteScene head={<Headline a={S4} y={100} text="Why would it *cost jobs?*" keys={[{ w: "c", at: at("cost") }]} />} /></Scene>
      <Scene a={S5} b={S6}><SiteScene head={<Headline a={S5} y={100} text="It looks *old*" keys={[{ w: "old", at: at("old", idx("looks")) }]} />} /></Scene>
      <Scene a={S6} b={S7}><SiteScene head={<Headline a={S6} y={100} size={76} text="Old site, *old plumbing?*" keys={[{ w: "p", at: at("plumbing", idx("think")) }]} />} /></Scene>
      <Scene a={S7} b={S8}><Headline a={S7} y={330} ink text="They call *the next guy*" keys={[{ w: "n", at: at("next") }]} /></Scene>
      <Scene a={S8} b={S11}><Money /></Scene>
      <Scene a={S11} b={END}><Compare /></Scene>
      <Captions />
      <Audio src={staticFile("e32/r12/voice_v2.wav")} />
      <SfxTrack rows={SFX} dir="sfx32/r12" />
      <EnvSfx rows={MUSIC} dir="sfx32/r12" />
    </AbsoluteFill>
  );
};
export const R12V2_TIMELINE = { S2, S3, S4, S5, S6, S7, S8, S11, END, CHUNKS: CHUNKS.map((c) => ({ a: +c.a.toFixed(2), b: +c.b.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.text })) };
void snap;
