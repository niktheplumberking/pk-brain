// "1-star reply" (7 Dec 2026) = "Steal this 6 - v3" (R6v3, delivered 30 Nov) + only Nick's 7 Dec notes:
//   house captions (b7/b1/Caps.tsx: pink + white, a word appears only when said) at ONE y for the whole reel (the hook used a
//   lower y before); kinetic words never show grey upcoming words (hideUnspoken everywhere); sound effects = house set +
//   situational only (5, was 10: extra typing clicks, thump and the disliked sparkle dropped), 8-12 dB under the voice, fresh
//   Higgsfield downloads (sfx33/s6/). No music (v3 had none). Profile circle: the review avatar is the letter "M" (not his face).
// Everything else (cuts, scenes, timing, the review card, typing) is v3 unchanged.
// Batch 1 reel #6 "Steal this reply for your next one-star review." (STEAL-THIS), v3 restyle after Nick's 30 Nov review.
// Scene plan: rules/content-ops/plans/r6v3-plan.md (block by block, ref per component). Built on pk31 (lib31 + ui31b).
// Nick's notes: no big face at the start (opens on the review, full screen); the review reply is shown BIG and real
// (a Google review with the owner reply, full width) so a plumber can read and copy it; no stickers, pills or tiny phones;
// every word changes colour once (no grey -> black -> pink); the reel ends right after the last word.
// Every time comes from the word timings (r6_words31.ts, the 30 Nov re-cut) and the footage cut list. Voice untouched.
// Round after Nick's 30 Nov note ("video needs to start with my face and zoom out a little bit if possible without creating
// black space"): the hook is his face from frame 0. The 9:16 take already uses the camera's full height, so it cannot zoom out
// full screen; the hook therefore uses a WIDER crop of the 4K landscape original (1500 px of 3840 instead of 1216, 0.72x
// instead of 0.89x: his face ~19% smaller) filling the frame width and the bottom 1556 px, with his spoken words as kinetic
// type in the light band above (no empty or black space). The review card now first appears at "Start by writing".
// Pink accent (Nick 30 Nov): highlights are white text on PK pink (pink31.tsx).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, staticFile } from "remotion";
import { WORDS } from "../../pk31/r6_words31";
import { SFX } from "./sfx";
import { Caps } from "../b1/Caps";
import { CHUNKS } from "./chunks";
import { BrollStill, Cam, FPS, FramedCam, GFONT, Scene, Shot, SfxTrack, lerp, useT } from "../../pk31/lib31";
import { Avatar, GStar, enter } from "../../pk31/ui31b";
import { KineticW as Kinetic, MarkW as Mark } from "../../pk31/pink31";

const CAM = "e31/r6/cam.mp4"; // 1620x2880 source scaled to 1080x1920 (same 9:16)
export const REPLY_SECONDS = 940 / FPS; // 31.33: last word "job." ends 31.29 (final pass: 2 silent frames removed at the 8.07 cut)
const F = (f: number) => f / FPS;
// footage cuts (frames) of the re-cut: 77, 103, 242, 324, 496, 588, 717, 859; final pass: frames 242-243 (silence after the
// 8.07 cut) removed, so every cut after C3 is 2 frames earlier
const C1 = F(77), C2 = F(103), C3 = F(242), C4 = F(322), C5 = F(494), C6 = F(586), C7 = F(715), C8 = F(857), END = REPLY_SECONDS;
// 7 Dec review: the last face shot opens with his eyes down to 29.0 (checked frame by frame): the review card holds to FACE_L
const FACE_L = F(871);
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const end = (w: string, from = 0) => WORDS[idx(w, from)].e;

// ---- face windows: full screen only where the take is centred (face x 475-580 in the 1080 layer, face ~600 px wide at 1.0x,
// so no zoom is needed). The opening (he leans back, face very close and left) is covered by the review scene.
// final pass: the hook is full screen on his face too (captions on), see FaceHook
const SHOW: [number, number][] = [[0, C1], [C1, C2], [C3, C4], [FACE_L, END]];
const SHOTS: Shot[] = SHOW.filter(([a]) => a > 0).map(([a, b]) => ({ a, b, z: 1.0, x: 540, y: 960 }));

const CAP_Y = 165; // 7 Dec review: ONE y above his head (hair top >= ~260 px in every face shot after frame 7), clear of his hands, mic and the IG bottom zone

