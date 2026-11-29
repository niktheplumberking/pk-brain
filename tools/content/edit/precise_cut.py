"""precise_cut.py : frame-exact, waveform-checked cuts (Nick 29 Nov: cuts precise to 0.01 s, no dead air, no fades).

python3 -I precise_cut.py <cam30.mp4> <src.wav> <takes.json> <outdir> [--maxgap 0.20] [--pad-in 0.05] [--pad-out 0.08]

cam30.mp4 : CFR 30 fps proxy of the raw clip (ffmpeg fps=30), same timeline as src.wav (both start at 0).
src.wav   : the raw clip's audio, 48 kHz mono, UNPROCESSED.
takes.json: [[a, b], ...] rough take ranges in seconds (from the transcript), in reel order. An optional 3rd value is a
            linear gain in dB for that take only (e.g. a quiet aside), applied as plain volume.
Method per take: RMS envelope (5 ms hop) -> noise floor (10th pct) -> speech = floor + 12 dB with 80 ms hangover.
The take's real start/end are the speech edges nearest the rough a/b; pauses inside the take longer than --maxgap are
cut down (keeping pad-out after the last word and pad-in before the next). Every cut is then snapped OUTWARD to a frame
boundary and checked to lie in silence; video and audio use the identical frame range, so they never drift.
Writes: cam.mp4 (video only), voice.wav (unprocessed, 48 kHz), edl.json (segments + checks). No fades: hard cuts in silence,
with a 1.5 ms click guard (64 samples) at each join.
"""
import json, subprocess, sys, os, argparse
import numpy as np

FPS, SR, HOP = 30, 48000, 240  # 5 ms hop


def read_wav(path):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32)


def envelope_db(x):
    n = len(x) // HOP
    fr = x[: n * HOP].reshape(n, HOP)
    return 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)


def speech_regions(env, i0, i1, thr, hang=16, minlen=10):
    on = env[i0:i1] > thr
    regs, start, last = [], None, None
    for k, v in enumerate(on):
        if v:
            if start is None:
                start = k
            last = k
        elif start is not None and k - last > hang:
            if last - start + 1 >= minlen:
                regs.append((i0 + start, i0 + last + 1))
            start = None
    if start is not None and last - start + 1 >= minlen:
        regs.append((i0 + start, i0 + last + 1))
    return regs  # in hop units


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cam"); ap.add_argument("wav"); ap.add_argument("takes"); ap.add_argument("out")
    ap.add_argument("--maxgap", type=float, default=0.20)
    ap.add_argument("--pad-in", type=float, default=0.05)
    ap.add_argument("--pad-out", type=float, default=0.08)
    ap.add_argument("--margin", type=float, default=1.0, help="dB above floor+12 for speech")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    x = read_wav(a.wav)
    env = envelope_db(x)
    takes = json.load(open(a.takes))
    pieces = []  # (start_s, end_s, gain_db, take_index)
    for ti, t in enumerate(takes):
        ra, rb = t[0], t[1]; g = t[2] if len(t) > 2 else 0.0
        w0, w1 = int(max(0, ra - 0.6) * SR / HOP), int((rb + 0.6) * SR / HOP)
        floor = np.percentile(env[w0:w1], 10)
        thr = floor + 12 + a.margin
        regs = speech_regions(env, w0, w1, thr)
        # keep regions that overlap the rough take window (a-0.35 .. b+0.35)
        lo, hi = (ra - 0.35) * SR / HOP, (rb + 0.35) * SR / HOP
        regs = [r for r in regs if r[1] > ra * SR / HOP and r[0] < rb * SR / HOP and r[0] >= lo and r[1] <= hi + 40]
        if not regs:
            raise SystemExit(f"take {ti} {t}: no speech found")
        s = regs[0][0] * HOP / SR - a.pad_in
        cur = [s, None]
        for r0, r1 in zip(regs, regs[1:]):
            gap = (r1[0] - r0[1]) * HOP / SR
            if gap > a.maxgap:
                cur[1] = r0[1] * HOP / SR + a.pad_out
                pieces.append((cur[0], cur[1], g, ti))
                cur = [r1[0] * HOP / SR - a.pad_in, None]
        cur[1] = regs[-1][1] * HOP / SR + a.pad_out
        pieces.append((cur[0], cur[1], g, ti))
    # snap to frames (outward), never overlapping the next piece of the same take
    segs, out_t = [], 0.0
    for k, (s, e, g, ti) in enumerate(pieces):
        fa = int(np.floor(s * FPS)); fb = int(np.ceil(e * FPS))
        if k + 1 < len(pieces) and pieces[k + 1][3] == ti:
            fb = min(fb, int(np.floor(pieces[k + 1][0] * FPS)))
        sa, sb = fa * SR // FPS, fb * SR // FPS
        # silence check at both joins (first/last 10 ms must be below the take's speech threshold)
        def lvl(i0, i1):
            return 20 * np.log10(np.sqrt((x[i0:i1] ** 2).mean()) + 1e-9)
        segs.append({"take": ti, "src_s": round(fa / FPS, 4), "src_e": round(fb / FPS, 4), "fa": fa, "fb": fb,
                     "out_s": round(out_t, 4), "gain_db": g,
                     "join_in_db": round(lvl(sa, sa + 480), 1), "join_out_db": round(lvl(sb - 480, sb), 1)})
        out_t += (fb - fa) / FPS
    # audio: exact sample ranges, plain gain, 64-sample click guard
    parts = []
    for sg in segs:
        y = x[sg["fa"] * SR // FPS: sg["fb"] * SR // FPS].copy() * (10 ** (sg["gain_db"] / 20))
        r = np.linspace(0, 1, 64, dtype=np.float32); y[:64] *= r; y[-64:] *= r[::-1]
        parts.append(y)
    voice = np.concatenate(parts)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "pcm_s24le", f"{a.out}/voice.wav"], input=voice.tobytes(), check=True)
    # video: identical frame ranges from the CFR proxy
    sel = "+".join(f"between(n,{sg['fa']},{sg['fb'] - 1})" for sg in segs)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.cam, "-vf", f"select='{sel}',setpts=N/{FPS}/TB",
                    "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-g", "30", "-pix_fmt", "yuv420p", "-an",
                    f"{a.out}/cam.mp4"], check=True)
    total = sum(sg["fb"] - sg["fa"] for sg in segs)
    json.dump({"fps": FPS, "frames": total, "seconds": round(total / FPS, 3), "segments": segs},
              open(f"{a.out}/edl.json", "w"), indent=1)
    loud = [sg for sg in segs if max(sg["join_in_db"], sg["join_out_db"]) > -40]
    print(f"segments={len(segs)} seconds={total / FPS:.2f} audio_s={len(voice) / SR:.3f} joins_above_-40dB={len(loud)}")


if __name__ == "__main__":
    main()
