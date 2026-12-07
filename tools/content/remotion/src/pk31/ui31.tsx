// pk31 real-UI kit (v3 reels #3 #4 #5). Additive to lib31.tsx (which stays the R9v3 pilot's library).
// Every piece is a faithful replica of a real screen, shown BIG (>= 60% W, pk31-style §4 "Real-UI replica"):
// phone shell (main_components / De phone card), browser window + plumber homepage (Db UI cards), iOS Recents call log,
// calendar week, Instagram "Try Again Later" dialog, Instagram profile header with Follow -> Following, Instagram comment
// sheet, Google results page. Business names are generic, phone numbers use the fictional 555-01xx range.
// No check badges, no verified seals, no emoji (pk31-style §6).
import React from "react";
import { Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { FPS, GFONT, MARKER, MarkWipe, clamp, lerp, sp, easeInOut } from "./lib31";

export const UI = "Roboto, 'Helvetica Neue', Arial, sans-serif";
export const IG_BLUE = "#0095F6";

// ---------------------------------------------------------------- phone shell
/** Modern iPhone shell: black bezel, dynamic island, status bar. Screen area = w x w*2.1 (children fill it). */
export const PhoneShell: React.FC<{ w: number; dark?: boolean; children: React.ReactNode; shadow?: boolean }> = ({ w, dark, children, shadow = true }) => {
  const k = w / 400;
  const h = w * 2.1;
  return (
    <div style={{ width: w + 24 * k, height: h + 24 * k, borderRadius: 64 * k, background: "#0d0d0f", padding: 12 * k, boxSizing: "border-box",
      boxShadow: shadow ? "0 50px 110px rgba(20,20,40,.35), 0 12px 30px rgba(20,20,40,.25), inset 0 0 0 2px #2b2b30" : undefined, position: "relative" }}>
      <div style={{ width: w, height: h, borderRadius: 52 * k, overflow: "hidden", position: "relative", background: dark ? "#000" : "#fff" }}>
        {children}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 54 * k, display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: `0 ${34 * k}px`, fontFamily: UI, fontWeight: 600, fontSize: 17 * k, color: dark ? "#fff" : "#000", pointerEvents: "none" }}>
          <span>9:41</span>
          <span style={{ display: "flex", gap: 6 * k, alignItems: "center" }}>
            <svg width={18 * k} height={12 * k} viewBox="0 0 18 12">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4.6} y={9 - i * 3} width={3.4} height={3 + i * 3} rx={0.8} fill="currentColor" />)}</svg>
            <svg width={26 * k} height={12 * k} viewBox="0 0 26 12"><rect x={0.5} y={0.5} width={22} height={11} rx={3} fill="none" stroke="currentColor" opacity={0.45} /><rect x={2} y={2} width={17} height={8} rx={1.8} fill="currentColor" /><rect x={23.5} y={4} width={1.6} height={4} rx={0.8} fill="currentColor" opacity={0.45} /></svg>
          </span>
        </div>
        <div style={{ position: "absolute", top: 11 * k, left: "50%", width: 120 * k, height: 34 * k, marginLeft: -60 * k, borderRadius: 20 * k, background: "#000" }} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- browser window
