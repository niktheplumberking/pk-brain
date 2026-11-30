// Batch 1 reel #3 "40-day challenge: honest scoreboard" (build in public). Cut: precise_cut.py --align on a condensed
// window proxy (8 takes, last take of each line; walk-in kept as the hook move; end held 0.5 s). Camera = 1.5x proxy
// (1620x2880) so the 1.6-2.0x framing stays sharp. Voice unprocessed (loudness.sh after render). No grade.
// Numbers on screen are only the ones he says (600+ cold calls, 4 meetings, 1 no-show, restricted "a couple of times").
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WORDS } from "./r3_words";
import { CANVAS, CHARCOAL, CanvasCut, Captions, FONT, FPS, Move, PINK, buildChunks, focusTransform, sp, track, useT } from "../pk29/lib29";
import { BehindText, CamLayer, ListRow, LowerThird, Panel, Sticker, inStyle, io } from "./compA";

export const R3_SECONDS = 1183 / FPS; // 39.433
// v2 (reviewer 30 Nov): three silences > 0.25 s tightened (2 + 3 + 3 frames, -46 dB gate), adding two jump cuts (J1, J2)
const CUTS = [63, 89, 222, 290, 390, 473, 510, 590, 651, 818, 867, 976, 1109].map((f) => f / FPS);
const J1 = 256 / FPS, J2 = 773 / FPS; // "like | it's going" (punch), "website | completely" (inside the canvas)
const ALL_CUTS = [...CUTS, J1, J2].sort((a, b) => a - b);
const C = (i: number) => CUTS[i];
const at = (w: string, from = 0) => WORDS[WORDS.findIndex((x, k) => k >= from && x.w === w)].s;
const idx = (w: string, from = 0) => WORDS.findIndex((x, k) => k >= from && x.w === w);

// camera: point (x, y) of the 1080x1920 frame at the centre, zoom z. Face sits at x 460-490, y 750-880.
const CAM: Move[] = [
  { t: 0, z: 1.78, x: 470, y: 900, d: 0 },
  { t: 0, z: 1.6, x: 470, y: 950, d: 0.4, e: "out" }, // frame 1 eases out, lands before the "5" pops (0.44)
  { t: C(0), z: 1.76, x: 470, y: 900, d: 0 }, // jump cut punch
  { t: C(1), z: 1.6, x: 470, y: 950, d: 0 },
  { t: C(2), z: 1.75, x: 470, y: 930, d: 0 },
  { t: 7.52, z: 1.92, x: 470, y: 900, d: 0.8 }, // "pretend ... going the best": slow push (no graphic moves 7.3-9.7)
  { t: J1, z: 1.8, x: 470, y: 920, d: 0 }, // jump-cut punch
  { t: C(3), z: 1.6, x: 470, y: 960, d: 0 }, // stats
  { t: C(3) + 0.2, z: 1.52, x: 470, y: 960, d: 1.2, e: "inout" }, // gentle pull-out "So far ... a little over", done ~0.7 s before the board lands
  { t: C(4), z: 1.72, x: 470, y: 940, d: 0 },
  { t: C(5), z: 1.6, x: 470, y: 960, d: 0 },
  { t: C(6), z: 1.72, x: 470, y: 940, d: 0 },
  { t: 17.8, z: 1.62, x: 470, y: 950, d: 1.2, e: "inout" }, // gentle pull-out after the last row has landed (17.42 + settle), ends 19.0
  { t: C(7), z: 1.85, x: 470, y: 900, d: 0 }, // "But one thing"
  { t: 20.083, z: 2.02, x: 470, y: 880, d: 1.0 }, // push on "eventually worked"
  { t: C(8), z: 1.6, x: 470, y: 960, d: 0 },
  { t: C(9), z: 1.78, x: 470, y: 920, d: 0 }, // back from the canvas
  { t: 27.433, z: 1.6, x: 470, y: 950, d: 0.9, e: "out" }, // pull out on "So I guess"
  { t: C(10), z: 1.72, x: 470, y: 930, d: 0 },
  { t: C(11), z: 1.6, x: 470, y: 960, d: 0 },
  { t: 32.733, z: 1.82, x: 470, y: 910, d: 1.2 }, // push on "interested to see"
  { t: C(12), z: 1.66, x: 470, y: 950, d: 0 },
];
const camT = (t: number) => { const v = track(CAM, t); return focusTransform(v.z, v.x, v.y, 540, 960); };

