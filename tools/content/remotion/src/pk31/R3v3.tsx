// Batch 1 reel #3 "40-day challenge: honest scoreboard" (BUILD IN PUBLIC, follow job), v3 restyle after Nick's 30 Nov
// review. Scene plan: rules/content-ops/plans/r3v3-plan.md (block by block, ref per component). Built on pk31
// (lib31.tsx + ui31.tsx). Every time comes from the word timings (r3_words31.ts, the 30 Nov re-cut) and the footage
// cut list (report.json cuts_out_f). Voice untouched (loudness.sh after render). No component from snap_AQNt0.
// Nick's #3 notes: captions never move (ONE y), the old stickers / "SO FAR" box / "HOTTEST PROSPECT" pills / grey
// wireframe "FREE" browser are replaced by things SHOWN big, a real Follow -> Following click with sfx, calm camera.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { WORDS } from "./r3_words31";
import { SFX } from "./r3_sfx";
import {
  CANVAS, Cam, Captions31, FONT, FPS, GOLD, INK, LightStage, MARKER, Scene, Shot, SfxTrack,
  buildChunks31, chunkReport, easeInOut, lerp, sp, useT,
} from "./lib31";
import { BrowserShell, IgProfile, IgRestrict, PhoneShell, SlotGlyph, Tap } from "./ui31";
import { KineticP } from "./realsites31";

const CAM = "e31/r3/cam.mp4";
export const R3V3_SECONDS = 1172 / FPS; // 39.067, the 30 Nov re-cut
const F = (f: number) => f / FPS;
const [C0, , C2, C3, , C5, C6, C7, C8, , C10, C11, C12, C13] = [55, 79, 212, 284, 385, 469, 507, 588, 649, 773, 816, 864, 976, 1113].map(F);
const END = R3V3_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (frame edges) ----
const GOAL_B = snap(at("hi,") - 0.04); // goal canvas: "that was my goal. For those who don't know,"
const SITE1_A = snap(at("I", idx("and", idx("Nick"))) - 0.03); // "I build websites for plumbers and" -> phone with a plumber site
const CALLS_A = snap(at("600") - 0.03); // "600 cold calls, I've managed to book"
const CAL_A = snap(at("four") - 0.03); // "four meetings, one was no show,"
const IG_A = C6; // "I got restricted by Instagram couple of times." (scene starts on the footage cut)
const SITE2_A = snap(at("after", idx("in")) - 0.03); // "after I offered to build their website completely free of charge."
const STILL_B = snap(at("and", idx("first,")) - 0.03); // still: "Show the work and value first,"
const FOLLOW_A = snap(at("make", idx("year,")) - 0.03); // round 2 review: the IG card enters on "make" so Follow -> Following gets ~1.9 s
// face windows (captions on); neighbouring face shots across a footage cut share one caption window
const SHOW: [number, number][] = [[0, C0], [GOAL_B, SITE1_A], [C2, CALLS_A], [C7, SITE2_A], [C10, C11], [STILL_B, C12]];

// ---- camera: static framing per shot inside the caps (opening <= 1.08x, face <= 1.30x); face measured per segment
// (Haar, 5 fps): x 452-495 except the walk-in. Nick is centred (x 540) on every shot except the hook walk-in. ----
const SHOTS: Shot[] = [
  { a: 0, b: C0, z: 1.08, x: 500, y: 1031 }, // walk-in, five fingers up on "Five"; fill limit x >= 500 (face 292-530 while walking)
  { a: GOAL_B, b: SITE1_A, z: 1.22, x: 495, y: 985 },
  { a: C2, b: C3, z: 1.18, x: 490, y: 968 },
  { a: C3, b: CALLS_A, z: 1.15, x: 470, y: 1085, push: { at: snap(at("little") - 0.1), d: 0.5, z: 1.21, why: "'a little over': the number is coming" } },
  { a: C5, b: C6, z: 1.25, x: 462, y: 1146 },
  { a: C7, b: C8, z: 1.18, x: 458, y: 1106, push: { at: snap(at("eventually") - 0.1), d: 0.8, z: 1.28, why: "the turn: 'one thing eventually worked'" } },
  { a: C8, b: SITE2_A, z: 1.2, x: 470, y: 1045 },
  { a: C10, b: C11, z: 1.3, x: 477, y: 979 },
  { a: STILL_B, b: C12, z: 1.22, x: 485, y: 1005 },
];

