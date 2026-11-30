#!/usr/bin/env python3
"""sfx_check31.py <voice.wav> <sfx_dir> <r_sfx.ts> [WIN=0.5] [--master final_l.mp4]
Rebuilds the sfx track exactly as SfxTrack plays it (at, from, vol, dur with the 4-frame fade) and checks each effect against
the voice within +-WIN s of the effect's own peak (review 30 Nov): peak 8-12 dB under the voice peak, and effect RMS under the
voice RMS over the same window. Where the voice is silent within +-WIN (peak < -45 dBFS) only the +-1 s peak rule is shown.
Also reports overlaps (> 0.05 s above -50 dBFS). Prints FAIL lines and a summary.

PER CHANNEL (review 30 Nov, round 2): every effect is measured on L and R separately (a stereo-wide effect can be 9-10 dB
under in a mono sum but only 5-6 dB under on one side); BOTH channels must sit 8-12 dB under (the worse side is printed first). With --master, the levels are taken in
the final post-loudness master: the voice and sfx stems are rebuilt per channel, the master's gain is fitted per channel
(least squares, master = g * (voice + sfx)), and the voice peak in each window is capped by the master's own peak there, so
the limiter's gain reduction on the voice is counted; each effect's own level in the master is then fitted in its window
(master = a*voice + b*effect + c*other effects, per channel), so the reported level is what the master actually holds.
The fit error is printed so a bad fit (wrong file, offset) shows."""
import sys, json, subprocess, numpy as np
SR, FPS = 48000, 30
def fr(x): return int(np.floor(x*FPS + 0.5))   # JS Math.round on the same float (Python's round() rounds half to even)
# measured 30 Nov on the r3/r4/r5 masters (joint fit per effect): a STEREO sfx file plays about +3 dB per side in a Remotion
# render (fitted 1.38-1.56x), a MONO file at 0 dB on both sides. The rebuilt sfx stems apply this; the voice (mono) is 0 dB.
STEREO_GAIN = 2 ** 0.5
args = [a for a in sys.argv[1:]]
master = None
if '--master' in args:
    i = args.index('--master'); master = args[i+1]; del args[i:i+2]
def rd(p, ch=2, as_played=True):
    # read the file's own channels (no ffmpeg up/downmix: ffmpeg puts a mono file at -3 dB per side, while the browser that
    # renders Remotion plays a mono file at full level on both sides); a mono file is duplicated to L and R
    nat = int(subprocess.run(['ffprobe','-v','error','-select_streams','a:0','-show_entries','stream=channels','-of','csv=p=0',p],
                             capture_output=True, text=True).stdout.strip() or 1)
    k = min(nat, 2)
    raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-af',f'pan={"mono|c0=c0" if k == 1 else "stereo|c0=c0|c1=c1"}','-ar',str(SR),'-f','f32le','-'],
                         capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(float).reshape(-1, k)
    if ch == 1: return x.mean(1, keepdims=True)
    return np.repeat(x, 2, 1) if k == 1 else (x * STEREO_GAIN if as_played else x)
