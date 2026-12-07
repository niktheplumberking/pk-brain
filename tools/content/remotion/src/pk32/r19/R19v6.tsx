// v7 (independent review, 7 Dec): (a) his footage is flipped back (the ESSENTIALS logo read backwards); shot centres mirrored;
//    (b) the opening holds his first eyes-on-lens frame for 4 frames (0.13 s, before "Every") instead of the settle-in;
//    (c) captions ONE line, 50 px, y 1525 (clear of his hand / mic and the IG overlay); (d) the ending: still homepage hero, then
//    the three cards large on their own for 1.6 s, captions off; (e) "So what are the first two?" stays out: its only take is
//    muttered ~17 dB under his delivery, inside a stretch where he rehearses the lines (raising it brings up the room hiss).
// Reel #19 "Three Google reviews" v6 (Nick's 7 Dec general notes, BRIEF2; he has not reviewed #19 yet). Changes from v5
// ("Tip 19 - v5"), nothing else:
// 7 Dec (Nick: client names + logos may show on the hero): paul_mob_hero.png = the real mobile hero with no charcoal bars.
// Captions moved to y 1530 so line 2 never sits on his hand / lav mic (y ~1200-1460 on the walk-and-talk shots).
// 1. One attention block: the kinetic headline "their town + their issue", the handwritten "most plumbers never ask for the
//    photo" and the "on your homepage" headline are gone; captions carry those lines. The review cards / Maps screens stay
//    (screens with their own small TOWN / JOB / PHOTO tags, no separate text block). The search + listing move up 150 px.
// 2. Captions = house component: charcoal + pink on the light Maps canvas, white + pink on his footage and the dark canvas;
//    one y (1350); chunks re-split so each line fits x 160-900.
// 3. Our site (Plumbing by Paul): the homepage now opens on its HERO (real mobile capture, logo and phone number under
//    charcoal bars) and scrolls down to its reviews section, where the three cards land.
// 5. The fast punch-in at 20.3 s (inside "ask for a customer review") is now a slow push over the shot (no fake cut).
// 4. Sound: no music; house set + one situational (whoosh, shutter on "photo", pop), fresh downloads in sfx32/r19/v6.
// Batch 2 reel #19 "Tip 2: the 3 Google reviews every plumber needs" (TIP), v2. Built 5 Dec 2026 on pk31 (lib31 + brand31).
// v4 (5 Dec): Maps-style listing with a pink "Local plumber" pill + real map crop; real Maps "Rate and review" box for slot 3;
// photo card above his head; homepage = cropped reviews-section heading only (no browser, no stamps, no staff names); gap 7.6 s trimmed.
// v3 (5 Dec): client name, logo, address bar and reviewer surnames masked (house rule: no names). v2 = reviewer fixes on v1: REAL public Google reviews of Plumbing By Paul (a site we built), landed on the REAL Paul homepage
// (captured with Playwright from plumbing-by-paul.vercel.app, 5 Dec 2026); captions word by word at one y (1350) through ALL
// scenes; effects 8-12 dB under the voice; underline/colour emphasis instead of pink boxes; one canvas per graphic chapter with
// camera moves; no made-up names, listing, domain or AI images.
// Reviews (Google Maps, Plumbing By Paul, read 5 Dec 2026; text copied exactly, long ones clamped the way Maps clamps them):
//   TOWN  Luke Utting (11 months ago): names St. Petersburg.   JOB  Patty Przywara (4 months ago): replaced hot water heater.
//   PHOTO Doriana Atchley (Edited a month ago, Local Guide): welding + water tank, her 2 real photos.
// Beats (from WORDS + footage cut list):
//   S0 face hook: the three real cards fan in above his head on "three reviews", leave on "not";
//   S1+S2 one light canvas: "your listing" Google result (Paul's real name/rating, snippet = Luke's real words), headline
//      "their town + their issue"; the camera pans down to the cards: 1 TOWN, 2 JOB, then pans to the empty "?" slot;
//   S3 face: Doriana's card with her real photos lands on his chest on "review", photos pop on "photo";
//   S4 face, captions; S5+S6 one dark canvas: the 3 cards light on town / job / photo, Paul's real homepage slides up and the
//      cards fly one by one (no overlap) onto its review section; "on your homepage" from "put" to the end.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile } from "remotion";
import { WORDS } from "./words";
import { SFX } from "./sfx_v6";
import { WrapCaptions } from "../house7/WrapCaptions";
import { specChunks } from "../../house/chunks";
import { Cam, FONT, FPS, GFONT, HAND, Scene, Shot, SfxTrack, Stars, clamp, easeInOut, easeOut, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, CHARCOAL, PINK } from "../../pk31/brand31";

