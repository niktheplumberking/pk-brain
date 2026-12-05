// SFX rows copied from sfx_only.ts (levels: 8-12 dB under the voice peak per channel, checked with sfx_check31.py --master on the final file);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh_soft.mp3",
  "at": 7.17,
  "from": 0.0,
  "vol": 0.2007,
  "dur": 1.3,
  "why": "the camera pans from the listing down to the review cards"
 },
 {
  "file": "shutter.mp3",
  "at": 16.71,
  "from": 0.7,
  "vol": 0.0635,
  "dur": 0.7,
  "why": "the review's real photos pop on 'photo' (shutter = photo)"
 },
 {
  "file": "chime.mp3",
  "at": 26.08,
  "from": 0.0,
  "vol": 0.0461,
  "why": "the three reviews land in the homepage's reviews section"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1118, "dur": 27.5, "env": [[0.0, 0.0], [2.862, 0.0], [2.982, 3.0], [3.102, 3.0], [3.222, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.3 s"}] as const;
