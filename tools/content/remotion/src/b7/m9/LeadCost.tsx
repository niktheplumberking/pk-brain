// "Google lead cost" (7 Dec 2026) = "Money math 9 - v4" (R9v3 @ 4a20742, delivered 30 Nov) + only Nick's 7 Dec notes:
//   house captions (b7/b1/Caps.tsx: pink + white, a word appears only when said, hook only as before); kinetic words never show
//   grey upcoming words (hideUnspoken everywhere); sound effects cut from 16 to 5 (house set + cash register on "$155"),
//   8-12 dB under the voice, fresh Higgsfield downloads (sfx33/m9/). No music (v4 had none). Everything else is v4 unchanged.
// Batch 1 reel #9 "What one Google lead really costs a plumber" (MONEY MATH, reach job), v3 restyle after Nick's 30 Nov
// review. Scene plan: rules/content-ops/plans/r9v3-plan.md (block by block, ref per component). Built on pk31.
// Every time below is derived from the word timings (r9_words31.ts, the 30 Nov re-cut) and the footage cut list, so a re-cut only needs new
// WORDS + CUTS. Voice untouched (loudness.sh after render). No component from snap_AQNt0.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import { WORDS } from "../../pk31/r9_words31";
import { SFX } from "./sfx";
import { Caps } from "../b1/Caps";
import { CHUNKS } from "./chunks";
import {
  BrollStill, Cam, FramedCam, FONT, FPS, GFONT, GOLD, Grain, INK, Kinetic as Kinetic0, LsaCard, PhoneGlyph,
  MARKER, PersonIcon, Polaroid, Scene, Shot, SfxTrack, clamp, easeInOut, easeOut, lerp, sp, useT,
} from "../../pk31/lib31";
import { interpolate } from "remotion";

