# #8 Zero photos (audit): v3 scene plan (R8v3, 30 Nov 2026)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R8v3.tsx` (library `pk31/lib31.tsx`, UI kit `pk31/ui31b.tsx`).
- House style: `rules/content-ops/pk31-style.md`.
- Audit layout: `pka-video-edit` (Nick, 25 Nov).
- Footage: the 30 Nov re-cut (`public/e31/r8/`, gitignored), 36.6 s. Camera and screen recording are both 2560x1440 on the same clock. Cuts at frames 157, 293, 372, 481, 611, 696, 785, 830 and 943. All other times come from `pk31/r8_words31.ts`.
- Mind-reader: `/tmp/claude-0/edit/b1v3/r8/flags.json`, re-run on the new words with labelled beats; 0 flags.
- Master: `tools/content/remotion/out/r8v3_l.mp4` (loudness.sh pass=yes, -17.2 LUFS / -1.12 dBTP, 1080x1920, 30 fps, bt709).
- Nick's 30 Nov notes, and what answers them:
  - "Calm and peaceful, keep it": it is the same cut, voice and order. There are 15 soft sound effects at -10 dB, one zoom per screen block, no pushes on his face, and no flashes except one shutter.
  - "Face zoomed in for too long, then a circle closing to black" (old ~18 s): gone. Face shots are the static minimum fill with no zoom and no iris.
  - "Cheap objects, no sfx": the old pills, cards, dashed portraits and peephole are all gone. What is shown is the real site, two photoreal stills and a real-UI page.

## Layouts
- **Split** (the audit layout): the site recording runs full width at y 150-1150, with the browser bar cropped (page y < 205 is never shown). Nick sits below it, centred at x 540 and pushed down: eyes at y 1520, face about 316 px wide, static.
- **Face**: full-frame Nick at the minimum fill (the 2560x1440 take at 1.333x, face x 540, static). Used for the short reaction, the rehook and the last line.
- **Captions:** one line of 1-3 words at **one y for the whole reel, 1350**. In the split this sits above his hair; in face shots it sits under his chin. Captions are off on the two scenes, where kinetic type carries his words.

## Blocks

Each block below gives the time range and words, what is shown (with its ref), the hold, the sound effect, the camera, and whether captions are on.

### 0.00-9.77 · HOOK and DEMO (split)
- **Words:** "This plumbing company right here shows exactly zero photos of the owners or the crew. We've got our buddy James B., we've got James B. Jr., and we've got Austin B.,"
- **Shown:**
  - The real site: the hero, then his own scroll at 1.0-1.3 to Meet the Team.
  - One zoom, from 1.6 to 2.3 s, takes the page to 1.6x on the team names and bios, and holds there.
  - His text selections pop a browser extension menu, so from 2.7 s the page is held on the clean frame at 2.5 s (same scroll) and the edit draws the highlights. The yellow outline round the whole team block lands on "zero"; then the "James B." heading on "owners"; the Jr. and Austin headings on "crew."; and each name on the word he says it (De marker).
- **Hold:** 9.8 s.
- **Sfx:** whoosh_soft on the zoom (1.95), marker on "zero" (2.67), tick on each name (6.23, 7.42, 9.02).
- **Camera:** Split, Nick static.
- **Captions:** On at y 1350.

### 9.77-12.40 · REACTION (face)
- **Words:** "and this all seems like a nice family business,"
- **Shown:** Full-frame Nick (face x 1300 in the source, centred).
- **Hold:** 2.6 s.
- **Sfx:** None.
- **Camera:** Face, static.
- **Captions:** On.

### 12.40-16.03 · DEMO 2 (split)
- **Words:** "but there is not a single photo throughout the whole website."
- **Shown:** The live recording at 1.0x: his real scrolls up the whole page (13.4 and 14.4 s), with no zoom during the scroll.
- **Hold:** 3.6 s.
- **Sfx:** whoosh_soft at 12.40.
- **Camera:** Split.
- **Captions:** On.

### 16.03-18.60 · REHOOK (face)
- **Words:** "Look plumbers, homeowners want to actually see"
- **Shown:** Full-frame Nick.
- **Hold:** 2.6 s.
- **Sfx:** None.
- **Camera:** Face, static.
- **Captions:** On.

### 18.60-23.20 · CLAIM (scene)
- **Words:** "who's the one coming through their door and who's gonna help them with their plumbing issues."
- **Shown:** An N21 photoreal still (`img31/r8/door.jpg`): a homeowner opens the front door to a smiling plumber with a toolbox. Slow push from 1.00 to 1.05. Kinetic type at 90 px sits low over a dark gradient, with "door" in gold, then "help".
- **Hold:** 4.6 s.
- **Sfx:** whoosh_soft at 18.60, door_knock on "door" (20.00).
- **Camera:** Off.
- **Captions:** Off (kinetic).

