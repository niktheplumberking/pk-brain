# Edit refs v3: how the refs SHOW the point (measured 30 Nov 2026)

Written after Nick's 30 Nov review of batch 1. His points:
- The edits copied one ref (snap_AQNt0, now deleted: never use it).
- Dark-glass pills, cards and stickers made up almost 100% of the graphics.
- His face was on screen about 95% of the time.
- There were no sound effects.
- Zooms had no reason.
- Text vanished before anyone could read it.
- The edits decorated instead of explaining.

This file replaces nothing in `edit-refs-breakdown.md`, which is still the source for cut rate, loudness and caption sizes. It adds three things:
1. What each ref puts on screen, and on which word.
2. How long each element holds and which sound goes with it.
3. The research limits for reading time and screen position.

Refs used: Db (`ig_DbGpYlnKnex`), De (`ig_De25fKeTRl7`), `main_components_showcase`, `components_showcase_1`, M8I (`snap_AQM8I`),
N21 (`snap_AQN21`), PsF (`snap_AQPsF`). **Not Nt0.** Frames: `/tmp/claude-0/edit/b1v3/w9/ref/<ref>_<second>.jpg` (temporary).

## 1. Face vs shown: off-face share per ref

Measured with an OpenCV Haar face detector at 10 fps (`w9/an/face.json`). A graphic laid over the face still counts as "face".

| Ref | Face on screen | What carries the off-face time |
|---|---|---|
| Db | 17% (the speaker is small in a 2-person frame) | White canvas with real UI screenshots (IG profile, Shopify sales card), kinetic lines, big counters |
| De | 98% | Graphics sit beside or over the face: numbered list, phone mockup, DM bubble, video wall behind him |
| main_components_showcase | 100% | A phone card on his chest demos each effect |
| components_showcase_1 | 1% | Pure layer demo (raw vs edited) |
| M8I | 48% | Full-screen dark-gold explainer: flow diagram, nodes, Caveat numbers, speaker as a polaroid PIP |
| N21 | 85% | Photoreal AI stills with two-tone text, giant numerals behind him, one huge yellow keyword |
| PsF | 70% | White IG-profile mockup and a pyramid graphic on his chest take turns with the face |

The rule this gives:
- **The face is not the default.** Every ref either leaves the face for a full-screen picture of the point (Db, M8I, N21) or puts that picture in the frame at the size of his torso (De, main, PsF).
- None of them keeps a bare face with a small sticker on it. That bare face with a sticker is what Nick circled.

## 2. Components that are not shapes, with timestamps

| Ref @ s | What is shown | On which word | Size | Hold |
|---|---|---|---|---|
| Db @2 | "the owner of" kinetic line, then the prospect's REAL Instagram profile screenshot as a dark card | the noun ("owner") | card about 55% W | about 2 s, until the next idea |
| Db @33 | "in closed" + a real Shopify "Sales summary" card, with the key figure (+$216.94K) highlighted green | the number | card about 66% W, the figure is the only colour | about 2.5 s |
| Db @58 | "it's over" + a counter "23,333" rolling up on white | the number word | number about 50% W | holds through the sentence |
| De @6 | Numbered effects list down both sides + phone mockup PIP, face stays | the list title | lists about 25% W each | about 3 s |
| De @19 | Wall of video thumbnails behind him + "to get all **46**" (46 yellow, about 30% W) | "46" | number about 30% W | about 1.5 s |
| De @23 | DM bubble ("Sent you the link / Open link") + a comment chip on his chest | "link" | about 60% W | about 2 s |
| M8I @8 | "Instagram Algorithm / the rules of the game" checklist, then "972K views" in gold Caveat | "views" | number about 55% W | about 2 s, with a broadband whoosh |
| M8I @16 | Flow diagram: phone node, line, gold "Non-followers" circle, "IT'S AN AUDITION" pill, 500 views + source polaroid | each node on its noun | full frame | the build adds a node every 0.5-1 s |
| M8I @22 | The same tree grows: 500K views ×1000, a profile card, a "The Algorithm" gear node | each noun | full frame | about 6 s total build |
| M8I @34 | IG Insights card "Sends per Reach" with a rising line chart + a "#1 METRIC" sticker | "metric" | card about 85% W | about 3 s |
| N21 @9 | "they hear one word" + **SALESMAN** in huge yellow across his chest | "salesman" | word about 75% W | about 1.2 s |
| N21 @12 | Photoreal AI still (a salesman with a briefcase), text two-tone grey/yellow "Nobody cares about your" | the subject | full frame | about 3 s, slow push |
| N21 @14 | Giant "4s" numeral behind him in the set, "You've got" caption | "four seconds" | numeral about 60% H | about 1.5 s |
| N21 @41 | Hourglass still, "One opening begs for a time" | "time" | full frame | about 2 s |
| main @17 | Phone card on his chest showing the named effect | the effect's name | about 45% W | 1-2 s each |
| PsF @4 | 3-tier pyramid on his chest, bottom tier glowing red | "bottom" | about 50% W | about 2 s |

