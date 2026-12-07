// House captions (src/house/Captions.tsx) with ONE change for reels #11, #17, #19 (7 Dec 2026): a chunk may wrap onto a second
// line inside x 160-900. Nick talks ~21 characters a second, so one-line chunks at a readable size last only ~0.5-0.7 s; two-line
// chunks keep almost every chunk on screen >= 0.8 s (reviewer rule). Everything else is the house style: pink + white/charcoal,
// a word appears only when he says it, the current word pops in pink and settles, key words stay pink, `hide` windows.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { HChunk, HWord } from "../../house/Captions";

const PINK = "#FF3D8B", CHAR = "#141414", WHITE = "#FFFFFF";
const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");

export const WrapCaptions: React.FC<{ W: HWord[]; chunks: HChunk[]; y: number; theme?: "dark" | "light" | ((t: number) => "dark" | "light");
  size?: number; hide?: [number, number][]; x0?: number; x1?: number }> = ({ W, chunks, y, theme = "dark", size = 58, hide = [], x0 = 160, x1 = 900 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = (f + 0.002) / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const th = typeof theme === "function" ? theme(t) : theme;
  const base = th === "dark" ? WHITE : CHAR;
  const shadow = th === "dark" ? `${ring(3.5, CHAR)}, 0 4px 14px rgba(0,0,0,.55)` : `${ring(3.5, WHITE)}, 0 3px 10px rgba(0,0,0,.18)`;
  let curI = -1; c.words.forEach((w) => { if (t >= W[w.i].s) curI = w.i; });
  return (
    <div style={{ position: "absolute", left: x0, width: x1 - x0, top: y, transform: "translateY(-50%)", display: "flex",
      justifyContent: "center", flexWrap: "wrap", rowGap: size * 0.02, fontFamily: "Urbanist, sans-serif", fontWeight: 800,
      fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
      {c.words.map((w) => {
        const s = W[w.i].s; const shown = t >= s; const isCur = w.i === curI;
        const pop = spring({ frame: f - Math.round(s * fps), fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const scale = !shown ? 1 : isCur ? interpolate(pop, [0, 1], [0.6, 1.07]) : 1;
        const op = !shown ? 0 : interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
        const col = isCur || w.key ? PINK : base;
        return (
          <span key={w.i} style={{ display: "inline-block", margin: `0 ${size * 0.19}px`, color: col, opacity: op, whiteSpace: "nowrap",
            transform: `scale(${scale})`, transformOrigin: "50% 80%", textShadow: shadow }}>{W[w.i].w}</span>
        );
      })}
    </div>
  );
};
