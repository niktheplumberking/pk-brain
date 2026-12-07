// Batch 2 reel #13 "Tip 1: the missed-call text" (Tip 13 - v1). Visual idea (plan 2026-12-05 batch2-ideas): the whole reel
// lives in ONE phone world. Hook: an iOS "Missed Call" banner drops into the wall space above his head. Then a phone rises
// into frame (the "hold your phone up" move from the filming card) and the text is TYPED LIVE in Messages, word by word as
// he says it, then sent (signature: live chat-bubble build). A 60-second ring timer for "reply within a minute"; the business
// line's missed-call text-back toggle for "let your business line handle it"; the homeowner's reply lands ("texting you
// instead of calling the next guy"); last line on his face with a close-rate widget spiking in the wall space.
// Footage: cut2 (false start "Try to use..." removed from the given cut), mirrored source flipped back (his shirt text read
// backwards). Every time comes from the aligned words (words.ts) and the footage cut list. Voice untouched (loudness.sh after).
// v6 (7 Dec, Nick's general notes): music bed removed; house captions (HouseCaptions, one y); ONE attention block: the
// headlines above the phone / over his head are gone, captions hide while the Missed Call banner, the phone screens (their own
// text) and the Close rate card show; the timer ring keeps no digits so it can sit with captions; house + situational sfx (v6/).
// v7 (7 Dec independent review): cut6 footage/voice: the mid-sentence breath cuts (5.43, 14.37, 25.87 s) are restored so each
// phrase is one breath, the 25.87 jump cut + punch-in is gone, sentence edges keep >= 0.15 s ("job. | But" +0.13 s, "guy. | So"
// +0.2 s, "sink, | then" +0.13 s); the first 4 frames hold his centred frame (he was still settling); the phone app scene starts on
// the take change (hides his 3-frame turn); captions: Caps2 one-line chunks >= ~0.8 s; the timer matte re-made for cut6.
// Brand: charcoal, white, PK pink #FF3D8B as the accent; iOS UI colours only inside the phone replica.
import React from "react";
import "@fontsource/roboto/700.css";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { WORDS } from "./words_v7";
import { SFX } from "./sfx_v7";
import { Caps2, buildChunks2, chunkStats } from "../r25/Caps2";
import type { Chunk, Word } from "../../pk31/lib31";
import { CAP_MIN, Cam, FONT, FPS, Shot, SfxTrack, chunkReport, clamp, easeInOut, easeOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";

const CHAR = "#141414", PINK = "#FF3D8B";
const IOS = "-apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif";
const SMS_GREEN = "#34C759";
const CAM = "e32/r13/cam_v7.mp4";
export const R13_FRAMES = 862;
const END = R13_FRAMES / FPS;
const F = (f: number) => f / FPS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const en = (w: string, from = 0) => WORDS[idx(w, from)].e;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- footage cuts of cut3 (frames): 70 112 163 222 320 388 431 503 571 674 776
// ---- scene boundaries
const P1 = F(70); // phone rises on the footage cut right before "Next time, just send this message" (2.40)
const F2 = snap(at("matters") - 0.03); // face: "matters more than the words do"
const T1 = F(396); // v2: the 60-second ring lives BEHIND HIS HEAD on a face shot (person matte), from "Try to reply" (footage cut)
const P2 = F(520); // v7: on the take change, before his 3-frame turn; business-phone app from "then just let your business line handle it"
const P3 = snap(at("Congrats,") - 0.03); // the homeowner replies
const F3 = snap(at("So") - 0.03); // face, the last line
const SHOW: [number, number][] = [[0, P1], [F2, T1], [F3, END]]; // plain face shots (lib31 Cam)
const PHONE: [number, number][] = [[P1, F2], [P2, F3]]; // phone scenes: captions sit on the charcoal band under the phone
// captions run through every scene except while the message is being typed (the typing IS his words)
// v6 one attention block: captions only on his face shots, never with the banner, the phone screens or the Close rate card
const CAP_SHOW: [number, number][] = [[0, at("ever")], [snap(at("matters") - 0.03), snap(at("then") - 0.03), ], [snap(at("So") - 0.03), at("watch") - 0.03]];

// ---- camera (source flipped; face centre x ~515, eyes ~760, head top ~540). Opening <= 1.08, face <= 1.30, static framings.
const SHOTS: Shot[] = [
  { a: 0, b: P1, z: 1.0, x: 540, y: 960, push: { at: 0, d: P1, z: 1.04, why: "gentle move from frame 1 (rule 6)" } },
  { a: F2, b: T1, z: 1.12, x: 520, y: 880, push: { at: F2, d: T1 - F2, z: 1.17, why: "v5: gentle push through 'matters more than the words do'" } },
  { a: F3, b: END, z: 1.0, x: 540, y: 960, push: { at: F3, d: END - F3, z: 1.1, why: "v7: one slow push through the whole last line (no jump cut, no punch-in)" } },
];
const TIMER_SHOT: Shot = { a: T1, b: P2, z: 1.0, x: 540, y: 960, push: { at: T1, d: P2 - T1, z: 1.05, why: "the clock is running: slow push through the whole minute" } };

// ---- captions: one line, one fixed y, every scene (v2: 3-4 words, >= ~0.75 s where his pace allows)
const CAP_Y = 300; // v8 (7 Dec): above his head (head top >= ~460 on every caption shot); at 1500 his fist, wrist and the clap sat on the line
const SPEC = ["Plumbers, have you", "ever *missed a *call", "while on a job?", "Next time, just send", "this message.", "Hey, it's Dave", "from Dave's Plumbing.", "I'm sorry I", "missed your call,", "I'm on a", "job.", "But make sure you add", "what's going on", "and what is", "your address.", "But the time here", "*matters more than", "the words do.", "Try to reply within", "a *minute, but if it's", "not possible since", "you're under a *sink,", "then just let your", "business line", "*handle it for you.", "Congrats, now you've", "got the customer", "*texting you instead of", "calling the next guy.", "So please, always try", "to reply to your", "customers as soon", "as possible and", "watch your *close *rate", "*spike *up."];
// v3: 4-5 word chunks where the width allows (lib31's builder caps at 4 words, so this local copy allows 5; same timing logic)
const buildChunks13 = (W: Word[], spec: string[], show: [number, number][]): Chunk[] => {
  let i = 0;
  const raw = spec.map((line) => {
    const words = line.split(" ").filter(Boolean).map((tok) => {
      const key = tok.startsWith("*"); const clean = tok.replace(/^\*/, "");
      if (!W[i] || W[i].w !== clean) throw new Error(`caption spec mismatch at "${clean}" vs "${W[i]?.w}" (#${i})`);
      return { i: i++, key };
    });
    if (words.length > 5) throw new Error(`caption chunk "${line}" has more than 5 words`);
    return { a: 0, b: 0, words, text: words.map((w) => W[w.i].w).join(" ") };
  });
  if (i !== W.length) throw new Error(`caption spec covers ${i} of ${W.length} words`);
  const win = (t: number) => show.find(([a, b]) => t >= a - 0.05 && t < b);
  const out: Chunk[] = [];
  show.forEach((wn) => {
    const cs = raw.filter((c) => win(W[c.words[0].i].s) === wn);
    cs.forEach((c) => { c.a = Math.max(wn[0], W[c.words[0].i].s); });
    cs.forEach((c, k) => {
      const last = W[c.words[c.words.length - 1].i];
      const nx = cs[k + 1];
      c.b = nx ? nx.a : Math.min(wn[1], Math.max(last.e + 0.5, c.a + CAP_MIN));
      if (c.b < last.e) throw new Error(`caption "${c.text}" would leave before its last word ends`);
      out.push(c);
    });
  });
  return out;
};
// v7: captions only on face shots, never with the banner / phone screens / Close rate card; one-line chunks >= ~0.8 s
const HIDE13: [number, number][] = [[at("missed") - 0.03, snap(at("matters") - 0.03)], [P2, snap(at("So") - 0.03)], [at("watch") - 0.03, END]];
const CHUNKS = buildChunks2(WORDS as any, END, HIDE13, { keys: ["missed", "call", "matters", "minute,", "sink,"], softChars: 14, maxChars: 22, mergeChars: 32 });
// v8 (7 Dec): ONE size (58) for every chunk, no shrink: "matters more than the words do." (~810 px) is split at "the", and the
// first chunk starts on frame 0, so every chunk fits x 160-900 on one line and holds >= 0.8 s
{
  const k = CHUNKS.findIndex((c) => c.text.startsWith("matters"));
  const c = CHUNKS[k], n = CHUNKS[k + 1], iThe = c.words[3].i;
  const cut = WORDS[iThe].s + 0.012, tail = c.words.slice(3);
  const sub = (ws: typeof c.words, a: number, b: number) => ({ a, b, words: ws, text: ws.map((w) => WORDS[w.i].w).join(" ") });
  CHUNKS.splice(k, 1, sub(c.words.slice(0, 3), c.a, cut), sub(tail, cut, n.a + 0.08));
  n.a += 0.08; // "Try" shows 0.05 s after it is said so "the words do." holds 0.8 s
  CHUNKS[0].a = 0;
  // the clap (23.3-24.2 s): his hands meet at x ~180-300, y ~1480-1560, so "So please," stays short and centred (x ~400-660),
  // and "always" opens the next chunk (shown 0.13 s after it is said, both chunks >= 0.8 s)
  const q = CHUNKS.findIndex((x) => x.text.startsWith("So please,")), r = CHUNKS[q + 1];
  const aw = CHUNKS[q].words.slice(2);
  CHUNKS[q] = sub(CHUNKS[q].words.slice(0, 2), CHUNKS[q].a, CHUNKS[q].a + 0.8);
  CHUNKS[q + 1] = sub([...aw, ...r.words], CHUNKS[q].b, r.b);
}
export const R13_CAPSTATS = chunkStats(CHUNKS);
const inPhone = (t: number) => PHONE.some(([a, b]) => t >= a && t < b);
/** Captions31 logic (sync wins, one change per word, 2-frame cut) with a second look for the phone scenes: there they sit on
 *  the charcoal band under the phone, so upcoming words are white 45% and spoken words white (keywords pink). */
const CAP_SIZE = 72; // v3: 80 -> 72 so 4-5 word chunks fit one line
const Captions13: React.FC = () => {
  const t = useT();
  const c = CHUNKS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const dark = inPhone(t);
  const op = interpolate(t, [c.a, c.a + 2 / FPS, c.b - 2 / FPS, c.b], [0, 1, 1, 0], clamp);
  // v4: every chunk measured on a render (R13measure sheet): glyphs must sit inside x 160-900 (IG buttons on the right).
  // The line is centred on x 530 (right: 20); the widest chunk, "But make sure you add", is 711 px wide.
  if (c.text.length > 23) throw new Error(`caption "${c.text}" too wide`);
  return (
    <div style={{ position: "absolute", left: 0, right: 20, top: CAP_Y, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
      fontFamily: FONT, fontWeight: 800, fontSize: CAP_SIZE, letterSpacing: -1.5, lineHeight: 1.1, whiteSpace: "nowrap", opacity: op }}>
      {c.words.map((w) => {
        const spoken = t >= WORDS[w.i].s;
        const col = dark ? (spoken ? (w.key ? PINK : "#FFFFFF") : "rgba(255,255,255,.42)") : (spoken ? (w.key ? PINK : "#111111") : "rgba(255,255,255,.55)");
        const sh = dark ? "0 3px 14px rgba(0,0,0,.5)" : spoken ? "0 0 16px rgba(255,255,255,.95), 0 0 5px rgba(255,255,255,.95)" : "0 2px 10px rgba(0,0,0,.45), 0 0 3px rgba(0,0,0,.35)";
        return <span key={w.i} style={{ margin: `0 ${CAP_SIZE * 0.12}px`, color: col, textShadow: sh }}>{WORDS[w.i].w}</span>;
      })}
    </div>
  );
};
/** charcoal band under the phone so the captions never sit on the phone UI */
const CapBand: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,20,0) 0px, rgba(20,20,20,0) 1228px, rgba(20,20,20,.97) 1282px, #141414 1920px)" }} />
);