// 7 Dec (coordinator): the lavender/grey LightStage canvas is off-brand; same zoom on brand charcoal #141414, white headline
// text (Kinetic dark), pink accents as before; the white review card keeps its contrast.
const CharStage: React.FC<{ a: number; b: number; children: React.ReactNode; breathe?: number }> = ({ a, b, children, breathe = 0.06 }) => {
  const t = useT();
  const z = lerp(t, a, b, 1.0, 1 - breathe, Easing.bezier(0.33, 0, 0.2, 1));
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
const kin = (from: string, to: string, opts: Partial<React.ComponentProps<typeof Kinetic>> = {}, fromAfter = 0, toAfter = 0) =>
  <Kinetic W={WORDS} from={idx(from, fromAfter)} to={idx(to, toAfter)} size={96} dark {...opts} hideUnspoken
    style={{ position: "absolute", top: 236, left: 60, right: 60, ...(opts.style || {}) }} />;

// ---- typing helper: several segments typed in sequence, one caret at the live end ----
type Seg = { text: string; a: number; dur: number };
const typedText = (t: number, segs: Seg[]) => segs.map((s) => s.text.slice(0, Math.max(0, Math.min(s.text.length, Math.floor(((t - s.a) / s.dur) * s.text.length + 0.001))))).join("");
const Caret: React.FC = () => {
  const t = useT();
  return <span style={{ display: "inline-block", width: 4, height: "1.05em", background: "#1A73E8", marginLeft: 3, verticalAlign: "-0.15em", opacity: Math.floor(t * 4) % 2 ? 0.25 : 1 }} />;
};

// ============ the Google review with the owner reply (Maps / Business Profile layout, generic names) ============
const REVIEW = "Showed up two hours late and charged more than the quote.";
const ReviewCard: React.FC<{ reply: React.ReactNode; active?: boolean; starPop?: number; style?: React.CSSProperties; headMark?: number }> = ({ reply, active, starPop, style, headMark }) => {
  const t = useT();
  const pop = starPop === undefined ? 1 : t < starPop ? 1 : 1 + 0.35 * Math.sin(Math.min(1, (t - starPop) / 0.3) * Math.PI);
  return (
    <div style={{ position: "absolute", left: 50, width: 980, background: "white", borderRadius: 34, padding: "40px 46px 40px", boxSizing: "border-box", fontFamily: GFONT,
      boxShadow: "0 40px 90px rgba(30,30,60,.18), 0 8px 20px rgba(30,30,60,.10)", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Avatar size={100} letter="M" bg="#7B5EA7" />
        <div>
          <div style={{ fontSize: 48, fontWeight: 500, color: "#202124" }}>Mike R.</div>
          <div style={{ fontSize: 34, color: "#70757a" }}>Local Guide · 12 reviews</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 22 }}>
        <span style={{ display: "inline-block", transform: `scale(${pop})` }}><GStar size={58} on /></span>
        {[0, 1, 2, 3].map((k) => <GStar key={k} size={58} on={false} />)}
        <span style={{ fontSize: 34, color: "#70757a", marginLeft: 16 }}>2 weeks ago</span>
      </div>
      <div style={{ fontSize: 50, lineHeight: 1.3, color: "#202124", marginTop: 18 }}>{REVIEW}</div>
      <div style={{ marginTop: 30, background: "#F1F3F4", borderRadius: 24, padding: "28px 34px 32px", border: `3px solid ${active ? "#1A73E8" : "transparent"}` }}>
        <div style={{ fontSize: 42, fontWeight: 500, color: "#202124" }}>
          {headMark !== undefined ? <Mark a={headMark}>Response from the owner</Mark> : "Response from the owner"}
          <span style={{ fontWeight: 400, color: "#70757a" }}>  · just now</span>
        </div>
        <div style={{ fontSize: 60, lineHeight: 1.28, color: "#202124", marginTop: 14, minHeight: 154, whiteSpace: "pre-line" }}>{reply}</div>
      </div>
    </div>
  );
};
// scene entries never start empty: the card is fully opaque on the cut frame and only settles 40 px upward (0.3 s)
// final pass (review: card drop/settle at 19.60 and 23.90): the card sits still at its place on every cut, one continuous card
const slide = (_t: number, _a: number): React.CSSProperties => ({});
const NAME = "Mike,";
const L1 = " sorry this happened to you.";
const L2 = " We do not work this way.";
const L3 = "Please call me directly:\n(555) 014-2290.";

// ============ A hook: his face from frame 0, the wider crop (see top), his words above it ============
// hook_wide.mp4 = original frames 160-236 of the condensed proxy window (source 199.900 s + n/30), crop x 1180-2680 of the
// 3840x2160 take, scaled to 1080x1556; frame-aligned with cam.mp4 (checked: mean abs diff 3.4 at offset 0, >= 7 at +-1).
// Final pass (review + Nick's note "start with my face and zoom out a little bit without black space"): the hook is FULL
// SCREEN on his face. hook_wide.mp4 (1080x1556) fills the 1080x1920 frame at scale 1.234 (its full height, no black edge);
// it opens 1.15x tighter (scale 1.419) and eases out to 1.234 by the cut at C1, where his face (~518 px) matches the next
// take's framing (cam.mp4 at 1.0x, face ~520 px), so there is no jump back in at 2.57 s. Face centre x 490 (hook_wide px),
// eyes y 440. Both end framings fill the frame, and the path between them is a straight line, so every frame fills too.
const HOOK_FILL = 1920 / 1556;
const FaceHook: React.FC = () => {
  const t = useT();
  const p = lerp(t, 0, C1, 0, 1, Easing.bezier(0.33, 0, 0.25, 1));
  const s0 = HOOK_FILL * 1.08, s1 = HOOK_FILL; // 7 Dec review: opening at most 1.08x (was 1.15x)
  const sc = s0 + (s1 - s0) * p;
  const L0 = 540 - 490 * s0, T0 = 560 - 440 * s0;   // start: face centred, eyes at y 560
  const L1 = 540 - 490 * s1, T1 = 0;                // end: full height, top edge at 0
  const left = L0 + (L1 - L0) * p, top = T0 + (T1 - T0) * p;
  if (left > 0.01 || left + 1080 * sc < 1079.99 || top > 0.01 || top + 1556 * sc < 1919.99) throw new Error(`FaceHook leaves the frame at ${t.toFixed(2)}`);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left, top, width: 1080, height: 1556, transformOrigin: "0 0", transform: `scale(${sc})` }}>
        <OffthreadVideo src={staticFile("e31/r6/hook_wide.mp4")} muted style={{ width: 1080, height: 1556 }} />
      </div>
    </AbsoluteFill>
  );
};
export const Hook: React.FC = () => {
  const t = useT();
  const tReply = at("reply") - 0.03;
  return (
    <CharStage a={0} b={C1} breathe={0.04}>
      {kin("Steal", "review.", { mark: ["one-star"] })}
      <ReviewCard style={{ top: 700 }} active={t >= tReply} starPop={at("one-star") - 0.03}
        reply={t < tReply ? <span style={{ color: "#9AA0A6" }}>Write a reply…</span> : <Caret />} />
    </CharStage>
  );
};

