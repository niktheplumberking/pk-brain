# #7 Skit (marketer vs plumber): v3 conversation plan (phase 1, 30 Nov 2026)

Main thread: **Claude Editor**.
- Why: Nick's 30 Nov review of #7 (`/tmp/claude-0/edit/b1v3/nick-review-30nov.txt`, "video #7") and skill `pka-video-edit` rule 23.
- Status: phase 1 is done (gaze analysis, timeline, EDL, audio, composite base). Phase 2 (labels, captions, render, review) waits for the go after the other reels pass.
- Work folder: `/tmp/claude-0/edit/b1v3/r7/`.
  - `cam.mp4`: composite base, 1080x1920, 30 fps, no audio.
  - `voice.wav`: the cut voice, unprocessed except one plain +16 dB gain on the closing aside (see Audio).
  - `edl.json`: lines, layer pieces, audio joins and `cuts_out_f`.
  - `layers.json`: the raw time of each role for every out frame.
  - `words.json`: out-time words with speaker.
  - `listener_table.json`: gaze numbers per listener span.
  - `gaze/gM.json` and `gaze/gP.json`: per-frame MediaPipe data. `gaze/frames.json`: the classes.
- Tools (work folder `tools/`):
  - `align_takes.py`: MMS alignment of each take;
  - `spans.py`: gaze classes and silence;
  - `build_tl.py`: timeline to EDL, audio and words;
  - `comp_v3.py`: the compositor;
  - `listener_table.py`;
  - `sheet.py`: face contact sheets.
- New length: **46.40 s** (1392 frames). The v2 was 43.53 s. The extra time is real turn-taking gaps and the marketer's continuous acted ending.

## 1. How gaze was measured
- Tool: MediaPipe FaceLandmarker (float16 task model).
  - Run at 10 fps on each role's half of the frame, on both raw clips, over the full length (M clip 411 s, P clip 237 s).
  - Output per frame: head yaw, pitch and roll from the transformation matrix; iris position between the eye corners (eyeH); the eye-look blendshapes; jawOpen.
- Calibration: checked on stills.
  - **M:** yaw +50..+58 = looking at the plumber seat. Pitch +12..+22 with yaw near 0 = looking at the laptop.
  - **P:** yaw -50..-57 = looking at the marketer seat. Beyond about -60 the face is in full profile and the detector drops it ("noface"); the stills show he is looking at the marketer then.
  - **P:** yaw +38..+45 with pitch +7..+15 = **head down to the right, at his hands**. This is the "staring at the floor in the left bottom corner" pose Nick saw: his left is the viewer's right.
- Silence: the role's own audio stays under floor+12 dB within ±0.12 s, and jawOpen < 0.15.
- Classes:
  - M: atP / toward / laptop / cam / awayL.
  - P: atM / toward / downR (floor) / down / cam.

### What the footage holds (silent listener material, measured)
- **Marketer:** about 23 s of silent atP footage, in 0.4-2.4 s pieces.
  - Biggest pieces: 102.3-104.3, 66.7-68.6, 86.9-89.1, 310.5-312.4, 297.3-299.2 and 94.0-95.5.
  - Plus long laptop stretches: 114-183 and 231.6-243.6.
- **Plumber:** only about **6 s** of silent atM footage in the whole clip.
  - Pieces: 11.3-13.0, 15.6-17.2, 22.0-23.2, 46.8-48.4, 54.4-54.9, 67.6-68.2, 76.3-76.7 and 80.9-81.7.
  - 23.3-46.6 (23 s), 55.3-63.0, 87.5-94.9 and 229.7-233.7 are all the downR "floor" pose.
  - **The plumber was mostly recorded looking down at his hands between his lines.** This is the root of Nick's complaint. A perfect plumber listener therefore does not exist for most of the marketer's lines.

## 2. Rules used to build the timeline
1. Every line plays the speaker's own take continuously. Each layer runs straight from listening into its own line, with no cut, wherever the raw clip allows it (Nick's "you don't actually have to cut it").
2. A listener cut goes either at a speaker change, or as a *match cut*: same gaze class, head position within about 10 px. No listener cut lands mid-word.
3. A look-away is allowed only when it is motivated by the words, and it ends with a turn back to the speaker where possible.
4. **No source span is used twice.** This is checked by the script (`edl.json`, overlaps: none, both clips).
5. Line edges come from MMS forced alignment plus the energy envelope. Audio joins sit at the quietest 10 ms in the middle of each gap: all joins measure -58.8 to -63.6 dB, i.e. room tone.
6. Turn gaps are 0.15 s; 0.20 s on the plumber-to-plumber change; 0.30 s after the contract question. The marketer's own continuous take sets the 0.53 s before "Yep".
7. Start: 0.053 s before "Buddy," (was 0.18 s). End: 0.098 s after "right." (was 0.38 s).

