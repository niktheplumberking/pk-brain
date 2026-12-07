// Batch 2 reel #25 "B-roll 1: the careers page" (B-ROLL), v4. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// Picture = Nick's real phone footage of the Figma task (3 Dec, 3:34-5:23 of the take: only spans where his hands are on the
// keyboard/mouse and his eyes are on the screen; no reading-steps, no head turns), cut to the meaning of the voiceover.
// Screen inserts: there is NO screen recording and no Careers frame left in the Figma file (searched all 9 pages 5 Dec), so the
// inserts are perspective-corrected crops of the monitor from the 4K phone footage (real: "JOIN OUR CREW" being made, the tech
// line "I stay because they treat us like family." being typed). The truck photo is the real photo already placed in his
// 1st Choice Plumbing design (Figma node 1119:767). Nothing in the UI is redrawn or invented; the pay range was not on screen,
// so it is only a handwritten note ("pay range here"), never a fake UI line.
// v2 (5 Dec, coordinator): no client name/logo/phone/town readable: truck door logos under clean charcoal bars (baked into
// truck.jpg), the site nav bar (logo + call button) cropped off the title still and the title clip.
// v3 (5 Dec, independent review): caption chunks merged to >= 0.75 s; ends 0.14 s after "apply."; title card 2.57 s, "the careers
// page" 2.1 s, truck pill 2.4 s; smeared tech-line crop dropped: the line he typed is set as text over a real medium shot of him
// at the keyboard (raw 4:58.6-5:03.9, slow push); typing sound dropped (no visible typing under it); the close-up at 7.6 s is now
// a 4K medium crop with his hands and the monitor in view; the final board reads as a plan sketch (dashed boxes, "how I'd lay it out").
// v4 (5 Dec, review): title clip ends on its last full "JOIN OUR CREW" frame (held 0.45 s under the card drift, no slip back to
// "CI"); pink pill starts with the photo (2.43 s on screen); new Epidemic bed (bossa piano, r26 keeps eedee402); soft whoosh on the title card landing.
// v5 (7 Dec, Nick's review): no monitor crops for titles: "Join our crew" is typed in brand type (Urbanist) on a clean card;
// footage re-cut so every B-roll shot change lands BETWEEN sentences (one shot per sentence, 4K medium crops re-made from raw);
// the 0.85 s dead pause after "build it." trimmed to 0.3 s (voice v5, later words -0.55 s); music bed removed; house captions
// (HouseCaptions, one y); one attention block: captions hidden while the title card, the page board and the quote card show;
// the final plan board dropped (it would have to cut mid-sentence and sit under captions); house sfx (fresh downloads, v5/).
// Signature (this reel only): the careers page assembled section by section from those real pieces.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "./words_v5";
import { SFX } from "./sfx_v5";
import { HChunk } from "../../house/Captions";
import { Caps2, buildChunks2, chunkStats } from "./Caps2";
import { Cam, FONT, FPS, HAND, Scene, Shot, SfxTrack, easeInOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";

const CAM = "e32/r25/v5/cam.mp4";
// v5 cuts of cam.mp4 (frames 0 130 303 367 528 593 751 878), every one in a pause between sentences:
// A wide raw 214.0 | B 4K medium raw 228.0 | C wide raw 296.0 (push) | board | E 4K medium raw 312.5 | F 4K medium raw 298.6 | G wide raw 318.0
const F = (f: number) => f / FPS;
const P_B = 5.15, P_G = 27.16; // v6 punch-ins inside a shot, in comma pauses ("honestly, | finding", "too, | so")
const C_TITLE = 2.8, C_B = F(130), C_PUSH = F(303), C_BOARD = F(367), C_E = F(528), C_QUOTE = F(593), C_G = F(751);
export const R25_FRAMES = 878; // 29.27 s: "apply." decays by ~29.11, ends ~0.15 s after it
const END = R25_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- camera (B-roll, not face shots: gentle moves only)
// wide shot: monitor centre ~ (270, 1240), his head top ~ y 820; captions sit in the sky above his head
const SHOTS: Shot[] = [
  { a: 0, b: C_B, z: 1.0, x: 540, y: 960, push: { at: 0, d: C_B, z: 1.05, why: "slow move in from frame 1 on the hook" } },
  { a: C_B, b: P_B, z: 1.0, x: 540, y: 960, push: { at: C_B, d: P_B - C_B, z: 1.04, why: "slow drift on the 4K medium crop" } },
  { a: P_B, b: C_PUSH, z: 1.2, x: 600, y: 1100, push: { at: P_B, d: C_PUSH - P_B, z: 1.28, why: "v6: punch-in at the comma pause 'And honestly, | finding good technicians' onto his hands + monitor, then a slow push" } },
  { a: C_PUSH, b: C_BOARD, z: 1.0, x: 540, y: 960, push: { at: C_PUSH, d: C_BOARD - C_PUSH, z: 1.12, why: "'here's the page': the camera moves toward his screen" } },
  { a: C_BOARD, b: C_E, z: 1.0, x: 540, y: 960 },
  { a: C_E, b: C_QUOTE, z: 1.0, x: 540, y: 960, push: { at: C_E, d: C_QUOTE - C_E, z: 1.05, why: "'my favorite part': slow move in" } },
  { a: C_QUOTE, b: C_G, z: 1.0, x: 540, y: 960, push: { at: C_QUOTE, d: C_G - C_QUOTE, z: 1.08, why: "the tech's line: slow push on him at the keyboard" } },
  { a: C_G, b: P_G, z: 1.0, x: 540, y: 960, push: { at: C_G, d: P_G - C_G, z: 1.04, why: "payoff: slow move in" } },
  { a: P_G, b: END + 1, z: 1.2, x: 600, y: 1100, push: { at: P_G, d: END - P_G, z: 1.27, why: "v6: punch-in at the comma pause 'Google you too, | so give them' onto his hands + monitor" } },
];
// the push in S4 aims at the screen (bottom-left): shift the focus point while zooming, frame always filled
const pushShot = (t: number): Shot => {
  const z = lerp(t, C_PUSH, C_BOARD, 1.0, 1.12, easeInOut);
  return { a: C_PUSH, b: C_BOARD, z, x: Math.max(540 / z, 540 - (540 - 540 / 1.12) * ((z - 1) / 0.12)), y: Math.min(1920 - 960 / z, 960 + (1920 - 960 / 1.12 - 960) * ((z - 1) / 0.12)) };
};
const boardAt = (t: number) => t >= C_BOARD && t < C_E;
const cardAt = (t: number) => t >= C_TITLE && t < C_B;

// ---------------------------------------------------------------- captions: house component, ONE y in the sky above his head
const CAP_Y = 520; // x 160-900; his head top >= ~640 in every shot
const SPEC = ["A lot of plumber", "websites forget", "to add this one page,", "which is *careers *page.",
  "And honestly,", "finding good technicians", "is one of the *hardest", "parts of running", "a plumbing company", "right now.",
  "So here's the page", "and how I would build it.", "First I would", "put the *pay *range", "right on top,", "next to a *photo",
  "of the *truck they'd", "actually drive.", "And then comes my", "*favorite *part.", "I add a short", "line from a *technician",
  "who already works there", "about *why he *stays.", "Because good technicians", "*Google you too,", "so give them a *real", "*reason to apply."];
// v6 (review 7 Dec): auto chunks >= ~0.8 s, may wrap to 2 lines (Caps2); built after HIDE below

// one attention block: no captions while a text graphic tells the point
const HIDE: [number, number][] = [[C_TITLE, C_B], [C_BOARD, C_E], [on("short"), C_G]];
// a chunk that starts inside a hide window ends with it (no leftover flash of an old line when the graphic leaves)
const CHUNKS: HChunk[] = buildChunks2(W, END, HIDE, { keys: ["careers", "hardest", "pay", "range", "photo", "truck", "favorite", "technician", "why", "stays.", "Google", "real", "reason"], softChars: 20, maxChars: 32 });
export const R25_CAPSTATS = chunkStats(CHUNKS);

const ring = (px: number, col: string) => Array.from({ length: 16 }, (_, k) => {
  const a = (k / 16) * Math.PI * 2; return `${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 ${col}`;
}).join(", ");

// ---------------------------------------------------------------- pieces
const handText: React.CSSProperties = { fontFamily: HAND, fontWeight: 700, color: PINK, textShadow: `${ring(3, "#FFFFFF")}, 0 10px 30px rgba(0,0,0,.45)` };
/** a white rounded card holding a real piece of his screen (video or still), with a soft shadow */
const Card: React.FC<{ x: number; y: number; w: number; h: number; glow?: number; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ x, y, w, h, glow = 0, style, children }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "#FFFFFF",
      boxShadow: `0 34px 80px rgba(0,0,0,.5), 0 0 0 4px rgba(255,255,255,.92), 0 0 0 ${4 + 10 * glow}px rgba(255,61,139,${glow}), 0 0 ${110 * glow}px rgba(255,61,139,${0.6 * glow})`, ...style }}>
      {children}
    </div>
  );