const CAM = "e32/r19/cam.mp4";
const F = (f: number) => f / FPS;
// footage cuts of the v4 re-cut (frames): 76, 126, 230 (4 silent frames trimmed after it), 274, 372, 476, 579, 650, 704, 758 (821 = last voice frame)
const CJ = F(76), C1 = F(126), C3 = F(476), C4 = F(579), C5 = F(650), C6 = F(758);
export const R19V6_FRAMES = 875; // v7: 29.17 s: "homepage." ends 27.35, then the three cards hold 1.6 s on their own (review 7 Dec)
const END = R19V6_FRAMES / FPS;
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const idx = (w: string, from = 0) => { const k = W.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => W[idx(w, from)].s;
const on = (w: string, from = 0) => at(w, from) - 0.03;

// ---------------------------------------------------------------- camera on the face shots
const SHOTS: Shot[] = [
  { a: 0, b: CJ, z: 1.0, x: 540, y: 960, push: { at: 0, d: CJ, z: 1.04, why: "gentle move from frame 1" } },
  { a: CJ, b: C1, z: 1.1, x: 528, y: 873 }, // v7: x mirrored (footage flipped)
  { a: C3, b: C4, z: 1.0, x: 540, y: 960, push: { at: C3, d: C4 - C3, z: 1.03, why: "slow push while the photo card sits above his head" } },
  { a: C4, b: C5, z: 1.08, x: 528, y: 889, push: { at: C4, d: C5 - C4, z: 1.14, why: "v6: slow push over the whole shot (the fast 0.45 s punch-in mid-sentence read as a fake cut, Nick's Edu 4 note)" } },
];

// ---------------------------------------------------------------- captions: word by word, one fixed y, every scene
const CAP_Y = 1525, CAP_SIZE = 50; // v7 (review 7 Dec): ONE line at 50 px, y ~1497-1553: below his hand + lav mic (y ~1200-1460), above the IG overlay (> 1580); x 190-890
const SPEC = ["Every plumber needs", "these *three *reviews", "on their *Google,", "and no, not", "just any reviews.", "Because the next homeowner", "is looking for their *town", "and their *issue.", "The first one names your *town,", "the second one names", "a *job you've done,", "like a water heater repair,", "and the third one is the one", "that most of the plumbers", "completely *forget.", "It's a review with a *photo", "of the finished job,", "just like one right here.", "So next time you", "ask for a *customer *review,", "make sure that you", "ask for the *town,", "for the *job,", "and for the *photo.", "And then just put the best", "ones on your *homepage."];
const CUTS = [76, 126, 230, 274, 372, 476, 579, 650, 704, 758].map(F); // footage cuts of the v4 re-cut
const CHUNKS = specChunks(W, SPEC, { cuts: [...CUTS, 27.4] });
const capTheme = (t: number): "dark" | "light" => (t >= C1 && t < C3 ? "light" : "dark");

// ---------------------------------------------------------------- emphasis: pink underline that draws, text turns pink
const U: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => {
  const t = useT();
  const p = t < a ? 0 : lerp(t, a, a + 0.3, 0, 1);
  return (
    <span style={{ backgroundImage: `linear-gradient(${PINK}, ${PINK})`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 0.14em`,
      backgroundPosition: "0 96%", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone", color: p > 0 ? "#E0186F" : undefined,
      fontWeight: p > 0 ? 600 : undefined }}>{children}</span>
  );
};

// ---------------------------------------------------------------- the real Google review card (Maps layout, design width 900)
type Rev = { letter: string; color: string; name: string; meta: string; when: string; tag: string; photos?: string[] };
const LUKE: Rev = { letter: "L", color: "#5E35B1", name: "Luke U.", meta: "16 reviews · 1 photo", when: "11 months ago", tag: "TOWN" };
const PATTY: Rev = { letter: "P", color: "#00897B", name: "Patty P.", meta: "12 reviews", when: "4 months ago", tag: "JOB" };
const DORI: Rev = { letter: "D", color: "#C2185B", name: "Doriana A.", meta: "Local Guide · 75 reviews · 795 photos", when: "Edited a month ago", tag: "PHOTO",
  photos: ["e32/r19/dori_heater.jpg", "e32/r19/dori_welding.jpg"] };
const NEVER = 1e9;
/** v7b (7 Dec, Nick allows client names): the business name is shown; M now masks only the staff first names in the text.
 *  was: client name masked with a neutral bar (house rule: our client work is shown with no names); the review text is otherwise exact */
const M: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: "transparent", background: "#D5D8DC", borderRadius: "0.25em", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{children}</span>
);
const lukeText = (town = NEVER) => <>Plumbing by Paul Came to my home in <U a={town}>St. Petersburg</U> same day and fixed the leak at my meter box in just a few short hours. Very happy with service provided by <M>Alycia &amp; Phil</M></>;
const pattyText = (job = NEVER) => <>Plumbing by Paul <U a={job}>replaced our hot water heater</U> today. Outstanding service and professionally installed. Removed old unit and left installation immaculate. Thanks to the excellent customer service and crew!</>;
const doriText = (ph = NEVER) => <><M>Chris &amp; Alex</M> did absolutely incredible job, <U a={ph}>look at the welding!</U> Beautiful 😍 From calling in to schedule the appointment to them cleaning up - everything was perfect!</>;

const Card: React.FC<{ r: Rev; text: React.ReactNode; lines?: number; tagAt?: number; photoH?: number; photoAt?: number; glow?: number; shadow?: boolean }> =
  ({ r, text, lines, tagAt, photoH = 0, photoAt, glow = 0, shadow = true }) => {
    const t = useT();
    const tagS = tagAt === undefined ? 0 : sp(t, tagAt, { damping: 11, stiffness: 260, mass: 0.5 });
    const pop = photoAt === undefined || t < photoAt ? 0 : Math.sin(Math.min(1, (t - photoAt) / 0.4) * Math.PI);
    const flash = photoAt === undefined || t < photoAt ? 0 : lerp(t, photoAt, photoAt + 0.3, 0.85, 0);
    return (
      <div style={{ width: 900, boxSizing: "border-box", padding: "34px 40px 34px", background: "#FFFFFF", borderRadius: 34, fontFamily: GFONT, position: "relative",
        boxShadow: `${shadow ? "0 28px 64px rgba(0,0,0,.28), " : ""}0 0 0 ${7 * glow}px ${PINK}, 0 0 ${70 * glow}px rgba(255,61,139,${0.6 * glow})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ width: 84, height: 84, borderRadius: 99, background: r.color, color: "white", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{r.letter}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 40, fontWeight: 500, color: "#202124" }}>{r.name}</div>
            <div style={{ fontSize: 30, color: "#70757A", marginTop: 2, whiteSpace: "nowrap" }}>{r.meta}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16 }}><Stars size={36} /><span style={{ fontSize: 30, color: "#70757A" }}>{r.when}</span></div>
        <div style={{ marginTop: 14, fontSize: 40, lineHeight: 1.36, color: "#202124", ...(lines ? { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" } : {}) }}>{text}</div>
        {r.photos && photoH ? (
          <div style={{ display: "flex", gap: 10, marginTop: 20, height: photoH, transform: `scale(${1 + 0.04 * pop})`, transformOrigin: "50% 50%" }}>
            {r.photos.map((p, k) => (
              <div key={p} style={{ flex: 1, borderRadius: k === 0 ? "18px 4px 4px 18px" : "4px 18px 18px 4px", overflow: "hidden", position: "relative" }}>
                <Img src={staticFile(p)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: k === 0 ? "50% 55%" : "50% 40%" }} />
                {flash > 0 ? <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} /> : null}
              </div>
            ))}
          </div>
        ) : null}
        {tagAt !== undefined && t >= tagAt ? (
          <div style={{ position: "absolute", top: -30, right: 34, padding: "12px 30px", borderRadius: 16, background: PINK, color: "#FFFFFF", fontFamily: FONT, fontWeight: 900,
            fontSize: 40, letterSpacing: 2, boxShadow: "0 10px 24px rgba(255,61,139,.35)", transform: `rotate(${-4 + (1 - tagS) * -10}deg) scale(${0.5 + 0.5 * tagS})`, opacity: Math.min(1, tagS * 2) }}>{r.tag}</div>
        ) : null}
      </div>
    );
  };
/** a card placed at screen x/y with a uniform scale (design width 900) */
const Place: React.FC<{ x: number; y: number; s: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, s, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transformOrigin: "0 0", ...style, transform: `scale(${s}) ${style?.transform ?? ""}` }}>{children}</div>
);
const landFrom = (t: number, a: number, dy = -120, rot = -6) => {
  const s = sp(t, a, { damping: 14, stiffness: 210, mass: 0.6 });
  return { opacity: t < a ? 0 : Math.min(1, s * 2.2), transform: `translateY(${(1 - s) * dy}px) rotate(${(1 - s) * rot}deg)` } as React.CSSProperties;
};

