# Skit two-role composite (batch-1 #7, fixed 30 Nov): left half = MARKETER take, right half = PLUMBER take, same locked
# tripod. Soft 40 px seam at x 520 (over the lamp), plumber layer shifted 6 px left / 4 px down with EDGE-REPLICATED borders
# (no black rows/columns), per-frame brightness match (EMA). Speaker layer follows the cut EDL; listener layer plays idle
# footage of the other role. Ending: M points during P's last line, then says his line; P keeps playing after his line.
# Paths are the #7 work paths; copy and edit for a new skit.
# usage (in the work dir): python3 skit_split_composite.py <edl.json> <total out frames> [micro=3]
#   map.json (concat frame -> raw clip/time rows, from mkwin7.py) must be in the work dir. Writes comp.mp4 + layers.json.
import json, subprocess as S, numpy as np, sys
R = '/tmp/claude-0/edit/raw2/'; F = {'M': R + 'Video 28.11.26, 17 34 02.mov', 'P': R + 'Video 28.11.26, 17 25 51.mov'}
E = json.load(open(sys.argv[1])); rows = json.load(open('map.json'))
N = int(sys.argv[2]); MICRO = int(sys.argv[3]) if len(sys.argv) > 3 else 3
IDLE = {'P': 23.2, 'M': 113.6}  # idle pointers (raw s): P looking down at his hands, M at the laptop
def raw(cf):  # concat frame -> (clip, raw s)
    for r in rows:
        if r['off'] <= cf < r['off'] + r['n']: return r['k'], r['a'] + (cf - r['off']) / 30
    r = rows[-1]; return r['k'], r['a'] + (cf - r['off']) / 30
segs = E['segments']
M_layer, P_layer = [], []
out = 0
for j, s in enumerate(segs):
    n = s['fb'] - s['fa']
    if j == len(segs) - 1: n = N - out  # any end hold continues the last segment
    k, t0 = raw(s['fa'])
    other = 'P' if k == 'M' else 'M'
    for f in range(n):
        (M_layer if k == 'M' else P_layer).append(t0 + f / 30)
        (P_layer if k == 'M' else M_layer).append(IDLE[other] + f / 30)
    IDLE[other] += n / 30
    out += n
starts = []; o = 0
for s in segs: starts.append(o); o += s['fb'] - s['fa']
# final M block = trailing segments of the M clip. Its video runs continuously, synced to the block's LAST segment
# (a tightened pause inside "Yeah, he is right." then needs no jump on screen).
assert raw(segs[-1]['fa'])[0] == 'M'
b0 = len(segs) - 1
while b0 > 0 and raw(segs[b0 - 1]['fa'])[0] == 'M': b0 -= 1
oB = starts[b0]
tl = raw(segs[-1]['fa'])[1]; oL = starts[-1]
for f in range(oB, out): M_layer[f] = tl + (f - oL) / 30
# P's last line: trailing P segments before the block, merged across micro jumps (<= MICRO frames removed)
p1 = b0 - 1; assert raw(segs[p1]['fa'])[0] == 'P'
p0 = p1
while p0 > 0 and raw(segs[p0 - 1]['fa'])[0] == 'P' and segs[p0]['fa'] - segs[p0 - 1]['fb'] <= MICRO: p0 -= 1
pe = raw(segs[p1]['fa'])[1] + (segs[p1]['fb'] - segs[p1]['fa']) / 30
for f in range(oB, out): P_layer[f] = pe + (f - oB) / 30          # P keeps going after his line
for f in range(starts[p0], oB): M_layer[f] = tl + (f - oL) / 30   # M lead-in: he turns and points during P's line
json.dump({'M': M_layer, 'P': P_layer, 'block': oB, 'lead': starts[p0]}, open('layers.json', 'w'))
print('frames', out, 'M block from', oB, 'lead from', starts[p0])
def runs(L):
    rr = []; st = 0
    for i in range(1, len(L) + 1):
        if i == len(L) or abs(L[i] - L[i - 1] - 1 / 30) > 1e-3: rr.append((L[st], i - st)); st = i
    return rr
last_frame = {}
def layer(k):
    for t, n in runs(M_layer if k == 'M' else P_layer):
        p = S.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-ss', f'{t:.4f}', '-i', F[k], '-an', '-vf', 'fps=30,scale=1080:1920', '-frames:v', str(n),
                     '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=S.PIPE)
        got = 0
        while got < n:
            b = p.stdout.read(1080 * 1920 * 3)
            if len(b) < 1080 * 1920 * 3: break
            yield np.frombuffer(b, np.uint8).reshape(1920, 1080, 3); got += 1
        p.wait()
        while got < n: yield last_frame[k]; got += 1
x = np.arange(1080); SEAM, FE = 520, 40
# seam.json (optional, work dir): [[f0, f1, seam_x], ...] moves the seam for out frames f0..f1 (6-frame ramps) so no part
# of a hand ever sits in the feather (e.g. #7 f398-400, the marketer's fingertips at x 500-505).
import os
OVR = json.load(open('seam.json')) if os.path.exists('seam.json') else []
def seam_at(i):
    sx = SEAM
    for f0, f1, v in OVR:
        r = 6
        if f0 - r <= i <= f1 + r:
            k = 1.0 if f0 <= i <= f1 else (1 - (f0 - i) / r if i < f0 else 1 - (i - f1) / r)
            sx = SEAM + (v - SEAM) * k
    return sx
def wmask(sx): return np.clip((x - (sx - FE / 2)) / FE, 0, 1)[None, :, None].astype(np.float32)
DX, DY = 6, 4  # plumber layer shift: content moves DX left and DY down to line up with the marketer take
enc = S.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-r', '30', '-i', '-',
               '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', 'comp.mp4'], stdin=S.PIPE)
ys = slice(150, 800); xs = slice(420, 640); gains = []
for i, (m, p) in enumerate(zip(layer('M'), layer('P'))):
    last_frame['M'] = m; last_frame['P'] = p
    ps = np.pad(p, ((DY, 0), (0, DX), (0, 0)), mode='edge')[:1920, DX:DX + 1080]  # ps[y,x] = p[y-DY, x+DX], borders edge-replicated
    mf = m.astype(np.float32); pf = ps.astype(np.float32)
    g0 = mf[ys, xs].mean() / max(1, pf[ys, xs].mean()); g = g0 if not gains else 0.7 * gains[-1] + 0.3 * g0; gains.append(g)
    w = wmask(seam_at(i))
    c = mf * (1 - w) + np.clip(pf * g, 0, 255) * w
    enc.stdin.write(c.astype(np.uint8).tobytes())
enc.stdin.close(); enc.wait()
print('gain min/max', min(gains), max(gains))
