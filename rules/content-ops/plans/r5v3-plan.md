# #5 Google Ads charge you for DIY clicks: v3 scene plan (R5v3, 30 Nov 2026)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R5v3.tsx` (library `pk31/lib31.tsx`, UI kit `pk31/ui31.tsx`: `GoogleResults`, `SearchTermsReport`).
- House style: `rules/content-ops/pk31-style.md`.
- Footage: the 30 Nov re-cut (`public/e31/r5/`, gitignored), 30.967 s, cuts at frames 102, 294, 411, 478, 586, 641, 781 and 859. All other times come from `pk31/r5_words31.ts`.
- Mind-reader: `/tmp/claude-0/edit/b1v3/r5/flags.json`, re-run on the new words with labelled beats (hook, setup, claim, demo, payoff, announce, demo, steps, steps, payoff); 0 flags.
- Master: `tools/content/remotion/out/r5v3_l.mp4` (loudness.sh pass=yes, 1080x1920, 30 fps, bt709).

Nick's #5 notes and where each is answered:
- **ONE clear visual story.** One searcher, one query ("how to fix a leaking faucet"), one ad (Ridgeway Plumbing), followed from start to fix: he types it, your ad is on top, he taps it, the click is charged, the same query shows up in the Search terms report, the negative keywords exclude it, and the same search now shows no ad.
- **17-18 s rebuilt.** "that actually shows you what they typed. It is the search terms report." now shows the real Google Ads "Search terms" page, with the faucet row lighting up on "typed" and the page title highlighted on "search terms".
- **No small search pill that comes back.** The query only ever appears inside the real UI it belongs to (the search box, the report row, the same search again), always pointing at the same thing.
- **No face-follow.** Every face shot is one static framing.
- **Voice.** Untouched, except the approved hook EQ below.

## Approved exception: hook EQ (Nick, 30 Nov 07:26 UTC)
- Scope: the hook clip only (0-3.40 s, the separate "16 28 13" recording). The voice after 3.40 s is bit-identical to the source (verified sample by sample).
- Processing, gain plus EQ only: low shelf +3.5 dB at 150 Hz, a broad -2 dB bell at 750 Hz (1.5 octaves), high shelf +2.8 dB at 3 kHz, then -2.0 dB gain. File: `public/e31/r5/voice_hookeq.wav` (24-bit; the source `voice.wav` is kept).
- Verification (long-term spectrum of the speech frames, each band relative to its own total, hook 0-3.37 s vs rest 3.40-30.9 s):

  | Band | Rest minus hook, before | After |
  |---|---|---|
  | 60-120 Hz | +4.6 dB | +1.9 dB |
  | 120-250 Hz | +1.4 | -0.2 |
  | 250-500 Hz | +0.5 | +0.4 |
  | 500-1000 Hz | -2.0 | -1.0 |
  | 1-2 kHz | -1.0 | -0.9 |
  | 2-4 kHz | +2.0 | +0.4 |
  | 4-8 kHz | +2.9 | +0.2 |
  | 8-16 kHz | +2.8 | -0.2 |
  | RMS level | hook 2.3 dB louder | hook -31.8 vs rest -31.7 dBFS |

## Blocks

### 0.00-3.40 · HOOK (his own hook clip)
- **Words:** "Plumbers, if you're still paying for Google Ads, I have terrible news to tell you."
- **Shown:** the clip as filmed (paper, laptop with the Google Ads logo, his face in the corner). **Camera:** 1.0x. **Captions:** on. **Sfx:** none (the clip carries it).

### 3.40-6.34 · WHY (face)
- **Words:** "Now you must be wondering, why did I say this? Well, it's simply because"
- **Camera:** 1.20x, x 472, static. **Captions:** on.

### 6.34-9.80 · CLICKS ≠ CALLS (Db counters)
- **Words:** "some of your clicks will never call you, but you still have to pay for them."
- **Shown:** the sentence as kinetic type at 84 px (marker on "never" and "pay"); three big rows land on their words: **Clicks** counts up from "clicks", **Calls 0** lands on "call", **You pay $** lands on "call" (7.45) with Calls, counts up to $1,184 by "but" (8.09) and gets its gold marker on "pay" (9.05); $1,184 holds 1.7 s.
- **Hold:** 3.6 s. **Sfx:** whoosh_airy 6.16, marker 7.19, kaching 9.07. **Camera:** off. **Captions:** off.

