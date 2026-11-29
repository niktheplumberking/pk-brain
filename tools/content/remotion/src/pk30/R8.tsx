// Batch 1 reel #8 - Piper audit (camera = landscape phone clip, screen = silent OBS recording on the same clock, offset 0
// measured from his name highlights). Cut: precise_cut.py --align --scr (11 segments; one join moved by hand so "B" is
// whole), end held 0.5 s. Voice unprocessed (gain/limit after render), no grade. Browser chrome (page y < 140) never shown.
// Modes: split (site card on top, him below) while the site is the proof; face (9:16 crop) for his points, with designed
// cards: empty team portraits, a front-door peephole, the fixed Meet Our Team section, "real plumbers".
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./r8_words";
import { CHARCOAL, Captions, FONT, FPS, Move, PINK, buildChunks, clamp, track, useT } from "../pk29/lib29";
import { CameraIcon, Card, Peephole, Person, useIn } from "./compB";

export const R8_SECONDS = 1091 / FPS; // 36.367
const CUTF = [154, 202, 285, 364, 470, 598, 678, 764, 809, 923];
const C = CUTF.map((f) => f / FPS);
const at = (i: number) => WORDS[i].s;
type Mode = "split" | "face";
const MODES: [number, Mode][] = [[0, "split"], [C[2], "face"], [C[3], "split"], [C[4], "face"], [C[6], "split"], [C[7], "face"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// ---- site card. Page coords = native 2560x1440; shown from y 140 (no browser chrome).
const CARD = { x: 30, y: 150, w: 1020, h: 498 };
const S0 = CARD.w / 2560;
const PAGE = { x0: 0, x1: 2560, y0: 140, y1: 1440 };
const C0 = { X: 1280, Y: 790 };
const SCR: Move[] = [
  { t: 0, z: 1.0, x: C0.X, y: C0.Y, d: 0 },
  { t: 1.95, z: 1.85, x: 1000, y: 1060, d: 0.8 }, // after his scroll (0.97-1.27): "zero photos of the owners or the crew" -> Meet the Team
  { t: C[0], z: 2.3, x: 900, y: 1010, d: 0 }, // cut: "our buddy James B."
  { t: C[1], z: 2.3, x: 900, y: 1150, d: 0 }, // cut: "James B. Jr."
  { t: 8.25, z: 2.3, x: 900, y: 1285, d: 0.45 }, // "Austin B." (lands 8.70)
  { t: C[3], z: 1.0, x: C0.X, y: C0.Y, d: 0 }, // "throughout the whole website": his real scroll, no zoom during it
  { t: 14.45, z: 1.7, x: 1000, y: 1060, d: 0.65 }, // after his scroll back down (14.07-14.27): the faceless Meet the Team
  { t: C[5], z: 1.0, x: C0.X, y: C0.Y, d: 0 },
  { t: 23.3, z: 1.6, x: 1000, y: 1120, d: 0.7 }, // "bold names like this" (his selection at 24.4)
];
const scrAt = (t: number) => {
  const v = track(SCR, t);
  const hw = 2560 / 2 / v.z, hh = 1300 / 2 / v.z;
  return { z: v.z, X: Math.max(PAGE.x0 + hw, Math.min(PAGE.x1 - hw, v.x)), Y: Math.max(PAGE.y0 + hh, Math.min(PAGE.y1 - hh, v.y)) };
};

// ---- face camera (2560x1440 landscape proxy). Face mode: 9:16 crop, K = 1920/1440 * z, focus (x, y) in source px.
const FACE: Move[] = [
  { t: 0, z: 1.0, x: 1270, y: 720, d: 0 },
  { t: C[2], z: 1.12, x: 1270, y: 660, d: 0 }, // cut in: team card below
  { t: C[4], z: 1.0, x: 1270, y: 720, d: 0 },
  { t: 15.8, z: 1.12, x: 1270, y: 650, d: 0.8 }, // "homeowners want to actually see" (lands 16.6)
  { t: C[5], z: 1.2, x: 1270, y: 620, d: 0 }, // cut: punch "and who's gonna help them"
  { t: C[7], z: 1.08, x: 1270, y: 680, d: 0 },
  { t: C[8], z: 1.16, x: 1270, y: 650, d: 0 },
  { t: C[9], z: 1.0, x: 1270, y: 720, d: 0 },
  { t: 31.0, z: 1.1, x: 1270, y: 670, d: 0.9 }, // closer (lands 31.9, before the pill at 32.3)
  { t: 33.8, z: 1.22, x: 1270, y: 620, d: 2.3 }, // slow push to the natural end
];
const faceAt = (t: number) => {
  const v = track(FACE, t);
  const K = (1920 / 1440) * v.z;
  return { K, x: Math.max(540 / K, Math.min(2560 - 540 / K, v.x)), y: Math.max(960 / K, Math.min(1440 - 960 / K, v.y)) };
};
const faceToComp = (t: number, X: number, Y: number) => { const f = faceAt(t); return { x: 540 + (X - f.x) * f.K, y: 960 + (Y - f.y) * f.K }; };

const SPEC = [
  "This plumbing *company", "right *here", "shows *exactly *zero *photos", "of the *owners", "or the *crew.",
  "We've got our *buddy", "*James *B.,", "we've got", "*James *B. *Jr.,", "and we've got", "*Austin *B.,", "and this all seems like", "a nice *family *business,",
  "but there is *not a *single *photo", "throughout the *whole *website.", "Look *plumbers,", "*homeowners", "want to actually *see", "who's the one",
  "coming through their *door", "and who's gonna *help them", "with their *plumbing *issues.", "So what you can actually do", "*instead of having",
  "*bold *names like this,", "next time you're", "on a *job *site,", "take a couple", "of *photos", "and use those", "under the *Meet *Our *Team *section.",
  "I mean, *customers", "usually call", "*real *plumbers,", "but I guess", "that is *simply", "the *point,", "*right?",
];
const CHUNKS = buildChunks(WORDS, SPEC, C);

const Nick: React.FC = () => {
  const t = useT();
  if (modeAt(t) === "face") {
    const f = faceAt(t);
    return (
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - f.x * f.K}px, ${960 - f.y * f.K}px) scale(${f.K})` }}>
        <OffthreadVideo src={staticFile("e30/r8/cam.mp4")} muted style={{ width: 2560, height: 1440 }} />
      </AbsoluteFill>
    );
  }
  const K = 1120 / 1440; // split: full camera height under the site card, face centred, held still (the card moves)
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - 1270 * K}px, 800px) scale(${K})` }}>
      <OffthreadVideo src={staticFile("e30/r8/cam.mp4")} muted style={{ width: 2560, height: 1440 }} />
    </AbsoluteFill>
  );
};

