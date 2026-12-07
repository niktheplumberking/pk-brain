// "Who owns your website" (7 Dec 2026) = "Edu 10 - v4" (R10v4, approved by Nick 7 Dec) + only the 7 Dec house rules:
//   NO music of any kind (Nick); house captions (b7/b1/Caps.tsx: pink + white, a word appears only when said, face shots only as
//   before); the DM avatar fits his whole head (live cam zoomed out, z 0.16, was 0.27 = face zoomed in); sound effects = house set
//   + situational (5, was 7: the click and the processed boom dropped, the '24' boom is now the house thump), 8-12 dB under the
//   voice, fresh Higgsfield downloads (sfx33/e10/); Mike's Plumbing hero with name/logo, phones and owner name under charcoal bars (not signed yet)
//   (Nick 7 Dec 13:09 UTC: our clients' names/logos may show). Everything else is the approved v4.
// Batch 1 reel #10 "Do you actually own your plumbing website?" (EDUCATIONAL), v4 = the v2 Nick saw on 30 Nov ("Edu 10 - v2.mp4",
// R10v3.tsx @ 31c437b) with ONLY his notes applied (Nick 1 Dec: v3 was rebuilt and got worse):
//   1. S1 shows OUR real work: the Mike's Plumbing (Riverside) preview we built, Playwright capture, sharp, never blurred
//      (the made-up "Your Plumbing Co." page is gone; the URL stays the generic yourplumbing.com of the story);
//   2. the DM header near the end shows the real him: his LIVE facecam in the round avatar instead of the "N" letter (Nick liked
//      the live cam inside the profile in v2 and called the 150 px IG still "a blurry picture" in v3);
//   3. sound effects cut to 6 distinct library sounds that mean what is on screen, ~16-17 dB under the voice (no repeats);
//   4. (v4 had a music bed here: removed 7 Dec, Nick: no music of any kind)
//   Pink-accent compat only (shared lib31 GOLD/MARKER turned pink on 30 Nov, after v2): white text on every pink marker/badge,
//   pink tile borders instead of the leftover yellow rgba.
// Everything else (cuts, scenes, captions, timing) is v2 unchanged. Original v3 header:
// Batch 1 reel #10 "Do you actually own your plumbing website?" (EDUCATIONAL), v3 restyle after Nick's 30 Nov review.
// Scene plan: rules/content-ops/plans/r10v3-plan.md (block by block, ref per component). Built on pk31 (lib31 + ui31b).
// Every time comes from the word timings (r10_words31.ts, the 30 Nov re-cut) and the footage cut list. Voice untouched
// (loudness.sh after render). No component from snap_AQNt0, no dark-glass pills/cards.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, staticFile } from "remotion";
import { WORDS } from "../../pk31/r10v4_words31";
import { SFX } from "./sfx";
import { Caps } from "../b1/Caps";
import { CHUNKS } from "./chunks";
import { Cam, DarkStage, FONT, FPS, GFONT, GOLD, INK, Kinetic, LightStage, Scene, Shot, SfxTrack, lerp, sp, useT } from "../../pk31/lib31";
import { BrandDark, BrandStage, CARD_SHADOW } from "../../pk31/brand31";
import { ChromeError, IgCommentBar, Typed, enter } from "../../pk31/ui31b";
import { BrowserWindowP, MarkW } from "../../pk31/realsites31";

const CAM = "e31/r10/cam.mp4";
export const OWNS_SECONDS = 1069 / FPS; // 35.633, the 30 Nov re-cut
const F = (f: number) => f / FPS;
// footage cuts (frames) of the re-cut: 62, 213, 272, 342, 416, 524, 713, 759, 855, 902
const C0 = F(62), C1 = F(213), C4 = F(416), C5 = F(524), C6 = F(713), C7 = F(759), C8 = F(855), C9 = F(902), END = OWNS_SECONDS;
const idx = (w: string, from = 0) => { const k = WORDS.findIndex((x, j) => j >= from && x.w === w); if (k < 0) throw new Error(`word ${w}`); return k; };
const at = (w: string, from = 0) => WORDS[idx(w, from)].s;
const snap = (t: number) => Math.round(t * FPS) / FPS;

