# #9 Money math: v3 scene plan (R9v3, 30 Nov 2026)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R9v3.tsx` (library `pk31/lib31.tsx`).
- Footage: the other agent's 30 Nov re-cut. Source in `/tmp/claude-0/edit/b1v3/r9/`, copied to `public/e31/r9/`, gitignored; 36.833 s.
- Cuts (frames) are 131, 267, 378, 637, 709, 859 and 1024. Every other time comes from the word timings (`pk31/r9_words31.ts`), so the next re-cut only needs a new words file and a new cut list.
- Master: `tools/content/remotion/out/r9v3_l.mp4` (loudness.sh pass=yes, -17.1 LUFS / -1.48 dBTP, 1080x1920, 30 fps, bt709).
- Research and ref rules: `rules/content-ops/edit-refs-v3.md`.

Nick's #9 notes and how each is met:
- **Keep him centred.** Every face shot is reframed so the face sits at x 505 ± 40. The footage has him at x 317-436, which forces zoom 1.15-1.6 (see the departures).
- **Give 7.7% a strong readable moment.** A full-screen dark scene:
  - "+7.7%" is 380 px and lands on the word with a deep boom.
  - It holds 2.43 s.
  - True-scale bars show last October against this year.
- **No 0.5 s "This year" flash.** There are no flashes. Every element holds at least 1.5 s.
- **Keep the caption placement he liked.** Captions sit at one fixed y = 1240 (64.6% H), and only on face shots.

## Blocks

Each block below gives the time range and words, what is shown (with its ref), why it explains the point, the hold, the sound effect, the camera, and whether captions are on.

### 0.00-4.37 · HOOK
- **Words:** "Did you know that plumbers on average pay $69 per each lead they get?"
- **Shown:**
  - Face with the real "$69" paper (prop).
  - On "$69" the camera punches hard into the paper, 1.9x for 1.0 s (N21 numeral moment), then cuts back.
- **Why it explains:** The script says "I zoom in on the number". The number IS the hook.
- **Hold:** The punch holds 1.0 s, then he holds the paper.
- **Sfx:** paper_slide at 0.22 (the paper drops from his face), soft_hit at 2.10 (the punch).
- **Camera:** Centring at 1.15 (y 1084, the fill limit, which keeps the paper above the band); a punch at 1.9.
- **Captions:** On, one flat line (the paper sits right above the band); hidden during the punch.

### 4.37-7.37 · LEAD
- **Words:** "And that is SearchLight's average and not the real numbers."
- **Shown:** A Db light canvas:
  - a "SearchLight's average" label;
  - "$69 per lead" at 420 px;
  - his words build kinetically, with a marker on "real numbers";
  - a source line: "Google Local Services Ads, plumbing".
- **Why it explains:** It names the source and puts a doubt on the number before the math.
- **Hold:** 3.0 s.
- **Sfx:** whoosh_airy at 4.37 (the cut), marker_line at 6.71.
- **Camera:** Off his face.
- **Captions:** Off (the kinetic text is the caption).

### 7.37-8.90 · TURN
- **Words:** "So let's actually do the math."
- **Shown:** His face.
- **Why it explains:** A human beat before the explainer.
- **Hold:** 1.5 s.
- **Sfx:** None.
- **Camera:** 1.2 static, centred.
- **Captions:** On.

### 8.90-18.93 · BODY 1, the math
- **Words:** "Let's assume … close 45% of those leads. So $69 divided by 0.45% is actually about $155"
- **Shown:** An M8I dark-gold explainer:
  - Phase A: his words as a kinetic heading; 20 lead icons; 9 light up gold with a check on "close"; "45% closed" in Caveat at 250 px.
  - Phase B: the grid shrinks to the top; "$69 ÷ 0.45" builds word by word at 200 px; a gold rule; "about"; "$155" in gold at 330 px; "per booked job".
  - A polaroid PIP of Nick (M8I source card).
- **Why it explains:** A viewer SEES 9 of 20 leads booked, then sees the division happen as he says it.
- **Hold:** The grid holds 4.5 s; the equation builds over 4 s; $155 holds 1.7 s.
- **Sfx:** whoosh_medium at 8.90, ui_pop at 10.85 (the leads light), ui_pop at 14.62 (0.45 lands), thud_bright at 17.27 ($155).
- **Camera:** Off (the PIP stays live).
- **Captions:** Off.

### 18.93-21.23 · BODY 2
- **Words:** "and that's even before you ever touch a wrench."
- **Shown:** An N21 photoreal still: a closed red toolbox under a work light (Higgsfield), a Ken Burns push from 1.0 to 1.08, "$155" in gold, and kinetic text with gold on "touch a wrench". It enters through a white flash dip (Db).
- **Why it explains:** It makes "before any work is done" concrete.
- **Hold:** 2.3 s.
- **Sfx:** whoosh_airy at 18.93, wrench_down at 20.73.
- **Camera:** Off.
- **Captions:** Off.

### 21.23-23.63 · BODY 3
- **Words:** "And trust me, that number is going only up."
- **Shown:** His face (seated).
- **Why it explains:** A personal claim, so his face carries it.
- **Hold:** 2.4 s.
- **Sfx:** riser_short, peaking at 23.63 into the next scene.
- **Camera:** 1.35, pushing to 1.45 over 0.5 s on "only" (reason: going ONLY UP).
- **Captions:** On ("only up" is the key line).

