// generated: SFX by tools/content/edit/sfx_level.py (peak 10 dB under the voice peak +-0.5 s, reviewer 5 Dec: 8-12 dB);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "shutter.mp3",
  "at": 0.2,
  "from": 0.0,
  "vol": 0.143,
  "why": "the two real homepage captures land above his head (screenshot = shutter)",
  "note": "event 0.32s voice peak -12.7 dBFS (+-0.5 s), sfx peak -> -22.7 dBFS (-16.9 dB)"
 },
 {
  "file": "swoosh.mp3",
  "at": 9.78,
  "from": 0.0,
  "vol": 0.0791,
  "why": "the camera whips from A's head title to B's",
  "note": "event 10.04s voice peak -13.6 dBFS (+-0.5 s), sfx peak -> -23.6 dBFS (-22.0 dB)"
 },
 {
  "file": "ding.mp3",
  "at": 16.12,
  "from": 0.0,
  "vol": 0.1102,
  "dur": 1.0,
  "why": "the answer: B wins (A falls away)",
  "note": "event 16.15s voice peak -10.9 dBFS (+-0.5 s), sfx peak -> -20.9 dBFS (-19.2 dB)"
 },
 {
  "file": "pop.mp3",
  "at": 27.57,
  "from": 0.0,
  "vol": 0.1204,
  "why": "the comment word TITLE lands",
  "note": "event 27.60s voice peak -10.2 dBFS (+-0.5 s), sfx peak -> -20.2 dBFS (-16.4 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1040, "dur": 29.4, "env": [[0.0, 2.0], [0.38, 2.0], [0.5, 0.0], [2.942, 0.0], [3.062, 2.0], [3.222, 2.0], [3.342, 0.0], [3.943, 0.0], [4.063, 2.0], [4.163, 2.0], [4.283, 0.0], [5.164, 0.0], [5.284, 2.0], [5.424, 2.0], [5.544, 0.0], [12.969, 0.0], [13.089, 2.0], [13.349, 2.0], [13.469, 0.0], [15.57, 0.0], [15.7, -18.0], [16.1, -18.0], [16.14, 0.0], [16.22, 0.0], [17.872, 0.0], [17.992, 2.0], [18.052, 2.0], [18.172, 0.0], [25.017, 0.0], [25.137, 2.0], [25.217, 2.0], [25.337, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +2 dB in pauses >= 0.3 s; bed drops out 15.6-16.1 s and returns on the answer \"B\""}] as const;