// ---- captions: ONE line of 1-3 words at ONE fixed y (1350, pk31-style §1), only on full-screen face shots ----
const CAP_Y = 1350;
const SPEC = [
  "Five plumber clients", "by December,",
  "that was my", "goal. For those", "who don't know,",
  "hi, my name", "is Nick and",
  "I build websites", "for plumbers and",
  "I'm not gonna", "pretend like it's", "going the best.", "So far, I've", "managed to do", "a little over",
  "600 cold calls,", "I've managed to", "book four meetings,", "one was no", "show,",
  "and to make", "things worse",
  "I got restricted", "by Instagram", "couple of times.",
  "But one thing", "eventually", "worked for me.", "Both of my", "hottest prospects", "actually came in",
  "after I offered", "to build their", "website completely", "free of charge.",
  "So I guess", "here's a lesson", "to y'all.",
  "Show the work", "and value first,",
  "and the trust", "will come", "right after.",
  "Now if you're", "interested to see", "how many plumbers", "I'm actually able", "to help by", "the end of", "this year,",
  "make sure to", "hit that follow", "button down below.",
];
const CHUNKS = buildChunks31(WORDS, SPEC, SHOW);

const land = (t: number, w: number, cfg = { damping: 14, stiffness: 260, mass: 0.6 }): React.CSSProperties => {
  const s = sp(t, w, cfg);
  return { opacity: t < w ? 0 : Math.min(1, s * 2.5), transform: `translateY(${30 * (1 - s)}px) scale(${0.86 + 0.14 * s})`, display: "inline-block" };
};


// ============ S1 the goal (Db light canvas): "5 plumber clients by December" + "that was my goal." ============
const GoalCanvas: React.FC = () => {
  const t = useT();
  const s5 = sp(t, C0, { damping: 15, stiffness: 230, mass: 0.6 });
  return (
    <LightStage a={C0} b={GOAL_B}>
      <KineticP W={WORDS} from={idx("that")} to={idx("goal.")} size={108} mark={["goal"]} style={{ position: "absolute", top: 300, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK,
        opacity: Math.min(1, s5 * 2), transform: `translateY(${40 * (1 - s5)}px)` }}>
        <div style={{ fontWeight: 900, fontSize: 470, letterSpacing: -20, lineHeight: 0.95 }}>5</div>
        <div style={{ fontWeight: 800, fontSize: 92, letterSpacing: -2.5, marginTop: 4 }}>plumber clients</div>
        <div style={{ fontWeight: 800, fontSize: 92, letterSpacing: -2.5, color: "#8B8790" }}>by December</div>
      </div>
    </LightStage>
  );
};

// ============ S2 "I build websites for plumbers" (main_components phone card on the Db canvas): OUR real site ============
// Nick 30 Nov evening: real sites on screens. Playwright scroll capture of plumberkingagency.com at 390 px (iPhone, 2x):
// 15 frames at the top, then an eased 290 px scroll over 38 frames (public/real31/r3/pka_mobile_scroll.mp4, 53 frames).
const SCROLL_F = 53;
const SiteOnPhone: React.FC = () => {
  const t = useT();
  const s = sp(t, SITE1_A, { damping: 18, stiffness: 200, mass: 0.7 });
  const PW = 650, SB = 54 * (PW / 400); // the page sits under the status bar, as in mobile Safari; review 30 Nov: shell 689 px = 64% W (>= 60% after the 3% breathe)
  return (
    <LightStage a={SITE1_A} b={C2} breathe={0.03}>
      <KineticP W={WORDS} from={idx("I", idx("and", idx("Nick")))} to={idx("plumbers", idx("for"))} size={100} mark={["plumbers"]}
        style={{ position: "absolute", top: 170, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 450, left: (1080 - PW * 1.06) / 2, transform: `translateY(${(1 - s) * 40}px)` }}>{/* review 30 Nov: the 689 px phone stays fully in frame while it settles (was a 260 px slide from below the frame) */}
        <PhoneShell w={PW}>
          <div style={{ position: "absolute", top: SB, left: 0, width: PW, height: PW * 2.1 - SB, overflow: "hidden", background: "#fff" }}>
            <Sequence from={Math.round(SITE1_A * FPS)} durationInFrames={SCROLL_F} layout="none">
              <OffthreadVideo src={staticFile("real31/r3/pka_mobile_scroll.mp4")} muted style={{ width: PW, height: PW * (1638 / 780), display: "block" }} />
            </Sequence>
          </div>
        </PhoneShell>
      </div>
    </LightStage>
  );
};

