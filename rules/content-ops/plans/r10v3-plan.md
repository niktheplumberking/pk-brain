# #10 Who owns your website (EDUCATIONAL): v3 scene plan (R10v3, 30 Nov 2026, built on lib31 round 3)

Main thread: **Claude Editor**.
- Code: `tools/content/remotion/src/pk31/R10v3.tsx` (library `pk31/lib31.tsx` + UI replicas in `pk31/ui31b.tsx`; `ui31.tsx` is the #3-#5 kit).
- Master: `tools/content/remotion/out/r10v3_l.mp4` (loudness.sh pass=yes, -17.21 LUFS / -1.49 dBTP, 1080x1920, 30 fps, 35.65 s).
- Gate evidence: `audit/edit-gate/r10v3/` (gate_1-2 ref vs ours, gate_sfx_waveform.png).
- House style: `rules/content-ops/pk31-style.md`. Pilot: `plans/r9v3-plan.md`.
- Footage: the 30 Nov re-cut (`/tmp/claude-0/edit/b1v3/r10/`, copied to `public/e31/r10/`, gitignored), 35.633 s (1069 f),
  cuts at frames 62, 213, 272, 342, 416, 524, 713, 759, 855 and 902. It starts on his first word ("Do", voice rise 0.07 s in);
  the laptop lid finishes closing in the first 0.3 s (his visual hook, kept). It ends 0.05 s after "owner.".
- Every other time comes from `pk31/r10_words31.ts` (Nick's corrected words on the new timeline).
- Mind reader: `flags.json` re-run on the new words (beats labelled hook, setup, announce, steps, announce, steps, claim,
  payoff, cta, cta; 0 flags), in `/tmp/claude-0/edit/b1v3/r10/`.
- Nick's notes: he liked the cut and the ending (kept: same cut, the ending is still his face with a gentle push on
  "business owner"); replace the cheap objects with things shown big (all old dark-glass cards are gone); add sfx.
- Face: centred already (face x 524-549 in the source), so every face shot is full screen and centred (x 540 +/- 15); no framed shot needed.

## Blocks

### 0.00-2.07 · HOOK
- **Words:** "Do you actually own your plumbing website?"
- **Shown:** His face while his hand finishes closing the laptop lid (0-0.3 s): the action is the hook.
- **Ref:** De / PsF (human beat with captions).
- **Why:** A direct question to the owner; the closed laptop sets up "your website".
- **Hold:** 2.07 s.
- **Sfx:** none (the lid's own sound is in his recording; nothing added on top of the first word).
- **Camera:** 1.08x (opening cap), face x 540.
- **Captions:** On.

### 2.07-7.10 · SETUP (the risk)
- **Words:** "If your agency holds your domain, your website can go with them the moment you stop paying."
- **Shown:** A Db light canvas with a real-UI browser window (920 px wide) showing a plumber's homepage ("yourplumbing.com",
  photoreal hero photo):
  - kinetic line on top, words landing as said: "If your agency holds your domain," (marker on "domain"); the address bar
    gets the same yellow highlight on "domain" (3.57);
  - on "your website can go with them" the line changes to those words; on "go" the page glitches to Chrome's
    "This site can't be reached / DNS_PROBE_FINISHED_NXDOMAIN" (what a domain that no longer resolves shows);
  - on "the moment" the line changes to "the moment you stop paying." (marker on "stop paying").
- **Ref:** Db @2 / @33 (kinetic line + a real UI card); photoreal hero still (N21 style) inside the page.
- **Why:** He says "domain" and the viewer sees exactly what a domain is (the address); he says "go with them" and the
  site is gone in front of them.
- **Hold:** 5.0 s (site 3.1 s, error page 1.9 s).
- **Sfx:** whoosh_airy at 2.07 (entry), marker_line at 3.60 (domain), glitch_off at 5.20 (site gone), marker_line at 6.47 (stop paying).
- **Camera:** off his face.
- **Captions:** off (kinetic type carries the words).

### 7.10-9.07 · ANNOUNCE 1
- **Words:** "Here's the first thing you should check."
- **Shown:** His face.
- **Why:** A human signpost before the step.
- **Hold:** 1.97 s.
- **Sfx:** none.
- **Camera:** 1.20x, face x 540, static.
- **Captions:** On.

### 9.07-13.87 · STEP 1 (domain lookup)
- **Words:** "Look up who your domain is registered to, and if it's in their name, that might be a problem."
- **Shown:** Light canvas with a domain-lookup card (ICANN Lookup style, 900 px):
  - search field types "yourplumbing.com" on "Look up";
  - result rows land on "registered": Domain name YOURPLUMBING.COM, Registrant Organization "…";
  - on "their name" the registrant value fills in: **"Your Agency LLC"**;
  - on "problem" it gets the yellow marker.
  - Kinetic line on top: "Look up who your domain is registered to," then "and if it's in their name," then
    "that might be a problem." (each lands word by word, marker on "problem").
- **Ref:** Db @33 (UI card, the one figure highlighted); main_components (a real UI used as the demo).
- **Why:** The plumber sees where to look and what a bad answer looks like (the agency's name, not his).
- **Hold:** 4.8 s (covers the footage cut at 11.40).
- **Sfx:** whoosh_soft at 9.07, typing at 9.30, ui_pop at 12.10 (registrant appears), marker_line at 13.46 (problem).
- **Camera:** off.
- **Captions:** off.

### 13.87-17.47 · ANNOUNCE 2
- **Words:** "But unfortunately, the second thing for you to check is much, much scarier."
- **Shown:** His face.
- **Why:** The tension beat; his delivery carries it.
- **Hold:** 3.6 s.
- **Sfx:** hit_dark on "scarier" (16.98).
- **Camera:** 1.15x, face x 540; one eased push to 1.28x from "much," (16.48, 0.6 s). `push.why`: "much, much scarier".
- **Captions:** On.

### 17.47-23.77 · STEP 2 (admin logins)
- **Words:** "Ask the agency who has the admin logins to your Google profile and to your website. Because if you do not have them,"
- **Shown:** Light canvas:
  - kinetic line "Ask the agency who has the admin logins" (marker on "admin logins");
  - two real-UI cards (880 px) are on screen from the cut, each asking "Who has the login?": a Google Business Profile
    "People and access" card and a website "Users" card (so the canvas never opens empty);
  - on "Google profile" the first fills: Your Agency LLC · Primary owner; on "website." the second: Your Agency LLC · Administrator;
  - on "Because" the line changes to "Because if you do not have them,";
  - on "not" a row "You · No access" lands in BOTH cards (lock sound).
- **Ref:** Db (UI cards on the light canvas); M8I @34 (a real dashboard card as the proof).
- **Why:** "Admin logins" is abstract to a plumber; the two real screens show where the logins live and who holds them.
- **Hold:** 6.3 s (two cards build; each idea ≥ 1.5 s).
- **Sfx:** whoosh_airy at 17.47, ui_pop at 20.13, ui_pop at 21.61, lock at 23.06.
- **Camera:** off.
- **Captions:** off.

### 23.77-25.30 · CLAIM
- **Words:** "it's not your website."
- **Shown:** His face.
- **Why:** The verdict comes from him.
- **Hold:** 1.53 s.
- **Sfx:** none (the lock just landed).
- **Camera:** 1.30x (cap), face x 540, static (1.5 s < 2 s tight-hold limit).
- **Captions:** On.

### 25.30-28.50 · PAYOFF (both, in under 24 hours)
- **Words:** "And did you know that you can get both in less than 24 hours?"
- **Shown:** M8I dark gold scene:
  - kinetic "And did you know that you can get both" (88 px, "both" in gold) from the first frame;
  - on "both" two tiles land side by side: a globe "Domain" and a key "Admin logins" (icons 130 px, labels 60 px);
  - "in less than" (88 px), then on "24" the number lands at 300 px gold with a glow, "hours" (110 px) on its word.
- **Ref:** M8I @8 (dark gold, the big number is the largest thing).
- **Why:** "Both" = the two checks just shown; the number is the promise.
- **Hold:** 3.2 s (number 1.1 s on screen plus "hours").
- **Sfx:** whoosh_soft at 25.30, ui_pop at 26.63 (both), boom_low at 27.43 (24).
- **Camera:** off.
- **Captions:** off.

### 28.50-30.07 · CTA 1 (comment)
- **Words:** "Now if you comment the word OWNER,"
- **Shown:** Light canvas, kinetic "Now if you comment the word" on top and a big Instagram comment bar (920 px, text 64 px):
  "Add a comment…" → "OWNER" typed as he says it, the Post button lights.
- **Ref:** De @23 (DM / comment UI at 60%+ width).
- **Why:** Shows exactly what to do, in the real place they will do it.
- **Hold:** 1.57 s.
- **Sfx:** ui_swipe at 28.50, typing at 29.66.
- **Camera:** off.
- **Captions:** off.

### 30.07-32.98 · CTA 2 (the checklist arrives)
- **Words:** "I'll send you the full checklist on everything you have to do to"
- **Shown:** Light canvas, Instagram DM thread (900 px): a message from Nick lands on "I'll" ("Here's your full checklist"),
  then an attachment card "Website ownership checklist" whose three numbered rows land on "checklist", "everything" and
  "have": 1 Domain in your name · 2 Owner of your Google profile · 3 Admin login to your website.
  Kinetic line on top: "I'll send you the full checklist".
- **Ref:** De @23 (DM bubble), Db (list builds as said).
- **Why:** They see what they get for commenting; the rows are the reel's own checks.
- **Hold:** 2.9 s.
- **Sfx:** notify at 30.26, pen_tick at 31.11 / 31.97 / 32.47.
- **Camera:** off.
- **Captions:** off.

### 32.98-35.63 · END
- **Words:** "secure your website as a plumber business owner."
- **Shown:** His face (Nick liked this ending; kept).
- **Hold:** 2.65 s.
- **Sfx:** chime_soft on "owner." (35.32).
- **Camera:** 1.15x, face x 540; eased push to 1.25x from "business" (34.94, 0.6 s). `push.why`: "names who it is for, closing beat (Nick liked the old ending push)".
- **Captions:** On.

## Numbers
**Face against shown** (after the 30 Nov round-3 fixes; face windows 0-2.07, 7.10-9.07, 13.87-17.47, 33.00-35.65)
- Face shots: 2.07 + 1.97 + 3.60 + 2.65 = **10.3 s of 35.65 s = 29%**. Shown scenes 71%. The closing face shot is restored to start at 33.00 ("secure your website as a plumber business owner.", centred, push on "business"), the ending Nick liked. The 23.77-25.30 face shot stays cut so "You · No access" can hold.
- Pills, stickers, dark-glass cards, check badges: **0** (0%). All UI is replicas of real screens at 860-920 px.
- PIP: none.
- Refs used: Db, De, M8I, main_components, N21 (photo inside the page) = 5.

**Captions** (lib31 round 3, sync first): one line of 1-3 words, 84 px, **y 1350**, only on full-screen face windows. Each
chunk appears on its first word's onset and stays until the next chunk. Re-chunked 30 Nov ("thing you" / "should check.",
"the second" / "thing for you" / "to check is"): no chunk under 0.44 s. `capcheck31.py`: 11 chunks miss the 0.7 s / 20 cps
targets (he speaks at 22-29 characters/s and the face windows end on a cut; shortest "should check." 0.44 s and "thing for
you" 0.44 s, both ending at a cut). Sync wins (pk31 §1); logged here.

**Sound effects**: 22 events (13 Epidemic files; the third checklist tick was dropped when the rows moved). Round 3 (30 Nov): every effect 9.2-10.6 dB under on the worse channel, RMS under the voice, fails 0. Measured with `tools/content/edit/sfx_gate_lr.py` on the FINAL post-loudness master, per channel (L and R separately): the residual (channel minus the fitted voice) peak over the effect's played window against the voice peak in that channel within ±0.5 s (capped by the channel's own peak, so the limiter is accounted for); the worse channel counts. RMS of the effect stays under the voice RMS in both channels. Turned down this round: whoosh_airy 2.07, whoosh_soft 9.08 and 25.31, hit_dark + whoosh_airy 17.46, ui_swipe 29.20 and the closing chime (now 9.6 dB under, peak 35.43, ends 35.55 with a 4-frame fade). ui_pop is set from the measured mix (stereo file). Waveform: `audit/edit-gate/r10v3/gate_sfx_waveform.png`.

**Checks on the master**: no empty or near-black frame anywhere (scan of all 1069 frames; every scene entry checked at
2.07, 9.07, 17.47, 25.30, 29.20 and 30.07: the next scene is opaque from its first frame, cards slide up 40-60 px instead of
fading in); no black frames, freezes or silences > 0.6 s;
first frame 0.07 s before the voice rise; last frame 0.05 s after "owner." ends.

**Higgsfield**: 2 images = 2.75 credits. r10/hero.jpg (gpt_image_2_6 high 2k, 2 credits) was replaced 30 Nov because its man
was the same person as "Rapid Flow Plumbing" in #9: new hero is a different man (late 50s, grey beard, glasses, beside a white
van), gpt_image_2_6 3:2, 0.75 credits, upscaled to 2048x1360.

