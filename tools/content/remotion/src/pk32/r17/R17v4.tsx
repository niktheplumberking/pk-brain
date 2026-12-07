// Reel #17 "Missed-call charge" v4 (Nick's 7 Dec general notes, BRIEF2; he has not reviewed #17 yet). Changes from v3
// ("News 17 - v3"), nothing else:
// 1. One attention block at a time: the "Since Oct 1, 2026" headline over the real article / Google help page is gone (the
//    captions say it, the pen line marks it on the page). On the text graphics (the call meter "When do you pay?", "Always pick
//    up", and "More Maps calls, fewer ads") the headline belongs to the graphic and the captions HIDE while it runs.
// 2. Captions = house component (white + pink), one y (1330) for the whole reel.
// 4. The meter now hands back to his face at the sentence start "Just have somebody..." (it cut in inside "answer the phone").
// 3. Sound: no music; ring/kaching replaced by the house + situational set (whoosh, notify on the call, cash on "paid",
//    pop on the chart), fresh downloads in sfx32/r17/v4.
// Batch 2 reel #17 "News 1: Google charges for missed calls" (News 17 - v1).
// Visual idea (plan 2026-12-05 batch2-ideas, reel 17): REAL proof first, then the signature.
//   S1 hook (face): the real Search Engine Roundtable headline (25 Aug 2026) sits BEHIND his head (person matte, N21 depth) while he
//      points up at it; a pink pen line draws under "Charge For Missed" as he says "charge".
//   S2 "Since October 1st": that card grows into the real article page (PsF frame -> UI morph) on charcoal; it scrolls to the
//      email quote and underlines "starting October 1st".
//   S2b "a missed call ... can count as a lead": Google's own Local Services Help page, full bleed: "you pay for valid leads",
//      then a fast scroll to "What are valid leads?" and a spotlight on the missed-call / 20-seconds bullet.
//   S3 SIGNATURE (this reel only): the call meter. An LSA call rings with nobody answering; a big call clock runs and a billing
//      meter fills towards the 20-second line; at 0:20 the meter turns pink and the call flips to "Charged as a lead".
//   S4 (face): giant "PAID" behind his head (matte).  S5 (face) the turn question.
//   S6 the meter comes back in a new state (PsF recurrence): this time somebody picks up at 0:04 -> "Answered"; the two fixes land
//      (your office / an answering service).  S7 (face).  S8 white canvas: two lines draw themselves - calls from your Google Maps
//      spot rise, the ads you need fall.
// Footage: cut2 (the given cut had 3 restarts: "So when they ex-", "Well, if it's during-" and a mumbled "picks up the phone"
// before "picks up your office"; removed, gaps at cuts tightened to <= 0.21 s). Every time comes from the aligned words.
// Brand: charcoal #141414, white, PK pink #FF3D8B, Urbanist; Google/SER colours only inside their real pages.
// v5 (independent review, 7 Dec): (a) "Make sure somebody always picks up," is ONE continuous take (cut3: cond 1006-1047), the
//    only join is in the pause before "your office" (the script comma); (b) the meter holds 0.67 s longer (S4H) so his face
//    returns on "can you do about it?" with his eyes on the lens (squint 16.87-17.5 is under the graphic); (c) "or an answering
//    service" comes up on "office" (1.5 s on screen, was 0.73 s).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "./words";
import { SFX } from "./sfx_v4";
import { WrapCaptions } from "../house7/WrapCaptions";
import { specChunks } from "../../house/chunks";
import { CARD_TOP } from "./cardtop";
import { Cam, FONT, FPS, HAND, Shot, SfxTrack, buildChunks31, chunkReport, clamp, easeInOut, easeOut, lerp, shotTransform, sp, useT } from "../../pk31/lib31";

