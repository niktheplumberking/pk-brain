// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "whoosh_soft.mp3",
  "at": 6.817,
  "from": 0.0,
  "vol": 0.0896,
  "dur": 1.3,
  "why": "white flash into the dark review stack (chapter change)",
  "note": "event 7.67s voice peak -12.4 dBFS (+-0.5 s), sfx peak -> -28.9 dBFS (-20.9 dB)"
 },
 {
  "file": "shutter.mp3",
  "at": 17.04,
  "from": 0.6,
  "vol": 0.06,
  "dur": 0.5,
  "why": "the review's photo pops in on 'photo' (camera shutter = the photo)",
  "note": "event 17.30s voice peak -8.6 dBFS (+-0.5 s), sfx peak -> -25.1 dBFS (-17.8 dB)"
 },
 {
  "file": "chime.mp3",
  "at": 26.679,
  "from": 0.0,
  "vol": 0.0259,
  "why": "the review cards land on the homepage",
  "note": "event 26.91s voice peak -13.1 dBFS (+-0.5 s), sfx peak -> -29.6 dBFS (-31.7 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1118, "dur": 28.2, "env": [[0.0, 0.0], [2.862, 0.0], [2.982, 3.0], [3.102, 3.0], [3.222, 0.0], [12.409, 0.0], [12.529, 3.0], [12.769, 3.0], [12.889, 0.0], [16.92, 0.0], [16.98, -12.0], [17.28, -12.0], [17.31, 0.0], [26.05, 0.0], [26.11, -12.0], [26.4, -12.0], [26.43, 0.0], [27.78, 0.0], [27.9, 3.0]], "why": "royalty-free bed, speech RMS 15 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.3 s; -12 dB drop-outs 16.98-17.28 (before the photo lands) and 26.11-26.40 (before the cards fly onto the homepage), PsF-style"}] as const;