// ======================================================================= shared pieces
/** Headline for the phone scenes: one line of his key words. Plain words cut in; the ONE keyword arrives on its spoken onset
 *  with a tracking collapse (PsF) in PK pink. No marker, no box. */
type HeadRow = { a: number; b: number; text: string; key?: string; keyAt?: number; size?: number };
const Headline: React.FC<{ rows: HeadRow[]; ink?: boolean }> = ({ rows, ink }) => {
  const t = useT();
  const r = rows.find((x) => t >= x.a && t < x.b);
  if (!r) return null;
  const size = r.size ?? 72;
  const parts = r.text.split(/(\*[^*]+\*)/).filter(Boolean);
  const op = interpolate(t, [r.a, r.a + 2 / FPS], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 238, left: 30, right: 30, transform: "translateY(-50%)", textAlign: "center", fontFamily: FONT, fontWeight: 800,
      fontSize: size, letterSpacing: -size * 0.03, color: ink ? CHAR : "white", whiteSpace: "nowrap", opacity: op, textShadow: ink ? "0 2px 18px rgba(255,255,255,.7)" : "0 4px 24px rgba(0,0,0,.45)" }}>
      {parts.map((p, i) => {
        if (!p.startsWith("*")) return <span key={i}>{p}</span>;
        // the keyword waits in faint white (no layout jump), then turns pink with a small pop and a glow on its spoken onset
        const ka = r.keyAt ?? r.a;
        const on = t >= ka - 0.03;
        const k = sp(t, ka - 0.03, { damping: 12, stiffness: 260, mass: 0.5 });
        return <span key={i} style={{ color: on ? PINK : ink ? "rgba(20,20,20,.3)" : "rgba(255,255,255,.38)", display: "inline-block", transform: `scale(${on ? 1.12 - 0.12 * k : 1})`,
          textShadow: on ? `0 0 ${30 * k}px rgba(255,61,139,.5), 0 4px 24px rgba(0,0,0,${ink ? 0.15 : 0.45})` : ink ? "none" : "0 4px 24px rgba(0,0,0,.35)" }}>{p.slice(1, -1)}</span>;
      })}
    </div>
  );
};