const Screen: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "split") return null;
  const { z, X, Y } = scrAt(t);
  const k = z * S0;
  return (
    <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.45)", background: "white" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, transformOrigin: "0 0", transform: `translate(${CARD.w / 2 - X * k}px, ${CARD.h / 2 - Y * k}px) scale(${k})` }}>
        <OffthreadVideo src={staticFile("e30/r8/scr.mp4")} muted style={{ width: 2560, height: 1440 }} />
      </div>
    </div>
  );
};

// face 9.5-12.13: the three names as empty portraits; "family business" label
const TEAM = ["James B.", "James B. Jr.", "Austin B."];
const TeamCard: React.FC = () => {
  const a = C[2] + 0.05, b = C[3];
  const ins = TEAM.map((_, i) => useIn(a + 0.1 + i * 0.12));
  const fam = useIn(at(37) - 0.05);
  const t = useT();
  return (
    <Card a={a} b={b} x={90} y={1290} w={900} from="down" pad={26}>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {TEAM.map((n, i) => (
          <div key={n} style={{ textAlign: "center", opacity: ins[i], transform: `translateY(${16 * (1 - ins[i])}px)` }}>
            <div style={{ width: 150, height: 150, borderRadius: 999, border: "4px dashed rgba(20,20,20,.22)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", margin: "0 auto" }}>
              <Person size={130} />
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, marginTop: 10 }}>{n}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: PINK, marginTop: 2, letterSpacing: 2 }}>NO PHOTO</div>
          </div>
        ))}
      </div>
      {t >= at(37) - 0.05 ? (
        <div style={{ position: "absolute", left: "50%", top: -34, transform: `translateX(-50%) scale(${0.7 + 0.3 * fam})`, opacity: fam, padding: "10px 26px", borderRadius: 999,
          background: CHARCOAL, color: "white", fontWeight: 900, fontSize: 34, whiteSpace: "nowrap" }}>Family business</div>
      ) : null}
    </Card>
  );
};

