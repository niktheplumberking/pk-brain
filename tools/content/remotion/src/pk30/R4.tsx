// Batch 1 reel #4 "Cut your contact form" (educational, client job). Cut: precise_cut.py --align on a condensed 1.5x
// window proxy (9 takes, last take of each line, end held 0.4 s). The form is a designed generic form (no real company).
// Modes: split (form card on top, Nick lowered), face (Nick 1.45x+), canvas (light canvas cutaway). Voice unprocessed.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WORDS } from "./r4_words";
import { CHARCOAL, CanvasCut, Captions, FONT, FPS, Move, PINK, buildChunks, focusTransform, sp, track, useT } from "../pk29/lib29";
import { CamLayer, PhonePop, Sticker, Typed, inStyle, io } from "./compA";
import { FIELDS, FormCard } from "./r4_form";

export const R4_SECONDS = 1045 / FPS; // 34.833
// v2 (reviewer 29 Nov): quiet stretches > 0.25 s tightened (only frames below -46 dBFS removed); C(0)..C(13) are the
// first edit's cuts, plus one jump cut ("more work | because")
const CUTS = [68, 124, 173, 211, 258, 354, 408, 428, 585, 647, 708, 792, 901, 933].map((f) => f / FPS);
const ALL_CUTS = [...CUTS, 855 / FPS].sort((a, b) => a - b);
const C = (i: number) => CUTS[i];
const at = (w: string, from = 0) => WORDS[WORDS.findIndex((x, k) => k >= from && x.w === w)].s;
const idx = (w: string, from = 0) => WORDS.findIndex((x, k) => k >= from && x.w === w);

type Mode = "split" | "face" | "canvas";
const MODES: [number, Mode][] = [[0, "split"], [C(0), "face"], [C(4), "canvas"], [C(5), "split"], [C(8), "face"], [C(9), "split"], [C(11), "canvas"], [C(13), "face"]];
const modeAt = (t: number) => { let m: Mode = "split"; for (const [a, mm] of MODES) if (t >= a) m = mm; return m; };

// face camera: face at x 480-510, y 570-620 of the 1080x1920 frame
const CAM: Move[] = [
  { t: C(0), z: 1.6, x: 510, y: 840, d: 0 }, // "But why do I ask?"
  { t: 2.45, z: 1.45, x: 510, y: 880, d: 0.8, e: "out" }, // pull out (no graphic until "somebody" 4.22)
  { t: C(1), z: 1.6, x: 690, y: 850, d: 0 }, // phone on the right from "somebody": his face sits left of it
  { t: C(2), z: 1.45, x: 700, y: 880, d: 0 },
  { t: C(3), z: 1.6, x: 690, y: 850, d: 0 },
  { t: C(8), z: 1.5, x: 510, y: 870, d: 0 }, // "But here is where things get interesting": slow push
  { t: 19.733, z: 1.8, x: 510, y: 800, d: 0.9 },
  { t: C(13), z: 1.5, x: 510, y: 870, d: 0 }, // CTA
  { t: at("I'll") + 0.52, z: 1.56, x: 510, y: 870, d: 1.3, e: "inout" }, // small push once the reply card has settled; ends ~0.5 s before the end
];
const faceT = (t: number) => { const v = track(CAM, t); return focusTransform(v.z, v.x, v.y, 540, 960); };
const SPLIT_T = "translate(0px, 330px)";

const SPEC = [
  "Does your *website", "*contact *form", "have too many *boxes?", "But *why", "do I ask?", "Well, you see,", "somebody with *water", "under the *sink",
  "has to *fill", "that *form out", "and they are", "*completely", "*stressed *out.", "Every *extra *box", "is one more", "*reason", "for them to *leave.",
  "So you gotta", "*keep these *only.", "Their *name,", "their *phone *number,", "and *one *box", "that says what", "the *issue is,", "and just *delete",
  "*everything *else.", "But here is where", "things get", "*interesting.", "*Delete", "the *email *box", "as well because", "you're gonna *call",
  "the *customer", "anyways, *right?", "*Fewer *boxes", "simply means", "*more *work", "because *short", "*contact *forms", "always get *filled.",
  "And if you *comment", "the word *SITE,", "I'll *check", "your *website", "and your", "*contact *form.",
];
const CHUNKS = buildChunks(WORDS, SPEC, ALL_CUTS);

