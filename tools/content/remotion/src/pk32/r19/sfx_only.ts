// v2 (5 Dec 2026): levels set for the 8-12 dB-under-the-voice-peak rule (reviewer: whoosh +7, shutter +4 fuller, chime +6 vs v1)
export const SFX = [
 { "file": "whoosh_soft.mp3", "at": 7.35, "from": 0.0, "vol": 0.2007, "dur": 1.3, "why": "the camera pans from the Google listing down to the review cards" },
 { "file": "shutter.mp3", "at": 16.87, "from": 0.7, "vol": 0.0504, "dur": 0.7, "why": "the review's real photos pop on 'photo' (shutter = photo)" },
 { "file": "chime.mp3", "at": 26.61, "from": 0.0, "vol": 0.0291, "why": "the last review card lands on Paul's homepage" }
] as const;
