// "Contact form" (Educational 4, script card edu_form "Cut your contact form"). 7 Dec 2026 fix of the delivered
// "Educational 4 - v3" (pk31/R4v3.tsx @ 6553ba3), Nick's 7 Dec review + BRIEF2:
// 1. SFX: house set only, 5 in 36 s, never the same within 6 s (was 11, three whooshes inside 9 s, a sparkle).
// 2. 7-8 s: the two punch-in "cuts" while he keeps talking (on "form" and "completely") are gone: one still framing for the
//    whole phone-behind-him shot (he stays left of centre for the phone, Nick OK'd).
// 3. CTA reply avatar: a still of his WHOLE head, zoomed out (public/img33/nick_avatar.jpg, cam frame 24.0 s), not a live
//    zoomed crop of his face.
// 4. House captions at ONE y (1350) for the whole reel: dark theme on his face and the sink photo, light theme on the white
//    canvases. The headline text that previewed upcoming words in grey is gone (captions carry the words); the canvases
//    moved up / scaled so nothing sits under the caption line. Captions hide while the "14 boxes!" note is up (one block).
// 5. No music (none was in the master).
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile } from "remotion";
import { WORDS } from "../../pk31/r4_words31";
import { SFX } from "./sfx";
import {
  BrollStill, CANVAS, Cam, FPS, GOLD, HAND, INK, LightStage, MARKER, Scene, Shot, SfxTrack,
  easeInOut, lerp, shotTransform, sp, useT,
} from "../../pk31/lib31";
import { CallBig, ContactForm, Field, IgComments, PhoneShell, Tap } from "../../pk31/ui31";
import { HouseCaptions } from "../../house/Captions";
import { specChunks } from "../../house/chunks";
import { HouseCaptions2 } from "../../house/Captions2";
/** moves a canvas' content up / down and scales it (origin: top centre), so the caption band (top, y ~185-320) stays clear */
const Fit: React.FC<{ dy: number; k?: number; children: React.ReactNode; push?: [number, number, number] }> = ({ dy, k = 1, children, push }) => {
  const t = useT();
  // optional slow LINEAR push [a, b, amount] so a mostly empty canvas never sits frozen (freezedetect)
  const z = push ? k * (1 + push[2] * Math.min(1, Math.max(0, (t - push[0]) / (push[1] - push[0])))) : k;
  return <AbsoluteFill style={{ transformOrigin: "540px 0px", transform: `translateY(${dy}px) scale(${z})` }}>{children}</AbsoluteFill>;
};
const RING: [string, string] = ["#FF3D8B", "rgba(255,61,139,.30)"]; // keep ring in PK pink (was yellow)

const CAM = "e31/r4/cam.mp4";
export const CF_FRAMES = 1078;
export const R4V3_SECONDS = 1078 / FPS; // 35.93: the 30 Nov re-cut minus 2 silent frames at the 22.63 cut (final pass; "form." ends 35.87)
const F = (f: number) => f / FPS;
// final pass: frames 679-680 (silence after the cut) removed, so every cut after C5 is 2 frames earlier
const [C0, C1, C2, C3, C4, C5, C6, C7, , C9] = [71, 278, 379, 433, 619, 679, 741, 827, 943, 978].map(F);
const END = R4V3_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (frame edges) ----
const FORM_A = at("contact"); // = end of "website" (no gap): the scene cut in on frame 22 until the re-review
// re-review 7 Dec: cam frames 0-10 have his eyes down/half shut while he says "Does" (and he is still mid-word when they
// open), so the reel OPENS on the long form phone, tied to the line "Does your website contact form have too many boxes?",
// and his face first shows at C0 ("But why do I ask?"). Audio untouched; one cut fewer in the first 2.4 s.
const OPEN_A = 0;
const SINK_A = snap(at("somebody") - 0.03); // N21 still: "somebody with water under the sink"
const PHONE_A = snap(at("has") - 0.03); // face + the form on a phone beside his head (the old 6-11 s spirit)
const CALL_A = snap(at("call") - 0.03); // "call the customer anyways, right?" -> iOS call screen
const SHORT_A = snap(at("because", idx("work")) - 0.03); // "because short contact forms always get filled."
// eyes on the lens at every shot start (review 7 Dec): the graphic before the shot holds until he is on the lens
// (measured on the frames: 6.23 eyes closed to ~6.5, 12.63 down to ~12.97, 27.57 closed to ~27.97); audio untouched
const EYE1 = PHONE_A + F(10), EYE2 = C2 + F(11), EYE3 = C7 + F(13);
// face windows (captions on)
const SHOW: [number, number][] = [[C0, SINK_A], [EYE1, C1], [EYE2, C3], [C4, C5], [C6, CALL_A], [EYE3, SHORT_A]];