**Round-3 review fixes (30 Nov)**
1. Sfx re-measured per channel on the final master and turned down (above).
2. The DM kinetic line is now "on everything you have to do to" (2 lines, ends about y 420), so nothing hides behind the DM card (about 70 px clear); "secure your website" is in the captions on the closing face shot.
3. Closing face shot restored to 33.00 (2.65 s); OWNER still reads 3.4 s.

**Round-2 review fixes (30 Nov)**
1. "OWNER" is typed into the comment bar at 29.63 and then shown as the sent DM bubble from 30.07 to 33.00 (3.4 s on screen).
2. Sfx re-levelled (above).
3. Caption flashes re-chunked (above).
4. "and if it's in their name," is now its own kinetic phase on the lookup (11.49-12.83), with the registrant "Your Agency LLC" filled in.
5. "You · No access" holds 2.3 s (23.03-25.30).
6. Graphics hold to the reading rule: checklist rows land from "send you" (30.49 / 30.70 / 30.90) and hold 2.5 / 2.3 / 2.1 s to the face shot; "24" 1.8 s, "hours" 1.7 s.
7. No entry starts empty (checks above). The payoff opens on the two tiles at 32% opacity, lit on "both".

## Departures (logged)
1. **No captions on the CTA.** The CTA is two full-screen UI scenes (comment bar, DM) with kinetic type, so captions are off
   there like on every other scene (pk31 §1).
