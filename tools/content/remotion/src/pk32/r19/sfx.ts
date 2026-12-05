// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh_soft.mp3",
  "at": 7.35,
  "from": 0.0,
  "vol": 0.2007,
  "dur": 1.3,
  "why": "the camera pans from the Google listing down to the review cards"
 },
 {
  "file": "shutter.mp3",
  "at": 16.87,
  "from": 0.7,
  "vol": 0.0504,
  "dur": 0.7,
  "why": "the review's real photos pop on 'photo' (shutter = photo)"
 },
 {
  "file": "chime.mp3",
  "at": 26.61,
  "from": 0.0,
  "vol": 0.0291,
  "why": "the last review card lands on Paul's homepage"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1118, "dur": 27.63, "env": [[0.0, 0.0], [2.862, 0.0], [2.982, 3.0], [3.102, 3.0], [3.222, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.3 s"}] as const;