// ---- camera: static framing per shot inside the caps (opening <= 1.08x, face <= 1.30x). Face measured per segment (Haar,
// 1080 space): x 499-522, y 670-753, w ~300. Centred everywhere except the phone-beside-head shot, which frames him left on
// purpose so the phone has room (logged departure). ----
const SHOTS: Shot[] = [
  { a: 0, b: FORM_A, z: 1.08, x: 500, y: 960 },
  { a: C0, b: SINK_A, z: 1.2, x: 510, y: 959, push: { at: snap(at("Well,") - 0.1), d: 0.5, z: 1.26, why: "'Well, you see': the answer starts" } },
  { a: PHONE_A, b: C1, z: 1.15, x: 610, y: 969 }, // 7 Dec: one still framing (the 2 punch-ins looked like fake cuts)
  { a: C2, b: C3, z: 1.22, x: 521, y: 900 },
  { a: C4, b: C5, z: 1.2, x: 499, y: 961, push: { at: snap(at("interesting.") - 0.25), d: 0.5, z: 1.28, why: "'where things get interesting': the twist" } },
  { a: C6, b: CALL_A, z: 1.22, x: 515, y: 965 },
  { a: C7, b: SHORT_A, z: 1.2, x: 518, y: 986, push: { at: snap(at("more", idx("means")) - 0.1), d: 0.5, z: 1.26, why: "'more work': the payoff of fewer boxes" } },
];

// ---- house captions: ONE y for the whole reel; theme by scene. Review 7 Dec: at 1350 they covered his hands and mic; his
// head top is at y >= 350 in every face shot, so the captions sit in the top band (line 1 y 220, line 2 ends ~y 320) and
// the canvases keep that band free. ----
const CAP_Y = 220;
const SPEC = [
  "Does your website", "contact form", "have too many", "*boxes?",
  "But why", "do I ask?", "Well, you see,",
  "somebody with", "water under", "the sink",
  "has to fill", "that form", "out and they", "are completely", "stressed out.",
  "Every extra box", "is one more", "reason for them", "to leave.",
  "So you gotta", "keep these only.",
  "Their name,", "their phone", "number,", "and one box", "that says what", "the issue is,", "and just delete", "everything else.",
  "But here is", "where things", "get interesting.",
  "Delete the email", "box as well",
  "because you're gonna", "call the customer", "anyways, right?",
  "Fewer boxes", "simply means", "more work",
  "because short", "contact forms", "always get filled.",
  "And if you", "comment the word", "*SITE, |", "I'll check your", "website and your", "contact form.",
];
const W = WORDS as unknown as { w: string; s: number; e: number }[];
const CUTS = [C0, SINK_A, PHONE_A, C1, C2, C3, C4, C5, C6, CALL_A, C7, SHORT_A, C9];
const CHUNKS = specChunks(W, SPEC, { cuts: [...CUTS, END], mergeChars: 24, lineChars: 22, minDur: 0.8 });
const LIGHT: [number, number][] = [[OPEN_A, C0], [C1, EYE2], [C3, C4], [C5, C6], [CALL_A, EYE3], [SHORT_A, C9], [C9, 99]];
const theme = (t: number) => (LIGHT.some(([a, b]) => t >= a && t < b) ? "light" : "dark") as "light" | "dark";
// the "14 boxes!" note + phone tell the point; from the moment Nick's reply lands, the comment card's own reply text carries
// "I'll check your site and form" (one attention block, review 7 Dec)
// while a graphic is held over a shot start (EYE2, EYE3) the captions wait for his face (no chunk split by the hold)
const HIDE: [number, number][] = [[PHONE_A, C1], [C2, EYE2], [C7, EYE3], [at("I'll") - 0.03, 99]];