### 23.20-26.17 · STEPS (split)
- **Words:** "So what you can actually do instead of having bold names like this,"
- **Shown:**
  - The live recording, with his scroll back down at 23.2-23.5.
  - From 24.3 the page is held on the clean frame at 24.2 s, because he selects again.
  - One zoom, from 24.9 to 25.5 s, goes to 1.6x on the names. All three names are marked on "names", 0.08 s apart.
- **Hold:** 3.0 s.
- **Sfx:** whoosh_soft at 23.20, marker at 25.33.
- **Camera:** Split.
- **Captions:** On.

### 26.17-31.43 · FIX (scene)
- **Words:** "next time you're on a job site, take a couple of photos and use those under the Meet Our Team section."
- **Shown:**
  - A Db light canvas with kinetic type at 88 px, in three phases. The last phase marks "Meet Our Team".
  - The photoreal crew photo (`img31/r8/team.jpg`: three plumbers in uniform by their van, 912x607) is there from the first frame.
  - On "take", a shutter flash plays over the photo.
  - On "use", a Chrome window ("yourplumbing.com/about", tab "Meet Our Team") assembles around the photo, which is already exactly where the page puts it. "Meet Our Team" lands on "Meet".
- **Hold:** 5.3 s.
- **Sfx:** whoosh_soft at 26.17, shutter at 27.72, ui_pop at 29.11, marker at 30.09.
- **Camera:** Off.
- **Captions:** Off (kinetic plus UI).

### 31.43-36.60 · LAST LINE (face)
- **Words:** "I mean, customers usually call real plumbers, but I guess that is simply the point, right?"
- **Shown:** Full-frame Nick, static. The reel ends 0.09 s after "right?".
- **Hold:** 5.2 s.
- **Sfx:** chime_soft (a koshi chime, soft attack) peaking on "right?" (36.35).
- **Camera:** Face, static.
- **Captions:** On.

## Totals
- **Face (full frame):** 7.1 s of 36.6 s = **19%** after the round-2 fixes (the low end, as Nick asked). Nick also sits small under the site in the split for 17.7 s (48%), where the site is the shown thing.
- **Shapes:** **0%**.
- **Refs:**
  - Audit split (skill layout).
  - De marker: the names and "Meet Our Team".
  - N21 photoreal still: the door.
  - Db light canvas with real UI (main_components): the fix.
- **Zooms:** 2 (both 1.6x on the names, eased 0.6-0.7 s, held) plus one gentle eased push on his face to 1.07x on "homeowners" (16.65, 0.7 s).
- **Sfx:** 17 events (7 files, all fresh Epidemic downloads for this reel). Round 3 (30 Nov): every effect 9.4-11.0 dB under on the louder channel (none closer than 8 dB on either channel), RMS under the voice, fails 0. Measured with `tools/content/edit/sfx_gate_lr.py` on the FINAL post-loudness master, per channel (L and R separately): the residual (channel minus the fitted voice) peak over the effect's played window against the voice peak in that channel within ±0.5 s (capped by the channel's own peak, so the limiter is accounted for); the worse channel counts. RMS of the effect stays under the voice RMS in both channels. The whoosh_soft file is louder in R, so R is the measured channel for those. Waveform: `audit/edit-gate/r8v3/gate_sfx_waveform.png`.
- **Higgsfield:** 2 images (door.jpg, team.jpg), 4 credits.
- **Evidence:** `audit/edit-gate/r8v3/gate_1.jpg` and `gate_2.jpg` (ref vs ours, 6 pairs). There are no black frames, freezes or silences over 0.8 s.

## Review fixes (30 Nov, round 2)
1. **No black band when zoomed.** The site panel is now 150-1250 and the page is kept filled at every zoom (usable page top 205, below the browser chrome). Checked at 3.0, 8.0 and 12.0.
2. **Captions at one fixed y 1350**, under his chin in face shots and over the wall above his head in the split. Checked at 11.0, 16.3, 31.65, 33.0, 36.55 and split frames 3.0 / 8.0.
3. **Highlights in one pass.** Each marker is drawn once on its spoken word and stays to the end of its block (no show-clear-re-show). The held frame has no cursor (frame 45).
4. **No caption flash under 0.45 s.** Re-chunked (1-3 words, synced). Shortest now: "throughout the" 0.48 s, "bold names" 0.48 s ("So what you" 0.67 s after round 3).
5. **Sfx re-levelled** (numbers above). 12.33 whoosh moved to the "nice family" cut (peak 10.99, 11.3 dB under); 18.61 whoosh 9.5 dB; chime 36.35 9.0 dB.
6. **Nothing static over 2 s.** 9.77-12.40: back to the site on "nice family" (11.04) with the "Family owned & operated" mark (11.39), then his real scroll from 13.0. 16.03-18.60: an eased push to 1.07x on "homeowners". 31.43-36.60: the fixed page (team photo) on "real plumbers, but I guess" (33.03-34.95), with a soft whoosh, then his face for the last line.

