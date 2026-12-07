// Reel #12 "Herr audit" v3 (Nick's review 7 Dec 2026, BRIEF2). Changes from v2 (Audit 12 - v2), nothing else:
// 1. Layout = his approved Audit 1 (pk29/Audit1v2.tsx): the real desktop screen recording in a rounded card on top, his webcam
//    below (split), full-face shots for the human beats. It opens on split, so his face is on screen from frame 1.
// 2. The rejected take "This is what a homeowner sees when they open their website" (him reading off the laptop, whispered) is
//    cut: the raw face cam holds no other take of that line (checked by watching + two transcriptions, see report). "Let's
//    actually take a look." now runs into "If I was a homeowner..." (cut between sentences, 0.2 s of raw room tone kept before "If").
// 3. Captions = house component (white + pink on charcoal ring), one y (1400) for the whole reel; no grey/black glow headlines.
// 4. One attention block: the per-scene headlines ("Not convinced. Not sold." etc.) are gone; captions hide while the money graphic runs.
// 5. Money graphic kept as Nick loved it (greys made pure white = brand colours).
// 6. Sound: no music; sparkle removed; cash register kept; fresh house-set downloads (sfx32/r12/v3).
// 7. Our site (Plumbing by Paul) opens on its HERO; business name/logo, phones and the photo caption covered by charcoal bars.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./words_v3";
import { SFX } from "./sfx_v3";
import { FONT, FPS, HAND, SfxTrack, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { HChunk, HWord, PINK as HPINK, CHAR as HCHAR } from "../../house/Captions";
import { interpolate as ip, spring, useCurrentFrame } from "remotion";

const CHAR = "#141414", PINK = "#FF3D8B";
const CAM = "e32/r12/cam_v3.mp4", SCREEN = "e32/r12/screen_v3.mp4";
export const R12V3_FRAMES = 1242;
const END = R12V3_FRAMES / FPS;
const F = (f: number) => f / FPS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;

// ---- footage cuts of cut6 (frames): 101 141 (147 = 6 raw frames inserted before "If") 234 344 459 562 664 751 809 918 1030 1052
type Mode = "split" | "face" | "money";
// v3 review: split through "If I was a homeowner from this plumber's local area," (he points up-right at the site card at 6.2-6.9 s);
// face only from the take join at 7.8 s ("I wouldn't be really convinced or sold") and back to split on "by the looks of the website".
const MODES: [number, Mode][] = [[0, "split"], [F(234), "face"], [F(304), "split"], [F(664), "face"], [F(751), "money"], [F(1030), "split"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };
const M_A = F(751), M_B = F(1030), PAUL = F(1052);

// ---- captions (house): one y for the whole reel, x 160-900; hidden while the money graphic tells the point
const CAP_Y = 1400, CAP_SIZE = 50; // v3 re-review: ONE line per chunk (a 2nd line sat on his lav mic); 50 px is the largest size where every chunk fits x 160-900 and lasts >= 0.8 s
const SPEC = ["How many jobs is this",
  "plumber losing just",
  "because of this website?",
  "Let's actually take a look.",
  "If I was a homeowner from",
  "this plumber's local area,",
  "I wouldn't be really *convinced",
  "or *sold by the looks",
  "of the website.",
  "Now you must be wondering,",
  "why would an *old website",
  "cost actual *jobs?",
  "Well, it's simply because",
  "if your website looks *old",
  "like this one,",
  "people can think that",
  "your plumbing is as *old",
  "as this website.",
  "So they will most probably call",
  "the *next guy down the road.",
  "But how much is this website",
  "costing the plumber?",
  "Let's say they lose two jobs a week",
  "at $300 each.",
  "That is a little over",
  "$30,000 a year.",
  "And trust me, a brand *new",
  "website like this one right here",
  "costs far *less",
  "than the old website",
  "is currently *losing",
  "on a yearly basis."];
const CHUNKS: HChunk[] = (() => {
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
    c.b = k + 1 < raw.length ? Math.min(raw[k + 1].a, last.e + 0.6) : Math.min(END, last.e + 0.6);
    if (c.b < last.e - 0.001) throw new Error(`caption "${c.text}" leaves before its last word ends`);
  });
  return raw;
})();


