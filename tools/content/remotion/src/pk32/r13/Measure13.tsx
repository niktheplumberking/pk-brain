import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "../../pk31/lib31";
// measuring sheet for caption widths (same font, size, spacing and word margins as Captions13); not part of the reel
export const Measure13: React.FC<{ rows: string[] }> = ({ rows }) => (
  <AbsoluteFill style={{ background: "black" }}>
    {rows.map((r, k) => (
      <div key={k} style={{ position: "absolute", left: 0, right: 20, top: 50 + k * 92, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
        fontFamily: FONT, fontWeight: 800, fontSize: 72, letterSpacing: -1.5, lineHeight: 1.1, whiteSpace: "nowrap", color: "white" }}>
        {r.split(" ").map((w, i) => <span key={i} style={{ margin: `0 ${72 * 0.12}px` }}>{w}</span>)}
      </div>
    ))}
  </AbsoluteFill>
);
