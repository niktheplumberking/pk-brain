// Caption chunks for HouseCaptions from a hand-written spec (one string per chunk, "*word" = key word that stays pink,
// "+word" = glued to the word before it: the re-chunk never starts a chunk on it; a line ending in " |" always ends a chunk).
// - Every spec token must equal the next word in W (throws on a mismatch, so a re-cut can never shift captions silently).
// - A chunk whose words sit on both sides of a cut is split AT the cut (a caption never crosses a cut / theme change).
// - A chunk stays up until the next chunk starts, at most `hold` s after its last word, never across a cut, and at least
//   `minDur` s where the next chunk allows it (Nick: readable, ~0.75 s+).
import type { HChunk, HWord } from "./Captions";

/** A chunk that may wrap: words[0..br) on line 1, words[br..] on line 2 (Captions2). */
export type HChunk2 = HChunk & { br?: number };

/** Balanced two-line break for words (texts): undefined = fits on one line; -1 = no valid break. Each line <= lineChars and
 *  holds at least 2 words (never a lone word on line 2); prefers near-equal lines and a break after a comma / sentence end. */
const WEAK = /^(the|a|an|to|of|for|on|in|with|your|their|my|our|and|or|but|is|are|that|if|will|be)$/i;
const breakCost = (ws: string[], lineChars: number): { k: number | undefined; c: number } => {
  if (ws.join(" ").length <= lineChars) return { k: undefined, c: 0 };
  let best = -1, bestC = Infinity;
  for (let k = 2; k <= ws.length - 2; k++) {
    const l1 = ws.slice(0, k).join(" ").length, l2 = ws.slice(k).join(" ").length;
    if (l1 > lineChars || l2 > lineChars) continue;
    // balanced lines; a break after a comma / sentence end is good; line 1 ending on "the", "for", "is"... reads badly
    const c = 0.5 * Math.abs(l1 - l2) - (/[.?!,:]$/.test(ws[k - 1]) ? 6 : 0) + (WEAK.test(ws[k - 1]) ? 14 : 0);
    if (c < bestC) { bestC = c; best = k; }
  }
  return { k: best, c: bestC };
};
export const lineBreak = (ws: string[], lineChars: number): number | undefined => breakCost(ws, lineChars).k;

