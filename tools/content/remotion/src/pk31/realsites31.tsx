// pk31 local overrides used ONLY by R3v3 / R10v3 (Nick's 30 Nov evening notes): PK hot pink accent with white text on pink
// (Nick 30 Nov 16:56 UTC) and real site captures / Nick's real IG picture. Additive: lib31.tsx / ui31b.tsx stay unchanged so
// the other reels are not touched (pink31.tsx is the R4/R6/R8 thread's own file). Pieces: KineticP (Kinetic whose marked
// words turn WHITE as the pink marker swipes under them; pink glow on dark), MarkW (pink marker, white text),
// BrowserWindowP (BrowserWindow with MarkW on the URL), SiteShot (a real page capture), DarkStageP (M8I dark stage with a
// pink glow instead of gold), IgDmThreadP (DM header with Nick's real IG profile picture).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DARK, FONT, FPS, GFONT, GOLD, Grain, INK, MARKER, Word, clamp, easeOut, lerp, useT } from "./lib31";

const PINK_GLOW = "rgba(255,61,139,.55)";

/** Kinetic (lib31) with the pink rule: a marked word goes charcoal -> white while the marker swipes under it. */
export const KineticP: React.FC<{ W: Word[]; from: number; to: number; size: number; dark?: boolean; mark?: string[]; gold?: string[];
  weight?: number; style?: React.CSSProperties; faint?: number; hideUnspoken?: boolean }> =
  ({ W, from, to, size, dark, mark = [], gold = [], weight = 800, style, faint = 0.16, hideUnspoken }) => {
    const t = useT();
    const ws = W.slice(from, to + 1).map((w, k) => ({ ...w, k }));
    return (
      <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.06, letterSpacing: -size * 0.035, textAlign: "center", ...style }}>
        {ws.map((w) => {
          const clean = w.w.replace(/[.,?!]/g, "");
          const on = t >= w.s - 0.03;
          const g = lerp(t, w.s - 0.03, w.s + 0.07, 0, 1);
          const isMark = mark.includes(clean), isGold = gold.includes(clean);
          const m = isMark ? lerp(t, w.s, w.s + 5 / FPS, 0, 1) : 0;
          const base = dark ? (isGold ? GOLD : "#FFFFFF") : INK;
          if (hideUnspoken && !on) return <span key={w.k} style={{ display: "inline-block", margin: `0 ${size * 0.11}px`, opacity: 0 }}>{w.w}</span>;
          return (
            <span key={w.k} style={{ position: "relative", display: "inline-block", margin: `0 ${size * 0.11}px`, transform: `translateY(${8 * (1 - g)}px)` }}>
              {isMark ? <span style={{ position: "absolute", left: -size * 0.08, top: size * 0.18, bottom: size * 0.02, width: `calc(${m * 100}% + ${size * 0.16 * m}px)`,
                background: MARKER, borderRadius: size * 0.1, transform: "rotate(-1.5deg)" }} /> : null}
              <span style={{ position: "relative", color: base, opacity: on ? 1 : faint,
                textShadow: dark && isGold && on ? `0 0 28px ${PINK_GLOW}` : undefined }}>{w.w}</span>
              {/* white copy revealed by the same left-to-right wipe as the marker: no frame shows charcoal on pink or white on the canvas */}
              {isMark && m > 0 && !dark ? <span style={{ position: "absolute", left: 0, top: 0, color: "#FFFFFF", clipPath: `inset(-20% ${(1 - m) * 100}% -20% -10%)` }}>{w.w}</span> : null}
            </span>
          );
        })}
      </div>
    );
  };

/** Pink highlighter swipe behind inline content, the content turns white as the marker passes. */
export const MarkW: React.FC<{ a: number; children: React.ReactNode; pad?: number }> = ({ a, children, pad = 8 }) => {
  const t = useT();
  const m = t < a ? 0 : interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -pad, top: "8%", bottom: "4%", width: `calc(${m * 100}% + ${2 * pad * m}px)`, background: MARKER, borderRadius: 10, transform: "rotate(-1deg)" }} />
      <span style={{ position: "relative" }}>{children}</span>
      {m > 0 ? <span style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", color: "#FFFFFF", clipPath: `inset(-20% ${(1 - m) * 100}% -20% -10%)` }}>{children}</span> : null}
    </span>
  );
};

