// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh.mp3",
  "at": 9.01,
  "from": 0.0,
  "vol": 0.0591,
  "why": "full-screen cut from his face to the real homepage section (the one special transition)",
  "note": "event 9.77s voice peak -24.0 dBFS (+-0.5 s), sfx peak -> -34.0 dBFS (-24.6 dB)"
 },
 {
  "file": "notify.mp3",
  "at": 22.39,
  "from": 0.0,
  "vol": 0.0625,
  "dur": 0.95,
  "why": "on 'calls': a phone ping = calls coming in",
  "note": "event 22.45s voice peak -19.5 dBFS (+-0.5 s), sfx peak -> -29.5 dBFS (-24.1 dB)"
 },
 {
  "file": "pop.mp3",
  "at": 25.91,
  "from": 0.0,
  "vol": 0.0996,
  "why": "FOLLOW lands in pink on 'make sure'",
  "note": "event 25.94s voice peak -13.8 dBFS (+-0.5 s), sfx peak -> -23.8 dBFS (-20.0 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0914, "dur": 27.667, "env": [[0.0, 0.0], [9.567, 0.0], [9.687, 2.0], [9.807, 2.0], [9.927, 0.0], [27.26, 0.0], [27.38, 2.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +2 dB in pauses >= 0.35 s; music EQ highpass=f=120"}] as const;
