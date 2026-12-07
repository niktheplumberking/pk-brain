// House captions that may wrap to TWO lines (local copy of src/house/Captions.tsx look, as in pk32/r12/R12v3.tsx), plus a
// chunk builder that keeps nearly every visible chunk >= ~0.8 s (review 7 Dec). Used by pk32 r25, r13 and r14.
// Line 1 sits on the reel's one caption y, line 2 below it. Words appear only when said; the current word pops pink.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CHAR, HChunk, HWord, PINK, WHITE } from "../../house/Captions";

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9$%']/g, "");

/** Visible windows = [0, end] minus the hide windows. Words are grouped per window (by onset); inside a window a chunk grows
 *  until it lasts >= minDur (to the next chunk's start) AND ends on a phrase edge or has >= softChars; it never passes maxChars
 *  and never spans a gap > 0.7 s. A short last chunk in a window is merged into the one before when it fits (mergeChars). */
export const buildChunks2 = (W: HWord[], end: number, hide: [number, number][],
  opts: { keys?: string[]; minDur?: number; softChars?: number; maxChars?: number; mergeChars?: number } = {}): HChunk[] => {
  const keys = (opts.keys ?? []).map(clean), minDur = opts.minDur ?? 0.8, soft = opts.softChars ?? 14, maxC = opts.maxChars ?? 30,
    mergeC = opts.mergeChars ?? 36;
  const hs = [...hide].filter(([a, b]) => b > a).sort((x, y) => x[0] - y[0]);
  const wins: [number, number][] = []; let s = 0;
  hs.forEach(([a, b]) => { if (a > s) wins.push([s, a]); s = Math.max(s, b); });
  if (s < end) wins.push([s, end]);
  const out: HChunk[] = [];
  const len = (g: number[]) => g.map((i) => W[i].w).join(" ").length;
  wins.forEach(([wa, wb]) => {
    const idx = W.map((_, i) => i).filter((i) => W[i].s >= wa - 0.04 && W[i].s < wb);
    if (!idx.length) return;
    const groups: number[][] = []; let cur: number[] = [];
    idx.forEach((i, k) => {
      const nx = idx[k + 1];
      if (cur.length && (len([...cur, i]) > maxC || W[i].s - W[cur[cur.length - 1]].e > 0.7)) { groups.push(cur); cur = []; }
      cur.push(i);
      const nextStart = nx !== undefined ? W[nx].s : wb;
      const dur = nextStart - W[cur[0]].s;
      const edge = /[.?!,]$/.test(W[i].w);
      const sentEnd = /[.?!]$/.test(W[i].w);
      if (nx !== undefined && ((dur >= minDur && (edge || len(cur) >= soft)) || sentEnd)) { groups.push(cur); cur = []; }
    });
    if (cur.length) groups.push(cur);
    // merge short groups (by their visible time) into the previous group when the text still fits
    for (let k = groups.length - 1; k > 0; k--) {
      const g = groups[k], nxs = groups[k + 1] ? W[groups[k + 1][0]].s : wb;
      const prevEnds = /[.?!]$/.test(W[groups[k - 1][groups[k - 1].length - 1]].w); // never merge across a sentence edge
      if (nxs - W[g[0]].s < minDur && !prevEnds && len([...groups[k - 1], ...g]) <= mergeC) { groups.splice(k - 1, 2, [...groups[k - 1], ...g]); }
    }
    // still-short groups: take words from the end of the previous group while that one stays >= minDur
    for (let k = 1; k < groups.length; k++) {
      const st = (g: number[]) => W[g[0]].s;
      const endOf = (j: number) => (groups[j + 1] ? st(groups[j + 1]) : wb);
      let guard = 0;
      while (endOf(k) - st(groups[k]) < minDur && groups[k - 1].length > 1 && guard++ < 4) {
        const prev = groups[k - 1]; const mv = prev[prev.length - 1];
        if (st(groups[k]) - st(prev) - (st(groups[k]) - W[mv].s) < minDur) break; // previous would get too short
        if (len([mv, ...groups[k]]) > maxC) break;
        if (/[.?!]$/.test(W[mv].w)) break; // never pull a sentence's last word across the sentence edge
        prev.pop(); groups[k].unshift(mv);
      }
    }
    if (groups.length > 1) { // a short FIRST group merges forward
      const g = groups[0]; if (W[groups[1][0]].s - Math.max(wa, W[g[0]].s - 0.03) < minDur && len([...g, ...groups[1]]) <= mergeC) groups.splice(0, 2, [...g, ...groups[1]]);
    }
    groups.forEach((g, k) => {
      const a = k === 0 ? Math.max(wa, W[g[0]].s - 0.03) : W[g[0]].s - 0.03;
      const last = W[g[g.length - 1]];
      const b = groups[k + 1] ? W[groups[k + 1][0]].s - 0.03 : Math.min(wb, Math.max(last.e + 0.6, a + minDur));
      out.push({ a, b, text: g.map((i) => W[i].w).join(" "), words: g.map((i) => ({ i, key: keys.includes(clean(W[i].w)) })) });
    });
  });
  return out;
};

/** report: chunks shorter than 0.8 s and the max characters per second */
export const chunkStats = (cs: HChunk[]) => {
  const short = cs.filter((c) => c.b - c.a < 0.8).map((c) => `${c.text} (${(c.b - c.a).toFixed(2)})`);
  const cps = Math.max(...cs.map((c) => c.text.length / (c.b - c.a)));
  return { n: cs.length, short, maxCps: +cps.toFixed(1) };
};

