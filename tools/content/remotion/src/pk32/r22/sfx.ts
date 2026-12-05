// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "boom_reveal.mp3",
  "at": 2.27,
  "from": 0.0,
  "vol": 0.0153,
  "dur": 1.6,
  "why": "the giant $130 lands behind his head (hook number)",
  "note": "event 2.40s voice peak -18.8 dBFS (+-0.5 s), sfx peak -> -35.3 dBFS (-36.3 dB)"
 },
 {
  "file": "whoosh_transition.mp3",
  "at": 5.94,
  "from": 0.0,
  "vol": 0.0935,
  "dur": 1.2,
  "why": "white flash into the math canvas (chapter change 1)",
  "note": "event 6.70s voice peak -14.0 dBFS (+-0.5 s), sfx peak -> -30.0 dBFS (-20.6 dB)"
 },
 {
  "file": "click_ui.mp3",
  "at": 8.61,
  "from": 0.0,
  "vol": 0.0326,
  "why": "the cursor clicks the plumbing ad on 'click'",
  "note": "event 8.62s voice peak -13.1 dBFS (+-0.5 s), sfx peak -> -29.1 dBFS (-29.7 dB)"
 },
 {
  "file": "cash_register.mp3",
  "at": 16.82,
  "from": 0.0,
  "vol": 0.0547,
  "why": "'~$130 per lead' lands (the money moment)",
  "note": "event 17.20s voice peak -15.6 dBFS (+-0.5 s), sfx peak -> -31.6 dBFS (-25.2 dB)"
 },
 {
  "file": "wrong_buzzer.mp3",
  "at": 20.76,
  "from": 0.0,
  "vol": 0.0643,
  "dur": 0.75,
  "why": "'booked job' gets struck out: a lead is not a job",
  "note": "event 21.45s voice peak -18.4 dBFS (+-0.5 s), sfx peak -> -35.4 dBFS (-23.8 dB)"
 },
 {
  "file": "notify_message.mp3",
  "at": 29.34,
  "from": 0.0,
  "vol": 0.0608,
  "why": "the first incoming call pops by the Maps pin",
  "note": "event 29.40s voice peak -13.7 dBFS (+-0.5 s), sfx peak -> -29.7 dBFS (-24.3 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1929, "dur": 35.6, "env": [[0.0, 0.0], [10.446, 0.0], [10.566, 3.0], [10.706, 3.0], [10.826, 0.0], [14.028, 0.0], [14.148, 3.0], [14.428, 3.0], [14.548, 0.0], [16.249, 0.0], [16.369, 3.0], [16.74, 3.0], [16.86, 0.0], [27.816, 0.0], [27.936, 3.0], [28.396, 3.0], [28.516, 0.0], [33.139, 0.0], [33.259, 3.0], [33.459, 3.0], [33.579, 0.0]], "why": "royalty-free bed, speech RMS 16 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.35 s; music EQ highpass=f=120,equalizer=f=1000:t=q:w=1:g=4"}] as const;
