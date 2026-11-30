// Reel #6: a designed, generic 1-star review card (no real business, no invented review text: the review body is grey
// placeholder bars). The owner's reply shows only the words Nick says in the reel.
import React from "react";
import { CHARCOAL, FONT, PINK, StarRow } from "../pk29/lib29";

const bar = (w: string | number, h = 18, o = 0.1): React.CSSProperties => ({ width: w, height: h, borderRadius: h / 2, background: `rgba(20,20,20,${o})` });

/** stars: how many of 5 are filled (animate 0 -> 1). reply: node or null. strike: 0..1 line across the (argument) body. */
export const ReviewCard: React.FC<{
  w: number; stars?: number; reply?: React.ReactNode; replyGlow?: number; argument?: number; argStrike?: number; compact?: boolean; replyTag?: React.ReactNode; bodyDim?: number;
}> = ({ w, stars = 1, reply, replyGlow = 0, argument = 0, argStrike = 0, compact, replyTag, bodyDim = 0 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: 34, borderRadius: 34, background: "white", fontFamily: FONT, color: CHARCOAL,
    boxShadow: "0 30px 80px rgba(0,0,0,.35), 0 6px 16px rgba(0,0,0,.15)" }}>
    <div style={{ opacity: 1 - 0.65 * bodyDim }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 70, height: 70, borderRadius: 99, background: "#cfc8d4" }} />
      <div style={{ flex: 1 }}>
        <div style={bar("44%", 22, 0.16)} />
        <div style={{ ...bar("26%", 14, 0.08), marginTop: 10 }} />
      </div>
    </div>
    <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 16 }}>
      <StarRow fill={stars} size={46} empty="rgba(20,20,20,.13)" />
    </div>
    <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
      <div style={bar("96%")} />{compact ? null : <><div style={bar("88%")} /><div style={bar("62%")} /></>}
    </div>
    </div>
    {argument > 0 ? (
      // the public argument most owners post: long grey reply, struck through
      <div style={{ position: "relative", marginTop: 24, padding: 22, borderRadius: 22, background: "#f4f1f5", opacity: Math.min(1, argument * 2) }}>
        <div style={{ fontWeight: 800, fontSize: 26, color: "rgba(20,20,20,.5)", marginBottom: 12 }}>Response from the owner</div>
        <div style={{ display: "grid", gap: 10 }}>
          {["98%", "94%", "97%", "90%", "70%"].map((x, i) => <div key={i} style={bar(x, 16, 0.12)} />)}
        </div>
        {argStrike > 0 ? <div style={{ position: "absolute", left: -8, top: "54%", height: 12, borderRadius: 6, background: PINK, width: `calc(${argStrike * 100}% + 16px)` }} /> : null}
      </div>
    ) : null}
    {reply ? (
      <div style={{ marginTop: 24, padding: 24, borderRadius: 22, background: "#f4f1f5", border: `3px solid ${replyGlow > 0 ? PINK : "transparent"}`,
        boxShadow: replyGlow > 0 ? `0 0 0 ${8 * replyGlow}px rgba(255,61,139,.15)` : "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontWeight: 800, fontSize: 26, color: "rgba(20,20,20,.5)" }}>Response from the owner</span>
          {replyTag ?? null}
        </div>
        <div style={{ fontWeight: 700, fontSize: 36, lineHeight: 1.25 }}>{reply}</div>
      </div>
    ) : null}
  </div>
);

/** A pink "first name" placeholder chip (the reply template's slot). */
export const NameChip: React.FC = () => (
  <span style={{ display: "inline-block", padding: "0 14px", borderRadius: 12, background: PINK, color: "white", fontWeight: 900, marginRight: 8 }}>First name</span>
);