## 3. The conversation, line by line (out time · words · speaker take · listener spans with gaze)
Gaze numbers are medians over the span: yaw/pitch in degrees, plus the class mix. Raw times are seconds in the raw clip.
- M clip = `Video 28.11.26, 17 34 02.mov`.
- P clip = `Video 28.11.26, 17 25 51.mov`.

### L1 · 0.05-2.42 · M: "Buddy, you just got 40,000 impressions."
- **Speaker:** M raw 99.77-102.42, the same take as v2. He turns from the laptop to the plumber on "Buddy".
- **Listener P:** raw 10.53-13.09 (**acted, one long hold, no cut**). P runs on into his own L2 with no cut.
  - He looks down at his hands for 0.7 s.
  - He turns to the marketer on "you just got" (raw 11.2-11.6).
  - He holds on the marketer (yaw -55, profile) to the end of the line.
  - Mix: downR 31%; atM, profile and noface 66%.

### L2 · 2.55-5.05 · P: "Oh, that's actually cool. How many calls did we get?"
- **Speaker:** P raw 13.09-15.59, the only take. It is continuous from L1.
- **Listener M:**
  - 2.42-3.73: raw 102.19-103.50. Continuous from his own L1: his acted reaction while he keeps looking at the plumber (atP 100%, yaw 54.3, pitch 5.0, eyeH 0.70).
  - 3.73-5.17: raw 66.80-68.23. **Match cut** atP to atP (atP 100%, yaw 53.8, pitch 7.4, eyeH 0.70; head x 607 vs 621 in raw px). It is needed because his take left only 2.13 s between L1 and L3 for a 2.5 s plumber line.
  - 5.17: cut on his own L3 onset.

### L3 · 5.22-8.46 · M: "Well, impressions are something similar to the call. How many did you get?"
- **Speaker:** M raw 104.27-107.56, the same take as v2.
- **Listener P:**
  - 5.05-5.63: raw 15.59-16.17. Continuous from his L2, still on the marketer (atM 100%, yaw -55.6).
  - 5.63-8.53: raw 121.90-124.80. **The deadpan look to camera, then a side-eye to the marketer** (cam 62%, toward 38%, yaw -0.8 then -28; eyes roll up at 123.6 and turn to the marketer at 124.0).
  - **Gaze to the speaker was not possible here.** The only unused atM pieces left are 0.4-0.6 s long and would need 3-4 jump cuts. I chose the one-cut sitcom beat instead: a "look to the camera" on "impressions are something similar to the call". **Nick to confirm he likes it.** The fallback is 67.6-68.2 plus 54.4-54.9 atM with more cuts.

### L4 · 8.60-13.35 · P: "Really? Because I only got like two calls and both calls were from the guys similar to you."
- **Speaker:** P raw 17.27-22.02, the only take.
- **Listener M:**
  - 8.46-9.33: raw 107.56-108.43. Continuous from his L3 (atP 100%, yaw 54.0).
  - 9.33-13.43: raw 86.93-91.03. **Match cut** atP to atP (head x 614 vs 613).
    - He looks at the plumber for 2.1 s, through "...two calls and both calls were".
    - Then he looks down at the laptop on "...from the guys similar to you": caught out, a motivated look-away.
    - Mix: atP 51%, laptop 37% (median yaw 45.2, pitch 10.1).

### L5 · 13.51-17.51 · M: "Okay, okay, okay. I got it. I'm gonna buy you new leads, but it's gonna cost you 50 bucks."
- **Speaker:** M raw 226.38-230.38, the same take as v2. The "50 bucks" now plays whole: the v2 cut was inside "bucks".
- **Listener P:**
  - 13.35-15.13: raw 22.02-23.80. Continuous from his L4.
    - On the marketer about 0.9 s (raw 22.0-22.9: atM, profile).
    - Then he looks down at his hands: deflated, on "okay, okay, okay, I got it".
    - Mix: downR 28%; atM, profile, noface and cam 72%.
  - 15.13-17.65: raw 45.97-48.49. **Match cut** downR to downR (identical posture). He looks up and turns to the marketer on "...new leads, but it's gonna cost you 50 bucks" (raw 46.6-47.0). He stays on him straight into his own L6, with no cut.
    - Mix: downR 24%, toward 12%; atM, profile and noface 60%.
  - **Partly impossible.** About 1.5 s of the downR pose remains (raw 23.2-23.8 + 45.97-46.6). It is used once, motivated, from two different clips, and it ends in a turn to the speaker.

