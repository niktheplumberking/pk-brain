// generated: SFX by tools/content/edit/sfx_level.py (peak ~16.5 dB under the voice peak +-0.5 s, Nick 1 Dec: 14-20 dB band);
// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)
export const SFX = [
 {
  "file": "boom_reveal.mp3",
  "at": 2.17,
  "from": 0.0,
  "vol": 0.0323,
  "dur": 0.79,
  "why": "the giant $130 lands behind his head (hook number)",
  "note": "event 2.30s voice peak -18.8 dBFS (+-0.5 s), sfx peak -> -28.8 dBFS (-29.8 dB)"
 },
 {
  "file": "whoosh_transition.mp3",
  "at": 6.25,
  "from": 0.59,
  "vol": 0.1326,
  "dur": 1.0,
  "why": "white flash into the math canvas (chapter change 1); v3 starts after 'single phone call'",
  "note": "event 6.42s voice peak -17.0 dBFS (+-0.5 s), sfx peak -> -27.0 dBFS (-17.5 dB)"
 },
 {
  "file": "click_ui.mp3",
  "at": 8.45,
  "from": 0.0,
  "vol": 0.0651,
  "why": "the cursor clicks the plumbing ad on 'click'",
  "note": "event 8.46s voice peak -13.1 dBFS (+-0.5 s), sfx peak -> -23.1 dBFS (-23.7 dB)"
 },
 {
  "file": "cash_register.mp3",
  "at": 15.92,
  "from": 0.0,
  "vol": 0.1092,
  "why": "'~$130 per lead' lands (the money moment)",
  "note": "event 16.30s voice peak -15.6 dBFS (+-0.5 s), sfx peak -> -25.6 dBFS (-19.2 dB)"
 },
 {
  "file": "wrong_buzzer.mp3",
  "at": 19.89,
  "from": 0.0,
  "vol": 0.146,
  "dur": 0.75,
  "why": "'booked job' gets struck out on 'booked': a lead is not a job",
  "note": "event 20.58s voice peak -18.2 dBFS (+-0.5 s), sfx peak -> -28.2 dBFS (-16.7 dB)"
 },
 {
  "file": "notify_message.mp3",
  "at": 28.06,
  "from": 0.0,
  "vol": 0.1213,
  "why": "the first incoming call pops by the Maps pin on 'continue'",
  "note": "event 28.12s voice peak -13.7 dBFS (+-0.5 s), sfx peak -> -23.7 dBFS (-18.3 dB)"
 }
] as const;
export const MUSIC = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": 0.1933, "dur": 34.367, "env": [[0.0, 0.0], [10.279, 0.0], [10.399, 3.0], [10.539, 3.0], [10.659, 0.0], [15.8, 0.0], [15.92, -3.0], [16.95, -3.0], [17.15, 0.0], [26.716, 0.0], [26.836, 3.0], [27.096, 3.0], [27.216, 0.0]], "why": "royalty-free bed, speech RMS 16 dB under the voice (300-4000 Hz band), +3 dB in pauses >= 0.35 s; v3: -3 dB under the cash register (15.92-16.95) so it reads on a phone; music EQ highpass=f=120,equalizer=f=1000:t=q:w=1:g=4"}] as const;
