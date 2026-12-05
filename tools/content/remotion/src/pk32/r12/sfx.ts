// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "shutter.mp3",
  "at": 4.6,
  "from": 0.0,
  "vol": 0.0222,
  "why": "",
  "note": "event 4.72s voice peak -28.9 dBFS (+-0.5 s), sfx peak -> -38.9 dBFS (-33.1 dB)"
 },
 {
  "file": "whoosh.mp3",
  "at": 28.1,
  "from": 0.0,
  "vol": 0.1919,
  "dur": 1.0,
  "why": "",
  "note": "event 28.86s voice peak -13.7 dBFS (+-0.5 s), sfx peak -> -23.7 dBFS (-14.3 dB)"
 },
 {
  "file": "cash.mp3",
  "at": 37.22,
  "from": 0.0,
  "vol": 0.0436,
  "why": "",
  "note": "event 37.60s voice peak -23.6 dBFS (+-0.5 s), sfx peak -> -33.6 dBFS (-27.2 dB)"
 },
 {
  "file": "sparkle.mp3",
  "at": 39.07,
  "from": 0.0,
  "vol": 0.2964,
  "dur": 1.6,
  "why": "",
  "note": "event 39.32s voice peak -14.5 dBFS (+-0.5 s), sfx peak -> -24.5 dBFS (-10.6 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0669, "dur": 45.3, "env": [[0.0, 0.0], [5.883, 0.0], [6.003, 3.0], [6.103, 3.0], [6.223, 0.0], [7.323, 0.0], [7.443, 3.0], [7.523, 3.0], [7.643, 0.0], [11.065, 0.0], [11.185, 3.0], [11.245, 3.0], [11.365, 0.0], [22.01, 0.0], [22.13, 3.0], [22.45, 3.0], [22.57, 0.0], [30.694, 0.0], [30.814, 3.0], [30.914, 3.0], [31.034, 0.0], [35.976, 0.0], [36.096, 3.0], [36.156, 3.0], [36.276, 0.0], [37.0, 0.0], [37.06, -9.0], [37.52, -9.0], [37.58, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (full band), +3 dB in pauses >= 0.3 s; music EQ highpass=f=120; -9 dB drop-out 37.06-37.52 so the $31,200 lands into the bed coming back"}] as const;
