# Editing notes and techniques (archive, 1 Dec 2026)

The old pka-video-edit SKILL.md, kept for its techniques, tool commands and the history of Nick's notes.
These are EXAMPLES and past reasoning, not laws. Where anything here disagrees with the current skill, the skill wins.
Known superseded: "sound effect on every entry/transition" (rule 17, step 8) and "music barely hearable" (step 10).


# PKA video edit (SOP)

Owner: Claude. Built 23 Nov 2026 from the approved Claude Editor plan (section 10) and Nick's earlier editing rules
(moved here from pka-post-descriptions). Nick's message in the current chat beats this skill.
Status of the tool chain: see `rules/content-ops/tool-status.md` (a tool not marked PROVEN there is not used on a
real reel).

## Goal
KEEP THE VIEWER WATCHING (Nick, 23 Nov). Full creative freedom inside these rules; not only cards and text.

## What Nick wants (1 Dec 2026) - read this first; it is intent, not a checklist
Nick's notes are examples and ways of thinking, not literal rules. Ask "does this make the reel better and closer to the
3 SnapInsta refs in 03 INSPIRATION?" before applying any rule below; when a rule makes a reel worse, follow the intent.
- Fix only what he points at; keep the rest of the version he reviewed.
- Show our real work, sharp, and vary which client site appears.
- Sound effects are seasoning: few, recognisable, meaning what is on screen, in the background.
- Music (his pick, 1 Dec): royalty-free, in the file, clearly heard under the voice.
- Same style across reels, but not the same components in every reel.
- Skit 7 (Higgsfield remake) is not being posted.

## Nick's review of the first edits (29 Nov 2026) - these rules win over everything below
Quality bar: above average, never "cheap, basic, free-tool" looking. No rushing: time and tokens don't matter, precision does.
1. CUTS are the single most important thing. Every cut sits on a word edge found in the AUDIO (waveform/energy), precise to
   0.01 s, never on raw speech-to-text times. No mid-word or mid-sentence cuts, no breath tails, no silent turn-aways
   (him quiet, turning to the side). Dead air is minimal: gaps between kept words are tightened (test around 0.1-0.2 s, keep
   what sounds natural). Something is spoken or happening at every moment. The last line plays to its natural end (no clipped
   ending). Root cause and the fix of the 25 Nov failures: `rules/content-ops/incident-log.md` (29 Nov row).