// ---- house caption style (src/house/Captions.tsx: white words, current word pink + pop, key words pink, charcoal ring), but a
// chunk is ONE line (re-review: a 2nd line sat on the lav mic), centred on the reel's one caption y.
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const Caps2: React.FC<{ W: HWord[]; chunks: HChunk[]; y: number; size: number; hide: [number, number][] }> = ({ W, chunks, y, size, hide }) => {
  const f = useCurrentFrame(); const t = (f + 0.002) / FPS;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const shadow = `${ring(3.5, HCHAR)}, 0 4px 14px rgba(0,0,0,.55)`;
  let curI = -1; c.words.forEach((w) => { if (t >= W[w.i].s) curI = w.i; });
  const lh = size * 1.15;
  return (
    <div style={{ position: "absolute", left: 160, width: 740, top: y - lh / 2, display: "flex", flexWrap: "nowrap", justifyContent: "center",
      fontFamily: "Urbanist, sans-serif", fontWeight: 800, fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
      {c.words.map((w) => {
        const s0 = W[w.i].s; const shown = t >= s0; const isCur = w.i === curI;
        const pop = spring({ frame: f - Math.round(s0 * FPS), fps: FPS, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const scale = !shown ? 1 : isCur ? ip(pop, [0, 1], [0.6, 1.07]) : 1;
        const op = !shown ? 0 : ip(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
        return <span key={w.i} style={{ display: "inline-block", whiteSpace: "nowrap", margin: `0 ${size * 0.19}px`, color: isCur || w.key ? HPINK : "#FFFFFF",
          opacity: op, transform: `scale(${scale})`, transformOrigin: "50% 80%", textShadow: shadow }}>{W[w.i].w}</span>;
      })}
    </div>
  );
};

// ---- screen card (Audit 1 geometry). screen_v3 = 1600x1270 crop of the 2560x1440 recording (source minus 480, 142).
const CARD = { x: 30, y: 150, w: 1020, h: 518 };
const S0 = CARD.w / 950; // base view: Herr's page width (crop x 300-1250), rows 0-482 (header, phones, welcome + pipe photo)
type View = { z: number; x: number; y: number };
const BASE: View = { z: 1, x: 775, y: 241 };
const LOGO: View = { z: 1.55, x: 770, y: 150 }; // logo, tagline, tiled header, phone art
const HEADER: View = { z: 1.3, x: 775, y: 190 }; // "looks old like this one": the tiled header + pipe art
const PIPE: View = { z: 2.1, x: 1122, y: 405 }; // the old pipe photo
const mix = (a: View, b: View, p: number): View => ({ z: a.z + (b.z - a.z) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p });
const tween = (t: number, t0: number, t1: number) => interpolate(t, [t0, t1], [0, 1], { ...clamp, easing: easeInOut });
const C1 = F(101), C3 = F(344), C4 = F(459), C5 = F(562);
const Z1_OUT = [2.62, 3.2] as const; // hook: on the logo, out before the 3.367 cut
const T_LOOKS = at("looks", idx("website", idx("your"))), Z2_IN = [at("can", idx("people")) - 0.05, at("can", idx("people")) + 0.45] as const;
const Z2_OUT = [19.977, 20.517] as const; // out before his cursor circles "as old as this website"
const viewAt = (t: number): View => {
  if (t < C1) {
    const hold = mix(LOGO, { ...LOGO, z: 1.62 }, lerp(t, 0, Z1_OUT[0], 0, 1, Easing.linear));
    return mix(hold, { ...BASE, z: lerp(t, Z1_OUT[0], C1, 1.0, 1.015, Easing.linear) }, tween(t, Z1_OUT[0], Z1_OUT[1]));
  }
  if (t < F(141)) return { ...BASE, z: lerp(t, C1, F(141), 1.0, 1.03, Easing.linear) };
  if (t < F(234)) return { ...BASE, z: lerp(t, F(141), F(234), 1.0, 1.05, Easing.linear) }; // "If I was a homeowner from this plumber's local area,"
  if (t < C3) return { ...BASE, z: lerp(t, F(304), C3, 1.0, 1.04, Easing.linear) }; // "by the looks of the website."
  if (t < C4) return { ...BASE, z: lerp(t, C3, C4, 1.0, 1.05, Easing.linear) };
  if (t < C5) {
    const base = { ...BASE, z: lerp(t, C4, T_LOOKS, 1.0, 1.02, Easing.linear) };
    const held = mix(HEADER, { ...HEADER, z: 1.38 }, lerp(t, T_LOOKS + 0.5, C5, 0, 1, Easing.linear));
    return mix(base, held, tween(t, T_LOOKS - 0.1, T_LOOKS + 0.45));
  }
  if (t < F(664)) {
    const base = { ...BASE, z: lerp(t, C5, Z2_IN[0], 1.0, 1.02, Easing.linear) };
    const held = mix(PIPE, { ...PIPE, z: 2.25 }, lerp(t, Z2_IN[1], Z2_OUT[0], 0, 1, Easing.linear));
    if (t < Z2_OUT[0]) return mix(base, held, tween(t, Z2_IN[0], Z2_IN[1]));
    return mix(held, { ...BASE, z: lerp(t, Z2_OUT[1], F(664), 1.0, 1.03, Easing.linear) }, tween(t, Z2_OUT[0], Z2_OUT[1]));
  }
  return { ...BASE, z: lerp(t, M_B, PAUL, 1.0, 1.02, Easing.linear) }; // "And trust me," (last look at Herr before our site)
};
const HerrCard: React.FC = () => {
  const t = useT();
  const v = viewAt(t);
  const s = S0 * v.z;
  const hw = CARD.w / 2 / s, hh = CARD.h / 2 / s;
  const x = Math.min(Math.max(v.x, hw), 1600 - hw), y = Math.min(Math.max(v.y, hh), 1270 - hh);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 1270, transformOrigin: "0 0",
      transform: `translate(${CARD.w / 2 - x * s}px, ${CARD.h / 2 - y * s}px) scale(${s})` }}>
      <OffthreadVideo src={staticFile(SCREEN)} muted style={{ width: 1600, height: 1270 }} />
    </div>
  );
};
// OUR work: Plumbing by Paul HERO (real 1440x900 capture). Logo, phones, truck/van signs and the names caption under charcoal bars.
const T_HERE = at("right", idx("one", idx("brand")));
const PaulCard: React.FC = () => {
  const t = useT();
  const k = CARD.w / 1440;
  const push = lerp(t, PAUL, END, 1.0, 1.06, Easing.linear);
  return (
    <div style={{ position: "absolute", inset: 0, background: "white", transformOrigin: "50% 45%", transform: `scale(${push})` }}>
      <Img src={staticFile("e32/r12/paul_hero_cov.png")} style={{ position: "absolute", left: 0, top: -40 * k, width: 1440 * k, height: 900 * k }} />
    </div>
  );
};
const ScreenCard: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  if (m !== "split") return null;
  const paul = t >= PAUL;
  const pin = paul ? sp(t, PAUL, { damping: 17, stiffness: 170, mass: 0.7 }) : 1;
  const glow = paul ? lerp(t, T_HERE - 0.03, T_HERE + 0.25, 0, 1) : 0;
  return (
    <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, overflow: "hidden", background: "#B4CCDA",
      boxShadow: `0 0 0 ${5 * glow}px ${PINK}, 0 0 ${46 * glow}px rgba(255,61,139,.45), 0 20px 60px rgba(0,0,0,.45)`,
      transform: paul ? `translateY(${(1 - pin) * -40}px) scale(${0.96 + 0.04 * pin})` : undefined }}>
      {paul ? <PaulCard /> : <HerrCard />}
    </div>
  );
};

