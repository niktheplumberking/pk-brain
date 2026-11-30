// pk30 components (fork B): designed UI breakdowns that SHOW what Nick says (skill rule 12). No emoji, no checkmarks,
// no brand logos, no invented numbers. One focal element at a time; enter with a spring, leave by a 3-frame blur-out.
import React from "react";
import { interpolate } from "remotion";
import { CHARCOAL, FONT, FPS, PINK, clamp, easeOut, sp, useT } from "../pk29/lib29";

/** Card shell (light or dark) that springs in at a and blurs out over the last 3 frames before b. */
export const Card: React.FC<{ a: number; b: number; x: number; y: number; w: number; dark?: boolean; from?: "up" | "down"; pad?: number; children: React.ReactNode }> =
  ({ a, b, x, y, w, dark, from = "up", pad = 30, children }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    const s = sp(t, a, { damping: 17, stiffness: 260, mass: 0.6 });
    const outP = interpolate(t, [b - 3 / FPS, b], [0, 1], clamp);
    const d = (from === "up" ? -50 : 50) * (1 - s);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: pad, borderRadius: 34, fontFamily: FONT,
        background: dark ? "rgba(24,24,22,.9)" : "white", color: dark ? "white" : CHARCOAL, border: dark ? "1px solid rgba(255,255,255,.12)" : "none",
        boxShadow: "0 24px 60px rgba(0,0,0,.32), 0 4px 12px rgba(0,0,0,.18)", transform: `translateY(${d}px) scale(${0.95 + 0.05 * s})`,
        opacity: Math.min(1, s * 2) * (1 - outP), filter: `blur(${(1 - Math.min(1, s * 1.5)) * 8 + outP * 8}px)` }}>
        {children}
      </div>
    );
  };

/** appear 0..1 for an element inside a card (spring at time a). */
export const useIn = (a: number) => sp(useT(), a, { damping: 18, stiffness: 260, mass: 0.5 });

export const Mag: React.FC<{ size: number; color?: string }> = ({ size, color = "#5f6368" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} fill="none" stroke={color} strokeWidth={2.6} /><path d="M15 15l5.5 5.5" stroke={color} strokeWidth={2.8} strokeLinecap="round" /></svg>
);
export const Cursor: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 3px 5px rgba(0,0,0,.35))" }}>
    <path d="M5 2.5l13.5 12.2-6.2.6 3.7 6.9-2.7 1.4-3.7-7-4.6 4.3z" fill="white" stroke={CHARCOAL} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);
export const Phone: React.FC<{ size: number; color?: string }> = ({ size, color = CHARCOAL }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill={color} /></svg>
);

/** Words revealed in sync with speech (each word appears at its spoken time). */
export const SpokenText: React.FC<{ words: { w: string; s: number }[]; color?: string; caret?: boolean }> = ({ words, color = CHARCOAL, caret }) => {
  const t = useT();
  const shown = words.filter((w) => t >= w.s - 0.02);
  const blink = Math.floor(t * 2.4) % 2 === 0;
  return (
    <span style={{ color }}>
      {shown.map((w) => w.w).join(" ")}
      {caret ? <span style={{ display: "inline-block", width: 4, height: "0.95em", marginLeft: 4, verticalAlign: "-0.12em", background: PINK, opacity: blink ? 1 : 0 }} /> : null}
    </span>
  );
};