/** hand-drawn arrow (pink), draws itself */
const Arrow: React.FC<{ a: number; x: number; y: number; w: number; h: number; d: string; len?: number }> = ({ a, x, y, w, h, d, len = 400 }) => {
  const t = useT();
  if (t < a) return null;
  const p = lerp(t, a, a + 0.35, 0, 1);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: "drop-shadow(0 0 10px rgba(255,61,139,.55))" }}>
      <path d={d} fill="none" stroke={PINK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

// S1 hook / S2 ... the camera layer: blurred + dimmed behind the title card, plain otherwise
const CamLayer: React.FC = () => {
  const t = useT();
  if (boardAt(t)) return null;
  const shots = SHOTS.map((s) => (s.a === C_PUSH ? pushShot(t) : s));
  const blur = cardAt(t);
  return (
    <AbsoluteFill style={{ filter: blur ? "blur(16px) brightness(0.42) saturate(0.85)" : undefined, transform: blur ? "scale(1.06)" : undefined }}>
      <Cam src={CAM} shots={shots} />
    </AbsoluteFill>
  );
};

// S1 "this one page, which is careers page": the page's title, typed by us in brand type (Nick 7 Dec: never crop it off the monitor)
const TypedTitle: React.FC<{ a: number; size: number; stagger?: number }> = ({ a, size, stagger = 0.08 }) => {
  const t = useT();
  const words = [["Join", "#FFFFFF"], ["our", "#FFFFFF"], ["crew", PINK]] as const;
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: size * 0.24, fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.035, lineHeight: 1 }}>
      {words.map(([w, col], k) => {
        const p = sp(t, a + k * stagger, { damping: 14, stiffness: 230, mass: 0.5 });
        return <span key={w} style={{ color: col, display: "inline-block", opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * size * 0.35}px)`,
          textShadow: "0 10px 40px rgba(0,0,0,.45)" }}>{w}</span>;
      })}
    </div>
  );
};
const Pill: React.FC<{ a: number; text: string; size?: number }> = ({ a, text, size = 40 }) => {
  const t = useT(); const p = sp(t, a, { damping: 13, stiffness: 240, mass: 0.5 });
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 999, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 800, fontSize: size,
        letterSpacing: size * 0.12, opacity: t < a ? 0 : Math.min(1, p * 2), transform: `scale(${0.8 + 0.2 * p})`, boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>{text}</div>
    </div>
  );
};
const TitleInsert: React.FC = () => {
  const t = useT();
  const drift = lerp(t, C_TITLE, C_B, 1.0, 1.1, Easing.linear); // v6: keeps moving to the cut (no frozen hold 3.7-4.33)
  const ul = lerp(t, on("page."), on("page.") + 0.45, 0, 1, easeInOut); // pink underline draws under "crew" on "page."
  return (
    <AbsoluteFill style={{ transform: `scale(${drift})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700 }}><Pill a={C_TITLE} text="CAREERS PAGE" size={42} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820 }}><TypedTitle a={C_TITLE + 0.08} size={160} /></div>
      <div style={{ position: "absolute", left: 610, top: 1010, width: 300 * ul, height: 14, borderRadius: 14, background: PINK, boxShadow: "0 4px 18px rgba(255,61,139,.6)" }} />
    </AbsoluteFill>
  );
};

