// House captions, two-line variant (7 Dec 2026, review: chunks >= 0.8 s). Same style as Captions.tsx (pink + white/charcoal,
// a word appears only when he says it, the current word pops in pink and settles, key words stay pink, `hide` windows).
// Line 1 always sits on the reel's fixed `y`; a chunk with `br` (from specChunks lineChars) puts words[br..] on line 2 BELOW it.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CHAR, PINK, WHITE, type HWord } from "./Captions";
import type { HChunk2 } from "./chunks";

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");

export const HouseCaptions2: React.FC<{ W: HWord[]; chunks: HChunk2[]; y: number; theme?: "dark" | "light" | ((t: number) => "dark" | "light");
  size?: number; hide?: [number, number][]; x0?: number; x1?: number;
  /** optional column by time (e.g. a clip with its own face inset at top right): returns [x0, x1] or null for the default */
  xAt?: (t: number) => [number, number] | null }> = ({ W, chunks, y, theme = "dark", size = 58, hide = [], x0: dx0 = 160, x1: dx1 = 900, xAt }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = (f + 0.002) / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const th = typeof theme === "function" ? theme(t) : theme;
  const base = th === "dark" ? WHITE : CHAR;
  const shadow = th === "dark" ? `${ring(3.5, CHAR)}, 0 4px 14px rgba(0,0,0,.55)` : `${ring(3.5, WHITE)}, 0 3px 10px rgba(0,0,0,.18)`;
  let curI = -1; c.words.forEach((w) => { if (t >= W[w.i].s) curI = w.i; });
  const lineH = size * 1.15;
  const [x0, x1] = (xAt && xAt(t)) || [dx0, dx1];
  const lines = c.br ? [c.words.slice(0, c.br), c.words.slice(c.br)] : [c.words];
  return (
    <div style={{ position: "absolute", left: x0, width: x1 - x0, top: y - lineH / 2, fontFamily: "Urbanist, sans-serif", fontWeight: 800,
      fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
      {lines.map((ln, li) => (
        <div key={li} style={{ display: "flex", justifyContent: "center", flexWrap: "nowrap", whiteSpace: "nowrap", height: lineH }}>
          {ln.map((w) => {
            const s = W[w.i].s; const shown = t >= s; const isCur = w.i === curI;
            const pop = spring({ frame: f - Math.round(s * fps), fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
            // pop grows from the word's centre; past 1.0 the growth is capped at ~0.12 em per side, so a long word
            // ("interesting.", "keywords:") never overshoots into its neighbour (review 7 Dec). The spring peaks ~1.16.
            const raw = !shown ? 1 : isCur ? interpolate(pop, [0, 1], [0.6, 1.07]) : 1;
            const wordW = Math.max(1, W[w.i].w.length * size * 0.52);
            const k = Math.min(1, (2 * 0.12 * size) / (0.16 * wordW));
            const scale = raw <= 1 ? raw : 1 + (raw - 1) * k;
            const op = !shown ? 0 : interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
            const col = isCur || w.key ? PINK : base;
            return (
              <span key={w.i} style={{ display: "inline-block", margin: `0 ${size * 0.19}px`, color: col, opacity: op,
                transform: `scale(${scale})`, transformOrigin: "50% 60%", textShadow: shadow }}>{W[w.i].w}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
