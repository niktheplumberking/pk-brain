// "40-day scoreboard" (7 Dec 2026) = "Build in public 3 - v4" (R3v4, delivered 1 Dec) + only Nick's 7 Dec notes:
//   no music (voice + sound effects only); house captions (b7/b1/Caps.tsx: pink + white, a word appears only when said, one y 1350,
//   only on his face shots as before); on-screen kinetic words never show grey upcoming words (hideUnspoken everywhere);
//   United Plumbing never shown (Nick 7 Dec): S6 browser = Mike's Plumbing hero, S7 phone = Plumbing by Paul mobile hero scroll
//   (our clients' names/logos may show, Nick 7 Dec 13:09 UTC); profile circle: his whole head fits (live cam z 0.7, was 1.05 = face zoomed in);
//   sound effects = house set + situational, re-levelled 8-12 dB under the voice, fresh Higgsfield downloads (sfx33/b3/).
// Everything else (cuts, scenes, timing, real sites, IG profile) is v4 unchanged.
// Batch 1 reel #3 "40-day challenge: honest scoreboard" (BUILD IN PUBLIC), v4 = the v2 Nick saw on 30 Nov ("Build in public 3 -
// v2.mp4", R3v3.tsx @ d2ca551) with ONLY his notes applied (Nick 1 Dec: v3 was rebuilt and got worse):
//   1. our real sites on the screens (S2 plumberkingagency.com on the phone, S6 the United Plumbing preview in the browser),
//      Playwright captures, never blurred; Plumbing by Paul not used (overused);
//   2. sound effects cut to 5 distinct library sounds that mean what is on screen, ~16-17 dB under the voice (review 2: ding dropped);
//   3. (v4 had a music bed here: removed 7 Dec, no music for now)
//   Pink-accent compat only: the "?" on the pink marker is white (shared lib31 MARKER turned pink on 30 Nov, after v2).
// Everything else (cuts, scenes, captions, timing, the live-facecam IG profile) is v2 unchanged.
// Original v3 header:
// review. Scene plan: rules/content-ops/plans/r3v3-plan.md (block by block, ref per component). Built on pk31
// (lib31.tsx + ui31.tsx). Every time comes from the word timings (r3_words31.ts, the 30 Nov re-cut) and the footage
// cut list (report.json cuts_out_f). Voice untouched (loudness.sh after render). No component from snap_AQNt0.
// Nick's #3 notes: captions never move (ONE y), the old stickers / "SO FAR" box / "HOTTEST PROSPECT" pills / grey
// wireframe "FREE" browser are replaced by things SHOWN big, a real Follow -> Following click with sfx, calm camera.
import React from "react";
import { AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "../../pk31/r3v4_words31";
import { SFX } from "./sfx";
import { Caps } from "../b1/Caps";
import { CHUNKS } from "./chunks";
import {
  Cam, FONT, FPS, FlashDip, GOLD, INK, Kinetic as Kinetic0, MARKER, Scene, Shot, SfxTrack,
  easeInOut, lerp, sp, useT,
} from "../../pk31/lib31";
import { BrandStage, BRAND_WHITE, CHARCOAL, PINK } from "../../pk31/brand31";
import { CalendarBrand } from "./CalendarBrand";
import { BrowserShell, CallLog, CallRow, IgProfile, IgRestrict, PhoneShell, SlotGlyph, Tap } from "../../pk31/ui31";

// 7 Dec: no grey upcoming words anywhere (a word shows only once he says it)
const Kinetic: React.FC<React.ComponentProps<typeof Kinetic0>> = (p) => <Kinetic0 {...p} hideUnspoken />;
const CAM = "e31/r3/cam.mp4";
export const SCORE_SECONDS = 1172 / FPS; // 39.067, the 30 Nov re-cut
const F = (f: number) => f / FPS;
const [C0, , C2, C3, , C5, C6, C7, C8, , C10, C11, C12, C13] = [55, 79, 212, 284, 385, 469, 507, 588, 649, 773, 816, 864, 976, 1113].map(F);
const END = SCORE_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (frame edges) ----
const GOAL_B = snap(at("hi,") - 0.04); // goal canvas: "that was my goal. For those who don't know,"
const SITE1_A = snap(at("I", idx("and", idx("Nick"))) - 0.03); // "I build websites for plumbers and" -> phone with a plumber site
const CALLS_A = snap(at("600") - 0.03); // "600 cold calls, I've managed to book"
const CAL_A = snap(at("four") - 0.03); // "four meetings, one was no show,"
// 7 Dec review: "and to make things worse" holds until just before "restricted" (1.6 s; the next line starts there, so 2 s does not fit)
const IG_A = snap(at("restricted") - 0.03); // "I got restricted by Instagram couple of times."
const SITE2_A = snap(at("after", idx("in")) - 0.03); // "after I offered to build their website completely free of charge."
const STILL_B = snap(at("and", idx("first,")) - 0.03); // still: "Show the work and value first,"
const FOLLOW_A = snap(at("make", idx("year,")) - 0.03); // round 2 review: the IG card enters on "make" so Follow -> Following gets ~1.9 s
// 7 Dec review: no face shot may open with his eyes off the lens (checked frame by frame on cam.mp4): the graphic before each
// such shot holds until his eyes are on the lens. SITE1 phone holds to 7.433 (eyes down 7.07-7.40), the IG scene to 20.433
// (looking aside/down 19.60-20.40), the Paul phone still to 30.967 (eyes down 30.68-30.93). The 21.63 shot (eyes closed/down
// to 22.47) is replaced by a scoreboard card "2 hottest prospects" up to "after" (SITE2_A).
const FACE1_A = F(223), FACE3_A = F(613), FACE5_A = F(929);
// face windows (captions on); neighbouring face shots across a footage cut share one caption window
const SHOW: [number, number][] = [[0, C0], [GOAL_B, SITE1_A], [FACE1_A, CALLS_A], [FACE3_A, C8], [C10, C11], [FACE5_A, C12]];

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
// captions show only inside the face windows (as v4): hide everything outside SHOW
const HIDE: [number, number][] = SHOW.map(([, b], k) => [b, k + 1 < SHOW.length ? SHOW[k + 1][0] : 999] as [number, number]);

const land = (t: number, w: number, cfg = { damping: 14, stiffness: 260, mass: 0.6 }): React.CSSProperties => {
  const s = sp(t, w, cfg);
  return { opacity: t < w ? 0 : Math.min(1, s * 2.5), transform: `translateY(${30 * (1 - s)}px) scale(${0.86 + 0.14 * s})`, display: "inline-block" };
};


// ============ S1 the goal (Db light canvas): "5 plumber clients by December" + "that was my goal." ============
const GoalCanvas: React.FC = () => {
  const t = useT();
  const s5 = sp(t, C0, { damping: 15, stiffness: 230, mass: 0.6 });
  return (
    <BrandStage a={C0} b={GOAL_B}>
      <Kinetic W={WORDS} from={idx("that")} to={idx("goal.")} size={108} mark={["goal"]} style={{ position: "absolute", top: 300, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK,
        opacity: Math.min(1, s5 * 2), transform: `translateY(${40 * (1 - s5)}px)` }}>
        <div style={{ fontWeight: 900, fontSize: 470, letterSpacing: -20, lineHeight: 0.95 }}>5</div>
        <div style={{ fontWeight: 800, fontSize: 92, letterSpacing: -2.5, marginTop: 4 }}>plumber clients</div>
        <div style={{ fontWeight: 800, fontSize: 92, letterSpacing: -2.5, color: PINK }}>by December</div>
      </div>
    </BrandStage>
  );
};

// ============ S2 "I build websites for plumbers" (main_components phone card on the Db canvas): a real plumber site ============
const SiteOnPhone: React.FC = () => {
  const t = useT();
  const s = sp(t, SITE1_A, { damping: 18, stiffness: 200, mass: 0.7 });
  const SB = 54 * (616 / 400); // the page sits under the status bar, as in mobile Safari
  return (
    <BrandStage a={SITE1_A} b={FACE1_A} breathe={0.03}>
      <Kinetic W={WORDS} from={idx("I", idx("and", idx("Nick")))} to={idx("plumbers", idx("for"))} size={100} mark={["plumbers"]}
        style={{ position: "absolute", top: 170, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 450, left: (1080 - 640) / 2, transform: `translateY(${(1 - s) * 260}px)`, opacity: Math.min(1, s * 2) }}>
        <PhoneShell w={616}>
          {/* v4: OUR real site. Playwright per-frame capture of plumberkingagency.com (390 x 766 CSS px under the status bar, iPhone UA,
              2x, reduced motion; the floating mascot and its chat bubble hidden so nothing covers the buttons, the site's own fixed header stays): the same eased 260 px scroll as v2
              (SITE1_A + 0.5 s -> C2), one capture frame per reel frame (public/real31/r3v4/pka_mobile_scroll.mp4, 53 frames). */}
          <div style={{ position: "absolute", top: SB, left: 0, width: 616, height: 616 * 2.1 - SB, overflow: "hidden", background: "#fff" }}>
            <Sequence from={Math.round(SITE1_A * FPS)} durationInFrames={53} layout="none">
              <OffthreadVideo src={staticFile("real31/r3v4/pka_mobile_scroll.mp4")} muted style={{ width: 616, height: 616 * (1532 / 780), display: "block" }} />
            </Sequence>
            <Sequence from={Math.round(SITE1_A * FPS) + 53} layout="none">{/* 7 Dec: the scroll's last frame holds to FACE1_A */}
              <Freeze frame={52}><OffthreadVideo src={staticFile("real31/r3v4/pka_mobile_scroll.mp4")} muted style={{ width: 616, height: 616 * (1532 / 780), display: "block" }} /></Freeze>
            </Sequence>
          </div>
        </PhoneShell>
      </div>
    </BrandStage>
  );
};

// ============ S3 "600 cold calls" (Db counter + real iOS Recents rising from below) ============
const NAMES = ["Rooter Bros Plumbing", "Lakeside Plumbing Co.", "Summit Drain & Sewer", "Ace Pipe Repair", "Bluewater Plumbing", "Copper Creek Plumbing",
  "Precision Plumbing", "Hometown Rooter", "Clearflow Plumbing", "Iron Valley Plumbing", "Redline Plumbing", "Westside Plumbers", "Brightway Plumbing",
  "Mason & Sons Plumbing", "Pioneer Plumbing", "Riverbend Plumbing", "Keystone Drains", "Oakridge Plumbing", "First Call Plumbing", "Northgate Plumbing"];
const CODES = ["512", "614", "303", "615", "602", "702", "919", "206", "480", "317"];
const ROWS: CallRow[] = Array.from({ length: 60 }).map((_, i) => ({
  name: NAMES[i % NAMES.length], sub: `(${CODES[(i * 3) % CODES.length]}) 555-01${String((i * 7) % 100).padStart(2, "0")}`,
  time: i < 9 ? `${11 - Math.floor(i / 2)}:${String((i * 13) % 60).padStart(2, "0")} AM` : ["Yesterday", "Monday", "Sunday", "Saturday", "Friday"][Math.min(4, Math.floor((i - 9) / 10))],
}));
const CallsScene: React.FC = () => {
  const t = useT();
  const t600 = at("600");
  const n = Math.round(lerp(t, t600, t600 + 0.6, 0, 600, easeInOut));
  const plus = t >= t600 + 0.6;
  const pop = sp(t, t600 + 0.6, { damping: 10, stiffness: 300, mass: 0.5 });
  const rise = sp(t, CALLS_A, { damping: 20, stiffness: 160, mass: 0.8 });
  const scroll = lerp(t, CALLS_A, CAL_A, 0, 38, easeInOut);
  return (
    <BrandStage a={CALLS_A} b={CAL_A} breathe={0.03}>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK }}>
        <div style={{ fontWeight: 900, fontSize: 300, letterSpacing: -14, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
          {n}<span style={{ display: "inline-block", opacity: plus ? 1 : 0, transform: `scale(${0.6 + 0.4 * pop})`, color: INK }}>+</span>
        </div>
        <Kinetic W={WORDS} from={idx("cold")} to={idx("calls,")} size={100} mark={["cold"]} style={{ marginTop: 6 }} />
      </div>
      <div style={{ position: "absolute", top: 650, left: (1080 - 664) / 2, transform: `translateY(${(1 - rise) * 700}px)` }}>
        <PhoneShell w={640}><CallLog w={640} rows={ROWS} scroll={scroll} /></PhoneShell>
      </div>
    </BrandStage>
  );
};

// ============ S4 "four meetings, one was no show" (real calendar week, one turns into a No-show) ============
const EVENTS = [
  { day: 0, start: 10, end: 11, title: "Website call", time: "10 - 11 AM" },
  { day: 1, start: 13, end: 14, title: "Website call", time: "1 - 2 PM" },
  { day: 3, start: 11, end: 12, title: "Website call", time: "11 AM - 12 PM" },
  { day: 4, start: 15, end: 16, title: "Website call", time: "3 - 4 PM" },
];
const CalScene: React.FC = () => {
  const t = useT();
  const tM = at("four") - 0.03, tNo = at("no", idx("was")) - 0.03, tAnd = at("and", idx("show,")) - 0.03;
  const card = sp(t, CAL_A, { damping: 18, stiffness: 220, mass: 0.6 });
  return (
    <BrandStage a={CAL_A} b={IG_A} breathe={0.03}>
      {t >= tAnd ? <Kinetic W={WORDS} from={idx("and", idx("show,"))} to={idx("worse")} size={104} mark={["worse"]} style={{ position: "absolute", top: 210, left: 60, right: 60 }} /> : null}
      <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK, fontWeight: 900, opacity: t >= tAnd ? 0 : 1 }}>
        <span style={{ ...land(t, tM), fontSize: 210, letterSpacing: -10, lineHeight: 1 }}>4</span>
        <span style={{ ...land(t, at("meetings,") - 0.03), fontSize: 110, letterSpacing: -3, marginLeft: 26 }}>meetings</span>
      </div>
      <div style={{ position: "absolute", top: 520, left: 50, transform: `translateY(${(1 - card) * 60}px)`, opacity: Math.min(1, card * 2) }}>
        <CalendarBrand w={980} h={820} month="November 2026" days={["MON", "TUE", "WED", "THU", "FRI"]} dates={[16, 17, 18, 19, 20]} events={EVENTS} hours={[9, 17]}
          pop={(i) => sp(t, tM + 0.05 + i * 0.08, { damping: 13, stiffness: 280, mass: 0.5 })} dead={(i) => (i === 2 && t >= tNo ? 1 : 0)} />
      </div>
    </BrandStage>
  );
};