### L6 · 17.65-23.55 · P: "I don't think you quite match the quality you described, so I'm just not gonna continue working with you."
- **Speaker:** P raw 48.49-54.39, the only take.
- **Listener M:**
  - 17.51-19.13: raw 230.38-232.00. Continuous from his L5. He looks at the plumber (0.6 s), then turns down to the laptop as the complaint starts (atP 38%, cam 31%, laptop 25%).
  - 19.13-23.67: raw 240.63-245.17. **Match cut** laptop to laptop.
    - He types (about 3 s) ...
    - ... then **whips round to the plumber exactly on "not gonna continue working with you"** (raw 243.6, eyebrows up), and holds.
    - Mix: laptop 65%, atP 20%, toward 13%.
  - **A choice, not a lack.** About 4 s of laptop remains while the plumber talks. Nick flagged this pose (v2 at 22-25 s). Here it is short and it pays off with the turn on the key words. The all-atP alternative needs 4 pieces (66.7-68.6 is already used; 297.3-299.2, 243.6-245.2 and 40.8-42.0) with head x jumps of 25-75 px, i.e. visible jump cuts every 1.5 s. **Nick to confirm.**

### L7 · 23.75-27.88 · P: "And I also need you to send me back my website so that I can have full control over it. Okay?"
- **Speaker:** P raw 76.82-80.95: the last of three takes, the one that ends on "Okay?". At 23.67 **both halves cut together** (P to P line change, 0.2 s gap): a deliberate full-frame cut.
- **Listener M:** 23.67-28.02, raw 308.10-312.46.
  - He faces front, then rolls his eyes up (raw 309.9: exasperated).
  - He turns to the plumber (raw 310.3) and holds.
  - He runs straight into his own L8 with no cut.
  - Mix: cam 52%, atP 45% (yaw 12.6 then 49.5).

### L8 · 28.02-36.65 · M: "Okay, but are you sure about that? Because your Google profile and website are under our name, and you've signed for a 12-month contract."
- **Speaker:** M raw 312.46-321.08, the same take as v2. It has two natural pauses inside (0.30 s and 0.44 s). They are kept: cutting them would put jump cuts on the speaker.
- **Listener P:** 27.88-36.87, raw 80.94-89.93, continuous from his L7 with no cut.
  - On the marketer (0.75 s, through "Okaaay").
  - A sigh.
  - He looks down, then **hand to his forehead** (raw 83.4-88.0, about 4.5 s) through "...your Google profile and website are under our name".
  - He drops his hand and stares at his hands through "...12-month contract".
  - Mix: downR 74%, noface 13%, atM 9% (median yaw 39.0, pitch 13.4, eyeH 0.80).
  - **Gaze to the speaker was impossible.** The plumber clip has no unused silent atM footage longer than 0.6 s for a 9 s line. I chose the one continuous take where the down pose *acts* something (the head-in-hand "oh no"), rather than a stitched mosaic.
  - Only real fix: a 15 s pickup of the plumber listening while he looks at the marketer seat, in the same setup and clothes. Offered to Nick; nothing is scheduled.

### L9 · 36.96-44.84 · P: "And this is exactly, guys, why you should never ever ask for anything else rather than call, and always keep everything under your full ownership."
- **Speaker:** P raw 220.96-228.84. It starts after the aborted "and this is that" (raw 219.75-220.40), which stays out.
- **Listener M:** 36.65-45.37, raw 321.08-329.81. This is his acted ending, continuous with no cut from L8 to the end.
  - On the plumber (0.7 s).
  - Glances down.
  - Then looks at the camera and **points his thumb at the plumber** (raw 324-330), as Nick asked in the raw clip.
  - Mix: cam 78%, laptop 13%, atP 8%.

### L10 · 45.37-46.30 · M: "Yep, he is right."
- **Speaker:** M raw 329.81-330.74, in the same continuous run.
- **Listener P:** raw 228.84-230.40, continuous from his L9.
  - He looks at the camera (0.8 s) ...
  - ... then down (last 0.6 s).
  - Mix: cam 56%, downR 44%.
- The reel ends 0.10 s after "right.".

## 4. Where the listener does not look at the speaker (honest summary)

