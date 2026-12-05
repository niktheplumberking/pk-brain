#!/usr/bin/env bash
# loudness.sh <in> <out.mp4> : Nick 29 Nov: never process the voice (no denoise/EQ/compressor); "at most a minimal touch so
# it's clearly heard on phones". Step 1: ONE linear gain toward -14 LUFS, capped so true peak stays <= -1.2 dBTP.
# Step 2 (only if step 1 ends below -17 LUFS because a few loud syllables cap the gain): gain to -17 LUFS (else -17.3, -17.4,
# then -17.5, the first that stays within 4%) plus a peak
# limiter that may touch at most 4% of the reel (10 ms windows above the -1.5 dBFS ceiling, counted BEFORE limiting).
# More than 4% would be audible processing: then stay with step 1 and report it. Video stream copied untouched.
set -euo pipefail
in="$1"; out="$2"
meas() { ffmpeg -hide_banner -i "$1" -af "${2:-anull},loudnorm=I=-14:TP=-1:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p'; }
m=$(meas "$in")
read -r I TP <<<"$(python3 -c "import json,sys;d=json.loads(sys.argv[1]);print(d['input_i'],d['input_tp'])" "$m")"
gain=$(python3 -c "print(round(min(-14-$I,-1.2-$TP),2))")
af="volume=${gain}dB"; mode="gain-only"
if python3 -c "import sys;sys.exit(0 if $I+$gain < -17 else 1)"; then
  # target -17 LUFS; if that would touch > 4%, try -17.3, -17.4 then -17.5 (-17.4 added 30 Nov: #3 v3 measured -17.62 after the limiter at -17.5) (still inside the -17.6 pass line)
  for tgt in -17 -17.3 -17.4 -17.5; do
    g2=$(python3 -c "print(round($tgt-$I,2))")
    share=$(ffmpeg -v error -i "$in" -vn -f f32le -ac 1 - | python3 -c "
import sys,numpy as np
x=np.frombuffer(sys.stdin.buffer.read(),np.float32); w=np.abs(x[:len(x)//480*480]).reshape(-1,480).max(1)
print(round(100*float((20*np.log10(w*10**($g2/20)+1e-9)>-1.5).mean()),2))")
    python3 -c "import sys;sys.exit(0 if $share <= 4 else 1)" && break
  done
  if python3 -c "import sys;sys.exit(0 if $share <= 4 else 1)"; then
    af="volume=${g2}dB,alimiter=limit=0.841:attack=5:release=80:level=disabled"; gain=$g2; mode="gain+peak-limit(${share}% touched)"
  else
    mode="gain-only(limit would touch ${share}%: refused)"
  fi
fi
ffmpeg -v error -y -i "$in" -c:v copy -af "$af" -c:a aac -b:a 256k "$out"
r=$(meas "$out")
# Fallback (5 Dec, reel #13): the -1.5 dBFS sample-peak limiter can still leave inter-sample/AAC overshoot above -1 dBTP
# (#13 measured -0.89). Only when the limited export fails the true-peak line: same limiter, ceiling 0.80 (-1.94 dBFS), same
# 4% touch budget counted at that ceiling, same target ladder. A reel that passes above never reaches this.
tpo=$(python3 -c "import json,sys;print(json.loads(sys.argv[1])['input_tp'])" "$r")
if [[ "$mode" == gain+peak-limit* ]] && python3 -c "import sys;sys.exit(0 if $tpo > -1.0 else 1)"; then
  # second rung (5 Dec, #13 v3): if the 0.80 ceiling still lands above -1.2 dBTP (only 0.2 dB spare), retry at 0.78 (-2.16 dBFS)
  for lim in "0.80 -1.94" "0.78 -2.16"; do set -- $lim; L=$1; LD=$2
  if [[ $L == 0.78 ]] && ! python3 -c "import json,sys;sys.exit(0 if float(json.loads(sys.argv[1])['input_tp']) > -1.2 else 1)" "$r"; then break; fi
  for tgt in -17 -17.3 -17.4 -17.5; do
    g3=$(python3 -c "print(round($tgt-$I,2))")
    sh3=$(ffmpeg -v error -i "$in" -vn -f f32le -ac 1 - | python3 -c "
import sys,numpy as np
x=np.frombuffer(sys.stdin.buffer.read(),np.float32); w=np.abs(x[:len(x)//480*480]).reshape(-1,480).max(1)
print(round(100*float((20*np.log10(w*10**($g3/20)+1e-9)>$LD).mean()),2))")
    if python3 -c "import sys;sys.exit(0 if $sh3 <= 4 else 1)"; then
      af="volume=${g3}dB,alimiter=limit=${L}:attack=5:release=80:level=disabled"; gain=$g3; mode="gain+peak-limit-${L}(${sh3}% touched; -1.5 ceiling overshot to ${tpo} dBTP)"
      ffmpeg -v error -y -i "$in" -c:v copy -af "$af" -c:a aac -b:a 256k "$out"
      r=$(meas "$out")
      break
    fi
  done
  done
fi
python3 - "$r" "$gain" "$mode" <<'PY'
import json,sys
d=json.loads(sys.argv[1]); i=float(d['input_i']); tp=float(d['input_tp'])
ok = tp<=-1.0 and i>=-17.6
print(f"mode={sys.argv[3]} gain_db={sys.argv[2]} loudness_lufs={i} true_peak={tp} pass={'yes' if ok else 'no'}")
sys.exit(0 if ok else 1)
PY
