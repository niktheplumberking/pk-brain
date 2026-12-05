import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { CAP_CHUNK_TEXT, CAP_SIZE_PX } from "./R22";
import { FONT } from "../../pk31/lib31";
// measuring sheet (not part of the reel): every caption chunk at its real size, one row each, white on black
export const CapsSheet: React.FC = () => {
  const ip = getInputProps() as { page?: number; rows?: string[]; size?: number };
  const page = Number(ip.page ?? 0);
  const size = ip.size ?? CAP_SIZE_PX;
  const rows = (ip.rows ?? CAP_CHUNK_TEXT).slice(page * 18, page * 18 + 18);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {rows.map((r, k) => (
        <div key={k} style={{ position: "absolute", top: 40 + k * 100, left: 0, right: 0, display: "flex", justifyContent: "center", fontFamily: FONT, fontWeight: 800,
          fontSize: size, letterSpacing: -1.4, lineHeight: 1.1, whiteSpace: "nowrap", color: "white" }}>
          {r.split(" ").map((w, j) => <span key={j} style={{ margin: `0 ${size * 0.12}px` }}>{w}</span>)}
        </div>
      ))}
    </AbsoluteFill>
  );
};
