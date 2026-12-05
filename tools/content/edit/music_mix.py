# music_mix.py <voice.wav> <words.ts> <music_raw.mp3> <src_start_s> <reel_s> <out_dir> <sfx_only.ts> <out.ts> <under_db> <gap_lift_db>
#              [gap_min_s=0.35] [ramp_s=0.12] [music_eq_af=""] [band=full|300-4000]
# Optional (v4 review 2, 1 Dec): gap_min_s / ramp_s set which pauses get the lift (tight re-cuts have no 0.35 s gaps); music_eq_af
# is an ffmpeg filter chain applied to the MUSIC only (e.g. high-pass + mid boost so a phone speaker plays the bed; voice untouched);
# band=300-4000 sets the level from both signals band-passed to 300-4000 Hz (what a phone speaker reproduces) instead of full band.
# Trims the Epidemic music to the reel (lossless FLAC, 1.2 s fade-out ending on the last frame), sets ONE gain so the bed's RMS
# under speech (as Remotion plays a stereo file: +3 dB per side) sits <under_db> below the voice's speech RMS, and lifts the bed by
# <gap_lift_db> in pauses >= 0.35 s between words (0.12 s linear-in-dB ramps, EnvSfx env). Writes SFX (from sfx_only.ts) + MUSIC.
import sys, json, subprocess, numpy as np
voice, words, raw, s0, reel, outd, sfxts, outts, under, lift = sys.argv[1:11]
GAP = float(sys.argv[11]) if len(sys.argv) > 11 else 0.35
R = float(sys.argv[12]) if len(sys.argv) > 12 else 0.12
EQ = sys.argv[13] if len(sys.argv) > 13 else ''
BAND = sys.argv[14] if len(sys.argv) > 14 else 'full'
s0, reel, under, lift = float(s0), float(reel), float(under), float(lift)
SR = 48000
def rd(p, ch, af=None):
    r = subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p] + (['-af', af] if af else []) + ['-ac',str(ch),'-ar',str(SR),'-f','f32le','-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).astype(float).reshape(-1, ch)
dur = reel + 0.1
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{s0}','-t',f'{dur}','-i',raw,'-af',(EQ + ',' if EQ else '') + f'afade=t=in:d=0.05,afade=t=out:st={reel-1.2:.3f}:d=1.2','-ar',str(SR),'-ac','2','-c:a','flac',f'{outd}/music_bed.flac'], check=True)
wt = open(words).read(); W = json.loads(wt[wt.index('['):wt.rindex(']')+1])
# speech regions
reg = []
for w in W:
    if reg and w['s'] - reg[-1][1] < GAP: reg[-1][1] = max(reg[-1][1], w['e'])
    else: reg.append([w['s'], w['e']])
env = [[0.0, 0.0]]
for (a, b), (c, d) in zip(reg, reg[1:]):
    g0, g1 = b, c   # gap between speech b..c
    if g1 - g0 >= GAP:
        env += [[round(g0, 3), 0.0], [round(g0 + R, 3), lift], [round(g1 - R, 3), lift], [round(g1, 3), 0.0]]
if reg[0][0] >= GAP: env = [[0.0, lift], [round(reg[0][0]-R,3), lift], [round(reg[0][0],3), 0.0]] + env[1:]
if reel - reg[-1][1] >= GAP: env += [[round(reg[-1][1], 3), 0.0], [round(reg[-1][1] + R, 3), lift]]
e = np.array(env)
BP = 'highpass=f=300:poles=2,highpass=f=300:poles=2,lowpass=f=4000:poles=2,lowpass=f=4000:poles=2' if BAND != 'full' else None
v = rd(voice, 1, BP)[:, 0]
m = rd(f'{outd}/music_bed.flac', 2, BP) * 2 ** 0.5     # as played in Remotion (stereo file +3 dB per side)
n = min(len(v), len(m)); v, m = v[:n], m[:n]
tt = np.arange(n) / SR
gdb = np.interp(tt, e[:, 0], e[:, 1]); m = m * (10 ** (gdb / 20))[:, None]
sp = np.zeros(n, bool)
for a, b in reg: sp[int(a*SR):int(b*SR)] = True
rms = lambda x: 10*np.log10(np.mean(np.square(x)) + 1e-12)
vr = rms(v[sp]); mr = max(rms(m[sp, 0]), rms(m[sp, 1]))
vol = 10 ** ((vr - under - mr) / 20)
m *= vol
print(f"[band {BAND}] voice speech RMS {vr:.1f} dBFS; music under speech (louder ch) {max(rms(m[sp,0]), rms(m[sp,1])):.1f} dBFS = {vr - max(rms(m[sp,0]), rms(m[sp,1])):.1f} dB under; "
      f"music in pauses {max(rms(m[~sp,0]), rms(m[~sp,1])):.1f} dBFS = {vr - max(rms(m[~sp,0]), rms(m[~sp,1])):.1f} dB under the voice speech RMS; "
      f"music whole-reel RMS {max(rms(m[:,0]), rms(m[:,1])):.1f}; vol {vol:.4f}; {len(env)} env points")
s = open(sfxts).read(); rows = json.loads(s[s.index('['):s.rindex(']')+1])
music = [{"file": "music_bed.flac", "at": 0, "from": 0, "vol": round(float(vol), 4), "dur": round(reel, 3), "env": env,
          "why": f"royalty-free bed, speech RMS {under:g} dB under the voice ({'300-4000 Hz band' if BAND != 'full' else 'full band'}), +{lift:g} dB in pauses >= {GAP:g} s" + (f"; music EQ {EQ}" if EQ else "")}]
with open(outts, "w") as f:
    f.write("// generated: SFX by tools/content/edit/sfx_level.py (each peak 8-12 dB under the voice peak +-0.5 s, per sfx-library.md; music is the 12-20 dB layer);\n")
    f.write("// MUSIC by music_mix.py (bed RMS under the voice's speech RMS, lifted in pauses; played with ui31 EnvSfx)\n")
    f.write("export const SFX = " + json.dumps(rows, indent=1) + " as const;\n")
    f.write("export const MUSIC = " + json.dumps(music) + " as const;\n")
