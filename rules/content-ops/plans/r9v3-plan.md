# #9 Money math: v3 scene plan (R9v3, round 2 after the independent review, 30 Nov 2026)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R9v3.tsx` (library `pk31/lib31.tsx`).
- House style for the other reels: `rules/content-ops/pk31-style.md`.
- Footage: the 30 Nov re-cut (`/tmp/claude-0/edit/b1v3/r9/`, copied to `public/e31/r9/`, gitignored), 36.833 s, cuts at frames 131, 267, 378, 637, 709, 859 and 1024.
- Every other time comes from `pk31/r9_words31.ts`.
- Mind-reader: `flags.json` re-run on the new words (beats labelled; 0 flags), in `/tmp/claude-0/edit/b1v3/r9/`. The old-cut file is kept beside it as `flags_old_cut.json`.
- Master: `tools/content/remotion/out/r9v3_l.mp4` (loudness.sh pass=yes, -17.1 LUFS / -1.48 dBTP, 1080x1920, 30 fps, bt709).

## Blocks

Each block below gives the time range and words, what is shown (with its ref), why it explains the point, the hold, the sound effect, the camera, and whether captions are on.

### 0.00-4.37 · HOOK
- **Words:** "Did you know that plumbers on average pay $69 per each lead they get?"
- **Shown:** His face with the real "$69" paper. The full-screen $69 follows at 4.37, so there is no punch-in.
- **Why:** The prop is the hook.
- **Hold:** 4.4 s.
- **Sfx:** paper_slide at 0.22.
- **Camera:** 1.08x (cap), face x 471.
- **Captions:** On, 6 chunks.

### 4.37-7.33 · LEAD
- **Words:** "And that is SearchLight's average and not the real numbers."
- **Shown:** A Db light canvas:
  - "SearchLight's average" at 80 px;
  - "$69" at 420 px with "per lead";
  - "and not the real numbers." at 112 px, with a marker on "real numbers".
- **Why:** It names the source and casts doubt before the math.
- **Hold:** 3.0 s.
- **Sfx:** whoosh_airy at 4.37, marker_line at 6.71.
- **Camera:** Off his face.
- **Captions:** Off.

### 7.33-8.90 · TURN
- **Words:** "So let's actually do the math."
- **Shown:** His face.
- **Why:** A human beat.
- **Hold:** 1.6 s.
- **Sfx:** None.
- **Camera:** 1.2x, face x 505.
- **Captions:** On.

### 8.90-12.85 · BODY 1a
- **Words:** "Let's assume that a plumber is gonna close 45% of those leads."
- **Shown:** An M8I dark scene:
  - 20 lead icons at 132 px;
  - 9 turn gold on "close" (no check badges);
  - "45% closed" in Caveat at 250 px;
  - a polaroid PIP of Nick at x 64, y 1228, w 170.
- **Why:** You SEE 9 of 20 booked.
- **Hold:** 3.9 s.
- **Sfx:** whoosh_medium at 8.90, ui_pop at 10.85.
- **Camera:** Off (the PIP is the only PIP in the reel, 3.7 s).
- **Captions:** Off.

### 12.85-18.93 · BODY 1b
- **Words:** "So $69 divided by 0.45% is actually about $155,"
- **Shown:** A hard cut (no shrinking grid) to the equation:
  - "$69 ÷ 0.445" at 160 px, built word by word;
  - a gold rule;
  - "≈ $155" with $155 at 330 px gold;
  - "per booked job" in Caveat at 96 px.
- **Why:** The division happens as he says it.
- **Hold:** 6.1 s (the build, then $155 for 1.7 s).
- **Sfx:** whoosh_airy at 12.88, ui_pop at 14.62, thud_bright at 17.27.
- **Camera:** Off.
- **Captions:** Off.

### 18.93-21.23 · BODY 2
- **Words:** "and that's even before you ever touch a wrench."
- **Shown:** An N21 photoreal toolbox still, with "$155" and kinetic text at 82 px.
- **Why:** It makes "before any work" concrete.
- **Hold:** 2.3 s.
- **Sfx:** whoosh_airy at 18.93; wrench_down at 20.78 (cut at 1.0 s).
- **Camera:** Off.
- **Captions:** Off.

### 21.23-23.63 · BODY 3
- **Words:** "And trust me, that number is going only up."
- **Shown:** His face.
- **Why:** A personal claim.
- **Hold:** 2.4 s.
- **Sfx:** riser_short. It starts at 21.78, after the wrench ends, and peaks at 23.63.
- **Camera:** 1.3x (cap), face x 462, no push.
- **Captions:** On.