2. **Error page is a replica** of Chrome's "This site can't be reached" (DNS_PROBE_FINISHED_NXDOMAIN), the real result of a
   domain that no longer resolves. Domain and agency names are generic ("yourplumbing.com", "Your Agency LLC").
3. **Caption reading targets missed in 10 chunks** (fast speech; see Captions). Sync kept, as the guide orders.
4. **Kinetic lines carry his full sentence** on canvases (a sound-off viewer gets every block), not only keywords.
5. **Checklist rows are worded by me** from his three checks (domain, Google profile, website). Nick to confirm.

## Facts to check before posting
- "you can get both in less than 24 hours": his claim (domain transfer of registrant + admin access). A registrar
  transfer can take up to 5 days; changing the registrant contact or getting admin access inside the same registrar is
  usually same-day. **Nick to confirm the claim.**
- The checklist he sends must exist before posting (CTA "comment OWNER").

## Round 5 (Nick 30 Nov evening: real IG profile picture instead of the "N"; our own site instead of the made-up one)
- DM card (end): Nick's real Instagram profile picture (public og:image of instagram.com/nick.bennettx, 150 x 150, fetched without login; public/real31/r10/nick_ig_avatar.jpg) replaces the "N" letter avatar (IgDmThreadP in realsites31.tsx).
- Setup browser: the made-up "Your Plumbing Co." page is replaced by a real Playwright capture of the Plumbing by Paul preview we built (plumbing-by-paul.vercel.app, 1440 x 970). The URL bar keeps the viewer's hypothetical "yourplumbing.com", so the "This site can't be reached" moment never shows a real business's domain going down. This is the only site in the reel; nothing else showed a site near the end.
- Pink accent: marked words and the marked URL / "Your Agency LLC" turn white on the pink marker; the dark payoff scene glows pink (DarkStageP, realsites31.tsx), tiles pink; checklist numbers are white on pink.
- Sound (per-channel check on the final master, sfx_check31.py): hit_dark +3.7 dB and cut to 0.45 s (was 13.7 dB under and ran into the admin whoosh); boom_low on "24" replaced by its mono right channel (boom_low_r.wav: the stereo file was 3.6 dB lopsided, so no gain could put both sides inside 8-12 dB), now 10 dB under on both sides; chime_soft +0.5 dB. 22 effects, 0 fails.
- The "24" now breathes 1.00 -> 1.05 over its 2 s hold (was a 1.47 s frozen stretch at 27.7-29.2 by freezedetect).