// S5 board 1: the page starts to come together (real title -> pay range note -> real truck photo)
const TRUCK_W = 820, TRUCK_H = Math.round(820 * 951 / 1440);
const Board1: React.FC = () => {
  const t = useT();
  const a0 = sp(t, C_BOARD - 0.03, { damping: 16, stiffness: 220, mass: 0.6 });
  const tPay = on("pay"), tPhoto = on("photo");
  const pay = sp(t, tPay, { damping: 13, stiffness: 240, mass: 0.5 });
  const ph = sp(t, tPhoto, { damping: 15, stiffness: 190, mass: 0.6 });
  const tr = sp(t, tPhoto, { damping: 13, stiffness: 240, mass: 0.5 });
  const zoom = lerp(t, C_BOARD, C_E, 1.0, 1.03, easeInOut);
  return (
    <BrandDark>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 660, opacity: Math.min(1, a0 * 2), transform: `translateY(${(1 - a0) * 60}px)` }}>
          <TypedTitle a={C_BOARD - 0.03} size={124} stagger={0.06} />
        </div>
        {/* pay range: a handwritten note pointing at the top of the page (it was not on his screen yet, so no fake UI line) */}
        <Arrow a={tPay + 0.1} x={150} y={800} w={140} h={130} d="M 110 120 C 60 100, 30 60, 40 10 M 18 38 L 40 8 L 66 34" len={260} />
        <div style={{ position: "absolute", left: 290, top: 822, fontSize: 104, lineHeight: 1, ...handText, opacity: t < tPay ? 0 : Math.min(1, pay * 2),
          transform: `translateY(${(1 - pay) * 24}px) rotate(-2deg)` }}>pay range on top</div>
        {t >= tPhoto ? (
          <div style={{ position: "absolute", left: 130, top: 960, opacity: Math.min(1, ph * 2), transform: `translateY(${(1 - ph) * 700}px) rotate(${(1 - ph) * 4 - 1.2}deg)` }}>
            <Card x={0} y={0} w={TRUCK_W} h={TRUCK_H}><Img src={staticFile("e32/r25/truck.jpg")} style={{ width: TRUCK_W, height: TRUCK_H, objectFit: "cover", display: "block" }} /></Card>
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 150, top: 990, padding: "6px 22px", borderRadius: 14, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 800,
          fontSize: 56, letterSpacing: -0.5, opacity: t < tPhoto ? 0 : Math.min(1, tr * 2), transform: `scale(${0.8 + 0.2 * tr}) rotate(-3deg)`, transformOrigin: "0 50%",
          boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>the truck they'd drive</div>
      </AbsoluteFill>
    </BrandDark>
  );
};

