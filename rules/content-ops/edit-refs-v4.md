# Edit refs v4: why our reels look cheap next to the 3 SnapInsta refs (measured 1 Dec 2026)

Written after Nick's 1 Dec review. He said:
- our edits are cheap and generic, nowhere near the 3 main refs (the "SnapInsta" files in Dropbox `CLAUDE EDITOR\03 INSPIRATION`);
- every reel reuses the same components (for example the skewed pink marker that sweeps behind a spoken word);
- sound effects are spammed (one sound over and over) when they should be few, recognisable sounds that mean what is on screen;
- music is effectively missing.

This is research and diagnosis only. No reel was changed. It replaces nothing: `edit-refs-breakdown.md` (measurements of all
refs) and `edit-refs-v3.md` (how the refs SHOW the point) still hold, except where this file says otherwise.

**The 3 refs** (names shortened here):

| Short name | Dropbox file starts with | Length | What it is |
|---|---|---|---|
| **N21** | `SnapInsta.to_AQN21nz5...` | 54.1 s, 24 fps | Jordan Belfort ("Wolf of Wall Street") on cold calls. Talking head at a desk, a podcast mic in front |
| **M8I** | `SnapInsta.to_AQM8I4k1...` | 44.7 s, 30 fps | "Algorithm explained": a creator in a desk chair, then a 30-second dark motion-graphics explainer |
| **PsF** | `SnapInsta.to_AQPsF9_O...` | 27.0 s, 30 fps | "Your IG profile": a creator on a sofa, cinematic shot, alternating with a white IG profile mock-up |

**Method.** The files were downloaded fresh through the Dropbox connector. The analysis covered:
- frames every 0.5 s, plus 12-30 fps strips around every cut;
- ffmpeg scene detection (thresholds 0.2 and 0.08);
- Demucs (htdemucs) to split each soundtrack into voice and "everything else", followed by EBU R128 loudness and 50 ms level curves;
- spectrograms of the non-voice stem, with narrow-band tone tracking and bass drop-out tracking.

The same split and the same scene detection were run on our 8 current finals. Working files are temporary, in the session
scratchpad under `refs4/work/`.

Limits:
- Demucs leaves some voice in the music stem, and the music's own hits can look like effects, so the effect counts are ± 1-2 per reel.
- A spectrogram cannot name an effect for certain; the names below are the closest match.

---

## 1. Shot-by-shot breakdown

### N21: Jordan Belfort, cold calls (54 s)

**Base shot:** a locked-off medium shot. He sits at a dark desk with a podcast mic, against a soft-focus green garden through
glass. Warm, lifted grade with soft contrast and real lens depth of field. The base footage is already "expensive".