## Round 6 (independent review 30 Nov, "Edu 10 - v3" failed)
- **No text touches a pink box.** A kinetic headline with a marker now has 1.24 line spacing (lib31 `MARK_LINE`; each word box
  keeps 1.06, so the band stays on the glyphs). While a wipe runs, the unwiped dark text starts 0.12 em right of the marker
  front (lib31 `MarkWipe`). Proof: a pixel scan of the final master (`contact.py`: pink marker boxes of at least 1500 px, dilated 3 px,
  counting any pixel with max channel < 80 in that ring, on every light-canvas frame) finds 0 frames with contact.
- **CTA order.** The comment-bar scene starts on "Now if you". The typed OWNER holds readable until the DM card appears on "I'll".
  This also ends the 27.73-29.20 freeze.
- **Holds.** "This site can't be reached", "Your Agency LLC" and the headlines hold longer, and no line ends on a hanging "to".
- **Captions.** "you should check." is merged (0.64 s). "thing for you" (0.44 s) and "as a plumber" (0.52 s) are at the
  speech-speed floor: with 3 words and 18 characters at most, no split gives a longer shortest chunk.
- **Paul capture anonymised.** The tab reads "Your Plumbing". Logo, name, phones, licence, van, yard signs and the names caption
  are blurred (sigma 9) in `real31/r10/paul_desk_970_anon.jpg`. This reel has no hook about a real client.