// ---- the plumber site's contact form (generic) ----
const LONG: Field[] = [
  { label: "First name" }, { label: "Last name" }, { label: "Email" }, { label: "Phone number" }, { label: "Street address" }, { label: "City" },
  { label: "State", kind: "select" }, { label: "Zip code" }, { label: "Property type", kind: "select" }, { label: "Preferred date" },
  { label: "Preferred time", kind: "select" }, { label: "How did you hear about us?", kind: "select" }, { label: "Company name" },
  { label: "Describe the issue", kind: "area" },
];
const TRIM: Field[] = [
  { label: "Full name" }, { label: "Phone number" }, { label: "Email" }, { label: "Street address" }, { label: "City" }, { label: "Zip code" },
  { label: "How did you hear about us?", kind: "select" }, { label: "What's the issue?", kind: "area" },
];
const FOUR: Field[] = [{ label: "Full name" }, { label: "Phone number" }, { label: "Email" }, { label: "What's the issue?", kind: "area" }];

const Card: React.FC<{ x: number; y: number; w: number; s: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 44, overflow: "hidden", background: "#fff",
    boxShadow: "0 40px 100px rgba(20,20,50,.16), 0 10px 26px rgba(20,20,50,.10)" }}>
    {/* final pass (review: no empty canvas on a cut, no card drop/settle): the card is fully there and still from the cut frame (s kept for callers) */}
    {children}
  </div>
);