// ============ S3 "600 cold calls" (Db counter: his own number, built on screen) ============
// Independent review 30 Nov (Nick: real proof only): the invented iOS call log (made-up plumbers, 555 numbers) is gone; the
// canvas shows only what he says: the count he made.
const CallsScene: React.FC = () => {
  const t = useT();
  const t600 = at("600");
  const n = Math.round(lerp(t, t600, t600 + 0.6, 0, 600, easeInOut));
  const plus = t >= t600 + 0.6;
  const pop = sp(t, t600 + 0.6, { damping: 10, stiffness: 300, mass: 0.5 });
  return (
    <LightStage a={CALLS_A} b={CAL_A} breathe={0.04}>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK }}>
        <div style={{ fontWeight: 900, fontSize: 380, letterSpacing: -18, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
          {n}<span style={{ display: "inline-block", opacity: plus ? 1 : 0, transform: `scale(${0.6 + 0.4 * pop})`, color: MARKER }}>+</span>
        </div>
        <KineticP W={WORDS} from={idx("cold")} to={idx("calls,")} size={110} mark={["cold"]} style={{ marginTop: 20 }} />
      </div>
    </LightStage>
  );
};

// ============ S4 "four meetings, one was no show, and to make things worse" (his numbers only, no invented calendar) ============
const CalScene: React.FC = () => {
  const t = useT();
  const tM = at("four") - 0.03, tNo = at("no", idx("was")) - 0.03, tAnd = at("and", idx("show,")) - 0.03;
  const no = sp(t, tNo, { damping: 13, stiffness: 260, mass: 0.6 });
  return (
    <LightStage a={CAL_A} b={C6} breathe={0.03}>
      {t >= tAnd ? <KineticP W={WORDS} from={idx("and", idx("show,"))} to={idx("worse")} size={104} mark={["worse"]} style={{ position: "absolute", top: 210, left: 60, right: 60 }} /> : null}
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK, fontWeight: 900 }}>
        <span style={{ ...land(t, tM), fontSize: 340, letterSpacing: -16, lineHeight: 1 }}>4</span>
        <span style={{ ...land(t, at("meetings,") - 0.03), fontSize: 120, letterSpacing: -3.5, marginLeft: 30 }}>meetings</span>
      </div>
      {/* re-review 30 Nov: plain big type, no pill (shapes under 10% of the reel) */}
      <div style={{ position: "absolute", top: 990, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, letterSpacing: -5,
        color: INK, lineHeight: 1, opacity: t < tNo ? 0 : 1, transform: `translateY(${30 * (1 - no)}px) scale(${0.9 + 0.1 * no})` }}>
        1 no-show
      </div>
    </LightStage>
  );
};

// ============ S5 "I got restricted by Instagram couple of times." (real IG "Try Again Later" dialog; one card only, review 30 Nov: dark cards <= 10%) ============
const IgScene: React.FC = () => {
  const t = useT();
  const d1 = sp(t, IG_A, { damping: 16, stiffness: 260, mass: 0.6 });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ background: "radial-gradient(90% 50% at 50% 55%, #1c1c1f 0%, #000 70%)" }} />
      <KineticP W={WORDS} from={idx("I", idx("worse"))} to={idx("times.")} size={96} dark gold={["restricted", "couple"]} faint={0.22}
        style={{ position: "absolute", top: 200, left: 70, right: 70 }} />
      {/* opaque from the cut (no half-transparent first frames), it lands by scale only */}
      <div style={{ position: "absolute", top: 620, left: 140, transform: `scale(${0.88 + 0.12 * d1})` }}>
        <IgRestrict w={800} />
      </div>
    </AbsoluteFill>
  );
};

