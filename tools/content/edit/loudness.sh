#!/usr/bin/env bash
# loudness.sh <in> <out.mp4> : ONE linear volume gain toward -14 LUFS integrated, capped so true peak stays <= -1 dBTP.
# Nick 29 Nov: never process the voice (no denoise/EQ/compressor/limiter); gain only. Video stream copied untouched.
set -euo pipefail
in="$1"; out="$2"
m=$(ffmpeg -hide_banner -i "$in" -af loudnorm=I=-14:TP=-1:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
gain=$(python3 -c "import json,sys;d=json.loads(sys.argv[1]);i=float(d['input_i']);tp=float(d['input_tp']);print(round(min(-14-i,-1.2-tp),2))" "$m")
ffmpeg -v error -y -i "$in" -c:v copy -af "volume=${gain}dB" -c:a aac -b:a 256k "$out"
r=$(ffmpeg -hide_banner -i "$out" -af loudnorm=I=-14:TP=-1:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
python3 - "$r" "$gain" <<'PY'
import json,sys
d=json.loads(sys.argv[1]); i=float(d['input_i']); tp=float(d['input_tp'])
ok = tp<=-1.0 and i>=-17.0
print(f"gain_db={sys.argv[2]} loudness_lufs={i} true_peak={tp} pass={'yes' if ok else 'no'}")
sys.exit(0 if ok else 1)
PY