| Time | What happens | Transition in / out | Relation to the subject | Sound |
|---|---|---|---|---|
| 0.0 | Hook, "Never open a..." | starts on a light push-in | - | music: sparse plucked intro, no drums |
| 0.6-1.5 | **3D teal iPhone** flies in from upper right, spinning (about 30° → -15°), lands tilted over his head | about 8 frames, motion blur, overshoot | **behind his head** (his head covers the bottom of the phone): person matte | high shimmer/"ding" tone at 1.18 s |
| 1.2 | **"COLD CALL"**, yellow, all caps, on a second line under the white caption | letters pop in staggered, about 6 frames | in front, at chest height | same shimmer |
| 1.9 | Jump cut (he picks up an imaginary phone, "Hi I'm Jordan from XYZ") | hard cut, same framing | - | - |
| 5.6-6.0 | - | - | - | **noise riser → beat drop at 6.0** on "The second you say that": 808 bass and drums start here |
| 8.5 | **"SALESMAN"**, giant yellow caps across his chest, letters stagger in ("LE M N" visible mid-build) | 6 frames | in front | low hit plus shimmer |
| 10.9-11.2 | **Dip to black** with a spotlight from the top | about 0.3 s fade through black | - | music continues |
| 11.2-14.4 | **"Void" scene:** an AI photoreal salesman with a briefcase on a black stage, lit from the top, grain and vignette. Two-tone text: "Nobody cares" yellow, "about your name" grey. Each word fades in with blur | **camera tilt-up with motion blur and a rack focus** (13.0) to the next object: an AI office tower, "The company name" | 2.5D: separate image layers at different depths, a virtual camera moves past them | - |
| 14.4 | Back to Belfort with a scale jump | hard cut | - | - |
| 14.4-16.0 | **Giant "4s" numeral**, white with horizontal scan-line stripes, about 60% of the frame height | fades/scales in over about 6 frames | **behind his head** (matte) | shimmer at 14.86 |
| 17.7-22.6 | **Film clips from "The Wolf of Wall Street"** (DiCaprio at the phones): 3 shots, with captions over them | hard cuts | full frame | - |
| 22.6 | Back to Belfort, "Information **THEY WANT**" in yellow | hard cut | - | - |
| 24.5-26.3 | **3D globe** inside a dashed yellow selection box (a design-tool bounding box) above his head, plus "NOT YOURS" in yellow | pops in about 5 frames | in front, above his head | - |
| 33.2-35 | **Punch-in jump cut** + **giant striped "60s"** behind him, scaling up slowly | cut, then fade/scale | **behind his head** (matte) | - |
| 36.0 | "their full **ATTENTION**" in yellow | pop | in front | shimmer at 36.25 |
| 39.8-44.2 | **Second void scene:** an AI 3D hourglass tumbling in from the bottom left, "One opening begs for a time". The camera **trucks right** past the hourglass (now blurred in the foreground) to a 3D blue diamond, "the other it brings value" | dip in; lateral camera move with depth-of-field blur | 2.5D / 3D objects | - |
| 44.2-54 | Belfort; yellow keyword lines: "first breath", "You're done", "A REAL SHOT", "You got it" | hard cuts | in front | shimmer on most yellow lines (47.2, 50.5, 53.6) |

