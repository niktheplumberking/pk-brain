// pk31 pink accent overrides (Nick 30 Nov 16:56 UTC): the highlighter is PK hot pink #FF3D8B and text on pink is WHITE only.
// lib31 Kinetic and ui31b Mark draw charcoal text on the marker (made for the old yellow), so these local versions are used
// by R4v3 / R6v3 / R8v3 (round after Nick's 30 Nov notes) instead of editing the shared files other reels render from.
// One change per word (rule 20, the #6 "grey -> black -> pink" flicker): a marked word goes straight from its unspoken state
// to white-on-pink; the marker wipes in left to right over 5 frames and the white text is revealed by the same wipe, so
// no frame shows charcoal on pink or white on the light canvas.
import React from "react";
import { FONT, FPS, GOLD, INK, MARKER, Word, clamp, easeOut, lerp, useT } from "./lib31";
import { interpolate } from "remotion";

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
            const m = t < w.s - 0.03 ? 0 : lerp(t, w.s - 0.03, w.s - 0.03 + 5 / FPS, 0, 1);
            const padX = size * 0.08;
            return (
              <span key={w.k} style={box}>
                {/* unspoken state; the part not yet wiped keeps it (invisible with hideUnspoken) */}
                <span style={{ position: "relative", color: base, opacity: hideUnspoken ? 0 : faint, clipPath: `inset(0 0 0 ${m * 100}%)` }}>{w.w}</span>
                <span style={{ position: "absolute", left: -padX, right: -padX, top: 0, bottom: 0, clipPath: `inset(0 ${(1 - m) * 100}% 0 0)` }}>
                  <span style={{ position: "absolute", left: 0, right: 0, top: size * 0.18, bottom: size * 0.02, background: MARKER, borderRadius: size * 0.1, transform: "rotate(-1.5deg)" }} />
                  <span style={{ position: "absolute", left: padX, top: 0, color: "#FFFFFF", whiteSpace: "nowrap" }}>{w.w}</span>
                </span>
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

/** Inline highlighter for UI text (review reply, owner header): pink wipe from `a`, the text turns white under the wipe. */
export const MarkW: React.FC<{ a: number; children: React.ReactNode; pad?: number }> = ({ a, children, pad = 8 }) => {
  const t = useT();
  const m = t < a ? 0 : interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "relative", clipPath: `inset(0 0 0 ${m * 100}%)` }}>{children}</span>
      <span style={{ position: "absolute", left: -pad, right: -pad, top: 0, bottom: 0, clipPath: `inset(0 ${(1 - m) * 100}% 0 0)` }}>
        <span style={{ position: "absolute", left: 0, right: 0, top: "8%", bottom: "4%", background: MARKER, borderRadius: 10, transform: "rotate(-1deg)" }} />
        <span style={{ position: "absolute", left: pad, right: pad, top: 0, color: "#FFFFFF", whiteSpace: "inherit" }}>{children}</span>
      </span>
    </span>
  );
};
