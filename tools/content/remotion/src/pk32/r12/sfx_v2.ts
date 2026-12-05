// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "shutter.mp3",
  "at": 4.6,
  "from": 0.0,
  "vol": 0.1247,
  "why": "",
  "note": "event 4.72s voice peak -13.9 dBFS (+-0.5 s), sfx peak -> -23.9 dBFS (-18.1 dB)"
 },
 {
  "file": "whoosh.mp3",
  "at": 27.69,
  "from": 0.0,
  "vol": 0.1919,
  "dur": 1.0,
  "why": "",
  "note": "event 28.45s voice peak -13.7 dBFS (+-0.5 s), sfx peak -> -23.7 dBFS (-14.3 dB)"
 },
 {
  "file": "cash.mp3",
  "at": 36.5,
  "from": 0.0,
  "vol": 0.0743,
  "why": "",
  "note": "event 36.88s voice peak -20.4 dBFS (+-0.5 s), sfx peak -> -28.9 dBFS (-22.6 dB)"
 },
 {
  "file": "sparkle.mp3",
  "at": 38.57,
  "from": 0.0,
  "vol": 0.2964,
  "dur": 1.6,
  "why": "",
  "note": "event 38.82s voice peak -14.5 dBFS (+-0.5 s), sfx peak -> -24.5 dBFS (-10.6 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed_v2.flac", "at": 0, "from": 0, "vol": 0.0684, "dur": 44.8, "env": [[0.0, 0.0], [5.883, 0.0], [6.003, 3.0], [6.103, 3.0], [6.223, 0.0], [7.323, 0.0], [7.443, 3.0], [7.523, 3.0], [7.643, 0.0], [11.065, 0.0], [11.185, 3.0], [11.245, 3.0], [11.365, 0.0], [35.476, 0.0], [35.596, 3.0], [35.656, 3.0], [35.776, 0.0], [36.3, 0.0], [36.36, -9.0], [36.8, -9.0], [36.86, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (full band), +3 dB in pauses >= 0.3 s; music EQ highpass=f=120; -9 dB drop-out 36.36-36.80 so the $31,200 lands as the bed comes back"}] as const;