const Icon: React.FC<{ d: string; size: number; color?: string }> = ({ d, size, color = "#5f6368" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={d} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
/** ui31b BrowserWindow with the white-on-pink URL marker. */
export const BrowserWindowP: React.FC<{ w: number; url: string; tab: string; pageH: number; urlMark?: number; children: React.ReactNode }> =
  ({ w, url, tab, pageH, urlMark, children }) => {
    const k = w / 920;
    return (
      <div style={{ width: w, borderRadius: 26 * k, overflow: "hidden", background: "white", fontFamily: GFONT,
        boxShadow: "0 40px 90px rgba(30,30,60,.20), 0 8px 20px rgba(30,30,60,.10)" }}>
        <div style={{ height: 64 * k, background: "#DEE1E6", display: "flex", alignItems: "flex-end", paddingLeft: 22 * k, gap: 10 * k }}>
          <div style={{ display: "flex", gap: 10 * k, alignSelf: "center", marginRight: 14 * k }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 18 * k, height: 18 * k, borderRadius: 99, background: c }} />)}
          </div>
          <div style={{ height: 48 * k, width: 380 * k, background: "white", borderRadius: `${16 * k}px ${16 * k}px 0 0`, display: "flex", alignItems: "center",
            padding: `0 ${20 * k}px`, gap: 12 * k, fontSize: 26 * k, color: "#3c4043" }}>
            <span style={{ width: 24 * k, height: 24 * k, borderRadius: 6 * k, background: "#1F6E99", flex: "none" }} />
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tab}</span>
          </div>
        </div>
        <div style={{ height: 84 * k, display: "flex", alignItems: "center", gap: 18 * k, padding: `0 ${22 * k}px`, borderBottom: "1px solid #E8EAED" }}>
          <Icon size={34 * k} d="M15 5l-7 7 7 7" />
          <Icon size={34 * k} d="M9 5l7 7-7 7" color="#BDC1C6" />
          <Icon size={34 * k} d="M19 12a7 7 0 1 1-2.05-4.95M19 4v4.5h-4.5" />
          <div style={{ flex: 1, height: 58 * k, borderRadius: 29 * k, background: "#F1F3F4", display: "flex", alignItems: "center", gap: 14 * k, padding: `0 ${22 * k}px`,
            fontSize: 32 * k, color: "#202124" }}>
            <Icon size={28 * k} d="M4 8h10M18 8h2M4 16h2M10 16h10M16 6v4M8 14v4" />
            {urlMark !== undefined ? <MarkW a={urlMark} pad={6 * k}>{url}</MarkW> : <span>{url}</span>}
          </div>
        </div>
        <div style={{ height: pageH, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    );
  };

/** A real page capture filling the browser page area (top-aligned, width-fitted). */
export const SiteShot: React.FC<{ src: string; w: number }> = ({ src, w }) => (
  <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 0, width: w, height: "auto" }} />
);

/** M8I dark explainer with the accent glow in PK pink (the committed lib31 DarkStage is gold). */
export const DarkStageP: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 38% at 50% 104%, rgba(255,61,139,.40) 0%, rgba(255,61,139,.14) 38%, rgba(10,8,6,0) 70%)" }} />
      <Grain seed={Math.floor(f / 4)} opacity={0.07} />
      {children}
    </AbsoluteFill>
  );
};

const IGF = "-apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif";
/** IG DM thread card (ui31b IgDmThread layout) with a real profile picture in the header instead of a letter. */
export const IgDmThreadP: React.FC<{ w: number; name: string; avatar: string; children: React.ReactNode }> = ({ w, name, avatar, children }) => {
  const k = w / 920;
  const s = 84 * k;
  return (
    <div style={{ width: w, background: "white", borderRadius: 40 * k, overflow: "hidden", fontFamily: IGF, boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 * k, padding: `${26 * k}px ${34 * k}px`, borderBottom: "1px solid #EFEFEF" }}>
        <span style={{ width: s, height: s, borderRadius: 99, flex: "none", overflow: "hidden", display: "inline-block",
          boxShadow: `0 0 0 ${s * 0.05}px white, 0 0 0 ${s * 0.1}px #D62976` }}>
          <Img src={staticFile(avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </span>
        <div>
          <div style={{ fontSize: 38 * k, fontWeight: 700, color: "#000" }}>{name}</div>
          <div style={{ fontSize: 28 * k, color: "#8E8E8E" }}>Active now</div>
        </div>
      </div>
      <div style={{ padding: `${30 * k}px ${34 * k}px ${36 * k}px` }}>{children}</div>
    </div>
  );
};
