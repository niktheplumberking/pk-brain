#!/usr/bin/env python3
"""capcheck31.py <words.json> <R<N>v3.tsx> <face windows "a-b,a-b,..." in seconds>
Replicates pk31 buildChunks31 (lib31.tsx, review round 3: SYNC WINS) and prints every caption chunk: on/off time,
duration, characters/s, and whether its last word lights before it leaves. A chunk appears on its first word's onset and
stays until the next chunk (or the window end). Targets: >= 0.7 s and <= 20 cps; a miss is printed as `MISS` with the
reason so the plan can log it (merge chunks in SPEC to fix; never shift a chunk off its words)."""
import json, re, sys
W = json.load(open(sys.argv[1])); W = W["words"] if isinstance(W, dict) else W
src = open(sys.argv[2]).read()
spec = re.findall(r'"([^"]+)"', re.search(r'const SPEC = \[(.*?)\];', src, re.S).group(1))
SHOW = [tuple(float(x) for x in p.split('-')) for p in sys.argv[3].split(',')]
i = 0; raw = []
for line in spec:
    n = len(line.split()); assert n <= 3, line; raw.append({'w': list(range(i, i + n)), 't': line.replace('*', '')}); i += n
assert i == len(W), f"spec covers {i} of {len(W)} words"
win = lambda t: next((w for w in SHOW if t >= w[0] - 0.05 and t < w[1]), None)
miss = 0
for wn in SHOW:
    cs = [c for c in raw if win(W[c['w'][0]]['s']) == wn]
    for c in cs: c['a'] = max(wn[0], W[c['w'][0]]['s'])
    for k, c in enumerate(cs):
        last = W[c['w'][-1]]; nx = cs[k+1] if k + 1 < len(cs) else None
        b = nx['a'] if nx else min(wn[1], max(last['e'] + 0.5, c['a'] + 0.7))
        d = b - c['a']; cps = len(c['t']) / d
        why = [x for x, bad in (('<0.7s', d < 0.699), ('>20cps', cps > 20.05), ('leaves early', b < last['e'])) if bad]
        miss += bool(why)
        print(f"{c['a']:6.3f}-{b:6.3f} {d:4.2f}s {cps:5.1f}cps last word lit {last['s']:.3f} ends {last['e']:.3f}  {c['t']}{'  MISS ' + ','.join(why) if why else ''}")
print('misses', miss)
