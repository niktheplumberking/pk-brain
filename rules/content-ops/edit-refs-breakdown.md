# Reference reels: edit breakdown (measured 29 Nov 2026)

Sources: `/tmp/claude-0/edit/refs/*.mp4`. Older notes: `pk-brain/rules/content-ops/style.md` (17 effects), checked against the frames below.
How it was measured:
- Frames at 10 fps in `frames_<name>/`, plus 30 fps strips around transitions (`strip_*.jpg`).
- Contact sheets: `sheet_*.jpg`. Full-res caption frames: `cap/`.
- Cuts: per-frame difference spike detector at native fps, plus ffmpeg `select=gt(scene,0.25)`.
- Zoom: ORB feature matching between frames, giving the scale factor frame to frame, plus Haar face width.
- Audio: `ebur128`/`volumedetect`, and a voice-band (300-3400 Hz) envelope that finds pauses. Plain `silencedetect -35dB` finds almost nothing because every ref has a music bed under the voice.
- Caption sizes: pixel bounding boxes at 1080x1920, matched against Inter Display renders.
All frame counts are at 30 fps unless noted. % = percent of 1080 (W) or 1920 (H).

## 0. Totals per reel

| Reel | Len | Format | Cuts / 10 s (hard edit points) | Avg shot | Eased zoom moves / 10 s | Hard scale jumps on cuts | Pauses > 0.15 s | Loudness |
|---|---|---|---|---|---|---|---|---|
| ig_DbGpYlnKnex (client fav "smooth") | 88.9 s, 60 fps | 2-person interview + white UI cards + b-roll | 3.5 (31 scene cuts) | 2.9 s between hard cuts; something changes every ~1.3 s | **4.5** (40 moves, ±15-25%) | rare | 16 = **1.8 / 10 s**, mean 0.20 s, total 3.3 s | -14.1 LUFS, LRA 2.1 |
| ig_De25fKeTRl7 (client "lots of components") | 23.7 s | talking head + 16 named effects | **10.1** (24 events, ASL 0.95 s, median 0.90 s) | 0.95 s | 0 (graphics carry the motion) | yes, face size 0.86-1.2x | 16 = 6.8 / 10 s, mean 0.36 s (speaker style, music almost silent) | -14.1 LUFS, LRA 2.1 |
| snap_AQN21 (Jordan Belfort) | 54.2 s, 24 fps | talking head + AI b-roll + film clips | 3.5 (ASL 2.7 s) | 2.7 s | 2.2 (±5-20%) | yes (0.84-0.89x) | 25 = 4.6 / 10 s, mean 0.22 s | -14.7 LUFS |
| snap_AQNt0 (green, serif) | 54.1 s | talking head + matte text + UI | 5.6 (ASL 1.7 s) | 1.7 s | 1.9 | many (wide/close alternation 0.5-1.7x) | 14 = 2.6 / 10 s, mean 0.29 s | -14.1 LUFS |
| snap_AQM8I (algorithm explainer) | 44.9 s | 70% dark motion-graphic explainer, speaker as PIP card | 0.9 (but graphics build every 0.5-1 s) | n/a | 0.9 | none | 7 = 1.6 / 10 s | -14.2 LUFS |
| snap_AQPsF (profile pyramid) | 27.2 s | face and white IG-profile mockup take turns | 5.9 (ASL 1.6 s) | 1.6 s | 3.3 | 1 | 9 = 3.3 / 10 s, mean 0.20 s | -14.1 LUFS |
| main_components_showcase | 27.3 s | talking head + phone-card demo of 17 effects | 7.0 (ASL 1.4 s) | 1.4 s | 0 | yes, alternating 0.87-1.19x | (demo track) | -14.1 LUFS |
| components_showcase_1 | 13.1 s | "Raw vs Edited" layer demo | 1.5 | n/a | 0 | none | music-only demo | -14.0 LUFS |

Common to all 8:
- Integrated loudness is -14 LUFS (±0.6) and LRA is 1-3.6 LU: tight, even voice.
- Peaks sit at -0.2 to -4 dBTP.
- The music bed is 13-15 dB under the voice in Db/N21/Nt0/M8I, and about 23 dB under (near silent) in De.
- There is no audible "processing": the voice keeps its full band.

