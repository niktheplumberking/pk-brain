---
name: pka-video-edit
description: Edits Nick's Plumber King Agency reels end to end - cut, burned-in captions, cards and motion, zooms, sound effects, music, loudness, check and export (1080x1920). Use when Nick says edit the videos, edit the reels, edit this reel, cut the footage, caption the videos, add zooms, sound effects, test edit, or raw footage is in Dropbox. Includes the "mind reader" retention flags before any cut and the 48-hour grading. Not for post text (pka-post-descriptions) or scripts (pka-video-scripts).
---

# PKA video edit

Rewritten short on 1 Dec 2026 at Nick's request: the old ~40-rule version made edits literal and samey. Nick's notes are
examples and a way of thinking, not laws. Work as his partner: aim for the best possible reel, and push back when something
would make it worse. His message in the current chat beats this file. Techniques, tool commands and the history of his
notes: `rules/content-ops/edit-notes-archive.md` (examples, not rules).

## The goal and the bar
- One goal: KEEP THE VIEWER WATCHING, and make a plumbing owner trust Nick.
- The bar: the 3 SnapInsta reels in Dropbox `CLAUDE EDITOR\03 INSPIRATION` (Luke Belmont "Wolf of Wall Street" and the other two).
  What they do and what we lack: `rules/content-ops/edit-refs-v4.md`. Before calling a reel done, watch it next to one of them.
  If it looks like a template, it isn't done.

## Hard rules (Nick, 7 Dec 2026: strict, never break)
1. ONE attention block at a time. A block = one place on screen about one thing (a graphic with its own text, OR his face with
   captions). Never two separate blocks at once: no headline above his head while captions run below; while a text graphic
   tells the point (e.g. the money calculation), hide the captions. Reason: the viewer can't look two ways; tell them where to look.
2. Transcript-vs-script check after EVERY finished edit: transcribe the final export, compare it sentence by sentence with the
   script card (or what we wrote). Rewording is fine; a missing or cut sentence is a defect. Report the comparison.
3. File names short, no version numbers: just the reel's name (e.g. "Herr audit.mp4"), so Nick remembers it. A new version
   replaces the old file under the same name.
4. Pick takes by WATCHING and LISTENING, never by transcript alone: the best take is natural, clear, eyes on camera, good
   face and movement. Reject takes where he reads/rehearses the script, mumbles, or turns to the laptop. Know why a take was picked.
5. Be aware of what he does on camera: if he points left and right, the two things sit left and right; edits follow his gestures.

## How to think about each reel
1. Its own idea first. Before any timeline, write the reel's visual idea: what is SHOWN for each beat of the script (real
   screens, our sites, B-roll, a growing diagram, a number built on screen, text behind him). Pick components the other reels
   in the batch don't use; same style, different pieces. Nothing appears in every reel.
2. Show, don't decorate. Every element makes the point clearer. One main thing at a time. Cut away from his face when what
   he talks about can be shown.
3. Show our real work, sharp. Never blur our sites or clients. Rotate the portfolio (Plumbing by Paul, United Plumbing,
   Mike's Plumbing, others we built); not the same site in every reel. Never a made-up site, fake UI or AI person as "our work".
   Simple text Claude types itself (e.g. a clean "Join our crew" title) beats an ugly crop of his monitor.
4. Cuts are clean and exact. On word edges from the audio, no dead air, no transitions between talking cuts, the last word
   plays out. (Tooling: archive, rule 11.)
5. Voice untouched (no EQ/denoise/compression); only `tools/content/edit/loudness.sh`, which must print `pass=yes`.
6. Music: NONE for now (Nick 7 Dec: "until I say so"; a current setting, not a law). Sound effects stay.
7. Sound effects are seasoning, never spam (same sound every 3-5 s = wrong). A small house set of 2-3 MAIN effects used across
   all reels (`rules/content-ops/sfx-library.md` "House set"), plus a situational one only when it matches the words (cash on
   money). Each means what is on screen. Under the voice. Log them.
8. Captions big, readable, one place per reel, never over his face or the IG buttons. Colours always pink + white or pink +
   black (pink the main accent; glow/stroke can vary). Words appear only as he says them (no grey upcoming words), with a small
   entrance pop on the current word that settles back. House component: `tools/content/remotion/src/house/Captions.tsx`.
9. Feel like Plumber King, down to small details (Nick 1 Dec): brand base = charcoal #141414, white, hot pink #FF3D8B as the
   accent (roughly 60/30/10 so pink stays strong), Urbanist type; no grey glows or off-brand canvases (e.g. lavender). Testing
   other colours is welcome when there's a reason; brand first.
10. A fix note changes only what it names. Start from the version Nick reviewed and keep the rest.
11. Cut between sentences where possible (notably B-roll shots), never mid-phrase (e.g. inside "4.2 to 4.5 stars").
12. Our sites: open on the hero section (our best work) where it fits. Nick's notes 7 Dec in `rules/content-ops/edit-notes-archive.md`.

## B-roll (Nick, 1 Dec)
He films 2-3 min of real Figma work (OBS screen recording + phone at his back-left) while reading Claude's click steps,
and records the voiceover separately. Cut ONLY moments where he is working: never the moments he looks away to read the
steps, pauses or hesitates (check head turns on the phone shot and idle cursor on the screen). Sharp screen = main picture,
phone shot = cutaway; cut the work to the voiceover's meaning.

## Workflow
Raw in (hash) -> probe/normalize -> transcribe -> match to script (flag lines he changed) -> mind-reader flags ->
cut -> the reel's idea + timeline -> build (HyperFrames, Nick 17 Dec: `npx hyperframes`, `telemetry disable` first; ffmpeg for simple cuts) -> music + sfx -> loudness.sh ->
self-review against a SnapInsta ref -> `pka-reel-reviewer` agent (tell it this file's intent; it checks facts, sync,
overlaps, levels, and whether the reel looks like a template) -> export 1080x1920 30 fps H.264+AAC -> deliver.
Commands for each step: archive, "Steps".

## Delivery
- Dropbox `CLAUDE EDITOR\07 DONE`, short name with no version (hard rule 3), route in `rules/content-ops/folders.md`
  (cloud: file request + content-hash check). 07 DONE keeps only the newest of each reel; trash the older file (restorable).
- Approved reels go to the vault (`rules/content-ops/vault.md`).
- 48 h after posting: grade against real retention (`rules/content-ops/reel-tracker.csv`), judged by the script's job.

## AI footage (Higgsfield)
Never for Nick's face: the Skit 7 remake changed his face and won't be posted. Fine for B-roll objects/scenes. Runs over
30 credits need his OK.