// 7 Dec review: brand canvases only. Light canvas = white #FFFFFF (was lavender), dark canvas = charcoal #141414 (was #0A0806)
// with the same subtle pink glow from the bottom edge; same zoom / grain as the lib31 stages they replace.
const LightStage: React.FC<{ a: number; b: number; children: React.ReactNode; breathe?: number }> = ({ a, b, children, breathe = 0.06 }) => {
  const t = useT();
  const z = lerp(t, a, b, 1.0, 1 - breathe * 1.5, (x) => x); // 7 Dec review: linear and a bit stronger, so no canvas sits still >= 0.6 s
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
const DarkStage: React.FC<{ children: React.ReactNode; a?: number; b?: number; z1?: number; origin?: string }> = ({ children, a = 0, b = 1, z1 = 1.06, origin = "50% 45%" }) => {
  const seed = Math.floor(useCurrentFrame() / 4);
  const t = useT();
  const z = lerp(t, a, b, 1, z1, (x) => x); // 7 Dec review: slow linear push, no still canvas
  const gh = lerp(t, a, b, 38, 58, (x) => x); // 7 Dec re-review: the pink glow rises slowly (a push alone still read as a freeze on the math card)
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <AbsoluteFill style={{ background: `radial-gradient(120% ${gh}% at 50% 104%, rgba(255,61,139,.30) 0%, rgba(200,30,100,.12) 38%, rgba(20,20,20,0) 70%)` }} />
      <Grain seed={seed} opacity={0.07} />
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: origin }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// 7 Dec: no grey upcoming words anywhere (a word shows only once he says it)
const Kinetic: React.FC<React.ComponentProps<typeof Kinetic0>> = (p) => <Kinetic0 {...p} hideUnspoken />;
const CAM = "e31/r9/cam.mp4";
export const LEADCOST_SECONDS = 1103 / FPS; // 36.767: the 30 Nov re-cut minus 2 silent frames (265-266) in the "math. | Let's" pause (review 30 Nov)
// footage cuts of the current master (frames): shots of the cut timeline
const F = (f: number) => f / FPS;
// (every cut after frame 265 is 2 frames earlier than in the 30 Nov re-cut: the pause before "Let's" was 0.29 s, now 0.23 s)
const C0 = F(131), C1 = F(265), C2 = F(376), C4 = F(635), C5 = F(707), C6 = F(857), C7 = F(1022), END = LEADCOST_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (all on frame edges) ----
// light canvas covers "And that is SearchLight's average and not the real numbers. So": it holds through the pause and "So"
// (review 30 Nov: "not the real numbers." longer), the turn shot starts on "let's"
const LEAD_END = snap(at("let's") - 0.03);
const C3 = snap(at("and", idx("$155,")) - 0.04); // b-roll on "and that's even before you ever touch a wrench"
const S77 = snap(at("7.7%") - 0.03); // hard cut to the 7.7% moment one frame before he says it
// compare canvas from "So track the costs…": also covers the footage cut at C6 and the paper flip at 28.63-29.3
const CMP = snap(at("So", idx("year.")) - 0.03);
const SHOW: [number, number][] = [[0, C0]]; // full-screen face only in the hook (captions on); turn, claim and payoff are framed shots

// ---- camera: the hook is the only full-screen face shot. Review 30 Nov: face centred at x 540 +-40. His face sits at x 430-466
// (mean 437) of the 1080 layer (Haar, every 6 f of 0-131); at the 1.08 opening cap the fill limit (x >= 540/z) leaves it at ~472.
// 1.17 (inside the 1.30 face-shot cap; the reviewer allowed more zoom) with the crop on the left fill edge puts it at 503-545.
const SHOTS: Shot[] = [
  { a: 0, b: C0, z: 1.17, x: 462, y: 1050 }, // hook: face centred, paper bottom ~1300 (clears the captions at 1350)
];
// ---- framed shots (the fix for off-centre takes): static crop inside a 930x940 rounded frame, eyes on the upper third.
// Face x / eyes y measured with a Haar face + eye detector on the re-cut (w9/an). z is the scale inside the frame.
const FRAMED = {
  turn: { face: { x: 422, eyes: 555 }, z: 1.12 }, // face centred
  claim: { face: { x: 380, eyes: 778 }, z: 1.24 }, // face centred
  // re-review 30 Nov: centre the payoff face (540 +-40). His face is at x 292-333 (mean 315) of the 1080 layer, so the crop is
  // already on the video's left edge and no crop shift can move it. At 1.3x (the face cap) in a frame 860 wide (80% W instead of
  // 86%, logged in the plan) the face lands at x 110 + 315 * 1.3 = 520 (range 490-543).
  payoff: { face: { x: 318, eyes: 556 }, z: 1.3, w: 860 },
};

// ---- captions: ONE line of 1-3 words at ONE fixed y, only on full-screen face shots (sync wins: see lib31) ----
const CAP_Y = 1420; // 7 Dec review: 58 px, below the sign and his hands // 7 Dec: 2-line chunks (1310-1450) clear the hook paper; was 1350 one line. 70.3% H: clears the hook paper (bottom edge ~1295) and stays above IG's bottom UI (line bottom ~1396)

// ---- helpers ----
// review 30 Nov: no half-transparent first frames. An element is fully opaque from its first frame and lands by scale/position only.
const land = (t: number, w: number, cfg = { damping: 14, stiffness: 260, mass: 0.6 }): React.CSSProperties => {
  const s = sp(t, w, cfg);
  return { opacity: t < w ? 0 : 1, transform: `translateY(${30 * (1 - s)}px) scale(${0.86 + 0.14 * s})`, display: "inline-block" };
};
// PIP focus (Nick's face in the 1080 layer) for the polaroid, which stays for the whole calculation (grid + equation,
// C1..C3; Nick 30 Nov: "keep my facecam better centred in the portrait and keep it throughout the whole calculation effect").
// The HEAD is centred in the frame (face-box centre minus 30 px for the hair), not the eyes on the upper third (that cut the
// hair and sat the face high). Face centre measured with a Haar detector on e31/r9/cam.mp4 every 2-6 frames (fix3/r9/face.py).
// The crop follows him only while he really moves (sitting down 8.9-10.4 s) and is static otherwise. After the footage cut at
// C2 (12.60 s) the crop is STATIC (fix 30 Nov, independent review: the old face-follow jumped to x 259 at the cut, which at
// z 0.3 put the crop past the video's left edge, a dark 5-6 px strip inside the polaroid at 12.60-12.93 s, and then drifted
// to 331 by 13.35 s). x 295 sits midway between where his face lands after the cut (259) and where it settles (331), so the
// face is never more than ~11 px off-centre in the 170 px window. Every x is also clamped to the frame-fill limit.
const PIP_Z = 0.3, PIP_H = 200, PIP_W = 170;
// (times on the current cut: the face track was measured before the 2-frame trim at frame 265, so every time is minus 2 f)
const PIP_T = [8.93, 9.13, 9.33, 9.53, 9.73, 9.93, 10.13, 10.33, 10.5, 12.5667, F(378)].map((x) => x - 2 / FPS);
const PIP_X = [373, 371, 358, 358, 359, 349, 341, 343, 356, 356, 295];
const PIP_Y = [543, 561, 602, 646, 681, 723, 759, 776, 776, 776, 790];
// the 1080x1920 layer at scale z must cover the w x h window: x in [w/2/z, 1080 - w/2/z], y in [h/2/z, 1920 - h/2/z]
const PIP_XMIN = PIP_W / 2 / PIP_Z, PIP_XMAX = 1080 - PIP_W / 2 / PIP_Z, PIP_YMIN = PIP_H / 2 / PIP_Z, PIP_YMAX = 1920 - PIP_H / 2 / PIP_Z;
const pipFocus = (t: number) => ({
  x: Math.min(PIP_XMAX, Math.max(PIP_XMIN, interpolate(t, PIP_T, PIP_X, clamp))),
  y: Math.min(PIP_YMAX, Math.max(PIP_YMIN, interpolate(t, PIP_T, PIP_Y, clamp) - 30)),
  z: PIP_Z,
});

// 7 Dec review: the ad card in brand colours (name charcoal, phone glyph pink) instead of Google blue
const LsaCardBrand: React.FC<{ w: number; photo: string; name: string }> = ({ w, photo, name }) => {
  const k = w / 860;
  return (
    <div style={{ width: w, background: "white", borderRadius: 34 * k, boxShadow: "0 40px 90px rgba(20,20,20,.18), 0 8px 20px rgba(20,20,20,.10)", position: "relative", fontFamily: FONT }}>
      <div style={{ height: 520 * k, borderRadius: `${34 * k}px ${34 * k}px 0 0`, overflow: "hidden" }}>
        <Img src={staticFile(photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
      </div>
      <div style={{ padding: `${46 * k}px ${50 * k}px ${44 * k}px ${50 * k}px`, position: "relative" }}>
        <div style={{ color: "#141414", fontSize: 50 * k, fontWeight: 700, letterSpacing: -0.3 }}>{name}</div>
        <div style={{ position: "absolute", right: 56 * k, bottom: 40 * k }}><PhoneGlyph size={64 * k} color={GOLD} /></div>
      </div>
    </div>
  );
};

// ============ S1 lead: light canvas (Db): "SearchLight's average / $69 per lead / and not the real numbers" ============
const LeadCanvas: React.FC = () => {
  const t = useT();
  const s69 = sp(t, C0, { damping: 16, stiffness: 240, mass: 0.6 });
  return (
    <LightStage a={C0} b={LEAD_END}>
      {/* review 30 Nov: label >= 80 px and below the top 25% band (y 480) */}
      <div style={{ position: "absolute", top: 496, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 84, color: "#141414", letterSpacing: -1.8,
        opacity: t < at("SearchLight's") - 0.03 ? 0 : 1 }}>
        <span style={land(t, at("SearchLight's") - 0.03)}>SearchLight's average</span>
      </div>
      <div style={{ position: "absolute", top: 616, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK,
        transform: `translateY(${40 * (1 - s69)}px) scale(${0.92 + 0.08 * s69})` }}>
        <div style={{ fontWeight: 900, fontSize: 420, letterSpacing: -21, lineHeight: 0.95 }}>$69</div>
        <div style={{ fontWeight: 800, fontSize: 96, letterSpacing: -2, marginTop: 6 }}>per lead</div>
      </div>
      <Kinetic W={WORDS} from={idx("not")} to={idx("numbers.")} size={120} mark={["real", "numbers"]} hideUnspoken
        style={{ position: "absolute", top: 1230, left: 70, right: 70 }} />
    </LightStage>
  );
};

// ============ S2 math: dark gold explainer (M8I). Phase A: 20 leads, 9 turn gold. Phase B (hard cut): the equation ============
const ORDER = [0, 6, 2, 13, 8, 19, 11, 4, 16]; // the 9 booked leads (45% of 20), spread over the grid
const DarkMath: React.FC = () => {
  const t = useT();
  const a = C1;
  const tClose = at("close"), t45 = at("45%");
  const tSo = at("So", idx("leads.")) - 0.03; // hard cut to phase B
  const tDiv = at("divided") - 0.03, tQ = at("0.45%") - 0.03;
  const tIs = at("is", idx("0.45%")) - 0.03, tAb = at("about") - 0.03, t155 = at("$155,") - 0.03;
  const line = lerp(t, tIs, tIs + 0.35, 0, 1);
  const g155 = sp(t, t155, { damping: 12, stiffness: 200, mass: 0.7 });
  // the polaroid stays through both phases (same element and props, so the hard cut to phase B does not re-animate it)
  // no entry animation (review 30 Nov: no blank first frames): the polaroid is there from the cut
  const pip = null; // 7 Dec review: the small "Nick" polaroid sticker is gone
  if (t < tSo) {
    return (
      <DarkStage a={C1} b={C3}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 132px)", gap: 30 }}>
            {Array.from({ length: 20 }).map((_, i) => {
              const s = sp(t, a + 0.12 + i * 0.035, { damping: 16, stiffness: 260, mass: 0.5 });
              const bi = ORDER.indexOf(i);
              const lit = bi >= 0 ? sp(t, tClose + bi * 0.05, { damping: 12, stiffness: 300, mass: 0.5 }) : 0;
              return (
                <div key={i} style={{ opacity: bi < 0 && t > tClose ? 0.45 : 1, // all 20 present on the first frame (review 30 Nov), they pop in scale
                  transform: `scale(${(0.6 + 0.4 * s) * (1 + 0.12 * Math.sin(Math.min(1, lit) * Math.PI))})` }}>
                  <PersonIcon size={132} color={lit > 0.5 ? GOLD : "rgba(255,61,139,.5)"} fill={lit > 0.5 ? GOLD : "none"} glow={lit > 0.5 ? 18 : 0} stroke={2.6} />
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40, display: "flex", alignItems: "baseline", gap: 28, fontFamily: FONT, color: GOLD, textShadow: "0 0 40px rgba(255,61,139,.6)" }}>
            <span style={{ ...land(t, t45 - 0.03), fontSize: 250, fontWeight: 700, lineHeight: 0.9 }}>~45%</span>
            <span style={{ ...land(t, t45 + 0.12), fontSize: 90, fontWeight: 700, color: "rgba(255,255,255,.85)" }}>closed</span>
          </div>
        </div>
        {pip}
      </DarkStage>
    );
  }
  return (
    <DarkStage a={C1} b={C3} z1={1.14} origin="50% 20%">{/* 7 Dec re-review: stronger push from above the equation so it visibly moves */}
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: "white" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 30, fontWeight: 900, fontSize: 160, letterSpacing: -7, lineHeight: 1 }}>
          {/* "$69" is on screen from the hard cut (review 30 Nov: the equation opened on the polaroid alone); "~45%" (review) */}
          <span style={land(t, tSo)}>$69</span>
          <span style={{ ...land(t, tDiv), color: GOLD, fontSize: 130 }}>÷</span>
          <span style={land(t, tQ)}>~45%</span>
        </div>
        <div style={{ margin: "40px auto 0", height: 8, borderRadius: 4, background: GOLD, boxShadow: "0 0 24px rgba(255,61,139,.7)", width: 860 * line }} />
        <div style={{ marginTop: 30, display: "flex", justifyContent: "center", alignItems: "center", gap: 34 }}>
          <span style={{ ...land(t, tAb), fontWeight: 900, fontSize: 170, color: "rgba(255,255,255,.85)" }}>≈</span>
          <span style={{ fontWeight: 900, fontSize: 330, letterSpacing: -16, lineHeight: 0.95, color: GOLD, textShadow: `0 0 ${60 * g155}px rgba(255,61,139,.7)`,
            ...land(t, t155, { damping: 12, stiffness: 200, mass: 0.7 }) }}>$155</span>
        </div>
        <div><span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 76, letterSpacing: -1.5, color: "white", ...land(t, t155 + 0.25) }}>per booked job</span></div>{/* 7 Dec: Urbanist (was handwritten), sized to clear the polaroid */}
      </div>
      {pip}
    </DarkStage>
  );
};