// ---- Nick (face camera, 1080x1920). Split: lowered 130 px under the card, still (the card carries the motion); a small
// step in scale at each take join inside a split run so the join reads as a deliberate punch, not a glitch.
type FaceShot = { a: number; b: number; z: number; x: number; y: number; push?: number };
const FACE: FaceShot[] = [
  { a: F(234), b: F(304), z: 1.08, x: 530, y: 900, push: 1.15 }, // "I wouldn't be really convinced or sold": slow push
  { a: F(664), b: F(751), z: 1.1, x: 520, y: 900, push: 1.15 },
];
const SPLIT_Z: [number, number, number][] = [[0, F(101), 1.0], [F(101), F(141), 1.04], [F(141), F(234), 1.0], [F(304), F(344), 1.0], [F(344), F(459), 1.04], [F(459), F(562), 1.0], [F(562), F(664), 1.04],
  [F(1030), F(1052), 1.0], [F(1052), END, 1.04]];
const Nick: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  if (m === "money") return null;
  let transform: string;
  if (m === "face") {
    const s = FACE.find((k) => t >= k.a && t < k.b)!;
    const z = s.push ? lerp(t, s.a, s.b, s.z, s.push, Easing.linear) : s.z;
    transform = `translate(${540 - s.x * z}px, ${960 - s.y * z}px) scale(${z})`;
  } else {
    const z = (SPLIT_Z.find(([a, b]) => t >= a && t < b) ?? [0, 0, 1])[2];
    transform = `translate(${540 * (1 - z)}px, 130px) scale(${z})`;
  }
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform }}>
      <OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