## Review fixes (30 Nov, round 3)
1. **"Family owned & operated" proof, readable and tracked.** On the cutback (11.04) the panel cuts in at 2.2x on the row and eases to 2.91x (the row 650 px wide, text about 52 px, at screen y about 520), landing on "family" (11.45); the row is marked on "family" (11.36). It eases fully back out 12.30-12.90 and the mark ends at 12.90, before his real scroll at 13.0, so nothing is painted on the moving page. While zoomed, the browser chrome above the page is clipped to white (page coords y < 205), never shown.
2. **"So what you" reads 0.67 s.** (Superseded in round 4, below.)
3. **Sfx re-measured per channel on the final master** (numbers above).
4. Optional notes not taken: "James B. Jr.," stays split over two chunks ("we've got James" / "B. Jr.,") because "we've got" alone would flash 0.34 s; the gold "real plumbers, but I guess" kinetic stays one line on the fixed page (shortening it would leave "but I guess" with no text).

## Review fixes (30 Nov, round 4)
1. **No caption before its first word.** The split returns exactly on the take cut (23.20), so there is one cut and no micro-jump. Captions start on "So" (23.29). The chunks are regrouped to "So what you can" (23.29-23.85, 0.56 s) and "actually do" (23.85-24.39, 0.54 s), as the reviewer suggested. This is the only 4-word chunk in the reel (the 1-3 word rule gives way here; lib31's builder makes 3-word chunks, and "can" is moved over after the build).
2. **The cut whoosh** is back at 22.80 (peak about 23.2, on the cut), with its louder channel set to about 10 dB under.

## Departures (logged)
1. **The screen leaves the frame while zoomed.** The two zooms do not zoom back out: the screen is cut away while zoomed, at 9.77 (to his face) and 26.17 (to the fix). An eased zoom-out would have landed on his words "and this all seems…" and "next time…". The page itself never moves during his scrolls.
2. **The page is held on clean frames while he selects** (2.7-9.77 and 24.3-26.17), and the edit draws the highlights. The browser's extension menu would otherwise show.
3. **17 caption chunks miss the 0.7 s / 20 cps reading targets (none under 0.45 s)** (most are under 0.7 s; some run 20-29 cps). He speaks at about 3 words a second, so they cannot be fixed without breaking sync or the 1-3 word rule. Checker: `tools/content/edit/capcheck31.py`, misses 17.
4. **His face in the split is about 316 px wide.** This keeps one caption y (1350) above his head in the split and under his chin in face shots.
5. **The fix page is a replica** ("yourplumbing.com/about") with an AI crew photo and no names. The audited site's team (James B., James B. Jr., Austin B.) is never put on the AI faces.
6. **One 4-word caption chunk, "So what you can"** (0.56 s), so that nothing is under 0.45 s and nothing shows before its first word.

## Facts to check before posting
- The site shown is a real plumber's site (Piper Plumbing Heating & Cooling, Kansas City), as in every audit. Nick to confirm he is fine naming it.
- The crew photo on the fix page is AI-generated (Higgsfield). It illustrates the advice and is not the audited company's team.

## Round 5: Nick's notes (30 Nov, after v3): "bad sfx and lots of things going on, face too zoomed"
- Face: the 2560x1440 take fills 9:16 only at 1.33x (its full height), so the full-frame face shots cannot zoom out. They are removed: Nick stays in the audit split (face ~296 px under the site) for the whole reel; the ending (31.4 s to the end) keeps the split with the FIXED page (Meet Our Team + crew photo) in the panel. The rehook push is gone. Departure from the 25 Nov audit-layout rule (full-frame rehook/last line), by Nick's note.
- Calmer: 10 layout switches -> 4 (split, door photo, split, fix scene, split-after); the "owners"/"crew" role marks are gone; highlights are thin pink underlines (no dark text on pink); the split holds a clean page frame where the recording was mid-scroll (9.8-11.0 s).
- Sound: 17 effects -> 5, fresh Epidemic downloads on the real moments only: soft low hit on "zero photos", a soft whoosh into the door photo and into the job-site photo, the shutter on "take a couple of photos", one soft pop when the Meet Our Team page assembles. Ticks, markers, knock and chime removed.
