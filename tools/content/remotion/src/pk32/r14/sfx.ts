// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh.mp3",
  "at": 3.56,
  "from": 0.817,
  "vol": 0.0793,
  "dur": 0.35,
  "why": "white flash into the FTC clipping (the one chapter change)",
  "note": "event 3.63s voice peak -15.1 dBFS (+-0.5 s), sfx peak -> -25.1 dBFS (-21.2 dB)"
 },
 {
  "file": "coin.mp3",
  "at": 10.93,
  "from": 0.0,
  "vol": 0.0206,
  "dur": 1.6,
  "why": "a single coin spins on the table as $30 is written on the cheque",
  "note": "event 11.12s voice peak -21.4 dBFS (+-0.5 s), sfx peak -> -31.4 dBFS (-33.7 dB)"
 },
 {
  "file": "ring_a.wav",
  "at": 14.05,
  "from": 0.0,
  "vol": 0.2609,
  "dur": 1.4,
  "why": "the 4 phones ring as the one lead splits to 4 plumbers",
  "note": "event 15.20s voice peak -17.8 dBFS (+-0.5 s), sfx peak -> -27.8 dBFS (-11.7 dB)"
 },
 {
  "file": "hangup.mp3",
  "at": 22.76,
  "from": 0.0,
  "vol": 0.0615,
  "dur": 1.3,
  "why": "the other 3 lines hang up on 'Nobody sells that call'",
  "note": "event 22.96s voice peak -21.7 dBFS (+-0.5 s), sfx peak -> -31.7 dBFS (-24.2 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.2432, "dur": 34.467, "env": [[0.0, 0.0]], "why": "royalty-free bed, speech RMS 17 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.35 s; music EQ highpass=f=90"}] as const;
