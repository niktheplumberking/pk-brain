# Batch 1 restyle (#3-#10) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Steps use `- [ ]`.

**Goal:** Re-edit batch-1 reels #3-#10 to a new style that explains Nick's message with things SHOWN (full-screen explainers, real UI, b-roll, big numbers, objects), with sound effects, precise in/out cuts and calm, fixed captions; #7 skit last.

**Architecture:** New Remotion library `pk31/` (components at the level of the 03 INSPIRATION refs) on top of the kept parts of `pk29/lib29.tsx` (karaoke engine, cut-safe chunks, useT). Each reel gets a written scene plan (timeline from its script blocks) that an independent "viewer" agent approves before build. One pilot reel (#9) is built and judged against the refs before the rest.

**Tech Stack:** Remotion (pk-brain tools/content/remotion), ffmpeg, MMS forced alignment (precise_cut.py), MediaPipe (matte, head pose for #7), Epidemic Sound via Higgsfield `search_sound_effects`/`download_sound_effect`, Higgsfield image generation (b-roll stills, capped), Playwright (UI mockup checks).

**Spec:** Nick's review, Claude Editor thread 30 Nov 05:29 UTC (cmsg_015Ezzhub3Y5NMvHaXpu5C3fBt2SuaD5CRbfJEQETM9VRf) = skill `pka-video-edit` rules 13-24 (commit 0ebbbc1), plus rules 1-12 (29 Nov) and `rules/content-ops/edit-refs-breakdown.md`.

## Global Constraints
- Refs: Db, De, main components showcase, components showcase 1, M8I, N21, PsF. snap_AQNt0 is DELETED by Nick: never used again (also drop its boxed karaoke and green look).
- Dark-glass pills/cards/stickers/badges: at most 10% of visual moments per reel (count in the scene plan).
- Non-face time (full cutaway or face shrunk under a shown thing): target 35-55% of the reel.
- Every element explains the spoken point to a plumber who knows nothing; one focal element at a time; nothing overlaps by a frame.
- On-screen text reading time: hold >= max(0.8 s, 0.3 s + words / 3.5 wps); captions <= 17 characters per second (Netflix adult guideline), min 0.83 s per chunk where the speech allows.
- Captions: ONE fixed position per reel, low (block centre ~y 1290-1330 of 1920, inside x 130-950, above IG bottom UI), big (keyword line >= 110 px); hidden while a full-screen scene uses kinetic type; no colour flicker (a word goes upcoming -> spoken colour once).
- Camera: Nick centred (face centre x 540 +/- 40) unless a component needs the space; zoom only on a reason (emphasis word, reveal, return from cutaway), max ~1 eased move per 4 s, never during a graphic entry; no face-follow, no iris/vignette, no long tight hold (> 2 s at > 1.25x).
- Cuts: start <= 0.1 s before the first voice rise; end <= 0.15 s after the last word's energy falls to the floor; no silent tail, no visible stop; all inner cuts per rule 1 (aligned word edges, 0.01 s).
- SFX required on graphic/scene entries and key moments; each ~18 dB under the voice measured on the voice; credited in `rules/content-ops/sound-credits.md` (Epidemic Sound via Higgsfield, one download per track per video).
- Voice untouched except loudness.sh (rule 3); no fades/dissolves except the ref white flash dip into a full scene (1 f white + 13 f).
- Higgsfield credits: cap 200 of the 1194 for the whole batch; b-roll only where it explains a beat; photoreal, no text in the image, checked by eye.
- Never set dates for Nick; deliver to Dropbox `CLAUDE EDITOR\07 DONE` as "<Format> N - v2.mp4" (never overwrite), hash-checked.

## Review Focus
1. A plumber watching once must understand each block (#5 search-term confusion): the viewer agent answers "what is he saying here?" per block from frames only.
2. Shapes creeping back as the default visual: count them per reel, fail > 10%.
3. Text that flashes too fast to read (#9 "This year" 0.5 s): measure every on-screen text hold vs the reading rule.
4. Start/end of each reel (#4, #5, #6, #10): check the first 6 frames and the last 15 frames by waveform + frames.
5. Caption position drift between shots/scenes (#3): one y per reel, checked on every chunk.

---

### Task 1: Study all refs deeply (component sources)
**Files:** Create `rules/content-ops/edit-refs-v3.md`
- [ ] For each ref (Db, De, main, c1, M8I, N21, PsF) list the NON-shape components with timestamps, motion, sfx pairing, % of runtime spent off-face, how text holds for reading.
- [ ] Extract the "how they explain" pattern per ref (what is shown on which word).
- [ ] Output a component menu (>= 15 items) tagged by ref, excluding Nt0. Check: every ref has >= 2 entries.

### Task 2: pk31 library (components at ref level)
**Files:** Create `tools/content/remotion/src/pk31/` (lib31.tsx, scenes/*.tsx, ui/*.tsx); keep pk29 karaoke engine.
**Interfaces (produces):** `Captions31({words, cuts, y, hideRanges})`, `Cam31({moves})` (centred, reason-tagged moves only), scenes: `DarkExplainer` (M8I nodes/lines/PIP), `LightCanvas` (Db kinetic type + real UI card + photo grid), `BrollStill` (full-screen photo, slow Ken Burns, kinetic text), `PhoneObject` (3D phone with real UI, fly-in + glass sweep, De/N21), `NumberPunch` (count-up huge numeral), `BehindText` (matte), `PaperCut`/`HeadlineWall` (De), `FlashDip`, `ZoomThrough`, `CommentCTA` (real IG comment sheet UI, premium), real UI kit: Google search results, Maps 3-pack, GBP review card, Angi lead, phone call/SMS screen, contact form, IG profile.
- [ ] Fix karaoke flicker: word state goes upcoming -> spoken colour once (no black step) on light and dark scenes.
- [ ] Caption reading-time engine: merge/extend chunks to the reading rule within speech limits.
- [ ] Demo composition `Lib31Demo` rendering every component; render and inspect frames side by side with the matching ref frame. Check: each component judged "ref level" by an independent agent; fix until pass.

### Task 3: Precise in/out tool
**Files:** Create `tools/content/edit/edges.py`
- [ ] `edges.py <wav> --words words.json` -> first voice-rise time and last-word decay time (voice band 300-3400 Hz energy, floor + 10 dB, 5 ms hop).
- [ ] Run on all 8 masters' source audio; list current start/end offsets; check #4 end (~1 s quiet), #5 end break, #6/#10 start.

### Task 4: SFX kit
**Files:** `tools/content/remotion/public/sfx31/<reel>/`, rows in `rules/content-ops/sound-credits.md`
- [ ] Per reel, from the scene plan: search Epidemic Sound (whoosh soft, UI pop, click, typing, paper, number tick, riser, camera shutter), preview only when unsure, download one per track per reel, credit row.
- [ ] Level each against the measured voice (-18 dB), listen via waveform check: no effect louder than the word it lands on.

### Task 5: Scene plans for all 8 (from script blocks)
**Files:** `/tmp/claude-0/edit/b1v3/r{n}/plan.md` (copied to pk-brain `tools/content/plans/b1v3/`)
- [ ] Per block: words, what is SHOWN (component + ref source), why it explains the point, hold time, sfx, camera, caption on/off.
- [ ] Totals: shapes <= 10%, non-face 35-55%, >= 4 ref sources, Nick centred.
- [ ] Apply Nick's per-reel notes: #3 captions fixed; #4 premium CTA, end trim, keep 6-11 s style; #5 voice check at 3-4 s, no face-follow, one clear search story, end trim; #6 start on voice, no "copy word for word" sticker, "wrong" flicker, end trim; #8 no long zoom/iris at 18 s, keep calm feel; #9 Nick centred, "7.7% more than last October" strong readable moment, no 0.5 s "This year"; #10 start on voice, keep ending.
- [ ] Independent viewer agent reviews each plan against rules 13-24 and the refs; fix until pass.

### Task 6: Pilot #9
- [ ] Build #9 on pk31 from its plan; render; self-review frame by frame + audio.
- [ ] Independent "Nick's eye" review: side-by-side frames vs refs, understandable per block, counts. Fix until pass. Lessons go into the plan for Task 7.

### Task 7: Build #3, #4, #5, #6, #8, #10
- [ ] Two build agents (3 reels each) on pk31 with their approved plans; loudness.sh; self-review.
- [ ] pka-reel-reviewer (updated for rules 13-24) per reel; fix until pass.

### Task 8: #7 skit (last)
- [ ] Head pose per frame (MediaPipe face landmarks: yaw/pitch) on both sides; pick listener clips that look toward the speaker; never reuse a listener clip; longer shots where Nick acted the reaction (first 2-3 lines).
- [ ] Labels MARKETER / PLUMBER always on, big, bold, straight; captions low (leg level), big, readable; minimal graphics.
- [ ] Review as Task 7.

### Task 9: Reviewer agent update, encode, deliver
- [ ] Update `.claude/agents/pka-reel-reviewer.md` with checks for rules 13-24 (sfx present, shape share, caption y fixed, reading time, start/end edges, centred face, no Nt0 components).
- [ ] Two-pass ~18 MB encodes; copy to Dropbox 07 DONE as "<Format> N - v2.mp4"; stage back, stream md5 match.
- [ ] Memory + todo.md #40 + incident-log row (root cause: one ref copied, shapes as default). Report to Nick.

## Self-check: what can go wrong (and the fix built into the plan)
| Risk | Fix |
|---|---|
| Copying one ref again | Task 5 requires >= 4 ref sources per reel; reviewer checks |
| UI mockups look fake/cheap | Build faithful replicas of real UI (fonts, spacing), judged side by side with real screenshots in Task 2 |
| AI b-roll looks AI/cheap | Photoreal only, checked by eye, skipped if not clearly better; credit cap 200 |
| "Change every 1-2 s" vs reading time | Full scenes hold 2-4 s with internal builds (Db/M8I pattern); text never shorter than the reading rule |
| Too much at once (Nick: harmony) | One focal element; plan approved before build; viewer agent judges clutter |
| Captions moving | One y per reel in Captions31; reviewer measures every chunk |
| SFX too loud (24 Nov D1) | -18 dB vs voice, waveform check per effect |
| #7 gaze still wrong | Head-pose numbers per clip, not guesses; listener must face the speaker |
| Disk (13 GB free) | Delete old b1 renders/frames after each reel passes |
| PC offline at delivery | Dropbox route via device folder; if offline, attach + say so |

---
## Revision 1 (30 Nov, after the independent plan review) - wins over the text above where they differ
1. Shown things are BIG: full frame or >= 60% of the width. Real screenshots/screen recordings (real Google, Angi, IG, plumber
   sites captured with Playwright) come before hand-built replicas. No wireframe placeholders (#3 "FREE" browser card), nothing
   small in the 0-25% H band (#5 search pill, #6 sticker).
2. Captions: Nick's direct words ("captions should always be downward... like Netflix") win over the breakdown's chest band:
   one fixed y per reel, block centre ~y 1220-1260 (63-66% H), clear of the IG bottom UI; #7 at leg level (~y 1450), checked
   against IG UI. Departure log keeps this decision.
3. Reading time: Task 1 researches it with cited sources. Until then: a shown graphic holds the whole spoken idea and at least
   1.5 s + 0.3 s per extra word/number; captions <= 17 cps and >= 0.83 s, chunks merged (no loophole).
4. Non-face: 25-50% for monologues (#8 low end, #7 ~0%); his face plus a big shown object counts as shown.
5. Camera: no oversized opening (<= 1.08x, gentle); centring is a static reframe per shot, never keyframed; hard punch-ins on
   cuts are allowed as the main motion (Nick liked #4 6-11 s); eased moves only on a reason.
6. SFX: peak of each effect 8-12 dB under the voice peak around it (not -18 LUFS); the old "1 per 5 s" cap is replaced by
   "on every real entry/transition, never stacked". Source: Epidemic Sound via Higgsfield (Nick's "biggest database").
7. Missing points added: #3 a great Follow -> Following moment (click + sfx), calmer zooms; #5 17-18 s section rebuilt so it
   makes sense, and the 3-4 s audio fault root-caused and checked on every splice of all 8; all inner cuts re-checked
   (#4 imprecise); #7 marketer must face the plumber at 22-25 s, no reused floor clip (13-14 s, 25-26 s), fallback = closest
   gaze, never a reuse; #9 7.7% fact checked against script/source; a departure log (where we follow or depart from Nick, why).
8. Ref quota: every ref used across the batch; each reel >= 2 refs, each pick justified by its beat.
9. New order: T0 audio fault + cut re-check (all 8) -> T1 refs + research -> reviewer update (old Task 9 step 1) -> #9 plan ->
   only the components #9 needs -> pilot #9 + hard gate -> other plans -> grow library -> sfx -> build -> #7 -> deliver.
10. Hard gate (pilot and every reel): pilot frames side by side with ref frames at matched beats; fixed checks: element size,
    looks like the refs' graphics, hold times, sfx present on the waveform; FAIL if anything matches a pattern Nick circled.
11. Render/disk check per reel (delete intermediates after pass; keep >= 6 GB free).