// ---- scene boundaries (frame edges) ----
const SETUP = C0; // canvas from "If your agency holds your domain…" (the hook stays on his face)
const ADMIN = C5; // canvas from "Ask the agency who has the admin logins"
const C2 = F(272); // "Look up …": the lookup canvas
const FEND = snap(at("secure") - 0.03); // closing face shot from "secure your website as a plumber business owner." (restored to ~32.98, the ending Nick liked)
const BOTH_E = snap(at("24") - 0.03 + 1.8); // "24 hours" holds 1.8 s (reading rule), into the comment line
// 7 Dec review: the 7.10 face shot opens with his eyes off the lens (checked frame by frame): the setup canvas holds to 7.467
const FACE2_A = F(224);
// 7 Dec re-review: the 13.87 shot blinks and looks down to 14.57: the lookup canvas holds to 14.60 (eyes on the lens)
const FACE4_A = F(438);
const SHOW: [number, number][] = [[0, C0], [FACE2_A, C2], [FACE4_A, C5], [FEND, END]]; // face windows (captions on)
// entries never start empty: a scene's main card is fully opaque on the cut frame and only settles upward
const slide = (t: number, a: number, dy = 40): React.CSSProperties => ({ transform: `translateY(${dy * (1 - lerp(t, a, a + 0.3, 0, 1))}px)` });

// ---- camera: one static centred framing per shot, capped (opening <= 1.08x, face <= 1.30x). Source face centre x 524-549,
// y ~710; the fill limit y >= 960/z keeps him centred horizontally (x 540) at every zoom. Pushes only on a reason word.
const zy = (z: number) => Math.ceil((960 / z) * 10) / 10; // highest framing the fill allows (face as high as possible)
const SHOTS: Shot[] = [
  { a: 0, b: C0, z: 1.08, x: 540, y: zy(1.08) }, // hook (laptop lid closes in the first 0.3 s)
  { a: C1, b: C2, z: 1.2, x: 540, y: zy(1.2) }, // "Here's the first thing you should check."
  { a: C4, b: C5, z: 1.15, x: 540, y: zy(1.15), push: { at: at("much,") - 0.03, d: 0.6, z: 1.28, why: "much, much scarier" } },
  { a: FEND, b: END, z: 1.15, x: 540, y: zy(1.15), push: { at: at("business") - 0.03, d: 0.6, z: 1.25, why: "closing beat: who it is for (Nick liked the old ending push)" } },
];

// ---- captions: ONE line of 1-3 words at ONE fixed y (1240), only on face shots ----
const CAP_Y = 470; // 7 Dec review: one y above his head (hair top >= ~570 in every face shot), off his hands at chest height; was 1350 // per-reel y (pk31 §1): clear of his hands at chest height, line bottom above IG UI

const KIN_TOP = 236; // kinetic line block on canvases (below the IG top band)
const kin = (from: string, to: string, opts: Partial<React.ComponentProps<typeof Kinetic>> = {}, fromAfter = 0, toAfter = 0) =>
  <Kinetic W={WORDS} from={idx(from, fromAfter)} to={idx(to, toAfter)} size={96} hideUnspoken {...opts}
    style={{ position: "absolute", top: KIN_TOP, left: 60, right: 60, ...(opts.style || {}) }} />;

