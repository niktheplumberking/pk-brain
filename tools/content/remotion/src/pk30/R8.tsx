// Batch 1 reel #8 - Piper audit (camera = landscape phone clip, screen = silent OBS recording on the same clock, offset 0
// measured from his name highlights). Cut: precise_cut.py --align --scr, one join moved by hand so "B" is whole, every
// silence > 0.25 s tightened to 0.2 s (30 Nov review), end held 0.5 s. Voice unprocessed (gain/limit after render), no grade.
// Browser chrome (page y < 140) never shown. His text selections pop a browser extension menu, so while he selects names the
// page is held on a clean frame of the same scroll position and the names are marked in pink by the edit instead.
// Modes: split (site card on top, him below) while the site is the proof; face (9:16 crop) for his points, with designed
// cards in the top band above his hair: empty team portraits, "who?" portrait, a front-door peephole, the Meet Our Team fix.
import React from "react";
import { AbsoluteFill, Audio, Freeze, OffthreadVideo, interpolate, staticFile } from "remotion";
import { WORDS } from "./r8_words";
import { CHARCOAL, Captions, FONT, FPS, Move, PINK, buildChunks, clamp, easeOut, track, useT } from "../pk29/lib29";
import { CameraIcon, Card, Chip, Peephole, Person, useIn } from "./compB";

