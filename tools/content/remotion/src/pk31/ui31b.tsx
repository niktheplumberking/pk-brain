// pk31 real-UI replicas for v3 reels #6 #8 #10 (the #3/#4/#5 kit is ui31.tsx; both are additive to lib31.tsx).
// Each replica follows the layout of the real product screen, with generic names only (no real business, no real person).
// Text inside a replica is >= 28 px because it IS the UI (pk31-style §4). No check badges, no verified seals, no emoji.
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { FONT, FPS, GFONT, INK, MARKER, clamp, easeOut, lerp, useT } from "./lib31";

// ---------------------------------------------------------------- small helpers
/** Text typed letter by letter from `a` over `dur` s (caret while typing). */
export const Typed: React.FC<{ text: string; a: number; dur: number; caret?: boolean; caretColor?: string }> = ({ text, a, dur, caret = true, caretColor = "#1A73E8" }) => {
  const t = useT();
  const n = Math.max(0, Math.min(text.length, Math.floor(((t - a) / dur) * text.length + 0.001)));
  const typing = t >= a && t < a + dur + 0.25;
  return (
    <span>
      {text.slice(0, n)}
      {caret && typing ? <span style={{ display: "inline-block", width: 4, height: "1em", background: caretColor, marginLeft: 3, verticalAlign: "-0.12em",
        opacity: Math.floor(t * 4) % 2 ? 0.25 : 1 }} /> : null}
    </span>
  );
};
/** A yellow highlighter swipe behind inline content (De marker), drawn left to right from `a`. */
export const Mark: React.FC<{ a: number; children: React.ReactNode; pad?: number; color?: string }> = ({ a, children, pad = 8, color = MARKER }) => {
  const t = useT();
  const m = t < a ? 0 : interpolate(t, [a, a + 6 / FPS], [0, 1], { ...clamp, easing: easeOut });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -pad, top: "8%", bottom: "4%", width: `calc(${m * 100}% + ${2 * pad * m}px)`, background: color, borderRadius: 10, transform: "rotate(-1deg)" }} />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};