/** His own shot, flipped source, heavily blurred and darkened: the room behind the phone (he keeps talking back there). */
const BlurRoom: React.FC<{ dim?: number }> = ({ dim = 0.42 }) => (
  <AbsoluteFill style={{ background: CHAR, overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: "scale(1.18)", filter: `blur(34px) brightness(${dim}) saturate(0.8)` }}>
      <OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 55%, rgba(20,20,20,0) 0%, rgba(20,20,20,.55) 100%)" }} />
  </AbsoluteFill>
);

// ---- iOS glyphs
const PhoneIcon: React.FC<{ size: number; color?: string }> = ({ size, color = "white" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill={color} /></svg>
);
const MissedArrow: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M4 7l8 8 8-8M14 7h6v6" fill="none" stroke="#FF3B30" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const StatusBar: React.FC<{ time: string }> = ({ time }) => (
  <div style={{ height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 34px 0 46px", fontFamily: IOS, fontWeight: 700, fontSize: 17, color: "#000" }}>
    <span>{time}</span>
    <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <svg width={18} height={12} viewBox="0 0 18 12">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 5} y={9 - i * 3} width={3.4} height={3 + i * 3} rx={1} fill="#000" />)}</svg>
      <svg width={16} height={12} viewBox="0 0 16 12"><path d="M8 11.5l2.4-2.6a3.4 3.4 0 0 0-4.8 0zM3.6 7a6.3 6.3 0 0 1 8.8 0l1.5-1.6a8.5 8.5 0 0 0-11.8 0zM.6 3.9a10.6 10.6 0 0 1 14.8 0L16.9 2.3a12.8 12.8 0 0 0-17.8 0z" fill="#000" /></svg>
      <svg width={27} height={13} viewBox="0 0 27 13"><rect x={0.5} y={0.5} width={22} height={12} rx={3.5} fill="none" stroke="#000" strokeOpacity={0.4} /><rect x={2.5} y={2.5} width={16} height={8} rx={2} fill="#000" /><rect x={24} y={4.5} width={1.8} height={4} rx={0.9} fill="#000" fillOpacity={0.4} /></svg>
    </span>
  </div>
);

