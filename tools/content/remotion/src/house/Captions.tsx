// House captions (Nick, 7 Dec 2026). One style for every reel = brand consistency.
// - Colours: pink #FF3D8B + white (theme "dark": over his footage / dark scenes) or pink + charcoal (theme "light": white screens).
// - A word appears ONLY when he says it (no grey preview). Layout is reserved for the whole chunk so words never jump.
// - The word being said is pink and pops in (scale 1.28 -> 1.12, spring), then settles to 1.0 and its base colour when the
//   next word starts. Key words (spec "*word") stay pink.
// - Hard rule "one attention block": pass `hide` windows (seconds) where another text block is on screen; captions vanish there.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PINK = "#FF3D8B", CHAR = "#141414", WHITE = "#FFFFFF";
export type HWord = { w: string; s: number; e: number };
export type HChunk = { a: number; b: number; words: { i: number; key: boolean }[]; text: string };

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");

/** Auto chunks: break on sentence/comma ends and at maxChars; merge chunks shorter than minDur into the next one when it fits.
 *  `keys`: lower-case words to mark pink. Chunks never span a gap > 0.6 s. */
export const autoChunks = (W: HWord[], opts: { maxChars?: number; minDur?: number; keys?: string[] } = {}): HChunk[] => {
  const maxChars = opts.maxChars ?? 18, minDur = opts.minDur ?? 0.8, keys = (opts.keys ?? []).map((k) => k.toLowerCase());
  const groups: number[][] = []; let cur: number[] = [];
  const len = (g: number[]) => g.map((i) => W[i].w).join(" ").length;
  W.forEach((w, i) => {
    if (cur.length && (len([...cur, i]) > maxChars || w.s - W[cur[cur.length - 1]].e > 0.6)) { groups.push(cur); cur = []; }
    cur.push(i);
    if (/[.?!]$/.test(w.w) || (/,$/.test(w.w) && len(cur) > 8)) { groups.push(cur); cur = []; }
  });
  if (cur.length) groups.push(cur);
  // merge short groups forward if the result still fits
  for (let k = 0; k < groups.length - 1; k++) {
    const g = groups[k], n = groups[k + 1];
    const d = W[n[0]].s - W[g[0]].s;
    const sentenceEnd = /[.?!]$/.test(W[g[g.length - 1]].w);
    if (d < minDur && !sentenceEnd && len([...g, ...n]) <= maxChars + 6) { groups.splice(k, 2, [...g, ...n]); k--; }
  }
  return groups.map((g, k) => {
    const a = W[g[0]].s, last = W[g[g.length - 1]];
    const nx = groups[k + 1];
    const b = nx ? Math.min(W[nx[0]].s, last.e + 0.6) : last.e + 0.5;
    return { a, b: Math.max(b, last.e + 0.05), text: g.map((i) => W[i].w).join(" "),
      words: g.map((i) => ({ i, key: keys.includes(W[i].w.toLowerCase().replace(/[^a-z0-9$%']/g, "")) })) };
  });
};

export const HouseCaptions: React.FC<{ W: HWord[]; chunks: HChunk[]; y: number; theme?: "dark" | "light" | ((t: number) => "dark" | "light");
  size?: number; hide?: [number, number][]; x0?: number; x1?: number }> = ({ W, chunks, y, theme = "dark", size = 66, hide = [], x0 = 160, x1 = 900 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = (f + 0.002) / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const th = typeof theme === "function" ? theme(t) : theme;
  const base = th === "dark" ? WHITE : CHAR, edge = th === "dark" ? CHAR : WHITE;
  const shadow = th === "dark" ? `${ring(3.5, CHAR)}, 0 4px 14px rgba(0,0,0,.55)` : `${ring(3.5, WHITE)}, 0 3px 10px rgba(0,0,0,.18)`;
  // current word = the last word in the chunk whose onset has passed
  let curI = -1; c.words.forEach((w) => { if (t >= W[w.i].s) curI = w.i; });
  return (
    <div style={{ position: "absolute", left: x0, width: x1 - x0, top: y, transform: "translateY(-50%)", display: "flex",
      justifyContent: "center", flexWrap: "nowrap", whiteSpace: "nowrap", fontFamily: "Urbanist, sans-serif", fontWeight: 800,
      fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
      {c.words.map((w) => {
        const s = W[w.i].s; const shown = t >= s; const isCur = w.i === curI;
        const pop = spring({ frame: f - Math.round(s * fps), fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const scale = !shown ? 1 : isCur ? interpolate(pop, [0, 1], [0.6, 1.07]) : 1;
        const op = !shown ? 0 : interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
        const col = isCur || w.key ? PINK : base;
        return (
          <span key={w.i} style={{ display: "inline-block", margin: `0 ${size * 0.19}px`, color: col, opacity: op,
            transform: `scale(${scale})`, transformOrigin: "50% 80%", textShadow: shadow }}>{W[w.i].w}</span>
        );
      })}
      <span style={{ display: "none", color: edge }} />
    </div>
  );
};