const CHAR = "#141414", PINK = "#FF3D8B", WHITE = "#FFFFFF";
const CAM = "e32/r17/cam.mp4";
export const R17V4_FRAMES = 866;
const END = R17V4_FRAMES / FPS;
const F = (f: number) => f / FPS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- footage cuts of cut2 (frames): 67 113 149 247 301 423 506 559 589 602 658 742 815
const S2 = F(113); // "Since October 1st" (footage cut right before it)
const S2B = F(149); // "a missed call on Local Services Ads ..." (footage cut)
const S3 = F(247); // "So when exactly do you pay for it?" (footage cut)
const S4 = F(506); // v3: the meter holds "charged as a lead" ~3.2 s and PAID 1.7 s, up to the footage cut before "So what actually"
const S5 = F(506); // "So what actually can you do about it?" (footage cut)
const S4H = F(526); // v5 (review 7 Dec): the meter holds through "So what actually" (he squints 16.87-17.5) - face from "can you do about it?"
const S6 = F(559); // "Make sure somebody always picks up ..." (footage cut)
const S7 = F(658); // v4: back to his face at the sentence start "Just have somebody..." (footage cut), not inside "answer the phone" // v3: "or an answering service" holds 2.35 s; face from "phone, and trust me,"
const S8 = F(742); // "the more calls you get from your own Google Maps spot, the less you need these ads." (footage cut)
const FACE: [number, number][] = [[0, S2], [S4H, S6], [S7, S8]];

// ---- camera: one static framing per shot within the caps (opening <= 1.08, face <= 1.30). Face centre x ~495, eyes y 660-740.
const SHOTS: Shot[] = [
  // v3: hook reframed so his face sits at x ~520-530 (source face x 486-498): z 1.07 -> 1.08 (opening cap), x 505 (fill limit 504.7)
  { a: 0, b: S2, z: 1.07, x: 505, y: 898, push: { at: 0, d: S2, z: 1.08, why: "gentle move from frame 1 (rule 6) under the hook" } },
  { a: S4, b: S5, z: 1.12, x: 520, y: 900 },
  { a: S5, b: S6, z: 1.18, x: 520, y: 900 }, // scale jump on the jump cut into the turn question
  { a: S7, b: S8, z: 1.0, x: 540, y: 960, push: { at: S7, d: S8 - S7, z: 1.08, why: "v2: one slow push through answer the phone / trust me (no static face)" } },
];
const MATTES = [{ f0: 0, n: 114, src: "e32/r17/matte_a.webm" }];

// ---- captions: word by word, 3-4 word chunks, ONE fixed y through ALL scenes (reviewer 5 Dec)
const CAP_Y = 1330, CAP_FS = 58; // 720 px centred = x 180-900: clear of the IG buttons (x > 900)
const SPEC = ["Google can now charge you", "for the *calls you've *missed", "and yes, you've heard it right.", "Since *October *1st,", "a missed call on Local Services Ads", "can count as a *lead.", "So when exactly do you *pay for it?", "Well, if it's during the *business *hours", "and the caller stays on the line", "for more than *20 *seconds,", "that means that you just *paid", "for that *call and for that *lead.", "So what actually", "can you do about it?", "Make sure somebody always *picks *up,", "your office or an *answering *service.", "Just have somebody always *answer", "the phone, and trust me,", "the more calls you get from your own", "*Google *Maps *spot,", "the *less you need", "these *ads."];
const CUTS = [67, 113, 149, 247, 301, 423, 506, 559, 600, 658, 742, 815].map(F); // footage cuts of cut3 (v5: one join at 600, in the pause after "picks up,")
const CHUNKS = specChunks(WORDS as any, SPEC, { cuts: [...CUTS, S7].sort((x, y) => x - y) });
const CAP_HIDE: [number, number][] = [[S3, S4H], [S6, S7], [S8, END + 1]]; // text graphics tell the point: captions off