export const R8_SECONDS = 1079 / FPS; // 35.967
const CUTF = [154, 202, 284, 363, 469, 597, 677, 763, 808, 919, 989, 1001, 1053];
const C = CUTF.map((f) => f / FPS);
const at = (i: number) => WORDS[i].s;
type Mode = "split" | "face";
const MODES: [number, Mode][] = [[0, "split"], [C[2], "face"], [C[3], "split"], [C[4], "face"], [C[6], "split"], [C[7], "face"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// ---- site card (top band: x 70-1010). Page coords = native 2560x1440; shown from y 140 (no browser chrome).
const CARD = { x: 70, y: 150, w: 940, h: 480 };
const S0 = CARD.w / 2560;
const PAGE = { x0: 0, x1: 2560, y0: 140, y1: 1440 };
const P0 = { X: 1280, Y: 790 };
const TEAM_C = { X: 1290, Y: 1160 }; // Meet the Team block, page content centred (content spans x 700-1870)
const SCR: Move[] = [
  { t: 0, z: 1.0, x: P0.X, y: P0.Y, d: 0 },
  { t: 1.85, z: 2.05, x: TEAM_C.X, y: TEAM_C.Y, d: 0.7 }, // after his scroll (0.97-1.27): the Meet the Team block (lands 2.55)
  { t: C[3], z: 1.0, x: P0.X, y: P0.Y, d: 0 }, // "throughout the whole website": his real scroll, no zoom during it
  { t: 14.45, z: 1.7, x: TEAM_C.X, y: 1150, d: 0.65 }, // after his scroll back down: the faceless Meet the Team
  { t: C[6], z: 1.0, x: P0.X, y: P0.Y, d: 0 },
  { t: 23.3, z: 1.6, x: TEAM_C.X, y: 1140, d: 0.7 }, // "instead of having bold names" (lands 24.0, names marked at 24.36)
];
const scrAt = (t: number) => {
  const v = track(SCR, t);
  const hw = 2560 / 2 / v.z, hh = (2560 * CARD.h / CARD.w) / 2 / v.z;
  return { z: v.z, X: Math.max(PAGE.x0 + hw, Math.min(PAGE.x1 - hw, v.x)), Y: Math.max(PAGE.y0 + hh, Math.min(PAGE.y1 - hh, v.y)) };
};
// page held on a clean frame (no selection, no extension menu) while he selects text
const HOLD: [number, number, number][] = [[2.7, C[2], 75], [23.55, C[7], 706]];

// page-space marks (native px of the page): his selections, redrawn by the edit
type Mark = { a: number; b: number; x0: number; y0: number; x1: number; y1: number; outline?: boolean };
const NAME = { james: [700, 990, 773, 1018], jr: [700, 1130, 810, 1158], austin: [700, 1269, 787, 1297] };
const HEAD = { james: [700, 990, 1000, 1018], jr: [700, 1130, 952, 1158], austin: [700, 1269, 1105, 1297] };
const mk = (a: number, b: number, r: number[], outline?: boolean): Mark => ({ a, b, x0: r[0], y0: r[1], x1: r[2], y1: r[3], outline });
const MARKS: Mark[] = [
  mk(at(7) - 0.04, C[0], [680, 925, 1890, 1395], true), // "zero photos": the whole team block
  mk(at(11) - 0.04, C[0], HEAD.james), // "the owners"
  mk(at(14) - 0.04, C[0], HEAD.jr), mk(at(14) + 0.08, C[0], HEAD.austin), // "or the crew"
  mk(at(19) - 0.04, C[2], NAME.james), mk(at(23) - 0.04, C[2], NAME.jr), mk(at(29) - 0.04, C[2], NAME.austin), // the names as he says them
  mk(at(83) - 0.04, C[7], NAME.james), mk(at(83) + 0.06, C[7], NAME.jr), mk(at(83) + 0.12, C[7], NAME.austin), // "bold names like this"
];
const MarkEl: React.FC<{ m: Mark }> = ({ m }) => {
  const t = useT();
  if (t < m.a || t >= m.b) return null;
  const p = interpolate(t, [m.a, m.a + 5 / FPS], [0, 1], { ...clamp, easing: easeOut });
  const pad = 8;
  return (
    <div style={{ position: "absolute", left: m.x0 - pad, top: m.y0 - pad, width: (m.x1 - m.x0 + 2 * pad) * (m.outline ? 1 : p), height: m.y1 - m.y0 + 2 * pad,
      borderRadius: 12, background: m.outline ? "transparent" : "rgba(255,61,139,.28)", border: `${m.outline ? 6 : 4}px ${m.outline ? "dashed" : "solid"} ${PINK}`,
      opacity: m.outline ? p : 1, boxSizing: "border-box" }} />
  );
};

// ---- face camera (2560x1440 landscape proxy). Face mode: 9:16 crop, K = 1920/1440 * z, focus (x, y) in source px.
// His hair top is at source y 310, chin at 980: with z <= 1.1 and y >= 715 the hair stays below comp y 350 (cards above)
// and the chin above comp y 1370 (captions below).
const FACE: Move[] = [
  { t: 0, z: 1.0, x: 1300, y: 740, d: 0 },
  { t: C[2], z: 1.0, x: 1300, y: 740, d: 0 }, // team card above his hair
  { t: C[4], z: 1.0, x: 1300, y: 740, d: 0 },
  { t: 15.8, z: 1.1, x: 1300, y: 735, d: 0.8 }, // "homeowners want to actually see" (lands 16.6)
  { t: C[5], z: 1.05, x: 1300, y: 730, d: 0 }, // cut: punch "and who's gonna help them"
  { t: C[7], z: 1.0, x: 1300, y: 740, d: 0 },
  { t: C[8], z: 1.05, x: 1300, y: 735, d: 0 },
  { t: C[9], z: 1.0, x: 1300, y: 740, d: 0 },
  { t: 31.0, z: 1.08, x: 1300, y: 725, d: 0.9 }, // closer (lands 31.9, before the pill at 32.18)
  { t: C[10], z: 1.12, x: 1300, y: 735, d: 0 },
  { t: C[11], z: 1.04, x: 1300, y: 735, d: 0 },
  { t: C[12], z: 1.1, x: 1300, y: 735, d: 0 },
];
const faceAt = (t: number) => {
  const v = track(FACE, t);
  const K = (1920 / 1440) * v.z;
  return { K, x: Math.max(540 / K, Math.min(2560 - 540 / K, v.x)), y: Math.max(960 / K, Math.min(1440 - 960 / K, v.y)) };
};
const faceToComp = (t: number, X: number, Y: number) => { const f = faceAt(t); return { x: 540 + (X - f.x) * f.K, y: 960 + (Y - f.y) * f.K }; };
// split: him under the site card, face centred, punched at the jump cuts
const SPLITK: [number, number][] = [[0, 0.778], [C[0], 0.86], [C[1], 0.81], [C[3], 0.778], [C[6], 0.778]];
const splitK = (t: number) => { let k = 0.778; for (const [a, v] of SPLITK) if (t >= a) k = v; return k; };

const SPEC = [
  "This plumbing *company", "right *here", "shows *exactly", "*zero *photos", "of the *owners", "or the *crew.",
  "We've got our *buddy", "*James *B.,", "we've got", "*James *B. *Jr.,", "and we've got", "*Austin *B.,", "and this all seems like", "a nice *family", "*business,",
  "but there is *not", "a *single *photo", "throughout the", "*whole *website.", "Look *plumbers,", "*homeowners", "want to actually *see", "who's the one",
  "coming through their *door", "and who's gonna *help them", "with their *plumbing", "*issues.", "So what you can", "actually do", "*instead of having",
  "*bold *names like this,", "next time you're", "on a *job *site,", "take a couple", "of *photos", "and use those", "under the *Meet *Our", "*Team section.",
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
  const K = splitK(t);
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${540 - 1300 * K}px, ${1298 - 640 * K}px) scale(${K})` }}>
      <OffthreadVideo src={staticFile("e30/r8/cam.mp4")} muted style={{ width: 2560, height: 1440 }} />
    </AbsoluteFill>
  );
};

const Screen: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "split") return null;
  const { z, X, Y } = scrAt(t);
  const k = z * S0;
  const hold = HOLD.find(([a, b]) => t >= a && t < b);
  const vid = <OffthreadVideo src={staticFile("e30/r8/scr.mp4")} muted style={{ width: 2560, height: 1440 }} />;
  return (
    <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.45)", background: "white" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, transformOrigin: "0 0", transform: `translate(${CARD.w / 2 - X * k}px, ${CARD.h / 2 - Y * k}px) scale(${k})` }}>
        {hold ? <Freeze frame={hold[2]}>{vid}</Freeze> : vid}
        {MARKS.map((m, i) => <MarkEl key={i} m={m} />)}
      </div>
    </div>
  );
};

// "zero photos" chip in the card's empty top-right corner
const ZeroChip: React.FC = () => {
  const t = useT();
  const a = at(7) - 0.04;
  if (t < a || t >= C[0]) return null;
  return <div style={{ position: "absolute", top: CARD.y - 92, right: 1080 - CARD.x - CARD.w + 10 }}>{/* above the page card: touches nothing */}<Chip a={a + 0.02} size={44}>0 photos</Chip></div>;
};

// face 9.47-12.1: the three names as empty portraits; "family business" label
const TEAM = ["James B.", "James B. Jr.", "Austin B."];
const TeamCard: React.FC = () => {
  const a = C[2] + 0.05, b = C[3];
  const ins = TEAM.map((_, i) => useIn(a + 0.1 + i * 0.12));
  const fam = useIn(at(37) - 0.05);
  const t = useT();
  return (
    <Card a={a} b={b} x={110} y={70} w={860} pad={20}>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {TEAM.map((n, i) => (
          <div key={n} style={{ textAlign: "center", opacity: ins[i], transform: `translateY(${16 * (1 - ins[i])}px)` }}>
            <div style={{ width: 120, height: 120, borderRadius: 999, border: "4px dashed rgba(20,20,20,.22)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", margin: "0 auto" }}>
              <Person size={104} />
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 8 }}>{n}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: PINK, marginTop: 2, letterSpacing: 2 }}>NO PHOTO</div>
          </div>
        ))}
      </div>
      {t >= at(37) - 0.05 ? (
        <div style={{ marginTop: 12, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `scale(${0.7 + 0.3 * fam})`, opacity: fam, padding: "6px 24px", borderRadius: 999, background: CHARCOAL, color: "white", fontWeight: 900, fontSize: 30, whiteSpace: "nowrap" }}>Family business</div>
        </div>
      ) : null}
    </Card>
  );
};

// "who's the one coming through their door" / "who's gonna help them": an empty portrait with a question mark
const WhoCard: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const q = useIn(a + 0.12);
  return (
    <Card a={a} b={b} x={400} y={64} w={280} pad={18}>
      <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto", borderRadius: 999, border: "4px dashed rgba(20,20,20,.22)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
        <Person size={146} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 96, fontWeight: 900, color: PINK, fontFamily: FONT,
          transform: `scale(${0.5 + 0.5 * q})`, opacity: q }}>?</div>
      </div>
    </Card>
  );
};

// face 25.43-30.63: the fix, built as he says it (job site -> photos -> under Meet Our Team)
const MeetTeamCard: React.FC = () => {
  const a = C[7] + 0.06, b = C[9];
  const t = useT();
  const jobT = at(92) - 0.04; // "job site"
  const shot = at(98) - 0.05; // "photos"
  const sec = at(104) - 0.05; // "Meet Our Team"
  const flash = interpolate(t, [shot, shot + 0.12, shot + 0.3], [0, 1, 0], clamp);
  const ins = [0, 1, 2].map((i) => useIn(shot + i * 0.1));
  const ul = useIn(sec);
  return (
    <Card a={a} b={b} x={110} y={70} w={860} pad={22}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        <div style={{ position: "relative", display: "inline-block", fontSize: 40, fontWeight: 900 }}>
          Meet Our Team
          <span style={{ position: "absolute", left: 0, bottom: -6, height: 6, borderRadius: 6, background: PINK, width: `${(t >= sec ? ul : 0) * 100}%` }} />
        </div>
        {t >= jobT ? <Chip a={jobT} size={34}>job site</Chip> : null}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
        {[0, 1, 2].map((i) => {
          const on = t >= shot;
          return (
            <div key={i} style={{ flex: 1, height: 150, borderRadius: 20, position: "relative", overflow: "hidden",
              border: on ? "none" : "4px dashed rgba(20,20,20,.2)", background: on ? `linear-gradient(160deg, #2b2b2b, ${CHARCOAL})` : "transparent",
              transform: on ? `scale(${0.9 + 0.1 * ins[i]})` : undefined }}>
              {on ? (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: ins[i] }}><CameraIcon size={60} /></div>
              ) : <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", justifyContent: "center" }}><Person size={110} /></div>}
              <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} />
            </div>
          );
        })}
      </div>
    </Card>
  );
};