// ============ S1 setup: the site at its domain, then gone (Db canvas + Chrome window) ============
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
const MikesHero: React.FC = () => {
  const k = 920 / 1440;
  return (
    <div style={{ position: "relative", width: 920, height: 620 }}>
      <Img src={staticFile("real31/r10v4/mikes_desk_970.jpg")} style={{ width: 920, height: 620, display: "block" }} />
      {MIKE_BARS.map(([x, y, w, h], i) => <div key={i} style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, background: "#141414", borderRadius: 4 }} />)}
    </div>
  );
};
const Setup: React.FC = () => {
  const t = useT();
  const tGo = at("go") - 0.03, tYour = at("your", idx("domain,")) - 0.03 - 0.06, tMom = at("moment") - 0.03 - 0.06;
  const gone = t >= tGo;
  const glitch = gone ? lerp(t, tGo, tGo + 0.18, 1, 0) : 0;
  return (
    <BrandStage a={SETUP} b={FACE2_A}>
      {t < tYour ? kin("If", "domain,", { mark: ["domain"] }) : t < tMom ? kin("your", "them", { mark: ["go"] }, idx("domain,")) : kin("the", "paying.", { mark: ["stop", "paying"] }, idx("them"))}
      <div style={{ position: "absolute", top: 500, left: 80, ...slide(t, SETUP, 50), transform: `${slide(t, SETUP, 50).transform ?? ""} scale(${lerp(t, tMom, FACE2_A, 1, 1.07, (x) => x)})`, transformOrigin: "50% 30%" }}>{/* review 1 Dec: 30 px lower so the pink headline markers clear the window; 7 Dec review: linear push from "moment" so the longer hold never freezes */}
        <BrowserWindowP w={920} url="yourplumbing.com" tab={gone ? "yourplumbing.com" : "Plumber in Riverside, CA"} pageH={620} urlMark={at("domain,") - 0.03}>
          {/* v4: OUR real work, the Mike's Plumbing preview we built (Playwright 1440 x 970 desktop -> 920 x 620, sharp, no blur) */}
          {gone ? <ChromeError w={920} domain="yourplumbing.com" /> : <MikesHero />}
          {glitch > 0 ? <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(0deg, rgba(255,255,255,${0.9 * glitch}) 0 6px, rgba(0,0,0,${0.15 * glitch}) 6px 9px)`,
            transform: `translateX(${Math.round(18 * glitch * (Math.floor(t * 60) % 2 ? 1 : -1))}px)` }} /> : null}
        </BrowserWindowP>
      </div>
    </BrandStage>
  );
};

// ============ S2 check 1: domain lookup (Db canvas + lookup card in the ICANN Lookup layout) ============
const Row: React.FC<{ k: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ k, children, style }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 0", borderTop: "2px solid #ECEEF1", ...style }}>
    <span style={{ fontSize: 34, color: "#5f6368" }}>{k}</span>
    <span style={{ fontSize: 40, color: "#202124", fontWeight: 500 }}>{children}</span>
  </div>
);
const Lookup: React.FC = () => {
  const t = useT();
  const tLook = at("Look") - 0.03, tReg = at("registered") - 0.03, tTheir = at("their") - 0.03, tProb = at("problem.") - 0.03, tThat = at("that", idx("name,")) - 0.03, tAnd = at("and", idx("to,")) - 0.03;
  const card = lerp(t, C2, C2 + 0.3, 0, 1); // opaque on the cut frame, settles upward
  return (
    <BrandStage a={C2} b={FACE4_A} breathe={0.04}>
      {t < tAnd ? kin("Look", "to,", { mark: ["domain"], size: 90, style: { left: 30, right: 30 } })
        : t < tThat ? kin("and", "name,", { mark: ["their"] }, idx("to,"), idx("to,"))
        : kin("that", "problem.", { mark: ["problem"] }, idx("name,"))}
      <div style={{ position: "absolute", top: 610, left: 80, width: 920, background: "white", borderRadius: 34, padding: "40px 46px 26px", boxSizing: "border-box", fontFamily: GFONT,
        boxShadow: CARD_SHADOW, transformOrigin: "50% 0", transform: `translateY(${50 * (1 - card)}px) scale(${1.1 * lerp(t, tProb, FACE4_A, 1, 1.05, (x) => x)})` }}>{/* 7 Dec re-review: linear push after "problem." so the longer hold never sits still */}
        <div style={{ fontSize: 44, fontWeight: 500, color: "#202124" }}>Domain lookup</div>
        <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
          <div style={{ flex: 1, height: 96, borderRadius: 12, border: `3px solid ${t >= tLook ? "#1A73E8" : "#DADCE0"}`, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 42, color: "#202124" }}>
            {t < tLook ? <span style={{ color: "#9AA0A6" }}>Enter a domain name</span> : <Typed text="yourplumbing.com" a={tLook} dur={0.5} />}
          </div>
          <div style={{ height: 96, padding: "0 34px", borderRadius: 12, background: "#1A73E8", color: "white", fontSize: 36, fontWeight: 500, display: "flex", alignItems: "center" }}>Lookup</div>
        </div>
        <div style={{ marginTop: 30, ...enter(t, tReg, 24) }}>
          <div style={{ fontSize: 30, fontWeight: 500, color: "#1A73E8", letterSpacing: 1, marginBottom: 6 }}>DOMAIN INFORMATION</div>
          <Row k="Name">YOURPLUMBING.COM</Row>
          <Row k="Registrant">
            {t < tTheir ? <span style={{ color: "#BDC1C6" }}>…</span> :
              <span style={{ ...enter(t, tTheir, 14), display: "inline-block", fontSize: 46, fontWeight: 700 }}><MarkW a={tProb}>Your Agency LLC</MarkW></span>}
          </Row>
        </div>
      </div>
    </BrandStage>
  );
};

// ============ S3 check 2: who has the admin logins (two real-UI cards) ============
const AccessRow: React.FC<{ letter: string; name: string; role: string; bg: string; red?: boolean; style?: React.CSSProperties }> = ({ letter, name, role, bg, red, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 0", borderTop: "2px solid #ECEEF1", ...style }}>
    <span style={{ width: 70, height: 70, borderRadius: 99, background: bg, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 500, flex: "none" }}>{letter}</span>
    <span style={{ fontSize: 40, color: style?.color ?? "#202124", flex: 1 }}>{name}</span>
    <span style={{ fontSize: 34, color: red ? "#D93025" : "#5f6368", fontWeight: red ? 500 : 400 }}>{role}</span>
  </div>
);
const AccessCard: React.FC<{ title: string; sub: string; icon: React.ReactNode; who: [string, string, string]; fillAt: number; youAt: number; style: React.CSSProperties }> = ({ title, sub, icon, who, fillAt, youAt, style }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 100, width: 880, background: "white", borderRadius: 30, padding: "30px 40px 8px", boxSizing: "border-box", fontFamily: GFONT,
      boxShadow: "0 30px 70px rgba(20,20,20,.14), 0 6px 16px rgba(20,20,20,.08)", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, paddingBottom: 18 }}>
        {icon}
        <div><div style={{ fontSize: 38, fontWeight: 500, color: "#202124" }}>{title}</div><div style={{ fontSize: 30, color: "#5f6368" }}>{sub}</div></div>
      </div>
      {t < fillAt ? <AccessRow letter="?" name="Who has the login?" role="" bg="#DADCE0" style={{ color: "#9AA0A6" }} />
        : <AccessRow letter={who[0]} name={who[1]} role={who[2]} bg="#5f6368" style={enter(t, fillAt, 12)} />}
      {t >= youAt ? <AccessRow letter="Y" name="You" role="No access" bg="#1A73E8" red style={enter(t, youAt, 16)} /> : null}
    </div>
  );
};
const Store: React.FC = () => (
  <svg width={66} height={66} viewBox="0 0 24 24"><rect x={1} y={1} width={22} height={22} rx={6} fill="#1A73E8" /><path d="M6 10.5V18h12v-7.5M5 10.5l1.4-4h11.2l1.4 4z" fill="none" stroke="white" strokeWidth={1.6} strokeLinejoin="round" /><path d="M10 18v-4h4v4" fill="none" stroke="white" strokeWidth={1.6} /></svg>
);
const Globe: React.FC<{ size?: number; color?: string; bg?: string }> = ({ size = 66, color = "white", bg = "#3C4043" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">{bg !== "none" ? <rect x={1} y={1} width={22} height={22} rx={6} fill={bg} /> : null}
    <circle cx={12} cy={12} r={6.5} fill="none" stroke={color} strokeWidth={1.5} /><path d="M5.5 12h13M12 5.5c2 2 2.8 4.2 2.8 6.5S14 16.5 12 18.5M12 5.5C10 7.5 9.2 9.7 9.2 12s.8 4.5 2.8 6.5" fill="none" stroke={color} strokeWidth={1.3} /></svg>
);
const Admin: React.FC = () => {
  const t = useT();
  const tG = at("Google") - 0.03, tW = at("website.", idx("Google")) - 0.03, tBec = at("Because") - 0.03, tNot = at("not", idx("do", idx("Because"))) - 0.03;
  const tIts = at("it's", idx("them,")) - 0.03;
  return (
    <BrandStage a={ADMIN} b={C7} breathe={0.04}>
      {t < tBec ? kin("Ask", "logins", { mark: ["admin", "logins"] }) : t < tIts ? kin("Because", "them,", { mark: ["not"] })
        : kin("it's", "website.", { mark: ["not"], size: 110 }, idx("them,"), idx("them,"))}
      {/* 7 Dec review: after "it's not your website" the cards push in slowly (linear), so the scene never sits still (was a 1.1 s near-freeze) */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, tIts, C7, 1, 1.06, (x) => x)})`, transformOrigin: "50% 55%" }}>
      <AccessCard title="Google Business Profile" sub="People and access" icon={<Store />} who={["A", "Your Agency LLC", "Primary owner"]} fillAt={tG} youAt={tNot}
        style={{ top: 520, ...slide(t, ADMIN, 60) }} />
      <AccessCard title="yourplumbing.com" sub="Website admin · Users" icon={<Globe />} who={["A", "Your Agency LLC", "Administrator"]} fillAt={tW} youAt={tNot + 0.1}
        style={{ top: 920, ...slide(t, ADMIN, 60) }} />
      </AbsoluteFill>
    </BrandStage>
  );
};

