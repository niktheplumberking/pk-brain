// Reel #4: a designed, generic plumber contact form (not a real company's form). Fields can be lit (kept), struck and
// collapsed (deleted); the whole form can scroll. Everything is driven by times passed in.
import React from "react";
import { interpolate } from "remotion";
import { CHARCOAL, FONT, FPS, PINK, clamp, easeInOut, easeOut, sp, useT } from "../pk29/lib29";

export type Field = { k: string; label: string; tall?: boolean };
export const FIELDS: Field[] = [
  { k: "name", label: "Full name" }, { k: "phone", label: "Phone number" }, { k: "email", label: "Email" },
  { k: "address", label: "Street address" }, { k: "city", label: "City" }, { k: "zip", label: "ZIP code" },
  { k: "property", label: "Type of property" }, { k: "date", label: "Preferred date" }, { k: "time", label: "Preferred time" },
  { k: "hear", label: "How did you hear about us?" }, { k: "budget", label: "Budget" }, { k: "issue", label: "What's the issue?", tall: true },
  { k: "photos", label: "Upload photos" }, { k: "notes", label: "Anything else?" },
];
const ROW = 118, TALL = 168;

/** lit: field -> time it lights (kept). del: field -> time it is struck (collapses 0.25 s later). dimAt: field -> time it greys
 * out (not kept, not yet deleted). scroll: [t0, t1, px]. */
export const FormCard: React.FC<{
  w: number; h: number; lit?: Record<string, number>; del?: Record<string, number>; scroll?: [number, number, number];
  submit?: number; title?: string; fields?: Field[]; keys?: [number, number][]; dimAt?: Record<string, number>; ping?: Record<string, number>;
}> = ({ w, h, lit = {}, del = {}, scroll, submit, title = "Request service", fields = FIELDS, keys, dimAt = {}, ping = {} }) => {
  const t = useT();
  // keys: [[t, px], ...] scroll keyframes (0.4 s eased move into each)
  const sc = keys ? keys.reduce((cur, [kt, px]) => cur + (px - cur) * interpolate(t, [kt, kt + 0.4], [0, 1], { ...clamp, easing: easeInOut }), 0)
    : scroll ? interpolate(t, [scroll[0], scroll[1]], [0, scroll[2]], { ...clamp, easing: easeInOut }) : 0;
  const sent = submit !== undefined && t >= submit + 0.25;
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "white", fontFamily: FONT, color: CHARCOAL }}>
      <div style={{ transform: `translateY(${-sc}px)`, padding: "34px 38px" }}>
        <div style={{ fontWeight: 900, fontSize: 46, letterSpacing: -1.5, marginBottom: 18 }}>{title}</div>
        {fields.map((f) => {
          const dAt = del[f.k];
          const strike = dAt !== undefined ? interpolate(t, [dAt, dAt + 5 / FPS], [0, 1], { ...clamp, easing: easeOut }) : 0;
          // clamp: a settled spring can read 1.0000001, which made the height negative (invalid CSS, row kept its full height)
          const gone = dAt !== undefined ? Math.min(1, Math.max(0, sp(t, dAt + 0.22, { damping: 22, stiffness: 240, mass: 0.6 }))) : 0;
          const dim = dimAt[f.k] !== undefined && t >= dimAt[f.k] && !(dAt !== undefined && t >= dAt) ? 1 : 0;
          const lAt = lit[f.k];
          const on = lAt !== undefined && t >= lAt ? sp(t, lAt, { damping: 16, stiffness: 300, mass: 0.5 }) : 0;
          const H = f.tall ? TALL : ROW;
          const pAt = ping[f.k]; // one pink ring pulse out of a kept field
          const pg = pAt !== undefined && t >= pAt && t < pAt + 0.6 ? (t - pAt) / 0.6 : -1;
          return (
            <div key={f.k} style={{ position: "relative", height: Math.max(0, H * (1 - gone)), opacity: (1 - gone) * (dim ? 0.3 : 1), transform: `scale(${1 - 0.06 * gone})`, overflow: "hidden" }}>
              <div style={{ fontWeight: 700, fontSize: 26, color: on > 0.5 ? PINK : "rgba(20,20,20,.55)", marginBottom: 8 }}>{f.label}</div>
              <div style={{ height: H - 58, borderRadius: 16, border: `${2 + 2 * on}px solid ${on > 0 ? PINK : "rgba(20,20,20,.14)"}`, background: "#faf8fb",
                boxShadow: [on > 0 ? `0 0 0 ${6 * on}px rgba(255,61,139,.15)` : "", pg >= 0 ? `0 0 0 ${8 + 22 * pg}px rgba(255,61,139,${0.45 * (1 - pg)})` : ""].filter(Boolean).join(", ") || "none" }} />
              {strike > 0 ? <div style={{ position: "absolute", left: -6, top: 22 + (H - 58) / 2, height: 10, width: `calc(${strike * 100}% + 12px)`, background: PINK, borderRadius: 5 }} /> : null}
            </div>
          );
        })}
        <div style={{ marginTop: 12, height: 92, borderRadius: 20, background: sent ? "#1f9d55" : PINK, color: "white", display: "flex", alignItems: "center",
          justifyContent: "center", fontWeight: 900, fontSize: 40, transform: submit !== undefined && t >= submit ? `scale(${1 - 0.05 * Math.sin(Math.min(1, (t - submit) / 0.2) * Math.PI)})` : undefined }}>
          {sent ? "Request sent" : "Send request"}
        </div>
      </div>
    </div>
  );
};