// ============ C why: the next customer reads your reply (N21 photoreal still) ============
// 7 Dec review: the B-roll photo sits 250 px lower on brand charcoal, so the caption band at the top (y 165) is clear of her hair
const BROLL_DY = 250;
const BrollLow: React.FC<{ a: number; b: number; src: string; from?: number; to?: number; origin?: string; children?: React.ReactNode }> =
  ({ a, b, src, from = 1.0, to = 1.07, origin = "50% 70%", children }) => {
    const t = useT();
    if (t < a || t >= b) return null;
    const z = lerp(t, a, b, from, to, Easing.linear);
    return (
      <AbsoluteFill style={{ background: "#141414" }}>
        <AbsoluteFill style={{ top: BROLL_DY, overflow: "hidden" }}>
          <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: origin }}>
            <Img src={staticFile(src)} style={{ width: 1080, height: 1920, objectFit: "cover" }} />
          </AbsoluteFill>
        </AbsoluteFill>
        {children}
      </AbsoluteFill>
    );
  };
const Reader: React.FC = () => {
  const t = useT();
  return (
    <BrollLow a={C2} b={C3} src="img31/r6/homeowner.jpg" from={1.0} to={1.06} origin="60% 45%">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 42%, rgba(0,0,0,.62) 66%, rgba(0,0,0,.72) 100%)" }} />
      {/* 7 Dec review: no kinetic text here any more; the reel's captions run on the B-roll at their one place (top) */}
    </BrollLow>
  );
};

// ============ E the reply, written word for word as he says it (Db canvas + the review, full width) ============
const Build: React.FC = () => {
  const t = useT();
  const tAnd = at("and", idx("name")) - 0.03;
  const segs: Seg[] = [
    { text: NAME, a: at("first") - 0.03, dur: 0.35 },
    { text: L1, a: at("sorry") - 0.03, dur: end("you,") - at("sorry") },
    { text: L2, a: at("we") - 0.03, dur: end("way.") - at("we") },
  ];
  const s = typedText(t, segs);
  const typing = t >= segs[0].a && t < end("way.") + 0.3;
  const nm = s.slice(0, NAME.length);
  return (
    <CharStage a={C4} b={C5} breathe={0.03}>
      {t < tAnd ? kin("Start", "name", { mark: ["first", "name"], hideUnspoken: false }) : kin("and", "says", {}, idx("name"))}
      <ReviewCard style={{ top: 600, ...slide(t, C4) }} active={typing}
        reply={<>{s.length === 0 ? <span style={{ color: "#9AA0A6" }}>Write a reply…</span> : null}
          {nm ? <Mark a={at("name") - 0.03}>{nm}</Mark> : null}{s.slice(NAME.length)}{typing ? <Caret /> : null}</>} />
    </CharStage>
  );
};

