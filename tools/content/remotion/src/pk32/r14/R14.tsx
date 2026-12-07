// Batch 2 reel #14 "Opinion 1: HomeAdvisor leads" (OPINION), v1, built 5 Dec 2026.
// Visual idea (plans/2026-12-05-batch2-ideas.md, reel 14): the evidence is laid on a dark desk: the FTC press-release clipping
// (Jan 2023) with "ready to hire" circled, then the refund cheque that is filled in with $30 (max) -> SIGNATURE: the lead-split
// diagram, one HomeAdvisor lead splitting to 4 plumber phones that all get CHARGED while another guy gets hired. The same
// diagram comes back one state further (PsF device) after "my own website and my Google profile" (our real client
// site in a phone + its Google profile card): the call now goes to ONE phone, the other 3 lines hang up.
// Depth moments (N21): "BAD LEADS" behind his head in the hook, "RENT" -> "OWN" behind his head (RVM matte).
// CTA: a DM composer on his chest typing "yourwebsite.com".
// v5 (7 Dec, Nick's general notes): music removed; house captions (HouseCaptions, one y); ONE attention block: the canvas
// headlines are gone (only the small source lines stay as part of their graphic), the HOMEADVISOR behind-word is dropped, and the
// captions hide while BAD LEADS / RENT-OWN sit behind his head, while the clipping, cheque and split diagrams tell the point,
// and while the DM composer types (it leaves after the send); our client site opens on its hero (name/logo/phone under charcoal
// bars, the r12 capture); house + situational sfx (v5/).
// v6 (7 Dec review): cut3 re-cut (the inner breath cuts at 17.37 / 21.70 / 27.47 / 31.90 are restored, so takes 4, 6, 7 and 8
// run unbroken; every sentence edge keeps >= 0.15 s); no punch-in at the old 31.90 cut (one slow push through the CTA); the hook
// gets an image cue (a small FTC clipping above his head from the first frame, "HomeAdvisor" marked) with captions hidden; the big
// clipping keeps moving (slow push to the cut, circle starts on "leads"); the mock Google card is gone; the Plumbing by Paul hero is
// shown uncovered (Nick 7 Dec: our clients' names and logos may be shown); captions: Caps2 one-line chunks >= ~0.8 s.
// Every time comes from the word timings (words.ts, cut2 re-cut) and the footage cut list. Voice untouched (loudness.sh after render).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "./words_v6";
import { SFX } from "./sfx_v6";
import { Caps2, buildChunks2 } from "../r25/Caps2";
import { HouseCaptions } from "../../house/Captions";
import { Chunk, FONT, FPS, GFONT, HAND, Shot, Word, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, shotTransform, sp, useT, SfxTrack, FlashDip, Stars, PhoneGlyph } from "../../pk31/lib31";
import { BrandDark, BrandStage, CARD_SHADOW, CHARCOAL, PINK } from "../../pk31/brand31";

const W = WORDS as unknown as Word[];
const CAM = "e32/r14/cam_v6.mp4";
export const R14_FRAMES = 1063;
const END = R14_FRAMES / FPS; // 35.433
const F = (f: number) => f / FPS;
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---- footage cuts (frames of the cut3 re-cut, 7 Dec): 109 253 364 417 554 594 699 740 923; T_FACE4 (847) is no longer a cut ----
const T_NEWS = F(109), T_CHEQUE = F(253), T_FACE2 = F(364), T_SPLIT = F(417), T_FACE3 = F(554), T_OWNSITE = F(594), T_SPLIT2 = F(699);
const T_FACE4 = F(847), T_CTA = F(923);
const SHOW: [number, number][] = [[0, T_NEWS], [T_FACE2, T_SPLIT], [T_FACE3, T_OWNSITE], [T_FACE4, END]];

// ---- camera: face centre in cam.mp4 (Haar every 15 f) x 500-575 (median ~540), y 610-700, chin ~830-900, head top ~365.
// Matte windows (hook, RENT/OWN) start at 1.0 so the wall above his head holds the giant word; pushes only on a reason word.
const SHOTS: Shot[] = [
  { a: 0, b: T_NEWS, z: 1.0, x: 540, y: 960, push: { at: on("bad"), d: 0.6, z: 1.06, why: "BAD LEADS lands behind him" } },
  { a: T_FACE2, b: T_SPLIT, z: 1.1, x: 540, y: 880, push: { at: on("today?"), d: 0.4, z: 1.2, why: "why should you care TODAY" } },
  { a: T_FACE3, b: T_OWNSITE, z: 1.14, x: 540, y: 860 },
  { a: T_FACE4, b: T_CTA, z: 1.0, x: 540, y: 960, push: { at: on("own"), d: 0.5, z: 1.05, why: "OWN lands behind him" } },
  { a: T_CTA, b: END, z: 1.06, x: 540, y: 910, push: { at: T_CTA, d: END - T_CTA, z: 1.12, why: "v6: one slow push through the CTA (no punch-in; the take runs unbroken)" } },
];