// ============ S3 b-roll (N21): closed toolbox, "$155 before you even touch a wrench" ============
const Broll: React.FC = () => {
  const t = useT();
  const tB = at("before") - 0.03, tT = at("touch") - 0.03;
  return (
    <BrollStill a={C3} b={C4} src="img31/r9/toolbox.jpg" from={1.0} to={1.16} origin="50% 75%">{/* 7 Dec review: stronger push (was 1.08), no still frames */}
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 210, letterSpacing: -10,
        color: GOLD, textShadow: "0 0 50px rgba(255,61,139,.5)" }}>$155</div>
      <div style={{ position: "absolute", top: 510, left: 60, right: 60, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, letterSpacing: -3, lineHeight: 1.08, color: "white" }}>
        <span style={land(t, tB)}>before you</span>{" "}<span style={{ ...land(t, tT), color: GOLD }}>touch a wrench</span>
      </div>
    </BrollStill>
  );
};

// ============ S4 "these ads": light canvas with the Google Local Services ad unit (real-UI replica) ============
const AdsCanvas: React.FC = () => {
  const t = useT();
  const card = sp(t, C5, { damping: 18, stiffness: 220, mass: 0.6 }); // from the cut, opaque (review 30 Nov)
  return (
    <LightStage a={C5} b={S77}>
      <Kinetic W={WORDS} from={idx("Plumbers")} to={idx("ads")} size={100} mark={["ads"]} style={{ position: "absolute", top: 200, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 470, left: 110, transform: `translateY(${50 * (1 - card)}px)` }}>
        <LsaCardBrand w={860} photo="img31/r9/plumber.jpg" name="Rapid Flow Plumbing" />
      </div>
      <Kinetic W={WORDS} from={idx("last")} to={idx("October")} size={110} hideUnspoken style={{ position: "absolute", top: 1240, left: 60, right: 60 }} />
    </LightStage>
  );
};