// ============ S1 hook: "contact form have too many boxes?" (main_components phone card on the Db canvas): an endless form ============
const LongFormPhone: React.FC = () => {
  const t = useT();
  // calm entrance (Nick: "pops too fast"): 0.8 s ease-out rise from 160 px, no spring overshoot; fully opaque on the cut
  // frame (final-pass review: the canvas must not open empty, frame 22 showed only a ghost of the phone)
  const s = lerp(t, OPEN_A, OPEN_A + 0.8, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const fade = 1;
  const scroll = lerp(t, at("form") + 0.25, C0, 0, 560, easeInOut); // starts once the phone has nearly settled; stops before the Send button leaves white below
  return (
    <LightStage a={OPEN_A} b={C0} breathe={0.03}>
      <Fit dy={29} k={0.78}>
      <div style={{ position: "absolute", top: 440, left: (1080 - 701) / 2, opacity: fade, transform: `translateY(${(1 - s) * 160}px) scale(${0.97 + 0.03 * s})` }}>
        <PhoneShell w={660}>
          <div style={{ position: "absolute", top: 90, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
            <ContactForm accent={INK} sentBg={MARKER} w={660} title="Request service" fields={LONG} rowH={150} fs={1.35} scroll={scroll} />
          </div>
        </PhoneShell>
      </div>
      </Fit>
    </LightStage>
  );
};

// ============ S2 N21 still: "somebody with water under the sink" ============
const SinkStill: React.FC = () => (
  <BrollStill a={SINK_A} b={EYE1} src="img31/r4/sink.jpg" from={1.0} to={1.07} origin="40% 30%">
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.45) 38%, rgba(0,0,0,0) 56%)" }} />
  </BrollStill>
);

// ============ S3 face + the form on a phone BEHIND him (Nick 30 Nov: layered behind his back, 3D look). The phone rises from
// behind his shoulder, tilted in perspective, and his head and shoulder stay in front of it (person matte layer on top, same
// shot transform as Cam, so every punch-in cut moves him and his matte together). The pink hand note stays drawn on top. ============
const MATTE_F0 = 180; // matte webm = cam frames 180-281 (covers PHONE_A frame 187 .. C1 frame 278)
const MatteCam: React.FC = () => {
  const t = useT();
  const s = SHOTS.find((k) => t >= k.a && t < k.b);
  if (!s) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: shotTransform(s, t) }}>
      <Sequence from={MATTE_F0} layout="none">
        <OffthreadVideo src={staticFile("e31/r4/matte_phone.webm")} transparent muted style={{ width: 1080, height: 1920 }} />
      </Sequence>
    </AbsoluteFill>
  );
};
const PhoneBeside: React.FC = () => {
  const t = useT();
  const rise = lerp(t, PHONE_A, PHONE_A + 0.6, 0, 1, Easing.bezier(0.2, 1.1, 0.35, 1)); // eases up from behind him, tiny settle
  const fade = lerp(t, PHONE_A, PHONE_A + 0.12, 0, 1, Easing.linear);
  const scroll = lerp(t, at("fill"), C1, 0, 760, easeInOut);
  const tS = PHONE_A + 0.45; // the note lands with the phone and holds to the cut (review: >= 1.8 s)
  const draw = lerp(t, tS, tS + 0.45, 0, 1);
  const hand = sp(t, tS, { damping: 14, stiffness: 240, mass: 0.6 });
  return (
    <>
      <div style={{ position: "absolute", top: 250, left: 500, width: 380, perspective: 1600, opacity: fade,
        transform: `translateY(${(1 - rise) * 640}px)` }}>
        <div style={{ transform: "rotateY(-22deg) rotateX(4deg) rotateZ(7deg)", transformOrigin: "30% 60%", filter: "drop-shadow(-18px 30px 40px rgba(0,0,0,.35))" }}>
          <PhoneShell w={380}>
            <div style={{ position: "absolute", top: 52, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
              <ContactForm accent={INK} sentBg={MARKER} w={380} title="Request service" fields={LONG} rowH={240} fs={2.1} scroll={scroll} />
            </div>
          </PhoneShell>
        </div>
      </div>
      <MatteCam />
      {t >= tS ? (
        <div style={{ position: "absolute", top: 1060, left: 555, width: 330, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 96, color: GOLD,
          lineHeight: 1, textShadow: "0 3px 14px rgba(0,0,0,.55)", opacity: Math.min(1, hand * 2), transform: `rotate(-4deg) scale(${0.85 + 0.15 * hand})` }}>
          14 boxes!
          <svg width={300} height={40} viewBox="0 0 440 40" style={{ display: "block", margin: "2px auto 0", overflow: "visible" }}>
            <path d="M8 26 C 120 6, 260 34, 432 12" fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" pathLength={1}
              strokeDasharray={1} strokeDashoffset={1 - draw} style={{ filter: "drop-shadow(0 3px 8px rgba(0,0,0,.5))" }} />
          </svg>
        </div>
      ) : null}
    </>
  );
};

// ============ S4 "Every extra box is one more reason for them to leave." (Db canvas): boxes pile up, then all fly away ============
const EXTRA = ["Email", "Street address", "Zip code", "Preferred time", "How did you hear about us?", "Company name"];
const ExtraBoxes: React.FC = () => {
  const t = useT();
  // the boxes fly out on "leave." but finish exactly on the (held) cut to his face, so the canvas is never empty (review 7 Dec)
  const t0 = at("extra") - 0.03, t1 = at("them") - 0.03, tL = Math.max(at("leave.") - 0.03, EYE2 - 0.38 - 5 * 0.035 - 0.02);
  const step = (t1 - t0) / (EXTRA.length - 1);
  return (
    <LightStage a={C1} b={EYE2} breathe={0.03}>
      <Fit dy={-119} push={[C1, EYE2, 0.06]}>
      {EXTRA.map((label, i) => {
        const on = i === 0 ? C1 : t0 + i * step;
        const s = i === 0 ? 1 : sp(t, on, { damping: 14, stiffness: 280, mass: 0.5 }); // 7 Dec: box 1 is there on the cut frame (no empty canvas)
        const fly = lerp(t, tL + i * 0.035, tL + i * 0.035 + 0.38, 0, 1, easeInOut);
        if (t < on) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 110, top: 470 + i * 140, width: 860, height: 118, borderRadius: 22, background: "#fff",
            border: "3px solid #CED4DD", boxShadow: "0 14px 34px rgba(20,20,50,.10)", display: "flex", alignItems: "center", paddingLeft: 36, boxSizing: "border-box",
            fontFamily: "Roboto, Arial, sans-serif", fontSize: 44, color: "#6b7480", opacity: Math.min(1, s * 2) * (1 - fly),
            transform: `translate(${fly * 1100}px, ${(1 - s) * 40 + fly * 60}px) rotate(${fly * (i % 2 ? 14 : -10)}deg) scale(${0.9 + 0.1 * s})` }}>
            {label}
          </div>
        );
      })}
      </Fit>
    </LightStage>
  );
};