/** Slide-up + fade entry for a UI piece that lands on a word (onset - 0.03 s, ~0.28 s). */
export const enter = (t: number, a: number, dy = 40): React.CSSProperties => {
  const p = lerp(t, a, a + 0.28, 0, 1, easeOut);
  return { opacity: t < a ? 0 : Math.min(1, p * 1.6), transform: `translateY(${dy * (1 - p)}px)` };
};
const Icon: React.FC<{ d: string; size: number; color?: string }> = ({ d, size, color = "#5f6368" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d={d} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// ---------------------------------------------------------------- Chrome browser window (light theme)
/** Chrome window: tab strip, toolbar, omnibox with the URL. `urlMark` = time the URL gets the highlighter. */
export const BrowserWindow: React.FC<{ w: number; url: string; tab: string; pageH: number; urlMark?: number; children: React.ReactNode }> =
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
            <span style={{ width: 24 * k, height: 24 * k, borderRadius: 6 * k, background: "#0B3D91", flex: "none" }} />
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
            {urlMark !== undefined ? <Mark a={urlMark} pad={6 * k}>{url}</Mark> : <span>{url}</span>}
          </div>
        </div>
        <div style={{ height: pageH, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    );
  };
/** Chrome's "This site can't be reached" page (DNS_PROBE_FINISHED_NXDOMAIN): what a domain that stopped pointing at the site shows. */
export const ChromeError: React.FC<{ w: number; domain: string }> = ({ w, domain }) => {
  const k = w / 920;
  return (
    <div style={{ position: "absolute", inset: 0, background: "white", padding: `${90 * k}px ${70 * k}px`, fontFamily: GFONT, color: "#202124" }}>
      <svg width={84 * k} height={84 * k} viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6z" fill="none" stroke="#5f6368" strokeWidth={1.6} strokeLinejoin="round" />
        <path d="M14 2v5h5" fill="none" stroke="#5f6368" strokeWidth={1.6} /><circle cx={10} cy={13} r={0.9} fill="#5f6368" /><circle cx={15} cy={13} r={0.9} fill="#5f6368" />
        <path d="M9.5 18c1.6-1.4 4.4-1.4 6 0" fill="none" stroke="#5f6368" strokeWidth={1.4} strokeLinecap="round" /></svg>
      <div style={{ marginTop: 44 * k, fontSize: 54 * k, fontWeight: 400, letterSpacing: -0.5 }}>This site can’t be reached</div>
      <div style={{ marginTop: 26 * k, fontSize: 32 * k, color: "#5f6368", lineHeight: 1.45 }}>
        Check if there is a typo in <b style={{ color: "#202124", fontWeight: 500 }}>{domain}</b>.
      </div>
      <div style={{ marginTop: 40 * k, fontSize: 28 * k, color: "#5f6368", letterSpacing: 0.5 }}>DNS_PROBE_FINISHED_NXDOMAIN</div>
      <div style={{ marginTop: 56 * k, display: "inline-block", padding: `${16 * k}px ${34 * k}px`, borderRadius: 40 * k, background: "#1A73E8", color: "white", fontSize: 30 * k, fontWeight: 500 }}>Reload</div>
    </div>
  );
};
/** A plumber's homepage inside the browser: nav + photo hero with headline and call button (generic business). */
export const PlumberHome: React.FC<{ w: number; h: number; photo: string; name: string; headline: string }> = ({ w, h, photo, name, headline }) => {
  const k = w / 920;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: GFONT }}>
      <div style={{ height: 92 * k, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${36 * k}px`, background: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 * k }}>
          <span style={{ width: 44 * k, height: 44 * k, borderRadius: 12 * k, background: "#0B3D91", display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 700, fontSize: 26 * k }}>Y</span>
          <span style={{ fontSize: 32 * k, fontWeight: 700, color: "#0B3D91" }}>{name}</span>
        </div>
        <span style={{ padding: `${12 * k}px ${26 * k}px`, borderRadius: 30 * k, background: "#F28C28", color: "white", fontSize: 28 * k, fontWeight: 700 }}>Book now</span>
      </div>
      <div style={{ position: "absolute", top: 92 * k, left: 0, right: 0, height: h - 92 * k, overflow: "hidden" }}>
        <Img src={staticFile(photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,20,50,.78) 0%, rgba(5,20,50,.35) 55%, rgba(5,20,50,0) 80%)" }} />
        <div style={{ position: "absolute", left: 40 * k, top: 70 * k, width: 470 * k, color: "white" }}>
          <div style={{ fontSize: 58 * k, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>{headline}</div>
          <div style={{ marginTop: 26 * k, display: "inline-block", padding: `${16 * k}px ${30 * k}px`, borderRadius: 34 * k, background: "#F28C28", fontSize: 30 * k, fontWeight: 700 }}>Call now</div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Instagram comment bar + DM thread (light mode)
const IGF = "-apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif";
export const Avatar: React.FC<{ size: number; letter: string; bg?: string; ring?: boolean }> = ({ size, letter, bg = "#C9C3CF", ring }) => (
  <span style={{ width: size, height: size, borderRadius: 99, flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center",
    background: bg, color: "white", fontFamily: IGF, fontWeight: 700, fontSize: size * 0.42,
    boxShadow: ring ? `0 0 0 ${size * 0.05}px white, 0 0 0 ${size * 0.1}px #D62976` : undefined }}>{letter}</span>
);
/** IG comments sheet with the "Add a comment…" bar, scaled up. Types `text` from `a` over `dur`; Post turns blue once text exists. */
export const IgCommentBar: React.FC<{ w: number; text: string; a: number; dur: number }> = ({ w, text, a, dur }) => {
  const t = useT();
  const k = w / 920;
  const has = t >= a + dur / text.length;
  return (
    <div style={{ width: w, background: "white", borderRadius: 40 * k, padding: `${30 * k}px ${34 * k}px`, boxSizing: "border-box", fontFamily: IGF,
      boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)" }}>
      <div style={{ textAlign: "center", fontSize: 34 * k, fontWeight: 700, color: "#000", paddingBottom: 24 * k, borderBottom: "1px solid #EFEFEF" }}>
        <div style={{ width: 70 * k, height: 8 * k, borderRadius: 4 * k, background: "#D9D9D9", margin: `0 auto ${22 * k}px` }} />Comments
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 * k, marginTop: 30 * k }}>
        <Avatar size={96 * k} letter="Y" bg="#8E8A93" />
        <div style={{ flex: 1, height: 110 * k, borderRadius: 55 * k, border: "2px solid #DBDBDB", display: "flex", alignItems: "center", padding: `0 ${34 * k}px`,
          fontSize: 60 * k, fontWeight: 600, color: "#000" }}>
          {t < a ? <span style={{ color: "#8E8E8E", fontWeight: 400, fontSize: 44 * k }}>Add a comment…</span> : <Typed text={text} a={a} dur={dur} caretColor="#0095F6" />}
        </div>
        <span style={{ fontSize: 40 * k, fontWeight: 700, color: has ? "#0095F6" : "#B2DFFC" }}>Post</span>
      </div>
    </div>
  );
};
/** IG DM thread card: header (avatar, name, "Active now") and any bubbles as children. */
export const IgDmThread: React.FC<{ w: number; name: string; letter: string; children: React.ReactNode }> = ({ w, name, letter, children }) => {
  const k = w / 920;
  return (
    <div style={{ width: w, background: "white", borderRadius: 40 * k, overflow: "hidden", fontFamily: IGF, boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 * k, padding: `${26 * k}px ${34 * k}px`, borderBottom: "1px solid #EFEFEF" }}>
        <Avatar size={84 * k} letter={letter} bg="#16141A" ring />
        <div>
          <div style={{ fontSize: 38 * k, fontWeight: 700, color: "#000" }}>{name}</div>
          <div style={{ fontSize: 28 * k, color: "#8E8E8E" }}>Active now</div>
        </div>
      </div>
      <div style={{ padding: `${30 * k}px ${34 * k}px ${36 * k}px` }}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- Google review with owner reply (Maps / Business Profile style)
export const GStar: React.FC<{ size: number; on: boolean }> = ({ size, on }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 2.2l2.95 6.3 6.9.75-5.15 4.7 1.45 6.85L12 17.3l-6.15 3.5 1.45-6.85L2.15 9.25l6.9-.75z" fill={on ? "#FBBC04" : "#DADCE0"} /></svg>
);
export { FONT, INK };