// ============ S0 hook: the three real cards fan in above his head ============
const HookFan: React.FC = () => {
  const t = useT();
  const a = on("three"), out = on("not");
  const k = 0.75; // 675 px wide = 62.5% of the frame
  const rows: [Rev, React.ReactNode, number, number][] = [[LUKE, lukeText(), 118, -3], [PATTY, pattyText(), 196, 2.5], [DORI, doriText(), 274, -1]];
  return (
    <>
      {rows.map(([r, txt, y, rot], i) => {
        const go = t < out + i * 0.06 ? 0 : lerp(t, out + i * 0.06, out + i * 0.06 + 0.35, 0, 1, easeInOut);
        const drift = (t - a) * -6;
        const l = landFrom(t, a + i * 0.1, -90, rot * 2);
        return (
          <Place key={r.name} x={202} y={y + drift - go * 140} s={k * (1 + 0.01 * (t - a))} style={{ ...l, opacity: (l.opacity as number) * (1 - go), transform: `${l.transform} rotate(${rot}deg)` }}>
            <Card r={r} text={txt} lines={2} />
          </Place>
        );
      })}
    </>
  );
};

// ============ S1+S2 one light canvas: the listing, then the cards (camera pans down) ============
const GGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.9 6.6-9.5 6.6-16.2z" />
    <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z" />
    <path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.8-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2.2 20.4 2.2 24s.8 7 2.3 10l7.3-5.7z" />
    <path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-8.9 12.2-8.9z" /></svg>
);
const Pin: React.FC<{ x: number; y: number; big?: boolean }> = ({ x, y, big }) => (
  <svg width={big ? 56 : 40} height={big ? 70 : 50} viewBox="0 0 24 30" style={{ position: "absolute", left: x, top: y }}>
    <path d="M12 29s9-9.6 9-16.5A9 9 0 0 0 3 12.5C3 19.4 12 29 12 29z" fill="#EA4335" stroke="#B31412" strokeWidth={1} /><circle cx={12} cy={12.5} r={3.4} fill="#7A0C0C" /></svg>
);
const PAN1 = at("The", idx("issue.")) - 0.05, PAN2 = on("third") - 0.1, B0 = 1300, PAN2_D = 560;
const MapIcon: React.FC<{ d: string }> = ({ d }) => (
  <svg width={40} height={40} viewBox="0 0 24 24"><path d={d} fill="#0B57D0" /></svg>
);
/** Google Maps "Rate and review" box (real Maps UI): the review nobody asked for yet, with "Add photos" */
const RateBox: React.FC<{ hot: number; shake: number }> = ({ hot, shake }) => {
  const t = useT();
  return (
    <div style={{ width: 900, boxSizing: "border-box", padding: "34px 40px 38px", background: "#FFFFFF", borderRadius: 34, fontFamily: GFONT,
      boxShadow: "0 28px 64px rgba(0,0,0,.20)", transform: `translateX(${Math.sin(t * 60) * 12 * shake}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <span style={{ width: 84, height: 84, borderRadius: 99, background: "#E8EAED", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
          <svg width={52} height={52} viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5z" fill="#9AA0A6" /></svg>
        </span>
        <div>
          <div style={{ fontSize: 40, fontWeight: 500, color: "#202124" }}>Rate and review</div>
          <div style={{ fontSize: 30, color: "#70757A", marginTop: 2 }}>Share your experience to help others</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 26, marginLeft: 108 }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <svg key={k} width={62} height={62} viewBox="0 0 24 24"><path d="M12 2.2l2.95 6.3 6.9.75-5.15 4.7 1.45 6.85L12 17.3l-6.15 3.5 1.45-6.85L2.15 9.25l6.9-.75z" fill="none" stroke="#9AA0A6" strokeWidth={1.4} strokeLinejoin="round" /></svg>
        ))}
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
        <span style={{ padding: "16px 34px", borderRadius: 99, border: "2px solid #DADCE0", fontSize: 32, color: "#0B57D0", fontWeight: 500 }}>Write a review</span>
        <span style={{ padding: "16px 34px", borderRadius: 99, border: `${2 + 3 * hot}px solid ${hot > 0.5 ? PINK : "#DADCE0"}`, fontSize: 32, fontWeight: 500,
          color: hot > 0.5 ? "#E0186F" : "#0B57D0", display: "flex", alignItems: "center", gap: 12, transform: `scale(${1 + 0.08 * hot * (1 + 0.3 * Math.sin(t * 6))})`,
          boxShadow: `0 0 ${30 * hot}px rgba(255,61,139,${0.45 * hot})` }}>
          <svg width={36} height={36} viewBox="0 0 24 24"><path d="M9 3L7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 14a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" fill={hot > 0.5 ? "#E0186F" : "#0B57D0"} /></svg>
          Add photos
        </span>
      </div>
    </div>
  );
};
const Canvas1: React.FC = () => {
  const t = useT();
  const tTown = on("town", idx("their", idx("looking"))), tTheir2 = on("their", idx("and", idx("town"))), tIssue = on("issue.");
  const t1 = PAN1 + 0.3, t2 = on("second"), tTownC = on("town,"), tJob = on("job"), tWater = on("water"), tMost = on("most"), tForget = on("forget.");
  const cy = (x: number) => (x < PAN2 ? -lerp(x, PAN1, PAN1 + 0.5, 0, B0, easeInOut) : -B0 - lerp(x, PAN2, PAN2 + 0.5, 0, PAN2_D, easeInOut));
  const camY = cy(t);
  const z = t < PAN1 ? lerp(t, C1, PAN1, 1.0, 1.035, easeInOut) : t < PAN2 ? lerp(t, PAN1 + 0.5, PAN2, 1.0, 1.03, easeInOut) : lerp(t, PAN2 + 0.5, C3, 1.0, 1.05, easeInOut);
  const mb = Math.abs(camY - cy(t - 1 / FPS));
  const q1 = "leak repair ", q2 = "st petersburg";
  const n = Math.max(0, Math.floor(((t - C1 - 0.05) / 0.7) * (q1.length + q2.length)));
  const card = sp(t, C1, { damping: 18, stiffness: 200, mass: 0.6 });
  const kin = (a: number) => ({ opacity: t < a ? 0 : lerp(t, a, a + 0.12, 0, 1), transform: `translateY(${18 * (1 - lerp(t, a, a + 0.3, 0, 1))}px)`, display: "inline-block" });
  const shake = t >= tForget ? Math.max(0, 1 - (t - tForget) / 0.4) : 0;
  const hot = t >= tMost ? lerp(t, tMost, tMost + 0.25, 0, 1) : 0;
  const rateIn = sp(t, PAN2 + 0.2, { damping: 15, stiffness: 200, mass: 0.6 });
  const pin = sp(t, C1 + 0.25, { damping: 10, stiffness: 240, mass: 0.5 });
  return (
    <AbsoluteFill style={{ background: "#EEF0F3", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "50% 40%", transform: `scale(${z})`, filter: mb > 6 ? `blur(${Math.min(6, mb / 18)}px)` : undefined }}>
        <AbsoluteFill style={{ transform: `translateY(${camY}px)` }}>
          {/* ---- part A: the homeowner's search ("your listing" illustration: Google Maps list layout, real map of St. Petersburg) ---- */}
          <div style={{ position: "absolute", top: 200, left: 50, width: 980, height: 124, borderRadius: 62, background: "white", boxShadow: "0 6px 24px rgba(32,33,36,.16)",
            display: "flex", alignItems: "center", gap: 26, padding: "0 40px", boxSizing: "border-box", fontFamily: GFONT, fontSize: 50, color: "#202124" }}>
            <GGlyph size={58} />
            <span style={{ whiteSpace: "nowrap" }}>
              {n > 0 ? <U a={tIssue}>{q1.slice(0, Math.min(n, q1.length)).trimEnd()}</U> : null}{n > q1.length - 1 ? " " : ""}
              {n > q1.length ? <U a={tTown}>{q2.slice(0, n - q1.length)}</U> : null}
              {t < C1 + 0.9 ? <span style={{ display: "inline-block", width: 4, height: 54, background: "#1A73E8", marginLeft: 4, verticalAlign: "-8px", opacity: Math.floor(t * 4) % 2 ? 0.2 : 1 }} /> : null}
            </span>
          </div>
          <div style={{ position: "absolute", top: 360, left: 50, width: 980, borderRadius: 30, background: "white", boxShadow: "0 2px 14px rgba(32,33,36,.12)", overflow: "hidden",
            fontFamily: GFONT, transform: `translateY(${50 * (1 - card)}px)`, opacity: Math.min(1, card * 2) }}>
            <div style={{ height: 320, position: "relative", overflow: "hidden" }}>
              <Img src={staticFile("e32/r19/map_stpete.jpg")} style={{ position: "absolute", left: 0, top: -54, width: 980 }} />
              <div style={{ position: "absolute", left: 734, top: 100 - 40 * (1 - pin), opacity: Math.min(1, pin * 2) }}><Pin x={0} y={0} big /></div>
            </div>
            <div style={{ display: "flex", padding: "30px 40px 36px", gap: 20 }}>
              <div style={{ flex: 1 }}>
                <span style={{ display: "inline-block", padding: "8px 28px", borderRadius: 99, background: PINK, color: "white", fontFamily: FONT, fontWeight: 800, fontSize: 42 }}>Local plumber</span>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, fontSize: 36, color: "#5f6368" }}>
                  <span style={{ color: "#202124" }}>4.9</span><Stars size={34} /><span>(961)</span>
                </div>
                <div style={{ fontSize: 36, color: "#5f6368", marginTop: 6 }}>Plumber · St. Petersburg, FL</div>
              </div>
              <div style={{ display: "flex", gap: 26, color: "#0B57D0", fontSize: 26, textAlign: "center" }}>
                {[["Website", "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.6 15.6 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zM16.3 14a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"],
                  ["Directions", "M21.7 11.3l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z"]].map(([l, d]) => (
                  <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 80, height: 80, borderRadius: 99, background: "#D3E3FD", display: "flex", alignItems: "center", justifyContent: "center" }}><MapIcon d={d} /></span>{l}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, padding: "0 40px 38px", fontSize: 42, lineHeight: 1.36, color: "#3c4043" }}>
              <span style={{ width: 44, height: 44, borderRadius: 99, background: "#7BAAF7", flex: "none", marginTop: 6 }} />
              <span>“Came to my home in <b><U a={tTown}>St. Petersburg</U></b> same day and fixed the <b><U a={tIssue}>leak</U></b>…”</span>
            </div>
          </div>
          {/* ---- part B: the three reviews (camera pans here on "The first") ---- */}
          <Place x={90} y={B0 + 120} s={1} style={landFrom(t, t1)}>
            <Card r={LUKE} text={lukeText(tTownC)} tagAt={tTownC} />
          </Place>
          <Place x={90} y={B0 + 690} s={1} style={landFrom(t, t2)}>
            <Card r={PATTY} text={pattyText(tWater)} lines={4} tagAt={tJob} />
          </Place>
          <Place x={90} y={B0 + 1200} s={1} style={{ opacity: Math.min(1, rateIn * 2), transform: `translateY(${(1 - rateIn) * 60}px)` }}>
            <RateBox hot={hot} shake={shake} />
          </Place>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S3 the photo review lands above his head (face fully clear) ============
const HEAD = { x: 216, y: 112, s: 0.72 }; // 648 x 397 px: bottom 509, his hair starts ~555 at the push's end
const ChestCard: React.FC = () => {
  const t = useT();
  const tRev = on("review", idx("It's")), tPhoto = on("photo", idx("It's")), tRight = on("right");
  const pop = t < tRight ? 0 : Math.sin(Math.min(1, (t - tRight) / 0.35) * Math.PI);
  const s = sp(t, tRev, { damping: 15, stiffness: 230, mass: 0.6 });
  return (
    <Place x={HEAD.x} y={HEAD.y} s={HEAD.s * (1 + 0.03 * pop) * (1 + 0.012 * Math.max(0, t - tRev))}
      style={{ opacity: t < tRev ? 0 : Math.min(1, s * 2.2), transform: `translateY(${(1 - s) * -90}px)` }}>
      <Card r={DORI} text={doriText(tPhoto)} lines={2} photoH={200} photoAt={tPhoto} tagAt={tPhoto} />
    </Place>
  );
};

// ============ S5+S6 one dark canvas: the checklist, then the reviews section of the real homepage ============
const STACK = [{ x: 80, y: 236 }, { x: 352, y: 512 }, { x: 80, y: 788 }], SK = 0.72;
const PANEL = { x: 70, y: 300, w: 940, h: 900 };
// v7 (independent review, 7 Dec): the ending is simpler and slower. On "And then just put the best ones on your homepage" the real
// homepage hero sits still (no fast scroll, captions below it); after "homepage." the page leaves and the three review cards land
// LARGE on their own (no site heading behind them) and hold T_HOLD s with the captions off (one block).
const T_FINAL = 27.4; // "homepage." ends 27.35
const T_HOLD = 1.6;
const BIG = { s: 0.94, x: 58, ys: [150, 520, 890] }; // 900-wide cards at 0.94 = 846 px, x 58-904
const Canvas2: React.FC = () => {
  const t = useT();
  const sure = idx("sure");
  const lit = [on("town,", sure), on("job,", sure), on("photo.", sure)];
  const tPg = C6 + 0.05;
  const pageIn = lerp(t, tPg, tPg + 0.25, 0, 1, easeOut);
  const pageOut = lerp(t, T_FINAL - 0.05, T_FINAL + 0.25, 0, 1, easeInOut);
  const ex = lerp(t, C6, C6 + 0.3, 0, 1, easeInOut); // the checklist cards step out of the way while the hero shows
  const z = t < C6 ? lerp(t, C5, C6, 1.0, 1.035, easeInOut) : 1.0;
  const glowOf = (i: number) => (t < lit[i] ? 0 : i < 2 && t >= lit[i + 1] ? Math.max(0, lerp(t, lit[i + 1], lit[i + 1] + 0.25, 1, 0)) : lerp(t, lit[i], lit[i] + 0.15, 0, 1));
  const texts = [lukeText(lit[0]), pattyText(lit[1]), doriText(lit[2])];
  const revs = [LUKE, PATTY, DORI];
  const fin = t >= T_FINAL;
  return (
    <BrandDark>
      <AbsoluteFill style={{ transformOrigin: "50% 50%", transform: `scale(${z})` }}>
        {t >= tPg && pageOut < 1 ? (
          <div style={{ position: "absolute", left: PANEL.x, top: PANEL.y, opacity: pageIn * (1 - pageOut), width: PANEL.w, height: PANEL.h, borderRadius: 40, overflow: "hidden",
            background: "#E8F3F8", boxShadow: "0 40px 90px rgba(0,0,0,.35)", transform: `translateY(${(1 - pageIn) * 60 - pageOut * 120}px) scale(${1 + 0.02 * lerp(t, tPg, T_FINAL, 0, 1)})` }}>
            <Img src={staticFile("e32/r19/paul_mob_hero.png")} style={{ width: PANEL.w, display: "block" }} />
          </div>
        ) : null}
        {[0, 1, 2].map((i) => {
          if (fin) {
            const land = landFrom(t, T_FINAL + 0.1 + i * 0.12, -140, -4);
            return (
              <Place key={i} x={BIG.x} y={BIG.ys[i]} s={BIG.s} style={land}>
                <Card r={revs[i]} text={texts[i]} lines={2} tagAt={lit[i]} photoH={i === 2 ? 200 : 0} />
              </Place>
            );
          }
          const enter0 = landFrom(t, C5 + i * 0.08, -100, -5);
          const enter: React.CSSProperties = { opacity: (enter0.opacity as number) * (1 - ex), transform: `${enter0.transform} translateY(${ex * 260}px)` };
          const gl = glowOf(i);
          return (
            <Place key={i} x={STACK[i].x} y={STACK[i].y} s={SK * (1 + 0.03 * gl)}
              style={{ ...enter, opacity: (enter.opacity as number) * (t >= lit[i] || t >= C6 ? 1 : 0.9) }}>
              <Card r={revs[i]} text={texts[i]} lines={2} tagAt={lit[i]} glow={gl} photoH={i === 2 ? 200 : 0} />
            </Place>
          );
        })}
      </AbsoluteFill>
    </BrandDark>
  );
};

export const R19v6: React.FC = () => {
  const t = useT();
  const faceOn = (t >= 0 && t < C1) || (t >= C3 && t < C5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={0} b={C1}><HookFan /></Scene>
      <Scene a={C1} b={C3}><Canvas1 /></Scene>
      <Scene a={C3} b={C4}><ChestCard /></Scene>
      <Scene a={C5} b={END}><Canvas2 /></Scene>
      <WrapCaptions W={W} chunks={CHUNKS} y={CAP_Y} size={CAP_SIZE} theme={capTheme} hide={[[T_FINAL, END + 1]]} x0={t < 0.88 ? 255 : 175} x1={t < 0.88 ? 985 : 905} maxLines={1} />
      {/* v7: the first chunk ("Every plumber needs", 0.10-0.88 s) sits 80 px right: his fist holds the mic low-left (x <= 360) during the walk-in; text x 384-857 */}
      <Audio src={staticFile("e32/r19/voice.wav")} />
      <SfxTrack rows={SFX as any} dir="sfx32/r19/v6" />
    </AbsoluteFill>
  );
};
/** audio only (voice + effects, exactly the mix gains of R19v6): fast level fixes without re-rendering the frames */
export const R19v6Audio: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("e32/r19/voice.wav")} />
    <SfxTrack rows={SFX as any} dir="sfx32/r19/v6" />
  </AbsoluteFill>
);