### 23.63-26.20 · BODY 4
- **Words:** "Plumbers who ran these ads last October"
- **Shown:** A light canvas:
  - kinetic text at 100 px with a marker on "ads";
  - a replica of a Google Local Services ad, 860 px, for "Rapid Flow Plumbing", with only stars and "Sponsored" (no verified seal, no detail lines);
  - "last October" at 110 px.
- **Why:** It shows which ads he means.
- **Hold:** 2.6 s.
- **Sfx:** (the riser lands).
- **Camera:** Off.
- **Captions:** Off.

### 26.20-28.77 · BODY 5
- **Words:** "paid 7.7% more this year."
- **Shown:** A dark scene:
  - **"+7.7%" at 380 px gold** with a glow;
  - "more this year." at 120 px.
  - No labels, no bars, no PIP.
- **Why:** The stat Nick wanted strong, with nothing competing with it.
- **Hold:** 2.57 s.
- **Sfx:** boom_deep at 26.22 (cut at 2.2 s).
- **Camera:** Off. This also covers the footage cut at 28.63 and the paper flip.
- **Captions:** Off.

### 28.77-34.13 · COMPARE
- **Words:** "So track the costs per booked job, and then compare it to the costs that you get from ranking higher on Google,"
- **Shown:** A light canvas:
  - "$155" at 300 px is on screen from the first frame, and "per booked job" at 88 px lands on "per";
  - a Google results card ("plumber near me", 3 results) slides in on "compare";
  - on "higher", the other two step down together and **"Your Plumbing Co."** fades from 3rd into 1st, so no row crosses another.
- **Why:** It shows ads cost against ranking higher. The ad buyer (Rapid Flow) is not the organic winner.
- **Hold:** The $155 holds 5.4 s; the card holds 3.1 s.
- **Sfx:** soft_hit at 28.80 ($155 lands), ui_swipe at 31.04 (the card), ui_pop at 33.28 (#1).
- **Camera:** Off.
- **Captions:** Off.

### 34.13-36.83 · PAYOFF
- **Words:** "where every lead is completely organic."
- **Shown:** His face.
- **Why:** The payoff.
- **Hold:** 2.7 s.
- **Sfx:** chime_soft at 36.27.
- **Camera:** 1.3x (cap), face x 413, no push.
- **Captions:** On.

## Numbers

**Face against shown**
- Face shots: 4.37 + 1.57 + 2.4 + 2.7 = 11.0 s of 36.8 s, which is **30%**.
- Shown scenes: 70%.
- Pills, stickers and check badges: 0.
- PIP: 3.7 s in total.

**Captions** (`tools/content/edit/capcheck31.py`, `fails 0`)
- 14 chunks, all one line of 1-3 words at 84 px, y 1240.
- Each holds 0.70-1.21 s at ≤ 20.0 cps.
- To meet the 0.7 s minimum in the fast hook, three chunks show 0.28-0.34 s after their first word ("that plumbers", "on average", "pay $69").

**Sound effects**
- 16 events.
- Each peak sits 9.7-10.4 dB under the voice peak within ±1 s, checked on the final mix.
- No two effects overlap except a 0.04 s fade tail.
- Evidence: `audit/edit-gate/r9v3/gate_sfx_waveform.png`.

## Departures (logged)

1. **Off-centre face shots.** The caps (1.08x opening, 1.30x face) cannot centre the batch-1 framing, so his face sits at x 471 / 505 / 462 / 413 instead of 540. This was accepted (reviewer + Nick: the face must not be too big).
2. **Hook caption over the paper.** At 1.08x the paper cannot be raised further. From 0.1 to about 1.6 s the hook caption sits over the bottom edge of the "$69" digits, until he lifts the paper. Both stay readable.
3. **The ad card is a replica.** Google search was CAPTCHA-blocked, and the LSA page card is an animation, not page elements. The layout comes from a Playwright capture. Business names are generic.
4. **Captions appear only on face shots.** The scenes carry his words as kinetic type.

## Facts to check before posting (not verified)

- **"$69 per lead in October" and "+7.7% this year" are NOT verified online.** Found instead:
  - SearchLight (Feb 2026): about $57 per lead, 44.5% book rate.
  - Data-Driven Trades: $69.26 (May 2026).
- The stat is Google Local Services Ads (not Angi).
- **The screen shows "$69 ÷ 0.445 ≈ $155"** (the script's 44.5%; $69 / 0.445 = $155.06). He *says* "45%" and "0.45%", so the screen and his voice differ slightly. **Nick to confirm.** The grid still says 45%.