- **Proof of our real work.** It is shown elsewhere. The DM card carries Nick's real profile, and the 1 s branded Paul capture
  before the end was skipped because it crowds the ending (DM card, checklist, payoff in the last 8 s). Plumbing by Paul stays the
  proof in R3 (Build in public 3), where it is shown unblurred as our own build.

## Round 7 (re-review 30 Nov)
- **Face shots start earlier.** They now begin at "Here's the" (7.32) and "But unfortunately," (14.06), so both phrases get
  captions. The canvases no longer hold frozen and wordless over them.
- **"in less than 24 hours"** scales slowly to the cut: the block goes 1 -> 1.07 and "24" goes 1 -> 1.08, both linear. The hold
  already runs as long as speech allows: "Now" follows "hours?" after a 0.29 s pause.
- **Paul capture fully anonymous.** These are now blurred too: the family's faces, the worker's face, the technician in the inset
  photo, "St. Pete's family plumber,", "PLUMBING PINELLAS with Heart", both "947 Google reviews", both "Best of the Bay", "Family-owned
  since 2015" and the body text naming St. Petersburg.
- **Round 8.**
  - The "in less than 24 hours" block now scales linearly from 1 to 1.16 to the cut, and the glow on "24" breathes. freezedetect
    (-60 dB, 0.6 s) finds no freeze anywhere in the master.
  - Paul's hero photo (the teal house and garage) and the inset photo are blurred to an abstract wash (sigma 18 + 45).