### 9.80-12.76 · THE SEARCHER (N21 photoreal still)
- **Words:** "Someone searching on Google how to fix a leaking faucet"
- **Shown:** Higgsfield still of a young DIY guy at a dripping faucet with a wrench and his phone (hard cut on "Someone", no flash). "Someone **searching** on Google" at 96 px; a big Google search box (980 px) types "how to fix a leaking faucet" word by word as he says it.
- The phone swing at the start of this take (output frames 294-301) is fully covered by the still, so the frame-302 freeze is not needed.
- **Hold:** 2.8 s. **Sfx:** whoosh_airy 9.83, typing 10.9-12.1. **Camera:** off. **Captions:** off.

### 12.76-15.93 · YOUR AD, HIS CLICK, YOUR MONEY (real Google results)
- **Words:** "clicks on your ad, and boom! You've just paid for that lead."
- **Shown:** the same search on a 980 px Google results card: "Sponsored · Ridgeway Plumbing" on top, DIY guides below. A finger taps the ad on "ad,". On "boom!" the page dims and a "Click charged" card lands (gold $ coin, "to Ridgeway Plumbing", "for "how to fix a leaking faucet""); the headline turns into "You've just **paid** for that lead."
- **Hold:** 3.2 s. **Sfx:** swipe 12.76, tap_glassy 13.37, boom 13.99, kaching 14.97. **Camera:** off. **Captions:** off.

### 15.93-17.57 · THE PAGE (face)
- **Words:** "But there is a page on Google Ads"
- **Camera:** 1.20x, x 540. **Captions:** on.

### 17.57-21.37 · SEARCH TERMS REPORT (real Google Ads UI)
- **Words:** "that actually shows you what they typed. It is the search terms report."
- **Shown:** "shows you what they **typed.**" at 100 px; the Google Ads "Search terms" page (980 px) with six rows and clicks. On "typed" the "how to fix a leaking faucet" row lights yellow (the same searcher). On "search terms report" the headline becomes "**search terms** report." and the page title is highlighted.
- **Hold:** 3.8 s. **Sfx:** swipe 17.58, pop_glass 19.13, marker 20.36. **Camera:** off. **Captions:** off.

### 21.37-22.34 · ADD THESE (face)
- **Words:** "Just add these"
- **Camera:** 1.20x, x 537. **Captions:** on.

### 22.34-26.03 · NEGATIVE KEYWORDS (the same report)
- **Words:** "negative keywords: DIY, how to, and jobs,"
- **Shown:** "negative keywords:" at 88 px; "DIY · how to · jobs" at 116 px, each marked as he says it. At each word the matching rows are struck red and their clicks turn into "Excluded": DIY -> "diy toilet repair"; how to -> the faucet row and "how to unclog a drain"; jobs -> "plumber jobs near me". "emergency plumber near me" and "water heater repair cost" stay.
- **Hold:** 3.7 s. **Sfx:** whoosh_airy 22.33, error_short 23.50 / 24.53 / 25.51. **Camera:** off. **Captions:** off.

### 26.03-28.63 · NO MORE AD (the same search again)
- **Words:** "and your ad will stop being shown for these guys."
- **Shown:** "your ad will **stop** being shown" at 100 px; the same Google search, and on "stop" the Sponsored slot collapses while the DIY results move up.
- **Hold:** 2.6 s. **Sfx:** swipe 26.06, pop_glass 27.10. **Camera:** off. **Captions:** off.

### 28.63-30.97 · PAYOFF (face)
- **Words:** "Only pay for the leads and not for the lessons."
- **Camera:** 1.20x, x 540. **Captions:** on. **Sfx:** chime 30.47 on "lessons".

## Numbers
- **Face on screen:** 7.9 s of his full-screen selfie takes plus the 3.4 s hook clip (his face in its corner) = 11.1 s of 30.8 s = **36%**; without the hook clip it is 25%. Target 25-50%.
- **Dark-glass pills, cards and stickers:** **0** (target ≤ 10%). The old search pill is gone.
- **Refs used:** Db (counters, light canvas, real UI cards), N21 (photoreal still), main_components (real UI shown big), De (kinetic marker). 4 refs.
- **Sound effects:** 19, fresh Epidemic Sound downloads via Higgsfield (`public/sfx31/r5/`, credits in `sound-credits.md`). Each peak sits 10 dB under the voice peak within ±0.5 s and each effect's RMS is under the voice's (`sfx_check31.py`: 19 effects, 0 fails), checked by simulating the sfx track from `r5_sfx.ts`. No overlaps.
- **Captions:** 47 chunks, 1-3 words, y 1350, sync-first. `capcheck31.py` reports 17 reading-target misses, all where he speaks at 23-34 characters per second (the hook, "Now you must be wondering", "But there is a page on Google Ads", and the payoff). No chunk leaves before its last word.
- **Higgsfield:** 1 image (diy.jpg), 2 credits.