export const BrowserShell: React.FC<{ w: number; h: number; url: string; children: React.ReactNode }> = ({ w, h, url, children }) => {
  const k = w / 1000;
  return (
    <div style={{ width: w, height: h, borderRadius: 22 * k, overflow: "hidden", background: "#fff", position: "relative",
      boxShadow: "0 50px 110px rgba(20,20,50,.22), 0 10px 28px rgba(20,20,50,.14), 0 0 0 1px rgba(0,0,0,.06)" }}>
      <div style={{ height: 70 * k, background: "#F2F1F4", borderBottom: "1px solid #E2E0E6", display: "flex", alignItems: "center", padding: `0 ${26 * k}px`, gap: 12 * k }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 17 * k, height: 17 * k, borderRadius: "50%", background: c }} />)}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{ width: "62%", height: 42 * k, borderRadius: 12 * k, background: "#E4E2E8", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 * k,
            fontFamily: UI, fontSize: 22 * k, color: "#3c3c43" }}>
            <svg width={16 * k} height={20 * k} viewBox="0 0 16 20"><rect x={1.5} y={8.5} width={13} height={10} rx={2} fill="#6e6e73" /><path d="M4.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="#6e6e73" strokeWidth={2} /></svg>
            {url}
          </div>
        </div>
        <div style={{ width: 70 * k }} />
      </div>
      <div style={{ position: "absolute", top: 70 * k, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- plumber homepage (generic brand)
export type Brand = { name: string; short: string; city: string; phone: string; navy: string; accent: string; photo: string; headline: string; sub: string };
const Logo: React.FC<{ b: Brand; s: number; light?: boolean }> = ({ b, s, light }) => (
  <div style={{ display: "flex", alignItems: "center", gap: s * 0.35 }}>
    <svg width={s} height={s} viewBox="0 0 40 40"><rect width={40} height={40} rx={10} fill={b.accent} />
      <path d="M20 8c-5 7-9 11.5-9 16a9 9 0 0 0 18 0c0-4.5-4-9-9-16z" fill="white" /></svg>
    <div style={{ fontFamily: UI, fontWeight: 800, fontSize: s * 0.56, letterSpacing: -0.3, color: light ? "#fff" : b.navy, lineHeight: 1 }}>{b.name}</div>
  </div>
);
const SERVICES: [string, string][] = [["Drain Cleaning", "M6 20h28M10 20v10h20V20M16 12h8"], ["Water Heaters", "M14 8h12v24H14zM20 32v4M17 14h6"], ["Leak Repair", "M20 8c-4 6-7 9.5-7 13a7 7 0 0 0 14 0c0-3.5-3-7-7-13z"]];
/** reveal(i) in 0..1 per section index (0 nav, 1 hero photo, 2 headline, 3 buttons, 4 services); default all shown. */
export const PlumberSite: React.FC<{ w: number; b: Brand; mobile?: boolean; reveal?: (i: number) => number; scroll?: number }> = ({ w, b, mobile, reveal = () => 1, scroll = 0 }) => {
  const k = w / (mobile ? 400 : 1000);
  const R = (i: number, extra: React.CSSProperties = {}): React.CSSProperties => {
    const v = reveal(i);
    return { opacity: Math.min(1, v * 1.6), transform: `translateY(${(1 - v) * 26 * k}px)`, ...extra };
  };
  if (mobile) {
    return (
      <div style={{ width: w, background: "#fff", fontFamily: UI, transform: `translateY(${-scroll}px)` }}>
        <div style={{ height: 54 * k }} />
        <div style={{ ...R(0), height: 64 * k, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${18 * k}px`, borderBottom: "1px solid #eee" }}>
          <Logo b={b} s={32 * k} />
          <svg width={26 * k} height={20 * k} viewBox="0 0 26 20"><path d="M1 2h24M1 10h24M1 18h24" stroke={b.navy} strokeWidth={2.6} strokeLinecap="round" /></svg>
        </div>
        <div style={{ ...R(1), height: 300 * k, position: "relative", overflow: "hidden" }}>
          <Img src={staticFile(b.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 30%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(8,20,40,.75) 100%)" }} />
          <div style={{ position: "absolute", left: 18 * k, bottom: 16 * k, color: "#fff", fontSize: 14 * k, fontWeight: 600, display: "flex", gap: 6 * k, alignItems: "center" }}>
            <span style={{ color: "#FBBC04", letterSpacing: 1 }}>★★★★★</span> Trusted local plumbers
          </div>
        </div>
        <div style={{ padding: `${22 * k}px ${18 * k}px 0` }}>
          <div style={{ ...R(2), fontSize: 33 * k, fontWeight: 800, color: b.navy, lineHeight: 1.08, letterSpacing: -0.8 }}>{b.headline}</div>
          <div style={{ ...R(2), fontSize: 16 * k, color: "#4a5363", marginTop: 10 * k, lineHeight: 1.4 }}>{b.sub}</div>
          <div style={{ ...R(3), marginTop: 18 * k, height: 56 * k, borderRadius: 14 * k, background: b.accent, color: "#fff", fontWeight: 700, fontSize: 19 * k,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10 * k }}>Call {b.phone}</div>
          <div style={{ ...R(3), marginTop: 10 * k, height: 56 * k, borderRadius: 14 * k, border: `2px solid ${b.navy}`, color: b.navy, fontWeight: 700, fontSize: 19 * k,
            display: "flex", alignItems: "center", justifyContent: "center" }}>Book a Plumber</div>
          <div style={{ ...R(4), marginTop: 26 * k }}>
            {SERVICES.map(([s, d]) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 14 * k, padding: `${14 * k}px 0`, borderTop: "1px solid #eee" }}>
                <div style={{ width: 46 * k, height: 46 * k, borderRadius: 12 * k, background: "#EEF3FA", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={28 * k} height={28 * k} viewBox="0 0 40 40"><path d={d} fill="none" stroke={b.navy} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div style={{ fontSize: 18 * k, fontWeight: 700, color: b.navy }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ width: w, background: "#fff", fontFamily: UI, transform: `translateY(${-scroll}px)` }}>
      <div style={{ ...R(0), height: 84 * k, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${40 * k}px`, borderBottom: "1px solid #eee" }}>
        <Logo b={b} s={40 * k} />
        <div style={{ display: "flex", gap: 30 * k, fontSize: 17 * k, color: "#33404f", fontWeight: 500 }}>{["Services", "Areas", "Reviews", "About"].map((x) => <span key={x}>{x}</span>)}</div>
        <div style={{ height: 48 * k, padding: `0 ${22 * k}px`, borderRadius: 12 * k, background: b.accent, color: "#fff", fontWeight: 700, fontSize: 17 * k, display: "flex", alignItems: "center" }}>Call {b.phone}</div>
      </div>
      <div style={{ ...R(1), height: 470 * k, position: "relative", overflow: "hidden" }}>
        <Img src={staticFile(b.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% 35%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(6,18,38,.88) 0%, rgba(6,18,38,.62) 42%, rgba(6,18,38,0) 70%)" }} />
        <div style={{ position: "absolute", left: 48 * k, top: 70 * k, width: 520 * k, color: "#fff" }}>
          <div style={{ ...R(2), fontSize: 15 * k, fontWeight: 700, letterSpacing: 2, color: "#FFD08A", textTransform: "uppercase" }}>{b.city} · Licensed &amp; insured</div>
          <div style={{ ...R(2), fontSize: 54 * k, fontWeight: 800, lineHeight: 1.04, letterSpacing: -1.4, marginTop: 14 * k }}>{b.headline}</div>
          <div style={{ ...R(2), fontSize: 19 * k, lineHeight: 1.45, marginTop: 16 * k, color: "rgba(255,255,255,.86)" }}>{b.sub}</div>
          <div style={{ ...R(3), display: "flex", gap: 14 * k, marginTop: 26 * k }}>
            <div style={{ height: 58 * k, padding: `0 ${26 * k}px`, borderRadius: 14 * k, background: b.accent, fontWeight: 700, fontSize: 19 * k, display: "flex", alignItems: "center" }}>Call Now</div>
            <div style={{ height: 58 * k, padding: `0 ${26 * k}px`, borderRadius: 14 * k, border: "2px solid rgba(255,255,255,.8)", fontWeight: 700, fontSize: 19 * k, display: "flex", alignItems: "center" }}>Book Online</div>
          </div>
        </div>
      </div>
      <div style={{ ...R(4), display: "flex", gap: 22 * k, padding: `${34 * k}px ${40 * k}px` }}>
        {SERVICES.map(([s, d]) => (
          <div key={s} style={{ flex: 1, borderRadius: 18 * k, background: "#F5F7FB", padding: `${24 * k}px ${22 * k}px` }}>
            <svg width={40 * k} height={40 * k} viewBox="0 0 40 40"><path d={d} fill="none" stroke={b.accent} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div style={{ fontSize: 21 * k, fontWeight: 800, color: b.navy, marginTop: 12 * k }}>{s}</div>
            <div style={{ fontSize: 15 * k, color: "#5a6473", marginTop: 6 * k, lineHeight: 1.4 }}>Same-day service, upfront pricing.</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- iOS Phone "Recents"
export type CallRow = { name: string; sub: string; time: string };
const OutIcon: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill="#8e8e93" />
    <path d="M14 3h7v7M21 3l-7 7" fill="none" stroke="#8e8e93" strokeWidth={2} strokeLinecap="round" /></svg>
);
/** iOS Recents list (light). `scroll` in rows (float) moves the list up. */
export const CallLog: React.FC<{ w: number; rows: CallRow[]; scroll: number }> = ({ w, rows, scroll }) => {
  const k = w / 400; const RH = 64 * k;
  return (
    <div style={{ width: w, height: "100%", background: "#fff", fontFamily: UI, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 54 * k, left: 0, right: 0, height: 120 * k, background: "#fff", zIndex: 2, padding: `${6 * k}px ${18 * k}px 0` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 17 * k, color: "#007AFF" }}>
          <span>Edit</span>
          <div style={{ display: "flex", background: "#EEEEF0", borderRadius: 9 * k, padding: 2 * k, fontSize: 14 * k, color: "#000", fontWeight: 600 }}>
            <span style={{ background: "#fff", borderRadius: 7 * k, padding: `${4 * k}px ${16 * k}px`, boxShadow: "0 1px 3px rgba(0,0,0,.12)" }}>All</span>
            <span style={{ padding: `${4 * k}px ${14 * k}px`, fontWeight: 500 }}>Missed</span>
          </div>
          <span style={{ width: 30 * k }} />
        </div>
        <div style={{ fontSize: 34 * k, fontWeight: 800, letterSpacing: -0.6, marginTop: 10 * k, color: "#000" }}>Recents</div>
      </div>
      <div style={{ position: "absolute", top: 174 * k, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${-scroll * RH}px)` }}>
          {rows.map((r, i) => (
            <div key={i} style={{ height: RH, display: "flex", alignItems: "center", padding: `0 ${16 * k}px 0 ${12 * k}px`, gap: 8 * k }}>
              <div style={{ width: 22 * k, display: "flex", justifyContent: "center" }}><OutIcon s={15 * k} /></div>
              <div style={{ flex: 1, borderBottom: "1px solid #E5E5EA", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 17 * k, fontWeight: 600, color: "#000", whiteSpace: "nowrap" }}>{r.name}</div>
                  <div style={{ fontSize: 14 * k, color: "#8e8e93", marginTop: 2 * k }}>{r.sub}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 * k, fontSize: 15 * k, color: "#8e8e93" }}>
                  {r.time}
                  <svg width={22 * k} height={22 * k} viewBox="0 0 24 24"><circle cx={12} cy={12} r={10} fill="none" stroke="#007AFF" strokeWidth={1.6} /><path d="M12 10.5v6" stroke="#007AFF" strokeWidth={1.8} strokeLinecap="round" /><circle cx={12} cy={7.3} r={1.2} fill="#007AFF" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- calendar week (Google Calendar look)
export type CalEvent = { day: number; start: number; end: number; title: string; time: string };
/** pop(i) 0..1 per event; dead(i) 0..1 turns the event into a red "No-show". */
export const CalendarWeek: React.FC<{ w: number; h: number; days: string[]; dates: number[]; month: string; events: CalEvent[]; pop: (i: number) => number; dead: (i: number) => number; hours?: [number, number] }> =
  ({ w, h, days, dates, month, events, pop, dead, hours = [9, 17] }) => {
    const k = w / 1000; const head = 150 * k; const gutter = 78 * k;
    const colW = (w - gutter) / days.length; const span = hours[1] - hours[0]; const rowH = (h - head) / span;
    return (
      <div style={{ width: w, height: h, background: "#fff", borderRadius: 28 * k, overflow: "hidden", position: "relative", fontFamily: UI,
        boxShadow: "0 40px 100px rgba(20,20,50,.18), 0 8px 24px rgba(20,20,50,.10)" }}>
        <div style={{ position: "absolute", left: 30 * k, top: 22 * k, fontSize: 34 * k, color: "#3c4043", fontWeight: 400 }}>{month}</div>
        {days.map((d, i) => (
          <div key={d} style={{ position: "absolute", left: gutter + i * colW, width: colW, top: 70 * k, textAlign: "center", color: "#70757a" }}>
            <div style={{ fontSize: 18 * k, fontWeight: 500, letterSpacing: 1 }}>{d}</div>
            <div style={{ fontSize: 40 * k, color: "#3c4043", marginTop: 2 * k }}>{dates[i]}</div>
          </div>
        ))}
        {Array.from({ length: span + 1 }).map((_, j) => (
          <div key={j} style={{ position: "absolute", left: gutter, right: 0, top: head + j * rowH, borderTop: "1px solid #E8EAED" }}>
            <div style={{ position: "absolute", left: -gutter + 10 * k, top: -11 * k, fontSize: 17 * k, color: "#70757a" }}>{j < span ? `${((hours[0] + j - 1) % 12) + 1} ${hours[0] + j < 12 ? "AM" : "PM"}` : ""}</div>
          </div>
        ))}
        {days.map((_, i) => <div key={i} style={{ position: "absolute", top: head, bottom: 0, left: gutter + i * colW, borderLeft: "1px solid #E8EAED" }} />)}
        {events.map((e, i) => {
          const p = pop(i); const d = dead(i);
          const bg = d > 0.5 ? "#D93025" : "#1A73E8"; const fg = "#fff";
          return (
            <div key={i} style={{ position: "absolute", left: gutter + e.day * colW + 6 * k, width: colW - 12 * k, top: head + (e.start - hours[0]) * rowH + 4 * k,
              height: (e.end - e.start) * rowH - 8 * k, borderRadius: 12 * k, background: bg, color: fg, padding: `${10 * k}px ${12 * k}px`, boxSizing: "border-box",
              opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: "50% 0%",
              boxShadow: d > 0.5 ? "0 10px 30px rgba(217,48,37,.45)" : "0 6px 16px rgba(26,115,232,.3)" }}>
              <div style={{ fontSize: 27 * k, fontWeight: 700, lineHeight: 1.1 }}>{d > 0.5 ? "No-show" : e.title}</div>
              <div style={{ fontSize: 21 * k, marginTop: 4 * k, opacity: 0.92, textDecoration: d > 0.5 ? "line-through" : "none" }}>{e.time}</div>
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- Instagram "Try Again Later" dialog (dark mode)
export const IgRestrict: React.FC<{ w: number }> = ({ w }) => {
  const k = w / 800;
  return (
    <div style={{ width: w, borderRadius: 44 * k, background: "#262626", fontFamily: UI, color: "#fff", overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,.6)" }}>
      <div style={{ padding: `${62 * k}px ${60 * k}px ${50 * k}px`, textAlign: "center" }}>
        <div style={{ fontSize: 50 * k, fontWeight: 700, letterSpacing: -0.4 }}>Try Again Later</div>
        <div style={{ fontSize: 34 * k, color: "#A8A8A8", marginTop: 22 * k, lineHeight: 1.4 }}>We restrict certain activity to protect our community. Tell us if you think we made a mistake.</div>
      </div>
      <div style={{ borderTop: "1px solid #3a3a3a", height: 108 * k, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 * k, fontWeight: 700, color: IG_BLUE }}>Tell us</div>
      <div style={{ borderTop: "1px solid #3a3a3a", height: 108 * k, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 * k }}>OK</div>
    </div>
  );
};

// ---------------------------------------------------------------- Instagram profile card with the Follow button
/** IG profile top as a big centred card (shown at reel scale, not phone scale): avatar with the story ring, handle,
 *  name + bio, the blue Follow button and grey Message button. `press` 0..1 (finger down), `done` 0..1 (Follow ->
 *  Following: grey button, chevron). Avatar = live video crop of the speaker. */
export const IgProfile: React.FC<{ w: number; handle: string; name: string; bio: string; avatar: { src: string; x: number; y: number; z: number } | { img: string }; press: number; done: number }> =
  ({ w, handle, name, bio, avatar, press, done }) => {
    const k = w / 1000; const A = 330 * k;
    const following = done >= 0.5;
    const bs = 1 - 0.07 * press + 0.05 * Math.sin(Math.min(1, done) * Math.PI);
    return (
      <div style={{ width: w, background: "#fff", fontFamily: UI, color: "#000", borderRadius: 56 * k, padding: `${64 * k}px ${56 * k}px ${60 * k}px`, boxSizing: "border-box",
        boxShadow: "0 50px 110px rgba(20,20,50,.16), 0 10px 26px rgba(20,20,50,.10)", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: A + 30 * k, height: A + 30 * k, borderRadius: "50%", padding: 8 * k, boxSizing: "border-box",
          background: "conic-gradient(from 210deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5, #FEDA75)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", padding: 7 * k, boxSizing: "border-box" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", position: "relative", background: "#ddd" }}>
              {"img" in avatar ? (
                // a real profile picture (Nick 30 Nov: any profile picture is his real IG one)
                <Img src={staticFile(avatar.img)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              ) : (
                <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0",
                  transform: `translate(${A / 2 - avatar.x * avatar.z}px, ${A / 2 - avatar.y * avatar.z}px) scale(${avatar.z})` }}>
                  <OffthreadVideo src={staticFile(avatar.src)} muted style={{ width: 1080, height: 1920 }} />
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 * k, fontSize: 66 * k, fontWeight: 700, letterSpacing: -0.6, marginTop: 36 * k }}>{handle}</div>
        <div style={{ fontSize: 48 * k, fontWeight: 600, marginTop: 14 * k }}>{name}</div>
        {bio ? <div style={{ fontSize: 46 * k, color: "#3a3a3a", marginTop: 6 * k }}>{bio}</div> : null}
        <div style={{ display: "flex", gap: 20 * k, marginTop: 50 * k, width: "100%" }}>
          <div style={{ flex: 1.4, height: 150 * k, borderRadius: 30 * k, background: following ? "#EFEFEF" : IG_BLUE, color: following ? "#000" : "#fff",
            fontSize: 60 * k, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 * k, transform: `scale(${bs})` }}>
            {following ? "Following" : "Follow"}
            {following ? <svg width={38 * k} height={38 * k} viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="#000" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
          </div>
          <div style={{ flex: 1, height: 150 * k, borderRadius: 30 * k, background: "#EFEFEF", fontSize: 60 * k, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>Message</div>
        </div>
      </div>
    );
  };

/** A finger-tap marker (iOS touch: soft grey disc that shrinks on press and ripples out on release). */
export const Tap: React.FC<{ x: number; y: number; t: number; at: number }> = ({ x, y, t, at }) => {
  if (t < at - 0.25 || t > at + 0.6) return null;
  const inn = lerp(t, at - 0.25, at, 0, 1);
  const rip = lerp(t, at, at + 0.5, 0, 1);
  const r = 70 - 18 * inn;
  return (
    <>
      <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "rgba(40,40,50,.28)",
        border: "3px solid rgba(255,255,255,.9)", opacity: t < at ? inn : 1 - rip, boxShadow: "0 6px 20px rgba(0,0,0,.18)" }} />
      {t >= at ? <div style={{ position: "absolute", left: x - 60 - 90 * rip, top: y - 60 - 90 * rip, width: 120 + 180 * rip, height: 120 + 180 * rip, borderRadius: "50%",
        border: `${4 * (1 - rip)}px solid rgba(0,149,246,${0.7 * (1 - rip)})` }} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- slot-reel digit (spins, settles on a final glyph)
export const SlotGlyph: React.FC<{ t: number; start: number; stop: number; size: number; final: string; color: string; seq?: string[] }> = ({ t, start, stop, size, final, color, seq = ["0", "1", "2", "3", "4", "5"] }) => {
  const H = size * 1.05;
  const glyphs = [...seq, ...seq, ...seq, final];
  const n = glyphs.length - 1;
  const p = t < start ? 0 : lerp(t, start, stop, 0, 1, easeInOut);
  const pos = p * n;
  return (
    <div style={{ height: H, overflow: "hidden", display: "inline-block", verticalAlign: "bottom",
      WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%)" }}>
      <div style={{ transform: `translateY(${-pos * H}px)`, filter: `blur(${p > 0 && p < 1 ? Math.min(6, 10 * Math.sin(p * Math.PI)) : 0}px)` }}>
        {glyphs.map((g, i) => <div key={i} style={{ height: H, lineHeight: `${H}px`, fontSize: size, color, textAlign: "center" }}>{g}</div>)}
      </div>
    </div>
  );
};

void GFONT; void sp;

// ---------------------------------------------------------------- contact form (a plumber site's "Request service" form)
export type Field = { label: string; kind?: "text" | "select" | "area"; value?: string };
/** keep(i) 0..1 = yellow keep ring; gone(i) 0..1 = row collapses away; typed(i) = characters of `value` shown. */
export const ContactForm: React.FC<{ w: number; title: string; fields: Field[]; keep?: (i: number) => number; gone?: (i: number) => number;
  typed?: (i: number) => number; button?: string; sent?: number; accent?: string; sentBg?: string; rowH?: number; scroll?: number; strike?: (i: number) => number; fs?: number;
  ring?: [string, string] }> =
  ({ w, title, fields, keep = () => 0, gone = () => 0, typed = () => 0, button = "Send request", sent = 0, accent = "#E8590C", sentBg = "#1E8E3E", rowH = 150, scroll = 0, strike = () => 0, fs = 1,
    ring = [MARK, "rgba(255,212,59,.45)"] }) => {  // ring (optional, added 30 Nov for R4 pink): keep-ring colour + glow; default unchanged
    const k = w / 900;
    const kf = k * fs; // text scale (fs > 1 for a form shown small, e.g. on a phone beside his head)
    return (
      <div style={{ width: w, background: "#fff", fontFamily: UI, padding: `${40 * k}px ${44 * k}px ${44 * k}px`, boxSizing: "border-box", transform: `translateY(${-scroll}px)` }}>
        <div style={{ fontSize: 50 * kf, fontWeight: 800, color: "#0B2545", letterSpacing: -1 }}>{title}</div>
        <div style={{ marginTop: 20 * k }}>
          {fields.map((f, i) => {
            const g = gone(i); const kp = keep(i); const st = strike(i);
            const h = (f.kind === "area" ? rowH * 1.45 : rowH) * k * (1 - g);
            const shown = f.value ? f.value.slice(0, Math.floor(typed(i))) : "";
            return (
              <div key={i} style={{ height: h, overflow: "hidden", opacity: Math.max(0, 1 - 2.5 * g) }}>
                <div style={{ fontSize: 28 * kf, fontWeight: 600, color: st > 0.05 ? "#D93025" : "#33404f", marginBottom: 10 * k, marginTop: 6 * k, lineHeight: 1.15 }}>{f.label}</div>
                <div style={{ position: "relative", height: (f.kind === "area" ? rowH * 1.45 - 34 * fs - 30 : rowH - 34 * fs - 30) * k, borderRadius: 16 * k,
                  border: `${2 + 3 * Math.max(kp, st)}px solid ${st > 0.05 ? "#D93025" : kp > 0.05 ? ring[0] : "#CED4DD"}`,
                  boxShadow: kp > 0.05 ? `0 0 0 ${8 * kp * k}px ${ring[1]}` : "none", background: "#FAFBFC", display: "flex", alignItems: f.kind === "area" ? "flex-start" : "center",
                  padding: `${f.kind === "area" ? 18 * k : 0}px ${24 * k}px`, boxSizing: "border-box", fontSize: 32 * kf, color: "#111", justifyContent: "space-between" }}>
                  {st > 0.02 ? <div style={{ position: "absolute", left: 16 * k, top: "50%", height: 6 * k, borderRadius: 3 * k, background: "#D93025", width: `calc(${st * 100}% - ${32 * k * st}px)` }} /> : null}
                  <span>{shown}{f.value && typed(i) > 0 && typed(i) < f.value.length ? <span style={{ borderLeft: `${3 * k}px solid ${IG_BLUE}`, marginLeft: 2 }} /> : null}</span>
                  {f.kind === "select" ? <svg width={28 * k} height={28 * k} viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="#5f6368" strokeWidth={2.4} strokeLinecap="round" /></svg> : null}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 26 * k, height: 104 * k * Math.max(1, fs * 0.8), borderRadius: 18 * k, background: sent > 0.5 ? sentBg : accent, color: "#fff", fontSize: 36 * kf, fontWeight: 800,
          display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.05 * Math.sin(Math.min(1, sent) * Math.PI)})` }}>
          {sent > 0.5 ? "Request sent" : button}
        </div>
      </div>
    );
  };
const MARK = "#F5B700";

// ---------------------------------------------------------------- iOS outgoing call screen
export const CallScreen: React.FC<{ w: number; name: string; status: string; initials: string }> = ({ w, name, status, initials }) => {
  const k = w / 400;
  const btn = (label: string, d: string) => (
    <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 * k }}>
      <div style={{ width: 76 * k, height: 76 * k, borderRadius: "50%", background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={34 * k} height={34 * k} viewBox="0 0 24 24"><path d={d} fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div style={{ fontSize: 13 * k, color: "#fff" }}>{label}</div>
    </div>
  );
  return (
    <div style={{ width: w, height: "100%", background: "linear-gradient(180deg, #3a4a5c 0%, #1d2530 60%, #11161d 100%)", fontFamily: UI, color: "#fff", position: "relative" }}>
      <div style={{ position: "absolute", top: 120 * k, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ width: 96 * k, height: 96 * k, borderRadius: "50%", margin: "0 auto", background: "linear-gradient(180deg,#a5adb8,#7d8693)", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 40 * k, fontWeight: 600 }}>{initials}</div>
        <div style={{ fontSize: 15 * k, color: "rgba(255,255,255,.7)", marginTop: 18 * k }}>{status}</div>
        <div style={{ fontSize: 36 * k, fontWeight: 500, marginTop: 6 * k }}>{name}</div>
      </div>
      <div style={{ position: "absolute", top: 470 * k, left: 40 * k, right: 40 * k, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: 28 * k }}>
        {[["speaker", "M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6"], ["FaceTime", "M3 7h12v10H3zM15 11l6-4v10l-6-4"], ["mute", "M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M4 4l16 16"],
          ["add", "M12 5v14M5 12h14"], ["end", ""], ["keypad", "M6 6h1M12 6h1M18 6h1M6 12h1M12 12h1M18 12h1M6 18h1M12 18h1M18 18h1"]].map(([l, d]) =>
          l === "end" ? <div key="end" /> : btn(l, d))}
      </div>
      <div style={{ position: "absolute", bottom: 90 * k, left: "50%", marginLeft: -38 * k, width: 76 * k, height: 76 * k, borderRadius: "50%", background: "#EB4E3D",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={38 * k} height={38 * k} viewBox="0 0 24 24" style={{ transform: "rotate(135deg)" }}><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill="#fff" /></svg>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Instagram comments sheet (light), shown at reel scale
/** Starts as the real empty state ("No comments yet"), the viewer types `word` in the bar, sends, it posts at the top,
 *  then the creator's reply lands under it. typed = chars; posted/replied 0..1. Avatar of the creator = live video. */
export const IgComments: React.FC<{ w: number; h: number; creator: string; word: string; typed: number; sendPress: number; posted: number; replied: number; reply: string; replyFs?: number; replyIndent?: number;
  avatar: { src: string; x: number; y: number; z: number } | { img: string } }> = ({ w, h, creator, word, typed, sendPress, posted, replied, reply, avatar, replyFs = 44, replyIndent = 132 }) => {
  const k = w / 1000;
  const shown = word.slice(0, Math.floor(typed));
  const Av: React.FC<{ s: number; you?: boolean }> = ({ s, you }) => (
    <div style={{ width: s, height: s, borderRadius: "50%", overflow: "hidden", position: "relative", flex: "none", background: you ? "linear-gradient(135deg,#c7d2fe,#93a5cf)" : "#ccc" }}>
      {you ? <svg width={s} height={s} viewBox="0 0 40 40"><circle cx={20} cy={16} r={7} fill="#fff" opacity={0.9} /><path d="M7 36c2-8 7-11 13-11s11 3 13 11" fill="#fff" opacity={0.9} /></svg> : "img" in avatar ? (
        // 7 Dec (Nick): a still of his WHOLE head, zoomed out, never his face zoomed in
        <Img src={staticFile(avatar.img)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${s / 2 - avatar.x * avatar.z}px, ${s / 2 - avatar.y * avatar.z}px) scale(${avatar.z})` }}>
          <OffthreadVideo src={staticFile(avatar.src)} muted style={{ width: 1080, height: 1920 }} />
        </div>)}
    </div>
  );
  const Heart: React.FC<{ s: number }> = ({ s }) => (
    <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.5 3 5 6.4 5c2 0 3.6 1.2 4.4 2.6h.4C12 6.2 13.6 5 15.6 5 19 5 20.7 8.5 19.2 11.4 17 15.6 12 20 12 20z" fill="none" stroke="#737373" strokeWidth={1.8} /></svg>
  );
  return (
    <div style={{ width: w, height: h, background: "#fff", borderRadius: `${56 * k}px`, fontFamily: UI, color: "#000", position: "relative", overflow: "hidden",
      boxShadow: "0 50px 110px rgba(20,20,50,.18), 0 10px 26px rgba(20,20,50,.10)" }}>
      <div style={{ width: 90 * k, height: 10 * k, borderRadius: 5 * k, background: "#D0D0D0", margin: `${24 * k}px auto 0` }} />
      <div style={{ textAlign: "center", fontSize: 46 * k, fontWeight: 700, marginTop: 26 * k }}>Comments</div>
      <div style={{ borderTop: "1px solid #EFEFEF", marginTop: 26 * k }} />
      {posted < 0.05 ? (
        <div style={{ textAlign: "center", marginTop: 150 * k }}>
          <div style={{ fontSize: 62 * k, fontWeight: 800 }}>No comments yet</div>
          <div style={{ fontSize: 40 * k, color: "#737373", marginTop: 14 * k }}>Start the conversation.</div>
        </div>
      ) : (
        <div style={{ padding: `${44 * k}px ${48 * k}px`, opacity: Math.min(1, posted * 2), transform: `translateY(${(1 - posted) * 40 * k}px)` }}>
          <div style={{ display: "flex", gap: 28 * k, alignItems: "flex-start" }}>
            <Av s={104 * k} you />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 36 * k }}><b>you</b> <span style={{ color: "#737373" }}>now</span></div>
              <div style={{ fontSize: 76 * k, fontWeight: 800, marginTop: 6 * k, letterSpacing: 1 }}>{word}</div>
              <div style={{ fontSize: 32 * k, color: "#737373", marginTop: 8 * k, fontWeight: 600 }}>Reply</div>
            </div>
            <Heart s={48 * k} />
          </div>
          {replied > 0.02 ? (
            <div style={{ display: "flex", gap: 24 * k, alignItems: "flex-start", marginTop: 40 * k, marginLeft: replyIndent * k, opacity: Math.min(1, replied * 2), transform: `translateY(${(1 - replied) * 30 * k}px)` }}>
              <Av s={84 * k} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 34 * k }}><b>{creator}</b> <span style={{ color: "#737373" }}>now</span></div>
                <div style={{ fontSize: replyFs * k, marginTop: 6 * k, lineHeight: 1.3, whiteSpace: replyFs < 44 ? "nowrap" : "normal" }}><span style={{ color: "#00376B" }}>@you</span> {reply}</div>
              </div>
              <Heart s={44 * k} />
            </div>
          ) : null}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, borderTop: "1px solid #EFEFEF", padding: `${30 * k}px ${40 * k}px ${44 * k}px`, display: "flex", alignItems: "center", gap: 24 * k, background: "#fff" }}>
        <Av s={96 * k} you />
        <div style={{ flex: 1, height: 110 * k, borderRadius: 55 * k, border: "2px solid #DBDBDB", display: "flex", alignItems: "center", padding: `0 ${18 * k}px 0 ${36 * k}px`, justifyContent: "space-between",
          fontSize: 44 * k, color: shown && posted < 0.05 ? "#000" : "#737373" }}>
          <span style={{ fontWeight: shown && posted < 0.05 ? 700 : 400 }}>{shown && posted < 0.05 ? shown : `Add a comment for ${creator}...`}{shown && posted < 0.05 && typed < word.length + 0.5 ? <span style={{ borderLeft: `${4 * k}px solid ${IG_BLUE}`, marginLeft: 4 }} /> : null}</span>
          {shown && posted < 0.05 ? (
            <div style={{ width: 84 * k, height: 84 * k, borderRadius: "50%", background: IG_BLUE, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.12 * sendPress})` }}>
              <svg width={40 * k} height={40 * k} viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Google search results (mobile, light) with one Search ad on top
/** typed = characters of `query` shown (cursor while typing). ad = the plumber's Search ad; adGone 0..1 collapses it (negative
 *  keywords) and the organic results move up. press 0..1 darkens the ad (a tap). Generic names only; no real brands. */
export type GResult = { site: string; url: string; title: string; line: string };
export const GoogleResults: React.FC<{ w: number; h: number; query: string; typed?: number; ad?: GResult; adGone?: number; press?: number;
  results: GResult[]; showResults?: number }> = ({ w, h, query, typed, ad, adGone = 0, press = 0, results, showResults = 1 }) => {
  const k = w / 1000;
  const shown = typed === undefined ? query : query.slice(0, Math.floor(typed));
  const typing = typed !== undefined && typed < query.length + 0.5;
  const G = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];
  const Res: React.FC<{ r: GResult; sponsored?: boolean }> = ({ r, sponsored }) => (
    <div style={{ padding: `${30 * k}px ${44 * k}px`, borderBottom: `${8 * k}px solid #F1F3F4` }}>
      {sponsored ? <div style={{ fontSize: 30 * k, fontWeight: 700, color: "#202124", marginBottom: 14 * k }}>Sponsored</div> : null}
      <div style={{ display: "flex", alignItems: "center", gap: 18 * k }}>
        <div style={{ width: 58 * k, height: 58 * k, borderRadius: "50%", background: sponsored ? "#FDE7DA" : "#E8EAED", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28 * k, fontWeight: 800, color: sponsored ? "#E8590C" : "#5F6368" }}>{r.site[0]}</div>
        <div>
          <div style={{ fontSize: 32 * k, color: "#202124" }}>{r.site}</div>
          <div style={{ fontSize: 28 * k, color: "#4D5156" }}>{r.url}</div>
        </div>
      </div>
      <div style={{ fontSize: 46 * k, color: "#1A0DAB", marginTop: 16 * k, lineHeight: 1.22 }}>{r.title}</div>
      <div style={{ fontSize: 32 * k, color: "#4D5156", marginTop: 10 * k, lineHeight: 1.35 }}>{r.line}</div>
    </div>
  );
  return (
    <div style={{ width: w, height: h, background: "#fff", borderRadius: 48 * k, overflow: "hidden", fontFamily: UI, position: "relative",
      boxShadow: "0 50px 110px rgba(20,20,50,.18), 0 10px 26px rgba(20,20,50,.10)" }}>
      <div style={{ textAlign: "center", fontSize: 74 * k, fontWeight: 500, letterSpacing: -1, marginTop: 34 * k, fontFamily: "Arial, sans-serif" }}>
        {"Google".split("").map((c, i) => <span key={i} style={{ color: G[i] }}>{c}</span>)}
      </div>
      <div style={{ margin: `${24 * k}px ${36 * k}px 0`, height: 108 * k, borderRadius: 54 * k, boxShadow: "0 2px 10px rgba(32,33,36,.22)", display: "flex", alignItems: "center",
        padding: `0 ${34 * k}px`, gap: 22 * k, fontSize: 42 * k, color: "#202124" }}>
        <svg width={40 * k} height={40 * k} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} fill="none" stroke="#5F6368" strokeWidth={2.4} /><path d="M15 15l6 6" stroke="#5F6368" strokeWidth={2.4} strokeLinecap="round" /></svg>
        <span>{shown}{typing ? <span style={{ borderLeft: `${4 * k}px solid #1A73E8`, marginLeft: 3 }} /> : null}</span>
      </div>
      <div style={{ display: "flex", gap: 44 * k, padding: `${26 * k}px ${48 * k}px 0`, fontSize: 32 * k, color: "#5F6368", borderBottom: "1px solid #E8EAED" }}>
        {["All", "Images", "Videos", "Shopping", "News"].map((tab, i) => (
          <div key={tab} style={{ paddingBottom: 18 * k, color: i === 0 ? "#1A73E8" : "#5F6368", borderBottom: i === 0 ? `${5 * k}px solid #1A73E8` : "none", fontWeight: i === 0 ? 600 : 400 }}>{tab}</div>
        ))}
      </div>
      <div style={{ opacity: showResults, transform: `translateY(${(1 - showResults) * 30 * k}px)` }}>
        {ad ? (
          <div style={{ maxHeight: `${(1 - adGone) * 520 * k}px`, overflow: "hidden", opacity: 1 - adGone, background: press > 0 ? `rgba(26,115,232,${0.08 * press})` : "transparent" }}>
            <Res r={ad} sponsored />
          </div>
        ) : null}
        {results.map((r, i) => <Res key={i} r={r} />)}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Google Ads "Search terms" report (light), generic rows
/** hi(i) 0..1 = pink row tint; out(i) 0..1 = row struck through + "Excluded"; titleMark 0..1 = highlighter on the page title. */
export type TermRow = { term: string; clicks: number };
export const SearchTermsReport: React.FC<{ w: number; rows: TermRow[]; show?: (i: number) => number; hi?: (i: number) => number; out?: (i: number) => number; titleMark?: number }> =
  ({ w, rows, show = () => 1, hi = () => 0, out = () => 0, titleMark = 0 }) => {
    const k = w / 1000;
    return (
      <div style={{ width: w, background: "#fff", borderRadius: 40 * k, overflow: "hidden", fontFamily: UI, boxShadow: "0 50px 110px rgba(20,20,50,.16), 0 10px 26px rgba(20,20,50,.10)" }}>
        <div style={{ padding: `${34 * k}px ${44 * k}px ${20 * k}px`, display: "flex", alignItems: "center", gap: 20 * k }}>
          <svg width={54 * k} height={54 * k} viewBox="0 0 24 24"><path d="M3 18L9.5 6.5" stroke="#FBBC04" strokeWidth={4.6} strokeLinecap="round" /><path d="M14.5 6.5L21 18" stroke="#4285F4" strokeWidth={4.6} strokeLinecap="round" /><circle cx={5} cy={18.2} r={2.6} fill="#34A853" /></svg>
          <div style={{ fontSize: 34 * k, color: "#5F6368" }}>Google Ads</div>
        </div>
        <div style={{ padding: `0 ${44 * k}px ${26 * k}px` }}>
          <span style={{ position: "relative", fontSize: 66 * k, fontWeight: 500, color: "#202124" }}>
            {/* one wipe (independent review 30 Nov): charcoal -> white on pink, white only ever on the marker */}
            <MarkWipe m={titleMark} base="inherit" under={1} pad={8 * k}>Search terms</MarkWipe>
          </span>
        </div>
        <div style={{ display: "flex", padding: `${18 * k}px ${44 * k}px`, background: "#F8F9FA", borderTop: "1px solid #E8EAED", borderBottom: "1px solid #E8EAED", fontSize: 30 * k, fontWeight: 600, color: "#5F6368" }}>
          <div style={{ flex: 1 }}>Search term</div><div style={{ width: 230 * k, textAlign: "right" }}>Clicks</div>
        </div>
        {rows.map((r, i) => {
          const s = show(i), h = hi(i), o = out(i);
          return (
            <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", padding: `0 ${44 * k}px`, height: 118 * k, borderBottom: "1px solid #EEF0F2",
              background: h > 0 ? `rgba(255,61,139,${0.16 * h})` : "#fff", opacity: s, transform: `translateY(${(1 - s) * 20 * k}px)` }}>
              <div style={{ flex: 1, fontSize: 44 * k, color: o > 0.5 ? "#9AA0A6" : "#1A0DAB", position: "relative" }}>
                {r.term}
                {o > 0.02 ? <div style={{ position: "absolute", left: -6 * k, top: "52%", height: 6 * k, borderRadius: 3 * k, background: "#D93025", width: `${o * 100}%` }} /> : null}
              </div>
              <div style={{ width: 230 * k, textAlign: "right", fontSize: o > 0.5 ? 32 * k : 44 * k, fontWeight: o > 0.5 ? 700 : 400, color: o > 0.5 ? "#D93025" : "#202124" }}>
                {o > 0.5 ? "Excluded" : r.clicks}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- iOS outgoing call, simplified and big (review 30 Nov: all text >= 28 px at reel scale)
export const CallBig: React.FC<{ w: number; name: string; status: string; initials: string; t: number; a: number }> = ({ w, name, status, initials, t, a }) => {
  const k = w / 680;
  const pulse = 1 + 0.06 * Math.max(0, Math.sin((t - a) * Math.PI * 1.6));
  return (
    <div style={{ width: w, height: "100%", background: "linear-gradient(180deg, #3a4a5c 0%, #1d2530 60%, #11161d 100%)", fontFamily: UI, color: "#fff", position: "relative" }}>
      <div style={{ position: "absolute", top: 210 * k, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ width: 250 * k, height: 250 * k, borderRadius: "50%", margin: "0 auto", background: "linear-gradient(180deg,#a5adb8,#7d8693)", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 104 * k, fontWeight: 600, transform: `scale(${pulse})`, boxShadow: `0 0 0 ${18 * k * (pulse - 1) / 0.06}px rgba(255,255,255,.08)` }}>{initials}</div>
        <div style={{ fontSize: 84 * k, fontWeight: 500, marginTop: 54 * k, letterSpacing: -1 }}>{name}</div>
        <div style={{ fontSize: 44 * k, color: "rgba(255,255,255,.75)", marginTop: 14 * k }}>{status}</div>
      </div>
      <div style={{ position: "absolute", bottom: 190 * k, left: "50%", marginLeft: -100 * k, width: 200 * k, height: 200 * k, borderRadius: "50%", background: "#EB4E3D",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={96 * k} height={96 * k} viewBox="0 0 24 24" style={{ transform: "rotate(135deg)" }}><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill="#fff" /></svg>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- sfx row with a gain envelope (review 30 Nov round 3)
/** Like SfxTrack, for long cues whose voice bed changes under them: env = [[reel time s, gain dB], ...], linear in dB between
 *  points and held outside them, on top of vol; the last 4 frames fade out. sfx_check31.py models the same envelope. */
export type EnvSfxRow = { file: string; at: number; from: number; vol: number; dur?: number; env?: readonly (readonly [number, number])[] };
export const EnvSfx: React.FC<{ rows: readonly EnvSfxRow[]; dir: string }> = ({ rows, dir }) => (
  <>
    {rows.map((r, k) => {
      const n = r.dur ? Math.round(r.dur * FPS) : undefined;
      const a0 = Math.round(r.at * FPS);
      const env = r.env ?? [[0, 0]];
      const gainDb = (t: number) => {
        if (t <= env[0][0]) return env[0][1];
        for (let i = 1; i < env.length; i++) if (t <= env[i][0]) return env[i - 1][1] + (env[i][1] - env[i - 1][1]) * (t - env[i - 1][0]) / (env[i][0] - env[i - 1][0]);
        return env[env.length - 1][1];
      };
      return (
        <Sequence key={k} from={a0} durationInFrames={n} layout="none">
          <Audio src={staticFile(`${dir}/${r.file}`)} startFrom={Math.round(r.from * FPS)}
            volume={(f) => r.vol * Math.pow(10, gainDb((a0 + f) / FPS) / 20) * (n ? interpolate(f, [n - 4, n], [1, 0], clamp) : 1)} />
        </Sequence>
      );
    })}
  </>
);
