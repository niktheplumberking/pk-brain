// pk31: edit system after Nick's 30 Nov review (pka-video-edit rules 13-24, plan 2026-11-30 Revision 1).
// What changed vs pk29/pk30: shown things are BIG and full-screen (light canvas = Db, dark gold explainer = M8I,
// photoreal still = N21, real objects = De); dark-glass pills/cards are not used as the main language; captions sit at ONE
// fixed y, low (63-66% H), and change colour ONCE per word (upcoming -> spoken), with a travelling highlighter (De) for the
// active word; the camera is a static centring reframe per shot plus eased moves only on a reason word; sound effects are
// placed by tools/content/edit/sfx_level.py. Ref per component is noted on each one. snap_AQNt0 is never used.
// Kept from pk29/lib29.tsx: useT (+0.002 frame guard), sp (calm spring), cut-safe chunking idea.
import React from "react";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/urbanist/800.css";
import "@fontsource/urbanist/900.css";
import "@fontsource/caveat/700.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 30;
export const FONT = "Urbanist, sans-serif";
export const HAND = "Caveat, cursive";
export const GFONT = "Roboto, Arial, sans-serif";
export const INK = "#111111";
export const CANVAS = "#F6F3F7"; // Db light canvas (measured)
export const DARK = "#0A0806"; // M8I background (measured)
export const GOLD = "#FF3D8B"; // accent = PK hot pink (Nick 30 Nov; name kept for old code)
export const MARKER = "#FF3D8B"; // marker = PK hot pink, white text on it (Nick 30 Nov)
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const useT = () => (useCurrentFrame() + 0.002) / useVideoConfig().fps;
export const sp = (t: number, a: number, cfg = { damping: 18, stiffness: 200, mass: 0.6 }) =>
  t < a ? 0 : spring({ frame: Math.round((t - a) * FPS), fps: FPS, config: cfg });
export const lerp = (t: number, a: number, b: number, v0: number, v1: number, e = easeOut) =>
  interpolate(t, [a, b], [v0, v1], { ...clamp, easing: e });

export type Word = { w: string; s: number; e: number };

