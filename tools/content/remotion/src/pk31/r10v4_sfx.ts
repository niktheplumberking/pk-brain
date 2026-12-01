// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh_transition.mp3",
  "at": 1.307,
  "from": 0.0,
  "vol": 0.1176,
  "dur": 0.9,
  "why": "full-screen cut from his face to the browser with the site",
  "note": "event 2.07s voice peak -8.0 dBFS (+-0.5 s), sfx peak -> -24.5 dBFS (-15.1 dB) | master check (limiter on the hook) put it 11.9 dB under: -3.5 dB (vol 0.1759 -> 0.1176)"
 },
 {
  "file": "wrong_buzzer.mp3",
  "at": 4.49,
  "from": 0.0,
  "vol": 0.1531,
  "why": "the site is gone: 'This site can't be reached'",
  "note": "event 5.18s voice peak -11.3 dBFS (+-0.5 s), sfx peak -> -27.8 dBFS (-16.3 dB)"
 },
 {
  "file": "typing_keys.mp3",
  "at": 9.234,
  "from": 0.164,
  "vol": 0.0536,
  "dur": 0.6,
  "why": "the domain is typed into the lookup on 'Look up'",
  "note": "event 9.45s voice peak -9.4 dBFS (+-0.5 s), sfx peak -> -25.9 dBFS (-25.4 dB)"
 },
 {
  "file": "pop_text.mp3",
  "at": 12.04,
  "from": 0.0,
  "vol": 0.0415,
  "why": "the registrant fills in: Your Agency LLC ('their name')",
  "note": "event 12.07s voice peak -14.9 dBFS (+-0.5 s), sfx peak -> -31.4 dBFS (-27.6 dB)"
 },
 {
  "file": "click_ui.mp3",
  "at": 23.036,
  "from": 0.0,
  "vol": 0.0247,
  "why": "the red 'You - No access' rows land ('not'): locked out",
  "note": "event 23.05s voice peak -14.5 dBFS (+-0.5 s), sfx peak -> -31.5 dBFS (-32.1 dB)"
 },
 {
  "file": "boom_reveal_mid.mp3",
  "at": 27.34,
  "from": 0.0,
  "vol": 0.0132,
  "dur": 1.2,
  "why": "'24' lands (the key number); boom with a mid-range layer so a phone speaker plays it",
  "note": "event 27.40s voice peak -19.0 dBFS (+-0.5 s), sfx peak -> -35.5 dBFS (-37.6 dB)"
 },
 {
  "file": "notify_message.mp3",
  "at": 30.164,
  "from": 0.0,
  "vol": 0.0544,
  "why": "the checklist DM arrives ('I'll send you')",
  "note": "event 30.22s voice peak -14.2 dBFS (+-0.5 s), sfx peak -> -30.7 dBFS (-25.3 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0345, "dur": 35.633, "env": [[0.0, 0.0], [11.164, 0.0], [11.284, 4.0], [11.397, 4.0], [11.517, 0.0]], "why": "royalty-free bed, speech RMS 17 dB under the voice, +4 dB in pauses"}] as const;
