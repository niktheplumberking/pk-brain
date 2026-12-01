// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5-17 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band; v4 review 2:
// ding dropped (nothing on screen), click_ui -> tap_phone so BiP 3 and Edu 10 share no tap); MUSIC by music_mix.py (music EQ only: high-pass
// 150 Hz + broad 1 kHz lift so phones play it; polish 1 Dec: ~17 dB under the voice in the 300-4000 Hz band during speech as rendered and
// summed to mono (phone speaker), +4 dB in pauses >= 0.3 s with 150 ms ramps, -3 dB dip 8.6-9.2 s over the track's own swell)
export const SFX = [
 {
  "file": "whoosh_transition.mp3",
  "at": 1.073,
  "from": 0.0,
  "vol": 0.0789,
  "dur": 1.0,
  "why": "full-screen cut from his face to the goal canvas (5 plumber clients)",
  "note": "event 1.83s voice peak -15.0 dBFS (+-0.5 s), sfx peak -> -31.5 dBFS (-22.1 dB)"
 },
 {
  "file": "thump_text.mp3",
  "at": 12.25,
  "from": 0.0,
  "vol": 0.0336,
  "dur": 0.8,
  "why": "600+ lands (big number)",
  "note": "event 12.28s voice peak -13.8 dBFS (+-0.5 s), sfx peak -> -30.3 dBFS (-29.5 dB)"
 },
 {
  "file": "wrong_buzzer.mp3",
  "at": 14.34,
  "from": 0.0,
  "vol": 0.1535,
  "why": "one meeting turns into a No-show (a miss)",
  "note": "event 15.03s voice peak -11.3 dBFS (+-0.5 s), sfx peak -> -27.8 dBFS (-16.3 dB)"
 },
 {
  "file": "swoosh_quick.mp3",
  "at": 23.84,
  "from": 0.0,
  "vol": 0.065,
  "why": "the browser with the United Plumbing site slides in",
  "note": "event 24.10s voice peak -8.8 dBFS (+-0.5 s), sfx peak -> -25.3 dBFS (-23.7 dB)"
 },
 {
  "file": "tap_phone.mp3",
  "at": 37.79,
  "from": 0.0,
  "vol": 0.0166,
  "why": "the finger taps Follow (Follow -> Following)",
  "note": "event 37.80s voice peak -16.1 dBFS (+-0.5 s), sfx peak -> -33.1 dBFS (-35.6 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1501, "dur": 39.067, "env": [[0.0, 0.0], [3.555, 0.0], [3.705, 4.0], [3.725, 4.0], [3.875, 0.0], [8.45, 0.0], [8.6, -3.0], [9.2, -3.0], [9.35, 0.0], [14.367, 0.0], [14.517, 4.0], [14.558, 4.0], [14.708, 0.0], [28.775, 0.0], [28.925, 4.0], [28.938, 4.0], [29.088, 0.0]], "why": "royalty-free bed, speech RMS 13.2 dB under the voice (300-4000 Hz band), +4 dB in pauses >= 0.3 s; music EQ highpass=f=150:poles=2,highpass=f=150:poles=2,equalizer=f=1000:t=o:w=2:g=4; -3 dB dip 8.6-9.2 s (the track swells mid-sentence between 'going' and 'the')"}] as const;
