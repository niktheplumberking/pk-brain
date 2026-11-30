#!/usr/bin/env python3
"""capcheck31.py <words.json> <R<N>v3.tsx> <face windows "a-b,a-b,..." in seconds>
Replicates pk31 buildChunks31 (lib31.tsx) scheduling and prints every caption chunk: time, duration, characters/s and
offset from the word onset. Rules (pk31-style.md §1): 1-3 words, >= 0.7 s, <= 20 cps. Prints `fails N`; N must be 0.
Get the windows from the composition's SHOW (R9V3_TIMELINE in R9v3.tsx)."""
import json, re, sys
W = json.load(open(sys.argv[1])); W = W["words"] if isinstance(W, dict) else W
src = open(sys.argv[2]).read()
spec = re.findall(r'"([^"]+)"', re.search(r'const SPEC = \[(.*?)\];', src, re.S).group(1))
SHOW = [tuple(float(x) for x in p.split('-')) for p in sys.argv[3].split(',')]
i = 0; raw = []
for line in spec:
    n = len(line.split()); raw.append({'w': list(range(i, i + n)), 't': line.replace('*', '')}); i += n
assert i == len(W), f"spec covers {i} of {len(W)} words"
win = lambda t: next((w for w in SHOW if t >= w[0] - 0.05 and t < w[1]), None)
md = lambda c: max(0.7, len(c['t']) / 20)
bad = 0
for wn in SHOW:
    cs = [c for c in raw if win(W[c['w'][0]]['s']) == wn]
    for k, c in enumerate(cs):
        want = max(wn[0], W[c['w'][0]]['s'] - 0.04); c['a'] = max(want, cs[k-1]['a'] + md(cs[k-1])) if k else want
    for k in range(len(cs) - 1, -1, -1):
        lim = wn[1] - md(cs[k]) if k == len(cs) - 1 else cs[k+1]['a'] - md(cs[k]); cs[k]['a'] = max(wn[0], min(cs[k]['a'], lim))
    for k, c in enumerate(cs):
        last = W[c['w'][-1]]; nx = cs[k+1] if k + 1 < len(cs) else None
        b = max(last['e'] + 0.5, c['a'] + md(c))
        if nx and nx['a'] - last['e'] < 0.9: b = nx['a']
        b = min(b, nx['a'] if nx else wn[1], wn[1]); d = b - c['a']; cps = len(c['t']) / d
        lag = c['a'] - (W[c['w'][0]]['s'] - 0.04)
        f = '' if d >= 0.699 and cps <= 20.05 and len(c['w']) <= 3 else '  <-- FAIL'; bad += bool(f)
        print(f"{c['a']:6.2f}-{b:6.2f} {d:4.2f}s {cps:5.1f}cps offset {lag:+.2f}  {c['t']}{f}")
print('fails', bad)