def db(x): return 20*np.log10(max(float(np.max(np.abs(x))) if len(x) else 0, 1e-9))
def rms(x): return 10*np.log10(float(np.mean(np.square(x))) + 1e-12) if len(x) else -120
voice, sdir, ts = args[:3]; WIN = float(args[3]) if len(args) > 3 else 0.5
v1 = rd(voice, 1)[:, 0]; v = np.stack([v1, v1], 1)          # a mono voice plays on both channels
txt = open(ts).read(); rows = json.loads(txt[txt.index('['):txt.rindex(']')+1])
N = len(v) + SR*5
stems = []
for r in rows:
    a = rd(f"{sdir}/{r['file']}", 2)[fr(r.get('from', 0))*SR//FPS:]
    n = fr(r['dur']) if r.get('dur') else None
    if n:
        a = a[:n*SR//FPS].copy(); k = min(4*SR//FPS, len(a)); a[-k:] *= np.linspace(1, 0, k)[:, None]
    a = a*r['vol']; s = fr(r['at'])*SR//FPS
    if r.get('env'):   # gain envelope [[reel time s, dB], ...] as ui31 EnvSfx plays it (linear in dB, held outside the points)
        e = np.array(r['env'], float); tt = (s + np.arange(len(a)))/SR
        a = a * (10 ** (np.interp(tt, e[:, 0], e[:, 1]) / 20))[:, None]
    tr = np.zeros((N, 2)); m = min(len(a), N-s); tr[s:s+m] += a[:m]
    stems.append((r, s, a, tr))
g = np.ones(2); M = None
if master:
    M = rd(master, 2, as_played=False)
    # the encoded master lags the stems by the AAC priming delay (a few ms): find it by cross-correlation and undo it
    seg = slice(SR*2, SR*12); x = M[seg, 0] + M[seg, 1]; y = v[seg, 0]; n2 = 1 << (len(x)*2).bit_length()
    cc = np.fft.irfft(np.fft.rfft(x, n2) * np.conj(np.fft.rfft(y, n2)), n2)
    lag = int(np.argmax(np.abs(np.concatenate([cc[-4800:], cc[:4801]])))) - 4800
    if lag > 0: M = M[lag:]
    elif lag < 0: M = np.vstack([np.zeros((-lag, 2)), M])
    print(f"master lag {lag} samples ({lag/SR*1000:.1f} ms) removed")
    L = min(len(M), len(v))
    pred = v[:L] + sum(st[3][:L] for st in stems); M = M[:L]
    for c in range(2):
        ok = np.abs(M[:, c]) < 0.8*np.max(np.abs(M[:, c]))      # fit on samples the limiter did not touch
        g[c] = float(np.dot(M[ok, c], pred[ok, c]) / (np.dot(pred[ok, c], pred[ok, c]) + 1e-12))
        err = rms(M[ok, c] - g[c]*pred[ok, c]) - rms(M[ok, c])
        print(f"master fit ch{'LR'[c]}: gain {20*np.log10(g[c]):+.2f} dB, residual {err:.1f} dB below the master")
spans = []; fails = 0
for r, s, a, tr in stems:
    t = (s + int(np.argmax(np.max(np.abs(a), 1))))/SR
    w0, w1 = int(max(0, t-WIN)*SR), int((t+WIN)*SR)
    res = []; bc_ = [1.0, 1.0]
    others = sum(st[3] for st in stems if st[3] is not tr)
    if M is not None:
        # the renderer can place an effect one frame off a .5 frame boundary: find where it really sits in the master (+-2 f)
        hop = SR // FPS; z0, z1 = max(0, s - 2*hop), min(len(M) - 2*hop, s + len(a) + 2*hop)
        if z1 > z0:
            res_ = (M[z0:z1] - g*(v[z0:z1] + others[z0:z1])).sum(1)
            def cor(k):
                st_ = np.roll(tr, k*hop, 0)[z0:z1].sum(1); return float(np.dot(res_, st_) / (np.linalg.norm(st_) * np.linalg.norm(res_) + 1e-12))
            kb = max(range(-2, 3), key=cor)
            if kb: tr = np.roll(tr, kb*hop, 0); s += kb*hop
            t = (s + int(np.argmax(np.max(np.abs(a), 1))))/SR
            w0, w1 = int(max(0, t-WIN)*SR), int((t+WIN)*SR)
    for c in range(2):
        bc = 1.0
        if M is not None and w1 <= len(M):
            X = np.stack([v[w0:w1, c], tr[w0:w1, c], others[w0:w1, c]], 1)
            co = np.linalg.lstsq(X, M[w0:w1, c], rcond=None)[0]
            if co[0] > 0.3 * g[c] and co[1] > 0: bc = float(co[1] / co[0])   # the effect's level in the master, relative to the voice
        bc_[c] = bc
        vw, sw = g[c]*v[w0:w1, c], g[c]*bc*tr[w0:w1, c]
        vpk = db(vw)
        if M is not None and len(M[w0:w1]): vpk = min(vpk, db(M[w0:w1, c]))
        if vpk > -45 + 20*np.log10(g[c]):
            res.append((vpk - db(sw), rms(vw), rms(sw), WIN))
        else:
            vv = g[c]*v[int(max(0, t-1)*SR):int((t+1)*SR), c]; res.append((db(vv) - db(sw), 0, -120, 1))
    wc = min(range(2), key=lambda c: res[c][0])
    under = res[wc][0]; bad = not all(8 <= x[0] <= 12.05 for x in res) or any(rs >= rv for _, rv, rs, w in res if w == WIN)   # BOTH sides inside 8-12 (review round 3)
    rv, rs = res[wc][1], res[wc][2]
    print(f"{'FAIL' if bad else 'ok  '} {t:6.2f} {r['file']:18s} worse ch {'LR'[wc]}: peak {under:5.1f} dB under voice (+-{res[wc][3]}s) "
          f"[L {res[0][0]:5.1f} R {res[1][0]:5.1f}] | RMS sfx {rs:6.1f} vs voice {rv:6.1f}")
    fails += bad
    if len(a) > 0.8*SR:
        # long cue (review round 3): every 0.35 s part that sounds must also sit 8-12 dB under the voice around it, both sides
        seg = int(0.35*SR); worst = []
        for p0 in range(s, s + len(a) - seg//2, seg):
            for c in range(2):
                sp_ = g[c]*bc_[c]*tr[p0:p0+seg, c]
                if db(sp_) < db(g[c]*tr[s:s+len(a), c]) - 6: continue           # a gap or the natural decay inside the cue
                tp = (p0 + int(np.argmax(np.abs(sp_))))/SR
                vw_ = g[c]*v[int(max(0, tp-WIN)*SR):int((tp+WIN)*SR), c]; vpk_ = db(vw_)
                if M is not None: vpk_ = min(vpk_, db(M[int(max(0, tp-WIN)*SR):int((tp+WIN)*SR), c]))
                worst.append((vpk_ - db(sp_), tp, 'LR'[c], rms(vw_) - rms(sp_)))
                if "-v" in sys.argv: print("   part", round(tp, 2), "LR"[c], round(vpk_ - db(sp_), 1), "rms", round(rms(vw_) - rms(sp_), 1))
        if worst:
            # every part must stay >= 8 dB under (never too loud); a SUSTAINED cue (a row with a gain envelope: typing, a ringback)
            # must also keep every part <= 12 dB under. Single sounds with softer strokes or a swell (marker, chime) only get the first rule.
            # and (review round 4) every part's RMS must sit >= 3 dB under the voice RMS around it: a sustained tone can pass
            # the peak rule while it sits level with the voice in RMS. The 12 dB upper bound applies to rows marked "sustain".
            lo, hi = min(worst), max(worst); rmin = min(x[3] for x in worst)
            badc = not (8 <= lo[0] and (hi[0] <= 12.05 or not r.get('sustain')) and rmin >= 3)
            print(f"{'FAIL' if badc else 'ok  '}        {r['file']:18s} long cue parts: {lo[0]:.1f} ({lo[2]} {lo[1]:.2f}) to {hi[0]:.1f} ({hi[2]} {hi[1]:.2f}) dB under; part RMS >= {rmin:.1f} dB under the voice")
            fails += badc
    nz = np.where(np.max(np.abs(a), 1) > 10**(-50/20))[0]; spans.append((s/SR+nz[0]/SR, s/SR+nz[-1]/SR, r['file']))
spans.sort()
for i in range(len(spans)-1):
    if spans[i][1] > spans[i+1][0] + 0.05: print("FAIL overlap", spans[i], spans[i+1]); fails += 1
print(f"effects {len(rows)} fails {fails}{' (per channel, on ' + master + ')' if master else ' (per channel)'}")