// ---------------------------------------------------------------- camera
/** One face shot: static centring reframe (z, focus x/y in the 1080x1920 layer), optional eased push on a reason word. */
export type Shot = { a: number; b: number; z: number; x: number; y: number; push?: { at: number; d: number; z: number; why: string } };
const fillOk = (z: number, x: number, y: number) => x - 540 / z >= -0.5 && x + 540 / z <= 1080.5 && y - 960 / z >= -0.5 && y + 960 / z <= 1920.5;
export const shotTransform = (s: Shot, t: number) => {
  let z = s.z;
  if (s.push && t >= s.push.at) z = lerp(t, s.push.at, s.push.at + s.push.d, s.z, s.push.z, easeInOut);
  if (!fillOk(z, s.x, s.y)) throw new Error(`shot ${s.a}: frame not filled at z ${z} (x ${s.x}, y ${s.y})`);
  return `translate(${540 - s.x * z}px, ${960 - s.y * z}px) scale(${z})`;
};
/** The camera layer for face shots. `src` is 1080x1920 (or larger, scaled to fill). */
export const Cam: React.FC<{ src: string; shots: Shot[] }> = ({ src, shots }) => {
  const t = useT();
  const s = shots.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions (pk31 spec, review round 3)
// ONE line, 1-3 words, one fixed y, one font size. SYNC WINS: a chunk appears exactly on its first word's onset and
// never leaves before its last word ends; it stays up through the silence until the next chunk (or the window end).
// Each word changes ONCE on its own onset: upcoming = white 55% with a soft dark shadow (readable on his white shirt),
// spoken = charcoal 100% with a white glow. No marker, no blur, no movement; 2-frame opacity cut in/out.
// Targets >= 0.7 s and <= 20 cps are met by merging chunks in the SPEC; `chunkReport` lists any chunk that cannot be
// (speech faster than the rule) so the plan can log it.
export type Chunk = { a: number; b: number; words: { i: number; key: boolean }[]; text: string };
export const CAP_MIN = 0.7, CAP_CPS = 20, CAP_SIZE = 84;
// `allow4` (optional, additive): chunk texts that may hold 4 words, only where the 3-word cap cannot avoid a flash
// (logged per reel in its plan). Without it the 3-word cap is unchanged.
export const buildChunks31 = (W: Word[], spec: string[], show: [number, number][], allow4: string[] = []): Chunk[] => {
  let i = 0;
  const raw = spec.map((line) => {
    const words = line.split(" ").filter(Boolean).map((tok) => {
      const key = tok.startsWith("*"); const clean = tok.replace(/^\*/, "");
      if (!W[i] || W[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${W[i]?.w}" (#${i})`);
      return { i: i++, key };
    });
    if (words.length > (allow4.includes(line) ? 4 : 3)) throw new Error(`caption chunk "${line}" has more than 3 words`);
    return { a: 0, b: 0, words, text: words.map((w) => W[w.i].w).join(" ") };
  });
  if (i !== W.length) throw new Error(`caption spec covers ${i} of ${W.length} words`);
  const win = (t: number) => show.find(([a, b]) => t >= a - 0.05 && t < b);
  const out: Chunk[] = [];
  show.forEach((wn) => {
    const cs = raw.filter((c) => win(W[c.words[0].i].s) === wn);
    cs.forEach((c) => { c.a = Math.max(wn[0], W[c.words[0].i].s); });
    cs.forEach((c, k) => {
      const last = W[c.words[c.words.length - 1].i];
      const nx = cs[k + 1];
      c.b = nx ? nx.a : Math.min(wn[1], Math.max(last.e + 0.5, c.a + CAP_MIN));
      if (c.b < last.e) throw new Error(`caption "${c.text}" would leave before its last word ends`);
      out.push(c);
    });
  });
  return out;
};
export const chunkReport = (W: Word[], chunks: Chunk[]) => chunks.map((c) => {
  const d = c.b - c.a, cps = c.text.length / d;
  return { a: +c.a.toFixed(3), b: +c.b.toFixed(3), d: +d.toFixed(2), cps: +cps.toFixed(1), ok: d >= CAP_MIN - 0.001 && cps <= CAP_CPS + 0.05, text: c.text,
    lastLit: +(W[c.words[c.words.length - 1].i].s).toFixed(3) };
});

// Optional outline look (added 30 Nov for the #7 v3 skit, additive: without `look` nothing changes). Every word gets a solid
// outline ring (text-shadow ring, `px` wide) plus a soft drop shadow; upcoming words take `upcoming`, spoken words the
// accent. Use it when the captions sit on a light, busy background (jeans, cream chair) where white 55% cannot be read.
export type CapLook = { upcoming: string; stroke: string; px: number };
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
export const Captions31: React.FC<{ W: Word[]; chunks: Chunk[]; y: number; accent?: string; maxW?: number; look?: CapLook }> =
  ({ W, chunks, y, accent, maxW = 900, look }) => {
    const t = useT();
    const c = chunks.find((x) => t >= x.a && t < x.b);
    if (!c) return null;
    const op = interpolate(t, [c.a, c.a + 2 / FPS, c.b - 2 / FPS, c.b], [0, 1, 1, 0], clamp); // 2-frame cut in and out
    if (c.text.length * CAP_SIZE * 0.55 > maxW * 1.12) throw new Error(`caption "${c.text}" is too wide for one line at ${CAP_SIZE}px`);
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
        fontFamily: FONT, fontWeight: 800, fontSize: CAP_SIZE, letterSpacing: -1.6, lineHeight: 1.1, whiteSpace: "nowrap", opacity: op }}>
        {c.words.map((w) => {
          const spoken = t >= W[w.i].s;
          return (
            <span key={w.i} style={{ margin: `0 ${CAP_SIZE * 0.12}px`,
              color: spoken ? (w.key && accent ? accent : INK) : look ? look.upcoming : "rgba(255,255,255,.55)",
              textShadow: look ? `${ring(look.px, look.stroke)}, 0 ${look.px + 2}px 10px rgba(0,0,0,.55)`
                : spoken ? "0 0 16px rgba(255,255,255,.95), 0 0 5px rgba(255,255,255,.95)" : "0 2px 10px rgba(0,0,0,.45), 0 0 3px rgba(0,0,0,.35)" }}>{W[w.i].w}</span>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- framed shot (main_components phone card + Db canvas)
/** THE fix for an off-centre take: his video inside a big rounded frame (>= 86% W) on the light canvas. The video is
 *  cropped inside the frame so his face is centred (eyes on the frame's upper third) without a camera zoom past the cap.
 *  Static crop (no face tracking). Throws if the crop would show past the video edge.
 *  `solid` (opt-in, review 30 Nov): the frame is fully opaque on its first frame (only the 0.96 -> 1 settle remains). */
export const FramedCam: React.FC<{ src: string; a: number; b: number; face: { x: number; eyes: number }; z: number;
  top?: number; w?: number; h?: number; breathe?: number; solid?: boolean }> = ({ src, a, b, face, z, top = 500, w = 930, h = 940, breathe = 0.03, solid }) => {
  const t = useT();
  let tx = w / 2 - face.x * z;
  const ty = h / 3 - face.eyes * z;
  if (tx > 0) tx = 0; // video's left edge reached: face sits left of frame centre by face.x*z - w/2 (logged in the plan)
  if (tx + 1080 * z < w || ty > 0 || ty + 1920 * z < h) throw new Error(`FramedCam ${a}: crop leaves the video (tx ${tx}, ty ${ty}, z ${z})`);
  const s = lerp(t, a, b, 1, 1 + breathe, Easing.bezier(0.33, 0, 0.2, 1));
  const enter = sp(t, a, { damping: 18, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, borderRadius: 48, overflow: "hidden",
      boxShadow: "0 40px 90px rgba(30,30,60,.22), 0 8px 20px rgba(30,30,60,.12)", background: "#ddd",
      transform: `scale(${s * (0.96 + 0.04 * enter)})`, opacity: solid ? 1 : Math.min(1, enter * 3) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        <OffthreadVideo src={staticFile(src)} muted style={{ width: 1080, height: 1920 }} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- kinetic type (Db: words land as he says them)
/** Words build in place as spoken: each word goes from faint to solid ONCE at its onset (no second colour step).
 *  `mark` words get a highlighter swipe behind them (De), `gold` words are solid gold on dark scenes. */
export const Kinetic: React.FC<{ W: Word[]; from: number; to: number; size: number; dark?: boolean; mark?: string[]; gold?: string[];
  weight?: number; style?: React.CSSProperties; faint?: number; hideUnspoken?: boolean }> =
  ({ W, from, to, size, dark, mark = [], gold = [], weight = 800, style, faint = 0.16, hideUnspoken }) => {
    const t = useT();
    const ws = W.slice(from, to + 1).map((w, k) => ({ ...w, k }));
    return (
      // a headline with a marker gets wider line spacing (review 30 Nov: a descender of the line above touched the pink box below);
      // each word box keeps line-height 1.06 so the marker band stays on the glyphs (MARK_TOP / MARK_BOTTOM)
      <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: mark.length ? MARK_LINE : 1.06, letterSpacing: -size * 0.035, textAlign: "center", ...style }}>
        {ws.map((w) => {
          const clean = w.w.replace(/[.,?!]/g, "");
          const on = t >= w.s - 0.03;
          const g = lerp(t, w.s - 0.03, w.s + 0.07, 0, 1);
          const isMark = mark.includes(clean), isGold = gold.includes(clean);
          const base = dark ? (isGold ? GOLD : "#FFFFFF") : INK;
          const box: React.CSSProperties = { position: "relative", display: "inline-block", lineHeight: 1.06, margin: `0 ${size * 0.11}px`, transform: `translateY(${8 * (1 - g)}px)` };
          if (isMark) {
            // one change per word (independent review 30 Nov: the old `m > 0.5` switch left white letters past the marker edge on
            // the light canvas for 1-2 frames): the word goes straight from its unspoken state to white-on-pink, revealed by the
            // same left-to-right wipe as the marker, so white text only ever sits on the marker
            const m = t < w.s - 0.03 ? 0 : lerp(t, w.s - 0.03, w.s - 0.03 + 5 / FPS, 0, 1);
            return <span key={w.k} style={box}><MarkWipe m={m} base={base} under={hideUnspoken ? 0 : faint}>{w.w}</MarkWipe></span>;
          }
          if (hideUnspoken && !on) return <span key={w.k} style={{ display: "inline-block", lineHeight: 1.06, margin: `0 ${size * 0.11}px`, opacity: 0 }}>{w.w}</span>;
          return (
            <span key={w.k} style={box}>
              <span style={{ position: "relative", color: base, opacity: on ? 1 : faint,
                textShadow: dark && isGold && on ? "0 0 28px rgba(255,61,139,.55)" : undefined }}>{w.w}</span>
            </span>
          );
        })}
      </div>
    );
  };

/** Pink marker + white text revealed by ONE left-to-right wipe (m 0..1). The part not yet wiped shows the unspoken state
 *  (`base` colour at `under` opacity). The marker band covers the whole glyph height (ascenders to descenders, plus the
 *  -1.5deg tilt), so no white letter pixel can sit outside the pink. Sizes in em (the font size it inherits).
 *  Used by Kinetic, R5 NegScene and realsites31 (KineticP, MarkW). */
export const MarkWipe: React.FC<{ m: number; base?: string; under?: number; children: React.ReactNode; pad?: number; tilt?: number }> =
  ({ m, base = INK, under = 0.16, children, pad, tilt = -1.5 }) => {
    const px = pad !== undefined ? `${pad}px` : "0.08em";
    return (
      <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
        {/* while the wipe runs, the unwiped text starts 0.12 em right of the marker front (front = -pad + m * (width + 2 pad)),
            so dark letters never touch the pink (R10 review 30 Nov, pixel scan) */}
        <span style={{ position: "relative", color: base, opacity: under,
          clipPath: m > 0 && m < 1 ? `inset(-0.4em -0.2em -0.4em calc(${m * 100}% + ${2 * m - 1} * ${px} + 0.12em))` : `inset(-0.4em -0.2em -0.4em ${m * 100}%)` }}>{children}</span>
        {m > 0 ? (
          <span style={{ position: "absolute", left: `calc(-1 * ${px})`, right: `calc(-1 * ${px})`, top: "-0.4em", bottom: "-0.4em", clipPath: `inset(0 ${(1 - m) * 100}% 0 0)` }}>
            <span style={{ position: "absolute", left: 0, right: 0, top: `${0.4 + MARK_TOP}em`, bottom: `${0.4 + MARK_BOTTOM}em`, background: MARKER,
              borderRadius: "0.1em", transform: `rotate(${tilt}deg)` }} />
            <span style={{ position: "absolute", left: px, top: "0.4em", color: "#FFFFFF", whiteSpace: "nowrap" }}>{children}</span>
          </span>
        ) : null}
      </span>
    );
  };
/** marker band edges in em from the line box top / bottom (Urbanist 800 ink, checked on frame strips 30 Nov) */
export const MARK_TOP = 0.1, MARK_BOTTOM = -0.18;
/** line spacing of a kinetic headline that has a marker: >= 0.1 em clear between a pink box and the line above or below it */
export const MARK_LINE = 1.24;

// ---------------------------------------------------------------- scene stages
/** Scene window helper: renders children only inside [a, b). Entry is a hard cut (refs: no cross-fades). */
export const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  return t >= a && t < b ? <>{children}</> : null;
};
/** Db light canvas: #F6F3F7, the whole layer slowly zooms OUT (Db 1.0 -> 0.76 over ~40 f; calmer here: -6% per scene). */
export const LightStage: React.FC<{ a: number; b: number; children: React.ReactNode; breathe?: number }> = ({ a, b, children, breathe = 0.06 }) => {
  const t = useT();
  const z = lerp(t, a, b, 1.0, 1 - breathe, Easing.bezier(0.33, 0, 0.2, 1));
  return (
    <AbsoluteFill style={{ background: CANVAS }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
/** M8I dark explainer: near-black with a PK pink glow rising from the bottom edge, fine film grain (boils at 8 fps). */
export const DarkStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 4);
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 38% at 50% 104%, rgba(255,61,139,.34) 0%, rgba(200,30,100,.14) 38%, rgba(10,8,6,0) 70%)" }} />
      <Grain seed={seed} opacity={0.07} />
      {children}
    </AbsoluteFill>
  );
};
export const Grain: React.FC<{ seed: number; opacity: number }> = ({ seed, opacity }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" /></filter>
    <rect width="100%" height="100%" filter={`url(#g${seed})`} />
  </svg>
);
/** Db white flash dip into a new full scene: 1 pure-white frame, then the scene fades up from white over 13 f. */
export const FlashDip: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  if (t < at || t >= at + 14 / FPS) return null;
  const op = t < at + 1 / FPS ? 1 : interpolate(t, [at + 1 / FPS, at + 14 / FPS], [1, 0], { ...clamp, easing: easeOut });
  return <AbsoluteFill style={{ background: "white", opacity: op }} />;
};

// ---------------------------------------------------------------- N21: photoreal still, slow push, grain
export const BrollStill: React.FC<{ a: number; b: number; src: string; from?: number; to?: number; origin?: string; children?: React.ReactNode }> =
  ({ a, b, src, from = 1.0, to = 1.07, origin = "50% 70%", children }) => {
    const t = useT();
    const f = useCurrentFrame();
    if (t < a || t >= b) return null;
    const z = lerp(t, a, b, from, to, Easing.linear);
    return (
      <AbsoluteFill style={{ background: "black" }}>
        <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: origin }}>
          <Img src={staticFile(src)} style={{ width: 1080, height: 1920, objectFit: "cover" }} />
        </AbsoluteFill>
        <Grain seed={Math.floor(f / 3)} opacity={0.1} />
        {children}
      </AbsoluteFill>
    );
  };

// ---------------------------------------------------------------- M8I: speaker polaroid PIP (live video, crop on his face)
export const Polaroid: React.FC<{ src: string; x: number; y: number; w: number; h: number; rot: number; focus: (t: number) => { x: number; y: number; z: number }; enter?: number }> =
  ({ src, x, y, w, h, rot, focus, enter }) => {
    const t = useT();
    const f = focus(t);
    const s = enter === undefined ? 1 : sp(t, enter, { damping: 15, stiffness: 220, mass: 0.6 });
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w + 24, padding: 12, paddingBottom: 46, background: "#F4F1EA", borderRadius: 6,
        boxShadow: "0 30px 60px rgba(0,0,0,.55), 0 6px 14px rgba(0,0,0,.4)", transform: `rotate(${rot}deg) translateY(${(1 - s) * 80}px) scale(${0.9 + 0.1 * s})`, opacity: Math.min(1, s * 2) }}>
        <div style={{ width: w, height: h, overflow: "hidden", position: "relative", background: "#222" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0",
            transform: `translate(${w / 2 - f.x * f.z}px, ${h / 2 - f.y * f.z}px) scale(${f.z})` }}>
            <OffthreadVideo src={staticFile(src)} muted style={{ width: 1080, height: 1920 }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 8, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 30, color: "#2a2620" }}>Nick</div>
      </div>
    );
  };

