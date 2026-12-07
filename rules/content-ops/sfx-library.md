# Viral sound-effect library (Claude Editor)

Nick, 30 Nov 2026: use ONLY the most recognised viral sound effects (the ones viewers already know from top reels, like the
sounds in Dropbox 03 INSPIRATION), because recognition keeps people watching. **A sound not on this list is not used.**
Skill `pka-video-edit` (section "Sound-effect library") points here. Built 30 Nov 2026.

Files: `tools/content/remotion/public/sfxlib/` (14 files, 324 KB, 48 kHz stereo MP3 128k). All are trimmed so the sound
starts at once and fades to digital silence. L and R are within 1 dB on every file, so no mono versions are needed.

## Licence rule (read first)
Every file is Epidemic Sound via Higgsfield (`download_sound_effect`). **One download covers one track in ONE video.** The
files in `sfxlib/` are the approved picks, kept to audition and time the sounds. For each new reel, download the same ID again
(`mcp__Higgsfield__download_sound_effect`, quality normal), apply the trim below, save it in `public/sfx31/<reel>/<same name>.mp3`,
and add a row in `sound-credits.md` with the reel name. Never rip audio from a reel.

## House set (Nick, 7 Dec 2026: "2-3 main effects" across all reels, plus situational ones)
Picked from the ref analysis below (the refs mostly use low thumps, pops/clicks and whooshes).
- MAIN 1 `whoosh_transition`: a full-screen change (face -> screen/graphic and back). Never the same whoosh again within ~6 s.
- MAIN 2 `pop_text`: an on-screen element/graphic appears.
- MAIN 3 `thump_text`: a big number or card lands.
- Situational only when the words match: `cash_register` (money said), `camera_shutter` (screenshot), `typing_keys` (visible
  typing), `notify_message` (a call/text/lead arrives), `ding_key` (the answer). Rare: `click_ui`, `boom_reveal`, `wrong_buzzer`.
- Do not use `sparkle_success` (Nick 7 Dec disliked it in the Herr audit at 38 s).
- Total about 3-4 effects in a 30 s reel; never 5 of the same (Edu 5 v3 spam: whoosh at 5, 9, 12, 16, 22, 25 s).

## The library