const CARD = { x: 70, y: 0, w: 940, h: 740 }; // flush with the top edge: no empty band above it
const keepFields = ["name", "phone", "email", "issue"];
const delRest = (t0: number) => Object.fromEntries(FIELDS.filter((f) => !["name", "phone", "issue", "email"].includes(f.k)).map((f, i) => [f.k, t0 + i * (2 / FPS)]));

/** The form card in split mode: hook scroll, then keep/delete, then email out. */
const SplitForm: React.FC = () => {
  const t = useT();
  if (modeAt(t) !== "split") return null;
  let node: React.ReactNode;
  const h = t < C(0) ? 550 : CARD.h; // hook: he leans in (stray hairs reach ~y 593 on frame 0), so the card stops at 550 (>= 30 px clear)
  if (t < C(0)) {
    node = <FormCard w={CARD.w} h={h} scroll={[0.05, C(0) - 0.15, 1150]} />;
  } else if (t < C(8)) {
    // keep name, phone, issue; delete the rest (email stays for now: "as well" comes later)
    node = <FormCard w={CARD.w} h={CARD.h} lit={{ name: at("name,"), phone: at("phone"), issue: at("issue") }} del={delRest(at("delete"))} dimAt={{ email: at("delete") }}
      keys={[[at("one", idx("number,")) - 0.1, 1000], [at("delete") + 0.3, 0]]} />;
  } else {
    const rest = Object.fromEntries(Object.keys(delRest(0)).map((k) => [k, -10]));
    node = <FormCard w={CARD.w} h={CARD.h} lit={{ name: -10, phone: -10, issue: -10 }} ping={{ phone: at("call") - 0.03 }} del={{ ...rest, email: at("email") }} dimAt={{ email: -10 }} />;
  }
  return (
    <div style={{ position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: h, borderRadius: "0 0 32px 32px", overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,.45)" }}>
      {node}
    </div>
  );
};

/** "call the customer": a ringing phone badge on the form's phone field. */
const CallBadge: React.FC = () => {
  const t = useT();
  const a = at("call") - 0.03, b = C(11);
  const v = io(t, a, b, { damping: 12, stiffness: 300, mass: 0.5 });
  if (!v) return null;
  const ring = Math.sin((t - a) * 22) * 10 * Math.max(0, 1 - (t - a) / 0.8);
  return (
    <div style={{ position: "absolute", left: 820, top: 230, width: 150, height: 150, borderRadius: 99, background: PINK, display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: `0 0 0 ${12 * v.s}px rgba(255,61,139,.25), 0 20px 50px rgba(0,0,0,.35)`, ...inStyle(v.s, v.out, -20) }}>
      <svg width={74} height={74} viewBox="0 0 24 24" style={{ transform: `rotate(${ring}deg)` }}>
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="white" />
      </svg>
    </div>
  );
};

/** Canvas 1 ("Every extra box ..."): boxes stack in, each with a "+1 reason to leave" tag. */
const ExtraBoxes: React.FC = () => {
  const t = useT();
  const a = C(4) + 0.1;
  const n = 4;
  return (
    <div style={{ position: "absolute", left: 120, top: 1010, width: 790 }}>
      {Array.from({ length: n }).map((_, i) => {
        const on = a + 0.35 + i * 0.42;
        const s = sp(t, on, { damping: 15, stiffness: 300, mass: 0.5 });
        if (t < on) return null;
        return (
          <div key={i} style={{ position: "relative", height: 112, marginBottom: 22, transform: `translateY(${30 * (1 - s)}px)`, opacity: Math.min(1, s * 2) }}>
            <div style={{ height: 112, borderRadius: 20, background: "white", border: "2px solid rgba(20,20,20,.12)", boxShadow: "0 12px 30px rgba(20,20,40,.10)",
              display: "flex", alignItems: "center", paddingLeft: 30, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "rgba(20,20,20,.5)" }}>
              {FIELDS[3 + i].label}
            </div>
            <div style={{ position: "absolute", right: -20, top: -16, padding: "8px 18px", borderRadius: 14, background: PINK, color: "white", fontFamily: FONT,
              fontWeight: 900, fontSize: 28, transform: `rotate(${4 - 8 * (i % 2)}deg) scale(${0.6 + 0.4 * s})` }}>+1 reason to leave</div>
          </div>
        );
      })}
    </div>
  );
};

/** Canvas 2 ("Fewer boxes ... always get filled"): the short form fills and sends. */
const ShortForm: React.FC = () => {
  const t = useT();
  const a = C(11) + 0.08;
  const s = sp(t, a, { damping: 18, stiffness: 220, mass: 0.6 });
  const short = FIELDS.filter((f) => ["name", "phone", "issue"].includes(f.k));
  return (
    // whole short form incl. the Send button, drawn 820x640 and scaled 0.85 (697x544): x 191-888, y 1075-1619
    <div style={{ position: "absolute", left: 191, top: 1075, width: 820, height: 640, borderRadius: 42, overflow: "hidden", transformOrigin: "0 0",
      boxShadow: "0 30px 80px rgba(20,20,40,.22), 0 6px 16px rgba(20,20,40,.12)", transform: `translateY(${40 * (1 - s)}px) scale(0.85)`, opacity: Math.min(1, s * 2) }}>
      <FormCard w={820} h={640} fields={short} lit={{ name: at("short") - 0.2, phone: at("contact", idx("short")), issue: at("forms", idx("short")) }} submit={at("filled.") - 0.3} />
    </div>
  );
};

/** CTA: a comment bubble types SITE, then a reply card. Above his head. */
const CommentCTA: React.FC = () => {
  const t = useT();
  const a = at("comment") - 0.04, b = R4_SECONDS + 1;
  const v = io(t, a, b);
  if (!v) return null;
  const r = at("I'll");
  const rs = sp(t, r, { damping: 16, stiffness: 260, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 90, top: 26, width: 900, fontFamily: FONT, ...inStyle(v.s, v.out, -30) }}>{/* ends ~y 270: >= 70 px above his hair */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "white", borderRadius: 30, padding: "22px 30px", boxShadow: "0 20px 50px rgba(0,0,0,.3)" }}>
        <div style={{ width: 64, height: 64, borderRadius: 99, background: "#d9d3dd" }} />
        <div style={{ fontWeight: 900, fontSize: 56, color: CHARCOAL, letterSpacing: 1 }}><Typed at={at("SITE,") - 0.05} text="SITE" cps={18} /></div>
      </div>
      {t >= r ? (
        <div style={{ marginTop: 18, marginLeft: 140, background: "rgba(24,24,22,.9)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 26, padding: "14px 24px",
          color: "white", fontWeight: 800, fontSize: 36, transform: `translateY(${24 * (1 - rs)}px)`, opacity: Math.min(1, rs * 2) }}>
          I'll check your website and<br />your contact form
        </div>
      ) : null}
    </div>
  );
};