// ============ S5 "I got restricted by Instagram couple of times." (real IG "Try Again Later" dialog, a second one stacks) ============
const IgScene: React.FC = () => {
  const t = useT();
  const d1 = sp(t, IG_A, { damping: 16, stiffness: 260, mass: 0.6 });
  const tC = at("couple") - 0.03;
  const d2 = sp(t, tC, { damping: 15, stiffness: 260, mass: 0.6 });
  return (
    <AbsoluteFill style={{ background: CHARCOAL }}>
      <AbsoluteFill style={{ background: "radial-gradient(90% 50% at 50% 55%, #242424 0%, #141414 70%)" }} />
      <Kinetic W={WORDS} from={idx("I", idx("worse"))} to={idx("times.")} size={96} dark gold={["restricted", "couple"]} faint={0.22}
        style={{ position: "absolute", top: 200, left: 70, right: 70 }} />
      {/* 7 Dec review: slow linear push on the dialogs so the longer hold never sits still */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, IG_A, FACE3_A, 1, 1.08, (x) => x)})`, transformOrigin: "50% 45%" }}>
      <div style={{ position: "absolute", top: 620, left: 140, opacity: Math.min(1, d1 * 2), transform: `scale(${0.88 + 0.12 * d1})` }}>
        <IgRestrict w={800} />
      </div>
      {t >= tC ? (
        <div style={{ position: "absolute", top: 762, left: 140, opacity: Math.min(1, d2 * 2), transform: `translate(${26 * d2}px, 0px) rotate(${2 * d2}deg) scale(${0.88 + 0.12 * d2})` }}>
          <IgRestrict w={800} />
        </div>
      ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S6 "after I offered to build their website completely free of charge." (browser with OUR real work) ============
// [replaced 7 Dec, see the header] v4 review 2 (1 Dec): ONE continuous Playwright capture, no stitched pieces, no seams: the United Plumbing preview's /areas/ page
// ("One base. Four counties." + the service-area map), 1000 x 790 CSS px at 2x (shown 1:1 in CSS px, sharp, never blurred), one capture
// frame per reel frame (public/real31/r3v4/united_areas_desk_scroll.mp4, 93 frames = this scene). The page is already loaded when the
// browser enters (no empty page); on "build" it settles 25 px (eased, polish 1 Dec) so the map runs to the window edge, ending above the
// map footer note and the pale space below it; both resting
// frames start and end in white space (no letters cut by the window edge). No Jim anywhere: no face, name, number or handle (Nick: Jim's
// consent; every frame DOM-checked at capture, 0 of 93 hits). The browser is bigger than v2 (1000 x 860) so the site is the hero.
// ============ 7 Dec review: "Both of my hottest prospects actually came in" - scoreboard card (replaces the eyes-closed face shot) ============
const Hottest: React.FC = () => {
  const t = useT();
  return (
    <BrandStage a={C8} b={SITE2_A} breathe={0.03}>
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: INK, fontWeight: 900,
        transform: `scale(${lerp(t, C8, C8 + 0.9, 0.88, 1, (x) => x) * lerp(t, C8, SITE2_A, 1, 1.12, (x) => x)})`, transformOrigin: "50% 40%" }}>{/* 7 Dec review: linear grow on the lone "2" (0.88->1 in 0.9 s, the slow push alone read as a 0.63 s freeze) + slow linear push */}
        <div style={{ ...land(t, C8 - 2 / FPS), fontSize: 420, letterSpacing: -20, lineHeight: 1 }}>2</div>
        <div style={{ marginTop: 10, fontSize: 110, letterSpacing: -3 }}>
          <span style={{ ...land(t, at("hottest") - 0.03), background: PINK, color: "white", padding: "0 18px", borderRadius: 14 }}>hottest</span>{" "}
          <span style={land(t, at("prospects") - 0.03)}>prospects</span>
        </div>
      </div>
    </BrandStage>
  );
};

// 7 Dec (coordinator): Mike hasn't signed and his site isn't live, so until Nick says otherwise his name/logo, phone numbers and
// owner name stay under clean charcoal bars (never blur). Boxes in the 1440 x 970 capture's px. Paul stays uncovered.
const MIKE_BARS: [number, number, number, number][] = [
  [1298, 7, 106, 25], // top bar phone
  [114, 48, 126, 80], // header logo
  [1104, 62, 160, 38], // header phone button number
  [550, 145, 122, 25], // announcement bar phone
  [746, 196, 200, 126], // hero logo badge (tilted)
  [138, 699, 156, 32], // hero phone button number
  [1030, 812, 168, 24], // owner name on the caption card
  [905, 55, 150, 30], // "Text Mike a photo" header button label
  [440, 698, 150, 30], // "Text Mike a photo" hero button label
];
const BW = 1000, BH = 860, BTOP = 400;
const SiteBuild: React.FC = () => {
  const t = useT();
  const win = sp(t, SITE2_A, { damping: 18, stiffness: 220, mass: 0.6 });
  return (
    <BrandStage a={SITE2_A} b={C10} breathe={0.03}>
      <Kinetic W={WORDS} from={idx("after", idx("in"))} to={idx("website", idx("their"))} size={88} mark={["build"]}
        style={{ position: "absolute", top: 150, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: BTOP, left: (1080 - BW) / 2, opacity: Math.min(1, win * 2), transform: `translateY(${(1 - win) * 50}px)` }}>
        <BrowserShell w={BW} h={BH} url={(<><span style={{ display: "inline-block", width: 290, height: 22, borderRadius: 5, background: "#141414", verticalAlign: "middle" }} />.vercel.app</>) as unknown as string} /* 7 Dec: Mike's domain under a charcoal bar (not signed yet) */>
          {/* 7 Dec (Nick: never show United Plumbing or Jim; our clients' names/logos may show; Mike not signed yet, so his name/logo/phones are barred): OUR real work, the Mike's Plumbing
              hero (Playwright 1440 x 970 desktop capture, sharp, never blurred), fitted to the window height, slow 1.00 -> 1.04 push */}
          <div style={{ width: BW, height: BH - 70, overflow: "hidden", position: "relative", background: "#0E0E0E" }}>
            <div style={{ position: "absolute", height: BH - 70, width: (BH - 70) * 1440 / 970, left: (BW - (BH - 70) * 1440 / 970) / 2, top: 0,
              transform: `scale(${lerp(t, SITE2_A, C10, 1, 1.04)})`, transformOrigin: "35% 45%" }}>
              <Img src={staticFile("real31/r10v4/mikes_desk_970.jpg")} style={{ width: "100%", height: "100%", display: "block" }} />
              {MIKE_BARS.map(([x, y, w, h], i) => { const k = (BH - 70) / 970; return <div key={i} style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, background: "#141414", borderRadius: 4 }} />; })}
            </div>
          </div>
        </BrowserShell>
      </div>
      <Kinetic W={WORDS} from={idx("completely")} to={idx("charge.")} size={100} mark={["free"]} hideUnspoken
        style={{ position: "absolute", top: BTOP + BH + 40, left: 60, right: 60 }} />
    </BrandStage>
  );
};

// ============ S7 "Show the work and value first," : OUR real work (v4, Nick: no fake-looking AI work; the v2 AI owner still is gone) ============
// [replaced 7 Dec, see the header] v4 review 2 (1 Dec): different content from S6 and no hero (Jim's consent: no face, name, number or handle). The United Plumbing
// preview's /areas/ "Closer means faster" section on a phone (same phone card as S2): Playwright per-frame capture at 390 x 766 CSS px
// (iPhone UA, 2x, reduced motion), the heading holds 0.35 s, then one eased 215 px scroll through the three response-time cards, which
// hold to the cut (public/real31/r3v4/united_mobile_scroll.mp4, 56 frames = this scene; every frame DOM-checked, 0 of 56 hits for Jim,
// his number or handle, or stand-in text). Same window and flash dip as v2.
const Still: React.FC = () => {
  const t = useT();
  const s = sp(t, C11, { damping: 18, stiffness: 200, mass: 0.7 });
  const SB = 54 * (616 / 400);
  return (
    <BrandStage a={C11} b={FACE5_A} breathe={0.03}>
      <Kinetic W={WORDS} from={idx("Show")} to={idx("first,")} size={104} mark={["work", "value"]}
        style={{ position: "absolute", top: 170, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 450, left: (1080 - 640) / 2, transform: `translateY(${(1 - s) * 60}px)` }}>
        <PhoneShell w={616}>
          <div style={{ position: "absolute", top: SB, left: 0, width: 616, height: 616 * 2.1 - SB, overflow: "hidden", background: "#fff" }}>
            <Sequence from={Math.round(C11 * FPS)} durationInFrames={56} layout="none">
              <OffthreadVideo src={staticFile("real31/r3/paul_mobile_scroll.mp4")} muted style={{ width: 616, height: 616 * (1638 / 780), display: "block" }} />{/* 7 Dec: Plumbing by Paul mobile hero scroll (our work) replaces United (never shown) */}
            </Sequence>
            <Sequence from={Math.round(C11 * FPS) + 56} layout="none">{/* 7 Dec: the scroll's last frame holds to FACE5_A */}
              <Freeze frame={55}><OffthreadVideo src={staticFile("real31/r3/paul_mobile_scroll.mp4")} muted style={{ width: 616, height: 616 * (1638 / 780), display: "block" }} /></Freeze>
            </Sequence>
          </div>
        </PhoneShell>
      </div>
    </BrandStage>
  );
};

// ============ S8 the goal again (Db): "? / 5" - how many plumbers by the end of this year (slot reel spins, lands on ?) ============
const GoalAgain: React.FC = () => {
  const t = useT();
  const tSpin = at("actually", idx("how")) - 0.03, tBy = at("by", idx("help")) - 0.03, tLand = at("able") - 0.03; // round 2: spin on "actually", land on "able"
  const s = sp(t, C12 - 2 / FPS, { damping: 16, stiffness: 230, mass: 0.6 }); // no empty entry frame
  const land2 = sp(t, tLand, { damping: 9, stiffness: 260, mass: 0.6 });
  return (
    <BrandStage a={C12} b={FOLLOW_A} breathe={0.05}>
      <Kinetic W={WORDS} from={idx("how")} to={idx("plumbers", idx("how"))} size={104} hideUnspoken style={{ position: "absolute", top: 270, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", fontFamily: FONT,
        fontWeight: 900, letterSpacing: -16, lineHeight: 1, opacity: Math.min(1, s * 2), transform: `translateY(${40 * (1 - s)}px)` }}>
        <div style={{ transform: `scale(${1 + 0.1 * Math.sin(Math.min(1, land2) * Math.PI)})`, background: t >= tLand ? MARKER : "transparent", borderRadius: 28, padding: "0 26px" }}>
          <SlotGlyph t={t} start={tSpin} stop={tLand} size={380} final="?" color={t >= tLand ? "#FFFFFF" : INK} seq={["?", "1", "2", "3", "4", "5"]} />
        </div>
        <div style={{ fontSize: 300, color: CHARCOAL, margin: "0 18px 30px" }}>/</div>
        <div style={{ fontSize: 380, color: INK }}>5</div>
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 92, color: INK, letterSpacing: -2.5,
        opacity: Math.min(1, s * 2) }}>plumber clients</div>
      <Kinetic W={WORDS} from={idx("by", idx("help"))} to={idx("year,")} size={92} hideUnspoken mark={["year"]}
        style={{ position: "absolute", top: 1110, left: 60, right: 60, opacity: t < tBy ? 0 : 1 }} />
    </BrandStage>
  );
};

// ============ S9 "hit that follow button down below." (PsF white IG profile, Follow -> Following click) ============
const PROF_TOP = 540, PROF_W = 900, PROF_X = 90;
const FollowScene: React.FC = () => {
  const t = useT();
  const tF = at("that", idx("hit")) - 0.03; // the tap lands on "that": Follow reads ~0.63 s first, Following holds ~1.28 s to the end
  const press = lerp(t, tF - 0.12, tF, 0, 1) * (t < tF + 0.1 ? 1 : lerp(t, tF + 0.1, tF + 0.2, 1, 0));
  const done = sp(t, tF + 0.04, { damping: 11, stiffness: 320, mass: 0.5 });
  const s = sp(t, FOLLOW_A, { damping: 18, stiffness: 220, mass: 0.6 });
  const k = PROF_W / 1000;
  const btnY = PROF_TOP + 797 * k; // card padding + ring + handle + name + bio + gap + half the button (IgProfile layout)
  const btnX = PROF_X + 56 * k + ((PROF_W - 132 * k) * (1.4 / 2.4)) / 2;
  return (
    <BrandStage a={FOLLOW_A} b={END} breathe={0.02}>
      <Kinetic W={WORDS} from={idx("hit")} to={idx("button")} size={100} mark={["follow"]} style={{ position: "absolute", top: 250, left: 60, right: 60 }} />
      <div style={{ position: "absolute", top: PROF_TOP, left: PROF_X, opacity: Math.min(1, s * 2), transform: `translateY(${(1 - s) * 60}px)` }}>
        <IgProfile w={PROF_W} handle="nick.bennettx" name="Nick" bio="Websites for plumbers" avatar={{ src: CAM, x: 470, y: 790, z: 0.7 }} /* 7 Dec: live cam zoomed OUT so his whole head fits the circle (was z 1.05 = face zoomed in) */ press={press} done={done} />
      </div>
      <Tap x={btnX + 70} y={btnY + 6} t={t} at={tF} />
    </BrandStage>
  );
};

export const Scoreboard: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: BRAND_WHITE }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={C0} b={GOAL_B}><GoalCanvas /></Scene>
      <Scene a={SITE1_A} b={FACE1_A}><SiteOnPhone /></Scene>
      <Scene a={CALLS_A} b={CAL_A}><CallsScene /></Scene>
      <Scene a={CAL_A} b={IG_A}><CalScene /></Scene>
      <Scene a={IG_A} b={FACE3_A}><IgScene /></Scene>
      <Scene a={C8} b={SITE2_A}><Hottest /></Scene>
      <Scene a={SITE2_A} b={C10}><SiteBuild /></Scene>
      <Scene a={C11} b={FACE5_A}><Still /><FlashDip at={C11} /></Scene>
      <Scene a={C12} b={FOLLOW_A}><GoalAgain /></Scene>
      <Scene a={FOLLOW_A} b={END}><FollowScene /></Scene>
      <Caps W={WORDS} chunks={CHUNKS} y={CAP_Y} hide={HIDE} size={58} />{/* 7 Dec review: 58 px */}
      <Audio src={staticFile("e31/r3/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/b3" />
    </AbsoluteFill>
  );
};