const SPEC = [
  "*Five *plumber", "*clients", "by *December,", "that was my *goal.", "For those who", "don't know,", "hi, my name is *Nick", "and I build",
  "*websites", "for *plumbers", "and I'm not gonna", "*pretend", "like it's going", "the *best.", "So far,", "I've managed to do", "a little over",
  "*600", "*cold *calls,", "I've managed to book", "*four *meetings,", "one was", "*no *show,", "and to make", "things *worse", "I got *restricted",
  "by *Instagram", "couple of times.", "But *one *thing", "*eventually", "*worked for me.", "Both of my", "*hottest *prospects", "actually came in",
  "after I offered", "to *build", "their *website", "*completely", "*free", "of charge.", "So I guess", "here's a *lesson", "to *y'all.",
  "*Show the *work", "and *value *first,", "and the *trust", "will come", "right *after.", "Now if you're", "*interested", "to see how many",
  "*plumbers", "I'm actually", "*able to *help", "by the end", "of *this *year,", "make sure to", "*hit that", "*follow *button", "down *below.",
];
const CHUNKS = buildChunks(WORDS, SPEC, ALL_CUTS);
const CANVAS_W: [number, number] = [at("after") - 0.04, C(9)];

/** Five goal slots (the 5-client goal). Lands in 4 f; slots pop 2 f apart. */
const GoalSlots: React.FC<{ a: number; b: number; y: number; label: string; subs?: [number, string][] }> = ({ a, b, y, label, subs = [] }) => {
  const t = useT();
  const v = io(t, a, b);
  if (!v) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT, ...inStyle(v.s, v.out, -30) }}>
      <div style={{ fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "white", textShadow: "0 2px 10px rgba(0,0,0,.5)", marginBottom: 14 }}>{label}</div>
      <div style={{ display: "flex", gap: 18, padding: "20px 26px", borderRadius: 30, background: "rgba(24,24,22,.86)", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const s = sp(t, a + 0.05 + i * (2 / FPS), { damping: 14, stiffness: 320, mass: 0.5 });
          return (
            <div key={i} style={{ width: 120, height: 120, borderRadius: 24, border: `5px solid ${PINK}`, display: "flex", alignItems: "center", justifyContent: "center",
              transform: `scale(${0.6 + 0.4 * s})`, opacity: Math.min(1, s * 2), color: "rgba(255,255,255,.85)", fontWeight: 900, fontSize: 58 }}>{i + 1}</div>
          );
        })}
      </div>
      {/* his words under the slots, each as he says it (no slot is filled: he gives no number) */}
      {subs.filter(([at0]) => t >= at0).slice(-1).map(([at0, txt]) => <div key={txt} style={{ marginTop: 16, fontWeight: 800, fontSize: 38, color: "white", textShadow: "0 2px 10px rgba(0,0,0,.5)",
        transform: `translateY(${-14 * (1 - sp(t, at0, { damping: 18, stiffness: 300, mass: 0.5 }))}px)` }}>{txt}</div>)}
    </div>
  );
};

/** The honest scoreboard: rows land on the spoken number; the active row is lit. */
const Scoreboard: React.FC = () => {
  const t = useT();
  const r1 = at("600"), r2 = at("four"), r3 = at("no"), r4 = at("restricted");
  const a = r1 - 0.03, b = C(7); // panel and first row land together on "600"; later rows appear only when said (no empty rows)
  const act = t >= r4 ? 4 : t >= r3 ? 3 : t >= r2 ? 2 : 1;
  return (
    <Panel a={a} b={b} x={90} y={96} w={900} pad={30} hard>
      <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 6, color: "rgba(255,255,255,.55)", marginBottom: 6 }}>SO FAR</div>
      <ListRow on={a} active={act === 1} left="Cold calls" right="600+" size={50} />
      {t >= r2 ? <ListRow on={r2} active={act === 2} left="Meetings booked" right="4" size={50} /> : null}
      {t >= r3 ? <ListRow on={r3} active={act === 3} left="No-shows" right="1" size={50} /> : null}
      {t >= r4 ? <ListRow on={r4} active={act === 4} left="Restricted by Instagram" size={50} /> : null}
    </Panel>
  );
};

