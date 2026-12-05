// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "shutter.mp3",
  "at": 15.76,
  "from": 0.0,
  "vol": 0.1512,
  "why": "the real truck photo from his 1st Choice design lands on the page (photo = shutter)",
  "note": "event 16.24s voice peak -17.4 dBFS (+-0.5 s), sfx peak -> -27.4 dBFS (-16.4 dB)"
 },
 {
  "file": "typing.wav",
  "at": 20.25,
  "from": 0.0,
  "vol": 0.2747,
  "dur": 1.2,
  "why": "the real screen: he types the tech's line in Figma (typing on typing)",
  "note": "event 20.62s voice peak -17.3 dBFS (+-0.5 s), sfx peak -> -27.8 dBFS (-11.2 dB)"
 },
 {
  "file": "chime.mp3",
  "at": 28.49,
  "from": 0.0,
  "vol": 0.0615,
  "why": "the page is complete: 'a real reason to apply'",
  "note": "event 28.56s voice peak -15.8 dBFS (+-0.5 s), sfx peak -> -25.8 dBFS (-24.2 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0547, "dur": 30.4, "env": [[0.0, 0.0], [9.94, 0.0], [10.06, 2.0], [10.12, 2.0], [10.24, 0.0], [20.12, 0.0], [20.24, 2.0], [20.36, 2.0], [20.48, 0.0], [29.76, 0.0], [29.88, 2.0]], "why": "royalty-free bed, speech RMS 16 dB under the voice (300-4000 Hz band), +2 dB in pauses >= 0.3 s"}] as const;
