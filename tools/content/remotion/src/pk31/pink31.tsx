// pk31 pink accent overrides (Nick 30 Nov 16:56 UTC): the highlighter is PK hot pink #FF3D8B and text on pink is WHITE only.
// lib31 Kinetic and ui31b Mark draw charcoal text on the marker (made for the old yellow), so these local versions are used
// by R4v3 / R6v3 / R8v3 (round after Nick's 30 Nov notes) instead of editing the shared files other reels render from.
// One change per word (rule 20, the #6 "grey -> black -> pink" flicker): a marked word goes straight from its unspoken state
// to white-on-pink on ONE frame (final pass 30 Nov: no wipe; the white copy is clipped inside the pink), so no frame shows
// charcoal on pink or a white letter on the light canvas. Proof: leak check in the R4/R6/R8 final-pass report.
import React from "react";
import { GOLD, INK, MARKER, Word, FONT, lerp, useT } from "./lib31";
const MARK_DEG = -1.2; // highlighter tilt (was -1.5): less corner travel, same hand-drawn feel

export const KineticW: React.FC<{ W: Word[]; from: number; to: number; size: number; dark?: boolean; mark?: string[]; gold?: string[];
  weight?: number; style?: React.CSSProperties; faint?: number; hideUnspoken?: boolean }> =
  ({ W, from, to, size, dark, mark = [], gold = [], weight = 800, style, faint = 0.16, hideUnspoken }) => {
    const t = useT();
    const ws = W.slice(from, to + 1).map((w, k) => ({ ...w, k }));
    return (
      <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.06, letterSpacing: -size * 0.035, textAlign: "center", ...style }}>
        {ws.map((w) => {
          const clean = w.w.replace(/[.,?!:]/g, "");
          const on = t >= w.s - 0.03;
          const g = lerp(t, w.s - 0.03, w.s + 0.07, 0, 1);
          const isMark = mark.includes(clean), isGold = gold.includes(clean);
          const base = dark ? (isGold ? GOLD : "#FFFFFF") : INK;
          const box: React.CSSProperties = { position: "relative", display: "inline-block", margin: `0 ${size * 0.11}px`, transform: `translateY(${8 * (1 - g)}px)` };
          if (isMark) {
            // Final pass (30 Nov, independent review of the lib31 marker: letters flipping to white at m>0.5 vanished on the light
            // canvas, and the unwiped part changed colour twice). Here the white copy lives INSIDE the pink marker (overflow
            // hidden, counter-rotated so it sits exactly on the faint copy), so no white pixel can ever land outside the pink.
            // The marker covers the whole glyph box (Urbanist 800 at line-height 1.06: ascender top 0.118 em, baseline 0.88 em,
            // descender 1.13 em), and the faint copy under it is never clipped: each letter goes faint -> white-on-pink once.
            // the marker is FULLY drawn on the onset frame (no wipe: a wipe edge cuts letters, and the cut white part sits on the
            // light canvas for 1-2 frames); the word box's own 0.1 s settle (translateY) carries the motion
            const m = t < w.s - 0.03 ? 0 : 1;
            const padX = size * 0.1, top = size * 0.05, desc = /[gjpqy()]/.test(w.w);
            const bot = size * (desc ? -0.1 : 0.04); // inset from the 1.06 em box bottom (negative = below it)
            const cy = (top + size * 1.06 - bot) / 2; // marker centre, in the word box's own coordinates
            return (
              <span key={w.k} style={box}>
                <span style={{ position: "relative", color: base, opacity: hideUnspoken ? 0 : faint }}>{w.w}</span>
                {m > 0 ? (
                  <span style={{ position: "absolute", left: -padX, right: -padX, top, bottom: bot, background: MARKER, borderRadius: size * 0.1,
                    transform: `rotate(${MARK_DEG}deg)`, overflow: "hidden" }}>
                    <span style={{ position: "absolute", left: padX, right: padX, top: -top, bottom: -bot, color: "#FFFFFF", whiteSpace: "nowrap",
                      transform: `rotate(${-MARK_DEG}deg)`, transformOrigin: `50% ${cy}px` }}>{w.w}</span>
                  </span>
                ) : null}
              </span>
            );
          }
          if (hideUnspoken && !on) return <span key={w.k} style={{ display: "inline-block", margin: `0 ${size * 0.11}px`, opacity: 0 }}>{w.w}</span>;
          return (
            <span key={w.k} style={box}>
              <span style={{ position: "relative", color: base, opacity: on ? 1 : faint, textShadow: dark && isGold && on ? "0 0 28px rgba(255,61,139,.45)" : undefined }}>{w.w}</span>
            </span>
          );
        })}
      </div>
    );
  };

/** Inline highlighter for UI text (review reply, owner header, the CTA "SITE"): pink marker on from `a`. The white copy lives inside the
 *  pink (overflow hidden, counter-rotated onto the plain copy), so white never shows off the marker; the plain copy is never
 *  clipped (the opaque marker covers it), so each letter changes colour once. `faint` = the plain copy's opacity (unspoken). */
export const MarkW: React.FC<{ a: number; children: React.ReactNode; pad?: number; faint?: number }> = ({ a, children, pad = 8, faint = 1 }) => {
  const t = useT();
  const m = t < a ? 0 : 1; // fully drawn on its frame (no wipe edge through the letters), see KineticW
  // marker: 0.06 em above the line box to 0.14 em below it (covers Roboto/Urbanist ascenders and descenders at any line-height >= 1.17)
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "relative", opacity: faint }}>{children}</span>
      {m > 0 ? (
        <span style={{ position: "absolute", left: -pad, right: -pad, top: "-0.06em", bottom: "-0.14em", background: MARKER, borderRadius: 10,
          transform: "rotate(-1deg)", overflow: "hidden" }}>
          <span style={{ position: "absolute", left: pad, right: pad, top: "0.06em", bottom: "0.14em", color: "#FFFFFF", whiteSpace: "inherit",
            transform: "rotate(1deg)", transformOrigin: "50% calc(50% + 0.04em)" }}>{children}</span>
        </span>
      ) : null}
    </span>
  );
};