// ============ F the part most owners get wrong (framed shot + kinetic; "wrong" changes colour once) ============
const Wrong: React.FC = () => (
  <CharStage a={C5} b={C6} breathe={0.03}>
    {kin("Now", "wrong.", { size: 88, hideUnspoken: false })}
    <FramedCam src={CAM} a={C5 - 0.25} b={C6} face={{ x: 540, eyes: 640 }} z={0.92} top={560} h={900} />
  </CharStage>
);

// final pass 30 Nov: the "please call me directly" marker is gone: the line is only complete at frame 715 and the scene
// cuts at 717, so the pink showed for 2 frames and vanished again in the next scene (a double colour change).
// ============ G skip the argument, add "please call me directly" (Db canvas + the same review) ============
const DRAFT = "That’s not what happened…";
const Fix: React.FC = () => {
  const t = useT();
  const tAnd = at("and", idx("public")) - 0.03;
  const tArg = at("argument") - 0.03, tPub = at("public") - 0.03, tPl = at("please") - 0.03;
  const strike = lerp(t, tPub, tPub + 0.3, 0, 1);
  // review round: the wrong line stays 2.3 s; once struck (tPub + 0.3) it holds >= 1.5 s, then fades in the 0.12 s before "please" is typed
  const gone = lerp(t, tPl - 0.12, tPl, 1, 0);
  const l3 = typedText(t, [{ text: L3, a: tPl, dur: end("directly.") - at("please") }]);
  const typing = t >= tPl && t < end("directly.") + 0.3;
  return (
    <CharStage a={C6} b={C7} breathe={0.03}>
      {t < tAnd ? kin("Just", "public", { mark: ["argument"], hideUnspoken: false }) : kin("and", "reply:", { mark: ["add"] }, idx("public"))}
      <ReviewCard style={{ top: 600, ...slide(t, C6) }} active={typing}
        reply={<>{NAME}{L1}{L2}
          {t >= tArg && gone > 0 ? (
            <div style={{ position: "relative", marginTop: 8, color: "#5f6368", opacity: gone, ...enter(t, tArg, 14) }}>
              {DRAFT}
              <div style={{ position: "absolute", left: -6, top: "50%", height: 6, borderRadius: 3, background: "#D93025", width: `${strike * 102}%`, transform: "rotate(-1deg)" }} />
            </div>) : null}
          {t >= tPl ? <div style={{ marginTop: 8 }}>{l3}{typing ? <Caret /> : null}</div> : null}
        </>} />
    </CharStage>
  );
};

// ============ H what the next customer sees: the whole reply, big, to copy (Db canvas + the finished review) ============
const Seen: React.FC = () => {
  const t = useT();
  const tThat = at("that", idx("see")) - 0.03;
  return (
    <CharStage a={C7} b={FACE_L} breathe={0.03}>
      {t < tThat ? kin("Now", "see", { size: 88, hideUnspoken: false }, idx("directly.")) : kin("that", "work.", { size: 88, mark: ["owner", "who", "cares"] }, idx("see"))}
      <ReviewCard style={{ top: 600, ...slide(t, C7) }} headMark={at("owner", idx("you're")) - 0.03}
        reply={<>{NAME}{L1}{L2}<div style={{ marginTop: 8 }}>{L3}</div></>} />
    </CharStage>
  );
};

export const OneStarReply: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={0} b={C1}><FaceHook /></Scene>
      <Scene a={C2} b={C3}><Reader /></Scene>
      <Scene a={C4} b={C5}><Build /></Scene>
      <Scene a={C5} b={C6}><Wrong /></Scene>
      <Scene a={C6} b={C7}><Fix /></Scene>
      <Scene a={C7} b={FACE_L}><Seen /></Scene>
      <Caps W={WORDS} chunks={CHUNKS} y={CAP_Y} hide={[[0, F(7)], [C4, FACE_L]]} size={58} />{/* 7 Dec review: one place above his head (x 160-900); off for the first 7 frames, where the close hook frame fills the top */}
      <Audio src={staticFile("e31/r6/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/s6" />
    </AbsoluteFill>
  );
};