export const specChunks = (W: HWord[], spec: string[], opts: { cuts?: number[]; minDur?: number; hold?: number; mergeChars?: number; lineChars?: number; oneLineIn?: [number, number][] } = {}): HChunk2[] => {
  const cuts = (opts.cuts ?? []).slice().sort((a, b) => a - b), minDur = opts.minDur ?? 0.75, hold = opts.hold ?? 0.6;
  let i = 0;
  const groups: { i: number; key: boolean }[][] = [];
  const hardEnd = new Set<number>(); // a spec line ending in " |": the re-chunk always ends a chunk after its last word
  const glued = new Set<number>(); // "+word" in the spec: never start a chunk on it (keeps "4.5 stars" together)
  spec.forEach((line) => {
    const toks = line.split(" ").filter(Boolean);
    if (toks[toks.length - 1] === "|") { toks.pop(); hardEnd.add(i + toks.length - 1); }
    const ws = toks.map((tok) => {
      if (tok.startsWith("+")) { glued.add(i); tok = tok.slice(1); }
      const key = tok.startsWith("*"); const clean = tok.replace(/^\*/, "");
      if (!W[i] || W[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${W[i]?.w}" (#${i})`);
      return { i: i++, key };
    });
    // split at cuts
    let cur: { i: number; key: boolean }[] = [];
    ws.forEach((w, k) => {
      if (k > 0 && cuts.some((x) => x > W[ws[k - 1].i].e - 0.02 && x <= W[w.i].s + 0.001)) { groups.push(cur); cur = []; }
      cur.push(w);
    });
    groups.push(cur);
  });
  if (i !== W.length) throw new Error(`caption spec covers ${i} of ${W.length} words`);
  // optional re-chunk (review 7 Dec: chunks >= ~0.8 s on screen, <= ~17 chars/s where his pace allows). Inside each stretch
  // between cuts the words are split into lines of <= mergeChars characters by a small DP that minimises: chunks shorter than
  // minDur (heavy), chars per second over 17, and breaks that are not at a sentence end / comma (light). Key words (pink) keep
  // their spec flag. Words still appear only as they are spoken.
  if (opts.mergeChars) {
    const flat = groups.flat();
    const stretches: { i: number; key: boolean }[][] = []; let cur: { i: number; key: boolean }[] = [];
    flat.forEach((w, k) => {
      const prev = flat[k - 1];
      if (prev && cuts.some((x) => x > W[prev.i].e - 0.02 && x <= W[w.i].s + 0.001)) { stretches.push(cur); cur = []; }
      cur.push(w);
    });
    if (cur.length) stretches.push(cur);
    const out: { i: number; key: boolean }[][] = [];
    stretches.forEach((st) => {
      const n = st.length;
      const lastW = W[st[n - 1].i];
      const cutAfter = cuts.find((x) => x > lastW.s) ?? Infinity;
      const endT = Math.min(lastW.e + hold, cutAfter);
      const best: number[] = Array(n + 1).fill(Infinity), from: number[] = Array(n + 1).fill(-1);
      const b0 = (j: number) => (j < n ? W[st[j].i].s : endT);
      best[0] = 0;
      for (let j = 1; j <= n; j++) {
        for (let i = j - 1; i >= 0; i--) {
          const text = st.slice(i, j).map((w) => W[w.i].w).join(" ");
          // two-line mode (7 Dec, review: no chunk under 0.8 s): up to two balanced lines of <= lineChars
          const lc = opts.lineChars;
          if (text.length > (lc ? 2 * lc + 1 : opts.mergeChars!) && j - i > 1) break;
          const bc = lc ? breakCost(st.slice(i, j).map((w) => W[w.i].w), lc) : { k: undefined, c: 0 };
          if (lc && j - i > 1 && bc.k === -1) continue;
          if (j < n && glued.has(st[j].i)) continue;
          // oneLineIn: windows (e.g. face shots where his hands sit at line-2 height) where a chunk must stay on one line
          const oneL = !!lc && (opts.oneLineIn ?? []).some(([wa, wb]) => W[st[i].i].s < wb && b0(j) > wa);
          if (oneL && text.length > (opts.mergeChars ?? lc!) && j - i > 1) continue;
          if (st.slice(i, j - 1).some((w) => hardEnd.has(w.i))) break;
          const a = W[st[i].i].s, b = j < n ? W[st[j].i].s : endT;
          const d = Math.max(0.05, b - a);
          const punct = /[.?!,:]$/.test(W[st[j - 1].i].w) || j === n;
          const two = lc && !oneL && text.length > lc ? 0.3 + 0.12 * Math.max(0, bc.c) : 0;
          // a chunk that ends on a weak word ("for", "the") reads badly too
          const weakEnd = j < n && WEAK.test(W[st[j - 1].i].w) ? (lc ? 1.2 : 0.4) : 0;
          const c = (d < minDur ? 8 + 20 * (minDur - d) : 0) + Math.max(0, text.length / d - 17) * 0.3 + (punct ? 0 : 0.6) + two + weakEnd;
          if (best[i] + c < best[j]) { best[j] = best[i] + c; from[j] = i; }
        }
      }
      const parts: { i: number; key: boolean }[][] = [];
      for (let j = n; j > 0; j = from[j]) parts.unshift(st.slice(from[j], j));
      out.push(...parts);
    });
    groups.splice(0, groups.length, ...out);
  }
  return groups.map((g, k) => {
    const first = W[g[0].i], last = W[g[g.length - 1].i];
    const a = first.s;
    const nextA = groups[k + 1] ? W[groups[k + 1][0].i].s : Infinity;
    const cutAfter = cuts.find((x) => x > last.s) ?? Infinity;
    let b = Math.min(nextA, last.e + hold, cutAfter);
    if (b - a < minDur) b = Math.min(nextA, cutAfter, a + minDur);
    b = Math.max(b, Math.min(last.e + 0.05, nextA, cutAfter));
    const ws = g.map((w) => W[w.i].w);
    const one = (opts.oneLineIn ?? []).some(([wa, wb]) => a < wb && b > wa);
    const br = opts.lineChars && !one ? lineBreak(ws, opts.lineChars) : undefined;
    return { a, b, words: g, text: ws.join(" "), br: br !== undefined && br > 0 ? br : undefined };
  });
};

/** Report rows for the timeline/QA: duration and the shortest chunks. */
export const chunkRows = (chunks: HChunk[]) => chunks.map((c) => ({ a: +c.a.toFixed(3), b: +c.b.toFixed(3), d: +(c.b - c.a).toFixed(2), text: c.text }));