// ============ S5 "Their name, their phone number, and one box ... the issue ... delete everything else." (real form card) ============
const Trim: React.FC = () => {
  const t = useT();
  const s = sp(t, C3, { damping: 18, stiffness: 220, mass: 0.6 });
  const kAt = [at("name,") - 0.03, at("phone", idx("their", idx("name,"))) - 0.03, at("box", idx("one", idx("number,"))) - 0.03];
  const tIssue = at("issue") - 0.03;
  const keepIdx = [0, 1, 7];
  const tD = at("delete") - 0.03;
  return (
    <LightStage a={C3} b={C4} breathe={0}>
      {/* final pass: a LINEAR slow breathe over the whole 6.2 s scene (LightStage's eased breathe was at rest from 19.67) */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, C3, C4, 1, 0.97, Easing.linear)})` }}>
      <Fit dy={77} k={0.777}>
      <Card x={90} y={390} w={900} s={s}>
        <ContactForm accent={INK} sentBg={MARKER} w={900} title="Request service" fields={TRIM} rowH={132} fs={1.15} ring={RING}
          keep={(i) => { const k = keepIdx.indexOf(i); return k < 0 ? 0 : sp(t, kAt[k], { damping: 12, stiffness: 260, mass: 0.5 }); }}
          gone={(i) => ([3, 4, 5, 6].includes(i) ? lerp(t, tD, tD + 0.34, 0, 1, easeInOut) : 0)} />
      </Card>
      </Fit>
      </AbsoluteFill>
    </LightStage>
  );
};

// ============ S6 "Delete the email box as well" (the same card: email is struck, then removed) ============
const EmailGone: React.FC = () => {
  const t = useT();
  const s = sp(t, C5, { damping: 18, stiffness: 240, mass: 0.6 });
  const tE = at("email") - 0.03, tA = at("as", idx("box", idx("email"))) - 0.03;
  return (
    <LightStage a={C5} b={C6} breathe={0.02}>
      <Fit dy={-78}>
      <Card x={90} y={460} w={900} s={s}>
        <ContactForm accent={INK} sentBg={MARKER} w={900} title="Request service" fields={FOUR} rowH={150} fs={1.2} ring={RING} keep={(i) => (i === 2 ? 0 : 1)}
          strike={(i) => (i === 2 ? lerp(t, tE, tE + 0.3, 0, 1) : 0)} gone={(i) => (i === 2 ? lerp(t, tA, tA + 0.35, 0, 1, easeInOut) : 0)} />
      </Card>
      </Fit>
    </LightStage>
  );
};

// ============ S7 "call the customer anyways, right?" (iOS outgoing call) ============
const CallScene: React.FC = () => {
  const t = useT();
  const s = sp(t, CALL_A, { damping: 18, stiffness: 190, mass: 0.7 });
  return (
    <LightStage a={CALL_A} b={EYE3} breathe={0.03}>
      <Fit dy={57} k={0.75}>
      <div style={{ position: "absolute", top: 420, left: (1080 - 721) / 2, transform: `translateY(${(1 - s) * 600}px)` }}>
        <PhoneShell w={680} dark><CallBig w={680} name="Sarah Miller" status="calling mobile…" initials="SM" t={t} a={CALL_A} /></PhoneShell>
      </div>
      </Fit>
    </LightStage>
  );
};

// ============ S8 "because short contact forms always get filled." (the 3-box form fills and sends) ============
const SHORT: Field[] = [{ label: "Full name", value: "Sarah Miller" }, { label: "Phone number", value: "(512) 555-0193" }, { label: "What's the issue?", kind: "area", value: "Leak under the kitchen sink" }];
const ShortForm: React.FC = () => {
  const t = useT();
  const s = sp(t, SHORT_A, { damping: 18, stiffness: 230, mass: 0.6 });
  const T = [at("short") - 0.03, at("contact", idx("short")) - 0.03, at("forms", idx("short")) - 0.03];
  const D = [0.3, 0.34, 0.8];
  const tF = at("filled.") - 0.03;
  return (
    <LightStage a={SHORT_A} b={C9} breathe={0.02}>
      <Fit dy={-137}>
      <Card x={90} y={520} w={900} s={s}>
        <ContactForm accent={INK} sentBg={MARKER} w={900} title="Request service" fields={SHORT} rowH={160} fs={1.25} keep={() => 0}
          typed={(i) => lerp(t, T[i], T[i] + D[i], 0, SHORT[i].value!.length + 1, (x) => x)} sent={sp(t, tF, { damping: 12, stiffness: 260, mass: 0.5 })} />
      </Card>
      </Fit>
    </LightStage>
  );
};

// ============ S9 CTA: the real IG comments sheet: "SITE" is typed, sent, posted, and Nick's reply lands on "I'll" ============
const CTA_W = 960, CTA_H = 900, CTA_X = 60, CTA_Y = 500;
const CtaScene: React.FC = () => {
  const t = useT();
  const s = sp(t, C9, { damping: 18, stiffness: 210, mass: 0.7 });
  const tSite = at("SITE,") - 0.05;
  const typed = lerp(t, tSite, tSite + 0.24, 0, 4.6, (x) => x);
  const tSend = tSite + 0.3;
  const press = lerp(t, tSend - 0.06, tSend, 0, 1) * (t < tSend + 0.06 ? 1 : 0);
  const posted = sp(t, tSend + 0.04, { damping: 16, stiffness: 260, mass: 0.5 });
  const replied = sp(t, at("I'll") - 0.03, { damping: 16, stiffness: 240, mass: 0.6 });
  const k = CTA_W / 1000;
  const sendX = CTA_X + CTA_W - 40 * k - 18 * k - 42 * k, sendY = CTA_Y + CTA_H - 44 * k - 55 * k;
  return (
    <LightStage a={C9} b={END} breathe={0.02}>
      <Fit dy={-118} push={[C9, END, 0.04]}>{/* slow push: the card never sits frozen while the captions wait (review 7 Dec) */}
      <div style={{ position: "absolute", left: CTA_X, top: CTA_Y, transform: `translateY(${(1 - s) * 140}px)` }}>{/* opaque from the cut frame (slides up 140 px) */}
        <IgComments w={CTA_W} h={CTA_H} creator="nick.bennettx" word="SITE" typed={typed} sendPress={press} posted={posted} replied={replied}
          reply="I'll check your site and form." replyFs={37} replyIndent={40} avatar={{ img: "img33/nick_avatar.jpg" }} />
      </div>
      <Tap x={sendX} y={sendY} t={t} at={tSend} />
      </Fit>
    </LightStage>
  );
};

export const ContactFormReel: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: CANVAS }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={OPEN_A} b={C0}><LongFormPhone /></Scene>
      <Scene a={SINK_A} b={EYE1}><SinkStill /></Scene>{/* final pass: hard cut, no white flash (the whoosh carries it) */}
      <Scene a={EYE1} b={C1}><PhoneBeside /></Scene>
      <Scene a={C1} b={EYE2}><ExtraBoxes /></Scene>
      <Scene a={C3} b={C4}><Trim /></Scene>
      <Scene a={C5} b={C6}><EmailGone /></Scene>
      <Scene a={CALL_A} b={EYE3}><CallScene /></Scene>
      <Scene a={SHORT_A} b={C9}><ShortForm /></Scene>
      <Scene a={C9} b={END}><CtaScene /></Scene>
      <HouseCaptions2 W={W} chunks={CHUNKS} y={CAP_Y} theme={theme} hide={HIDE} size={58} />
      <Audio src={staticFile("e31/r4/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/r4" />{/* final pass: library sounds only, no gain-envelope rows (EnvSfx had none left) */}
    </AbsoluteFill>
  );
};

export const CF_TIMELINE = { C0, C1, C2, C3, C4, C5, C6, C7, C9, END, FORM_A, SINK_A, PHONE_A, CALL_A, SHORT_A, SHOW, HIDE, CHUNKS: CHUNKS.map((c) => ({ a: +c.a.toFixed(3), b: +c.b.toFixed(3), text: c.text, br: c.br })) };
