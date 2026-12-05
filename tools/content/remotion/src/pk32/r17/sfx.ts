// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh.mp3",
  "at": 2.937,
  "from": 0.0,
  "vol": 0.3365,
  "dur": 0.9,
  "why": "the article card grows into the full page (frame -> UI morph, chapter change)",
  "note": "event 3.81s voice peak -10.1 dBFS (+-0.5 s), sfx peak -> -21.1 dBFS (-11.5 dB)"
 },
 {
  "file": "ring.mp3",
  "at": 8.263,
  "from": 0.0,
  "vol": 0.1006,
  "dur": 4.98,
  "why": "the LSA call rings and nobody picks up (the object's own sound)",
  "note": "event 8.29s voice peak -16.1 dBFS (+-0.5 s), sfx peak -> -27.1 dBFS (-17.5 dB)"
 },
 {
  "file": "kaching.mp3",
  "at": 13.313,
  "from": 0.0,
  "vol": 0.0378,
  "dur": 1.3,
  "why": "0:20 passes: the missed call is charged as a lead (money)",
  "note": "event 13.68s voice peak -20.2 dBFS (+-0.5 s), sfx peak -> -30.2 dBFS (-24.8 dB)"
 },
 {
  "file": "ring.mp3",
  "at": 18.663,
  "from": 0.0,
  "vol": 0.2795,
  "dur": 0.98,
  "why": "the call rings again; it stops when somebody picks up",
  "note": "event 18.69s voice peak -10.5 dBFS (+-0.5 s), sfx peak -> -21.5 dBFS (-11.9 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1309, "dur": 28.867, "env": [[0.0, 0.0], [18.1, 0.0], [18.18, -14.0], [18.6, -14.0], [18.66, 0.0]], "why": "royalty-free bed, speech RMS 14 dB under the voice (full band), +3 dB in pauses >= 0.3 s; music EQ highpass=f=90; bed drops out 18.18-18.6 under the question, back on the fix (PsF drop-out)"}] as const;
