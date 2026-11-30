#!/usr/bin/env python3
"""matte_rvm.py <cam.mp4> <first_frame> <last_frame_excl> <out.webm> [warm_from] [--png dir]
Person cut-out for "object behind the subject" layers (R4 v3, 30 Nov): Robust Video Matting (mobilenetv3, ONNX, CPU,
onnxruntime). RVM is recurrent, so the edge is stable frame to frame (no flicker) and hair/shirt edges are soft and real,
unlike the 256x256 MediaPipe mask of matte.py. Model: /tmp/claude-0/models/rvm/rvm_fp32.onnx (GitHub release v1.0.0 of
PeterL1n/RobustVideoMatting; the model is a tool, not part of the reel). The video is read at 1080x1920 (scaled to fill
from any 9:16 size); the recurrent state is warmed up from `warm_from` (same take, default first-45) so the first written
frame is already stable. Output: VP9 + alpha webm (crf 12) with the ORIGINAL pixels and the matte as alpha, frames
[first, last) only; place it in Remotion with <Sequence from={first}> and OffthreadVideo transparent.
--png dir: also writes the alpha of every frame as PNG for frame-by-frame checks."""
import sys, subprocess, numpy as np, onnxruntime as ort
args = sys.argv[1:]
png = None
if '--png' in args:
    i = args.index('--png'); png = args[i + 1]; del args[i:i + 2]
src, a, b, out = args[0], int(args[1]), int(args[2]), args[3]
warm = int(args[4]) if len(args) > 4 else max(0, a - 45)
W, H = 1080, 1920
sess = ort.InferenceSession('/tmp/claude-0/models/rvm/rvm_fp32.onnx', providers=['CPUExecutionProvider'])
rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f"select='between(n\\,{warm}\\,{b - 1})',scale={W}:{H}:flags=lanczos",
                       '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', '30', '-i', '-',
                       '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-crf', '12', '-b:v', '0', '-auto-alt-ref', '0', '-row-mt', '1',
                       '-deadline', 'good', '-cpu-used', '4', out], stdin=subprocess.PIPE)
rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
ds = np.array([0.25], np.float32)
n = warm
if png:
    import os, cv2; os.makedirs(png, exist_ok=True)
while True:
    buf = rd.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    rgb = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    x = (rgb.astype(np.float32) / 255.0).transpose(2, 0, 1)[None]
    fgr, pha, *rec = sess.run(None, {'src': x, 'r1i': rec[0], 'r2i': rec[1], 'r3i': rec[2], 'r4i': rec[3], 'downsample_ratio': ds})
    if n >= a:
        al = np.clip(pha[0, 0], 0, 1)
        al8 = (al * 255 + 0.5).astype(np.uint8)
        wr.stdin.write(np.dstack([rgb, al8]).tobytes())
        if png: cv2.imwrite(f'{png}/a{n:05d}.png', al8)
    n += 1
wr.stdin.close(); wr.wait(); rd.wait()
print('frames written', n - a, 'of', b - a)