## Review fixes (30 Nov)
- **Sound-effect rule (review 30 Nov, all three reels):** each effect is now measured against the voice within ±0.5 s of where it lands (not ±1 s): peak 8-12 dB under the voice peak there, and the effect's RMS under the voice's RMS there. Levelled with `tools/content/edit/sfx_level.py ... 0.5`, checked with `tools/content/edit/sfx_check31.py`.
- **Per channel on the master (round 2):** every effect is now checked on L and R separately in the final post-loudness master (`sfx_check31.py ... --master`), worse side 8-12 dB under the voice within ±0.5 s and RMS under the voice. Finding: a stereo sfx file plays about +3 dB per side in a Remotion render (a mono file 0 dB), so wide whooshes and chimes that read 10 dB under in a mono sum were only 4-6 dB under per side. `sfx_level.py` (with the window argument) now levels the louder side as rendered, and all effects were re-levelled.
- **Round 3:** the You pay row lands with Calls on "call" (7.45), so the rows build 1-2-3; the count runs from "call" to "but" (8.09), holds to 9.80, marker on "pay". The typing cue's last keystrokes (11.66, where the voice dips) get -4.2 dB through a gain envelope (`EnvSfx`).
- **3.40 join:** output frames 102-106 (the handheld swing at the room change, 0.17 s) are cut from the camera and the voice: `public/e31/r5/cam_j.mp4` and `voice_hookeq_j.wav` (4 ms fade-in at the join). The reel is now **30.80 s** (924 frames); every time after 3.40 in this plan is 0.17 s earlier in the render. `r5_words31.ts` is shifted to match.
- **"You pay" counter (round 2, row timing changed in round 3):** the row now lands on "call" (7.45), the count ends on "but" (8.09), the marker lands on "pay" (9.05), and **$1,184** holds **1.7 s** to the cut on "Someone" (9.80), where the DIY still builds with "Someone searching on Google". The white flash dip is removed.
- **Kaching:** now 10 dB under the voice within ±0.5 s (was 0-3 dB); the marker at 20.19 (was 20.31) is 10 dB under too.
- **Short caption chunks:** the hook is regrouped ("Plumbers, if" / "you're still paying" / "for Google" / "Ads, I have" / "terrible news" / "to tell you." ... "say this? Well," / "it's simply because"). Shortest left: "But there is" 0.38 s and "Now you must" 0.40 s; they cannot be regrouped further within 3 words.
- **Search terms card:** its rows are on screen from its first frame (17.40).


## Departures (logged)
1. The hook EQ (approved exception, above).
2. The hook is the clip as filmed at 1.0x; its own face PIP stays.
3. 17 caption chunks miss the reading targets; sync wins.
4. Google results, the ad and the Search terms report are replicas with generic names (Ridgeway Plumbing, Home Repair Guide, DIY Fix Videos).

## Facts to check before posting
- The Clicks / Calls / You pay numbers (37 clicks, 0 calls, $1,184) and the clicks per search term (14, 9, 11, 6, 8, 5) are **illustrative**, not data. Nick to confirm he is fine with example numbers, or give real ones.
- "Search terms report" is the real name of the Google Ads page; negative keywords "DIY", "how to" and "jobs" are his advice.

## Round 6 (independent review 30 Nov, "Edu 5 - v3" failed)
- **"You pay $1,184" marker** now uses the shared MarkWipe. The number's line box is 1.3, so the band clears the top of the "$".
  Proof: a scan of frames 262-300 (y 1000-1500) counts white pixels (min RGB 251 or more) that the pink does not enclose in their
  row or column, ignoring encoder ringing within 3 px of dark ink. It finds no white text off the marker: only isolated 1-3 px of
  noise, which is also there before the marker appears.
- **Hook captions (0-3.40 s)** sit at y 640, clear of the face PIP (x 690-1050, y 30-510) and the laptop and pad (never above
  y 810). From the first cut they return to 1350.
- **"Click charged" card.** It is cut to 4 words, every line at least 80 px: "Click charged" 92 px, "for a DIY search" 80 px. It is
  opaque from its first frame.
- **27.80-28.47 freeze.** The kinetic line now carries "...shown for these guys." as he says it.
- **No tonal sounds near the end.** sparkle_success at 26.9 becomes pop_text on "stop", and ding_key at 30.5 becomes thump_text on
  "lessons" (a fresh library download, with its credit row). No quiet sound was added on the cuts back to his face (not required).

## Round 7 (re-review 30 Nov)
- **Hook captions** cannot run past the hook clip (C0, 3.40 s). "to tell you." no longer lands on his forehead at frame 102.
- **"Click charged" card** keeps only those 2 words (92 px).
- **"$1,184"** scales slowly (1 -> 1.08) from the end of the wipe to the cut, so 9.17-9.80 is not frozen.
