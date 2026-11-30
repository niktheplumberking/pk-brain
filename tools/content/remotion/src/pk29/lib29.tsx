// pk29: edit system after Nick's 29 Nov review (rules: pka-video-edit "Nick's review of the first edits", measured spec:
// rules/content-ops/edit-refs-breakdown.md). No opacity cross-fades between scenes, no emoji, one focal element at a time.
import React from "react";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/urbanist/800.css";
import "@fontsource/urbanist/900.css";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const PINK = "#FF3D8B";
export const CHARCOAL = "#141414";
export const CANVAS = "#F6F3F7";
export const FONT = "Urbanist, sans-serif";
export const FPS = 30;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1); // expo-like out
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1); // cubic in-out
// +0.002 frame: cut times are typed to 4 decimals (3.1667 for frame 95 = 3.16667), so without it the layout would switch
// one frame AFTER the footage cut (reviewer 29 Nov: 1-frame glitches at 5 cuts). Never moves anything by a whole frame.
export const useT = () => (useCurrentFrame() + 0.002) / useVideoConfig().fps;
export const within = (t: number, w: [number, number][]) => w.some(([a, b]) => t >= a && t < b);

/** Spring 0..1 that starts at time a (calm bounce: < 3% overshoot, settles in ~8 f). */
export const sp = (t: number, a: number, cfg = { damping: 18, stiffness: 200, mass: 0.6 }) =>
  t < a ? 0 : spring({ frame: Math.round((t - a) * FPS), fps: FPS, config: cfg });

// ---------- Camera / focus track ----------
// A move eases from the previous value to its target over [t, t + d]; d = 0 is a hard jump (on a cut).
export type Move = { t: number; z: number; x: number; y: number; d: number; e?: "out" | "inout" };
export const track = (moves: Move[], t: number) => {
  let cur = { z: moves[0].z, x: moves[0].x, y: moves[0].y };
  for (let i = 1; i < moves.length; i++) {
    const m = moves[i];
    if (t < m.t) break;
    const p = m.d <= 0 ? 1 : interpolate(t, [m.t, m.t + m.d], [0, 1], { ...clamp, easing: m.e === "out" ? easeOut : easeInOut });
    cur = { z: cur.z + (m.z - cur.z) * p, x: cur.x + (m.x - cur.x) * p, y: cur.y + (m.y - cur.y) * p };
  }
  return cur;
};
/** CSS transform that shows point (x, y) of a W x H layer at the layer's own (cx, cy), zoomed z. */
export const focusTransform = (z: number, x: number, y: number, cx: number, cy: number) =>
  `translate(${cx - x * z}px, ${cy - y * z}px) scale(${z})`;