// ---- captions: ONE line of 1-3 words at ONE fixed y, only on face shots. Grey shirt: white words with a charcoal ring
// (upcoming 45%, spoken 100%: one change per word), the 1 key word per sentence turns pink when spoken.
// v7 (re-review 7 Dec): measured at full res on every caption face shot: beard bottom ~1010-1030, lav mic / fist from ~1080 (19.0 s,
// 34.5 s) to ~1230; that leaves no band for a caption on his chest, and 1560 sat on his fist/forearm and crossed IG's bottom UI (1590).
// So the captions sit ABOVE his head (head top >= ~330 on the face shots) on a small white card, one size (46) for the whole reel.
// v8 (Nick via coordinator 7 Dec): no pill; house captions (white, pink, charcoal ring, Urbanist 800) at 60 px, one y for the reel.
// Head top measured at full res on every caption face shot: 390 (12.2 s), 336 (13.85 s, end of the "today?" push), 378-402
// (18.5-19.7 s), 336-360 (33.4-35.4 s). Glyphs (descenders included) span ~y-24..y+27, so y 255 keeps >= ~50 px clear of his hair.
const CAP_Y = 255, CAP_SIZE = 60;
const SPEC = [
  "Did you know", "HomeAdvisor had to", "pay plumbers back for", "all the bad *leads?",
  "Back in 2023,", "the government said", "a lot of their", "leads weren't", "even ready to hire.",
  "And the craziest part", "is that the plumbers", "got only *30", "bucks back.",
  "But why should you", "care *today?",
  "Because one lead", "can go to 4", "plumbers, and you'd", "be still *paying", "for that lead", "no matter what.",
  "So what would I", "do *instead?",
  "I'd simply put that", "money into my own", "website and my", "Google profile.",
  "Nobody sells that", "call. And now", "nobody is selling", "that call to", "the other plumbers", "as well.",
  "So stop *renting", "your leads and", "actually *own them.",
  "And if you just", "*DM me your website,", "I can tell you", "immediately", "what's wrong and", "what to fix.",
];
// captions run through EVERY scene at one y (reviewer 5 Dec); 4-word chunks allowed so each holds >= ~0.75 s where speech allows
const T_DM_END = on("immediately"); // v8: the DM composer leaves on "immediately" (0.44 s after the send); captions come back
// one attention block: no captions while another text block is on screen (v6: the whole hook, where the clipping card sits)
const HIDE: [number, number][] = [[0, T_CHEQUE], [T_CHEQUE, T_FACE2], [T_SPLIT, T_FACE3], [T_SPLIT2, T_CTA], [T_CTA, T_DM_END]]; // v6: RENT/OWN and the DM composer own their whole shots (no 0.5 s caption stubs)
// v6: Caps2 chunks (>= ~0.8 s each, one line, never inside a hide window)
// v8: chunks set by hand so each fits ONE line at 60 px (x 160-900) and is visible >= 0.8 s, broken at phrase edges
const KEYS = ["today?", "instead?", "website", "wrong", "fix."];
const mk = (w0: number, w1: number, a: number, b: number) => ({ a, b, text: W.slice(w0, w1 + 1).map((w) => w.w).join(" "),
  words: W.slice(w0, w1 + 1).map((w, k) => ({ i: w0 + k, key: KEYS.includes(w.w) })) });
const iBut = idx("But", idx("back.")), iYou = idx("you", iBut), iSo = idx("So", idx("what.")), iId = idx("I'd"), iInto = idx("into", iId),
  iAnd = idx("and", iInto), iImm = idx("immediately"), iAnd2 = idx("and", iImm);
