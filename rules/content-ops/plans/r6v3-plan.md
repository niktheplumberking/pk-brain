# #6 Steal this reply: v3 scene plan (R6v3, 30 Nov 2026)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R6v3.tsx` (library `pk31/lib31.tsx`, UI kit `pk31/ui31b.tsx`).
- House style: `rules/content-ops/pk31-style.md`.
- Footage: the 30 Nov re-cut (`public/e31/r6/`, gitignored; the 1620x2880 take is scaled to 1080x1920), 31.4 s, cuts at frames 77, 103, 242, 324, 496, 588, 717 and 859. All other times come from `pk31/r6_words31.ts`.
- Mind-reader: `/tmp/claude-0/edit/b1v3/r6/flags.json`, re-run on the new words with labelled beats; 0 flags.
- Master: `tools/content/remotion/out/r6v3_l.mp4` (loudness.sh pass=yes, -17.24 LUFS / -1.21 dBTP, 1080x1920, 30 fps, bt709).
- Nick's 30 Nov notes, and what answers them:
  - No big face at the start: the reel opens full screen on the one-star review. His face first shows at 2.57 s ("But why?").
  - No small sticker, pill or tiny phone: the review and the owner reply are a full-width (980 px) Google review. The reply is set at 60 px so a plumber can read and copy it.
  - "wrong" changing colour three times: every word changes once. Captions use the sync-first scheduler, and "completely wrong." is kinetic type with no marker.
  - The reel ends right after the last word: "job." ends at 31.36 and the reel at 31.40.

## Blocks

Each block below gives the time range and words, what is shown (with its ref), the hold, the sound effect, the camera, and whether captions are on.

### 0.00-2.57 · HOOK
- **Words:** "Steal this reply for your next one-star review."
- **Shown:** A Db light canvas with kinetic type at 96 px and a marker on "one-star". A Google review (main_components real UI) sits at y 620 from frame 0: "Mike R.", 1 of 5 stars, "Showed up two hours late and charged more than the quote." Below it is the "Response from the owner" box with "Write a reply…"; on "reply" it gets the blue focus ring and caret. The star pops on "one-star".
- **Why:** He promises a reply. The viewer sees the exact place it goes before he says a word about it.
- **Hold:** 2.57 s.
- **Sfx:** ui_pop at 1.65.
- **Camera:** Off his face.
- **Captions:** Off (kinetic).

### 2.57-3.43 · SETUP
- **Words:** "But why?"
- **Shown:** His face full screen at 1.0x (face x 528-567, centred; face about 600 px wide, so no zoom is needed).
- **Hold:** 0.87 s.
- **Sfx:** None.
- **Camera:** Full screen at 1.0x, static.
- **Captions:** On at y 1350.

### 3.43-8.07 · CLAIM
- **Words:** "Because next customer will read your reply more carefully than the other guy will."
- **Shown:** An N21 photoreal still: a homeowner on her sofa, frowning at her phone (`img31/r6/homeowner.jpg`), with a slow push from 1.00 to 1.06. Dark-gradient kinetic type at 92 px sits low (y 1080) so her face stays clear. "your reply" lands first, then "more carefully than the other guy will." with "carefully" in gold.
- **Why:** "the next customer reads your reply" is a person reading. The photo says it without words.
- **Hold:** 4.6 s.
- **Sfx:** whoosh_airy at 3.43.
- **Camera:** Off.
- **Captions:** Off (kinetic).

### 8.07-10.80 · ANNOUNCE
- **Words:** "So next time just copy this word for word."
- **Shown:** His face full screen at 1.0x (face x 519-549).
- **Hold:** 2.7 s.
- **Sfx:** None.
- **Camera:** Full screen at 1.0x, static.
- **Captions:** On at y 1350.

