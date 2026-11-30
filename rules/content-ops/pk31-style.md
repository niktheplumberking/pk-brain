# pk31 style guide: how to build a v3 reel (batch 1: #3 #4 #5 #6 #8 #10)

This guide is the house style after Nick's 30 Nov review and the independent review of the #9 pilot.
- Reference build: `tools/content/remotion/src/pk31/R9v3.tsx`, library `pk31/lib31.tsx`.
- Plan example: `plans/r9v3-plan.md`.
- Why each rule exists (ref study and research): `edit-refs-v3.md`.
- Gate images: `audit/edit-gate/r9v3/`.
- If this guide and a skill disagree, the skill `pka-video-edit` wins. Flag the clash.
- Never use anything from snap_AQNt0.

## 0. Build order per reel
1. **Inputs.** Take the re-cut from `/tmp/claude-0/edit/b1v3/r<N>/` (`cam.mp4`, `voice.wav`, `words.json`, `report.json` `cuts_out_f`).
   - Copy `cam.mp4` and `voice.wav` to `public/e31/r<N>/` (gitignored).
   - Write the words to `src/pk31/r<N>_words31.ts`.
2. **Flags.**
   - Run `python3 tools/content/mindreader/make_beats.py words.json beats.json "reel N v3"`.
   - Label the beats from the words. Use the labels hook, setup, announce, demo, claim, steps, payoff and cta.
   - Run `node tools/content/mindreader/flag_cut.mjs none beats.json`. It writes `flags.json` next to the beats file.
3. **Plan.** Write `plans/r<N>v3-plan.md` block by block before any code. For each block give:
   - words;
   - what is SHOWN, and which ref it comes from;
   - why it explains the point;
   - hold;
   - sfx;
   - camera;
   - captions on or off.
4. **Code.**
   - Write `src/pk31/R<N>v3.tsx` by copying the structure of R9v3. Every time in it comes from `at("word")` and the cut list, never a typed second.
   - Register it in `Root.tsx`.
5. **Fact flags.** Any number on screen that you could not verify goes in the plan under "Facts to check".
6. **Sound effects.**
   - Download fresh Epidemic Sound files through Higgsfield into `public/sfx31/r<N>/`. One download covers one video.
   - Write a plan JSON.
   - Run `python3 tools/content/edit/sfx_level.py public/e31/r<N>/voice.wav public/sfx31/r<N> plan.json src/pk31/r<N>_sfx.ts`.
   - Add a row per file to `sound-credits.md`.
7. **Render, then loudness.**
   - Render: `npx remotion render src/index.ts R<N>v3 out/r<N>v3.mp4 --color-space=bt709`.
   - Loudness: `bash tools/content/edit/loudness.sh out/r<N>v3.mp4 out/r<N>v3_l.mp4`. It must print `pass=yes`.
8. **Check.**
   - Make a contact sheet at 2 fps.
   - Check each scene at full size.
   - Run the caption checker (§1).
   - Run the sfx check: mix minus the aligned voice, with each effect 8-12 dB under the voice.
   - Make side-by-side gate images against the refs.
   - Commit (git pull first). Delete temporary frames.