// "real plumbers" pill above his head (face, to the end)
const RealPill: React.FC = () => {
  const t = useT();
  const a = at(113) - 0.05;
  const s = useIn(a);
  if (t < a) return null;
  return (
    <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${-30 * (1 - s)}px) scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 2) }}>
      <div style={{ padding: "16px 36px", borderRadius: 999, background: PINK, color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 56, boxShadow: "0 18px 50px rgba(0,0,0,.3)" }}>Real plumbers</div>
    </div>
  );
};

const PeepholeOnNick: React.FC = () => {
  const t = useT();
  const a = at(61) - 0.05, b = C[5]; // "coming through their door"
  if (t < a || t >= b) return null;
  const c = faceToComp(t, 1310, 640);
  return <Peephole a={a} b={b} cx={c.x} cy={c.y} r={460} />;
};

// face captions: y 1460, lowered to 1500 in the zoomed segments (z 1.08-1.12 brings the chin to ~1341-1351; caption top
// then ~1386, >= 30 px clear, bottom ~1615 above the 15% line). Switches only at cuts.
const capY = (t: number) => ((t >= C[4] && t < C[5]) || (t >= C[9] && t < C[11]) || t >= C[12] ? 1500 : 1460);

// face mode: soft dark patch behind the two-tier captions (white shirt + mic below the chin; same treatment as #10)
const FacePatch: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "face") return null;
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse 640px 260px at 540px ${capY(t)}px, rgba(0,0,0,.55), rgba(0,0,0,0))` }} />;
};

export const R8: React.FC = () => (
  <AbsoluteFill style={{ background: "#141414" }}>
    <Nick />
    <Screen />
    <ZeroChip />
    <TeamCard />
    <WhoCard a={at(57) - 0.05} b={at(61) - 0.1} />
    <PeepholeOnNick />
    <WhoCard a={at(66) - 0.05} b={at(73) - 0.05} />
    <MeetTeamCard />
    <RealPill />
    <FacePatch />
    <Captions WORDS={WORDS} chunks={CHUNKS} layout={(t) => (modeAt(t) === "split" ? { y: 724, mode: "one" } : { y: capY(t), mode: "two" })} />
    <Audio src={staticFile("e30/r8/voice.wav")} />
  </AbsoluteFill>
);