// ---- shared: a scene headline (one per scene, held for the whole scene)
const Headline: React.FC<{ a: number; text: React.ReactNode; color?: string; top?: number; size?: number }> = ({ a, text, color = WHITE, top = 168, size = 92 }) => {
  const t = useT();
  const p = lerp(t, a, a + 0.25, 0, 1);
  return (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.02,
      letterSpacing: -size * 0.035, color, transform: `translateY(${14 * (1 - p)}px)` }}>{text}</div>
  );
};
const Pk: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: PINK }}>{children}</span>;
const Charcoal: React.FC<{ children: React.ReactNode; a: number; b: number }> = ({ children, a, b }) => {
  const f = useCurrentFrame();
  const t = useT();
  const seed = Math.floor(f / 3);
  return (
    <AbsoluteFill style={{ background: CHAR }}>
      <AbsoluteFill style={{ background: `radial-gradient(90% 45% at 50% ${40 + 4 * Math.sin(t * 1.3)}%, rgba(255,255,255,.07) 0%, rgba(255,255,255,0) 70%)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.08, pointerEvents: "none" }}>
        <filter id={`g17${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter={`url(#g17${seed})`} />
      </svg>
      {/* a slow continuous push on the whole scene: nothing ever holds still */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, a, b, 1, 1.035, Easing.linear)})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= real pages (Playwright captures 5 Dec, iPhone 430 css px @3x = 1290 px wide) =================
// Search Engine Roundtable, 25 Aug 2026, "Google To Charge For Missed & Subsequent Calls On LSAs" (Barry Schwartz)
const SER = { src: "e32/r17/ser_page.jpg", w: 1290, h: 3300,
  charge: [126.2, 80, 202.9, 28], oct: [167.7, 593, 159.6, 21] } as const; // css px rects of the phrases
// Google, Local Services Help, "How leads work" (support.google.com/localservices/answer/7195435)
const GS = { src: "e32/r17/gs_page.jpg", w: 1290, h: 7200,
  pay: [207.3, 115, 163.3, 20], head: [24, 1933.3, 227.2, 30], bullet: [40, 2206.3, 364.4, 68] } as const;

// card geometry in S1 (behind his head) and the panel in S2 it grows into
const CARD = { x: 110, y: 200, w: 860, h: 360 }; // shows the top 540 px of the page (logo, headline, date); y = resting top
const PANEL = { x: 40, y: 230, w: 1000, h: 940 }; // v4: no headline above it any more

const CardBehind: React.FC = () => {
  const t = useT();
  const k = CARD.w / SER.w;
  // v2 (review): the card rides just above his head from frame 0 (per-frame head tops from the matte), so the headline and the
  // author line are never hidden; his head only tucks behind the share bar under them
  const f = Math.min(CARD_TOP.length - 1, Math.max(0, Math.round(t * FPS)));
  const top = CARD_TOP[f];
  const pen = lerp(t, at("charge") - 0.03, at("missed") + 0.2, 0, 1, easeInOut);
  const [x, y, w, h] = SER.charge;
  return (
    <div style={{ position: "absolute", left: CARD.x, top, width: CARD.w, height: CARD.h, borderRadius: 26, overflow: "hidden", background: WHITE,
      boxShadow: "0 30px 70px rgba(0,0,0,.35), 0 8px 18px rgba(0,0,0,.2)" }}>
      <Img src={staticFile(SER.src)} style={{ width: CARD.w, display: "block" }} />
      <svg width={CARD.w} height={CARD.h} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M ${x * 3 * k - 4} ${(y + h) * 3 * k + 6} q ${w * 1.5 * k} 7 ${w * 3 * k + 8} -2`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pen} />
      </svg>
    </div>
  );
};
const MatteLayer: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      {MATTES.map((m) => (
        <Sequence key={m.f0} from={m.f0} durationInFrames={m.n} layout="none">
          <AbsoluteFill><OffthreadVideo src={staticFile(m.src)} transparent muted style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ================= S2: the card grows into the article and scrolls to the date =================
const SerPage: React.FC = () => {
  const t = useT();
  const m = lerp(t, S2, S2 + 0.32, 0, 1, easeInOut); // morph card -> panel
  const box = { x: interpolate(m, [0, 1], [CARD.x, PANEL.x]), y: interpolate(m, [0, 1], [CARD.y, PANEL.y]), w: interpolate(m, [0, 1], [CARD.w, PANEL.w]), h: interpolate(m, [0, 1], [CARD.h, PANEL.h]) };
  const k = box.w / SER.w;
  const [ox, oy, ow, oh] = SER.oct;
  const target = oy * 3 * k - 420; // the date line settles ~420 px into the panel
  const scroll = lerp(t, S2 + 0.18, at("October") + 0.15, 0, target, easeInOut);
  const pen = lerp(t, at("1st,") - 0.06, at("1st,") + 0.3, 0, 1, easeInOut);
  const bg = lerp(t, S2, S2 + 0.12, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: bg }}><Charcoal a={S2} b={S2B}>{null}</Charcoal></AbsoluteFill>
      <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: 26, overflow: "hidden", background: WHITE,
        boxShadow: "0 30px 70px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, top: -scroll, width: box.w }}>
          <Img src={staticFile(SER.src)} style={{ width: box.w, display: "block" }} />
          <svg width={box.w} height={SER.h * k} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={`M ${ox * 3 * k - 4} ${(oy + oh) * 3 * k + 4} q ${ow * 1.5 * k} 6 ${ow * 3 * k + 8} -2`} fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pen} />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ================= S2b: Google's own help page, full bleed =================
const GsPage: React.FC = () => {
  const t = useT();
  const k = 1080 / GS.w;
  const TOP = 170; // v4: no headline in the top band any more (one block): the page sits higher // v3: the page sits under a charcoal band that keeps the "Since Oct 1, 2026" headline (held 4.2 s)
  const tPay = at("missed", idx("a", idx("1st,"))) - 0.03;
  const tScroll = at("Ads") - 0.05;
  const tSpot = at("count") - 0.03;
  const off = GS.head[1] * 3 * k - 8; // "What are valid leads?" lands just under the band
  const sc = lerp(t, tScroll, tScroll + 0.55, 0, off, Easing.bezier(0.7, 0, 0.25, 1));
  const v = Math.abs(sc - lerp(t, tScroll - 1 / FPS, tScroll + 0.55 - 1 / FPS, 0, off, Easing.bezier(0.7, 0, 0.25, 1)));
  const blur = Math.min(14, v / 30); // motion blur while it flies
  const pen = lerp(t, tPay, tPay + 0.35, 0, 1, easeInOut);
  const spot = lerp(t, tSpot, tSpot + 0.3, 0, 1);
  const push = lerp(t, S2B, S3, 1, 1.04, Easing.linear);
  const [px, py, pw, ph] = GS.pay;
  const [bx, by, bw, bh] = GS.bullet;
  const bTop = TOP + by * 3 * k - sc, bLeft = bx * 3 * k;
  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 40%" }}>
        <div style={{ position: "absolute", left: 0, top: TOP - sc, width: 1080, filter: blur > 0.5 ? `blur(${blur}px)` : undefined }}>
          <Img src={staticFile(GS.src)} style={{ width: 1080, display: "block" }} />
          <svg width={1080} height={GS.h * k} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={`M ${px * 3 * k - 4} ${(py + ph) * 3 * k + 5} q ${pw * 1.5 * k} 6 ${pw * 3 * k + 8} -2`} fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pen} />
          </svg>
        </div>
        {/* spotlight on Google's missed-call bullet: the rest of the page dims, a pink bar marks the line */}
        {spot > 0 ? <>
          <div style={{ position: "absolute", left: bLeft - 28, top: bTop - 18, width: bw * 3 * k + 52, height: bh * 3 * k + 30, borderRadius: 18,
            boxShadow: `0 0 0 3000px rgba(20,20,20,${0.62 * spot})` }} />
          <div style={{ position: "absolute", left: bLeft - 44, top: bTop - 10, width: 10, height: (bh * 3 * k + 14) * spot, borderRadius: 6, background: PINK }} />
        </> : null}
      </AbsoluteFill>
      {/* caption band: the page fades into charcoal under it */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1215, bottom: 0, background: `linear-gradient(rgba(20,20,20,0) 0px, rgba(20,20,20,.92) 60px, ${CHAR} 80px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: TOP, background: CHAR }} />
    </AbsoluteFill>
  );
};

// ================= S3 / S6 SIGNATURE: the call meter =================
const PhoneIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill={color} /></svg>
);
const fmt = (s: number) => `0:${String(Math.floor(Math.max(0, s))).padStart(2, "0")}`;
type MeterProps = { a: number; b: number; secs: (t: number) => number; status: (t: number) => { text: string; color: string }; ringing: (t: number) => boolean;
  billed?: number; paidAt?: number; hours?: number; fix?: { a: string; at: number; b: string; bt: number }; headline: React.ReactNode };
const SCALE = 25; // meter runs 0-25 s, the 20 s line sits at 80%
const Meter: React.FC<MeterProps> = ({ a, b, secs, status, ringing, billed, paidAt, hours, fix, headline }) => {
  const t = useT();
  const s = secs(t);
  const st = status(t);
  const isBilled = billed !== undefined && t >= billed;
  const bill = billed !== undefined ? sp(t, billed, { damping: 12, stiffness: 210, mass: 0.6 }) : 0;
  const card = sp(t, a - 0.2, { damping: 18, stiffness: 220, mass: 0.6 });
  const pulse = ringing(t) ? (t * 1.25) % 1 : -1;
  const BARW = 900;
  const fill = Math.min(1, s / SCALE);
  return (
    <Charcoal a={a} b={b}>
      <Headline a={a} text={headline} />
      {/* the call (LSA call card) */}
      <div style={{ position: "absolute", left: 90, top: 320, width: 900, height: 236, borderRadius: 34, background: "#232323", border: "2px solid #2E2E2E",
        display: "flex", alignItems: "center", gap: 34, padding: "0 40px", boxSizing: "border-box", transform: `translateY(${30 * (1 - card)}px)` }}>
        <div style={{ position: "relative", width: 120, height: 120, flex: "none" }}>
          {pulse >= 0 ? <div style={{ position: "absolute", inset: -36 * pulse, borderRadius: 99, border: `4px solid rgba(255,255,255,${0.5 * (1 - pulse)})` }} /> : null}
          <div style={{ position: "absolute", inset: 0, borderRadius: 99, background: isBilled ? PINK : WHITE, display: "flex", alignItems: "center", justifyContent: "center",
            transform: ringing(t) ? `rotate(${8 * Math.sin(t * 40)}deg)` : undefined }}>
            <PhoneIcon size={64} color={isBilled ? WHITE : CHAR} />
          </div>
        </div>
        <div style={{ fontFamily: FONT }}>
          <div style={{ fontSize: 50, fontWeight: 800, color: WHITE, letterSpacing: -1 }}>Call from your Google ad</div>
          <div style={{ fontSize: 42, fontWeight: 700, color: st.color, marginTop: 6 }}>{st.text}</div>
          {/* v2 (review): business hours is a line of the call itself (when it rang), no extra pill; it lights on his words */}
          {hours !== undefined ? <div style={{ fontSize: 38, fontWeight: 700, marginTop: 6, color: t >= hours ? WHITE : "rgba(255,255,255,.45)", display: "inline-block", position: "relative" }}>
            Tue 10:14 AM · during business hours
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -6, height: 5, borderRadius: 3, background: PINK, transformOrigin: "0 50%", transform: `scaleX(${lerp(t, hours, hours + 0.35, 0, 1)})` }} />
          </div> : null}
        </div>
      </div>
      {/* the call clock */}
      <div style={{ position: "absolute", top: 590, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 300, lineHeight: 1,
        letterSpacing: -10, fontVariantNumeric: "tabular-nums", color: isBilled ? PINK : WHITE, transform: `scale(${1 + 0.08 * bill * (1 - bill)})`,
        textShadow: isBilled ? "0 0 40px rgba(255,61,139,.45)" : undefined }}>{paidAt !== undefined && t >= paidAt ? "PAID" : fmt(s)}</div>
      {/* the billing meter: fills towards the 20-second line */}
      <div style={{ position: "absolute", left: 90, top: 960, width: BARW }}>
        <div style={{ position: "absolute", left: BARW * 0.8 - 2, top: -64, width: 4, height: 150, background: isBilled ? PINK : "rgba(255,255,255,.75)" }} />
        <div style={{ position: "absolute", left: BARW * 0.8 + 14, top: -70, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: isBilled ? PINK : "rgba(255,255,255,.85)" }}>20 sec</div>
        <div style={{ position: "absolute", left: 0, top: 0, width: BARW, height: 30, borderRadius: 99, background: "#2C2C2C", overflow: "hidden" }}>
          <div style={{ width: BARW * fill, height: 30, borderRadius: 99, background: fill >= 0.8 ? PINK : WHITE }} />
        </div>
      </div>
      {/* v2 (review): the fix as two big lines of type (no pills), each on its word, held to the scene end */}
      {fix ? <div style={{ position: "absolute", left: 40, right: 40, top: 1060, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 84, lineHeight: 1.05, letterSpacing: -2.5 }}>
        <div style={{ color: WHITE, opacity: t >= fix.at ? 1 : 0, transform: `translateY(${16 * (1 - lerp(t, fix.at, fix.at + 0.25, 0, 1))}px)` }}>{fix.a}</div>
        <div style={{ color: PINK, opacity: t >= fix.bt ? 1 : 0, transform: `translateY(${16 * (1 - lerp(t, fix.bt, fix.bt + 0.25, 0, 1))}px)` }}>{fix.b}</div>
      </div> : null}
    </Charcoal>
  );
};
const MissedCall: React.FC = () => {
  const t20 = at("20") - 0.03, tSec = at("seconds,") - 0.03;
  const secs = (t: number) => t < t20 ? interpolate(t, [S3 + 0.1, t20], [0, 20], clamp) : 20 + (t - t20) * 1.0; // 4x fast-forward to 0:20, then real time
  return (
    <Meter a={S3} b={S4H} secs={secs} billed={tSec} ringing={(t) => t < tSec}
      status={(t) => t < tSec ? { text: "Ringing… nobody picks up", color: "rgba(255,255,255,.6)" } : { text: "Missed call: charged as a lead", color: PINK }}
      hours={at("business") - 0.03} paidAt={at("paid") - 0.03}
      headline={<>When do you <Pk>pay</Pk>?</>} />
  );
};
const Answered: React.FC = () => {
  const tUp = at("picks") - 0.03;
  const secs = (t: number) => t < tUp ? interpolate(t, [S6, tUp], [0, 4], clamp) : 4 + (t - tUp); // answered: the talk time keeps running
  return (
    <Meter a={S6} b={S7} secs={secs} ringing={(t) => t < tUp}
      status={(t) => t < tUp ? { text: "Ringing…", color: "rgba(255,255,255,.6)" } : { text: "Answered: you get the job", color: WHITE }}
      fix={{ a: "Your office", at: at("your", idx("up,")) - 0.03, b: "or an answering service", bt: at("office") - 0.03 }} // v5: row 2 up 1.5 s (was 0.73)
      headline={<><Pk>Always</Pk> pick up</>} />
  );
};

