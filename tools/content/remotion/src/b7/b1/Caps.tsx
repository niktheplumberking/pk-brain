// House captions (src/house/Captions.tsx style, Nick 7 Dec 2026) for the six batch-1 reels re-done on 7 Dec (Weilhammer audit,
// 40-day scoreboard, 1-star reply, Piper audit, Google lead cost, Who owns your website). Same look: white (dark theme) or
// charcoal (light theme) words, the word being said pops in pink and settles, key words stay pink, a word appears only when he
// says it, `hide` windows for the one-attention-block rule. One change: a chunk may wrap onto 2 balanced lines inside x 160-900 (no lone word on line 2), so
// chunks last >= ~0.8 s at his ~20 characters a second (review 7 Dec). Chunks come precomputed (b7/b1 chunker, width-checked).
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PINK, CHAR, WHITE } from "../../house/Captions";

export type CWord = { w: string; s: number; e: number };
export type CChunk = { a: number; b: number; words: number[]; keys: number[] };

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");

export const Caps: React.FC<{ W: CWord[]; chunks: CChunk[]; y: number; theme?: "dark" | "light" | ((t: number) => "dark" | "light");
  size?: number; hide?: [number, number][]; x0?: number; x1?: number }> = ({ W, chunks, y, theme = "dark", size = 62, hide = [], x0 = 160, x1 = 900 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = (f + 0.002) / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const th = typeof theme === "function" ? theme(t) : theme;
  const base = th === "dark" ? WHITE : CHAR;
  const shadow = th === "dark" ? `${ring(3.5, CHAR)}, 0 4px 14px rgba(0,0,0,.55)` : `${ring(3.5, WHITE)}, 0 3px 10px rgba(0,0,0,.18)`;
  let curI = -1; c.words.forEach((i) => { if (t >= W[i].s) curI = i; });
  return (
    // balanced wrap (coordinator 7 Dec: never a single word alone on line 2): the browser splits a 2-line chunk into two
    // lines of similar width; the layout of the whole chunk is reserved, so words never jump as they appear.
    <div style={{ position: "absolute", left: x0, width: x1 - x0, top: y, transform: "translateY(-50%)", display: "block",
      textAlign: "center", textWrap: "balance", fontFamily: "Urbanist, sans-serif", fontWeight: 800,
      fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 } as React.CSSProperties}>
      {c.words.map((i) => {
        const s = W[i].s; const shown = t >= s; const isCur = i === curI;
        const pop = spring({ frame: f - Math.round(s * fps), fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const scale = !shown ? 1 : isCur ? interpolate(pop, [0, 1], [0.6, 1.07]) : 1;
        const op = !shown ? 0 : interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
        const col = isCur || c.keys.includes(i) ? PINK : base;
        return (
          <span key={i} style={{ display: "inline-block", margin: `0 ${size * 0.19}px`, color: col, opacity: op, whiteSpace: "nowrap",
            transform: `scale(${scale})`, transformOrigin: "50% 80%", textShadow: shadow }}>{W[i].w}</span>
        );
      })}
    </div>
  );
};