Grade: natural, with full range. Black point (L p1) is 0-5 in 6 of 7 reels (Db 19 because it is daylight). White point (p99) is 240-249. Saturation is moderate (median S 44-115/255). There is no teal/orange push: the overall tint is warm-neutral (#585147 De, #6B6757 Nt0), and Db is cool only because of the location. Lesson for us: lift contrast to full range, keep skin natural, add no stylised LUT.

## 1. Timelines (first 15 s)

### ig_DbGpYlnKnex: "slower, to the point, smooth, always well positioned"
| Time | What changes | Technique | Duration (frames @30) |
|---|---|---|---|
| 0.00 | Two-shot opens already zoomed **~1.22x** and eases out to 1.0x. Big caption "WHAT'S" | expo/cubic ease-out zoom from frame 1 | 33 f (1.1 s); half the move done in the first ~8 f |
| 0.60-0.90 | Whole frame dims to ~55% brightness (L 139 → 74) | brightness/vignette dim behind a title | 9 f |
| 1.00 | Name title "I'm here with / **DYLAN HARTMAN**" placed next to the guest's head (left, y 28-40%) | 2-tier title: small regular line over a big bold caps line | holds 18 f |
| 1.62 | **Hard cut** to a light canvas #F6F3F7 | hard cut, no fade | 1 f |
| 1.75-2.3 | "the" → "the owner" → "the owner of": each word appears as he says it, black #000 Inter-Display-Bold ~92 px, tight tracking, centred at 38% H | word fades from 40% grey to black | 3 f per word, words ~5-6 f apart |
| 2.20-2.40 | IG profile card (575x361 px = 53% W, radius ~40 px, dark UI) rises from below while fading in; the text block lifts ~25 px to make room | translateY 40 → 0 + opacity, ease-out | 6 f |
| 1.7-3.0 | The whole card layer keeps zooming OUT (scale 1.0 → 0.76) | continuous ease-out "breathing" zoom | 39 f |
| 3.02 | Hard cut: "my team / has been" small text top right, grid of 9 portfolio thumbnails drops in | thumbnails scale/fade in, staggered | ~2 f apart |
| 3.8-5.7 | Text swaps above the grid: "all of its" (small) / "content creation" (big) / "all of his" / "advertisements". Layer zooms out to 0.71 | kinetic two-size type swap on each phrase | ~0.5 s per phrase |
| 5.77 | Hard cut back to the two-shot, zoomed ~1.19x, eases out to 1.0 | ease-out | 42 f |
| 6.5 | Caption "few months" (white, ~117 px semibold, centre 55% H) | blur/opacity fade-in | 3-4 f |
| 8.8-9.8 | **Push-in 1.00 → 1.17x** | ease-in-out (slow start, peak speed mid, soft land) | 30 f |
| 10-13 | Very slow drift (±0.2% per frame) | camera never fully still | - |
| 13.0-13.9 | **Pull-out 1.17 → 0.97x** | ease-in-out | 27 f |
| 13.53 | "in the past" (big) enters under "other people" (small): rises 10 px, blur 8 → 0, opacity 0 → 1 | blur-rise | 3 f |
| 15.30 | Hard cut to **1 pure-white frame**, then b-roll fades up from white | white flash dip | 1 f white + 13 f fade |
Rest of the reel: the same grammar.
- An eased zoom move every ~2.2 s, alternating in/out, of 15-25% over 25-40 f.
- About every 5-7 s a hard cut to a light-canvas UI card (analytics, sales dashboard "$217,000K", followers "25,833").
- B-roll inserts enter by the white flash dip.
- Captions are always 1-3 words, small/big two-tier.

### ig_De25fKeTRl7: "lots more components, so smooth"
Persistent from frame 0 to the end:
- Title "**16** video effects / claude can create" (white, "16" yellow #F6E379), centred, y 13-19%.
- Two dark-glass list panels (#1E1E1B at ~60%, radius ~16 px, 27% W each), left x 3-31% and right x 70-97%, at y 20-37%.
- The current effect's row turns yellow and bold as it plays (a progress list).

| Time | What changes | Technique | Duration (frames) |
|---|---|---|---|
| 0.03 | Caption "claude," | blur 10 px → 0 + opacity | 2-3 f |
| 0.27 | "can you make" added on the same line | chunk blur-in | 3 f |
| 0.57 | Group leaves | blur out + fade | 3 f |
| 0.67 | "all of these" (white, 84 px) | blur-in | 3 f |
| 0.87 | "**effects?**" (yellow #F6E379, ~126 px) under it | blur-in, keyword line | 3 f |
| 1.50 | Caption out; nothing in the middle | blur-out | 3 f |
| 2.10-2.33 | **Headline wall**: 5 paper/news cards fly in around him, staggered | translate + motion blur, slight rotation | each lands in 3-4 f, 2 f apart |
| 2.27-2.40 | Main news card "claude can now edit your videos" slides up from below, motion-blurred | slide-up | 4 f |
| 2.43-2.57 | Yellow highlighter wipes left → right behind "edit your videos" | mask wipe | 5 f |
| 2.97 | Jump cut | hard | - |
| 3.2-3.5 | **Zoom-through**: radial zoom blur on the news card, brightness flash (L 84 → 189), lands on a clean face | zoom blur + flash | 9 f |
| 3.6-5.1 | Vertigo (dolly-zoom on the background, face steady) | background scale only | ~45 f |
| 5.17 | **Green screen**: him cut out over a music-video clip, dark vignette | hard cut | 30 f |
| 6.17 | Cut back (face-size jump 1.2x) | hard | - |
| 6.28-6.42 | **Phone mockup** flies in from lower left, rotates -30° → -8°, motion blur; sits left of the face (24% W, y 33-55%) | fast ease-out + tiny overshoot | 4 f + 3 f settle |
| 6.55-6.65 | Light sweep across the phone screen | gradient mask sweep | 3 f |
| 7.53 | **Digital zoom**: cut to 1.26x with viewfinder UI (corner brackets, REC timecode, zoom ruler counting 1.26x → 1.30x) | slow push | 30 f |
| 8.57 | **Paper cut**: him cut out with a white sticker border on a torn-paper collage; ransom letters "PAPER CUT" pop one by one | letter pops | ~3 f per letter |
| 9.6 | **UI world**: background dims (L 84 → 52); prompt card "edit my reel" + progress 0% → 94% → 100%; timeline card + preview card | cards slide/scale in | 4-6 f each |
| 10.77 | **Orbit**: 3D-rotated video cards circle around him | perspective rotate | ~30 f |
| 11.77 | **Frame break**: the video shrinks into an IG post frame on black, he breaks out of it | scale + mask | ~27 f |
| 12.9-13.8 | **Doodle boil**: hand-drawn scribble outline around head and shoulders, redrawn every 3 f | 8-10 fps boil | 27 f |
| 13.85 | Doodle off (hard) | hard | 1 f |
| 14.10-14.20 | **Sticky text** label (yellow 3D sticker "12 sticky text") drops in from above, -5° | drop + rotate settle | 3 f + 4 f |
| 15.0-15.5 | **Before/after**: bright light-leak line sweeps across with "before" / "after" pills | wipe | ~15 f |
Later:
- 16.4 timeline UI in the frame.
- 17.7 "depth / **scatter**" letters scatter-dissolve.
- 19.6 "to get all / **46**": big number, then a wall of thumbnails fades in behind him.
- 21.6-23 CTA: comment bubble types "STUDIO", then a DM card "Sent you the link / Open link".
In all, a new visual event every **0.9 s**.

### snap_AQN21
| Time | What changes | Technique | Frames |
|---|---|---|---|
| 0.0 | Opens at ~1.27x with motion blur, eases out to 1.0 | ease-out, per-frame scale 0.946 → 0.9997 | 26 f |
| 0.0-1.0 | Caption "Never open a" (white Poppins-like bold, ~56% H) | per-group pop | 3 f |
| 1.0-1.9 | 3D teal phone floats above his head; "**COLD CALL**" yellow keyword below the small line | object pop + float | 4 f in |
| 1.88 | Jump cut, scale 0.89x | hard | - |
| 2-8.5 | Groups of 2-4 words, one at a time, swapping on phrases | pop | 3 f |
| 8.6-9.0 | **Push-in +8%** on "SALESMAN" | ease-in-out | 10 f |
| 8.6-8.9 | "SALESMAN" yellow #F7D817 (7% H tall, 83% W): letters pop in random order; small line pushes up | letter-scatter pop | ~7 f |
| 9.93 | Jump cut, "Stop it" big centred | hard | - |
| 11.14 | Cut to dark grainy AI b-roll (man in suit); yellow "Nobody cares" word by word + white "about your name" | word fades | 3 f per word |
| 13.1-13.5 | Push-in 1.2x + blur → next b-roll (skyscraper rises) | zoom-blur transition | 10 f |
| 14.43 | Back to face; giant striped "4s" behind the subject (needs a matte) | number pops | 4 f |

### snap_AQNt0 (karaoke captions)
- 0.0: Giant serif caps "I DIDN'T", then "EDIT", **behind** the subject (needs a matte). One word every ~0.5 s.
- 1.0: Him cut out on solid brand green #20362A. Bold sans "A SINGLE" / "SECOND", then "VIDEO.", with a mono timecode.
- 2.5: Serif italic "Claude **did.**", gold.
- 3.0: Natural shot. **Boxed karaoke caption**:
  - box #20362A, cream active/spoken words #E4E9E0, upcoming words sage #6C8375, serif ~60 px, box centre 70% H;
  - the colour flips per word in 2-3 f.
- 3.5-5.0: CapCut/Edits app icons pop above his head; a red strike-through draws across them (~6 f).
- 5.5-7.5: Prompt bar (cream pill, top 20% H) types "I want you to take a pass at editing this." at ~2 chars/f, then turns into "edited" with a check.
- 7.83: Cut to a wide shot.
- 9.5: New prompt "make it more aesthetic".
- 11.2: Before/after line wipe.
- 11.5-13: Thumbnails float in.
- 13.5: Magazine cover "CLAUDE" behind him, a full cover layout by 15.0.

### snap_AQM8I (explainer)
| Time | What changes | Technique |
|---|---|---|
| 0.0 | Face; "ALGORITHM **EXPLAINED**" (white + yellow) on the chest | caption |
| 0.8-2.4 | Gold glowing flowchart nodes draw in above his head | line draw + node pop, ~5 f each |
| 3.2 | Cut to a photo card on pink, name tag "Adam Mosseri" | hard |
| 4.8 | Dark UI checklist "Instagram Algorithm"; items tick one by one | each tick 3-4 f |
| 8.0 | "972K" gold handwritten counter | count-up ~15 f |
| 8.8-31 | Full dark explainer: glowing gold nodes and connectors; the speaker stays as a small polaroid card bottom right (PIP, ~15% W) | build every 0.5-1 s |

### snap_AQPsF
| Time | What changes | Technique |
|---|---|---|
| 0.0-1.0 | Opens at 1.28x, eases out to 1.0 | ease-out, 30 f |
| 0.4 | Three-tier caption "If your / **profile picture** / is a": small white, then big yellow #EEC413 (75% W, 5.8% H), then small | per-line pop |
| 1.23 | Hard cut to a white IG-profile mockup; the element in question highlights | hard |
| 3.63 | Back to face; a pyramid diagram on the chest lights up layer by layer (glow) | 4 f per layer |
| 4.83 / 8.03 / 9.7 / 13.1 / 14.63 | Cuts take turns, face ↔ profile UI, every 1.5-2.4 s | hard |

## 2. Component library (ranked by how much it would lift our reels)

| # | Component | Looks like | Exact motion | Size / position (1080x1920) | When in relation to the words |
|---|---|---|---|---|---|
| 1 | **Two-tier animated captions** (De + Db + Nt0 karaoke) | 1-4 word groups. Small line 84 px plus a keyword line 124-130 px in the accent colour; the spoken word changes colour | Spec below. Chunk entry blur 10 → 0 + opacity + rise 12 px in 3 f; exit blur-out 3 f | Centre 54-60% H (chest), max 70% W | Group = a phrase; keyword line = the stressed word; colour flip on the word onset |
| 2 | **Breathing camera** (Db, N21, PsF) | Frame always in slow motion; eased in/out moves | Frame 1: 1.22-1.27x → 1.0 over 26-33 f, expo-out. Every ~2.2 s an eased move of ±15-20% over 25-40 f (in/out take turns). Hard ±12-18% scale change on jump cuts (De, main) | Anchor = face centre (upper third) | Push-in on the claim or keyword; pull-out on the follow-up or after a cutaway |
| 3 | **Light-canvas UI cutaway with kinetic type** (Db) | Hard cut to #F6F3F7. Black Inter Display Bold ~92 px words build one per spoken word at 38% H; a real UI card (53% W, radius 40) below at 42-62% H | Word: grey → black in 3 f. Card: rise 40 px + fade in 6 f. Whole layer zooms out 1.0 → 0.76 over ~40 f. Exit: hard cut, or a white flash dip back to video | Text 37-40% H, card 42-62% H | On a proof statement (numbers, profile, reviews, revenue). Lasts 1.3-2.5 s |
| 4 | **Object pop beside the face** (De phone, N21 3D phone, Nt0 app icons) | Phone mockup / 3D icon / app icons next to or above the head | Fly in with rotation (-30° → -8°) + motion blur in 4 f, 3 f overshoot settle, then a light sweep across the glass (3 f). Strike-through draw for "no/never" (6 f) | 22-25% W, beside the face at y 30-55%, or above the head at y 12-25% | On the noun (tool, app, phone, Google) |
| 5 | **Number / counter punch** (De "46", M8I "972K", Db "25,833", N21 "4s") | Huge numeral in the accent colour, alone or behind the subject | Blur-in 3 f, or a count-up over 12-15 f with ease-out; holds 0.6-1 s | 11-12% H tall, centre 60-64% H | Exactly on the number word |
| 6 | **Headline wall / sticker / highlighter** (De) | Paper news cards, sticky-note stickers, a yellow marker swipe | Cards fly in 2 f apart, each lands in 3-4 f with motion blur; highlighter wipes L → R in 5 f; sticker drops with a -5° tilt and a 4 f rotate settle | Main card 50% W at 56-66% H; side cards 25% W at the edges, avoiding the face | On a quote, review, or "they say..." |
| 7 | **Persistent topic header + progress list** (De, main) | Title at the top + list of items; the current item lights up in the accent colour | List item recolours in 2-3 f; header never moves | Title 13-19% H; panels 20-37% H at the sides (stays clear of the face) | List/step reels ("5 mistakes"), lit on each item |
| 8 | **Matte text behind the subject** (N21 "4s/60s", Nt0 "I DIDN'T EDIT", magazine cover) | Giant word or number behind the head | Pops 3-4 f, or word by word every ~0.5 s | 25-35% H tall, top half | Hook word, topic word, a stat. Needs a matte |
| 9 | **Dark explainer + speaker PIP** (M8I) | Black #0A0806 with gold glowing nodes/lines; speaker as a polaroid card | Lines draw on (~6 f), nodes pop (~5 f), checklist ticks 3-4 f, build every 0.5-1 s | PIP ~15% W bottom right | Process explanations (how Google ranks a plumber) |
| 10 | **Typing prompt / comment-bubble CTA** (Nt0, De end) | Cream or dark pill that types text, then a reply card "Sent you the link" | ~2 chars per frame; send button pulses; reply card slides up 5 f | Pill 60-75% W, at 20% H (prompt) or 52% H (comment) | CTA "comment X", or "I told it to..." |
| 11 | **Boxed karaoke caption** (Nt0) | Brand-colour box (#20362A) with serif words; upcoming sage, spoken cream | Per-word colour flip 2-3 f; box resizes with the group | Box centre 70% H, ~50% W | Alternative caption style for a calmer, editorial look |
| 12 | **White flash dip** (Db) | 1 pure-white frame, then video fades up from white | 1 f + 13 f | Full frame | Only into b-roll or a new scene. Not a cross-dissolve |
| 13 | **Name lower-third with dim** (Db) | "I'm here with / NAME" next to the person's head; the frame dims to 55% | Dim over 9 f; title blur-in 3 f | Next to the head, y 28-40% | When a person is introduced |
| 14 | **Stack/pyramid diagram on the chest** (PsF) | Grey pyramid; layers glow in colour one by one | 4 f per layer | 45% W, 45-62% H | Framework explanations |
| 15 | **Zoom-through / digital-zoom viewfinder** (De) | Radial zoom blur + brightness flash; REC UI with corner brackets | 9 f transition / 30 f slow push | Full frame | Scene change; "look closer" |

## 3. Caption spec (best system = De look + Nt0 karaoke + Db two-tier hierarchy)

- **Font:**
  - Inter Display ExtraBold (800), tracking **-0.04em**: De and main measure as this, matched by width to ±2%.
  - Google Fonts/fontsource: `@fontsource-variable/inter` with `font-optical-sizing:auto` (opsz 32), or `Inter Tight` 800.
  - Alternative, a rounder look: Poppins 700/800 (N21).
  - Db uses the same family at SemiBold 600.
- **Sizes at 1080 width:**
  - Small/normal line **84 px**: "all of these" = 387 px wide, ascender height 63 px.
  - Keyword line **124-130 px**: "effects?" = 462 px; "video effects" = 724 px wide = 67% W.
  - Ratio 1.5x.
  - A number alone: ~220 px tall glyphs, 300 px font.
- **Line length:** small line ≤ 4 words / ≤ 60% W (650 px); keyword line 1-2 words / ≤ 75% W. Max 2 lines on screen.
- **Line spacing:** 34 px gap from the bottom of the small line to the top of the keyword line, about 0.4 of the small size.
- **Vertical position:** small line centre **54% H (y 1046)**, keyword centre **60% H (y 1160)**. The whole block sits on the chest, 54-64% H. Never lower than 70% H. Never on the face.
- **Colours:**
  - Base white #FDFBF8.
  - Ref keyword yellow **#F6E379** (De/main). N21 uses #F7D817 and PsF #EEC413.
  - House accent from style.md: hot pink #FF3D8B. Use ONE accent per reel.
  - Karaoke (client ask), as in Nt0: upcoming words base white at **55% opacity**; spoken word = accent; already-spoken words = white 100%.
- **Stroke/shadow:** no outline. Soft drop shadow only: `0 4px 14px rgba(0,0,0,0.35), 0 1px 2px rgba(0,0,0,0.25)`.
- **Entry per chunk** (one word or a 2-3 word chunk):
  - opacity 0 → 1, blur 10 px → 0, translateY +12 px → 0, scale 0.96 → 1.0;
  - **3 frames** to readable;
  - for the client's "bouncy but calm", drive the scale/rise with a spring (damping 18, stiffness 200, mass 0.6): settles in ~8 f with < 3% overshoot.
- **Active-word colour change:**
  - colour tween over 3 f on the word's start time;
  - plus a scale pulse 1.00 → 1.06 → 1.00 with the same spring (~8 f).
  - Never more than one word active at a time.
- **Group size and timing:** 1-4 words, a group lasts 0.5-1.0 s, split on phrase and punctuation. Exit = blur 0 → 8 px + fade over 3 f. The next group enters on the exit's last frame (overlap ≤ 1 f).
- **During graphics:**
  - captions are **hidden** while a graphic occupies the 45-70% H band (De headline wall, phone, UI world, comment CTA);
  - on light-canvas cutaways the caption is replaced by kinetic black type (component 3);
  - captions stay when graphics are only in the header zone (0-37% H) or above the head.

## 4. Camera spec

- **Frame 1:** start at **1.22-1.27x**, ease-out to 1.00x over **26-33 frames**: Db 1.22 → 1.0 / 33 f, N21 1.27 → 1.0 / 26 f, PsF 1.28 → 1.0 / 30 f. The per-frame scale step decays: 5%, 5%, 5%, 2%, 2%, 1%, 0.5%... A motion blur on frame 0 is fine.
- **Eased moves** (Db pattern, the "smooth" ref):
  - one move every **~2.2 s** (4.5 per 10 s), taking turns in and out;
  - push-in **+15 to +20%** over 25-30 f, ease-in-out (cubic);
  - pull-out **-15 to -25%** over 30-40 f, ease-out;
  - between moves the frame never sits fully still: ±0.1-0.2% drift per frame.
- **Lighter version** (N21/PsF): 2-3 moves per 10 s, +5-10% over 10-18 f, ease-in-out, on the emphasis word.
- **Hard punch on jump cuts** (De, main, N21): consecutive shots take turns at 100% and **112-118%** (face width ratio 0.86-1.2). Cut, no easing. Use it when graphics already carry the motion.
- **On which words:**
  - push in on the claim, the number, or the keyword line (the accent word);
  - pull out after a cutaway returns, or on the "so..." turn.
  - No eased camera move while a graphic is entering. De has 0 eased moves because its graphics carry the motion.
- **Graphic layers breathe too:** Db cards zoom out 1.0 → 0.76 over ~40 f.

## 5. Rules of harmony (how they avoid competing elements)

1. **One focal element at a time.** When a graphic takes the middle band (45-70% H), the captions disappear (De 2.1-2.97, 6.2-7.4, 9.6-10.7; Db cutaways).
2. **Fixed zones:**
   - header/title 8-20% H;
   - side panels and icons at the edges or above the head (12-37% H);
   - face 20-45% H is kept clear, nothing covers eyes or mouth;
   - captions 54-64% H;
   - cards/CTA 55-75% H only when the captions are off.
3. **Fast in, clean out.** Graphics land in 3-5 f with motion blur and leave by a hard cut or a 3 f blur-out. There are no slow opacity cross-fades between video and graphics anywhere. The only dissolve is the white flash dip into b-roll (1 f white + 13 f).
4. **One accent colour per reel** (yellow / gold / sage). Everything else is white, black, or neutral glass. One caption font (+ at most one display serif for titles, Nt0).
5. **Camera or graphic, not both.** Eased zooms happen on clean talking-head stretches. When graphics move, the camera holds.
6. **Everything lands on the word:**
   - each graphic, colour flip, or zoom starts within 0-2 f of the word onset;
   - in De, SFX transients come within ±2 f of each graphic entry (phone 6.28, sticky 14.16, comment 21.9, green screen 5.16 checked).
7. **Stagger, never all at once.** Multiple items come in 2-3 f apart (headline wall: 5 cards in 7 f; ransom letters 3 f each; checklist ticks 3-4 f).
8. **Same visual language for all cards:** dark glass (#1E1E1B at 60-85%, 1 px white 10% border, radius 16-40 px, same soft shadow), or white "real UI" on a light canvas. No emoji or clip-art. Icons are real app/UI objects.
9. **Max 2 text lines + 1 graphic on screen.** A caption never sits on top of a card; a card never covers the caption band while captions show.
10. **Something changes every 0.9-1.5 s** (De 0.95 s, Db 1.3 s, Nt0 1.7 s), but each element holds long enough to read: captions ≥ 0.5 s, cards ≥ 1.0 s.
    - Dead air is cut to ≤ 0.3 s: pauses > 0.15 s happen 1.6-4.6 times per 10 s, mean 0.20-0.29 s.
    - Audio sits at -14 LUFS, the music bed 13-15 dB under the voice, and the voice is left natural.

## Files made
Contact sheets:
- `sheet_Db_0-15.jpg`, `sheet_Db_15-45.jpg`, `sheet_Db_45-89.jpg`
- `sheet_De_0-12.jpg`, `sheet_De_12-23.jpg`
- `sheet_N21.jpg`, `sheet_N21_0-15.jpg`
- `sheet_Nt0.jpg`, `sheet_Nt0_0-15.jpg`
- `sheet_M8I.jpg`, `sheet_PsF.jpg`, `sheet_main.jpg`, `sheet_c1.jpg`
- `sheet_captions.jpg`

30 fps strips:
- `strip_De_cap0.jpg`, `strip_De_cap19.jpg`, `strip_Db_cap_13.2.jpg`
- `strip_Db_trans1.6.jpg`, `strip_Db_trans15.jpg`
- `strip_De_headline.jpg`, `strip_De_phone.jpg`, `strip_De_sticky.jpg`
- `strip_N21_cap.jpg`, `strip_Nt0_cap.jpg`, `strip_PsF_pyr.jpg`

Crops: `crop_fonts.png`, `crop_nt0_box.png`. Full-res caption frames: `cap/`, `full/`.