// ============ S6 "after I offered to build their website completely free of charge." (browser, the site builds itself) ============
// Nick 30 Nov evening: OUR real work. Playwright capture of the Plumbing by Paul preview we built (1440 x 913, desktop):
// the page assembles in four real pieces on "build" (nav, headline, hero photo, buttons), same timing as before.
const PAUL = "real31/r3/paul_desk_913.jpg";
const SiteBuild: React.FC = () => {
  const t = useT();
  const win = sp(t, SITE2_A, { damping: 18, stiffness: 220, mass: 0.6 });
  const BW = 980, k = BW / 1440;
  return (
    <LightStage a={SITE2_A} b={C10} breathe={0.03}>
      <KineticP W={WORDS} from={idx("after", idx("in"))} to={idx("website", idx("their"))} size={88} mark={["build"]}
        style={{ position: "absolute", top: 190, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 430, left: 50, transform: `translateY(${(1 - win) * 24}px)` }}>
        <BrowserShell w={BW} h={690} url="plumbing-by-paul.vercel.app">
          {/* review 30 Nov: the hero is on screen from the first frame (it used to assemble from an almost empty page) */}
          <Img src={staticFile(PAUL)} style={{ position: "absolute", left: 0, top: 0, width: BW, height: 913 * k }} />
        </BrowserShell>
      </div>
      <KineticP W={WORDS} from={idx("completely")} to={idx("charge.")} size={100} mark={["free"]} hideUnspoken
        style={{ position: "absolute", top: 1170, left: 60, right: 60 }} />
    </LightStage>
  );
};

// ============ S7 "Show the work and value first," : OUR real work (review 30 Nov: no AI-generated people, real proof only) ============
// The Plumbing by Paul preview we built (Playwright capture), larger than in S6 with a slow push; hard cut in (no flash dip).
// Re-review 30 Nov: 24.10 already shows the Paul desktop hero, so this beat shows a different piece of the same real work: the
// Paul site on a phone. Playwright scroll capture of plumbing-by-paul.vercel.app at 390 px (iPhone UA, 2x): 10 frames at the top,
// then an eased 640 px scroll over 46 frames past the call buttons, the family photo, the licence chips and the estimate form
// (public/real31/r3/paul_mobile_scroll.mp4, 56 frames = this scene).
const WorkScene: React.FC = () => {
  const t = useT();
  const PW = 650, SB = 54 * (PW / 400); // review 30 Nov: shell 689 px = 64% W (>= 60% after the breathe), bottom at y ~1879
  return (
    <LightStage a={C11} b={STILL_B} breathe={0.02}>
      <KineticP W={WORDS} from={idx("Show")} to={idx("first,")} size={104} mark={["work", "value"]} style={{ position: "absolute", top: 200, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 475, left: (1080 - PW * 1.06) / 2 }}>
        <PhoneShell w={PW}>
          <div style={{ position: "absolute", top: SB, left: 0, width: PW, height: PW * 2.1 - SB, overflow: "hidden", background: "#fff" }}>
            <Sequence from={Math.round(C11 * FPS)} durationInFrames={56} layout="none">
              <OffthreadVideo src={staticFile("real31/r3/paul_mobile_scroll.mp4")} muted style={{ width: PW, height: PW * (1638 / 780), display: "block" }} />
            </Sequence>
          </div>
        </PhoneShell>
      </div>
    </LightStage>
  );
};

// ============ S8 the goal again (Db): "? / 5" - how many plumbers by the end of this year (slot reel spins, lands on ?) ============
const GoalAgain: React.FC = () => {
  const t = useT();
  const tSpin = at("actually", idx("how")) - 0.03, tBy = at("by", idx("help")) - 0.03, tLand = at("able") - 0.03; // round 2: spin on "actually", land on "able"
  const s = sp(t, C12 - 2 / FPS, { damping: 16, stiffness: 230, mass: 0.6 }); // no empty entry frame
  const land2 = sp(t, tLand, { damping: 9, stiffness: 260, mass: 0.6 });
  return (
    <LightStage a={C12} b={FOLLOW_A} breathe={0.05}>
      <KineticP W={WORDS} from={idx("how")} to={idx("plumbers", idx("how"))} size={104} hideUnspoken style={{ position: "absolute", top: 270, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", fontFamily: FONT,
        fontWeight: 900, letterSpacing: -16, lineHeight: 1, opacity: Math.min(1, s * 2), transform: `translateY(${40 * (1 - s)}px)` }}>
        <div style={{ transform: `scale(${1 + 0.1 * Math.sin(Math.min(1, land2) * Math.PI)})`, background: t >= tLand ? MARKER : "transparent", borderRadius: 28, padding: "0 26px" }}>
          <SlotGlyph t={t} start={tSpin} stop={tLand} size={380} final="?" color={t >= tLand ? "#FFFFFF" : INK} seq={["?", "1", "2", "3", "4", "5"]} />
        </div>
        <div style={{ fontSize: 300, color: "#B9B4BE", margin: "0 18px 30px" }}>/</div>
        <div style={{ fontSize: 380, color: INK }}>5</div>
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, color: INK, letterSpacing: -2.5,
        opacity: Math.min(1, s * 2) }}>plumber clients</div>
      <KineticP W={WORDS} from={idx("by", idx("help"))} to={idx("year,")} size={92} hideUnspoken mark={["year"]}
        style={{ position: "absolute", top: 1110, left: 60, right: 60, opacity: t < tBy ? 0 : 1 }} />
    </LightStage>
  );
};

