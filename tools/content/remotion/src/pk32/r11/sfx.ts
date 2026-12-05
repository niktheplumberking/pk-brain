// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh.mp3",
  "at": 9.04,
  "from": 0.0,
  "vol": 0.169,
  "why": "full-screen cut into the design canvas (chapter change: pitching -> designing)",
  "note": "event 9.80s voice peak -11.9 dBFS (+-0.5 s), sfx peak -> -21.9 dBFS (-12.5 dB)"
 },
 {
  "file": "click.mp3",
  "at": 13.59,
  "from": 0.0,
  "vol": 0.0295,
  "why": "the cursor clicks and selects HIS NUMBER on the header",
  "note": "event 13.60s voice peak -20.0 dBFS (+-0.5 s), sfx peak -> -30.0 dBFS (-30.6 dB)"
 },
 {
  "file": "ding.mp3",
  "at": 21.47,
  "from": 0.0,
  "vol": 0.0542,
  "dur": 1.1,
  "why": "1 CALL = YES. lands on 'yes'",
  "note": "event 21.50s voice peak -17.0 dBFS (+-0.5 s), sfx peak -> -27.0 dBFS (-25.3 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0485, "dur": 30.067, "env": [[0.0, 4.0], [0.92, 4.0], [1.04, 0.0], [15.86, 0.0], [15.98, -20.0], [16.44, -20.0], [16.52, 0.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +2 dB in pauses >= 0.3 s; music EQ highpass=f=90; +4 dB under the silent slide-in; bed drops out 15.9-16.5 s (after \"taught me.\") and returns on \"The design\""}] as const;
