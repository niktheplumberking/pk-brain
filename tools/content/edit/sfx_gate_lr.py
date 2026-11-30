# sfx_gate_lr.py <final_master.mp4> <voice.wav> <rN_sfx.ts> [--fix] [png]
# Per-channel (L and R separately) check on the FINAL post-loudness master. Per channel: residual = channel - fitted voice;
# sfx peak = residual peak over the played window; voice peak = the voice in that channel within +-0.5 s of the sfx peak,
# capped by the channel's own peak there (limiter-aware). Rule (skill, 30 Nov): no channel closer than 8 dB to the voice
# (too loud), and the LOUDER channel not more than 12 dB under (too quiet); a panned effect may be quieter on its other side.
# Both bounds therefore apply to the louder channel (the smaller "under"). sfx RMS stays under the voice RMS in each channel.
# --fix rewrites vol so the louder channel sits 10 dB under (rows outside 8.8-11.5 only, or with an RMS margin < 0.5 dB).
import json, numpy as np, sys, subprocess
sr=48000
args=[a for a in sys.argv[1:] if not a.startswith('--')]; fix='--fix' in sys.argv
def ld(p,ch=None):
    af=[] if ch is None else ['-af',f'pan=mono|c0=c{ch}']
    x=subprocess.run(['ffmpeg','-v','error','-i',p]+af+['-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(x,np.float32).astype(float)
db=lambda x: 20*np.log10(x+1e-12)
M,V,TS=args[:3]
v0=ld(V); mm=ld(M)
n=sr*10; a=mm[sr*5:sr*5+n]
L=max(range(-960,960),key=lambda L: np.dot(a, v0[sr*5+L:sr*5+L+n]))
v0=np.concatenate([np.zeros(-L),v0]) if L<0 else v0[L:]
src=open(TS).read(); head,body=src.split("export const SFX = ",1)
rows=json.loads(body.rsplit(" as const;",1)[0])
res={}
for ch in (0,1):
    m=ld(M,ch); k_=min(len(m),len(v0)); m=m[:k_]; v=v0[:k_]
    g=np.dot(m,v)/np.dot(v,v); vv=g*v; r=m-vv
    for i,x in enumerate(rows):
        a_=int(x['at']*sr); b_=min(k_, a_+int((x.get('dur') or 1.0)*sr))
        k=a_+int(np.argmax(np.abs(r[a_:b_]))); w0,w1=max(0,k-sr//2),k+sr//2
        sp=db(np.max(np.abs(r[a_:b_]))); vp=min(db(np.max(np.abs(vv[w0:w1]))), db(np.max(np.abs(m[w0:w1]))))
        srms=db(np.sqrt(np.mean(r[a_:b_]**2))); vrms=db(np.sqrt(np.mean(vv[a_:b_]**2)))
        res.setdefault(i,[]).append((vp-sp,srms,vrms,k/sr))
bad=0
for i,x in enumerate(rows):
    (uL,sL,vL,t),(uR,sR,vR,_)=res[i]; u=min(uL,uR); rms_ok=sL<vL and sR<vR
    ok=8<=u<=12 and rms_ok; bad+=not ok
    print(f"{i:2d} {x['file']:18s} peak {t:6.2f}s  under L {uL:5.1f} R {uR:5.1f} dB  rms L {sL:6.1f}/{vL:6.1f} R {sR:6.1f}/{vR:6.1f}{'' if ok else '  <-- FAIL'}")
    rm=min(vL-sL, vR-sR)  # RMS margin (dB), must be > 0
    if fix and (u<8.8 or u>11.5 or rm<0.5):
        d=min(u-10, rm-1.0) if rm<0.5 else u-10  # dB change; RMS wins when both cannot hold
        x['vol']=round(x['vol']*10**(d/20),4)
        x['note']=(x.get('note','').split(' | LR:')[0])+f" | LR: final-master worst channel was {u:.1f} dB under; vol reset for 10 dB"
print('fails:',bad)
if fix: open(TS,'w').write(head+"export const SFX = "+json.dumps(rows,indent=1)+" as const;\n"); print('vol rewritten')
