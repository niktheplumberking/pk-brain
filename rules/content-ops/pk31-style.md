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

## 1. Captions (the reviewer's spec; `Captions31` + `buildChunks31` already do this)
- **ONE line of 1-3 words.**
  - Fixed y = 1240 (64.6% H) for every chunk, on every reel.
  - One size: 84 px Urbanist 800, charcoal `#16141A`, with a white glow because they sit over his white shirt.
  - No two-tier layout and no bigger keyword size.
  - Max line width is about 18 characters. `buildChunks31` throws on more than 3 words; `Captions31` throws on a line that is too wide.
- **Karaoke: exactly ONE change per word.** An upcoming word is 55% opacity in its final colour; a spoken word is 100%.
  - No marker box, no grey/black swap, no pink.
  - A keyword may use the accent colour (`accent` prop), still with that single change.
- **No blur, no slide, no scale.** A chunk appears and leaves with a 2-frame opacity cut.
- **Reading:**
  - At least 0.7 s per chunk and at most 20 characters per second (Netflix adult).
  - The scheduler moves chunks up to about 0.3 s off the word onset to meet this. It runs a forward pass, then a backward pass inside each face window.
  - If a window cannot fit the chunks, merge words (keeping 1-3 words) or widen the window by a frame or two.
  - Check with `python3 tools/content/edit/capcheck31.py <words.json> <R.tsx> "<a-b,a-b face windows>"`. It must print `fails 0`. A copy of the logic is in `chunkReport()`.
- **Captions appear on face shots only.** Full-screen scenes carry his words as kinetic type (§4).
- Never flash a word for less than 0.7 s before a cut. Hold the chunk, or do not show it.

## 2. Camera
- **The opening shot is at most 1.08x. Every face shot is at most 1.30x.** No punch-ins. Nick said the face must not be too big.
- **Centring.** Get as close to face x = 540 as the cap allows.
  - The frame stays filled when x ≥ 540/z, x ≤ 1080 - 540/z, y ≥ 960/z and y ≤ 1920 - 960/z (`shotTransform` throws otherwise).
  - Batch 1 has him at x 317-436, so the leftover offset is 30-130 px. Log it in the plan's departures.
- **One static framing per shot.** A push is allowed only inside the cap, on a reason word, with `push.why` filled in.
- If the footage shows something confusing (a paper flip, a stop, a reach), start the face shot after it or cover it with the next scene.

## 3. Face against shown
- **Face on screen 25-50% of the reel.** #9 is 33%: hook, turn, claim and payoff.
- Every number, noun, process or comparison goes full screen.
- **Dark-glass pills, cards and stickers: at most 10% of moments.** #9 uses 0.
- **The polaroid PIP of Nick (M8I):** at most about 4 s per reel, only inside one explainer scene.
  - Place it at x < 900 and y < 1500 (clear of IG's right buttons and bottom UI).
  - #9 uses x 64, y 1228, w 170.

## 4. Scene types (pick by what the words need)

| Scene | Ref | Use for | Look | Sizes |
|---|---|---|---|---|
| **Light canvas** (`LightStage`) | Db | One number, one name, one comparison | `#F6F3F7` background, slow breathe-out zoom, charcoal type, yellow highlighter on 1-2 words | key number 300-420 px; kinetic line 100-120 px; spoken label ≥ 80 px |
| **Dark gold explainer** (`DarkStage`) | M8I | Math, a process, counts, "how it works" | `#0A0806`, gold radial glow, grain, Caveat gold for hand notes | key number 330-380 px gold with glow; icons ≥ 120 px; Caveat ≥ 88 px |
| **Photoreal still** (`BrollStill`) | N21 | A physical idea ("before you touch a wrench") | Higgsfield image, Ken Burns 1.0 → 1.08, grain, a white flash dip in | number 210 px; kinetic ≥ 82 px |
| **Real-UI replica** (`LsaCard`, Google results card) | Db UI cards, main_components | "these ads", "ranking on Google", any app or site | Real layout measured from a Playwright capture; generic business names; no verified badges or check marks | card 860-920 px wide; result titles ≥ 48 px |
| **Face with captions** | De, PsF | Human beats: hook, claim, action, payoff | Static centred framing (§2) | captions §1 |

**Text per scene:** what he says in that scene plus the one number.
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

**Colour:** one accent family per reel (gold `#FFC23D` / marker `#FFD43B`). White, charcoal and that accent only.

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
- **Facts:** flag any on-screen number you cannot verify (#9: $69 and +7.7% were not verified). Make the on-screen math match the script (#9: $69 ÷ 0.445 ≈ $155, while he says "0.45%").
