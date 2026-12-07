// pk29 CanvasCut (Audit 1 v2, approved) with the 7 Dec caption rule: a word shows only once he says it (no grey upcoming words),
// on a white canvas (brand white instead of the old #F6F3F7). Layout, sizes and the glove card are unchanged.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { FONT, PINK, clamp, sp, useT } from "../../pk29/lib29";

type Word = { w: string; s: number; e: number };
export const CanvasCutSpoken: React.FC<{ a: number; b: number; WORDS: Word[]; from: number; to: number; img?: string; imgW?: number; imgRatio?: number; keyWords?: string[] }> =
  ({ a, b, WORDS, from, to, img, imgW = 860, imgRatio = 0.6, keyWords = [] }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    const ws = WORDS.slice(from, to + 1);
    const cardS = sp(t, a + 0.1, { damping: 18, stiffness: 220, mass: 0.6 });
    return (
      <AbsoluteFill style={{ background: "#FFFFFF" }}>
        <div style={{ position: "absolute", top: 500, left: 70, right: 70, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.04, letterSpacing: -4 }}>
          {ws.map((w, k) => {
            const g = interpolate(t, [w.s - 0.02, w.s + 0.08], [0, 1], clamp);
            const isKey = keyWords.includes(w.w.replace(/[.,?]/g, ""));
            return (
              <span key={k} style={{ display: "inline-block", margin: "0 14px", color: isKey && g >= 1 ? PINK : "#141414", opacity: g,
                transform: `translateY(${10 * (1 - g)}px)` }}>{w.w}</span>
            );
          })}
        </div>
        {img ? (
          <div style={{ position: "absolute", left: (1080 - imgW) / 2, top: 900, width: imgW, height: imgW * imgRatio, borderRadius: 40, overflow: "hidden",
            boxShadow: "0 30px 80px rgba(20,20,40,.22), 0 6px 16px rgba(20,20,40,.12)", transform: `translateY(${40 * (1 - cardS)}px)`, opacity: Math.min(1, cardS * 2) }}>
            <Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
      </AbsoluteFill>
    );
  };
