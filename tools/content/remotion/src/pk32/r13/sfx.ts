// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "vibrate_a.wav",
  "at": 0.81,
  "from": 0.35,
  "vol": 0.5239,
  "why": "the phone buzzes as the Missed Call banner drops in on 'missed a call'",
  "note": "event 1.00s voice peak -12.7 dBFS (+-0.5 s), sfx peak -> -28.7 dBFS (-5.6 dB)"
 },
 {
  "file": "typing_a.wav",
  "at": 3.96,
  "from": 0.5,
  "vol": 0.2714,
  "why": "thumb typing as the text is typed live (only here: the typing IS the point)",
  "note": "event 4.50s voice peak -9.6 dBFS (+-0.5 s), sfx peak -> -29.6 dBFS (-11.3 dB)"
 },
 {
  "file": "msg_sent_a.wav",
  "at": 10.6,
  "from": 0.0,
  "vol": 0.0611,
  "why": "the text is sent (send swoosh)",
  "note": "event 10.86s voice peak -14.7 dBFS (+-0.5 s), sfx peak -> -30.7 dBFS (-24.3 dB)"
 },
 {
  "file": "msg_received.mp3",
  "at": 20.52,
  "from": 0.0,
  "vol": 0.0252,
  "dur": 1.0,
  "why": "the homeowner's reply lands",
  "note": "event 20.53s voice peak -16.2 dBFS (+-0.5 s), sfx peak -> -32.2 dBFS (-32.0 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.0975, "dur": 28.267, "env": [[0.0, 0.0], [16.744, 0.0], [16.864, 3.0], [17.044, 3.0], [17.164, 0.0], [19.205, 0.0], [19.325, 3.0], [19.465, 3.0], [19.585, 0.0], [20.040000000000003, 0.0], [20.1, -9.0], [20.49, -9.0], [20.52, 0.0]], "why": "royalty-free bed, speech RMS 13 dB under the voice (full band; vol raised 16 -> 13 dB under so the bed is clearly heard), +3 dB in pauses >= 0.3 s; music EQ highpass=f=120; -9 dB drop-out 20.10-20.52 before the reply lands"}] as const;