// ---------- Karaoke captions ----------
export type Word = { w: string; s: number; e: number };
type Chunk = { words: { i: number; key: boolean }[]; a: number; b: number };
/** spec: list of chunk strings in word order; "*" before a word = keyword line. Words must match WORDS in order. */
/** cuts (output seconds): a caption never carries over a footage cut once its last word is spoken (reviewer 29 Nov). */
export const buildChunks = (WORDS: Word[], spec: string[], cuts: number[] = []): Chunk[] => {
  let i = 0;
  const chunks: Chunk[] = spec.map((line) => {
    const ws = line.split(" ").filter(Boolean).map((tok) => {
      const key = tok.startsWith("*");
      const clean = tok.replace(/^\*/, "");
      if (!WORDS[i] || WORDS[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${WORDS[i]?.w}" (#${i})`);
      return { i: i++, key };
    });
    return { words: ws, a: 0, b: 0 };
  });
  if (i !== WORDS.length) throw new Error(`caption spec covers ${i} of ${WORDS.length} words`);
  // a chunk whose words sit on both sides of a footage cut is split AT the cut (reviewer 29 Nov: "and I'm not gonna")
  const split: Chunk[] = [];
  for (const c of chunks) {
    let cur: Chunk = { words: [], a: 0, b: 0 };
    c.words.forEach((w, k) => {
      if (k > 0 && cuts.some((x) => x > WORDS[c.words[k - 1].i].e - 0.02 && x <= WORDS[w.i].s)) { split.push(cur); cur = { words: [], a: 0, b: 0 }; }
      cur.words.push(w);
    });
    split.push(cur);
  }
  chunks.splice(0, chunks.length, ...split);
  chunks.forEach((c, k) => {
    const first = WORDS[c.words[0].i], last = WORDS[c.words[c.words.length - 1].i];
    const cutBefore = cuts.filter((x) => x <= first.s && x > first.s - 0.04).pop();
    c.a = cutBefore ?? first.s - 0.04;
    const next = chunks[k + 1] ? WORDS[chunks[k + 1].words[0].i].s - 0.04 : last.e + 0.5;
    c.b = Math.min(next, last.e + 0.45);
    const cut = cuts.find((x) => x > last.s && x < c.b); // incl. a cut inside the last word's aligned tail
    if (cut !== undefined) c.b = cut;
  });
  return chunks;
};

const SHADOW = "0 2px 3px rgba(0,0,0,.55), 0 5px 18px rgba(0,0,0,.45)";

export const Captions: React.FC<{
  WORDS: Word[]; chunks: Chunk[]; layout: (t: number) => { y: number; mode: "two" | "one" } | null;
}> = ({ WORDS, chunks, layout }) => {
  const t = useT();
  const L = layout(t);
  if (!L) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  // entry: blur 10 -> 0, rise 12 px, scale .96 -> 1 (spring); exit: last 3 frames blur out
  const sIn = sp(t, c.a);
  const outP = interpolate(t, [c.b - 3 / FPS, c.b], [0, 1], clamp);
  const blur = 10 * (1 - Math.min(1, sIn * 1.4)) + 8 * outP;
  const op = Math.min(1, sIn * 2.2) * (1 - outP);
  // active word: from its onset until the next word's onset (or its end + .2)
  const activeIdx = (() => {
    for (const w of c.words) {
      const W = WORDS[w.i], N = WORDS[w.i + 1];
      const end = N && N.s - W.e < 0.25 ? N.s : W.e + 0.2;
      if (t >= W.s - 0.02 && t < end) return w.i;
    }
    return -1;
  })();
  // estimated line width (Urbanist ~0.5 em per char + word margins); lines wider than 800 px are scaled down
  const lineW = (ws: { i: number; key: boolean }[], size: (w: { i: number; key: boolean }) => number) =>
    ws.reduce((acc, w) => acc + WORDS[w.i].w.length * 0.58 * size(w) + 0.5 * size(w), 0);
  const fit = (wpx: number) => Math.min(1, 800 / wpx);
  const renderWord = (w: { i: number; key: boolean }, size: number) => {
    const W = WORDS[w.i];
    const spoken = t >= W.s - 0.02;
    const active = w.i === activeIdx;
    const pulse = active ? 1 + 0.06 * Math.sin(Math.min(1, (t - W.s) / 0.26) * Math.PI) : 1;
    const pill = active ? sp(t, W.s - 0.02, { damping: 20, stiffness: 320, mass: 0.5 }) : 0;
    return (
      <span key={w.i} style={{ position: "relative", display: "inline-block", margin: `0 ${size * 0.13}px`, transform: `scale(${pulse})` }}>
        <span style={{ position: "absolute", left: -size * 0.09, right: -size * 0.09, top: size * 0.02, bottom: -size * 0.02, borderRadius: size * 0.22,
          background: CHARCOAL, opacity: pill * 0.92, transform: `scaleX(${0.7 + 0.3 * pill})` }} />
        <span style={{ position: "relative", color: "white", opacity: spoken ? 1 : 0.7, textShadow: active ? "none" : SHADOW }}>{W.w}</span>
      </span>
    );
  };
  // reading order is kept: line 1 = words before the first keyword, line 2 = from the first keyword on
  // (non-keywords on line 2 stay small).
  const k0 = c.words.findIndex((w) => w.key);
  const small = k0 < 0 ? c.words : c.words.slice(0, k0), key = k0 < 0 ? [] : c.words.slice(k0);
  const style: React.CSSProperties = { position: "absolute", left: 60, right: 60, top: L.y, textAlign: "center", fontFamily: FONT, lineHeight: 1.12,
    transform: `translateY(${-50 + 0}%) translateY(${12 * (1 - sIn)}px) scale(${0.96 + 0.04 * sIn})`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined, opacity: op };
  if (L.mode === "one") {
    return (
      <div style={style}>
        <div style={{ fontWeight: 800, fontSize: 72, letterSpacing: -1.5, whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "baseline", transform: `scale(${fit(lineW(c.words, (w) => (w.key ? 88 : 72)))})` }}>
          {c.words.map((w) => (w.key ? <span key={w.i} style={{ fontSize: 88, fontWeight: 900 }}>{renderWord(w, 88)}</span> : renderWord(w, 72)))}
        </div>
      </div>
    );
  }
  return (
    <div style={style}>
      {small.length ? <div style={{ fontWeight: 800, fontSize: 80, letterSpacing: -1.5, whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "baseline", transform: `scale(${fit(lineW(small, () => 80))})` }}>{small.map((w) => renderWord(w, 80))}</div> : null}
      {key.length ? <div style={{ fontWeight: 900, fontSize: 124, letterSpacing: -3, marginTop: 4, whiteSpace: "nowrap", display: "flex", justifyContent: "center", alignItems: "baseline", transform: `scale(${fit(lineW(key, (w) => (w.key ? 124 : 80)))})` }}>
        {key.map((w) => (w.key ? renderWord(w, 124) : <span key={w.i} style={{ fontSize: 80, fontWeight: 800, letterSpacing: -1.5 }}>{renderWord(w, 80)}</span>))}</div> : null}
    </div>
  );
};

// ---------- Dark glass card that lands fast (5 f) and leaves by a 3-frame blur-out ----------
export const Glass: React.FC<{ a: number; b: number; x: number; y: number; w: number; children: React.ReactNode; from?: "up" | "down" | "left" | "right"; light?: boolean; rot?: number }> =
  ({ a, b, x, y, w, children, from = "down", light, rot = 0 }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    const s = sp(t, a, { damping: 16, stiffness: 260, mass: 0.6 });
    const outP = interpolate(t, [b - 3 / FPS, b], [0, 1], clamp);
    const d = 60 * (1 - s);
    const [dx, dy] = from === "down" ? [0, d] : from === "up" ? [0, -d] : from === "left" ? [-d, 0] : [d, 0];
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(${dx}px, ${dy}px) scale(${0.94 + 0.06 * s}) rotate(${rot * (1 - s)}deg)`,
        opacity: Math.min(1, s * 2) * (1 - outP), filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8 + outP * 8}px)`,
        background: light ? "white" : "rgba(24,24,22,.86)", borderRadius: 32, border: light ? "none" : "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 24px 60px rgba(0,0,0,.35), 0 4px 12px rgba(0,0,0,.2)", padding: 28, boxSizing: "border-box", fontFamily: FONT, color: light ? CHARCOAL : "white" }}>
        {children}
      </div>
    );
  };

