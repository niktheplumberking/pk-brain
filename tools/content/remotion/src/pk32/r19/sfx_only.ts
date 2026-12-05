// v4 (5 Dec 2026): each effect 8-12 dB under the voice peak on BOTH channels (tools/content/edit/sfx_check31.py --master on the final file)
export const SFX = [
 { "file": "whoosh_soft.mp3", "at": 7.17, "from": 0.0, "vol": 0.2007, "dur": 1.3, "why": "the camera pans from the listing down to the review cards" },
 { "file": "shutter.mp3", "at": 16.71, "from": 0.7, "vol": 0.0635, "dur": 0.7, "why": "the review's real photos pop on 'photo' (shutter = photo)" },
 { "file": "chime.mp3", "at": 26.08, "from": 0.0, "vol": 0.0517, "why": "the three reviews land in the homepage's reviews section" }
] as const;
