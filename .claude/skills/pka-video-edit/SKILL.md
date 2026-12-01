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

## How to think about each reel
1. Its own idea first. Before any timeline, write the reel's visual idea: what is SHOWN for each beat of the script (real
   screens, our sites, B-roll, a growing diagram, a number built on screen, text behind him). Pick components the other reels
   in the batch don't use; same style, different pieces. Nothing appears in every reel.
2. Show, don't decorate. Every element makes the point clearer. One main thing at a time. Cut away from his face when what
   he talks about can be shown.
3. Show our real work, sharp. Never blur our sites or clients. Rotate the portfolio (Plumbing by Paul, United Plumbing,
   Mike's Plumbing, others we built); not the same site in every reel. Never a made-up site, fake UI or AI person as "our work".
4. Cuts are clean and exact. On word edges from the audio, no dead air, no transitions between talking cuts, the last word
   plays out. (Tooling: archive, rule 11.)
5. Voice untouched (no EQ/denoise/compression); only `tools/content/edit/loudness.sh`, which must print `pass=yes`.
6. Music: royalty-free with a commercial licence (Epidemic via Higgsfield), in the file, clearly heard under the voice
   (about 12-20 dB under), chosen and cut to the reel's mood and turns. Nick's pick, 1 Dec. Log it in `sound-credits.md`.
7. Sound effects are seasoning: about one per 10 s, recognisable (`rules/content-ops/sfx-library.md`), each one meaning
   what is on screen (cash on money, buzzer on a mistake, typing on typing). Never one sound repeated through the reel.
   In the background, clearly under the voice. Log them.
8. Captions big, readable, word by word, in one place per reel, never over his face or the IG buttons.
9. Feel like Plumber King, down to small details (Nick 1 Dec): brand base = charcoal #141414, white, hot pink #FF3D8B as the
   accent (roughly 60/30/10 so pink stays strong), Urbanist type; no grey glows or off-brand canvases (e.g. lavender). Testing
   other colours is welcome when there's a reason; brand first.
10. A fix note changes only what it names. Start from the version Nick reviewed and keep the rest.

## B-roll (Nick, 1 Dec)
He films 2-3 min of real Figma work (OBS screen recording + phone at his back-left) while reading Claude's click steps,
and records the voiceover separately. Cut ONLY moments where he is working: never the moments he looks away to read the
steps, pauses or hesitates (check head turns on the phone shot and idle cursor on the screen). Sharp screen = main picture,
phone shot = cutaway; cut the work to the voiceover's meaning.

## Workflow
Raw in (hash) -> probe/normalize -> transcribe -> match to script (flag lines he changed) -> mind-reader flags ->
cut -> the reel's idea + timeline -> build (Remotion; load `remotion-best-practices`) -> music + sfx -> loudness.sh ->
self-review against a SnapInsta ref -> `pka-reel-reviewer` agent (tell it this file's intent; it checks facts, sync,
overlaps, levels, and whether the reel looks like a template) -> export 1080x1920 30 fps H.264+AAC -> deliver.
Commands for each step: archive, "Steps".

## Delivery
- Dropbox `CLAUDE EDITOR\07 DONE`, named `<Format> N - vX.mp4`, route in `rules/content-ops/folders.md`. Verify the PC copy by
  stream md5. 07 DONE keeps only the newest version of each reel; delete the older one with the Dropbox connector (restorable).
- Approved reels go to the vault (`rules/content-ops/vault.md`).
- 48 h after posting: grade against real retention (`rules/content-ops/reel-tracker.csv`), judged by the script's job.

## AI footage (Higgsfield)
Never for Nick's face: the Skit 7 remake changed his face and won't be posted. Fine for B-roll objects/scenes. Runs over
30 credits need his OK.