| Out (s) | Who | What instead | Why |
|---|---|---|---|
| 0.00-0.70 | P | Looks down, then turns to M on "you just got" | Acted start. It reads as being addressed. |
| 5.63-8.53 | P | Deadpan to camera, then side-eye at M | Not enough unused at-M footage (one-cut sitcom beat) |
| 11.4-13.4 | M | Looks down at the laptop on "guys similar to you" | Motivated (caught out) and continuous |
| 14.2-15.7 | P | Head down (about 1.5 s, two clips, match cut) | No at-M footage left; ends with a turn up on "50 bucks" |
| 18.1-22.1 | M | Laptop, then whips round on "not gonna continue" | Choice: fewer cuts. Nick to confirm. |
| 23.7-25.9 | M | Front, eyes up (exasperated), then turns to P | Acted, continuous into his line |
| 29.0-36.9 | P | Sigh, head in hand, eyes down | **Impossible**: no plumber at-M footage for a 9 s line |
| 38-45 | M | To camera, pointing at P | Nick's own acted ending |
| 45.8-46.4 | P | Looks down after his line | End of his take |

The downR "floor" pose that Nick hated appears 4 times, each from a different stretch of the raw clip and never the same frames:
- 0.7 s at the opening;
- 1.5 s in L5;
- the L8 reaction;
- 0.6 s at the end.
Only L8 is long, and there it carries the hand-to-head action.

## 5. Cuts (all frames at 30 fps; `edl.json` `cuts_out_f` = 112, 155, 169, 256, 280, 403, 454, 574, 710, 1106)
- M layer: 112 (match), 155 (L3 onset), 280 (match), 403 (L5 onset), 574 (laptop match), 710 (full cut).
- P layer: 169 (to camera), 256 (L4 onset), 454 (downR match), 710 (full cut), 1106 (L9 onset).
- The v2 `CUTF` in `R7.tsx` missed 307, 521, 786, 1204 and 1279. Those were pause-tightening skips inside a take, and the v3 EDL has none of them. Phase 2 must take every cut from `cuts_out_f`.
- The v2 cut faults are gone:
  - 10.23 "like" clipped;
  - 13.07 "you.|Okay" 0.055 s;
  - 16.87 cut inside "bucks";
  - 26.20 cut inside "it";
  - 34.63 cut 62 ms inside "contract.";
  - 42.63 cut inside "Yep";
  - head 0.18 s;
  - tail 0.38 s.
  - How: every line now plays whole from one take, and joins sit only in the gaps between lines. A whisper re-transcription of `voice.wav` has every scripted word in order.
  - Whisper hears "guy" for "guys" and "new lease" for "new leads". The captions use the script words.

## 6. Audio
- One voice track: each line comes from its speaker's raw clip, sample-cut at room tone, with 64-sample click guards. There are no fades and no processing (rule 3).
- **"Yep, he is right." is spoken about 20 dB softer** (-53.5 dB RMS against about -33 for the other lines). It gets the same plain +16 dB gain the v2 used. The gain starts 30 ms before "Yep", so the room-tone step hides under the word onset.
- `loudness.sh` runs on the final render (phase 2).

## 7. Composite base
- `comp_v3.py` is the repo compositor (`tools/content/edit/skit_split_composite.py`) driven by `layers.json`. Settings:
  - seam x 520 over the lamp;
  - 40 px feather;
  - plumber layer shifted 6 px left and 4 px down, borders edge-replicated;
  - per-frame EMA brightness match (gain 0.86-1.11).
- Seam checked frame by frame at every gesture near it:
  - The marketer's raised hand in L5 (f403-420) reaches x 503, so the seam moves to 545 there (`seam.json`). The plumber's arm is at x ≥ 570 then.
  - The plumber's hand gestures in L7 and L9 stay at x ≥ 550: no change.
- The opening frame shows the marketer finishing his turn from the laptop: 2 frames before "Buddy". It is accepted as part of his line.

## 8. Phase 2 build (done 30 Nov)
- **Composition:** `tools/content/remotion/src/pk31/R7v3.tsx` (id `R7v3`, registered in `Root.tsx`), with words in `r7_words31.ts`. `lib31.tsx` is unchanged and R9v3 still renders.
- **Labels "MARKETER" / "PLUMBER":**
  - white, 74 px Urbanist 900, letter spacing 1, dark shadow, no tilt;
  - centre y 680 (text about y 643-717), on screen from frame 0 to the last frame;
  - MARKETER centred at x 285 (about 105-465, right of the window glare); PLUMBER centred at x 775 (about 620-930), so there is a gap of about 150 px.
  - Heads stay at y ≥ about 740, so no label touches a head. That includes the plumber's hand on his forehead in L8 and the marketer pointing in L9-L10.
  - The labels are far below IG's top UI (≤ about 250).
  - The first try (92 px at y 610) read as one word, "MARKETERPLUMBER", and was rejected.
