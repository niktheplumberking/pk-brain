"""render_edl.py : re-render cam.mp4 / voice.wav (/ scr.mp4) from an edl.json made by precise_cut.py, after a hand change.

python3 -I render_edl.py <cam30.mp4> <src.wav> <edl.json> <outdir> [--end-hold 0.6] [--scr scr30.mp4 --scr-offset 0.1]
--end-hold: extend the LAST segment by this many seconds (natural end: he holds the look after the last word).
Check the raw frames first: the hold must show him still (no reach for the camera, no turn away).
"""
import json, sys, os, argparse, subprocess
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import precise_cut as pc

ap = argparse.ArgumentParser()
ap.add_argument("cam"); ap.add_argument("wav"); ap.add_argument("edl"); ap.add_argument("out")
ap.add_argument("--end-hold", type=float, default=0.0)
ap.add_argument("--scr"); ap.add_argument("--scr-offset", type=float, default=0.0)
a = ap.parse_args()
FPS, SR = pc.FPS, pc.SR
os.makedirs(a.out, exist_ok=True)
d = json.load(open(a.edl)); segs = d["segments"]
segs[-1]["fb"] += int(round(a.end_hold * FPS)); segs[-1]["src_e"] = round(segs[-1]["fb"] / FPS, 4)
x = pc.read_wav(a.wav)
parts, t = [], 0.0
for sg in segs:
    sg["out_s"] = round(t, 4); t += (sg["fb"] - sg["fa"]) / FPS
    y = x[sg["fa"] * SR // FPS: sg["fb"] * SR // FPS].copy() * (10 ** (sg["gain_db"] / 20))
    r = np.linspace(0, 1, 64, dtype=np.float32); y[:64] *= r; y[-64:] *= r[::-1]
    parts.append(y)
v = np.concatenate(parts)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le",
                f"{a.out}/voice.wav"], input=v.tobytes(), check=True)
def vid(src, off, name, crf):
    sel = "+".join(f"between(n,{max(0, s['fa'] - off)},{max(0, s['fb'] - off) - 1})" for s in segs)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", f"select='{sel}',setpts=N/{FPS}/TB", "-c:v", "libx264",
                    "-preset", "fast", "-crf", str(crf), "-g", "30", "-pix_fmt", "yuv420p", "-an", f"{a.out}/{name}"], check=True)
vid(a.cam, 0, "cam.mp4", 12)
if a.scr:
    vid(a.scr, round(a.scr_offset * FPS), "scr.mp4", 14)
total = sum(s["fb"] - s["fa"] for s in segs)
d.update(frames=total, seconds=round(total / FPS, 3), segments=segs)
json.dump(d, open(f"{a.out}/edl.json", "w"), indent=1)
print(f"segments={len(segs)} seconds={total / FPS:.3f} audio_s={len(v) / SR:.3f}")
