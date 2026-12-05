// Effects (v3): levels set from Remotion audio stems (R17voice / R17sfx, exact mix gains, loudness.sh gain and limiter counted):
// each effect's peak sits 9-11 dB under the voice peak (+-0.5 s) on its louder channel, none closer than 8 dB on either channel
// (pka-video-edit / sfx-library rule for EFFECTS; the 12-20 dB band is for MUSIC only). Measured numbers: stems/levels.json + the v3 report.
// MUSIC by music_mix.py (bed RMS 14 dB under the voice speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh.mp3",
  "at": 2.937,
  "from": 0.0,
  "vol": 0.3289,
  "dur": 0.9,
  "why": "the article card grows into the full page (frame -> UI morph, chapter change)"
 },
 {
  "file": "ring.mp3",
  "at": 8.263,
  "from": 0.0,
  "vol": 0.1142,
  "dur": 4.98,
  "why": "the LSA call rings and nobody picks up (the object's own sound)"
 },
 {
  "file": "kaching.mp3",
  "at": 13.313,
  "from": 0.0,
  "vol": 0.0504,
  "dur": 1.3,
  "why": "0:20 passes: the missed call is charged as a lead (money)"
 },
 {
  "file": "ring.mp3",
  "at": 18.663,
  "from": 0.0,
  "vol": 0.2700,
  "dur": 0.98,
  "why": "the call rings again; it stops when somebody picks up"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1309, "dur": 28.867, "env": [[0.0, 0.0], [18.1, 0.0], [18.18, -14.0], [18.6, -14.0], [18.66, 0.0]], "why": "royalty-free bed, speech RMS 14 dB under the voice (full band), +3 dB in pauses >= 0.3 s; music EQ highpass=f=90; bed drops out 18.18-18.6 under the question, back on the fix (PsF drop-out)"}] as const;