// face 25.47-30.77: the fix, built as he says it
const MeetTeamCard: React.FC = () => {
  const a = C[7] + 0.06, b = C[9];
  const t = useT();
  const shot = at(98) - 0.05; // "photos"
  const sec = at(104) - 0.05; // "Meet Our Team"
  const flash = interpolate(t, [shot, shot + 0.12, shot + 0.3], [0, 1, 0], clamp);
  const ins = [0, 1, 2].map((i) => useIn(shot + i * 0.1));
  const ul = useIn(sec);
  return (
    <Card a={a} b={b} x={90} y={1300} w={900} from="down" pad={26}>
      <div style={{ position: "relative", display: "inline-block", fontSize: 40, fontWeight: 900 }}>
        Meet Our Team
        <span style={{ position: "absolute", left: 0, bottom: -6, height: 6, borderRadius: 6, background: PINK, width: `${(t >= sec ? ul : 0) * 100}%` }} />
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
        {[0, 1, 2].map((i) => {
          const on = t >= shot;
          return (
            <div key={i} style={{ flex: 1, height: 170, borderRadius: 22, position: "relative", overflow: "hidden",
              border: on ? "none" : "4px dashed rgba(20,20,20,.2)", background: on ? `linear-gradient(160deg, #2b2b2b, ${CHARCOAL})` : "transparent",
              transform: on ? `scale(${0.9 + 0.1 * ins[i]})` : undefined }}>
              {on ? (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, color: "white", fontFamily: FONT, opacity: ins[i] }}>
                  <CameraIcon size={52} /><span style={{ fontSize: 24, fontWeight: 800, opacity: 0.8 }}>{["Your crew", "On the job", "Your van"][i]}</span>
                </div>
              ) : <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", justifyContent: "center" }}><Person size={120} /></div>}
              <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} />
            </div>
          );
        })}
      </div>
    </Card>
  );
};

// "real plumbers" pill above his head (face, from the cut at 30.77 to the end)
const RealPill: React.FC = () => {
  const t = useT();
  const a = at(113) - 0.05;
  const s = useIn(a);
  if (t < a) return null;
  return (
    <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${-30 * (1 - s)}px) scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 2) }}>
      <div style={{ padding: "16px 36px", borderRadius: 999, background: PINK, color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 56, boxShadow: "0 18px 50px rgba(0,0,0,.3)" }}>Real plumbers</div>
    </div>
  );
};

const PeepholeOnNick: React.FC = () => {
  const t = useT();
  const a = at(61) - 0.05, b = C[5]; // "coming through their door"
  if (t < a || t >= b) return null;
  const c = faceToComp(t, 1270, 560);
  return <Peephole a={a} b={b} cx={c.x} cy={c.y} r={440} />;
};

const CARD_LOW: [number, number][] = [[C[2], C[3]], [C[7], C[9]]];
export const R8: React.FC = () => (
  <AbsoluteFill style={{ background: "#141414" }}>
    <Nick />
    <Screen />
    <PeepholeOnNick />
    <TeamCard />
    <MeetTeamCard />
    <RealPill />
    <Captions WORDS={WORDS} chunks={CHUNKS} layout={(t) => {
      if (modeAt(t) === "split") return { y: 724, mode: "one" };
      if (CARD_LOW.some(([a, b]) => t >= a && t < b)) return { y: 250, mode: "one" };
      return { y: 1480, mode: "two" };
    }} />
    <Audio src={staticFile("e30/r8/voice.wav")} />
  </AbsoluteFill>
);