// ================= S4: giant PAID behind his head =================
// v2: "PAID" moved into the call clock (the face shot after it became 0.7 s); kept here unused for reference
export const PaidBehind: React.FC = () => {
  const t = useT();
  const tP = at("paid") - 0.03;
  const p = sp(t, tP, { damping: 13, stiffness: 160, mass: 0.8 });
  const pre = lerp(t, S4, S4 + 0.25, 0, 1);
  const grow = lerp(t, S4, S5, 1, 1.06, Easing.linear);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 236, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 400, lineHeight: 1, letterSpacing: -14,
      color: t >= tP ? PINK : CHAR, opacity: pre, transform: `scale(${grow * (t >= tP ? 0.9 + 0.1 * p : 0.94)})`,
      textShadow: "0 20px 60px rgba(0,0,0,.25)" }}>{t >= tP ? "PAID" : "0:20"}</div>
  );
};

// ================= S8: Maps calls up, ads down (lines draw themselves) =================
const Pin: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 24 31"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 31 12 31s12-10.2 12-19.1C24 5.3 18.6 0 12 0z" fill={PINK} /><circle cx={12} cy={11.6} r={4.6} fill="white" /></svg>
);
const MapsVsAds: React.FC = () => {
  const t = useT();
  const tMore = at("more", idx("me,")) - 0.03, tSpot = at("spot,") + 0.2, tLess = at("less") - 0.03, tAds = at("ads.") + 0.1;
  const tDn = at("spot,") - 0.2; // v3: the "ads you need" line and label start at ~26.6 s
  const up = lerp(t, tMore, tSpot, 0, 1, easeInOut), down = lerp(t, tDn, tAds, 0, 1, easeInOut);
  const push = lerp(t, S8, END, 1, 1.05, Easing.linear);
  const X0 = 110, X1 = 960, Y0 = 1130, Y1 = 470; // chart box
  const upPath = `M ${X0} 1060 C 380 1040, 560 900, 700 760 S 900 540, ${X1} 500`;
  const dnPath = `M ${X0} 560 C 360 580, 560 700, 700 820 S 880 1010, ${X1} 1040`;
  const lab = (a: number) => ({ opacity: lerp(t, a, a + 0.25, 0, 1), transform: `translateY(${12 * (1 - lerp(t, a, a + 0.25, 0, 1))}px)` });
  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 45%" }}>
        <Headline a={S8} text={<>More <Pk>Maps</Pk> calls,<br />fewer ads</>} color={CHAR} top={160} size={96} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={X0} y1={Y1 - 20} x2={X0} y2={Y0} stroke="#E4E4E4" strokeWidth={4} />
          <line x1={X0} y1={Y0} x2={X1 + 20} y2={Y0} stroke="#E4E4E4" strokeWidth={4} />
          <path d={dnPath} fill="none" stroke={CHAR} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - down} opacity={t >= tDn ? 1 : 0} />
          <path d={upPath} fill="none" stroke={PINK} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - up} />
        </svg>
        {up > 0.97 ? <div style={{ position: "absolute", left: X1 - 34, top: 500 - 100, transform: `scale(${sp(t, tSpot - 0.1)})`, transformOrigin: "50% 100%" }}><Pin size={68} /></div> : null}
        <div style={{ position: "absolute", left: 380, width: 520, top: 372, textAlign: "right", fontFamily: HAND, fontWeight: 700, fontSize: 66, color: PINK, lineHeight: 1, ...lab(tMore + 0.2) }}>calls from your<br />Google Maps spot</div>
        <div style={{ position: "absolute", left: 470, top: 1060, fontFamily: HAND, fontWeight: 700, fontSize: 70, color: CHAR, lineHeight: 1, ...lab(tDn) }}>ads you need</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1200, bottom: 0, background: `linear-gradient(rgba(255,255,255,0), rgba(255,255,255,1) 60px)` }} />
    </AbsoluteFill>
  );
};

// stem: audio-only check renders (voice alone / effects alone, same gains as the full mix)
export const R17v4: React.FC<{ stem?: "voice" | "sfx" }> = ({ stem }) => {
  const t = useT();
  const faceOn = FACE.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      {t < S2 ? <CardBehind /> : null}
      {t < S2 ? <MatteLayer /> : null}
      {t >= S2 && t < S2B ? <SerPage /> : null}
      {t >= S2B && t < S3 ? <GsPage /> : null}
      {t >= S3 && t < S4H ? <MissedCall /> : null}
      {t >= S6 && t < S7 ? <Answered /> : null}
      {t >= S8 ? <MapsVsAds /> : null}
      <WrapCaptions W={WORDS as any} chunks={CHUNKS} y={CAP_Y} size={CAP_FS} theme="dark" hide={CAP_HIDE} />
      {stem !== "sfx" ? <Audio src={staticFile("e32/r17/voice.wav")} /> : null}
      {stem !== "voice" ? <SfxTrack rows={SFX} dir="sfx32/r17/v4" /> : null}
    </AbsoluteFill>
  );
};

