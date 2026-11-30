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
export const GOLD = "#FFC23D"; // one accent family per reel: gold/yellow (M8I gold, De/N21 yellow)
export const MARKER = "#FFD43B"; // highlighter yellow (De "edit your videos" marker)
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

// ---------------------------------------------------------------- captions (fixed y, one colour change, travelling marker)
export type Chunk = { a: number; b: number; words: { i: number; key: boolean }[] };
/** spec lines: words in order, "*" = keyword line. Chunks show only inside `show` windows (face shots); a chunk never
 *  crosses a window edge. Display: from its first word (-0.04 s, or the window start) to the next chunk / last word + 0.5 s. */
export const buildChunks31 = (W: Word[], spec: string[], show: [number, number][]): Chunk[] => {
  let i = 0;
  const raw = spec.map((line) => ({
    a: 0, b: 0,
    words: line.split(" ").filter(Boolean).map((tok) => {
      const key = tok.startsWith("*"); const clean = tok.replace(/^\*/, "");
      if (!W[i] || W[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${W[i]?.w}" (#${i})`);
      return { i: i++, key };
    }),
  }));
  if (i !== W.length) throw new Error(`caption spec covers ${i} of ${W.length} words`);
  const win = (t: number) => show.find(([a, b]) => t >= a - 0.05 && t < b);
  const out: Chunk[] = [];
  raw.forEach((c) => {
    const w0 = W[c.words[0].i];
    const wn = win(w0.s);
    if (!wn) return; // spoken during a full-screen scene: that scene carries the words
    c.a = Math.max(wn[0], w0.s - 0.04);
    out.push(c);
  });
  out.forEach((c, k) => {
    const last = W[c.words[c.words.length - 1].i];
    const wn = win(W[c.words[0].i].s)!;
    const nx = out[k + 1];
    let b = last.e + 0.5;
    if (nx && nx.a - last.e < 0.9) b = nx.a; // reading time: hold until the next chunk when he keeps talking
    c.b = Math.min(b, wn[1]);
  });
  return out;
};

export const Captions31: React.FC<{ W: Word[]; chunks: Chunk[]; y: number; hide?: [number, number][]; maxW?: number; flat?: [number, number][] }> =
  ({ W, chunks, y, hide = [], maxW = 820, flat = [] }) => {
    const t = useT();
    if (hide.some(([a, b]) => t >= a && t < b)) return null;
    const c = chunks.find((x) => t >= x.a && t < x.b);
    if (!c) return null;
    const sIn = sp(t, c.a, { damping: 18, stiffness: 220, mass: 0.6 });
    const outP = interpolate(t, [c.b - 3 / FPS, c.b], [0, 1], clamp);
    const blur = 10 * (1 - Math.min(1, sIn * 1.5)) + 8 * outP;
    const op = Math.min(1, sIn * 2.2) * (1 - outP);
    // active word = the last word whose onset has passed (until the next onset); marker swipes L->R in 4 f
    let act = -1;
    for (const w of c.words) if (t >= W[w.i].s - 0.03) act = w.i;
    const k0 = c.words.findIndex((w) => w.key);
    // `flat` windows: one small line only (a held prop sits right above the band, e.g. the hook paper)
    const isFlat = flat.some(([a, b]) => c.a >= a && c.a < b);
    const lines = isFlat || k0 <= 0 ? [c.words] : [c.words.slice(0, k0), c.words.slice(k0)];
    const SM = 74, KEY = 116;
    const est = (ws: { i: number; key: boolean }[], big: boolean) => ws.reduce((a, w) => a + (W[w.i].w.length * 0.56 + 0.32) * (big && w.key ? KEY : SM), 0);
    const word = (w: { i: number; key: boolean }, size: number) => {
      const ww = W[w.i];
      const spoken = t >= ww.s - 0.03;
      const m = w.i === act ? interpolate(t, [ww.s - 0.03, ww.s - 0.03 + 4 / FPS], [0, 1], { ...clamp, easing: easeOut }) : 0;
      return (
        <span key={w.i} style={{ position: "relative", display: "inline-block", fontSize: size, margin: `0 ${size * 0.12}px` }}>
          <span style={{ position: "absolute", left: -size * 0.1, top: size * 0.14, bottom: size * 0.04, width: `calc(${m * 100}% + ${size * 0.2 * m}px)`,
            background: MARKER, borderRadius: size * 0.12, transform: "rotate(-1.2deg)" }} />
          <span style={{ position: "relative", color: INK, opacity: spoken ? 1 : 0.32,
            textShadow: "0 0 14px rgba(255,255,255,.9), 0 0 4px rgba(255,255,255,.9)" }}>{ww.w}</span>
        </span>
      );
    };
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: y, fontFamily: FONT, textAlign: "center", opacity: op,
        filter: blur > 0.2 ? `blur(${blur}px)` : undefined, transform: `translateY(-50%) translateY(${12 * (1 - sIn)}px)` }}>
        {lines.map((ws, li) => {
          const big = isFlat ? false : lines.length === 1 ? ws.some((w) => w.key) : li === 1;
          const fit = Math.min(1, maxW / est(ws, big));
          return (
            <div key={li} style={{ display: "flex", justifyContent: "center", alignItems: "baseline", whiteSpace: "nowrap", lineHeight: 1.08,
              transform: `scale(${fit})`, fontWeight: big ? 900 : 800, letterSpacing: big ? -3 : -1.2 }}>
              {ws.map((w) => word(w, big && w.key ? KEY : SM))}
            </div>
          );
        })}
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
      <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.06, letterSpacing: -size * 0.035, textAlign: "center", ...style }}>
        {ws.map((w) => {
          const clean = w.w.replace(/[.,?!]/g, "");
          const on = t >= w.s - 0.03;
          const g = lerp(t, w.s - 0.03, w.s + 0.07, 0, 1);
          const isMark = mark.includes(clean), isGold = gold.includes(clean);
          const m = isMark ? lerp(t, w.s, w.s + 5 / FPS, 0, 1) : 0;
          const base = dark ? (isGold ? GOLD : "#FFFFFF") : INK;
          if (hideUnspoken && !on) return <span key={w.k} style={{ display: "inline-block", margin: `0 ${size * 0.11}px`, opacity: 0 }}>{w.w}</span>;
          return (
            <span key={w.k} style={{ position: "relative", display: "inline-block", margin: `0 ${size * 0.11}px`, transform: `translateY(${8 * (1 - g)}px)` }}>
              {isMark ? <span style={{ position: "absolute", left: -size * 0.08, top: size * 0.18, bottom: size * 0.02, width: `calc(${m * 100}% + ${size * 0.16 * m}px)`,
                background: MARKER, borderRadius: size * 0.1, transform: "rotate(-1.5deg)" }} /> : null}
              <span style={{ position: "relative", color: base, opacity: on ? 1 : faint,
                textShadow: dark && isGold && on ? "0 0 28px rgba(255,180,40,.55)" : undefined }}>{w.w}</span>
            </span>
          );
        })}
      </div>
    );
  };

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
/** M8I dark explainer: near-black with a warm gold glow rising from the bottom edge, fine film grain (boils at 8 fps). */
export const DarkStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 4);
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 38% at 50% 104%, rgba(255,170,40,.42) 0%, rgba(255,140,20,.16) 38%, rgba(10,8,6,0) 70%)" }} />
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
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${glow}px rgba(255,180,40,.85))` : undefined }}>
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
export const LsaCard: React.FC<{ w: number; photo: string; name: string; lines: [string, string] }> = ({ w, photo, name, lines }) => {
  const k = w / 860;
  return (
    <div style={{ width: w, background: "white", borderRadius: 34 * k, boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)", position: "relative", fontFamily: GFONT }}>
      <div style={{ height: 520 * k, borderRadius: `${34 * k}px ${34 * k}px 0 0`, overflow: "hidden" }}>
        <Img src={staticFile(photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
      </div>
      <div style={{ position: "absolute", left: -34 * k, top: 452 * k }}><VerifiedSeal size={128 * k} /></div>
      <div style={{ padding: `${46 * k}px ${50 * k}px ${44 * k}px ${50 * k}px`, position: "relative" }}>
        <div style={{ color: "#1A73E8", fontSize: 50 * k, fontWeight: 500, letterSpacing: -0.3 }}>{name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 * k, marginTop: 14 * k, color: "#5f6368", fontSize: 34 * k }}>
          <Stars size={36 * k} /><span>·</span><span>Sponsored</span>
        </div>
        <div style={{ marginTop: 26 * k, color: "#5f6368", fontSize: 34 * k, lineHeight: 1.4 }}>{lines[0]}<br />{lines[1]}</div>
        <div style={{ position: "absolute", right: 56 * k, bottom: 64 * k }}><PhoneGlyph size={64 * k} /></div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- sound effects
export type SfxRow = { file: string; at: number; from: number; vol: number };
export const SfxTrack: React.FC<{ rows: readonly SfxRow[]; dir: string }> = ({ rows, dir }) => (
  <>
    {rows.map((r, k) => (
      <Sequence key={k} from={Math.round(r.at * FPS)} layout="none">
        <Audio src={staticFile(`${dir}/${r.file}`)} volume={r.vol} startFrom={Math.round(r.from * FPS)} />
      </Sequence>
    ))}
  </>
);

export const rnd = random;