/** iPhone body. Screen is authored in iOS points (390 x 844) and scaled by K. */
const K = 1.8;
const PH = { left: 1080 / 2 - (390 * K) / 2 - 16, top: 300 }; // v2: composer bottom at ~1230, clear of the caption band
const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", left: PH.left, top: PH.top, width: 390 * K + 32, height: 844 * K + 32, borderRadius: 66 * K * 0.9, background: "#0B0B0C",
    boxShadow: "0 0 0 3px #3A3A3C, 0 60px 120px rgba(0,0,0,.6), 0 10px 30px rgba(0,0,0,.45)", ...style }}>
    <div style={{ position: "absolute", left: 16, top: 16, width: 390 * K, height: 844 * K, borderRadius: 55 * K, overflow: "hidden", background: "white" }}>
      <div style={{ width: 390, height: 844, transformOrigin: "0 0", transform: `scale(${K})`, position: "relative" }}>
        {children}
        {/* Dynamic Island */}
        <div style={{ position: "absolute", left: 195 - 62, top: 11, width: 124, height: 36, borderRadius: 20, background: "#000", zIndex: 10 }} />
      </div>
    </div>
  </div>
);

// ---- the message (his spoken words, typed as he says them)
const MSG_A = { from: idx("Hey,"), to: idx("job.", idx("Hey,")) };
const MSG_B: [string, string][] = [["what's", "What's"], ["going", "going"], ["on", "on,"], ["and", "and"], ["what", "what"], ["is", "is"], ["your", "your"], ["address.", "address?"]];
type Tok = { s: number; e: number; text: string };
const TOKS: Tok[] = (() => {
  const out: Tok[] = [];
  for (let i = MSG_A.from; i <= MSG_A.to; i++) out.push({ s: WORDS[i].s, e: WORDS[i].e, text: WORDS[i].w });
  let k = idx("add") + 1;
  MSG_B.forEach(([w, disp]) => { const j = idx(w, k); out.push({ s: WORDS[j].s, e: WORDS[j].e, text: disp }); k = j + 1; });
  return out;
})();
const FULL_MSG = TOKS.map((x) => x.text).join(" ");
/** characters typed by time t: each word types across its own spoken span; the space comes with the next word */
const typedAt = (t: number) => {
  let s = "";
  TOKS.forEach((x, i) => {
    if (t < x.s - 0.02) return;
    const n = Math.round(lerp(t, x.s - 0.02, Math.max(x.s + 0.06, x.e - 0.02), 0, x.text.length, Easing.linear));
    s += (i ? " " : "") + x.text.slice(0, n);
  });
  return s;
};
const T_SEND = snap(en("address.") + 0.04); // send tap right after "address"
const REPLY = "Water all over the kitchen floor. 1142 Oak St. Can you come today?";