// ============ S4 payoff: both, in less than 24 hours (M8I dark gold) ============
const Key: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx={8} cy={12} r={4.2} fill="none" stroke={GOLD} strokeWidth={1.5} /><path d="M12.2 12H21M18 12v3M15.5 12v2.2" fill="none" stroke={GOLD} strokeWidth={1.5} strokeLinecap="round" /></svg>
);
const Both: React.FC = () => {
  const t = useT();
  const tB = at("both") - 0.03, t24 = at("24") - 0.03, tLess = at("less") - 0.03;
  const s24 = sp(t, t24, { damping: 11, stiffness: 190, mass: 0.7 });
  const tile = (label: string, icon: React.ReactNode, d: number) => (
    <div style={{ width: 420, height: 290, borderRadius: 34, border: "3px solid rgba(255,61,139,.42)", background: "rgba(255,61,139,.05)", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 18, opacity: t < tB + d ? 0.32 : 1, boxShadow: t < tB + d ? "none" : "0 0 28px rgba(255,61,139,.10)" }}>
      {icon}<div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "white", letterSpacing: -1.5 }}>{label}</div>
    </div>
  );
  return (
    <BrandDark>
      {/* review 1 Dec: the payoff held still for 1.6 s; a slow continuous push (1.00 -> 1.14 over the scene) keeps it alive (freezedetect n=0.003 clean) */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, C7, BOTH_E, 1, 1.14)})`, transformOrigin: "50% 45%" }}>
      <Kinetic W={WORDS} from={idx("And")} to={idx("both")} size={88} dark gold={["both"]} hideUnspoken weight={800}
        style={{ position: "absolute", top: 236, left: 70, right: 70 }} />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
        {tile("Domain", <Globe size={130} color={GOLD} bg="none" />, 0)}
        {tile("Admin logins", <Key size={130} />, 0.08)}
      </div>
      <div style={{ position: "absolute", top: 800, left: 0, right: 0, textAlign: "center", fontFamily: FONT, color: "white" }}>
        <div style={{ fontWeight: 800, fontSize: 88, letterSpacing: -2, ...enter(t, tLess, 20) }}>in less than</div>
        <div style={{ fontWeight: 900, fontSize: 300, letterSpacing: -12, lineHeight: 1, color: GOLD, textShadow: `0 0 ${36 * s24}px rgba(255,61,139,.32)`,
          opacity: t < t24 ? 0 : Math.min(1, s24 * 2.5), transform: `scale(${0.7 + 0.3 * s24})` }}>24</div>
        <div style={{ fontWeight: 900, fontSize: 110, letterSpacing: -4, marginTop: -16, ...enter(t, t24 + 0.12, 16) }}>hours</div>
      </div>
    </AbsoluteFill>
    </BrandDark>
  );
};

// ============ S5 CTA: comment OWNER (Db canvas + IG comment bar) ============
const Comment: React.FC = () => {
  const t = useT();
  const bar = lerp(t, BOTH_E, BOTH_E + 0.3, 0, 1);
  return (
    <BrandStage a={BOTH_E} b={C9} breathe={0.03}>
      {kin("Now", "word", { mark: ["comment"], style: { top: 330 } })}
      <div style={{ position: "absolute", top: 680, left: 45, transform: `translateY(${60 * (1 - bar)}px)` }}>
        <IgCommentBar w={990} text="OWNER" a={at("OWNER,") - 0.05} dur={0.3} />
      </div>
    </BrandStage>
  );
};

// ============ S6 CTA: the checklist arrives in the DMs (Db canvas + IG DM) ============
// v4: the DM header (ui31b IgDmThread layout, unchanged) shows Nick's LIVE facecam in the round avatar instead of the "N"
// letter: a static crop of cam.mp4 at the reel's own time (he is talking as the DM arrives), face centred, never upscaled.
const IGF = "-apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif";
const AV = { x: 530, y: 720, z: 0.16 }; // 7 Dec: whole head in the circle (head ~x 390-670, y 510-890 in cam.mp4); was z 0.27 (face zoomed in). // face centre in cam.mp4 (Haar, closing segment) and the crop scale inside the 77 px circle
const IgDmThreadCam: React.FC<{ w: number; name: string; children: React.ReactNode }> = ({ w, name, children }) => {
  const k = w / 920;
  const s = 84 * k;
  return (
    <div style={{ width: w, background: "white", borderRadius: 40 * k, overflow: "hidden", fontFamily: IGF, boxShadow: CARD_SHADOW }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 * k, padding: `${26 * k}px ${34 * k}px`, borderBottom: "1px solid #EFEFEF" }}>
        <span style={{ width: s, height: s, borderRadius: 99, flex: "none", overflow: "hidden", display: "inline-block", position: "relative", background: "#ddd",
          boxShadow: `0 0 0 ${s * 0.05}px white, 0 0 0 ${s * 0.1}px #FF3D8B` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0",
            transform: `translate(${s / 2 - AV.x * AV.z}px, ${s / 2 - AV.y * AV.z}px) scale(${AV.z})` }}>
            <OffthreadVideo src={staticFile(CAM)} muted style={{ width: 1080, height: 1920 }} />
          </div>
        </span>
        <div>
          <div style={{ fontSize: 38 * k, fontWeight: 700, color: "#000" }}>{name}</div>
          <div style={{ fontSize: 28 * k, color: "#8E8E8E" }}>Active now</div>
        </div>
      </div>
      <div style={{ padding: `${30 * k}px ${34 * k}px ${36 * k}px` }}>{children}</div>
    </div>
  );
};
const ITEMS = ["Domain in your name", "Google profile owner", "Website admin login"];
const Dm: React.FC = () => {
  const t = useT();
  const tMsg = at("I'll") - 0.02;
  // rows land from "send you" so each holds to the face shot (33.0) for the reading rule: 2.5 / 2.3 / 2.1 s
  const r0 = at("you", idx("send")) - 0.03;
  const rows = [r0, r0 + 0.21, r0 + 0.41];
  const card = lerp(t, C9, C9 + 0.3, 0, 1);
  return (
    <BrandStage a={C9} b={FEND} breathe={0.03}>
      {t < at("on", idx("checklist")) - 0.03 ? kin("I'll", "checklist", { mark: ["checklist"] }) : kin("on", "to", { mark: ["everything"], size: 88 }, idx("checklist"), idx("do", idx("checklist")))}
      <div style={{ position: "absolute", top: 480, left: 80, transform: `translateY(${50 * (1 - card)}px)` }}>
        <IgDmThreadCam w={920} name="Nick">
          <div style={{ minHeight: 560 }}>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 22 }}>
              <div style={{ padding: "18px 40px", borderRadius: 44, background: "#3797F0", color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 1 }}>OWNER</div>
            </div>
            <div style={{ display: "inline-block", padding: "22px 32px", borderRadius: 40, background: "#EFEFEF", fontSize: 40, color: "#000", ...enter(t, tMsg, 20) }}>Here’s your full checklist</div>
            <div style={{ marginTop: 22, borderRadius: 30, border: "2px solid #EFEFEF", padding: "28px 32px 10px", ...enter(t, tMsg + 0.12, 20) }}>
              <div style={{ fontFamily: FONT, fontSize: 46, fontWeight: 800, color: INK, letterSpacing: -1 }}>Website ownership checklist</div>
              {ITEMS.map((it, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "20px 0", borderTop: i ? "2px solid #F2F2F2" : "none", marginTop: i ? 0 : 14, ...enter(t, rows[i], 18) }}>
                  <span style={{ width: 62, height: 62, borderRadius: 99, background: GOLD, color: "#FFFFFF", fontFamily: FONT, fontWeight: 900, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{i + 1}</span>
                  <span style={{ fontFamily: FONT, fontSize: 42, fontWeight: 700, color: INK, letterSpacing: -0.6 }}>{it}</span>
                </div>
              ))}
            </div>
          </div>
        </IgDmThreadCam>
      </div>
    </BrandStage>
  );
};

export const WhoOwns: React.FC = () => {
  const t = useT();
  const faceOn = SHOW.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {faceOn ? <Cam src={CAM} shots={SHOTS} /> : null}
      <Scene a={SETUP} b={FACE2_A}><Setup /></Scene>
      <Scene a={C2} b={FACE4_A}><Lookup /></Scene>
      <Scene a={ADMIN} b={C7}><Admin /></Scene>
      <Scene a={C7} b={BOTH_E}><Both /></Scene>
      <Scene a={BOTH_E} b={C9}><Comment /></Scene>
      <Scene a={C9} b={FEND}><Dm /></Scene>
      <Caps W={WORDS} chunks={CHUNKS} y={CAP_Y} size={58} hide={[[SETUP, FACE2_A], [C2, FACE4_A], [ADMIN, FEND]]} />
      <Audio src={staticFile("e31/r10/voice.wav")} />
      <SfxTrack rows={SFX} dir="sfx33/e10" />
    </AbsoluteFill>
  );
};