/** Horizontal strike drawn left to right in 5 frames over an element (absolute, inside a relative parent). */
export const LineStrike: React.FC<{ a: number; color?: string; h?: number }> = ({ a, color = PINK, h = 6 }) => {
  const t = useT();
  if (t < a) return null;
  const p = interpolate(t, [a, a + 5 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return <span style={{ position: "absolute", left: -6, top: "50%", height: h, marginTop: -h / 2, width: `calc(${p * 100}% + 12px)`, background: color, borderRadius: h }} />;
};

/** Pill chip that pops in at a. */
export const Chip: React.FC<{ a: number; children: React.ReactNode; color?: string; bg?: string; size?: number }> = ({ a, children, color = "white", bg = PINK, size = 40 }) => {
  const t = useT();
  if (t < a - 0.02) return null;
  const s = sp(t, a - 0.02, { damping: 15, stiffness: 320, mass: 0.5 });
  return (
    <span style={{ display: "inline-block", padding: `${size * 0.22}px ${size * 0.55}px`, borderRadius: 999, background: bg, color, fontFamily: FONT, fontWeight: 800, fontSize: size,
      transform: `scale(${0.6 + 0.4 * s})`, opacity: Math.min(1, s * 2), marginRight: 14 }}>{children}</span>
  );
};

/** Person silhouette (head + shoulders), SVG. */
export const Person: React.FC<{ size: number; color?: string }> = ({ size, color = "rgba(20,20,20,.18)" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx={12} cy={8.5} r={4.2} fill={color} /><path d="M3.8 21c.6-4.6 4-7.2 8.2-7.2s7.6 2.6 8.2 7.2z" fill={color} /></svg>
);
/** Camera glyph, SVG. */
export const CameraIcon: React.FC<{ size: number; color?: string }> = ({ size, color = "white" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M4 7.5h3.2L8.8 5h6.4l1.6 2.5H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z" fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" /><circle cx={12} cy={13} r={3.6} fill="none" stroke={color} strokeWidth={1.8} /></svg>
);

/** Peephole: the frame closes to a circle around (cx, cy) like looking through a front-door viewer; hard off at b. */
export const Peephole: React.FC<{ a: number; b: number; cx: number; cy: number; r: number }> = ({ a, b, cx, cy, r }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = interpolate(t, [a, a + 8 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const R = r + (1400 - r) * (1 - p);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <mask id="ph"><rect width={1080} height={1920} fill="white" /><circle cx={cx} cy={cy} r={R} fill="black" /></mask>
      </defs>
      <rect width={1080} height={1920} fill="#0d0d0d" mask="url(#ph)" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={10} />
    </svg>
  );
};

/** Key glyph, SVG. */
export const KeyIcon: React.FC<{ size: number; color?: string }> = ({ size, color = CHARCOAL }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx={7.5} cy={12} r={4.2} fill="none" stroke={color} strokeWidth={2.4} /><path d="M11.7 12H21M18 12v3.4M15 12v2.6" stroke={color} strokeWidth={2.4} strokeLinecap="round" /></svg>
);

/** Ring that sweeps from 0 to full between a and a+dur (a clock face for a time span). */
export const SweepRing: React.FC<{ a: number; dur: number; size: number; color?: string; track?: string; children?: React.ReactNode }> =
  ({ a, dur, size, color = PINK, track = "rgba(20,20,20,.1)", children }) => {
    const t = useT();
    const p = interpolate(t, [a, a + dur], [0, 1], { ...clamp, easing: easeOut });
    const r = size / 2 - 10, L = 2 * Math.PI * r;
    return (
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={12} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>{children}</div>
      </div>
    );
  };

/** Text typed letter by letter from a over dur, with a pink caret while typing (and blinking after if caret). */
export const Typed: React.FC<{ text: string; a: number; dur: number; caret?: boolean }> = ({ text, a, dur, caret }) => {
  const t = useT();
  const n = Math.max(0, Math.min(text.length, Math.floor(((t - a) / dur) * text.length + 0.0001)));
  const typing = t >= a && t < a + dur;
  const blink = typing || Math.floor(t * 2.4) % 2 === 0;
  return (
    <span>{text.slice(0, n)}{caret || typing ? <span style={{ display: "inline-block", width: 4, height: "0.95em", marginLeft: 4, verticalAlign: "-0.12em", background: PINK, opacity: blink ? 1 : 0 }} /> : null}</span>
  );
};