/** Two hottest prospects: two cards pop 3 f apart on "hottest". */
const Prospects: React.FC = () => {
  const t = useT();
  const a = at("hottest") - 0.03, b = CANVAS_W[0];
  if (t < a || t >= b) return null;
  return (
    <>
      {[0, 1].map((i) => (
        <Panel key={i} a={a + i * (3 / FPS)} b={b} x={i === 0 ? 70 : 560} y={150} w={450} pad={26} hard>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ width: 22, height: 22, borderRadius: 99, background: PINK, boxShadow: `0 0 18px ${PINK}` }} />
            <span style={{ fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "rgba(255,255,255,.6)" }}>HOTTEST PROSPECT</span>
          </div>
        </Panel>
      ))}
    </>
  );
};

/** A website building itself block by block (no real client shown), FREE sticker on "free". */
const SiteBuild: React.FC = () => {
  const t = useT();
  const a = at("build", idx("offered")) - 0.04;
  const blocks = [
    { x: 0, y: 0, w: 1, h: 0.1, c: CHARCOAL }, // nav
    { x: 0.06, y: 0.17, w: 0.55, h: 0.08, c: "#e9e4ec" }, // headline
    { x: 0.06, y: 0.28, w: 0.42, h: 0.05, c: "#efeaf1" },
    { x: 0.06, y: 0.38, w: 0.26, h: 0.08, c: PINK }, // call button
    { x: 0.64, y: 0.16, w: 0.3, h: 0.34, c: "#dcd6e0" }, // photo
    { x: 0.06, y: 0.58, w: 0.27, h: 0.32, c: "#f1edf3" },
    { x: 0.365, y: 0.58, w: 0.27, h: 0.32, c: "#f1edf3" },
    { x: 0.67, y: 0.58, w: 0.27, h: 0.32, c: "#f1edf3" },
  ];
  const W = 820, H = 480; // x 130-950, y 1010-1490 (below 1000 stays inside x 950)
  const cardS = sp(t, a, { damping: 18, stiffness: 220, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: (1080 - W) / 2, top: 1010, width: W, height: H, borderRadius: 36, background: "white", overflow: "hidden",
      boxShadow: "0 30px 80px rgba(20,20,40,.22), 0 6px 16px rgba(20,20,40,.12)", transform: `translateY(${40 * (1 - cardS)}px)`, opacity: Math.min(1, cardS * 2) }}>
      {blocks.map((bk, i) => {
        const s = sp(t, a + 0.12 + i * (3 / FPS), { damping: 16, stiffness: 280, mass: 0.5 });
        return <div key={i} style={{ position: "absolute", left: bk.x * W, top: bk.y * H, width: bk.w * W, height: bk.h * H, background: bk.c,
          borderRadius: i === 0 ? 0 : 14, transform: `scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 2) }} />;
      })}
    </div>
  );
};

/** Payoff: two steps, the active one lit. */
const Payoff: React.FC = () => {
  const t = useT();
  const a = at("Show") - 0.04, b = C(11), tr = at("trust");
  return (
    <Panel a={a} b={b} x={90} y={110} w={900} pad={30} hard>
      <ListRow on={a + 0.04} active={t < tr} left={<><span style={{ color: PINK }}>1 </span>Show the work and value first</>} size={46} />
      {t < tr ? null : <ListRow on={tr} active={t >= tr} left={<><span style={{ color: PINK }}>2 </span>The trust will come right after</>} size={46} />}
    </Panel>
  );
};

/** Follow button that gets "pressed" on "hit", arrow nudges down on "down below". */
const FollowBtn: React.FC = () => {
  const t = useT();
  const a = Math.max(at("make", idx("year,")) - 0.04, C(12) + 3 / FPS), b = R3_SECONDS + 1;
  const v = io(t, a, b);
  if (!v) return null;
  const hit = at("hit");
  const press = t >= hit ? 1 - 0.08 * Math.sin(Math.min(1, (t - hit) / 0.2) * Math.PI) : 1;
  const on = t >= hit + 0.08;
  const dn = at("down");
  const nud = t >= dn ? 14 * Math.sin(Math.min(1, (t - dn) / 0.35) * Math.PI) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1130, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT, ...inStyle(v.s, v.out, 30) }}>
      <div style={{ transform: `scale(${press})`, padding: "26px 70px", borderRadius: 28, background: on ? "rgba(24,24,22,.9)" : PINK, color: "white",
        fontWeight: 900, fontSize: 62, letterSpacing: -1, boxShadow: "0 20px 50px rgba(0,0,0,.35)", border: on ? "1px solid rgba(255,255,255,.2)" : "none" }}>
        {on ? "Following" : "Follow"}
      </div>
      <svg width={70} height={70} viewBox="0 0 24 24" style={{ marginTop: 18, transform: `translateY(${nud}px)` }}>
        <path d="M12 4v14M5 12l7 7 7-7" fill="none" stroke="white" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,.5))" }} />
      </svg>
    </div>
  );
};

export const R3: React.FC = () => {
  const t = useT();
  const tr = camT(t);
  const inCanvas = t >= CANVAS_W[0] && t < CANVAS_W[1];
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <CamLayer src="e30/r3/cam.mp4" transform={tr} />
      {/* "5" behind him: matte layer on top of the text */}
      <BehindText a={at("Five") - 0.02} b={C(0)} top={250} lines={[{ text: "5", at: at("Five") - 0.02, color: PINK, size: 660 }]} />
      {t < C(0) ? <CamLayer src="e30/r3/person.webm" transform={tr} transparent /> : null}
      <GoalSlots a={C(0) + 3 / FPS} b={at("hi,") - 0.03} y={130} label="MY GOAL" />
      <LowerThird a={at("hi,") - 0.03} b={C(2)} x={90} y={520} small="hi, my name is" big="Nick" />
      <Sticker a={at("websites") - 0.03} b={C(2)} x={790} y={690} text="websites" size={40} rot={-3} />
      <Sticker a={at("plumbers") - 0.03} b={C(2)} x={730} y={815} text="for plumbers" size={40} bg="white" color={CHARCOAL} rot={2} dy={50} swing={0} /* rises from below: never crosses "websites"; >= 30 px clear of his jaw */ />
      <Scoreboard />
      <Prospects />
      <CanvasCut a={CANVAS_W[0]} b={CANVAS_W[1]} WORDS={WORDS} from={idx("after")} to={idx("charge.")} keyWords={["free", "website"]}>
        <SiteBuild />
        <Sticker a={at("free") - 0.02} b={CANVAS_W[1]} x={700} y={1505} text="FREE" size={56} rot={-7} />
      </CanvasCut>
      <Payoff />
      <GoalSlots a={at("plumbers", idx("many")) - 0.04} b={C(12)} y={130} label="HOW MANY PLUMBERS" subs={[[at("able") - 0.03, "I'm actually able to help"], [at("end") - 0.03, "by the end of this year"]]} />
      <FollowBtn />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(tt) => (tt >= CANVAS_W[0] && tt < CANVAS_W[1] ? null
        // measured face boxes: chin <= ~1245 except the "But one thing eventually" zoom (C7-C8, chin to ~1413); hair >= ~440 in the CTA
        : tt >= C(12) ? { y: 300, mode: "one" } : tt >= C(7) && tt < C(8) ? { y: 1530, mode: "one" } : { y: 1390, mode: "two" })} />
      <Audio src={staticFile("e30/r3/voice.wav")} />
      {inCanvas ? null : null}
    </AbsoluteFill>
  );
};