// ---- keyboard (iOS light, 336 pt incl. the predictive bar)
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const Keyboard: React.FC<{ press?: string }> = ({ press }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 336, background: "#D1D4DA", fontFamily: IOS }}>
    <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "space-around", color: "#1C1C1E", fontSize: 17, borderBottom: "0.5px solid #B8BBC2" }}>
      <span>the</span><span style={{ width: 1, height: 22, background: "#B8BBC2" }} /><span>I</span><span style={{ width: 1, height: 22, background: "#B8BBC2" }} /><span>and</span>
    </div>
    {ROWS.map((r, ri) => (
      <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: ri ? 12 : 8, padding: ri === 1 ? "0 20px" : "0 3px" }}>
        {ri === 2 ? <div style={{ width: 42, height: 42, borderRadius: 5, background: "#ABB0BA" }} /> : null}
        {r.split("").map((c) => {
          const on = press === c;
          return (
            <div key={c} style={{ width: 33, height: 42, borderRadius: 5, background: "white", boxShadow: "0 1px 0 #898A8D", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 23, color: "#000", position: "relative" }}>
              {c}
              {on ? <div style={{ position: "absolute", left: -10, bottom: 0, width: 53, height: 98, borderRadius: 10, background: "white", boxShadow: "0 2px 6px rgba(0,0,0,.3)",
                display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 8, fontSize: 36 }}>{c}</div> : null}
            </div>
          );
        })}
        {ri === 2 ? <div style={{ width: 42, height: 42, borderRadius: 5, background: "#ABB0BA" }} /> : null}
      </div>
    ))}
    <div style={{ display: "flex", gap: 6, padding: "12px 3px 0" }}>
      <div style={{ width: 88, height: 42, borderRadius: 5, background: "#ABB0BA", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>123</div>
      <div style={{ flex: 1, height: 42, borderRadius: 5, background: "white", boxShadow: "0 1px 0 #898A8D", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>space</div>
      <div style={{ width: 88, height: 42, borderRadius: 5, background: "#ABB0BA", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>return</div>
    </div>
  </div>
);

// ---- Messages thread
const MsgHeader: React.FC<{ time: string }> = ({ time }) => (
  <div style={{ background: "rgba(249,249,249,.94)", borderBottom: "0.5px solid #D8D8DC", paddingBottom: 8, position: "relative", zIndex: 2 }}>
    <StatusBar time={time} />
    <div style={{ position: "relative", height: 82, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
      <svg style={{ position: "absolute", left: 14, top: 18 }} width={14} height={24} viewBox="0 0 14 24"><path d="M12 2L3 12l9 10" fill="none" stroke="#007AFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div style={{ width: 52, height: 52, borderRadius: 99, background: "linear-gradient(#A5ABB8,#858994)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
        <svg width={40} height={40} viewBox="0 0 40 40"><circle cx={20} cy={15} r={8} fill="white" /><path d="M4 40c1.5-9 8-13 16-13s14.5 4 16 13z" fill="white" /></svg>
      </div>
      <div style={{ fontFamily: IOS, fontSize: 12, color: "#000", marginTop: 4 }}>(512) 555-0147 ›</div>
    </div>
  </div>
);
const Bubble: React.FC<{ me?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ me, children, style }) => (
  <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", padding: "0 12px", ...style }}>
    <div style={{ maxWidth: 292, padding: "9px 15px", borderRadius: 21, background: me ? SMS_GREEN : "#E9E9EB", color: me ? "white" : "#000", fontFamily: IOS, fontSize: 21, lineHeight: 1.24 }}>{children}</div>
  </div>
);
const Composer: React.FC<{ text: string; caret: boolean }> = ({ text, caret }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 336, padding: "8px 12px 9px", display: "flex", alignItems: "flex-end", gap: 10, background: "white" }}>
    <div style={{ width: 36, height: 36, borderRadius: 99, background: "#E9E9EB", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
      <svg width={16} height={16} viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="#7C7C80" strokeWidth={2.2} strokeLinecap="round" /></svg>
    </div>
    <div style={{ flex: 1, minHeight: 36, borderRadius: 19, border: "1px solid #C7C7CC", padding: "5px 46px 6px 14px", fontFamily: IOS, fontSize: 21, lineHeight: 1.24, color: "#000", position: "relative" }}>
      {text ? <span>{text}{caret ? <span style={{ display: "inline-block", width: 2, height: 24, background: "#007AFF", verticalAlign: "-4px", marginLeft: 1 }} /> : null}</span>
        : <span style={{ color: "#B9B9BD" }}>{caret ? <span style={{ display: "inline-block", width: 2, height: 24, background: "#007AFF", verticalAlign: "-4px", marginRight: 2 }} /> : null}Text Message</span>}
      {text ? <div style={{ position: "absolute", right: 4, bottom: 4, width: 30, height: 30, borderRadius: 99, background: SMS_GREEN, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={16} height={18} viewBox="0 0 16 18"><path d="M8 16V3M2.5 8L8 2.5 13.5 8" fill="none" stroke="white" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div> : null}
    </div>
  </div>
);

// ======================================================================= scenes
// ---- S0 hook: Missed Call banner in the wall space above his head
const T_MISS = at("missed") - 0.03;
const MissedBanner: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const s = sp(t, a, { damping: 15, stiffness: 210, mass: 0.7 });
  const buzz = t > a && t < a + 0.5 ? Math.sin((t - a) * 120) * 5 * (1 - (t - a) / 0.5) : 0;
  return (
    <div style={{ position: "absolute", left: 90, top: 236, width: 900, height: 188, borderRadius: 52, background: "rgba(246,246,248,.86)", backdropFilter: "blur(24px)",
      boxShadow: "0 30px 70px rgba(0,0,0,.28), 0 6px 18px rgba(0,0,0,.16)", display: "flex", alignItems: "center", gap: 34, padding: "0 44px", boxSizing: "border-box",
      transform: `translateY(${-300 * (1 - s)}px) translateX(${buzz}px)`, opacity: t < a ? 0 : 1, fontFamily: IOS }}>
      <div style={{ width: 100, height: 100, borderRadius: 24, background: "linear-gradient(#5BE37A,#2DBE4E)", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        <PhoneIcon size={62} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 42, fontWeight: 700, color: "#000" }}>Missed Call</span>
          <span style={{ fontSize: 32, color: "#8A8A8E" }}>now</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 40, color: "#1C1C1E", marginTop: 4 }}><MissedArrow size={38} />(512) 555-0147</div>
      </div>
    </div>
  );
};

// ---- S1 the text, typed live and sent
const ThreadScreen: React.FC<{ t: number; mode: "typing" | "reply" }> = ({ t, mode }) => {
  const typed = mode === "typing" ? (t < T_SEND ? typedAt(t) : "") : "";
  const sent = mode === "reply" || t >= T_SEND;
  const fly = mode === "typing" ? lerp(t, T_SEND, T_SEND + 0.32, 0, 1, easeOut) : 1;
  const last = typed.slice(-1).toLowerCase();
  const pressing = mode === "typing" && t < T_SEND && /[a-z]/.test(last) && TOKS.some((x) => t >= x.s - 0.02 && t < x.e);
  const caretOn = Math.floor(t * 2.2) % 2 === 0 || (typed.length > 0 && pressing);
  // reply scene
  const tDots = P3 + 0.12, tReply = at("customer") - 0.03;
  return (
    <>
      <MsgHeader time={mode === "reply" ? "2:17" : "2:14"} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 144, bottom: 336 + 54, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: 10, overflow: "hidden" }}>
        <div style={{ textAlign: "center", fontFamily: IOS, fontSize: 12, color: "#8A8A8E", marginBottom: 10, lineHeight: 1.3 }}><b>Text Message</b><br />Today 2:14 PM</div>
        {sent ? (
          <Bubble me style={{ transform: `translateY(${70 * (1 - fly)}px) scale(${0.92 + 0.08 * fly})`, transformOrigin: "100% 100%", opacity: Math.min(1, fly * 3) }}>{FULL_MSG}</Bubble>
        ) : null}
        {sent ? <div style={{ textAlign: "right", padding: "4px 18px 0", fontFamily: IOS, fontSize: 12, fontWeight: 600, color: "#8A8A8E", opacity: interpolate(t, [T_SEND + 0.35, T_SEND + 0.45], [0, 1], clamp) }}>Delivered</div> : null}
        {mode === "reply" && t >= tDots && t < tReply ? (
          <div style={{ padding: "8px 12px 0" }}>
            <div style={{ display: "inline-flex", gap: 6, padding: "14px 18px", borderRadius: 22, background: "#E9E9EB" }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 9, background: "#8E8E93", opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 9 - i * 0.9)) }} />)}
            </div>
          </div>
        ) : null}
        {mode === "reply" && t >= tReply ? (
          <Bubble style={{ marginTop: 8, transform: `scale(${0.85 + 0.15 * sp(t, tReply, { damping: 14, stiffness: 260, mass: 0.5 })})`, transformOrigin: "0% 100%" }}>{REPLY}</Bubble>
        ) : null}
      </div>
      <Composer text={typed} caret={mode === "typing" && caretOn && t < T_SEND} />
      <Keyboard press={pressing ? last : undefined} />
    </>
  );
};
const PhoneOne: React.FC = () => {
  const t = useT();
  const rise = sp(t, P1, { damping: 17, stiffness: 120, mass: 0.9 }); // the phone comes up to the lens
  const drift = lerp(t, P1 + 0.4, F2, 1, 1.05, Easing.linear) + lerp(t, T_SEND, F2, 0, 0.04, easeInOut); // v5: a bit more push after the send
  const bannerOut = lerp(t, P1, P1 + 0.14, 1, 0);
  return (
    <AbsoluteFill>
      <BlurRoom />
      <AbsoluteFill style={{ transform: `translateY(${(1 - rise) * 1500}px) scale(${drift})`, transformOrigin: "50% 30%" }}>
        <Phone><ThreadScreen t={t} mode="typing" /></Phone>
      </AbsoluteFill>
      {bannerOut > 0 ? <div style={{ opacity: bannerOut }}><MissedBanner t={t} a={-10} /></div> : null}
    </AbsoluteFill>
  );
};

