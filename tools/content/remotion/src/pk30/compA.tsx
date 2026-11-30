// pk30 compA: extra ref components for batch-1 reels (#3, #4, #6, #9), after Nick's 29 Nov "show more, use far more of the
// components" (pka-video-edit rule 12; spec: rules/content-ops/edit-refs-breakdown.md section 2). Same language as pk29:
// fast in (3-5 f, spring), clean out (3 f blur-out or hard), no opacity cross-fades, one accent colour (PINK), no emoji.
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile } from "remotion";
import { CHARCOAL, FONT, FPS, PINK, clamp, easeOut, sp, useT } from "../pk29/lib29";

export const GLASS_BG = "rgba(24,24,22,.86)";
const GLASS_BORDER = "1px solid rgba(255,255,255,.12)";
const SHADOW = "0 24px 60px rgba(0,0,0,.35), 0 4px 12px rgba(0,0,0,.2)";

/** in/out helper: s = landing spring (0..1), out = 3-frame blur-out progress (0..1). Null when outside [a, b). */
export const io = (t: number, a: number, b: number, cfg = { damping: 16, stiffness: 260, mass: 0.6 }) => {
  if (t < a || t >= b) return null;
  return { s: sp(t, a, cfg), out: interpolate(t, [b - 3 / FPS, b], [0, 1], clamp) };
};
export const inStyle = (s: number, out: number, dy = 40): React.CSSProperties => ({
  opacity: Math.min(1, s * 2) * (1 - out),
  filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8 + out * 8}px)`,
  transform: `translateY(${dy * (1 - s)}px) scale(${0.94 + 0.06 * s})`,
});

/** Camera layer: the reel's video (or its person matte) under one transform. */
export const CamLayer: React.FC<{ src: string; transform: string; transparent?: boolean }> = ({ src, transform, transparent }) => (
  <AbsoluteFill style={{ transformOrigin: "0 0", transform }}>
    <OffthreadVideo src={staticFile(src)} muted transparent={transparent} style={{ width: 1080, height: 1920 }} />
  </AbsoluteFill>
);

/** Giant word(s) meant to sit BEHIND the person (render between CamLayer and the matte CamLayer). Pops word by word. */
export const BehindText: React.FC<{ a: number; b: number; lines: { text: string; at: number; color?: string; size?: number }[]; top: number }> =
  ({ a, b, lines, top }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: FONT, fontWeight: 900, lineHeight: 0.92 }}>
        {lines.map((l, k) => {
          if (t < l.at) return <div key={k} style={{ height: (l.size ?? 230) * 0.92 }} />;
          const s = sp(t, l.at, { damping: 15, stiffness: 300, mass: 0.5 });
          return (
            <div key={k} style={{ fontSize: l.size ?? 230, letterSpacing: -(l.size ?? 230) * 0.045, color: l.color ?? "white",
              transform: `scale(${0.8 + 0.2 * s})`, opacity: Math.min(1, s * 2), filter: `blur(${(1 - Math.min(1, s * 1.5)) * 10}px)`,
              textShadow: "0 12px 40px rgba(0,0,0,.25)" }}>{l.text}</div>
          );
        })}
      </div>
    );
  };

/** Count-up number: eases 0 -> value over `dur` s from `a`, then holds. */
export const countUp = (t: number, a: number, value: number, dur = 0.45, decimals = 0) => {
  const p = interpolate(t, [a, a + dur], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (value * p).toFixed(decimals);
};

/** Dark glass panel (fast spring in, 3 f blur-out). */
export const Panel: React.FC<{ a: number; b: number; x: number; y: number; w: number; children: React.ReactNode; light?: boolean; pad?: number; from?: number; hard?: boolean }> =
  ({ a, b, x, y, w, children, light, pad = 32, from = 40, hard }) => {
    const t = useT();
    const v = io(t, a, b);
    if (!v) return null;
    // hard: fully opaque from its first frame (split entrances on a cut: no ghost frames), slides in, hard out
    const st: React.CSSProperties = hard ? { transform: `translateY(${-from * (1 - v.s)}px)` } : inStyle(v.s, v.out, from);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: pad, borderRadius: 34,
        background: light ? "white" : GLASS_BG, border: light ? "none" : GLASS_BORDER, boxShadow: SHADOW, fontFamily: FONT,
        color: light ? CHARCOAL : "white", ...st }}>
        {children}
      </div>
    );
  };

/** One row of a progress list: lands at `on` (stagger), becomes the accent while active. */
export const ListRow: React.FC<{ on: number; active: boolean; done?: boolean; left: React.ReactNode; right?: React.ReactNode; size?: number; light?: boolean }> =
  ({ on, active, left, right, size = 46, light }) => {
    const t = useT();
    if (t < on) // pending row: a dim placeholder bar, so the panel reads as a list still filling in
      return (
        <div style={{ height: size * 1.5, display: "flex", alignItems: "center" }}>
          <div style={{ height: size * 0.42, width: "46%", borderRadius: 99, background: light ? "rgba(20,20,20,.08)" : "rgba(255,255,255,.09)" }} />
        </div>
      );
    const s = sp(t, on, { damping: 18, stiffness: 280, mass: 0.5 });
    const dim = light ? "rgba(20,20,20,.38)" : "rgba(255,255,255,.42)";
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: size * 1.5, gap: 20,
        transform: `translateX(${-30 * (1 - s)}px)`, opacity: Math.min(1, s * 2), filter: `blur(${(1 - Math.min(1, s * 1.5)) * 6}px)` }}>
        <span style={{ fontWeight: active ? 900 : 700, fontSize: size, letterSpacing: -1, color: active ? (light ? CHARCOAL : "white") : dim }}>{left}</span>
        {right !== undefined ? <span style={{ fontWeight: 900, fontSize: size * 1.15, letterSpacing: -1.5, color: active ? PINK : dim }}>{right}</span> : null}
      </div>
    );
  };

/** Marker highlight that wipes left -> right behind its children in 5 f, starting at `at`. */
export const Mark: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = PINK }) => {
  const t = useT();
  const p = interpolate(t, [at, at + 5 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -8, top: "18%", bottom: "8%", width: `calc(${p * 100}% + 16px)`, background: color, borderRadius: 8, opacity: p > 0 ? 1 : 0 }} />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

/** Sticker label that drops in from above with a -5 deg tilt and settles (3 f + 4 f). */
export const Sticker: React.FC<{ a: number; b: number; x: number; y: number; text: string; bg?: string; color?: string; size?: number; rot?: number; dy?: number; swing?: number }> =
  ({ a, b, x, y, text, bg = PINK, color = "white", size = 52, rot = -5, dy = -80, swing = -14 }) => {
    const t = useT();
    const v = io(t, a, b, { damping: 12, stiffness: 300, mass: 0.5 });
    if (!v) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, padding: `${size * 0.28}px ${size * 0.55}px`, background: bg, color, borderRadius: size * 0.32,
        fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: -0.5, boxShadow: "0 14px 34px rgba(0,0,0,.35)", whiteSpace: "nowrap",
        transform: `translateY(${dy * (1 - v.s)}px) rotate(${rot * v.s + (1 - v.s) * swing}deg)`, opacity: Math.min(1, v.s * 2) * (1 - v.out),
        filter: `blur(${v.out * 8}px)` }}>
        {text}
      </div>
    );
  };

/** Typed text: about 2 characters per frame from `at`, with a blinking caret while typing. */
export const Typed: React.FC<{ at: number; text: string; cps?: number; caret?: boolean }> = ({ at, text, cps = 60, caret = true }) => {
  const t = useT();
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  const typing = t >= at && n < text.length;
  const blink = Math.floor(t * 2.5) % 2 === 0;
  return (
    <span>
      {text.slice(0, n)}
      {caret && (typing || blink) && t >= at ? <span style={{ display: "inline-block", width: 4, height: "1em", background: PINK, marginLeft: 3, verticalAlign: "-0.12em" }} /> : null}
    </span>
  );
};

/** Phone mockup that flies in with a rotation (-30 -> rot), tiny overshoot, then a light sweep across the glass. */
export const PhonePop: React.FC<{ a: number; b: number; x: number; y: number; w: number; rot?: number; children: React.ReactNode; from?: "left" | "right" | "down" }> =
  ({ a, b, x, y, w, rot = -6, children, from = "left" }) => {
    const t = useT();
    const v = io(t, a, b, { damping: 14, stiffness: 240, mass: 0.6 });
    if (!v) return null;
    const h = w * 2.05;
    const dx = from === "left" ? -300 : from === "right" ? 300 : 0, dy = from === "down" ? 400 : 120;
    const r0 = from === "right" ? 30 : -30;
    const sweep = interpolate(t, [a + 0.3, a + 0.3 + 4 / FPS], [-0.6, 1.4], clamp);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${dx * (1 - v.s)}px, ${dy * (1 - v.s)}px) rotate(${r0 + (rot - r0) * v.s}deg)`,
        opacity: Math.min(1, v.s * 2.5) * (1 - v.out), filter: `blur(${(1 - Math.min(1, v.s * 1.6)) * 6 + v.out * 8}px)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.16, background: "#0d0d0d", boxShadow: "0 40px 90px rgba(0,0,0,.5), inset 0 0 0 2px rgba(255,255,255,.18)" }} />
        <div style={{ position: "absolute", inset: w * 0.035, borderRadius: w * 0.13, overflow: "hidden", background: "white" }}>
          {children}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${sweep * 100 - 18}%, rgba(255,255,255,.55) ${sweep * 100}%, transparent ${sweep * 100 + 18}%)` }} />
        </div>
        <div style={{ position: "absolute", top: w * 0.06, left: "50%", width: w * 0.3, height: w * 0.075, marginLeft: -w * 0.15, borderRadius: 99, background: "#0d0d0d" }} />
      </div>
    );
  };

/** Name lower-third next to the head; the video under it dims a little while it shows. */
export const LowerThird: React.FC<{ a: number; b: number; x: number; y: number; small: string; big: string }> = ({ a, b, x, y, small, big }) => {
  const t = useT();
  const v = io(t, a, b);
  if (!v) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: FONT, color: "white", ...inStyle(v.s, v.out, 20), textShadow: "0 3px 14px rgba(0,0,0,.5)" }}>
      <div style={{ fontWeight: 700, fontSize: 40, opacity: 0.85 }}>{small}</div>
      <div style={{ fontWeight: 900, fontSize: 96, letterSpacing: -3, lineHeight: 1 }}>{big}</div>
      <div style={{ height: 8, width: interpolate(t, [a + 0.08, a + 0.3], [0, 160], { ...clamp, easing: easeOut }), background: PINK, borderRadius: 4, marginTop: 10 }} />
    </div>
  );
};

/** Dim layer for the video (lower-thirds, explainers). 9 f in, hard off. */
export const Dim: React.FC<{ a: number; b: number; to?: number }> = ({ a, b, to = 0.45 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  return <AbsoluteFill style={{ background: `rgba(10,10,10,${interpolate(t, [a, a + 9 / FPS], [0, to], clamp)})` }} />;
};