## 1. Captions (review round 3; `Captions31` + `buildChunks31` already do this)
- **ONE line of 1-3 words, at ONE fixed y for the whole reel.**
  - The y is 1350 (70.3% H). It clears a prop held at chest height (the #9 paper's bottom edge is about 1295), and the line bottom (about 1396) stays above IG's bottom UI (≤ 1420).
  - Before you choose the y, measure the props in the hook: render stills with gridlines every 50 px.
  - One size: 84 px Urbanist 800. No two-tier layout, no bigger keyword size. Max about 18 characters.
- **SYNC WINS over every reading target.**
  - A chunk appears exactly on its first word's onset and never leaves before its last word ends.
  - It stays on through the silence until the next chunk (or the window end).
  - Every word lights on its own onset.
- **Karaoke makes exactly ONE change per word.**
  - Upcoming words are white at 55% with a soft dark shadow, so they read on his white shirt. Never use grey.
  - A spoken word is charcoal at 100% with a white glow.
  - A keyword may use the accent colour, still with that single change.
  - No marker box, no blur, no slide or scale. A chunk cuts in and out over 2 frames.
- **Reading targets: ≥ 0.7 s and ≤ 20 characters/s (Netflix adult).**
  - Reach them only by merging words in SPEC (keeping 1-3 words per chunk) or through silence. Never move a chunk off its words.
  - When he speaks faster than the rule (the #9 hook runs at about 27 characters/s spoken), log the misses in the plan.
  - Check: `python3 tools/content/edit/capcheck31.py <words.json> <R.tsx> "<a-b,…face windows>"`. It prints every chunk with `MISS` reasons.
- **Captions appear only on full-screen face shots.** Framed shots and scenes carry his words as kinetic type (§4).

## 2. Camera and the framed shot
- **Full-screen face shots:** the opening is at most 1.08x and every face shot is at most 1.30x. No punch-ins.
  - The frame fills when x ≥ 540/z, x ≤ 1080 - 540/z, y ≥ 960/z and y ≤ 1920 - 960/z (`shotTransform` throws otherwise).
  - Use one static framing per shot. A push needs a reason word and `push.why`, and stays inside the cap.
- **THE fix for any off-centre take is the framed shot (`FramedCam`).** Refs: the main_components phone card plus the Db canvas.
  - His video sits inside a 930x940 rounded frame (86% of the width), at top 510, on the light canvas, with a 3% breathing scale.
  - The video is cropped inside the frame so his face is centred and his eyes sit on the frame's upper third. The crop is static: never track his face (Nick hated the face-following in #5).
  - Kinetic type of his sentence sits above the frame (88-100 px, with a marker on the 1-2 key words).
  - Choose the scale inside the frame (`z`) so face.x × z ≥ 465 to centre him exactly. If that would make the face larger than about 1.4x, use the largest z ≤ 1.4; the face then sits left of centre (logged).
  - Measure face x and eyes y with a Haar face + eye detector (see `w9/an` or the snippet in the #9 plan) before choosing.
  - #9 uses it for the turn, the claim and the payoff. The hook stays full screen.
- If the footage shows something confusing (a paper flip, a stop, a reach), start the shot after it or cover it with the next scene.

## 3. Face against shown
- **Face on screen 25-50% of the reel**, counting framed shots. #9 is 30%: the hook full screen; the turn, claim and payoff framed.
- Every number, noun, process or comparison goes full screen.
- **Dark-glass pills, cards and stickers: at most 10% of moments.** #9 uses 0.
- **The polaroid PIP of Nick (M8I):** at most about 4 s per reel, only inside one explainer scene.
  - Place it at x < 900 and y < 1500 (clear of IG's right buttons and bottom UI).
  - Frame his face from the first frame, eyes on the upper third. If he moves (sits down), interpolate the measured eyes over time.
  - #9 uses x 64, y 1228, w 170, z 0.3.
  - **Exception (Nick 30 Nov):** when Nick asks for it, the polaroid may stay through a whole calculation (longer than ~4 s).
    #9 keeps it for the whole grid + equation (Nick: "keep it throughout the whole calculation effect").
  - **Crop must always fill the window:** clamp the focus to x in [w/2/z, 1080 - w/2/z] and y in [h/2/z, 1920 - h/2/z]
    (#9: x ≥ 284), or the video's edge shows as a dark strip. After a footage cut use a static crop (no face-follow drift).

## 4. Scene types (pick by what the words need)

| Scene | Ref | Use for | Look | Sizes |
|---|---|---|---|---|
| **Light canvas** (`LightStage`) | Db | One number, one name, one comparison | `#F6F3F7` background, slow breathe-out zoom, charcoal type, yellow highlighter on 1-2 words | key number 300-420 px; kinetic line 100-120 px; spoken label ≥ 80 px |
| **Dark gold explainer** (`DarkStage`) | M8I | Math, a process, counts, "how it works" | `#0A0806`, gold radial glow, grain, Caveat gold for hand notes | key number 330-380 px gold with glow; icons ≥ 120 px; Caveat ≥ 88 px |
| **Photoreal still** (`BrollStill`) | N21 | A physical idea ("before you touch a wrench") | Higgsfield image, Ken Burns 1.0 → 1.08, grain, a white flash dip in | number 210 px; kinetic ≥ 82 px |
| **Real-UI replica** (`LsaCard`, Google results card) | Db UI cards, main_components | "these ads", "ranking on Google", any app or site | Real layout measured from a Playwright capture; generic business names; no verified badges or check marks | card 860-920 px wide; result titles ≥ 48 px |
| **Face with captions** | De, PsF | The hook, or any human beat whose take is centred | Static framing within the caps (§2) | captions §1 |
| **Framed shot** (`FramedCam`) | main_components card + Db | Human beats from off-centre takes: turn, claim, payoff | 930x940 rounded frame, face centred inside it, kinetic sentence above it | kinetic 88-100 px; frame 86% of the width |

**Text per scene:** the essentials of what he says plus the one number.
- #9 examples:
  - The toolbox shows "$155" plus "before you touch a wrench".
  - The ad card shows only the photo, the name and the phone icon (no stars, "Sponsored" or badge).
  - Results show business names only (no URLs or titles).
  - The lead shows "$69 per lead" plus "not the real numbers".
- No sub-labels, no source lines, no "12 years in business".
- Nothing under 80 px, except UI inside a replica (≥ 28 px, and only because it IS the UI).
- If a heading would be under 80 px, drop it.

**Holds:**
- Every scene holds its whole spoken idea (≥ 1.5 s); the key stat holds ≥ 2 s.
- Each element lands on its word: onset - 0.03 s, a spring of about 0.25 s.
- Do not shrink a big element into the top band to make room. Cut hard to the next layout instead (#9 goes from the grid to the equation).
- A canvas never opens empty. Its first element is on screen at the cut.
- Animated lists never slide one row over another: the others step down together while the mover fades out and back in.
- Use distinct names for distinct roles (the ad buyer is not the organic winner).

**Colour (Nick 30 Nov 16:56 UTC, replaces gold):** the accent is Plumber King hot pink `#FF3D8B` wherever it fits (highlighted
word, marker, key number, underline). Only WHITE text on pink, never charcoal on pink. White, charcoal and pink only.

## 5. Sound effects
- **One effect per event:**
  - whoosh on a full-screen entry;
  - hit or thud on a number landing;
  - deep boom on THE stat;
  - pop on a UI state change;
  - swipe on a card entering;
  - marker sound on a highlighter;
  - the object's own sound on b-roll;
  - chime on the payoff word.
- **Level:** each effect's peak = the voice peak within ±1 s, minus 10 dB (`sfx_level.py`). Its peak lands on the event frame.
- **No overlaps.** Use `dur` to cut a tail (it fades over 4 frames) and `not_before` to trim the head of a riser so it starts after the previous effect ends.
- Epidemic Sound via Higgsfield: download fresh for every video, and add a credits row for each file.

## 6. Lessons from #9 (do not repeat)
- **Captions:**
  - The pk29 caption span had no font size and rendered at 16 px. Always check captions at full scale.
  - Two-tier and bigger keyword sizes read as moving. Use one line, one size.
  - A marker box plus a grey/black swap read as flicker. Make one opacity change.
- **Camera:**
  - A 1.9x punch onto a prop cut through his mouth. Show a full-screen version of the thing instead.
  - Zooms of 1.35-1.6x to centre him made the face too big. Respect the cap and log the offset.
- **Graphics:**
  - Check badges on icons and a verified seal on the ad card read as stickers. Remove them.
  - 30-60 px headings and a shrunken 30 px icon grid were unreadable on a phone.
  - A PIP in the bottom-right sat under IG's buttons.
- **Reading time:** a 0.17 s "pay $69" flash before a cut was unreadable.
- **Timing source:** build every time from words plus cuts. Moving #9 to a new re-cut took minutes.
- **Facts:** flag any on-screen number you cannot verify (#9: $69 and +7.7% were not verified). Show the math as the viewer thinks of it, with percent rather than decimal (#9: "$69 ÷ 44.5% ≈ $155"; he says "0.45%", flagged).
- **Round 3 lessons:**
  - A camera cap cannot centre a take that sits far off-centre. Use the framed shot instead.
  - Captions scheduled off their words read as out of sync. Sync wins.
  - Grey upcoming words vanish on a white shirt.
  - Long sound effects need `dur` or `not_before`. Check every effect peak survives a trim: the claim whoosh was trimmed silent once, and the checker caught it at 42 dB under.