// ---- S2 reply within a minute: the 60-second ring
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const MATTE_F0 = 396; // v7: matte_rvm.py frames [396, 520) of cam_v7 (already flipped)
const RC = { x: 515, y: 610 }; // ring centre in source pixels: around his head, the top half in the wall space above it
const Timer: React.FC = () => {
  const t = useT();
  const tMin = at("minute,") - 0.03, tBut = at("but", idx("minute,")) - 0.03;
  // 0:00 -> 1:00 between the cut and "minute" (sped up), then the clock runs on past the minute while he is "under a sink"
  const sec = t < tMin ? 60 * Math.pow(lerp(t, T1 + 0.1, tMin, 0, 1, Easing.linear), 1.6) : 60 + Math.max(0, t - tBut) * 38;
  const over = sec > 60.5;
  const land = sp(t, tMin, { damping: 10, stiffness: 220, mass: 0.6 });
  const R = 232, C = 2 * Math.PI * R;
  const lap1 = Math.min(1, sec / 60), lap2 = Math.max(0, Math.min(1, (sec - 60) / 60));
  const enterS = sp(t, T1, { damping: 16, stiffness: 200, mass: 0.6 });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(TIMER_SHOT, t) }}>
        <OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} />
        {/* the ring and clock: behind his head (depth), the clock in the wall space above it */}
        <div style={{ position: "absolute", left: RC.x - R - 40, top: RC.y - R - 40, width: 2 * R + 80, height: 2 * R + 80, transform: `scale(${0.85 + 0.15 * enterS})`, opacity: Math.min(1, enterS * 3) }}>
          <svg width={2 * R + 80} height={2 * R + 80} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <circle cx={R + 40} cy={R + 40} r={R} fill="rgba(20,20,20,.28)" stroke="rgba(255,255,255,.22)" strokeWidth={30} />
            <circle cx={R + 40} cy={R + 40} r={R} fill="none" stroke={PINK} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${C * lap1} ${C}`}
              transform={`rotate(-90 ${R + 40} ${R + 40})`} style={{ filter: `drop-shadow(0 0 ${14 + 20 * land}px rgba(255,61,139,.6))` }} />
            {lap2 > 0 ? <circle cx={R + 40} cy={R + 40} r={R - 40} fill="none" stroke="rgba(255,255,255,.6)" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${C * (R - 40) / R * lap2} ${C}`}
              transform={`rotate(-90 ${R + 40} ${R + 40})`} /> : null}
          </svg>
          {/* v6: no clock digits (a number block would compete with the captions); the ring alone runs the minute */}
        </div>
        <Sequence from={MATTE_F0} durationInFrames={124} layout="none">
          <AbsoluteFill><OffthreadVideo src={staticFile("e32/r13/matte_timer_v7.webm")} transparent muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S3 the business line texts back for you
