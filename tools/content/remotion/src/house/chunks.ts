// Caption chunks for HouseCaptions from a hand-written spec (one string per chunk, "*word" = key word that stays pink).
// - Every spec token must equal the next word in W (throws on a mismatch, so a re-cut can never shift captions silently).
// - A chunk whose words sit on both sides of a cut is split AT the cut (a caption never crosses a cut / theme change).
// - A chunk stays up until the next chunk starts, at most `hold` s after its last word, never across a cut, and at least
//   `minDur` s where the next chunk allows it (Nick: readable, ~0.75 s+).
import type { HChunk, HWord } from "./Captions";

export const specChunks = (W: HWord[], spec: string[], opts: { cuts?: number[]; minDur?: number; hold?: number; mergeChars?: number } = {}): HChunk[] => {
  const cuts = (opts.cuts ?? []).slice().sort((a, b) => a - b), minDur = opts.minDur ?? 0.75, hold = opts.hold ?? 0.6;
  let i = 0;
  const groups: { i: number; key: boolean }[][] = [];
  spec.forEach((line) => {
    const ws = line.split(" ").filter(Boolean).map((tok) => {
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
      best[0] = 0;
      for (let j = 1; j <= n; j++) {
        for (let i = j - 1; i >= 0; i--) {
          const text = st.slice(i, j).map((w) => W[w.i].w).join(" ");
          if (text.length > opts.mergeChars! && j - i > 1) break;
          const a = W[st[i].i].s, b = j < n ? W[st[j].i].s : endT;
          const d = Math.max(0.05, b - a);
          const punct = /[.?!,:]$/.test(W[st[j - 1].i].w) || j === n;
          const c = (d < minDur ? 8 + 20 * (minDur - d) : 0) + Math.max(0, text.length / d - 17) * 0.3 + (punct ? 0 : 0.6);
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
    return { a, b, words: g, text: g.map((w) => W[w.i].w).join(" ") };
  });
};

/** Report rows for the timeline/QA: duration and the shortest chunks. */
export const chunkRows = (chunks: HChunk[]) => chunks.map((c) => ({ a: +c.a.toFixed(3), b: +c.b.toFixed(3), d: +(c.b - c.a).toFixed(2), text: c.text }));