/** v7 (re-review 7 Dec, same rule as house7/WrapCaptions): the break is set per chunk up front from the estimated width (Urbanist
 *  800: ~0.49 em per character + word margins) and locked; words still appear only as said. A chunk that fits `maxW` px stays on one
 *  line; otherwise it splits where the two lines are most equal, ONLY when each line keeps >= 2 words (3-word chunks stay on one line). */
export const splitLines = (words: string[], size: number, maxW = 700): number => {
  const est = (ws: string[]) => ws.reduce((a, w) => a + w.length * 0.49 * size + 0.38 * size, 0);
  if (words.length < 4 || est(words) <= maxW) return words.length;
  let best = 2, bd = 1e9;
  for (let k = 2; k <= words.length - 2; k++) {
    const d = Math.abs(est(words.slice(0, k)) - est(words.slice(k))); if (d < bd) { bd = d; best = k; }
  }
  return best;
};
/** Width of a one-line chunk in px at `size` (canvas measure in the render browser; rough estimate where there is no canvas). */
const lineWidth = (words: string[], size: number): number => {
  const ls = -1.2 * words.join("").length + words.length * size * 0.38;
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (ctx) { ctx.font = `800 ${size}px Urbanist, sans-serif`; return ctx.measureText(words.join("")).width + ls; }
  } catch { /* node */ }
  return words.join("").length * size * 0.56 + ls;
};
/** oneLine: never wrap; a chunk wider than fitW px is drawn at a smaller size so it fits (review 7 Dec: line 2 sat on his mic). */
export const Caps2: React.FC<{ W: HWord[]; chunks: HChunk[]; y: number; size?: number; cap?: number; grow?: "down" | "up"; theme?: (t: number) => "dark" | "light"; oneLine?: boolean; fitW?: number; plate?: boolean }> =
  ({ W, chunks, y, size: size0 = 62, cap = 22, grow = "down", theme, oneLine = false, fitW = 720, plate = false }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = (f + 0.002) / fps;
    const c = chunks.find((x) => t >= x.a && t < x.b);
    if (!c) return null;
    const th = plate ? "light" : theme ? theme(t) : "dark";
    const base = th === "dark" ? WHITE : CHAR;
    const shadow = plate ? "none" : th === "dark" ? `${ring(3.5, CHAR)}, 0 4px 14px rgba(0,0,0,.55)` : `${ring(3.5, WHITE)}, 0 3px 10px rgba(0,0,0,.18)`;
    let curI = -1; c.words.forEach((w) => { if (t >= W[w.i].s) curI = w.i; });
    const size = oneLine ? Math.min(size0, Math.floor(size0 * fitW / Math.max(1, lineWidth(c.words.map((w) => W[w.i].w), size0)))) : size0;
    const lh = size * 1.15;
    const k = oneLine ? c.words.length : splitLines(c.words.map((w) => W[w.i].w), size);
    const lines = k >= c.words.length ? [c.words] : [c.words.slice(0, k), c.words.slice(k)];
    const top = grow === "down" || lines.length === 1 ? y - lh / 2 : y - lh / 2 - lh;
    const word = (w: { i: number; key: boolean }) => {
      const s0 = W[w.i].s; const shown = t >= s0; const isCur = w.i === curI;
      const pop = spring({ frame: f - Math.round(s0 * fps), fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
      const scale = !shown ? 1 : isCur ? interpolate(pop, [0, 1], [0.6, 1.07]) : 1;
      const op = !shown ? 0 : interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
      return <span key={w.i} style={{ display: "inline-block", whiteSpace: "nowrap", margin: `0 ${size * 0.19}px`, color: isCur || w.key ? PINK : base,
        opacity: op, transform: `scale(${scale})`, transformOrigin: "50% 80%", textShadow: shadow }}>{W[w.i].w}</span>;
    };
    const body = lines.map((ln, j) => <div key={j} style={{ display: "flex", justifyContent: "center", whiteSpace: "nowrap" }}>{ln.map(word)}</div>);
    if (plate) { // v7 (r14): the caption sits on a small white card (one block), centred on y
      const pIn = interpolate(t, [c.a, c.a + 0.12], [0, 1], { extrapolateRight: "clamp" });
      return (
        <div style={{ position: "absolute", left: 160, width: 740, top: y, transform: "translateY(-50%)", display: "flex", justifyContent: "center", fontFamily: "Urbanist, sans-serif", fontWeight: 800, fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
          <div style={{ background: "#FFFFFF", borderRadius: size * 0.45, padding: `${size * 0.2}px ${size * 0.3}px`, boxShadow: "0 14px 34px rgba(0,0,0,.28)", opacity: pIn, transform: `scale(${0.96 + 0.04 * pIn})` }}>{body}</div>
        </div>
      );
    }
    return (
      <div style={{ position: "absolute", left: 160, width: 740, top: oneLine ? y - (size0 * 1.15) / 2 : top, height: oneLine ? size0 * 1.15 : undefined, display: oneLine ? "flex" : undefined, flexDirection: "column", justifyContent: "center", fontFamily: "Urbanist, sans-serif", fontWeight: 800, fontSize: size, letterSpacing: -1.2, lineHeight: 1.15 }}>
        {body}
      </div>
    );
  };