2. NO transitions between cuts: no fades, dissolves or crossfades (video or audio), anywhere. Straight cuts only, spotless.
3. VOICE: do not process it. No denoise, no EQ, no high-pass, no compressor on the voice. The only allowed touch ("a minimal
   touch so it's clearly heard on phones") is `tools/content/edit/loudness.sh`: one linear gain toward -14 LUFS capped at
   -1.2 dBTP; only if that leaves it under -17 LUFS (one loud spike blocks the gain), gain to -17 plus a light peak catch
   (alimiter 5 ms/80 ms) that may touch at most 4% of 10 ms windows, else it fails. Shown to Nick 29 Nov on Audit 1 v2 /
   Contrarian 2 v2 (3.3% / 2.6% touched); pending his OK by ear.
   Exception (Nick 30 Nov 07:26 UTC, #5): when the hook is a different recording whose tone clashes with the rest, a light EQ
   on that hook only, to match the rest, is allowed; the rest of the voice stays untouched.
4. COLOUR: no grade by default. A tiny grade only if tested side by side and clearly better; otherwise none.
5. CAPTIONS: animated word by word, big and clearly visible, guiding the eye: a smooth bouncy-but-calm motion between words,
   and the word being spoken changes colour as he says it (karaoke highlight). Never small, static, low-budget captions at the bottom.
6. PACE: a visual change every 1-2 s (cut, gentle controlled punch-in/out, graphic, motion). Start with a gentle camera move from
   frame 1. Nothing crazy or jumpy.
7. HARMONY: plan a TIMELINE first (every effect on a track with start/end); usually one main thing at a time, at most two that
   support each other. Nothing ever overlaps by even a frame (text on text, graphic on caption, graphic on face). Check frame by frame.
8. GRAPHICS: no cheap emoji, checkmarks or clip-art labels ("✓ REAL FACE = TRUST" was the example of what not to do). Use
   designed motion graphics, kinetic type and word play that show the message visually, at the level of the refs in 03 INSPIRATION.
9. REFS: study the inspiration reels component by component (reverse-engineer how they guide the eye) before every edit; never
   copy them. Nick's edit refs 29 Nov: instagram.com/reels/DbGpYlnKnex (slower, smooth, keeps pulling attention back) and
   instagram.com/reels/De25fKeTRl7 (component library, very smooth). He approved saving 2-3 ref videos into Dropbox 03 INSPIRATION.
   Measured breakdown of all 8 refs (caption spec, camera spec, 15 components, harmony rules): `rules/content-ops/edit-refs-breakdown.md`.
10. SELF-REVIEW before Nick sees anything: rewatch the whole reel frame by frame and listen to the audio (waveform and
    transcript of the export) at every cut; fix, then the pka-reel-reviewer agent. If a paid tool would clearly raise quality, name it to Nick.
11. TOOLS that hit the bar (29 Nov, Audit 1 v2 / Contrarian 2 v2): cut with `tools/content/edit/precise_cut.py --align`
   (MMS forced alignment gives exact word edges; whisper alone pins a take's first word to the window start and hides
   restarts inside long words, so take words are kept by ALIGNED start, every take gets a repeat check, cuts snap to the
   quietest frame boundary just outside each word, splits of 3 frames or less are merged). After a hand change re-render the
   pieces with `render_edl.py`. Caption timings: hand-correct the text, then `caption_words.py` (forced alignment, LOW
   score words flagged). Remotion system: `tools/content/remotion/src/pk29/` (lib29.tsx = karaoke captions, Move tracks,
   glass cards, canvas cutaway, brackets, strike, pin; timeline per reel in Audit1v2.tsx / Contra2v2.tsx). Camera or
   graphic moves, never both at once. Listen to the export's transcript: every word must be there.
12. SHOW MORE (Nick 29 Nov 20:39 UTC, after approving Audit 1 v2 / Contrarian 2 v2: "getting better, take it to another
   level"): more moments where the point is SHOWN, not only said: breakdowns, visual explanations, real UI, numbers built on
   screen. Use far more of the component library from the refs (`rules/content-ops/edit-refs-breakdown.md`, 15 components),
   picked per beat in the scene plan; still one focal element at a time and nothing overlapping.

## Nick's review of batch 1 #3-#10 (30 Nov 2026 05:29 UTC) - wins over the 29 Nov rules where they differ
Verdict: cuts, smoothness and captions improved; the STYLE is cheap ("every video looks the same"). Nick gives a human
viewer's opinion (dictated with Wispr, so read for meaning, not exact words), not exact instructions: verify each point
against facts and editing knowledge, then fix.
13. REFS, ALL OF THEM: the edits copied ONE ref (snap_AQNt0, now deleted by Nick, never use it again) and ignored the rest. Every
   edit draws on the whole 03 INSPIRATION set (Db, De, main components showcase, components showcase 1, M8I, N21, PsF): note
   per reel which ref each component came from.
14. SHAPES AT 10%: the dark-glass pills/cards/stickers/labels ("HOTTEST PROSPECT", "SO FAR" list, "copy word for word" sticker,
   "Follow -> Following" pill, typed comment card, small floating badges) may be at most ~10% of the visual moments. The other
   90% = things SHOWN: real UI/screens, photos and b-roll, full-screen explainers, big numbers built on screen, text behind
   him, objects, diagrams. Never a small random object next to his head that just repeats a word.
15. SHOW, NOT FACE: his face was on screen ~95% of the time. Cut away to what he talks about whenever it explains the point.
16. EXPLAIN, DON'T DECORATE: every element must make the message clearer to a plumber who knows nothing ("I made the video and
   still don't know what it's about"). One idea per graphic; it stays until the idea is done (no element that leaves and comes
   back pointing at something else, #5 search bar). Text on screen stays long enough to read (reading-time rule in the plan).
   Big numbers/stats he says (e.g. #9 "7.7% more than last October") get a strong, readable moment.
17. SOUND EFFECTS ARE REQUIRED on graphic entries, transitions and key moments, from a big library (not only our few synth
   sounds), under the voice and logged in sound-credits.md. A reel with no sfx fails.
18. CAMERA: zooms only with a reason tied to the words (emphasis, reveal, return). No constant pushing, no face-tracking or
   following camera (#5), no long tight zoom, no iris/circle vignette closing on his face (#8 at 18 s).
19. NICK CENTRED: he is the narrator, centred in frame most of the time; move him off-centre only when a component needs it
   (#9 kept him left for no reason).
20. CAPTIONS: one fixed position per reel (never jumping around), low on the frame like film subtitles (above the IG UI),
   big and readable; a chunk stays long enough to read; no colour flicker (#6 "wrong": grey -> black -> pink).
21. CUT IN/OUT: the reel starts on the first rise of his voice (at most ~0.1 s before), never on him settling in or looking
   at the laptop (#6, #10); it ends right after the last word's natural end; no silent tail, no visible "stop recording"
   moment (#4, #5, #6).
22. ENDINGS/CTA: the comment-word ending must look premium and make the viewer want to comment (#4's typed "SITE" card was ugly).
23. SKIT (#7, do it LAST, after the new style works): role labels "MARKETER" (left) / "PLUMBER" (right) on screen the WHOLE
   reel, big, bold, straight (no tilt); captions low (leg level), big, readable; pick takes by gaze and body language so the
   listener looks at the speaker (never reuse the same looking-at-the-floor clip); longer shots where he acted the reaction;
   little or no extra graphics (the two-of-him conversation is the hook).
24. HARMONY: plan every reel from the script's structure (hook, lead, bodies, loops, CTA); each block gets the visual that
   delivers its message; fewer, better elements; too much at once pushes viewers away.
   Liked (keep): #4 6-11 s zoom cuts + drawn graphics; #8 calm feel; #10 overall cut and ending; #9 caption position; #7 concept.

## Inputs
- Raw clip(s) named by script number (S07...), the script page from the Google Doc, the style file
  `rules/content-ops/style.md` (learned from 03 INSPIRATION), the viewer profile (mind reader) if built.
- Where files live: `rules/content-ops/folders.md`. Heavy files are never moved through /mnt/project-files.

## Steps (each ends with its own check; do not skip)
1. Raw in: copy the clip to the work folder; record its hash (sha256). Check: hash logged.
2. Probe: `tools/content/edit/probe.sh <clip>` (size, fps, codec, HDR, VFR by rate AND real frame gaps). If it prints
   `ready_for_edit=no`, run `tools/content/edit/normalize.sh <clip> <work.mp4>` (1080x1920, constant 30 fps, SDR
   bt709, H.264 + AAC 48k; landscape is padded, never stretched; reframing a landscape clip is pka-clipping's job).
   Check: probe of the working copy prints `ready_for_edit=yes`.
3. Transcribe: `python3 -I tools/content/edit/transcribe.py <work.mp4> words.json` -> `[{w,s,e}]`. Check: word count vs
   duration sane (talking head about 2-3 words a second).
4. Match to script: map each spoken block to its script block; lines that differ are flagged, never fixed silently.
5. Mind reader flags (before any cut): `python3 -I tools/content/mindreader/make_beats.py words.json beats.json "<reel>"`,
   then label every spoken beat FROM THE WORDS ONLY, before looking at any curve (labels and rules:
   `tools/content/mindreader/mind-reader-method.md`), then `node tools/content/mindreader/flag_cut.mjs <profile.json|none> beats.json`
   -> flags.json (F1, F2...). Hook, claim, payoff and CTA are never flagged. Profile: `viewer_profile.mjs` over Nick's past
   reels (curve.json + beats.json each; needs 2+ to run, 5+ per label for a verdict); until then use `none` (pauses and
   after-the-payoff only). Check: flags.json exists for EVERY reel, even when empty.
6. Cut: silences and bad takes + approved flags. Takes (Nick, 24 Nov): he repeats each script line until he is happy, then
   moves to the next line, so the LAST take of each line is the keeper. His notes for the batch win over this (e.g. "in
   reel 4 the third-last take of line 2", or one reel filmed as 2+ clips); read them before cutting. Rule:
   flags are applied only where Nick approved, or where the SOP allows auto-cuts (pauses >= 0.6 s, repeated takes).
7. Scene plan: one line per block: what is on screen (card, number, zoom, B-roll, screen insert), which sound
   lands where, as a TIMELINE with tracks (see Nick's 29 Nov rules 6-7). Something changes every 1-2 s and always matches
   the words. Check against the style file.
8. Build: captions (rules below), motion that backs up his words (graphics, photos, screen inserts, video; face moved or
   shrunk to make room), motion cards/counters (Remotion + remocn), zooms
   (rules below), sound effects (CC0/own/Epidemic via Higgsfield, logged in `rules/content-ops/sound-credits.md`). For any Remotion code load skill
   `remotion-best-practices` (its PK-OVERRIDES.md wins).
   Sound effects (Nick 30 Nov, rule 17, replaces the 24 Nov cap): on every real graphic/scene entry or transition, never
   stacked, from Epidemic Sound via Higgsfield (search_sound_effects / download_sound_effect, one download per track per video);
   each effect's peak 8-12 dB under the voice peak around it (voice within ±0.5 s; measured per channel, L and R separately, on the FINAL master after loudness.sh: no channel closer than 8 dB to the voice, and the louder channel not more than 12 dB under (a panned effect may be quieter on its other side); stereo files render ~+3 dB per side; check with tools/content/edit/sfx_check31.py); never louder than the word it lands on. Edit style comes from the format's refs in Dropbox 03 INSPIRATION; with no refs, say so before editing.
9. Look: no colour grade (Nick 29 Nov, rule 4).
10. Sound: the voice is never processed (rule 3). Music (Nick 30 Nov): only when it fits the reel's vibe, royalty-free with a
    licence that allows commercial use (logged in sound-credits.md), BARELY hearable (about 25-30 dB under the voice; you
    should only just notice it). Trending IG songs are copyrighted: never burned into the file; Nick adds them in the IG app
    when posting. Effects on the cut. Last audio step:
    `tools/content/edit/loudness.sh <in> <out>` (rule 3); it must print `pass=yes` (true peak <= -1 dBTP, >= -17.6 LUFS).
11. Export: 1080x1920, 30 fps, H.264 + AAC, `<Format> N - final.mp4`.
12. Check before done: `pka-reel-reviewer` agent reviews (size/fps, LUFS, captions vs words, captions clear of face
    and IG buttons, nothing from another client, licences logged, flags.json present). Fix everything it finds.
13. Deliver (route: `rules/content-ops/folders.md` "How files move"); verify the copy by hash. Log any failure in `rules/content-ops/incident-log.md`
    (what broke, cause, fix, rule changed).
14. 48 h after posting (Nick confirmed 48 h, 24 Nov): grade the flags against the real retention (Nick's insights screenshot or his account,
    view only) and add the row to `rules/content-ops/reel-tracker.csv`; rebuild the viewer profile. Judge the reel by its script's JOB:
    reach = views + shares, follow = follows per 1K views, client = comments/DMs. A low-view client reel is not a failure.

## Rules carried over from Nick (Oct-Nov 2026)
Placement (style: Nick's 29 Nov rule 5 wins):
- Default: animated word-by-word captions, Urbanist, centred at about 66% of the height.
- Outline colour: white on dark backgrounds; charcoal #141414 on bright screens, white pages, or when his
  shirt behind the captions is pink or white. Never black on pink.
- B-roll: captions go in the empty space ABOVE Nick's head, NEVER over the monitor, laptop or what he is
  doing (seeing the work is the point). Check his head height across frames for every clip.
- Split screen (site on top, camera below) with a black gap: captions centred in the gap, one line, clear of
  Instagram's icons, wherever the gap is. Measure the screen and camera rows for each video.
- Split screen with no gap (screen top, his face below): never across his face; the top is for his title;
  put them below his chin (measure the chin across frames first).
- Phone-only videos: the usual lower position. Gentle punch-in cuts on the face camera are allowed (clash 7).
- Letterboxed landscape video in 9:16 (Nick's test format, Edu 4, 15 Nov): captions in the black area BELOW the
  video, white outline.

Sound and words:
- Fix speech-to-text mishears against his script before rendering (names, "plumber near me" and similar).
  Where he actually said something different from the script, keep what he said and flag it.

Zooms (screen recordings only, never the face camera):
- One zoom at a time: in, hold, fully out. Never zoom while already zoomed.
- Every zoom-out finishes before any cut, camera jump, voice break or fast scroll. Find the cuts first.
- About 2x max; subtle, B2B. Zoom on what Nick emphasises and where his mouse points; slow designed paths
  along his swipe, hold still otherwise; zoom out right after the highlight clears. No zoom during slow
  scrolls. Audit 2 (Ogborn) is the reference standard. Don't let zooms get static or sparse.
- Audits: zoom on the opening line (the plumber + odd detail) from the first second until the name + reviews are shown, and on
  head-title text he reads with the mouse (31 Oct).

Titles (Nick, 24 Nov, replaces clash 6): NO bold hook sentence on screen. From the first second, show what he is talking
about (graphic, photo, screen, video) and move or shrink his face to make room. Captions stay.

Cutting (16 Nov): cut silences and bad takes; the LAST take of each repeated sentence is ~99% the good one.
Nick is teaching the full edit; visual/sound/text hooks and showing real work (Figma, results) are the aim.

Files:
- Save as "<Format> N - final.mp4" (e.g. "Audit 3 - final.mp4", "Skit 1 - final.mp4") in the folder Nick uses
  (Dropbox CLAUDE EDITOR 07 DONE, route in `rules/content-ops/folders.md`) (clash 15).
- Never overwrite a file name; save under a new name. Verify the PC copy by hash before saying it is saved.
- 07 DONE holds ONLY the newest version of each reel (Nick, 30 Nov 12:34 UTC: "only leave what needs to be checked by me").
  After the new version is delivered and its hash checked, delete the older versions of that reel from 07 DONE with the Dropbox
  connector (they stay restorable in Dropbox Deleted files) and say so in the report.
- /mnt/project-files rewrites the .mp4 container (streams stay identical; check stream md5s, see
  `rules/content-ops/folders.md`). Device commits cap at about 19-22 MB per file in practice (25 Nov: 19.0 MB went through, 22.9 MB was refused as "over 25 MB"). Two-pass encode the reel to about 18 MB (SSIM 0.99 vs the master, still above IG's upload bitrate) when the PC's Linux workspace is off; otherwise: zip -0, split, re-hash, then join and check the
  hash on the PC.

## Lessons from the first real edit (25 Nov, Audit 1 + Contrarian 2)
- Nick leaves SPOKEN notes for Claude in the raw ("this one was good", "this last one was really good, Claude", "now you put a
  cut here", "for the end you can include it"). Step 3-6: search the transcript for "Claude", "good", "cut", "include" and
  follow every note; a note beats the last-take rule. Re-run a note's few seconds with the medium model if small.en garbles it.
- Phone selfie footage can be MIRRORED (his paper read backwards in Contrarian 2). Check any text he holds or shows; if it reads
  backwards, flip the whole clip (scaleX(-1)).
- Nick wears pink shirts: a pink caption keyword on a pink shirt is unreadable. Over the shirt the keyword is white with a 3 px
  charcoal outline; pink keywords only on dark backgrounds.
- Text behind the subject (effects 2, 12, 16, 17): person cut-out with MediaPipe selfie_multiclass (CPU, ~1 min for 35 s;
  needs libgles2/libegl1). Code: tools/content/remotion/src/pk25 + the matte script noted in tool-status.md.
- Audit layout (Nick 25 Nov): site recording full width at the top (browser bar cropped off), Nick centred and pushed down under
  it; switch to full-frame Nick for the rehook, short reactions and the last line.
- Sound effect gain is set against the VOICE, not full scale: measure the voice's loudness first and set each effect ~18 dB
  under it (gain only, rule 3). (Round 1 on 25 Nov had a -36 LUFS voice and every effect ended up louder than Nick.)
- Graphic windows and caption positions use the SAME time window (incl. fade in/out), or captions sit on the graphic.
- Never keep a take's lead-in (him walking into frame, turning to camera, silent): cut it out on the word edge (rule 1).
- The OBS screen recording carries no sound; sync by Nick's "~0.1 s" note plus a visual check of what is on screen.

## Proof and personal brand (Nick 30 Nov 18:05 UTC)
When the reel involves Nick or his work, show REAL proof: our Figma designs, live sites (plumberkingagency.com, client previews
we built), screen recordings, portfolio, results. Never a made-up site or avatar: any profile picture is his real IG picture.

## Content vault (Nick 30 Nov)
Every finished reel that Nick approves goes into the vault: file in Dropbox CLAUDE EDITOR\09 VAULT (online-only, no PC disk),
one row in rules/content-ops/vault.csv (reel, format, job, posted date, views, retention, repost dates). Rules: rules/content-ops/vault.md.

## Sound-effect library (Nick 30 Nov 17:56 UTC)
Use ONLY the most recognised, viral sound effects (the ones viewers already know from top reels, e.g. the sounds in Dropbox
03 INSPIRATION refs). Pick from the approved list in rules/content-ops/sfx-library.md (licensed equivalents, never ripped
audio). A sound not on that list is not used. Levels rule (step 8) still applies.

## Brand colour (Nick 30 Nov)
Highlights, markers and key numbers use Plumber King hot pink #FF3D8B wherever it fits (white text on pink only). Spec: rules/content-ops/pk31-style.md.

## AI-generated footage (Higgsfield), Nick 30 Nov 2026
- Allowed to fix footage that can't be edited into sense (e.g. Skit 7: both roles filmed apart, no eye contact). Nick's words:
  "use the realistic tools and it doesn't look like AI".
- Start every clip from a still of HIS real footage (same room, clothes, light) and keep HIS recorded voice as the final audio;
  never an AI voice unless he picks it. Check each clip frame by frame (faces, hands, laptop, lip-sync, warping, plastic skin);
  any clip that looks AI is regenerated or dropped. Runs over 30 credits need his OK (memory accounts-and-services).

## Nick's review, 7 Dec 2026 (10 of 19 Bangkok reels; examples and intent, hard rules are in the skill)
- Approved: Audit 1, Audit 8, Edu 10 ("you're starting to actually edit videos").
- Herr audit (#12): must use the Audit 1 layout (his webcam + desktop screen recording split), never open without his face.
  The "homeowner sees" take was him rehearsing; a better take exists. No black/grey glow text: brand colours only.
  "Not convinced, not sold" above his head with captions below = two attention blocks (now a hard rule). Money calculation
  graphic praised ("so proud"): hide captions while it runs. The sparkle at 38 s disliked; the cash register at 36 s perfect.
- Captions: pink + white or pink + black, glow/stroke can vary; show each word only when said (no grey preview), current word
  pops in slightly bigger and settles. Test variations.
- Sound: 2-3 main effects reused across reels + situational ones that match the words (house set in sfx-library.md). Edu 5 and
  Edu 4 repeated the same whoosh every 3-5 s: too much.
- Music: none for now, any kind, until Nick says otherwise (note, not a law).
- B-roll 25: type clean titles ourselves (e.g. "Join our crew") instead of cropping his monitor. Cut shots between sentences,
  not while he speaks. The ~0.5-1 s quiet at 12 s: our call.
- Contrarian 2: the cut inside "4.2 to 4.5 stars" sounds unnatural; never cut mid-phrase.
- Edu 4: a zoom/jump at 7-8 s while he keeps talking looks like a fake cut; the reply-comment profile picture showed his face
  zoomed in: use his real nick.bennettx profile icon or fit his whole head in the circle (check all reels).
- Educational 24: he points left/right on "which plumber gets the call first", so A and B sit left and right, as real homepage
  designs (names may show for this site, no cover boxes). Bad takes at ~19-21 s (mumbled) and 26-27 s (looking at the laptop):
  replace with the best takes. Check the "homeowner" take (he stumbled, later said it right).
- Our sites: start with the hero section (our best-looking part), a suggestion.
- Names: short, no versions (hard rule).