**How they explain (the pattern Nick asked for):**
1. The thing he names is shown as a real object: a real UI screenshot, a photoreal still or a diagram. It is never shown as a generic pill.
2. It lands on the noun or number word itself, within one frame. It is never early, and it never lands on a filler word.
3. It is big: 45-100% of the width. The key number is the largest thing in the frame (Db 23,333; De 46; M8I 972K; N21 SALESMAN).
4. It holds 1.5-3 s, about one idea, and is replaced by the next idea. It never flashes for 0.5 s.
5. There is one accent colour per reel (yellow/gold in De, M8I and N21; green in the Db card), and only the key word gets it.

## 3. Sound pairing

The high-frequency onset method was inconclusive because sibilance masks it (`w9/an/*_sfx.json`). Spectrograms (`w9/an/spec_grid.png`) show:
- Broadband whooshes on full-screen entries (M8I 8.0 s, the "972K" reveal).
- A short broadband hit on the De sticker at 14.1 s.
- Music beds sit 13-15 dB under the voice (see `edit-refs-breakdown.md` §0).

Rule for ours:
- Every entry of a full-screen scene gets a whoosh.
- Every number landing gets a hit or thud, and a big number gets a boom.
- Every UI state change gets a pop.
- A written line gets a marker-pen sound.
- A real-object b-roll gets that object's sound (a wrench set down, a paper slide).
- **Peak of each effect = the voice peak within ±1 s, minus 10 dB** (`tools/content/edit/sfx_level.py`). The effect's peak is aligned to the frame of the event.

## 4. Research: reading time, subtitle position and speed, safe zones

| Source | Number | What we do with it |
|---|---|---|
| Netflix Timed Text Style Guide, English (partnerhelp.netflixstudios.com) | Max 20 characters/s adult (17 children); 42 characters per line; 2 lines max; min duration 20 frames (0.83 s at 24 fps); 2-frame gap between events | A caption chunk holds ≥ 0.66 s at our 30 fps and reads at ≤ 20 cps; otherwise merge it with the next chunk |
| BBC subtitle guidelines (via the clevercast.com summary; bbc.co.uk was not reachable from here) | 160-180 wpm = 0.33-0.375 s per word; about 0.3 s per word minimum; line ≤ 68% of the width | A hold of ≥ 0.3 s × words; caption width ≤ 820 px (76% of 1080; the line scales down to fit) |
| Brysbaert 2019, J. Memory and Language, "How many words do we read per minute?" | Silent reading of English non-fiction about 238 wpm (fiction 260) | On-screen lines of 4-8 words need ≥ 1.0-2.0 s if the viewer reads them; that is why scene text holds 1.5-3 s |
| Szarkowska & Gerber-Morón 2018, PLoS ONE 13(6): e0199331 | Viewers spend about 40-60% of the subtitle time reading at 12-20 cps; comprehension does not drop at 20 cps | Captions can run at speech speed; the picture still gets about half the attention, so it must explain on its own |
| Mayer, redundancy and signalling principles (multimedia learning) | Signalling helped in 26 of 28 tests; full on-screen text that repeats the narration hurts learning | Scenes show **keywords next to the picture** ("$69 ÷ 0.45", "+7.7%"), not the full sentence; full captions only on face shots |
| IG Reels safe zones (no official Meta number for organic Reels; third-party measurements) | Top about 14% (≈ 250-270 px), bottom about 35% (≈ 670 px) at 1080×1920, sides about 6%; the right rail of icons is 120-230 px wide | Key graphics sit between y 190 and 1250; captions use one fixed y = 1350 (70.3% H), chosen in review round 3 to clear the hook paper; the line bottom (≈ 1396) stays above the UI at ≤ 1420, centred away from the right rail. Nick prefers captions lower |

## 5. Rules this gives for v3 edits (all 7 reels)

1. **Face share 25-50%.** The rest is a full-screen picture of the point (Db light canvas, M8I dark gold, or an N21 photoreal still), or a large object on his chest (De, main, PsF).
2. **Pills, cards and stickers in the dark-glass style: at most 10% of moments.** Prefer real UI replicas, photographs, diagrams and numbers.
3. **Every shown element lands on its word** (word onset - 0.03 s), **is ≥ 45% W, and holds ≥ 1.5 s** (the key stat ≥ 2 s).
4. **Captions follow the pk31 spec** (`pk31-style.md` §1, review round 3): one line, 1-3 words, one fixed y (1350), one size. Sync wins. Each word changes once, from white 55% to charcoal 100%. Captions appear only on full-screen face shots.
5. **Camera caps: the opening ≤ 1.08x and face shots ≤ 1.30x. No punch-ins.** Off-centre takes go into a framed shot (`FramedCam`), not a bigger zoom.
6. **A sound goes on every event, 10 dB under the voice.** No silent transitions.
7. **One accent family per reel** (gold/yellow). No pink.