- **Captions:**
  - one line, 1-3 words, 84 px, fixed centre y 1350 (line bottom about 1396). That is at knee and shin level and clear of IG's bottom UI (about 1420).
  - Sync wins (lib31): a chunk appears on its first word and never leaves before its last word ends. It holds through silence until the next chunk, at most 0.53 s after its last word ("ownership.").
  - **Speaker tint:** spoken words take the speaker's colour, marketer #B0124F (his pink tee) and plumber #0B4FA8 (his jeans). Each word still changes colour once. It reads clean in every frame.
  - The upcoming words (white 55%, house style) are faint where they sit on the light jeans. This is accepted so the lib default stays the same.
  - `capcheck31.py`: **35 of 64 chunks miss** the ≥ 0.7 s or ≤ 20 cps target. Both roles speak at 20-30 chars/s, and the 3-word / one-line cap means a chunk cannot slow them down. Sync wins, and no chunk leaves early.
- **Graphics:** none.
- **SFX:** none (an editor's choice). A deadpan, realistic two-person argument is the hook, and a stinger on "not gonna continue working with you" made it read like a meme edit. The marketer's whip-round already lands that beat. **This clashes with skill rule 17 ("a reel with no sfx fails"). Flag it to Nick** as a possible skit exception.
- **Camera:** a static two-shot at 1.0x with no punch-ins. Pace (rule 6) comes from the 10 listener cuts and the caption changes every 0.3-1.1 s.
- **Render:** `out/r7v3_l.mp4`, 1080x1920, 30 fps, 46.40 s (1392 frames), h264 + aac.
  - `loudness.sh`: gain 19.26 dB plus a peak limit touching 3.58%. Result -17.35 LUFS, -1.4 dBTP, pass=yes. The voice is quiet against its few loud syllables, so the -14 target is not reachable within the peak cap.
- **Self-review:**
  - 2 fps contact sheet of all 93 frames: labels and captions are in place in every frame, and the tint matches the speaker throughout.
  - Seam strip at 2 fps: no hand or arm is cut.
  - Gaze: the listener looks at the speaker except at the 3 logged moments (L3, L6, L8).
  - A faster-whisper transcript of the export has every scripted word in order (ASR spelling slips only).
- Still to do (not part of this build): the `pka-reel-reviewer` pass and delivery to Dropbox `CLAUDE EDITOR\07 DONE`, after Nick answers the questions below.

## 9. Fix round after the independent review (30 Nov)
The review passed the labels, caption y, cuts, in/out times and no-reuse check, and failed 9 items. Fixes are below. The timeline script is now `/tmp/claude-0/edit/b1v3/r7/tools/build_tl2.py`, and the composite was rebuilt with `comp_v3.py`.

- **Listener footage (items 4-7).** I searched all footage in both clips for a facing listener: head pose, plus lip movement measured with MediaPipe (inner-lip gap over face height, 15 fps), plus a transcript of the takes. Usable silent, lips-still facing footage that was still unused:
  - plumber: 54.5-54.9, 67.5-68.63 and 16.17-17.2;
  - marketer: 94.0-95.33 and 297.3-300.27.

  Everything else that faces the other person is a spoken take, where the lips move. The plumber's clip 0-5 s is him walking in and sitting down.
  - **Item 4** (plumber floor pose during L5): out 14.33-15.87 is now plumber raw 54.5-54.9 + 67.5-68.63 (atM, yaw -51 to -56). His L6 take then starts at raw 46.70, already turning to the marketer. No floor pose remains in L5.
  - **Item 6** (marketer not facing the plumber):
    - L4 11.43-13.43 is now marketer raw 94.0-95.33 (atP, yaw 44-51) + 299.6-300.27 (yaw 23-33, turning on into L5).
    - L7 23.67-25.97 is now marketer raw 297.3-299.6 (atP, yaw 42-45). The L8 take starts at raw 310.4, where he has just turned to the plumber.
  - **Item 7** (plumber floor pose at the end): plumber raw 16.17-17.2 (atM, silent) from 45.37, cut on "Yep".
  - **Item 5** (opening): the marketer's first 2 frames are now a hold of his frame 2. That is 0.067 s, before any voice, and is not a reuse of a span.
    - **The plumber's look down at 0-0.67 s stays.** The only footage left that faces the marketer was needed for items 4 and 7, and a 0.4 s piece followed by a cut back to the downward look would be worse.
    - He turns to the marketer on "you just". This is **for Nick** next to L3/L6/L8: the fix is a pickup of the plumber already looking at the marketer, or accepting the motivated turn.
  - New cuts (out frames): 343, 383, 430, 442, 476, 779 and 1361. The full list is in `edl.json`. The no-reuse check passes for both clips.
- **Item 8** (L10 room-tone jump): the +16 dB gain now applies only on the words, from 10 ms before each word to 20 ms after it, with 80 ms fades. The room tone between words stays at 0 dB.
  - 50 ms RMS in the gap between "Yep," and "he", after loudness.sh: **before -23 to -28 dB, after -36.6 dB**. Other line gaps in the reel measure -37.0 to -40.9 dB.
  - Pre-loudness: the gap went from -40 to -43 dB down to -56/-57 dB, matching the reel's room tone of -56 to -60 dB.
- **Item 1** (caption flashes): the chunks were re-split. Every chunk stays 1-3 words, one line and one speaker, and sync wins.
  - "How many did / you get?"
  - "and both / calls were / from the guys / similar to you."
  - "cost you 50 / bucks."
  - "my website so / that I can / have full control / over it."
  - Remaining chunks under 0.45 s:
    - "need you to" 0.38 and "send me back" 0.42. This is impossible to avoid: "And I also need you to send me back" is 9 words in 1.29 s, which needs at least 3 chunks of 3 words, an average of 0.43 s.
    - "How many did" 0.44, "but it's gonna" 0.44 and "Yep," 0.42 (about 13 frames).
  - `capcheck31`: 38 of 64 chunks miss ≥ 0.7 s or ≤ 20 cps. No chunk leaves early.
- **Item 2**: "and you've signed" (what he says) and "contract." (a statement).
- **Item 3** (readability):
  - `lib31.tsx` `Captions31` gets an optional `look` prop. It is additive: without it nothing changes, and R9v3 still renders.
  - R7v3 uses it: a 4 px charcoal (#161616) ring plus a drop shadow on every word. Upcoming words are solid white. Spoken words are bright speaker colours, marketer #FF4D88 and plumber #4DA6FF.
  - Contrast of each fill against its ring: white 18.1:1, pink 5.8:1, blue 7.1:1. The ring against the light jeans and chair is 6.7-9.1:1.
  - Checked on crops at 5.33, 18.83, 30.73, 43.53 and 31.5 s.
- **Item 9**: `flags.json` was generated with make_beats.py, labels from the words, and `flag_cut.mjs none`. There is 1 flag:
  - F1 45.37-46.30 "Yep, he is right." (after_payoff). It is kept as the scripted closing line; **Nick decides**.
- **Render:** `out/r7v3_l.mp4`, 46.40 s, 1080x1920, 30 fps. `loudness.sh`: gain 19.27 dB, peak limit touching 3.62%, -17.36 LUFS, -1.4 dBTP, pass=yes.
- **Self-review:**
  - 2 fps contact sheet: every listener faces the speaker except the 3 logged moments (L3, L6, L8) and the plumber's opening 0.67 s.
  - Seam strip at f395-480: the marketer's hand is never cut.
  - A transcript of the export has every word.
  - Review note left as is: the pause before "Yep" stays 0.53 s. It is the marketer's continuous take into his thumb-point, and trimming it would need a jump cut on his half.

## Decisions for Nick
1. L3: is the plumber's deadpan look to the camera OK? The alternative is 3-4 jump cuts of him looking at the marketer.
2. L6: is it OK that the marketer types for about 3 s, then whips round on "not gonna continue working with you"? The alternative is 4 atP pieces with visible jumps.
3. L8: is the head-in-hand "oh no" reaction OK for the 9 s contract line? The only full fix is a pickup shot of the plumber listening.
4. Opening 0-0.67 s: the plumber looks down at his hands, then turns to the marketer on "you just". No unused footage of him facing the marketer was left. Is the motivated turn OK, or should there be a pickup shot?
5. Mind-reader flag F1: keep "Yep, he is right." (the scripted closing line after the payoff) or cut it?
6. No sound effects (clashes with skill rule 17): is this OK as a skit exception?