const CHUNKS = [
  mk(iBut, iYou - 1, T_FACE2, on("you", iBut)),                   // But why should
  mk(iYou, iYou + 2, on("you", iBut), T_SPLIT),                   // you care today?
  // "So what would I do instead?" is ~800 px at 60 px (wider than x 160-900), so "instead?" gets its own chunk, held 0.8 s;
  // the next two chunks start 0.19 s / 0.11 s after their first word is said (the word shows at once) so every chunk stays >= 0.8 s
  mk(iSo, iId - 2, T_FACE3, on("instead?")),                      // So what would I do
  mk(iId - 1, iId - 1, on("instead?"), on("instead?") + 0.8),     // instead?
  mk(iId, iInto - 1, on("instead?") + 0.8, on("into", iId) + 0.11), // I'd simply put that money
  mk(iInto, iAnd - 1, on("into", iId) + 0.11, on("and", iInto)),  // into my own website
  mk(iAnd, iAnd + 3, on("and", iInto), T_SPLIT2),                 // and my Google profile.
  mk(iImm, iAnd2 - 1, T_DM_END, on("and", iImm)),                 // immediately what's wrong
  mk(iAnd2, W.length - 1, on("and", iImm), END),                  // and what to fix.
];

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");
const CAP_SHADOW = `${ring(3, CHARCOAL)}, 0 6px 14px rgba(0,0,0,.5), 0 0 22px rgba(0,0,0,.55), 0 0 44px rgba(0,0,0,.35)`;
const CAP_SHADOW_LIGHT = `${ring(3, "#FFFFFF")}, 0 4px 14px rgba(255,255,255,.7)`; // v4 house rule for bright screens
const CAP_CX = 495; // v3: caption centre x; right edge measured <= 900 on every chunk (captions-only render)
const Captions14: React.FC<{ chunks: Chunk[] }> = ({ chunks }) => {
  const t = useT();
  const c = chunks.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const op = interpolate(t, [c.a, c.a + 2 / FPS, c.b - 2 / FPS, c.b], [0, 1, 1, 0], clamp);
  const bright = t >= T_OWNSITE && t < T_SPLIT2; // v4: white site scene -> charcoal #141414 with a white edge
  return (
    <div style={{ position: "absolute", left: CAP_CX - 540, width: 1080, top: CAP_Y, transform: "translateY(-50%)", display: "flex", justifyContent: "center",
      fontFamily: FONT, fontWeight: 800, fontSize: 74, letterSpacing: -1.6, lineHeight: 1.1, whiteSpace: "nowrap", opacity: op }}>
      {c.words.map((w) => {
        const spoken = t >= W[w.i].s;
        return <span key={w.i} style={{ margin: "0 8px", color: spoken ? (w.key ? PINK : bright ? "#141414" : "#FFFFFF") : bright ? "#8C8C8C" : "rgba(255,255,255,.45)", textShadow: bright ? CAP_SHADOW_LIGHT : CAP_SHADOW }}>{W[w.i].w}</span>;
      })}
    </div>
  );
};

// ---- ONE headline per canvas scene, held for the whole scene (reviewer 5 Dec); his words run in the captions ----
const Headline: React.FC<{ a: number; children: React.ReactNode; dark?: boolean; top?: number; size?: number; sub?: React.ReactNode }> = ({ a, children, dark = true, top = 200, size = 84, sub }) => {
  const t = useT();
  const g = lerp(t, a, a + 0.3, 0, 1);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", transform: `translateY(${16 * (1 - g)}px)` }}>
      {/* v5 one attention block: the headline text is dropped; only the small source line (part of the graphic) stays */}
      {sub ? <div style={{ marginTop: 14, fontFamily: GFONT, fontSize: 52, lineHeight: 1.25, color: dark ? "rgba(255,255,255,.8)" : "#555", letterSpacing: 0.3 }}>{sub}</div> : null}
    </div>
  );
};
const Pk: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: PINK }}>{children}</span>;
// ---- (unused since v2) kinetic line on canvases: his words build in place as spoken (layout reserved, no reflow), key words pink ----
const KLine: React.FC<{ from: number; to: number; dark?: boolean; keys?: string[]; size?: number; top?: number }> = ({ from, to, dark = true, keys = [], size = 80, top = 200 }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.03 }}>
      {W.slice(from, to + 1).map((w, k) => {
        const g = lerp(t, w.s - 0.03, w.s + 0.09, 0, 1);
        const key = keys.includes(w.w.replace(/[.,?!]/g, ""));
        return <span key={k} style={{ display: "inline-block", margin: `0 ${size * 0.12}px`, opacity: g, transform: `translateY(${10 * (1 - g)}px)`,
          color: key ? PINK : dark ? "#FFFFFF" : CHARCOAL, textShadow: key && dark ? "0 0 26px rgba(255,61,139,.45)" : undefined }}>{w.w}</span>;
      })}
    </div>
  );
};