// ---------------------------------------------------------------- icons (SVG, no emoji)
export const PersonIcon: React.FC<{ size: number; color: string; fill?: string; glow?: number; stroke?: number }> = ({ size, color, fill = "none", glow = 0, stroke = 3 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${glow}px rgba(255,61,139,.85))` : undefined }}>
    <circle cx={24} cy={24} r={22} fill={fill} stroke={color} strokeWidth={stroke} />
    <circle cx={24} cy={19} r={6.5} fill="none" stroke={fill === "none" ? color : DARK} strokeWidth={stroke} />
    <path d="M12.5 37c2.3-6 6.6-9 11.5-9s9.2 3 11.5 9" fill="none" stroke={fill === "none" ? color : DARK} strokeWidth={stroke} strokeLinecap="round" />
  </svg>
);
export const Check: React.FC<{ size: number; color?: string }> = ({ size, color = DARK }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Stars: React.FC<{ size: number; n?: number }> = ({ size, n = 5 }) => (
  <span style={{ display: "inline-flex", gap: size * 0.08 }}>
    {Array.from({ length: n }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path d="M12 2.2l2.95 6.3 6.9.75-5.15 4.7 1.45 6.85L12 17.3l-6.15 3.5 1.45-6.85L2.15 9.25l6.9-.75z" fill="#FBBC04" /></svg>
    ))}
  </span>
);
/** Scalloped "verified" seal with a check (as on Google's own Local Services Ads page). */
export const VerifiedSeal: React.FC<{ size: number }> = ({ size }) => {
  const pts: string[] = [];
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; const r = i % 2 ? 10.2 : 11.8; pts.push(`${12 + r * Math.cos(a)},${12 + r * Math.sin(a)}`); }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 4px 10px rgba(26,115,232,.35))" }}>
      <polygon points={pts.join(" ")} fill="#1A73E8" strokeLinejoin="round" />
      <path d="M7.6 12.3l3 3 5.8-6" fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
export const PhoneGlyph: React.FC<{ size: number; color?: string }> = ({ size, color = "#1A73E8" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill={color} /></svg>
);

// ---------------------------------------------------------------- real-UI replica: Google Local Services ad unit
/** Layout measured from Google's own Local Services Ads page (business.google.com/us/ad-solutions/local-service-ads/,
 *  Playwright capture 30 Nov): photo on top, scalloped blue verified seal over the photo's bottom-left corner, blue
 *  business name, 5 yellow stars + "Sponsored", two grey detail lines, blue phone glyph right. Business name is generic. */
export const LsaCard: React.FC<{ w: number; photo: string; name: string; lines?: string[]; badge?: boolean; stars?: boolean }> = ({ w, photo, name, lines = [], badge = true, stars = true }) => {
  const k = w / 860;
  return (
    <div style={{ width: w, background: "white", borderRadius: 34 * k, boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)", position: "relative", fontFamily: GFONT }}>
      <div style={{ height: 520 * k, borderRadius: `${34 * k}px ${34 * k}px 0 0`, overflow: "hidden" }}>
        <Img src={staticFile(photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
      </div>
      {badge ? <div style={{ position: "absolute", left: -34 * k, top: 452 * k }}><VerifiedSeal size={128 * k} /></div> : null}
      <div style={{ padding: `${46 * k}px ${50 * k}px ${44 * k}px ${50 * k}px`, position: "relative" }}>
        <div style={{ color: "#1A73E8", fontSize: 50 * k, fontWeight: 500, letterSpacing: -0.3 }}>{name}</div>
        {stars ? <div style={{ display: "flex", alignItems: "center", gap: 14 * k, marginTop: 14 * k, color: "#5f6368", fontSize: 34 * k }}>
          <Stars size={36 * k} /><span>·</span><span>Sponsored</span>
        </div> : null}
        {lines.length ? <div style={{ marginTop: 26 * k, color: "#5f6368", fontSize: 34 * k, lineHeight: 1.4 }}>{lines.map((l, j) => <div key={j}>{l}</div>)}</div> : null}
        <div style={{ position: "absolute", right: 56 * k, bottom: 64 * k }}><PhoneGlyph size={64 * k} /></div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- sound effects
export type SfxRow = { file: string; at: number; from: number; vol: number; dur?: number };
/** dur (s): cut the tail so effects never overlap; the last 4 frames fade out (no click). */
export const SfxTrack: React.FC<{ rows: readonly SfxRow[]; dir: string }> = ({ rows, dir }) => (
  <>
    {rows.map((r, k) => {
      const n = r.dur ? Math.round(r.dur * FPS) : undefined;
      return (
        <Sequence key={k} from={Math.round(r.at * FPS)} durationInFrames={n} layout="none">
          <Audio src={staticFile(`${dir}/${r.file}`)} startFrom={Math.round(r.from * FPS)}
            volume={(f) => (n ? r.vol * interpolate(f, [n - 4, n], [1, 0], clamp) : r.vol)} />
        </Sequence>
      );
    })}
  </>
);

export const rnd = random;