### 10.80-16.53 · STEP 1
- **Words:** "Start by writing their first name and a one line that says sorry this happened to you, we do not work this way."
- **Shown:** The same review, full width at y 540, with the focus ring on. The reply types as he speaks: "Mike," on "first name" (with a marker on the name), then "sorry this happened to you." across "sorry … you,", then "We do not work this way." across "we … way.". The kinetic type goes "Start by writing their first name" (marker on "first name"), then "and a one line that says", which stays up while the card types what it says.
- **Hold:** 5.7 s.
- **Sfx:** swoosh_light at 10.80; typing at 11.85, 13.89 and 15.19.
- **Camera:** Off.
- **Captions:** Off (kinetic plus UI).

### 16.53-19.60 · ANNOUNCE 2
- **Words:** "Now to the part that most owners get completely wrong."
- **Shown:** A framed shot (lib31 FramedCam: 930x900 frame at y 560, face x 540, eyes 640, z 0.92, static). Kinetic type at 88 px above it, with no marker.
- **Why:** He leans and moves in this take (face x 475-624); the frame keeps him calm and centred.
- **Hold:** 3.1 s.
- **Sfx:** whoosh_hit at 16.53; hit_low on "wrong." at 19.24.
- **Camera:** Framed.
- **Captions:** Off (kinetic).

### 19.60-23.90 · STEP 2
- **Words:** "Just skip the argument in public and add to your reply: please call me directly."
- **Shown:** The same review with lines 1 and 2 of the reply in place.
  - On "argument", a grey draft line "That's not what happened…" appears under them. On "public", a red strike draws through it, and it fades on "and".
  - On "please", "Please call me directly: (555) 014-2290." types in, and the marker lands on "directly.".
  - The kinetic type goes "Just skip the argument in public" (marker on "argument"), then "and add to your reply:" (marker on "add").
- **Hold:** 4.3 s.
- **Sfx:** pen_strike at 20.86; typing at 22.78.
- **Camera:** Off.
- **Captions:** Off (kinetic plus UI).

### 23.90-28.63 · PAYOFF
- **Words:** "Now your next potential customer can actually see that you're an owner who cares about their work."
- **Shown:** The finished reply, full width at y 500, so it can be copied: "Mike, sorry this happened to you. We do not work this way. Please call me directly: (555) 014-2290." The header "Response from the owner" gets the marker on "owner". The kinetic type at 88 px goes "Now your next potential customer can actually see", then "that you're an owner who cares about their work." with markers on "owner who cares".
- **Hold:** 4.7 s.
- **Sfx:** swoosh_light at 23.90; ui_pop at 27.04.
- **Camera:** Off.
- **Captions:** Off (kinetic plus UI).

### 28.63-31.40 · CLOSE
- **Words:** "One calm reply might win you the next job."
- **Shown:** His face full screen at 1.0x (face x 544-579). The reel ends 0.04 s after "job.".
- **Hold:** 2.8 s.
- **Sfx:** chime_warm on "job." at 31.10, cut at the end.
- **Camera:** Full screen at 1.0x, static.
- **Captions:** On at y 1350.

## Totals
- **Face:** 9.4 s of 31.4 s = **30%**. Full screen 6.4 s (3 centred takes at 1.0x) plus framed 3.1 s.
- **Shapes:** **0%**. No icons or abstract shapes; everything is the review UI, the photo or his face.
- **Refs:**
  - Db light canvas with kinetic type: hook, steps, payoff.
  - main_components real-UI card: the Google review, and the framed shot.
  - N21 photoreal still: the claim.
  - De marker: "one-star", "first name", "argument", "add", "owner who cares".