// ============ face layer: video + giant words behind his head + person matte (all in one camera transform) ============
const BehindWord: React.FC<{ text: string; a: number; color: string; size?: number; strike?: number; top?: number; stag?: number }> = ({ text, a, color, size = 250, strike, top = 175, stag = 1.5 }) => {
  const t = useT();
  if (t < a - 0.01) return null;
  const drift = lerp(t, a, a + 3, 1, 1.04, Easing.linear);
  const st = strike === undefined ? 0 : lerp(t, strike, strike + 0.2, 0, 1);
  return (
    // head top ~ y 365 (matte, x 482-603 at y 375, 396-676 at y 425): the head covers the lower middle of the word
    <div style={{ position: "absolute", left: -60, right: -60, top, height: 300, display: "flex", justifyContent: "center", alignItems: "center",
      transform: `scale(${drift})`, fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.03, lineHeight: 1 }}>
      {text.split("").map((g, k) => {
        const p = lerp(t, a + k * stag / FPS, a + k * stag / FPS + 6 / FPS, 0, 1, easeOut);
        return <span key={k} style={{ display: "inline-block", whiteSpace: "pre", opacity: p, color, transform: `scale(${1.3 - 0.3 * p}) translateY(${(1 - p) * -24}px)`,
          filter: `blur(${(1 - p) * 12}px) drop-shadow(0 12px 34px rgba(0,0,0,.35))` }}>{g}</span>;
      })}
      {st > 0 ? <div style={{ position: "absolute", left: "50%", top: "50%", width: 640 * st, height: 26, marginLeft: -320, background: PINK, borderRadius: 8, transform: "rotate(-4deg)", transformOrigin: "0 50%" }} /> : null}
    </div>
  );
};
const FaceLayer: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  const hook = t < T_NEWS, own = t >= T_FACE4 && t < T_CTA;
  const tOwn = on("own", idx("actually"));
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      {/* the phone filmed him MIRRORED (shirt print "ESSENTIALS" reads backwards in every take): flip the footage and its mattes */}
      <AbsoluteFill style={{ transform: "scaleX(-1)" }}><OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
      {hook ? (
        <>
          {t >= on("bad") ? <BehindWord text="BAD LEADS" a={on("bad")} color={PINK} size={172} top={232} stag={0.6} /> : null}
          <Sequence from={0} durationInFrames={109} layout="none">
            <AbsoluteFill style={{ transform: "scaleX(-1)" }}><OffthreadVideo src={staticFile("e32/r14/matte_hook.webm")} transparent muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
          </Sequence>
        </>
      ) : null}
      {own ? (
        <>
          {t < tOwn ? <BehindWord text="RENT" a={on("renting")} color="#FFFFFF" size={260} strike={on("actually")} /> : <BehindWord text="OWN" a={tOwn} color={PINK} size={300} />}
          <Sequence from={847} durationInFrames={76} layout="none">
            <AbsoluteFill style={{ transform: "scaleX(-1)" }}><OffthreadVideo src={staticFile("e32/r14/matte_own.webm")} transparent muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============ S1: the FTC press release clipping (Jan 23, 2023) on the dark desk ============
const PAPER = "#F4F0E8";
const SERIF = "Georgia, 'Times New Roman', serif";
const News: React.FC = () => {
  const t = useT();
  const t23 = on("2023,"), tLot = on("lot"), tWer = on("weren't"), tReady = on("ready");
  // virtual camera: close on the date/headline -> whole clipping on "government" -> push onto the "ready to hire" line
  // virtual camera: the whole clipping drifts in slowly, then pushes onto the "ready to hire" line on "a lot of their leads"
  // v6: never still: after the push onto the line it keeps creeping in until the cut (review: frozen 6.70-7.40)
  const z = t < tLot ? lerp(t, T_NEWS, tLot, 1.03, 1.08, Easing.linear) : t < tLot + 0.9 ? lerp(t, tLot, tLot + 0.9, 1.08, 1.14, easeInOut) : lerp(t, tLot + 0.9, T_CHEQUE, 1.14, 1.19, Easing.linear);
  const oy = 0;
  const circ = lerp(t, on("leads", idx("their")), tReady + 0.25, 0, 1, Easing.inOut(Easing.quad)); // v6: starts on "leads"
  const settle = lerp(t, T_NEWS, T_NEWS + 0.35, 1, 0);
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `translateY(${oy}px) scale(${z})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 70, top: 280, width: 940, background: PAPER, padding: "52px 58px 44px", boxSizing: "border-box",
          boxShadow: "0 50px 100px rgba(0,0,0,.6), 0 10px 24px rgba(0,0,0,.4)", transform: `rotate(-1.6deg) translateY(${40 * settle}px)`, borderRadius: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: GFONT, fontSize: 30, letterSpacing: 3, color: "#55524C", fontWeight: 500 }}>
            <span>PRESS RELEASE</span>
            <span>JANUARY 23, <span style={{ color: t >= t23 ? "#FFFFFF" : "#55524C", background: t >= t23 ? PINK : "transparent", padding: "0 8px", borderRadius: 4 }}>2023</span></span>
          </div>
          <div style={{ height: 3, background: "#1d1d1d", margin: "18px 0 26px" }} />
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 62, lineHeight: 1.12, color: "#151515", letterSpacing: -0.5 }}>
            FTC Order Requires HomeAdvisor to Pay Up To $7.2 Million and Stop Deceptively Marketing its Leads for Home Improvement Projects
          </div>
          <div style={{ fontFamily: SERIF, fontSize: 40, lineHeight: 1.4, color: "#2b2b2b", marginTop: 30 }}>
            {/* v3: plain paraphrase; only the quoted words are the release's own text, word for word */}
            The order bars false or misleading claims that leads concern “individuals who are{" "}
            <span style={{ position: "relative", display: "inline-block", fontWeight: 700 }}>
              ready to hire
              {circ > 0 ? (
                <svg width={380} height={120} viewBox="0 0 380 120" style={{ position: "absolute", left: -32, top: -28, overflow: "visible" }}>
                  <path d="M190 12 C 320 8, 372 40, 358 70 C 342 104, 120 112, 40 92 C -6 80, 8 30, 80 18 C 120 12, 170 10, 214 14"
                    fill="none" stroke={PINK} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} />
                </svg>
              ) : null}
            </span>{" "}a service provider.”
          </div>
        </div>
</AbsoluteFill>
      {/* v4: source line in the top band at 52 px (was a 34 px pill in the card) */}
      <div style={{ position: "absolute", top: 110, left: 60, right: 60, textAlign: "center", fontFamily: GFONT, fontSize: 52, color: "rgba(255,255,255,.85)", letterSpacing: 0.3,
        whiteSpace: "nowrap", opacity: lerp(t, T_NEWS, T_NEWS + 0.25, 0, 1) }}>Source: FTC release, Jan 23, 2023</div>
    </BrandDark>
  );
};

// ============ S2: the refund cheque, filled in with $30 (the most a pro got back for the lead claims) ============
const Cheque: React.FC = () => {
  const t = useT();
  const tPl = on("plumbers", idx("the", idx("that"))), tOnly = on("only"), t30 = on("30"), tBucks = on("bucks");
  const z = lerp(t, T_CHEQUE, T_FACE2, 1.0, 1.1, Easing.linear);
  const stamp = sp(t, tOnly, { damping: 13, stiffness: 260, mass: 0.7 });
  const amt = sp(t, t30, { damping: 12, stiffness: 220, mass: 0.6 });
  const field = (label: string, child: React.ReactNode, w: number) => (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
      <span style={{ fontFamily: GFONT, fontSize: 26, color: "#6B6659", letterSpacing: 1, whiteSpace: "nowrap", paddingBottom: 10 }}>{label}</span>
      <div style={{ width: w, borderBottom: "2px solid #8E887A", minHeight: 74, display: "flex", alignItems: "flex-end", paddingLeft: 10 }}>{child}</div>
    </div>
  );
  return (
    <BrandDark>
      <Headline a={T_CHEQUE} top={230} sub={<>Source: FTC release, Jan 23, 2023<br />(“up to $30”)</>}>The <Pk>most</Pk> a plumber<br />got back</Headline>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 50, top: 640, width: 980, height: 470, background: "linear-gradient(135deg, #EEF3EE 0%, #E3EBE5 100%)", borderRadius: 14,
          boxShadow: "0 50px 100px rgba(0,0,0,.6), 0 10px 24px rgba(0,0,0,.4)", transform: `rotate(1.8deg) translateY(${40 * lerp(t, T_CHEQUE, T_CHEQUE + 0.35, 1, 0)}px)`, padding: "36px 46px", boxSizing: "border-box",
          border: "10px solid #D5E0D8" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: CHARCOAL, letterSpacing: -0.5 }}>REFUND<div style={{ display: "inline-block", marginTop: 8, fontFamily: GFONT, fontWeight: 500, fontSize: 24, color: "#6B6659", letterSpacing: 1, border: "2px solid #9a9486", borderRadius: 99, padding: "2px 14px" }}>ILLUSTRATION</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: GFONT, fontSize: 44, color: CHARCOAL, fontWeight: 500 }}>$</span>
              <div style={{ width: 250, height: 92, background: "white", border: "2px solid #8E887A", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: HAND, fontWeight: 700, fontSize: 84, color: PINK }}>
                {t >= t30 ? <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * amt})`, opacity: Math.min(1, amt * 2) }}>30.00</span> : null}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 30 }}>
            {field("PAY TO THE ORDER OF", t >= tPl ? <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 70, color: CHARCOAL, opacity: lerp(t, tPl, tPl + 0.2, 0, 1) }}>Plumber</span> : null, 640)}
          </div>
          <div style={{ marginTop: 18 }}>
            {field("", t >= tBucks ? <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 64, color: CHARCOAL, opacity: lerp(t, tBucks, tBucks + 0.2, 0, 1) }}>Thirty and 00/100</span> : null, 640)}
          </div>
          <div style={{ position: "absolute", left: 46, bottom: 30 }}>{field("MEMO", <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 52, color: "#4a463e" }}>bad leads</span>, 340)}</div>
          {t >= tOnly ? (
            <div style={{ position: "absolute", right: 60, bottom: 40, border: `8px solid ${PINK}`, color: PINK, fontFamily: FONT, fontWeight: 900, fontSize: 70, letterSpacing: 2,
              padding: "6px 24px", borderRadius: 12, transform: `rotate(-12deg) scale(${2.2 - 1.2 * stamp})`, opacity: Math.min(1, stamp * 2.5), background: "rgba(255,61,139,.06)" }}>MAX REFUND</div>
          ) : null}
        </div>
      </AbsoluteFill>
    </BrandDark>
  );
};