const Toggle: React.FC<{ on: number }> = ({ on }) => (
  <div style={{ width: 51, height: 31, borderRadius: 16, background: on > 0.5 ? SMS_GREEN : "#E9E9EA", position: "relative", transition: "none" }}>
    <div style={{ position: "absolute", top: 2, left: 2 + 20 * on, width: 27, height: 27, borderRadius: 99, background: "white", boxShadow: "0 3px 8px rgba(0,0,0,.15), 0 1px 1px rgba(0,0,0,.16)" }} />
  </div>
);
const SRow: React.FC<{ label: string; right?: React.ReactNode; first?: boolean }> = ({ label, right, first }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 52, padding: "0 16px", borderTop: first ? "none" : "0.5px solid #E2E2E6", fontSize: 19, color: "#000" }}>
    <span>{label}</span>{right}
  </div>
);
const AppGlyph: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: CHAR, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill={PINK} /></svg>
  </div>
);
/** v2: a generic business-phone app (not iPhone Settings): app header with logo + business number, tabs, an automation card. */
const BizApp: React.FC = () => {
  const t = useT();
  const tOn = at("handle") - 0.03;
  const on = lerp(t, tOn, tOn + 0.2, 0, 1, easeInOut);
  const reveal = lerp(t, tOn + 0.15, tOn + 0.45, 0, 1);
  const rise = lerp(t, P2, P2 + 0.3, 0, 1);
  const tabs = ["Calls", "Texts", "Automations"];
  return (
    <AbsoluteFill>
      <BlurRoom />
      {/* slow continuous push through the whole scene, incl. the hold after the toggle (no frozen frames) */}
      <AbsoluteFill style={{ transform: `translateY(${60 * (1 - rise)}px) scale(${lerp(t, P2, P3, 1, 1.09, Easing.linear)})`, transformOrigin: "50% 30%" }}>
        <Phone>
          <div style={{ position: "absolute", inset: 0, background: "#F4F4F6", fontFamily: IOS }}>
            <div style={{ background: "white", borderBottom: "1px solid #E6E6EA" }}>
              <StatusBar time="2:16" />
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 18px 12px" }}>
                <AppGlyph size={42} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 800, color: CHAR, letterSpacing: -0.4 }}>Dave's Plumbing</div>
                  <div style={{ fontSize: 14, color: "#7A7A80" }}>Business line · (512) 555-0100</div>
                </div>
                <div style={{ width: 34, height: 34, borderRadius: 99, background: "#EDEDF0", display: "flex", alignItems: "center", justifyContent: "center", color: "#55555B", fontSize: 18 }}>⋯</div>
              </div>
              <div style={{ display: "flex", padding: "0 10px" }}>
                {tabs.map((x, i) => (
                  <div key={x} style={{ flex: 1, textAlign: "center", padding: "10px 0 11px", fontSize: 15, fontWeight: i === 2 ? 700 : 500, color: i === 2 ? CHAR : "#8A8A90",
                    borderBottom: i === 2 ? `3px solid ${PINK}` : "3px solid transparent" }}>{x}</div>
                ))}
              </div>
            </div>
            <div style={{ margin: "18px 14px 0", background: "white", borderRadius: 16, boxShadow: on > 0 ? `0 0 0 ${3 * on}px rgba(255,61,139,${0.9 * on}), 0 2px 8px rgba(0,0,0,.05)` : "0 2px 8px rgba(0,0,0,.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 16px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 19, fontWeight: 700, color: "#111" }}>Missed-call text back</div>
                  <div style={{ fontSize: 14, color: "#7A7A80", marginTop: 2 }}>{on > 0.5 ? "On · texts every missed caller" : "Off"}</div>
                </div>
                <Toggle on={on} />
              </div>
              <div style={{ overflow: "hidden", maxHeight: 210 * reveal }}>
                <div style={{ borderTop: "1px solid #EEEEF1", padding: "12px 16px 16px" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#7A7A80", letterSpacing: 0.6, marginBottom: 8 }}>AUTO-REPLY</div>
                  <div style={{ fontSize: 18, lineHeight: 1.3, color: "#111", background: "#F4F4F6", borderRadius: 12, padding: "10px 12px" }}>{FULL_MSG}</div>
                </div>
              </div>
            </div>
            <div style={{ margin: "14px 14px 0", background: "white", borderRadius: 16, padding: "14px 16px", display: "flex", justifyContent: "space-between", fontSize: 17, color: "#111" }}>
              <span>After-hours greeting</span><span style={{ color: "#8A8A90" }}>Off</span>
            </div>
          </div>
        </Phone>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S4 he texts back instead of calling the next guy
const PhoneReply: React.FC = () => {
  const t = useT();
  const rise = lerp(t, P3, P3 + 0.3, 0, 1);
  const tReply = at("customer") - 0.03;
  const push = lerp(t, P3, F3, 1, 1.1, Easing.linear); // continuous slow push: no frozen holds before or after the reply
  return (
    <AbsoluteFill>
      <BlurRoom />
      <AbsoluteFill style={{ transform: `translateY(${60 * (1 - rise)}px) scale(${push})`, transformOrigin: "50% 22%" }}>
        <Phone><ThreadScreen t={t} mode="reply" /></Phone>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S5 last line: a close-rate widget spikes in the wall space above his head
const T_CLOSE = at("watch") - 0.03, T_SPIKE = at("spike") - 0.03; // v2: in on "watch your"
const CloseWidget: React.FC = () => {
  const t = useT();
  if (t < T_CLOSE) return null;
  const s = sp(t, T_CLOSE, { damping: 16, stiffness: 220, mass: 0.6 });
  // v3: the flat line draws from the moment the card enters (done by ~26.6 s, so the card never reads empty); the spike still
  // shoots up on "spike". Faint grid lines make it read as a chart from frame 1.
  const flat = lerp(t, T_CLOSE + 0.08, T_CLOSE + 0.6, 0, 1, easeInOut);
  const up = lerp(t, T_SPIKE, T_SPIKE + 0.35, 0, 1, easeOut);
  const pts: [number, number][] = [[0, 150], [90, 140], [180, 152], [270, 136], [360, 144], [450, 130]];
  const peak: [number, number] = [560, 8];
  const seg = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]));
  let left = flat * seg.reduce((x, y) => x + y, 0);
  let path = `M${pts[0][0]},${pts[0][1]}`, head = pts[0];
  for (let k = 0; k < seg.length && left > 0; k++) {
    const f = Math.min(1, left / seg[k]); left -= seg[k];
    head = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f];
    path += ` L${head[0].toFixed(1)},${head[1].toFixed(1)}`;
  }
  const tip = up > 0 ? ` L${450 + (peak[0] - 450) * up},${130 + (peak[1] - 130) * up}` : "";
  const dot = up > 0 ? [450 + (peak[0] - 450) * up, 130 + (peak[1] - 130) * up] : head;
  return (
    <div style={{ position: "absolute", left: 150, top: 222, width: 780, height: 290, borderRadius: 52, background: CHAR, border: "2px solid rgba(255,255,255,.08)",
      boxShadow: "0 30px 70px rgba(0,0,0,.35), 0 6px 18px rgba(0,0,0,.2)", padding: "30px 44px", boxSizing: "border-box", opacity: Math.min(1, s * 2.5),
      transform: `translateY(${-40 * (1 - s)}px) scale(${0.94 + 0.06 * s})`, fontFamily: FONT }}>
      <div style={{ fontWeight: 800, fontSize: 52, color: "white", letterSpacing: -1.2 }}>Close rate</div>
      <svg width={640} height={170} viewBox="-10 -10 600 175" style={{ position: "absolute", left: 100, top: 100, overflow: "visible" }}>
        {[20, 75, 130].map((y) => <line key={y} x1={0} x2={580} y1={y} y2={y} stroke="rgba(255,255,255,.09)" strokeWidth={3} />)}
        <path d={path + tip} fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"
          style={{ filter: up > 0 ? "drop-shadow(0 0 10px rgba(255,61,139,.55))" : "none" }} />
        <circle cx={dot[0]} cy={dot[1]} r={up > 0.95 ? 13 : 10} fill={PINK} />
      </svg>
    </div>
  );
};

const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  return t >= a && t < b ? <>{children}</> : null;
};
export const R13: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: CHAR }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={T1} b={P2}><Timer /></Scene>
      <Scene a={0} b={P1}><MissedBanner t={t} a={T_MISS} /></Scene>
      <Scene a={P1} b={F2}><PhoneOne /></Scene>
      <Scene a={P2} b={P3}><BizApp /></Scene>
      <Scene a={P3} b={F3}><PhoneReply /></Scene>
      <Scene a={F3} b={END}><CloseWidget /></Scene>
      <Caps2 W={WORDS as any} chunks={CHUNKS} y={CAP_Y} size={58} oneLine fitW={9999} />
      <Audio src={staticFile("e32/r13/voice_v7.wav")} />
      <SfxTrack rows={SFX as any} dir="sfx32/r13/v6" />
    </AbsoluteFill>
  );
};
export const R13_TIMELINE = { P1, F2, T1, P2, P3, F3, END, T_SEND, SHOW, CAPS: CHUNKS.map((c) => `${c.a.toFixed(2)} ${(c.b - c.a).toFixed(2)} ${c.text}`), STATS: R13_CAPSTATS };
