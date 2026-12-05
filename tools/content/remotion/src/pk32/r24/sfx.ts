// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "shutter.mp3",
  "at": 0.0,
  "from": 0.0,
  "vol": 0.143,
  "why": "the two real head-title captures land above his head (screenshot = shutter)",
  "note": "event 0.12s voice peak -12.7 dBFS (+-0.5 s), sfx peak -> -22.7 dBFS (-16.9 dB)"
 },
 {
  "file": "swoosh.mp3",
  "at": 9.38,
  "from": 0.0,
  "vol": 0.0791,
  "why": "the camera whips from A's head title to B's",
  "note": "event 9.64s voice peak -13.6 dBFS (+-0.5 s), sfx peak -> -23.6 dBFS (-22.0 dB)"
 },
 {
  "file": "ding.mp3",
  "at": 15.72,
  "from": 0.0,
  "vol": 0.1102,
  "dur": 1.0,
  "why": "the answer: B wins (A falls away)",
  "note": "event 15.75s voice peak -10.9 dBFS (+-0.5 s), sfx peak -> -20.9 dBFS (-19.2 dB)"
 },
 {
  "file": "pop.mp3",
  "at": 27.17,
  "from": 0.0,
  "vol": 0.1276,
  "why": "the comment word TITLE lands",
  "note": "event 27.20s voice peak -10.2 dBFS (+-0.5 s), sfx peak -> -21.7 dBFS (-17.9 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0870, "dur": 29.0, "env": [[0.0, 0.0], [2.542, 0.0], [2.662, 2.0], [2.822, 2.0], [2.942, 0.0], [3.543, 0.0], [3.663, 2.0], [3.763, 2.0], [3.883, 0.0], [4.764, 0.0], [4.884, 2.0], [5.024, 2.0], [5.144, 0.0], [12.569, 0.0], [12.689, 2.0], [12.949, 2.0], [13.069, 0.0], [15.17, 0.0], [15.3, -18.0], [15.7, -18.0], [15.74, 0.0], [15.82, 0.0], [24.617, 0.0], [24.737, 2.0], [24.817, 2.0], [24.937, 0.0]], "why": "royalty-free bed, speech RMS 16 dB under the voice (300-4000 Hz band), +2 dB in pauses >= 0.3 s; bed drops out 15.6-16.1 s and returns on the answer \"B\""}] as const;