// ============ SIGNATURE: the lead-split diagram (1 lead -> 4 plumber phones), two states ============
const PH_X = [168, 412, 668, 912]; // phone centres
const PH_TOP = 930, PH_W = 180, PH_H = 250;
const NODE = { x: 540, y: 700 }; // bottom centre of the lead card
const Phone: React.FC<{ x: number; label: string; you?: boolean; lit: number; ringAt?: number; dim?: number; screen?: React.ReactNode }> = ({ x, label, you, lit, ringAt, dim = 0, screen }) => {
  const t = useT();
  const shake = ringAt !== undefined && t >= ringAt && t < ringAt + 1.2 ? Math.sin((t - ringAt) * 60) * 4 * (1 - (t - ringAt) / 1.2) : 0;
  return (
    <div style={{ position: "absolute", left: x - PH_W / 2, top: PH_TOP, width: PH_W, opacity: 1 - 0.72 * dim, transform: `rotate(${shake}deg)` }}>
      <div style={{ width: PH_W, height: PH_H, borderRadius: 34, background: "#0B0B0B", border: `4px solid ${you ? PINK : "#3a3a3a"}`, padding: 10, boxSizing: "border-box",
        boxShadow: lit > 0 ? `0 0 ${50 * lit}px rgba(255,61,139,${you ? 0.45 : 0.18 * lit})` : "none" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 24, background: lit > 0 ? `rgba(255,255,255,${0.08 + 0.1 * lit})` : "#151515", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 14, overflow: "hidden" }}>
          <div style={{ width: 70, height: 70, borderRadius: 99, background: lit > 0 ? PINK : "#2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.9 + 0.1 * lit})` }}>
            <PhoneGlyph size={38} color="#FFFFFF" />
          </div>
          {screen}
        </div>
      </div>
      <div style={{ marginTop: 12, textAlign: "center", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 800, fontSize: you ? 52 : 40, color: you ? PINK : "#FFFFFF", letterSpacing: -0.5 }}>{label}</div>
    </div>
  );
};
const Pill: React.FC<{ text: string; a: number; pink?: boolean }> = ({ text, a, pink = true }) => {
  const t = useT();
  if (t < a) return null;
  const s = sp(t, a, { damping: 12, stiffness: 260, mass: 0.6 });
  return <div style={{ padding: "6px 14px", borderRadius: 99, background: pink ? PINK : "#FFFFFF", color: pink ? "#FFFFFF" : CHARCOAL, fontFamily: FONT, fontWeight: 900, fontSize: 25,
    letterSpacing: 0.5, transform: `scale(${0.5 + 0.5 * s})`, opacity: Math.min(1, s * 2) }}>{text}</div>;
};
const Lines: React.FC<{ draw: number[]; keep?: number; cut?: number }> = ({ draw, keep = -1, cut = 0 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    {PH_X.map((x, i) => {
      const d = `M${NODE.x} ${NODE.y} C ${NODE.x} ${NODE.y + 170}, ${x} ${PH_TOP - 200}, ${x} ${PH_TOP - 8}`;
      const gone = i !== keep ? cut : 0;
      return (
        <g key={i} opacity={1 - gone}>
          <path d={d} fill="none" stroke={i === keep ? PINK : "rgba(255,255,255,.55)"} strokeWidth={i === keep ? 9 : 6} strokeLinecap="round" pathLength={1}
            strokeDasharray={gone > 0 ? "0.04 0.05" : 1} strokeDashoffset={gone > 0 ? 0 : 1 - draw[i]} />
        </g>
      );
    })}
  </svg>
);
const LeadCard: React.FC<{ title: string; sub: string; head: string; pink?: boolean; enter: number }> = ({ title, sub, head, pink, enter }) => (
  <div style={{ position: "absolute", left: 140, width: 800, top: 480, height: 220, background: "#FFFFFF", borderRadius: 30, boxShadow: pink ? "0 0 60px rgba(255,61,139,.35), 0 30px 70px rgba(0,0,0,.5)" : "0 30px 70px rgba(0,0,0,.5)",
    border: pink ? `5px solid ${PINK}` : "5px solid #FFFFFF", padding: "26px 40px", boxSizing: "border-box", transform: `translateY(${30 * (1 - enter)}px) scale(${0.94 + 0.06 * enter})`, opacity: Math.min(1, 0.4 + enter) }}>
    <div style={{ fontFamily: GFONT, fontSize: 28, color: pink ? PINK : "#6b6b6b", letterSpacing: 2, fontWeight: 500 }}>{head}</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: CHARCOAL, letterSpacing: -1, marginTop: 6 }}>{title}</div>
    <div style={{ fontFamily: GFONT, fontSize: 32, color: "#5f6368", marginTop: 4 }}>{sub}</div>
  </div>
);
const LABELS = ["You", "Pro B", "Pro C", "Pro D"];
const SplitPaid: React.FC = () => {
  const t = useT();
  const t1 = on("one", idx("Because")), t4 = on("4"), tPay = on("paying"), tWhat = on("what.", idx("matter"));
  const draw = PH_X.map((_, i) => lerp(t, t4 + i * 0.07, t4 + i * 0.07 + 0.35, 0, 1, easeOut));
  const z = lerp(t, T_SPLIT, T_FACE3, 1.0, 1.05, Easing.linear);
  return (
    <BrandDark>
      <Headline a={T_SPLIT} size={72} top={190} sub="Angi: up to 5 pros">One lead.<br /><Pk>Sold to several pros.</Pk></Headline>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 55%" }}>
        <Lines draw={draw} />
        <LeadCard head="HOMEADVISOR LEAD" title="Water heater leak" sub="Shared with several pros" enter={sp(t, Math.max(T_SPLIT, t1 - 0.4))} />
        {PH_X.map((x, i) => (
          <Phone key={i} x={x} label={LABELS[i]} you={i === 0} lit={draw[i]} ringAt={t4 + i * 0.07 + 0.3}
            screen={<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Pill text="CHARGED" a={tPay + i * 0.12} />
              {i === 2 ? <Pill text="HIRED" a={tWhat} pink={false} /> : null}
            </div>} />
        ))}
      </AbsoluteFill>
    </BrandDark>
  );
};
const SplitOwn: React.FC = () => {
  const t = useT();
  const tNo = on("Nobody"), tOther = on("other");
  const cut = lerp(t, tNo, tNo + 0.25, 0, 1);
  const z = lerp(t, T_SPLIT2, T_FACE4, 1.0, 1.05, Easing.linear);
  return (
    <BrandDark>
      <Headline a={T_SPLIT2} size={72} top={190}>Your call.<br /><Pk>Nobody else’s.</Pk></Headline>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 55%" }}>
        <Lines draw={[1, 1, 1, 1]} keep={0} cut={cut} />
        <LeadCard head="YOUR GOOGLE PROFILE" title="Incoming call" sub="Straight to your phone" pink enter={1} />
        {PH_X.map((x, i) => (
          <Phone key={i} x={x} label={LABELS[i]} you={i === 0} lit={i === 0 ? 1 : 1 - cut} ringAt={i === 0 ? tNo + 0.1 : undefined} dim={i === 0 ? 0 : lerp(t, tOther, tOther + 0.3, cut * 0.4, 1)}
            screen={i === 0 ? <Pill text="YOUR CALL" a={tNo + 0.2} /> : null} />
        ))}
      </AbsoluteFill>
    </BrandDark>
  );
};

// ============ S6: our real work: Plumbing by Paul (site we built) in a phone + its Google profile ============
const OwnSite: React.FC = () => {
  const t = useT();
  const z = lerp(t, T_OWNSITE, T_SPLIT2, 1.0, 0.96, Easing.bezier(0.33, 0, 0.2, 1));
  return (
    <BrandStage a={T_OWNSITE} b={T_SPLIT2} breathe={0}>
            <AbsoluteFill style={{ transform: `scale(${z})` }}>
        {/* v6: the hero UNCOVERED (Nick 7 Dec: our clients' names and logos may be shown; no charcoal bars). v4 note: "What we fix" section only (Playwright 1440 px capture of the site we built, 5 Dec; no header,
            hero, phone, licence, name or town; no faces; nothing blurred; no browser chrome) */}
        <div style={{ position: "absolute", left: 60, top: 400, width: 960, height: 600, borderRadius: 30, overflow: "hidden", background: "white", boxShadow: CARD_SHADOW,
          transform: `translateY(${30 * lerp(t, T_OWNSITE, T_OWNSITE + 0.3, 1, 0)}px) rotate(-1.5deg)` }}>
          <Img src={staticFile("e32/r14/paul_hero.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%",
            transform: `scale(${lerp(t, T_OWNSITE, T_SPLIT2, 1.0, 1.06, Easing.linear)})`, transformOrigin: "30% 40%" }} />
        </div>
        {/* v6: the mock Google profile card is removed (review 7 Dec) */}
      </AbsoluteFill>
    </BrandStage>
  );
};

// ============ v6 hook image cue: a small FTC clipping in the wall space above his head from the first frame ============
// (head top ~y 340 in the hook; the card sits at y 70-320). "HomeAdvisor" is marked as he says it; the card leaves as BAD LEADS lands.
const HookClip: React.FC = () => {
  const t = useT();
  const tOut = on("bad");
  if (t >= tOut + 0.3) return null;
  const e = sp(t, 0, { damping: 15, stiffness: 200, mass: 0.6 });
  const out = lerp(t, tOut, tOut + 0.25, 0, 1, easeInOut);
  const drift = lerp(t, 0, tOut, 1.0, 1.05, Easing.linear);
  const mark = lerp(t, on("HomeAdvisor"), on("HomeAdvisor") + 0.35, 0, 1, easeOut);
  const pay = lerp(t, on("pay"), on("pay") + 0.4, 0, 1, easeOut);
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: 70, background: PAPER, borderRadius: 6, padding: "24px 34px 26px", boxSizing: "border-box",
      boxShadow: "0 30px 70px rgba(0,0,0,.45), 0 8px 18px rgba(0,0,0,.3)", transformOrigin: "50% 0%",
      transform: `translateY(${-60 * (1 - e) - 80 * out}px) rotate(${-2.2 + 0.6 * drift}deg) scale(${drift})`, opacity: Math.min(1, e * 2) * (1 - out) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: GFONT, fontSize: 24, letterSpacing: 3, color: "#55524C", fontWeight: 500 }}>
        <span>FTC PRESS RELEASE</span><span>JANUARY 23, 2023</span>
      </div>
      <div style={{ height: 3, background: "#1d1d1d", margin: "12px 0 14px" }} />
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, lineHeight: 1.14, color: "#151515", letterSpacing: -0.4 }}>
        FTC Order Requires{" "}
        <span style={{ background: `linear-gradient(90deg, rgba(255,61,139,.85) ${mark * 100}%, transparent ${mark * 100}%)`, color: mark > 0.9 ? "#FFFFFF" : "#151515", padding: "0 6px", borderRadius: 4 }}>HomeAdvisor</span>{" "}
        to <span style={{ backgroundImage: `linear-gradient(${PINK}, ${PINK})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%",
          backgroundSize: `${pay * 100}% 6px`, paddingBottom: 4 }}>Pay Up To $7.2 Million</span> …
      </div>
    </div>
  );
};

// ============ CTA: a DM composer on his chest types "yourwebsite.com" ============
const IGF = "-apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif";
const DmBar: React.FC = () => {
  const t = useT();
  const tDm = on("DM"), tWeb = on("your", idx("me")), tSend = on("I", idx("website,"));
  if (t < tDm) return null;
  const e = sp(t, tDm, { damping: 16, stiffness: 240, mass: 0.6 });
  const text = "yourwebsite.com";
  const n = Math.round(lerp(t, tWeb, tWeb + 0.55, 0, text.length, Easing.linear));
  const sent = t >= tSend;
  const sb = sp(t, tSend, { damping: 15, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 90, right: 190, top: 1030, /* right edge x 890: clear of the IG buttons */ transform: `translateY(${50 * (1 - e)}px)`, opacity: Math.min(1, e * 2.5) }}>
      {sent ? <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16, transform: `translateY(${30 * (1 - sb)}px)`, opacity: Math.min(1, sb * 2.5) }}>
        <span style={{ padding: "16px 30px", borderRadius: 40, background: "#3797F0", color: "white", fontFamily: IGF, fontSize: 40 }}>{text}</span></div> : null}
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(255,255,255,.96)", borderRadius: 99, padding: "18px 22px 18px 34px", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
        <span style={{ flex: 1, fontFamily: IGF, fontSize: 38, color: !sent && n > 0 ? "#000" : "#8E8E8E", whiteSpace: "nowrap" }}>{!sent && n > 0 ? text.slice(0, n) : "Message..."}</span>
        <span style={{ padding: "10px 28px", borderRadius: 99, background: !sent && n >= text.length ? PINK : "#E8E8E8", color: !sent && n >= text.length ? "white" : "#9a9a9a", fontFamily: IGF, fontWeight: 700, fontSize: 32 }}>Send</span>
      </div>
    </div>
  );
};

// stem (v3, for deterministic level checks): "voice" | "sfx" | "music" render that audio layer alone; "caps" renders the captions alone on black
export const R14: React.FC<{ stem?: string }> = ({ stem = "all" }) => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  if (stem !== "all") return (
    <AbsoluteFill style={{ background: "#000" }}>
      {stem === "caps" ? <Caps2 W={W as any} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} oneLine fitW={9999} /> : null}
      {stem === "voice" ? <Audio src={staticFile("e32/r14/voice_v6.wav")} /> : null}
      {stem === "sfx" ? <SfxTrack rows={SFX as any} dir="sfx32/r14/v5" /> : null}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <FaceLayer /> : null}
      {t >= T_NEWS && t < T_CHEQUE ? <News /> : null}
      {t >= T_CHEQUE && t < T_FACE2 ? <Cheque /> : null}
      {t >= T_SPLIT && t < T_FACE3 ? <SplitPaid /> : null}
      {t >= T_OWNSITE && t < T_SPLIT2 ? <OwnSite /> : null}
      {t >= T_SPLIT2 && t < T_FACE4 ? <SplitOwn /> : null}
      {t >= T_CTA && t < T_DM_END ? <DmBar /> : null}
      <FlashDip at={T_NEWS} />
      {t < T_NEWS ? <HookClip /> : null}
      <Caps2 W={W as any} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} oneLine fitW={9999} theme={(t) => (t >= T_OWNSITE && t < T_SPLIT2 ? "light" : "dark")} />
      <Audio src={staticFile("e32/r14/voice_v6.wav")} />
      <SfxTrack rows={SFX as any} dir="sfx32/r14/v5" />
    </AbsoluteFill>
  );
};
export const R14_TIMELINE = { T_NEWS, T_CHEQUE, T_FACE2, T_SPLIT, T_FACE3, T_OWNSITE, T_SPLIT2, T_FACE4, T_CTA, END, SHOW, CHUNKS };