// ============ S5 the 7.7% moment: dark gold, one giant number + his words (M8I + De number punch) ============
const SevenSeven: React.FC = () => {
  const t = useT();
  const s = sp(t, S77, { damping: 11, stiffness: 190, mass: 0.7 }); // lands from the cut, opaque on its first frame (review 30 Nov)
  return (
    <DarkStage a={S77} b={CMP}>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 380, letterSpacing: -20, lineHeight: 1,
        color: GOLD, textShadow: `0 0 ${80 * s}px rgba(255,61,139,.65)`, transform: `scale(${0.7 + 0.3 * s})` }}>
        +7.7%
      </div>
      {/* 7 Dec review: "per lead" removed (he doesn't say it) */}
      <Kinetic W={WORDS} from={idx("more")} to={idx("year.")} size={120} dark gold={["this", "year"]} weight={900} faint={0.2}
        style={{ position: "absolute", top: 1090, left: 60, right: 60 }} />
    </DarkStage>
  );
};

// ============ S6 compare: "$155 per booked job" (ads) as big type, then Google results where YOUR business climbs ============
const RESULTS = [
  { name: "Main Street Plumbing" },
  { name: "Citywide Plumbers" },
  { name: "Your Plumbing Co.", you: true },
];
const Compare: React.FC = () => {
  const t = useT();
  const s155 = sp(t, CMP, { damping: 16, stiffness: 240, mass: 0.6 });
  const tPer = at("per", idx("track")) - 0.03;
  // review 30 Nov: "Your Plumbing Co." at #1 for >= 1.2 s, so the climb starts on "get (from ranking higher)", and
  // "vs ranking on Google" lands with the card on "compare" (it held 1.2 s from "ranking")
  const tCard = at("compare") - 0.03, tHi = at("get", idx("compare")) - 0.03;
  const card = sp(t, tCard, { damping: 18, stiffness: 240, mass: 0.6 });
  // climb without overlap: the others step down one row together while the winner fades out of row 3,
  // then the winner fades in at row 1 (no row ever slides across another)
  const down = lerp(t, tHi, tHi + 0.3, 0, 1, easeInOut);
  const out = lerp(t, tHi, tHi + 0.1, 1, 0);
  const inn = lerp(t, tHi + 0.25, tHi + 0.4, 0, 1);
  const ROW = 132;
  const GOLD_DARK = "#E0206F"; // darker PK pink for text on the light canvas (Nick 30 Nov accent)
  return (
    <LightStage a={CMP} b={C7} breathe={0.04}>
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK }}>
        <div style={{ fontWeight: 900, fontSize: 260, letterSpacing: -13, lineHeight: 0.95, transform: `translateY(${30 * (1 - s155)}px) scale(${0.92 + 0.08 * s155})` }}>$155</div>
        <div style={{ fontWeight: 800, fontSize: 84, letterSpacing: -2, marginTop: 4, lineHeight: 1.1, opacity: t < tPer ? 0 : 1 }}>
          <span style={land(t, tPer)}>per booked job</span><br /><span style={{ ...land(t, tPer + 0.25), color: "#141414", fontWeight: 600 }}>from ads</span>
        </div>
        <div style={{ marginTop: 34, fontWeight: 800, fontSize: 80, letterSpacing: -2, lineHeight: 1.1 }}>
          <span style={land(t, tCard)}><span style={{ color: GOLD_DARK }}>vs</span> ranking on Google</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 890, left: 140, width: 800, background: "white", borderRadius: 34, boxShadow: "0 30px 70px rgba(30,30,60,.14)",
        overflow: "hidden", fontFamily: GFONT, transform: `translateY(${50 * (1 - card)}px)`, opacity: t < tCard ? 0 : 1 }}>
        <div style={{ margin: 30, height: 92, borderRadius: 46, background: "#F1F3F4", display: "flex", alignItems: "center", gap: 22, padding: "0 34px", fontSize: 44, color: "#202124" }}>
          <svg width={40} height={40} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} fill="none" stroke="#5f6368" strokeWidth={2.4} /><path d="M15 15l5 5" stroke="#5f6368" strokeWidth={2.4} strokeLinecap="round" /></svg>
          plumber near me
        </div>
        <div style={{ position: "relative", height: ROW * 3 + 10 }}>
          {RESULTS.map((r, i) => {
            const yy = r.you ? (t < tHi + 0.25 ? 2 : 0) : i + down;
            const op = r.you ? (t < tHi + 0.25 ? out : inn) : 1;
            return (
              <div key={i} style={{ position: "absolute", left: 30, right: 30, top: yy * ROW, height: ROW - 16, borderRadius: 22, padding: "0 24px", boxSizing: "border-box",
                display: "flex", alignItems: "center", gap: 22, background: r.you ? "#FFE9F2" : "transparent", border: r.you ? `3px solid ${MARKER}` : "none", opacity: op }}>
                <div style={{ width: 64, height: 64, borderRadius: 32, background: r.you ? INK : "#E8EAED", color: r.you ? MARKER : "#5f6368", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 34, fontWeight: 500, flex: "none" }}>{r.name[0]}</div>
                <div style={{ color: r.you ? "#1a0dab" : "#1a0dab", fontSize: 54, whiteSpace: "nowrap" }}>{r.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </LightStage>
  );
};

// ============ framed shots: turn / claim / payoff (light canvas + kinetic words above + his video in a frame) ============
const Framed: React.FC<{ a: number; b: number; k: keyof typeof FRAMED; from: number; to: number; size: number; mark: string[] }> = ({ a, b, k, from, to, size, mark }) => {
  const f: { face: { x: number; eyes: number }; z: number; w?: number } = FRAMED[k];
  return (
  <LightStage a={a} b={b} breathe={0.04}>
    <Kinetic W={WORDS} from={from} to={to} size={size} mark={mark} faint={0.14} style={{ position: "absolute", top: 190, left: 60, right: 60 }} />
    <FramedCam src={CAM} a={a} b={b} face={f.face} z={f.z} w={f.w} top={510} solid />
  </LightStage>
  );
};

export const LeadCost: React.FC = () => {
  const t = useT();
  void interpolate; void clamp; void easeOut; void AbsoluteFill;
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C0} b={LEAD_END}><LeadCanvas /></Scene>
      <Scene a={LEAD_END} b={C1}><Framed a={LEAD_END} b={C1} k="turn" from={idx("So")} to={idx("math.")} size={100} mark={["math"]} /></Scene>
      <Scene a={C1} b={C3}><DarkMath /></Scene>
      <Scene a={C3} b={C4}><Broll /></Scene>{/* hard cut into the still (review 30 Nov: no flash dip) */}
      <Scene a={C4} b={C5}><Framed a={C4} b={C5} k="claim" from={idx("And", idx("wrench."))} to={idx("up.")} size={88} mark={["only", "up"]} /></Scene>
      <Scene a={C5} b={S77}><AdsCanvas /></Scene>
      <Scene a={S77} b={CMP}><SevenSeven /></Scene>
      <Scene a={CMP} b={C7}><Compare /></Scene>
      <Scene a={C7} b={END}><Framed a={C7} b={END} k="payoff" from={idx("where")} to={idx("organic.")} size={96} mark={["completely", "organic"]} /></Scene>
      <Caps W={WORDS} chunks={CHUNKS} y={CAP_Y} hide={[[C0, 999]]} size={58} />{/* 7 Dec review: captions 58 px (was 62) */}
      <Audio src={staticFile("e31/r9/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/m9" />
    </AbsoluteFill>
  );
};

// exported for the plan/reading-time checker