// ============ S9 "hit that follow button down below." (PsF white IG profile, Follow -> Following click) ============
const PROF_TOP = 540, PROF_W = 900, PROF_X = 90, BIO_H = 59; // BIO_H: the bio line IgProfile drops when bio is ""
const FollowScene: React.FC = () => {
  const t = useT();
  const tF = at("that", idx("hit")) - 0.03; // the tap lands on "that": Follow reads ~0.63 s first, Following holds ~1.28 s to the end
  const press = lerp(t, tF - 0.12, tF, 0, 1) * (t < tF + 0.1 ? 1 : lerp(t, tF + 0.1, tF + 0.2, 1, 0));
  const done = sp(t, tF + 0.04, { damping: 11, stiffness: 320, mass: 0.5 });
  const s = sp(t, FOLLOW_A, { damping: 18, stiffness: 220, mass: 0.6 });
  const k = PROF_W / 1000;
  const btnY = PROF_TOP + 797 * k - BIO_H * k; // card padding + ring + handle + name + gap + half the button (IgProfile layout; no bio line)
  const btnX = PROF_X + 56 * k + ((PROF_W - 132 * k) * (1.4 / 2.4)) / 2;
  return (
    <LightStage a={FOLLOW_A} b={END} breathe={0.02}>
      <KineticP W={WORDS} from={idx("hit")} to={idx("button")} size={100} mark={["follow"]} style={{ position: "absolute", top: 250, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: PROF_TOP, left: PROF_X, opacity: Math.min(1, s * 2), transform: `translateY(${(1 - s) * 60}px)` }}>
        <IgProfile w={PROF_W} handle="nick.bennettx" name="Nick" bio="" avatar={{ img: "real31/r10/nick_ig_avatar.jpg" }} press={press} done={done} />
      </div>
      <Tap x={btnX + 70} y={btnY + 6} t={t} at={tF} />
    </LightStage>
  );
};

// Music (Nick 30 Nov evening: "trending IG music for storytelling"): trending IG songs are copyrighted, so Nick adds one in
// the IG app when posting. Burned in here only a barely hearable royalty-free bed (Epidemic Sound "Musical, Loop, Synth
// Sequence, Soft, Mellow", via Higgsfield, logged in sound-credits.md), ~27 dB under the voice; it stops dead at a quiet point after the last word (no fade).
const MUSIC_VOL = 0.0157;

export const R3v3: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: CANVAS }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C0} b={GOAL_B}><GoalCanvas /></Scene>
      <Scene a={SITE1_A} b={C2}><SiteOnPhone /></Scene>
      <Scene a={CALLS_A} b={CAL_A}><CallsScene /></Scene>
      <Scene a={CAL_A} b={C6}><CalScene /></Scene>
      <Scene a={IG_A} b={C7}><IgScene /></Scene>
      <Scene a={SITE2_A} b={C10}><SiteBuild /></Scene>
      <Scene a={C11} b={STILL_B}><WorkScene /></Scene>
      <Scene a={C12} b={FOLLOW_A}><GoalAgain /></Scene>
      <Scene a={FOLLOW_A} b={END}><FollowScene /></Scene>
      <Captions31 W={WORDS} chunks={CHUNKS} y={CAP_Y} />
      <Audio src={staticFile("e31/r3/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx31/r3" />
      {/* review 30 Nov: no fade-out; the bed file is cut at 39.042 s, its quietest point after the last word (ends 39.006), on a zero
          crossing with a 3 ms de-click (music_bed_end.flac, lossless so the cut stays sample-exact) */}
      <Audio src={staticFile("sfx31/r3/music_bed_end.flac")} volume={MUSIC_VOL} />
    </AbsoluteFill>
  );
};

export const R3V3_TIMELINE = { C0, C2, C3, C5, C6, C7, C8, C10, C11, C12, C13, END, GOAL_B, SITE1_A, CALLS_A, CAL_A, IG_A, SITE2_A, STILL_B, SHOW,
  CHUNKS: chunkReport(WORDS, CHUNKS), GOLD };