- **Sfx:** 13 events (8 files, all fresh Epidemic downloads for this reel). Round 3 (30 Nov): every effect 9.2-11.1 dB under on the worse channel, RMS under the voice, fails 0. Measured with `tools/content/edit/sfx_gate_lr.py` on the FINAL post-loudness master, per channel (L and R separately): the residual (channel minus the fitted voice) peak over the effect's played window against the voice peak in that channel within ±0.5 s (capped by the channel's own peak, so the limiter is accounted for); the worse channel counts. RMS of the effect stays under the voice RMS in both channels. whoosh_hit 16.48: 9.2 dB (R) / 10.1 (L) (was 4.1 L / 4.7 R on the final master; the earlier 9.9 figure was taken before the limiter). Waveform: `audit/edit-gate/r6v3/gate_sfx_waveform.png`.
- **Higgsfield:** 1 image (homeowner.jpg), 2 credits.
- **Evidence:** `audit/edit-gate/r6v3/gate_1.jpg` and `gate_2.jpg` (ref vs ours, 6 pairs). There are no black frames, freezes or silences over 0.8 s.

## Review fixes (30 Nov, round 2)
1. **No empty frames at scene entries.** The review cards in Build/Fix/Seen no longer fade in from opacity 0; they are opaque from the first frame and slide up 40 px over 0.3 s. The framed face shot starts 0.25 s before its cut, so its fade is done before it is seen. Frames 77, 103, 242, 324, 496, 497, 588, 717 and 859 checked; a scan of all 942 frames finds no low-content (empty) frame.
2. **Kinetic text clear of the card.** The cards in Build/Fix/Seen sit at y 600 (hook card stays at 700). In the payoff (frames 790 and 856) the 3-line kinetic block ends at about y 520, about 85 px above the card.
3. **Sfx re-levelled** (numbers above; round 3 re-measured per channel on the final master).
4. Notes taken: the payoff header marker is now 42 px (was 38).

## Departures (logged)
1. **Caption y 1350 sits over the mic.** He holds the mic at chest height (y about 1210-1550, moving), so no y is always clear. 1350 is the house default; the charcoal-with-white-glow words stay readable over the dark mic.
2. **Two caption chunks miss the reading targets.** They cannot be fixed without breaking sync or the 1-3 word rule:

   | Chunk | On screen | Note |
   |---|---|---|
   | "But why?" | 0.67 s | Ends at the cut |
   | "might win you" | 0.58 s, 22.4 cps | He speeds up there |

   Checker: `tools/content/edit/capcheck31.py`, misses 2.
3. **The review is a replica.** "Mike R.", the review text, "That's not what happened…" and the phone number (555) 014-2290 (a fictional 555 number) are mine. No real business or person is shown.
4. **Optional review notes not taken:** the bottom ~30% of the card scenes stays empty (the card sits at y 600 so captions-off scenes keep the kinetic text above it); "completely" stays where Kinetic places it.

## Facts to check before posting
- The reply wording on screen is Nick's script ("sorry this happened to you, we do not work this way" and "please call me directly"). "Mike," stands in for "their first name". Nick to confirm that he is fine with the 555 phone number shown as the example.
- Nothing else in this reel is a statistic or a claim that needs a source.

## Round 5: Nick's notes (30 Nov, after v3)
- "Video needs to start with my face and zoom out a little bit if possible without creating black space": the hook (0-2.57 s) is now his face from frame 0. The 9:16 take already used the 4K camera's full height (1216 x 2160 of 3840 x 2160), so a full-screen zoom-out cannot exist without bars or invented pixels. The hook therefore uses a wider crop of the same original (1500 x 2160, x 1180, scaled to 1080 x 1556 = 0.72x instead of 0.89x, face about 19% smaller), filling the full width and the bottom 1556 px, with his words as kinetic type (faint from frame 0, lit on each onset, "one-star" marked) in the 364 px light band above: no black or empty space. `public/e31/r6/hook_wide.mp4` = condensed-proxy window 0 (source 199.900 s) frames 160-236, frame-aligned with cam.mp4 (mean abs diff 3.4 at offset 0 vs >= 7 at +-1). The later face shots are unchanged (already the widest the take allows, z 1.0). The one-star review card now first appears at "Start by writing".
- Pink accent: highlights white on pink (pink31.tsx).