export const R4: React.FC = () => {
  const t = useT();
  const m = modeAt(t);
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {m === "canvas" ? null : <CamLayer src="e30/r4/cam.mp4" transform={m === "split" ? SPLIT_T : faceT(t)} />}
      <SplitForm />
      {/* "somebody ... completely stressed out": the form on a phone beside his face */}
      <PhonePop a={at("somebody") - 0.03} b={C(4)} x={650} y={290} w={320} rot={6} from="right">
        <div style={{ transform: "scale(0.31)", transformOrigin: "0 0", width: 1000 }}>
          <FormCard w={1000} h={2200} scroll={[at("fill"), C(3) - 2 / FPS, 700]} />
        </div>
      </PhonePop>
      <Sticker a={at("stressed") - 0.03} b={C(4)} x={560} y={1005} text="stressed out" size={44} rot={-6} />
      <CanvasCut a={C(4)} b={C(5)} WORDS={WORDS} from={idx("Every")} to={idx("leave.")} keyWords={["extra", "leave"]}>
        <ExtraBoxes />
      </CanvasCut>
      <CanvasCut a={C(11)} b={C(13)} WORDS={WORDS} from={idx("Fewer")} to={idx("filled.")} keyWords={["Fewer", "work", "filled"]}>
        <ShortForm />
      </CanvasCut>
      <CommentCTA />
      <Captions WORDS={WORDS} chunks={CHUNKS} layout={(tt) => {
        const mm = modeAt(tt);
        if (mm === "canvas") return null;
        return mm === "split" ? { y: 1420, mode: "two" } : { y: 1330, mode: "two" };
      }} />
      <Audio src={staticFile("e30/r4/voice.wav")} />
    </AbsoluteFill>
  );
};