// ---- money: the counter over the dimmed screen (kept from v2, Nick loved it)
const WIN = { top: 200, h: 1090 };
const MoneyScreen: React.FC<{ dim: number }> = ({ dim }) => {
  const t = useT();
  const s = (1080 / 960) * lerp(t, M_A, M_B, 1.0, 1.06, Easing.linear);
  const x = Math.min(Math.max(770, 540 / s), 1600 - 540 / s), y = Math.min(Math.max(484.5, (WIN.h / 2) / s), 1270 - (WIN.h / 2) / s);
  return (
    <div style={{ position: "absolute", left: 0, top: WIN.top, width: 1080, height: WIN.h, overflow: "hidden", background: "#B4CCDA" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 1270, transformOrigin: "0 0",
        transform: `translate(${540 - x * s}px, ${WIN.h / 2 - y * s}px) scale(${s})`, filter: `brightness(${1 - dim}) blur(${3 * dim}px) saturate(${1 - 0.4 * dim})` }}>
        <OffthreadVideo src={staticFile(SCREEN)} muted style={{ width: 1600, height: 1270 }} />
      </div>
    </div>
  );
};
const T_COST = at("costing"), T_SAY = at("Let's", idx("plumber?")), T_TWO = at("two"), T_300 = at("$300"), T_52 = at("That"),
  T_ROLL = at("little"), T_LAND = at("a", idx("$30,000")) - 0.28 /* "thirty thousand" ends ~0.28 s before "a" (envelope) */, T_YEAR = at("year.");
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const SH = "0 4px 24px rgba(20,20,20,.55)";
const Row: React.FC<{ a: number; y: number; children: React.ReactNode }> = ({ a, y, children }) => {
  const t = useT();
  if (t < a - 0.03) return null;
  const s = sp(t, a - 0.03, { damping: 16, stiffness: 230, mass: 0.6 });
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 84, color: "white",
    letterSpacing: -2, opacity: Math.min(1, s * 2.5), transform: `translateX(${70 * (1 - s)}px) scale(${1.08 - 0.08 * s})`, textShadow: SH }}>{children}</div>;
};
const Money: React.FC = () => {
  const t = useT();
  if (t < M_A || t >= M_B) return null;
  const enter = lerp(t, M_A, M_A + 0.35, 0, 1);
  const roll = interpolate(t, [T_ROLL, T_LAND], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  const landed = t >= T_LAND;
  const pop = sp(t, T_LAND, { damping: 10, stiffness: 240, mass: 0.6 });
  const layer = lerp(t, M_A, M_B, 1.0, 1.1, Easing.linear); // v3 review: the slow push made more visible
  const cpush = lerp(t, M_A, M_B, 1.0, 1.12, Easing.linear);
  const q = sp(t, T_COST - 0.03, { damping: 12, stiffness: 240, mass: 0.6 }); // "$ ?" pops in on "costing" (header leads alone ~1 s)
  return (
    <AbsoluteFill style={{ background: CHAR }}>
      <MoneyScreen dim={0.62 * enter} />
      <div style={{ position: "absolute", left: 0, top: WIN.top, width: 1080, height: WIN.h, background: `rgba(20,20,20,${0.45 * enter})` }} />
      <AbsoluteFill style={{ transform: `scale(${layer})`, transformOrigin: "50% 40%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 255, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 80, color: "white", letterSpacing: -1.5, textShadow: SH }}>
          What this site costs
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 210, letterSpacing: -7,
          fontVariantNumeric: "tabular-nums", color: landed ? PINK : "white", transform: `scale(${(landed ? 1 + 0.1 * (1 - pop) : 1) * cpush})`,
          textShadow: landed ? "0 0 40px rgba(255,61,139,.55), 0 6px 30px rgba(20,20,20,.5)" : "0 6px 30px rgba(20,20,20,.5)" }}>
          <span style={{ position: "relative", display: "inline-block" }}>{t < T_ROLL - 0.03 ? <span style={{ display: "inline-block", opacity: Math.min(1, q * 2.5), transform: `scale(${0.7 + 0.3 * q})` }}>$ ?</span> : money(31200 * roll)}<span style={{ position: "absolute", left: "100%", bottom: 34, fontSize: 70, letterSpacing: -2, color: "white", whiteSpace: "nowrap", opacity: t >= T_YEAR - 0.03 ? 1 : 0 }}>/yr</span></span>
        </div>
        {t >= T_SAY - 0.03 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 612, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 88, color: PINK,
            transform: `rotate(-3deg) scale(${0.9 + 0.1 * sp(t, T_SAY - 0.03)})`, opacity: Math.min(1, sp(t, T_SAY - 0.03) * 2.5) }}>let's say (an estimate)</div>
        ) : null}
        <Row a={T_TWO} y={790}>2 jobs a week</Row>
        <Row a={T_300} y={900}><span style={{ color: PINK }}>×</span> $300 each</Row>
        <Row a={T_52} y={1010}><span style={{ color: PINK }}>×</span> 52 weeks</Row>
        <div style={{ position: "absolute", left: 250, right: 250, top: 1135, height: 6, borderRadius: 3, background: "white", transformOrigin: "50% 50%",
          transform: `scaleX(${lerp(t, T_ROLL - 0.1, T_ROLL + 0.25, 0, 1)})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1160, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 80, color: "white", textShadow: SH,
          opacity: lerp(t, T_LAND, T_LAND + 0.2, 0, 1) }}>= $31,200</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const R12v3: React.FC = () => (
  <AbsoluteFill style={{ background: CHAR }}>
    <Nick />
    <ScreenCard />
    <Money />
    <Caps2 W={WORDS} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} hide={[[M_A, Math.max(M_B, at("And", idx("year.")))]]} />
    <Audio src={staticFile("e32/r12/voice_v3.wav")} />
    <SfxTrack rows={SFX} dir="sfx32/r12/v3" />
  </AbsoluteFill>
);
export const R12V3_TIMELINE = { END, MODES, CHUNKS: CHUNKS.map((c) => ({ a: +c.a.toFixed(2), b: +c.b.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.text })) };
void easeOut;