// ---------- Light canvas cutaway: kinetic type word by word + a real UI crop ----------
export const CanvasCut: React.FC<{ a: number; b: number; WORDS: Word[]; from: number; to: number; img?: string; imgW?: number; imgRatio?: number; children?: React.ReactNode; keyWords?: string[] }> =
  ({ a, b, WORDS, from, to, img, imgW = 860, imgRatio = 0.6, children, keyWords = [] }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    const ws = WORDS.slice(from, to + 1);
    const cardS = sp(t, a + 0.1, { damping: 18, stiffness: 220, mass: 0.6 });
    return (
      <AbsoluteFill style={{ background: CANVAS }}>
        <AbsoluteFill>
          <div style={{ position: "absolute", top: 500, left: 70, right: 70, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.04, letterSpacing: -4 }}>
            {ws.map((w, k) => {
              const g = interpolate(t, [w.s - 0.02, w.s + 0.08], [0, 1], clamp);
              const isKey = keyWords.includes(w.w.replace(/[.,?]/g, ""));
              return (
                <span key={k} style={{ display: "inline-block", margin: "0 14px", color: isKey && g >= 1 ? PINK : `rgba(20,20,20,${0.14 + 0.86 * g})`,
                  transform: `translateY(${10 * (1 - g)}px)` }}>{w.w}</span>
              );
            })}
          </div>
          {img ? (
            <div style={{ position: "absolute", left: (1080 - imgW) / 2, top: 900, width: imgW, height: imgW * imgRatio, borderRadius: 40, overflow: "hidden",
              boxShadow: "0 30px 80px rgba(20,20,40,.22), 0 6px 16px rgba(20,20,40,.12)", transform: `translateY(${40 * (1 - cardS)}px)`, opacity: Math.min(1, cardS * 2) }}>
              <Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ) : null}
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };

// ---------- Viewfinder brackets (draw in 4 f, hard out) ----------
export const Brackets: React.FC<{ a: number; b: number; x: number; y: number; w: number; h: number; color?: string; rec?: boolean }> = ({ a, b, x, y, w, h, color = "white", rec }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const s = sp(t, a, { damping: 20, stiffness: 300, mass: 0.5 });
  const k = 1.12 - 0.12 * s;
  const L = Math.min(w, h) * 0.18, th = 8;
  const cx = x + w / 2, cy = y + h / 2;
  const corner = (sx: number, sy: number) => (
    <path d={`M ${cx + sx * w / 2 * k} ${cy + sy * (h / 2 * k - L)} L ${cx + sx * w / 2 * k} ${cy + sy * h / 2 * k} L ${cx + sx * (w / 2 * k - L)} ${cy + sy * h / 2 * k}`}
      fill="none" stroke={color} strokeWidth={th} strokeLinecap="round" strokeLinejoin="round" />
  );
  const blink = Math.floor((t - a) * 2) % 2 === 0;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: Math.min(1, s * 2), filter: "drop-shadow(0 2px 6px rgba(0,0,0,.45))" }}>
      {corner(-1, -1)}{corner(1, -1)}{corner(-1, 1)}{corner(1, 1)}
      {rec ? (
        <g>
          <circle cx={x + 30} cy={y - 34} r={11} fill={PINK} opacity={blink ? 1 : 0.25} />
          <text x={x + 52} y={y - 22} fill={color} fontFamily={FONT} fontWeight={800} fontSize={34} letterSpacing={2}>REC</text>
        </g>
      ) : null}
    </svg>
  );
};

