// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "vibrate_a.wav",
  "at": 0.81,
  "from": 0.35,
  "vol": 0.9316,
  "why": "the phone buzzes as the Missed Call banner drops in on 'missed a call'",
  "note": "event 1.00s voice peak -12.7 dBFS (+-0.5 s), sfx peak -> -23.7 dBFS (-0.6 dB)"
 },
 {
  "file": "typing_a.wav",
  "at": 3.882,
  "from": 0.5,
  "vol": 0.7649,
  "why": "thumb typing as the text is typed live",
  "note": "event 4.42s voice peak -9.6 dBFS (+-0.5 s), sfx peak -> -20.6 dBFS (-2.3 dB)"
 },
 {
  "file": "msg_sent_a.wav",
  "at": 10.565,
  "from": 0.0,
  "vol": 0.1158,
  "why": "the text is sent (send swoosh)",
  "note": "event 10.82s voice peak -14.2 dBFS (+-0.5 s), sfx peak -> -25.2 dBFS (-18.7 dB)"
 },
 {
  "file": "msg_received.mp3",
  "at": 20.08,
  "from": 0.0,
  "vol": 0.0447,
  "dur": 1.0,
  "why": "the homeowner's reply lands",
  "note": "event 20.09s voice peak -16.2 dBFS (+-0.5 s), sfx peak -> -27.2 dBFS (-27.0 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.097, "dur": 27.833, "env": [[0.0, 0.0], [19.610000000000003, 0.0], [19.67, -9.0], [20.049999999999997, -9.0], [20.08, 0.0]], "why": "royalty-free bed, speech RMS 13 dB under the voice (full band), +3 dB in pauses >= 0.3 s; music EQ highpass=f=120; -9 dB drop-out before the reply lands"}] as const;
