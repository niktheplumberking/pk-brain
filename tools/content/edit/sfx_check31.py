#!/usr/bin/env python3
"""sfx_check31.py <voice.wav> <sfx_dir> <r_sfx.ts> [WIN=0.5]
Rebuilds the sfx track exactly as SfxTrack plays it (at, from, vol, dur with the 4-frame fade) and checks each effect against
the voice within +-WIN s of the effect's own peak (review 30 Nov): peak 8-12 dB under the voice peak, and effect RMS under the
voice RMS over the same window. Where the voice is silent within +-WIN (peak < -45 dBFS) only the +-1 s peak rule is shown.
Also reports overlaps (> 0.05 s above -50 dBFS). Prints FAIL lines and a summary."""
import sys, json, subprocess, numpy as np
SR, FPS = 48000, 30
def rd(p):
    raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
def db(x): return 20*np.log10(max(float(np.max(np.abs(x))) if len(x) else 0, 1e-9))
def rms(x): return 10*np.log10(float(np.mean(np.square(x))) + 1e-12) if len(x) else -120
voice, sdir, ts = sys.argv[1:4]; WIN = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
v = rd(voice); txt = open(ts).read(); rows = json.loads(txt[txt.index('['):txt.rindex(']')+1])
spans = []; fails = 0
for r in rows:
    a = rd(f"{sdir}/{r['file']}")[int(round(r.get('from', 0)*FPS))*SR//FPS:]
    n = int(round(r['dur']*FPS)) if r.get('dur') else None
    if n:
        a = a[:n*SR//FPS].copy(); k = 4*SR//FPS; a[-k:] *= np.linspace(1, 0, min(k, len(a)))[-len(a[-k:]):]
    a = a*r['vol']; s = int(round(r['at']*FPS))*SR//FPS
    tr = np.zeros(len(v) + SR*5); tr[s:s+len(a)] += a
    t = (s + int(np.argmax(np.abs(a))))/SR
    w0, w1 = int(max(0, t-WIN)*SR), int((t+WIN)*SR)
    vw, sw = v[w0:w1], tr[w0:w1]
    nz = np.where(np.abs(a) > 10**(-50/20))[0]; spans.append((s/SR+nz[0]/SR, s/SR+nz[-1]/SR, r['file']))
    if db(vw) > -45:
        under = db(vw) - db(sw); rv, rs = rms(vw), rms(sw)
        bad = not (8 <= under <= 12.5) or rs >= rv
        print(f"{'FAIL' if bad else 'ok  '} {t:6.2f} {r['file']:18s} peak {under:5.1f} dB under voice (+-{WIN}s) | RMS sfx {rs:6.1f} vs voice {rv:6.1f}")
    else:
        v1 = v[int(max(0, t-1)*SR):int((t+1)*SR)]; under = db(v1) - db(sw); bad = not (8 <= under <= 12.5)
        print(f"{'FAIL' if bad else 'ok  '} {t:6.2f} {r['file']:18s} peak {under:5.1f} dB under voice (+-1s; silent within +-{WIN}s)")
    fails += bad
spans.sort()
for i in range(len(spans)-1):
    if spans[i][1] > spans[i+1][0] + 0.05: print("FAIL overlap", spans[i], spans[i+1]); fails += 1
print(f"effects {len(rows)} fails {fails}")