| File | Job: when to use | Viral sound it matches | Where the refs use it (s) | Epidemic ID, title; trim | Align | Level note |
|---|---|---|---|---|---|---|
| `whoosh_transition.mp3` | Full-screen transition: cut to a canvas/b-roll/new scene | The classic "whoosh across the cut" (Uppbeat's most downloaded SFX; Epidemic's top IG effect) | De 17.62 cut into "depth" (broadband swell); M8I 8.0 full-screen entry (v3 notes) | `36d506f7-b031-4bf5-8b50-cad859dde276` "Designed, Whoosh, Medium Transition"; 0.15-1.70 s | peak at 0.72 s: start 0.72 s before the cut | quiet master (-12.4 dBFS peak): usually needs gain up |
| `swoosh_quick.mp3` | Fast lateral slide, card swipe, word flying in | "Swoosh - quick swipe" (fast cuts) | N21 8.82 "SALESMAN" letters fly in (broadband swish over the word) | `93505bfe-e95d-4b5f-96aa-508d405b7013` "Swooshes, Swish, Short, Bright, Fast, Flyby"; 0.25-0.90 s | peak at 0.26 s | -4.6 dBFS peak: bring down |
| `pop_text.mp3` | Text/graphic pop-in, sticker, caption keyword pop | "Small bubble pop" (pop-up graphics; Uppbeat's most downloaded premium SFX) | c1 3.12, 5.72, 8.32 (each layer pops on); main 0.75, 5.01 | `b359f164-2fc5-4d46-9442-6b155977b8ac` "Water, Bubbles, Bubble, Single Pop 02"; 0.03-0.30 s | transient at 0.02 s | short: one per element, staggered 2-3 f like the visuals |
| `click_ui.mp3` | UI tap/click: button, cursor click, a UI card state change | Mouse/UI click (Db's UI cards) | Db 2.10-2.15 (IG profile card rises); De 3.65; N21 9.94 "Stop", 19.59 cut; main 9.44, 10.74, 12.70 cuts | `081238b1-c591-4866-8e23-5501145c2664` "User Interface, Click, Button, Generic UI Click x2" (first click only); 0.00-0.50 s | transient at 0.01 s | -2.4 dBFS peak: bring well down |
| `thump_text.mp3` | Soft low "whoomp" under a big text/card/number entry (felt more than heard) | The sub "whoomp" under kinetic text | Db (its main sound, ~20 times): 2.2 card, 9.0, 13.4 "in the past", 22.1 cut, 29.0 "$10" cut, 35.5 "a million", 51.0, 58.0; c1 4.18, 9.39; main 11.69 paper cut, 12.51 cut | `8b884170-f07c-4bc7-96a5-c03b7e7286b5` "Designed, Boom, Bass, Boom, Low, Thump"; 0.00-1.10 s | transient at 0.03 s | sub-heavy, -3.9 dBFS peak: check on the master per channel |
| `boom_reveal.mp3` | Big reveal: the key number, the verdict, the hook word (max 1-2 per reel) | Deep cinematic boom / "vine boom"-type bass hit (CapCut lists dozens of vine boom templates) | De on nearly every effect demo (sub drop 100 to 50 Hz): 6.3 phone, 8.7 paper cut, 10.5 orbit, 12.9 doodle, 16.3 pullback, 17.7 depth, 20.1 "46" | `2f0a40ab-f23a-4927-a911-1d70459d52e7` "Designed, Boom, Cinematic, Deep, Boom, Impact"; 0.00-2.00 s | transient at 0.01 s | -2.0 dBFS peak, long sub tail: bring well down |
| `riser_reveal.mp3` | Build-up into a reveal or the hook's payoff (ends ON the reveal frame) | The short riser before the hook/reveal (creator tutorials) | Not found in the 7 refs (research only) | `7ab8bf54-dd59-49ac-9f98-2a27ed8539be` "Designed, Riser, Transition, Fast, Short, Clean 01"; 1.60-4.41 s | peak at 2.53 s: start 2.53 s before the reveal | max 1 per reel; pair with `boom_reveal` or a cut |
| `ding_key.mp3` | Key takeaway, a tick on a checklist, "the answer is" | "Bell ding" for key moments (desk bell) | Not found in the refs (research: Uppbeat, Epidemic) | `dbfce0fc-ba2e-4344-968a-1e9f20523ac3` "Bells, Handbell, Small, Reception Desk Bell, Single Ring"; 0.06-1.30 s | transient at 0.02 s | bright: sits easily, keep it 10+ dB under |
| `sparkle_success.mp3` | Success: "fixed", "optimised", before/after AFTER state, 5 stars | Magic sparkle/twinkle shimmer | PsF 24.57-25.48 "optimized your profile" (rising chime tones 5-15 kHz) | `caaa5d4f-4a09-4fd5-bad7-5b0f23143888` "Magic, Shimmer, Spell, Cast, Buff, Power Up, Twinkle, Glimmer, Positive 07"; 0.00-2.20 s | first sparkle 0.07 s, peak 0.46 s | quiet master (-16.9 dBFS): needs gain up |
| `cash_register.mp3` | Money: price, revenue, "$X a month", lost job value | "Cha-ching" cash register (prices, deals) | Not found in the refs (research: Uppbeat, Epidemic "register chimes") | `6caad476-d3e4-44ad-afa1-1e9187c46bd0` "Cash Register, Kaching, Money"; 0.00-1.50 s | bell peak at 0.37 s: start 0.35 s before the number lands | one per money moment, never on every number |
| `camera_shutter.mp3` | Screenshot of a site/review/Google result appears | Camera shutter click (photo/screenshot reveals) | Not found in the refs (research: Uppbeat, Epidemic camera sounds) | `a0d92bb8-0faf-43c2-9bca-e2b4cad169ba` "Communications, Camera, Camera, Click, Take Photo"; 0.11-0.85 s | shutter at 0.04-0.15 s | file is mono-in-stereo (L=R) |
| `typing_keys.mp3` | Typing into Google, a search bar, a form, a text being written | Laptop/keyboard typing | Not found in the refs (research: Uppbeat, Sound Ideas) | `0a6c168c-0bf2-4fe0-9bd2-ff7afd0b74af` "Computers, Keyboard & Mouse, Keyboard, Small, Bluetooth, Typing, Short, Key Presses 01"; 0.00-1.08 s | first key at 0.02 s | under the typing only; L is 1 dB louder than R (within the 2 dB rule) |
| `wrong_buzzer.mp3` | Mistake/wrong: the bad site, the wrong way, a red X | Meme "wrong answer" buzzer (meme fail alert) | Not found in the refs (research: Uppbeat meme fail alert) | `cb68563b-8a6d-49f7-874e-adf15dda41e9` "Alarms, Buzzer, Wrong Answer, Incorrect, Error, Meme Redesign"; 0.00-0.92 s | starts at 0.02 s | -14.5 dBFS peak; harsh: keep it short, max 1-2 per reel |
| `notify_message.mp3` | Phone notification: new lead, text, booking, review comes in | Phone message ping | Not found in the refs (research: Epidemic dings & notifications, Sound Ideas pings) | `fddcb5ce-704d-40be-ad18-5f9a274163bb` "Communications, Cellphone, Smartphone, Message Tone, Notification 04"; 0.00-0.95 s | first tone at 0.03 s | two tones (0.03 and 0.31 s) |

Trim for a fresh download: `ffmpeg -i in.mp3 -af "atrim=<start>:<end>,asetpts=PTS-STARTPTS,afade=t=in:d=0.003,afade=t=out:st=<len-fade>:d=<fade>" -ac 2 -ar 48000 -b:a 128k out.mp3`
(fades used: whoosh 0.20, swoosh 0.10, pop 0.05, click 0.15, thump 0.40, boom 0.50, riser 0.10, ding 0.40, sparkle 0.50,
cash 0.30, shutter 0.15, typing 0.08, buzzer 0.08, notify 0.20 s).

## Levels (skill pka-video-edit step 8 wins)
- Each effect's peak sits **8-12 dB under the voice peak** around it (voice within ±0.5 s), measured per channel (L and R) on
  the FINAL master after `loudness.sh`, with `tools/content/edit/sfx_check31.py`. Never louder than the word it lands on.
- These are stereo files: they render about +3 dB per side. File peaks differ a lot (whoosh -12.4, sparkle -16.9, boom -2.0,
  click -2.4 dBFS), so set gain per sound against the voice, never one fixed gain.
- One effect per event, never stacked (exception: `riser_reveal` into `boom_reveal` on one reveal).

## How the refs use sound (analysis 30 Nov 2026)
Method (all local, no paid stem split): word timings with faster-whisper, scene cuts with ffmpeg, and per-ref detectors on the
mid channel: clicks (one-frame jump of 18+ dB at 9-16 kHz), sustained tones above 4 kHz (dings/sparkles) and sub events
(25-70 Hz jumping 10+ dB and holding 250+ ms), plus spectrogram strips checked by eye. Side channel (L-R) was tried: the refs
are near-mono, so it shows only codec noise. Results are moderate confidence: the effects sit about 10 dB under the voice and a
music bed, and sibilants mask whooshes.
- **Most used: low impacts.** De puts a deep boom / sub drop under almost every effect demo (12 sub events in 23 s). Db puts a
  soft low thump under its text and card entries (about 20 in 89 s). c1 and main also thump on layer/cut changes.
- **Next: clicks and pops on UI and text entries** (Db card at 2.1 s, N21 6 clicks, main 9 clicks, c1 a click on each layer).
- **Then whoosh/swish** on full-screen entries and flying words (De 17.6, N21 8.8 "SALESMAN", M8I 8.0).
- **One sparkle** for "optimised" (PsF 24.6).
- No ding, cash register, shutter, typing, buzzer or riser was found in these 7 refs. Those come from the research below
  (most named viral SFX), mapped to jobs our formats need (money math, audits with screenshots, wrong vs right).
- M8I: no clear effect transients found under its music bed.

## Sources for "most recognised"
- Uppbeat, "What sound effects do YouTubers use?": whoosh = most downloaded SFX of the year; small bubble pop = most downloaded
  premium SFX; also cha-ching, bell ding, meme fail alert, laptop typing, quick swoosh, camera shutter. https://uppbeat.io/blog/sound-effects/sound-effects-youtubers-use
- Epidemic Sound, Instagram sound effects: whooshes, camera sounds, dings and notifications, pops and taps, register chimes. https://www.epidemicsound.com/instagram/instagram-sound-effects/
- Sound Ideas, "Most Popular Sounds Used on Social Media": notification pings, whooshes, risers, glitches, pops, record scratches, typing. https://sound-ideas.com/blogs/sound-ideas/essential-sound-effects-for-social-media-creators
- CapCut explore "editing sound effect vine boom" (dozens of vine boom templates). https://www.capcut.com/explore/editing-sound-effect-vine-boom
- Riser before the hook, whoosh on swipes, low hit on a zoom reveal, keep effects short under speech: https://nowbam.com/how-to-make-talking-head-videos-that-stop-the-scroll/ and https://fish.audio/blog/using-sound-effects-for-short-form-content
All are vendor or creator blogs (no measured ranking exists); the picks are where they agree.