/** Marker strike line drawn left to right in 6 frames. */
export const Strike: React.FC<{ a: number; b: number; x1: number; y1: number; x2: number; y2: number; color?: string; width?: number }> = ({ a, b, x1, y1, x2, y2, color = PINK, width = 14 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={width} strokeLinecap="round" style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,.35))" }} />
    </svg>
  );
};

/** Big number punch: blur-in 3 f, calm spring scale, holds, 3 f blur-out. */
export const NumberPunch: React.FC<{ a: number; b: number; y: number; text: string; sub?: string; size?: number; color?: string }> = ({ a, b, y, text, sub, size = 300, color = "white" }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const s = sp(t, a, { damping: 15, stiffness: 220, mass: 0.6 });
  const outP = interpolate(t, [b - 3 / FPS, b], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FONT, transform: `translateY(-50%) scale(${0.9 + 0.1 * s})`,
      filter: `blur(${(1 - Math.min(1, s * 1.6)) * 10 + outP * 8}px)`, opacity: Math.min(1, s * 2) * (1 - outP) }}>
      {sub ? <div style={{ fontWeight: 800, fontSize: size * 0.22, color: "white", letterSpacing: 6, textShadow: SHADOW }}>{sub}</div> : null}
      <div style={{ fontWeight: 900, fontSize: size, lineHeight: 0.95, letterSpacing: -size * 0.04, color, textShadow: "0 10px 40px rgba(0,0,0,.45)" }}>{text}</div>
    </div>
  );
};

export const StarRow: React.FC<{ fill: number; size: number; color?: string; empty?: string }> = ({ fill, size, color = "#FFB400", empty = "rgba(255,255,255,.22)" }) => (
  <span style={{ display: "inline-flex", gap: size * 0.12 }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const p = Math.max(0, Math.min(1, fill - i));
      return (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24">
          <defs><clipPath id={`c${i}-${Math.round(p * 100)}-${size}`}><rect x={0} y={0} width={24 * p} height={24} /></clipPath></defs>
          <path d="M12 2.2l2.95 6.3 6.9.75-5.15 4.7 1.45 6.85L12 17.3l-6.15 3.5 1.45-6.85L2.15 9.25l6.9-.75z" fill={empty} />
          <path d="M12 2.2l2.95 6.3 6.9.75-5.15 4.7 1.45 6.85L12 17.3l-6.15 3.5 1.45-6.85L2.15 9.25l6.9-.75z" fill={color} clipPath={`url(#c${i}-${Math.round(p * 100)}-${size})`} />
        </svg>
      );
    })}
  </span>
);

/** Map-pin glyph drawn in SVG (not an emoji). */
export const Pin: React.FC<{ size: number; color?: string }> = ({ size, color = PINK }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill={color} /><circle cx={12} cy={10} r={2.8} fill="white" /></svg>
);