**Text style.**
- Captions are 2-4 words, white Poppins-like bold with a soft shadow, at chest height.
- Each one cuts in word by word.
- Only one key phrase per sentence gets the yellow (#F7D817) all-caps line, and that line animates letter by letter.

**Camera.**
- Locked shot, with scale jumps of about 10-15% on jump cuts and a slow push on some holds.
- No face tracking.

**B-roll.**
- 2 dark "void" sequences of AI-generated objects (salesman, tower, hourglass, diamond) staged as 2.5D/3D with a virtual camera;
- 3 licensed-looking film clips;
- 2 3D objects (phone, globe) composited into the shot.

**Music.**
- Dark trap/hip-hop instrumental with a plucked intro and an 808 drop at 6.0 s on the first claim.
- About 120 BPM half-time.
- Bed level: -32.9 LUFS against the voice at -14.8 LUFS, so the music sits **about 18 LU under the voice** (median level 14 dB under while he talks).
- **No ducking:** the level in his pauses is within 1 dB of the level under his words, so the bed is mixed low and left alone.

**Sound effects.**
- About 7-8 in 54 s, so **about 1.4 per 10 s**.
- Almost all are **one signature sound**, a short bright shimmer/ding (about 2.2 kHz tone), used **only** when the yellow keyword lands.
- Plus one riser into the drop.
- Level: well under the voice; you feel it more than hear it.
- Sound **means something**: "yellow word = ding". It repeats, but it always means the same thing.

### M8I: "Algorithm explained" (45 s)

**Base shot:** a warm interior, a chair, a window behind him. Shallow depth of field, warm grade, soft key light.

| Time | What happens | Transition | Relation to the subject | Sound |
|---|---|---|---|---|
| 0.0-3.0 | "ALGORITHM **EXPLAINED**" on his chest (yellow + white bold). **Above his head a flow diagram draws itself**: phone node, lines, "Followers / Non-followers" glowing gold rings | lines draw on, rings pop | in front, in the empty wall space above his head (placed in the negative space, not over the face) | sub-bass drone, snare-like hit every about 1.9 s |
| 2.5-3.9 | **Lower-third portrait card:** Adam Mosseri cut out on a hot-pink card, name tag "Adam Mosseri / Instagram's CEO" | card slides and settles | the card sits over the shot, his body visible at the edges | - |
| 3.9-4.4 | **White flash + blur dissolve** into the explainer | overexposure bloom to white, about 4 frames, then a blurred dissolve | - | **noise whoosh 4.2-4.6** |
| 4.4-8.0 | Dark stage (#0A0806, gold glow rising from the bottom): IG logo title "Instagram Algorithm", handwritten subtitle "the rules of the game", **checklist rows that tick yellow one by one** | each row slides in and ticks about 4 frames | full screen | - |
| 7.5 / 8.3 | **Handwritten gold numbers "854K views" / "1M views" with sparkle particles** | write-on with glow | full screen | **whoosh/sparkle 8.3-8.7** |
| 8.5-30.9 | **One continuous infinite canvas.** The flow diagram grows node by node: phone → Followers / Non-followers → "IT'S AN AUDITION" pill → person icons → **counters that roll** (48 → 449 → 500 → 5K → 49K → 343K → 500K views) → profile card with rolling follower numbers → "The Algorithm" gear node → Watch / Like / Send icons with gold underline bars → two comparison cards with animated bars ("LIKES MATTER MORE", "SHARES MATTER MORE") | **a virtual camera pans and zooms across the canvas between nodes, with motion blur on the move (16.4, 21.0, 26.4)** instead of cuts | a **polaroid "source" card** (the original creator's video) sits bottom right the whole time, swapping its picture when the source changes | the music runs on; the build needs no effects |
| 30.9 | **White flash** into "if you're a **New Creator**" + an IG Insights card: "Sends per Reach", counters rolling, **line chart drawing itself**, a **"#1 METRIC" sticker slapped on** with rotation, a handwritten arrow "the most important one" | flash + blur | full screen | **whoosh 30.9-31.3; the music changes section here (kick drum enters at 30.2)** |
| 36.0 | **White flash + blur** back to him, "His #1 tip" in handwriting, **"STRONGER HOOK" yellow with glow/bloom**, a polaroid of the source creator top left | flash | the text glows on his chest | whoosh at 36.0 |
| 41-44 | CTA: "COMMENT THE WORD **"HOOK"**", in **purple with glow** (a second accent used only for the CTA) | pop | on his chest | - |

**Text style.** Three type voices:
- a bold grotesque for statements;
- a **handwritten script** (Caveat-like) for asides and numbers;
- glowing all-caps keywords with outer bloom.

**Colour:** gold for the story, purple only for the CTA.

**Camera.**
- On the talking head: locked, no zooms.
- In the explainer: **a continuous virtual camera** that travels across one big diagram.

**B-roll.**
- A photo of the person mentioned (a cut-out on a brand-colour card);
- real IG UI (profile, insights) rebuilt as motion graphics;
- the source creator's video as a polaroid.

**Music.**
- Dark lo-fi/trap bed with heavy sub bass and a snare/clap backbeat; it **changes section on the big transition** (30.2 s).
- Bed level: -28.9 LUFS against the voice at -14.4 LUFS, so **about 14.5 LU under the voice** (median 12 dB under).
- **No ducking** (pauses within 0.1 dB of the level under speech).

**Sound effects.**
- About 4-5 in 45 s, so **about 1 per 10 s**.
- All of them are **whooshes/sparkles on the big full-screen changes** (flashes and the big number reveal).
- The 30 seconds of diagram build have **no per-node pops**: the music carries it.

### PsF: "Your IG profile" (27 s)

**Base shot:** cinematic medium shot. Shallow depth of field, a bokeh shelf with red accents behind him, muted teal-green grade.
It looks like a cinema camera, not a phone.

| Time | What happens | Transition | Relation to the subject | Sound |
|---|---|---|---|---|
| 0.0 | "If your **profile picture** is a..." Small light words + the **big gold bold keyword**; words fade in one by one with a slight blur | - | text on his chest | sub-bass 808 bed already running |
| 1.07-1.25 | **Match-cut morph:** the whole video frame **shrinks and its corners round until it becomes the round profile picture** inside a white IG profile mock-up; an IG gradient ring draws around it | about 6 frames, a scale + corner-radius morph | the footage itself becomes the UI element | **the bass drops out 0.95-1.4 s**; a light whoosh |
| 1.3-3.6 | White IG profile mock-up ("@shortname", stats, bio rows with emoji bullets, buttons) | hard cut back | full screen | - |
| 3.6-5.0 | **Pyramid diagram on his chest**: grey tiers, the bottom tier **glows red** (with bloom) | fades in | in front of his body, semi-opaque | - |
| 5.0-5.6 | "But if your" + **"p r o fi l e  n a m e"**: a gold keyword arrives with wide letter-spacing that **tracks in** to normal | tracking animation about 8 frames | on his chest | **the bass drops out 5.0-5.5 s, then slams back on the keyword** |
| 6.5-8.0 | "First name + Niche" builds word by word | - | - | - |
| 8.0-9.7 | Profile mock-up: the name field **types itself** ("Adam / Fitness Tra...") | hard cuts | full screen | bass out 8.45-9.05 |
| 9.7-11.2 | Pyramid again, the **second tier lights blue** | hard cut | on his chest | bass out 9.85-10.45 |
| 12.3 | "first line of your **B i o**" (tracking-in gold) | - | - | - |
| 13.1-14.6 | Profile: the bio line types itself | cut | full screen | bass out 12.5-13.0 |
| 14.6-16.2 | Pyramid, **third tier lights yellow** | cut | - | - |
| 16-18.5 | "If the **second line** shows why they should **trust you**" | - | - | bass out 15.95-16.5, 17.35-17.95 |
| 18.8-20.2 | Profile, line 2 types | cut | - | - |
| 20.2-22.9 | Pyramid, the **top tier lights green**: the full pyramid is built | cut | - | bass out 20.0-20.5 |
| 22.9-24.0 | Profile, line 3 types; then **the profile card shrinks onto his chest** as a floating card (24.0-27) | **a card morph back over the face shot** | in front of his chest | the outro: bass stops, a soft tonal tail |

**Text style.**
- Two sizes in one caption: small regular white words and a big bold gold keyword (#EEC413).
- The keywords animate with **letter-spacing (tracking) collapse**.
- No boxes, no pills, no markers.

**Camera:** locked, no zooms; the variety comes from the morph cuts.

**B-roll:** none. Only one recurring diagram (the pyramid) and one recurring UI (the profile) that **change state each time
they come back**. The repetition is a story device: each return adds one tier or one line.

**Music.**
- A loud, modern, sub-heavy 808 instrumental.
- Bed level: -26.4 LUFS against the voice at -14.4 LUFS, so **only about 12 LU under the voice** (median 7 dB under). This is the loudest bed of the three.
- **The bass is muted for 0.4-0.6 s just before each reveal** and comes back on the reveal: 8 drop-outs at irregular times (0.95, 5.0, 8.45, 9.85, 12.5, 15.95, 17.35, 20.0 s). The irregular times mean these were edited in, not part of the loop.
- That is the "sound design" of this reel.

**Sound effects:**
- 2-3 in 27 s (the morph whoosh, the outro tail), so **about 1 per 10 s**.
- The music drop-outs do the job effects would do.

---

## 2. What makes the refs look premium (ranked by how much of the "expensive" feel each one gives)

1. **Music is a real layer of the edit.** A bed 12-18 LU under the voice with no ducking. It is cut to the edit:
   - N21's beat drops on the first claim;
   - M8I's section changes on the big transition;
   - PsF mutes its bass before every reveal.

   Without music the same visuals feel like a slideshow.
2. **Depth: graphics live in the subject's space.** Giant numerals and the 3D phone go **behind his head** (person matte); diagrams sit
   in the empty wall above the head; cards float on the chest. Nothing is just stacked on a flat background.
3. **Continuity instead of slides.** M8I builds ONE diagram for 22 s and moves a camera across it. PsF brings back the same pyramid and
   the same profile, each time one step further. The viewer follows a growing object, not a new card per sentence.
4. **Cinematic transitions that carry meaning:**
   - the frame shrinks into the profile picture (PsF);
   - a white flash with a blur dissolve (M8I);
   - a dip to a spotlit black stage (N21);
   - a camera tilt or truck with motion blur between objects (N21 void scenes).

   Hard cuts are still the default; these special moves are kept for the big chapter changes.
5. **Real or photoreal B-roll with camera moves.** N21: AI-photoreal objects on a black stage, staged in 2.5D with a moving camera,
   depth-of-field blur and grain; film clips of the famous scene. Never a static still with a 6% push.
6. **3D objects** (iPhone, globe, hourglass, diamond) that rotate as they enter, with motion blur and overshoot.
7. **One signature sound per meaning.** N21: the keyword shimmer. M8I: the whoosh only on flashes. About 1-1.5 effects per 10 s.
8. **Restrained typography with hierarchy.**
   - Small light words plus ONE big accent keyword per sentence.
   - The accent keyword has its own entrance: letter stagger, tracking collapse, or glow bloom.
   - A handwritten second typeface for asides and numbers (M8I).
   - No highlighter boxes in any of the 3.
9. **Base footage quality and grade.** Shallow depth of field, a warm or teal grade, soft key light, sometimes grain and vignette. The
   refs start from footage that already looks like cinema.
10. **Counters and live UI.** Rolling numbers (500 → 500K), lines that draw themselves, bio text that types itself, ticks that fill
    in. The UI is alive, not a static screenshot.

---

## 3. Our reels: what they use

Finals checked (read only): the 7 files ending "- v3" in `07-done` plus "Money math 9 - v4" (Skit 7 is out). Code:
- `tools/content/remotion/src/pk31/` (R3/R4/R5/R6/R8/R9/R10 v3);
- Contrarian 2 v3, which is the older `pk29/Contra2v2.tsx`.

### Components per reel (✔ = used; **bold** = repeats in 3 or more reels)

| Component (file) | What it is | BiP 3 (R3) | Edu 4 (R4) | Edu 5 (R5) | Steal 6 (R6) | Audit 8 (R8) | Money 9 (R9) | Edu 10 (R10) | Contra 2 (pk29) |
|---|---|---|---|---|---|---|---|---|---|
| **`LightStage`** (lib31) | the lavender #F6F3F7 full-screen canvas with a slow 6% zoom-out | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | |
| **Kinetic headline** (`Kinetic` lib31 / `KineticP` realsites31) | a top headline whose words go from faint to solid as spoken | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | |
| **Pink marker** (`MarkWipe` / `MarkW` / `Mark` / `MarkBox`) | the skewed hot-pink highlighter behind the key word, white text on it | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | (dark marker boxes) |
| **`Captions31`** (lib31) | small white chest-height captions, 2-frame cut in and out | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | (`Captions` pk29) |
| **`Cam` / `FramedCam`** | the talking head, static framing, or a rounded "framed" face card on the canvas | ✔ | ✔ | ✔ | ✔ | (`LandCam`) | ✔ | ✔ | ✔ |
| **`BrollStill`** (lib31) | ONE static AI/stock photo with a 6% linear push and grain | | ✔ | ✔ | ✔ | ✔ | ✔ | | |
| **"White UI card under the headline"** (ContactForm, GoogleResults, SearchTermsReport, ReviewCard, AccessCard, LsaCard, IgProfile...) | a flat white card with a soft shadow, centred under the headline on the lavender canvas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | (`Glass` dark cards) |
| **`Tap`** (ui31) | a finger-tap circle on a UI button | ✔ | ✔ | ✔ | | | | | |
| `PhoneShell` / `BrowserShell` / `BrowserWindow(P)` | flat phone or browser frames | ✔ | ✔ | | | ✔ | | ✔ | |
| `DarkStage(P)` | near-black + pink glow from the bottom (our M8I copy) | | | | | | ✔ | ✔ | |
| `Polaroid` | a speaker PIP (our M8I copy) | | | | | | ✔ | | |
| `MatteCam` (matte_rvm) | an object behind the subject | | ✔ (phone) | | | | | | |
| Music bed | - | ✔ (at -36 dB) | | | | | | | |
| `FlashDip`, `Grain` on the face shot | exist in lib31 | used by **no** reel | | | | | | | |

**The pattern behind "every reel looks the same":**
- 7 of 8 reels are the same three-part template: face shot → hard cut to the lavender canvas with a top kinetic headline +
  pink-marked word + a white card underneath → hard cut back to the face.
- Only the card content changes.
- The refs never use a highlighter box, a lavender canvas or a "headline over card" slide.
- Our cut rate is not the problem: 1.1-3.6 visual cuts per 10 s, against N21 2.6, PsF 4.4 and M8I 0.7 (it moves a camera instead). The problem is that every cut lands on the same-looking slide.

### Sound files per reel (from `r*_sfx.ts`)

| Sound file | R3 | R4 | R5 | R6 | R8 | R9 | R10 | Total | Repeats? |
|---|---|---|---|---|---|---|---|---|---|
| **whoosh_transition.mp3** | 6 | 3 | 6 | 2 | 2 | 6 | 5 | **30** | **in every reel**, on almost every canvas cut |
| **thump_text.mp3** | 4 | 2 | 1 | 1 | | 4 | | **12** | yes |
| **pop_text.mp3** | | 1 | 2 | | 1 | 3 | 4 | **11** | yes |
| **typing_keys.mp3** | | 1 | 1 | 4 | | | 2 | **8** | yes |
| **click_ui.mp3** | 1 | 1 | 4 | | | | | 6 | yes |
| **ding_key.mp3** | 1 | | | 1 | | 1 | 1 | 4 | yes |
| **wrong_buzzer.mp3** | 2 | | | 1 | | | 2 | 5 | yes |
| **boom_reveal.mp3** | | | 1 | | 1 | 2 | 1 | 5 | yes |
| sparkle_success.mp3 | | 1 | | 1 | 1 | | | 3 | yes |
| notify_message.mp3 | | 1 | | | | | 1 | 2 | |
| cash_register / camera_shutter / swoosh_quick | | 1 | 1 | | 1 | | | 3 | no |
| **Effects in the reel** | 14 | 11 | 16 | 10 | 6 | 16 | 16 | 89 | |
| **Effects per 10 s** | **3.6** | **3.1** | **5.2** | **3.2** | **1.6** | **4.3** | **4.5** | | |

Contrarian 2 v3 has no effects and no music (voice only).

### Effects and music: ours against the refs

| | N21 | M8I | PsF | **Ours (7 reels with effects)** |
|---|---|---|---|---|
| Effects per 10 s | about 1.4 | about 1.0 | about 1.0 | **1.6-5.2, median 3.6** (3-4x the refs) |
| Distinct sounds and their job | 1 signature shimmer = "key word", 1 riser into the drop | whoosh = "big chapter change" | morph whoosh; the music drop-outs do the rest | a whoosh on every cut, thumps/pops on every number and word: the same 3 files make up about 60% of all our effects (53 of 89) |
| Music bed | dark trap, 808 drop on the first claim | dark lo-fi/trap, section change on the big transition | loud 808, bass muted before each reveal | **none in 6 of 7 v3 reels**; R3 has a bed at volume 0.0157 (about 36 dB down, inaudible on a phone); Contra 2 none |
| Bed level against the voice (integrated) | -18 LU | -14.5 LU | -12 LU | non-voice stem at -26 to -33 dB median against the voice, which is only effects and Demucs residue: **no bed** |
| Ducking | none (a low, steady bed) | none | none (but edited drop-outs) | n/a |
| Music cut to the edit | yes | yes | yes | no |

**Correction to `edit-refs-v3.md` §3.** It says "a sound goes on every event, 10 dB under the voice. No silent transitions".
The deeper pass on these 3 refs shows the opposite: **most events have no effect**. The refs' sound design is (a) a music bed that
is always there and is edited to the picture, and (b) about 1 effect per 10 s, from a tiny set of sounds, each with one fixed
meaning. Our "an effect on every event" rule is what produced the spam Nick heard. (For the flag list: this conflicts with the v3
rule and with `sfx-library.md` placement guidance, so Nick should pick the winner; Nick's 1 Dec words already point this way.)

**On "recognisable viral sounds".**
- The 3 SnapInsta refs do not use meme sounds (vine boom, bruh, record scratch); their effects are clean, designed whooshes and shimmers.
- Nick asked for few, recognisable sounds that mean what is on screen. Fitting both together:
  - at most about 1 per 10 s;
  - each sound has one job for the whole reel (for example the keyword sound, the money sound, the wrong-answer sound);
  - a recognisable "viral" sound only where the picture IS that thing (a cash register on the dollar total, a record scratch on "stop").

---

## 4. Gap list: what the refs do that we don't

Tools we have:
- Remotion 4.0.540 (no `@remotion/three` installed yet);
- ffmpeg;
- `tools/content/edit/matte.py` (MediaPipe) and `matte_rvm.py` (Robust Video Matting, proven on Edu 4);
- Higgsfield MCP (images, image-to-video, 3D models, upscaling, Epidemic Sound search/download; never Nick's face);
- Playwright for real site captures.

| # | Technique (ref) | Can we do it? | How (1-2 lines) | Expected gain |
|---|---|---|---|---|
| 1 | **Music bed, edited to the cut** (all 3) | **Yes, partly** | An Epidemic track/loop via Higgsfield `search_sound_effects` / `download_sound_effect`, mixed 12-18 LU under the voice, no ducking. Drop or filter it on the hook claim and on chapter changes; mute the bass 0.4 s before reveals (ffmpeg volume/lowpass automation, or Remotion `<Audio volume={f=>...}>`). **Honest limit:** so far we only found musical loops in the Epidemic SFX catalogue, not full trending songs. A trending IG song added later in the IG app cannot be cut to our edit. Decide with Nick: burn in a cut-to-picture bed, or leave room for an IG song | **Very high.** The single biggest "cheap → premium" step, and Nick named it |
| 2 | **Effect diet: about 1 per 10 s, one meaning per sound** (all 3) | **Yes** | Rewrite the sfx rule: cap at about 1 per 10 s, max 3 distinct sounds per reel, each with one job, no whoosh on ordinary cuts (only on special transitions), no thump on every number. `sfx_check31.py` can enforce the cap | **High.** It removes the spam right away |
| 3 | **Retire the lavender-canvas slide template; build ONE growing object per reel** (M8I diagram, PsF pyramid + profile) | **Yes** | One large Remotion canvas (for example a 3000x5000 px diagram or UI) with a virtual camera (translate + scale with motion blur via `@remotion/motion-blur` or a manual multi-frame blend) moving node to node. Recurring objects change state each time they come back | **High.** It fixes "same components" at the root |
| 4 | **Graphics behind the subject: giant numerals, 3D objects behind the head** (N21) | **Yes** (proven once) | `matte_rvm.py` on the face shots → layer order: background footage, graphic, person matte, captions. Use it on the 1-3 strongest numbers per reel, not everywhere | **High.** Instant depth; it is the most "after-effects" look we can make |
| 5 | **Meaningful transitions:** frame → UI morph (PsF), white flash + blur (M8I), dip to a spotlit black stage (N21) | **Yes** | Remotion: animate the face video's scale, border-radius and position into a UI slot (the avatar circle, the browser hero, the phone screen). `FlashDip` already exists but is unused; add a Gaussian-blur dissolve. 2-3 per reel, on chapter changes only | **Medium-high** |
| 6 | **Moving photoreal B-roll instead of a static still with a 6% push** (N21 void scenes) | **Yes**, with Higgsfield | Higgsfield image → image-to-video (5 s clips: a van pulling up, water on a floor, a phone ringing on a counter, a tool set down). Or AI objects on black, staged as 2.5D layers in Remotion with a truck/tilt camera, depth-of-field blur and grain. Never Nick's face. **Limit:** AI video can look "AI"; check every clip for melted hands or text. No film clips: copyrighted movie scenes are a legal risk for a business account | **Medium-high** |
| 7 | **3D objects that fly in with rotation** (N21 phone, globe, hourglass, diamond) | **Partly** | Fast route: Higgsfield `generate_3d` or `generate_image` (a product shot on transparent/black, `remove_background`) → a Remotion 2.5D spin (rotateY/rotateZ + scale + motion blur). Real 3D: add `@remotion/three` + a GLB from `generate_3d`. Real 3D needs a new dependency and more render time; it has not been tested here | **Medium** |
| 8 | **Typography hierarchy without highlighter boxes** (all 3) | **Yes** | Captions: small light words + ONE big accent keyword per sentence with its own entrance (letter stagger, tracking collapse, glow bloom). Add a second typeface (Caveat is already loaded as `HAND`) for asides and numbers. Retire the pink marker as the default emphasis | **Medium-high.** It directly answers "the same pink marker in every reel" |
| 9 | **Live UI: rolling counters, self-drawing lines, typing fields, ticking checklists** (M8I, PsF) | **Yes** | Remotion interpolate on numbers (count-up with easing), SVG `stroke-dashoffset` line draws, the `Typed` component (exists in ui31b), checklist ticks. Real site captures via Playwright for audits | **Medium** |
| 10 | **Base footage grade and depth** (all 3: shallow depth of field, warm or teal grade, grain, vignette) | **Partly** | ffmpeg/Remotion: a light LUT-style grade (curves, warm highlights, slight teal shadows), a vignette, fine grain at 3-5%. **Fake depth of field:** blur the background through the person matte (matte_rvm) by 4-8 px. **Honest limit:** we cannot turn an iPhone shot in a bright room into cinema-camera footage; lighting and lens on the shoot matter more than the edit. Worth a word with Nick about the shoot setup (one soft key light, darker background, camera further back + zoom) | **Medium.** It lifts every frame |
| 11 | **Signature sound tied to the signature graphic** (N21 shimmer = yellow keyword) | **Yes** | Pick one short sound from Epidemic for "the keyword lands" and use it only there, at about -20 dB under the voice peak | Medium |
| 12 | **Brand-colour cut-out portrait card for a person or company mentioned** (M8I Mosseri card) | **Yes** | A photo (public image or Higgsfield for a generic "homeowner"; never Nick) → `remove_background` → a cut-out on a PK-pink card with a name tag | Low-medium |
| 13 | **Section changes in the music on chapter changes** (M8I at 30 s) | **Yes** | Two Epidemic loops in the same key/tempo, or one track cut at a bar line, switched on the chapter flash | Low-medium |

**What we cannot reach (be honest with Nick):**
- **Cinema-camera base footage.** Shallow depth of field, controlled light and a dark background come from the shoot. The edit can
  only fake part of it (matte blur, grade).
- **Hand-made After Effects 3D scenes at N21 level** (lit 3D objects with real reflections and a camera through a 3D space). We can get close
  with 2.5D layers and Higgsfield renders, but not the same physical lighting, unless we add `@remotion/three` and invest in it.
- **Trending IG songs burned in.** They are copyrighted. Only Epidemic (royalty-free) can be burned in; a song added in the IG app
  is not cut to the picture.
- **Famous film clips** (N21's "Wolf of Wall Street"). They are a copyright risk; replace them with AI or stock B-roll.

---

## 5. Components and sounds to retire (or demote from default to rare)

| Retire / demote | Why | Replace with |
|---|---|---|
| `LightStage` lavender canvas as the default cutaway | in 7/8 reels; the refs never use it; it is the "template" look | one growing canvas per reel (#3), the face shot with graphics in its space (#4), moving B-roll (#6) |
| Kinetic top headline + pink marker (`Kinetic`, `KineticP`, `MarkWipe`, `MarkW`, `Mark`, `MarkBox`) | in 7/8 reels; Nick named the skewed pink marker | typography hierarchy (#8): at most 1 marker moment per reel, if any |
| "White card centred under the headline" layout | the same composition every time | UI that lives in the frame (the frame morphs into it, cards float on the chest, a full-screen UI with a camera move) |
| `BrollStill` (static photo, 6% push) | in 5/7 reels; looks like a slideshow | Higgsfield moving B-roll or 2.5D staged objects |
| `Tap` finger circle | in 3/7 | real cursor or UI state changes only where needed |
| `whoosh_transition.mp3` on every canvas cut (30 uses) | the "spam" Nick heard | no sound on ordinary cuts; a whoosh only on the 2-3 special transitions |
| `thump_text.mp3` / `pop_text.mp3` on numbers and words (23 uses) | the same thump on every number | a music hit or bass drop-out; one signature keyword sound |
| `typing_keys` / `click_ui` on every UI action (14 uses) | too literal, too frequent | keep at most one where the typing IS the point |

---

## 6. Suggested new rules for `pka-video-edit` (not applied: Nick decides)

These would clash with current rules (`edit-refs-v3.md` §3 "a sound on every event", the sfx library placement), so per
CLAUDE.md they need Nick's pick before anything changes:
1. Every reel has a music bed, 12-18 LU under the voice, no ducking, cut to the edit (drop on the hook claim, a switch or drop-out on chapter changes).
2. About 1 sound effect per 10 s at most; at most 3 distinct sounds per reel; each sound has one meaning for the whole reel.
3. No reel reuses the previous reel's main visual device; the lavender canvas and the pink marker are not defaults.
4. Every reel gets at least one depth moment (a graphic behind the subject via matte) and one continuous-object sequence.
5. Graphics live in the subject's space (the wall above the head, the chest, behind the head) before any full-screen cutaway.