// S7 the line he typed ("I stay because they treat us like family.", read off his screen at raw 5:04-5:09), set as text over a
// real medium shot of him at the keyboard; pink underline on "why he stays"
/** v6: the tech's line types on while he says "line from a technician who already works there" (layout reserved, no reflow) */
const TypeOn: React.FC<{ text: string; a: number; b: number }> = ({ text, a, b }) => {
  const t = useT(); const n = Math.round(lerp(t, a, b, 0, text.length, Easing.linear));
  return <>{text.split("").map((ch, k) => <span key={k} style={{ opacity: k < n ? 1 : 0 }}>{ch}</span>)}</>;
};
const QuoteOver: React.FC = () => {
  const t = useT();
  const a = on("short");
  if (t < a) return null;
  const p = sp(t, a, { damping: 14, stiffness: 220, mass: 0.5 });
  const tWhy = on("why");
  const u = t < tWhy ? 0 : lerp(t, tWhy, tWhy + 0.35, 0, 1);
  const drift = lerp(t, a, C_G, 1.0, 1.03, easeInOut);
  return (
    <div style={{ position: "absolute", left: 50, width: 760, top: 630, padding: "26px 34px", borderRadius: 28, background: "rgba(20,20,20,.80)",
      boxShadow: "0 24px 60px rgba(0,0,0,.45)", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px) scale(${drift})`, transformOrigin: "0 0",
      fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.14, letterSpacing: -1.1, color: "#FFFFFF" }}>
      <span style={{ color: PINK }}>“</span><TypeOn text="I stay because they" a={on("line")} b={on("works")} /><br />
      <span style={{ position: "relative", display: "inline-block" }}><TypeOn text="treat us like family." a={on("works")} b={on("about")} />
        <span style={{ position: "absolute", left: 0, bottom: -6, height: 11, borderRadius: 11, width: `${100 * u}%`, background: PINK, boxShadow: "0 4px 18px rgba(255,61,139,.6)" }} />
      </span><span style={{ color: PINK }}>”</span>
    </div>
  );
};

export const R25: React.FC = () => (
  <AbsoluteFill style={{ background: CHARCOAL }}>
    <CamLayer />
    <Scene a={C_TITLE} b={C_B}><TitleInsert /></Scene>
    <Scene a={C_BOARD} b={C_E}><Board1 /></Scene>
    <Scene a={C_QUOTE} b={C_G}><QuoteOver /></Scene>
    <Caps2 W={W} chunks={CHUNKS} y={CAP_Y} size={62} cap={22} grow="down" />
    <Audio src={staticFile("e32/r25/v5/voice.wav")} />
    <SfxTrack rows={SFX as any} dir="sfx32/r25/v5" />
  </AbsoluteFill>
);
export const R25_TIMELINE = { C_TITLE, C_B, C_PUSH, C_BOARD, C_E, C_QUOTE, C_G, END,
  CAPS: CHUNKS.map((c) => ({ a: +c.a.toFixed(2), d: +(c.b - c.a).toFixed(2), text: c.text })), STATS: R25_CAPSTATS };