### 23.63-26.20 · BODY 4
- **Words:** "Plumbers who ran these ads last October"
- **Shown:** A Db light canvas:
  - kinetic text with a marker on "ads";
  - a "Google Local Services Ads" label;
  - a replica of the Google LSA ad unit, 860 px wide (photo, Google Guaranteed-style badge, stars, "Sponsored", business lines, phone icon), with layout measured from Google's LSA page;
  - "last October".
- **Why it explains:** It shows exactly which "ads" he means.
- **Hold:** 2.6 s.
- **Sfx:** (the riser lands).
- **Camera:** Off.
- **Captions:** Off.

### 26.20-28.63 · BODY 5, the stat
- **Words:** "paid 7.7% more this year."
- **Shown:** An M8I dark scene:
  - "Plumbers who ran these ads paid";
  - **"+7.7%" at 380 px gold with a glow** (De number punch);
  - kinetic "more this year";
  - bars: Last October against This year at true scale (×1.077), with "+7.7% per lead" in Caveat;
  - the PIP.
- **Why it explains:** It is the stat Nick asked to be strong, and the bars show how big 7.7% really is.
- **Hold:** 2.43 s.
- **Sfx:** boom_deep at 26.22.
- **Camera:** Off.
- **Captions:** Off.

### 28.63-30.73 · LOOP / ACTION
- **Words:** "So track the costs per booked job,"
- **Shown:** His face (standing).
- **Why it explains:** It is the action step.
- **Hold:** 2.1 s.
- **Sfx:** None.
- **Camera:** 1.6 static (the only way to centre this take).
- **Captions:** On.

### 30.73-34.13 · COMPARE
- **Words:** "and then compare it to the costs that you get from ranking higher on Google,"
- **Shown:** A Db light canvas:
  - kinetic text with a marker on "ranking higher";
  - a "$155 per booked job from ads" tile;
  - a Google results card ("plumber near me", 4 organic results) arrives on "costs";
  - on "higher", "Your Plumbing Co." climbs from 4th to 1st while the others step down.
- **Why it explains:** It shows what "ranking higher" means as a list, against the $155.
- **Hold:** The tile holds 3.1 s; the list holds 2.4 s, with the climb taking 0.55 s.
- **Sfx:** whoosh_airy at 30.73, ui_pop at 33.28 (the climb).
- **Camera:** Off.
- **Captions:** Off.

### 34.13-36.83 · CTA / PAYOFF
- **Words:** "where every lead is completely organic."
- **Shown:** His face.
- **Why it explains:** The payoff line.
- **Hold:** 2.7 s.
- **Sfx:** chime_soft at 36.27 ("organic").
- **Camera:** 1.6, pushing to 1.7 over 0.7 s on "completely" (reason: the payoff).
- **Captions:** On.

## Numbers

**Face against shown**
- Face shots: 13.1 s of 36.8 s, which is 36%. That includes the 1.0 s punch onto the paper, so his actual face is about 33%.
- Shown scenes: 64%.
- Dark-glass pills or stickers: **0**.

**Caption chunks (Netflix and BBC limits)**
- Every chunk is ≥ 0.66 s and ≤ 20 cps, except:
  - "Did you know that plumbers" at 24.5 cps over 1.06 s. It is the opening line, timed word by word to his speech, and there is no room for a second line above the paper.
  - The last word, "organic.", at 0.61 s, because the video ends there.

**Sound effects**
- 15 events.
- Each peak is 9.5-11.0 dB under the voice peak within ±1 s, checked on the final mix (mix minus aligned voice). Evidence: `audit/edit-gate/r9v3/gate_sfx_waveform.png`.

## Departures from the refs and rules (logged)

1. **The face share is 36%.** That is inside the 25-50% target, but the face shots run tight:
   - The seated shots are 1.35-1.45x.
   - The late standing shots are 1.6x, which is 1.07x of the 1620 px source, so there is no softness.
   - This breaks the "more than 2 s at more than 1.25x" rule. Nick's "centre me" wins, and centring needs z ≥ 540/face-x.
2. **The opening scale is 1.15, not ≤ 1.08,** for the same reason.
3. **The LSA card is a replica, not a screenshot.** Google search returned a reCAPTCHA to Playwright, and the card on Google's LSA page is an animation, not page elements. The layout, sizes and colours were measured from a Playwright capture of the LSA page.
4. **Captions appear only on face shots.** Scenes carry his words as kinetic type, following Mayer: keywords next to the picture.
5. **The hook caption is a single small line** while the paper sits right above the band.
6. **The results are made-up example businesses** ("Your Plumbing Co.", "Rapid Flow Plumbing", …), with no real company named.

## Facts to check before posting (not verified)

- **"$69 per lead in October" and "+7.7% this year": NOT verified online.** What I found instead:
  - SearchLight (Feb 2026): about $57 per lead, 44.5% book rate.
  - Data-Driven Trades: $69.26 (May 2026).
  - Nick should confirm the source for both numbers. If they are wrong, only the words file and the scene text change.
- The stat is **Google Local Services Ads**, not Angi. Nick's review called it Angi; the script and the screen say Google LSA.
- He says "45%" and then "0.45%". The screen shows "÷ 0.45", which is correct. $69 / 0.45 = $153.33, but he says "about $155". The script's $69 / 0.445 = $155.06 matches the 44.5% book rate. The screen follows his words.
