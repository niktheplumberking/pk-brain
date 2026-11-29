# Skit two-role composite (batch-1 #7, 29 Nov): left half = take A, right half = take B, same locked tripod; soft seam, shift + per-frame brightness match. Paths inside are the #7 work paths; copy and edit for a new skit.
# Composite for #7: left half = MARKETER clip, right half = PLUMBER clip (same locked tripod). Speaker layer follows the
# cut EDL; listener layer plays idle footage of the other role. Ending: M points during P's last line, then says his line.
import json, subprocess as S, numpy as np, sys
R='/tmp/claude-0/edit/raw2/'; F={'M':R+'Video 28.11.26, 17 34 02.mov','P':R+'Video 28.11.26, 17 25 51.mov'}
E=json.load(open('F/edl.json')); rows=json.load(open('map.json'))
N=int(sys.argv[1]) if len(sys.argv)>1 else None  # total output frames (cam.mp4 of render_edl)
IDLE={'P':23.2,'M':113.6}  # idle pointers (raw s): P looking down at his hands, M at the laptop
def raw(cf):  # concat frame -> (clip, raw s)
    for r in rows:
        if r['off']<=cf<r['off']+r['n']: return r['k'], r['a']+(cf-r['off'])/30
    r=rows[-1]; return r['k'], r['a']+(cf-r['off'])/30
segs=E['segments']; M_layer=[]; P_layer=[]   # per out frame raw time
out=0
for j,s in enumerate(segs):
    n=s['fb']-s['fa']
    if j==len(segs)-1 and N: n=N-out  # end hold continues the last segment
    k,t0=raw(s['fa'])
    other='P' if k=='M' else 'M'
    for f in range(n):
        (M_layer if k=='M' else P_layer).append(t0+f/30)
        (P_layer if k=='M' else M_layer).append(IDLE[other]+f/30)
    IDLE[other]+=n/30
    out+=n
# ending: last segment = M line 10; P continues from the end of his line 9; M points from 2.6 s before his line
last=segs[-1]; o10=sum(s['fb']-s['fa'] for s in segs[:-1]); k10,t10=raw(last['fa']); assert k10=='M'
prev=segs[-2]; kp,tp=raw(prev['fa']); assert kp=='P'
pe=tp+(prev['fb']-prev['fa'])/30
for f in range(o10,out): P_layer[f]=pe+(f-o10)/30
lead=o10-sum(s["fb"]-s["fa"] for s in segs[:-2])  # from the cut before P's last segment
for f in range(o10-lead,o10): M_layer[f]=t10-(o10-f)/30
json.dump({'M':M_layer,'P':P_layer},open('layers.json','w'))
print('frames',out)
# decode each layer as runs of consecutive frames
def runs(L):
    rr=[]; st=0
    for i in range(1,len(L)+1):
        if i==len(L) or abs(L[i]-L[i-1]-1/30)>1e-3: rr.append((L[st],i-st)); st=i
    return rr
def layer(k):
    for t,n in runs(M_layer if k=='M' else P_layer):
        p=S.Popen(['ffmpeg','-nostdin','-v','error','-ss',f'{t:.4f}','-i',F[k],'-an','-vf','fps=30,scale=1080:1920','-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=S.PIPE)
        got=0
        while got<n:
            b=p.stdout.read(1080*1920*3)
            if len(b)<1080*1920*3: break
            yield np.frombuffer(b,np.uint8).reshape(1920,1080,3); got+=1
        p.wait()
        while got<n: yield last_frame[k]; got+=1
last_frame={}
x=np.arange(1080); SEAM,FE=520,40; w=np.clip((x-(SEAM-FE/2))/FE,0,1)[None,:,None].astype(np.float32)
enc=S.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','comp.mp4'],stdin=S.PIPE)
ys=slice(150,800); xs=slice(420,640); gains=[]
for i,(m,p) in enumerate(zip(layer('M'),layer('P'))):
    last_frame['M']=m; last_frame['P']=p
    ps=np.zeros_like(p); ps[4:,:-6]=p[:-4,6:]
    mf=m.astype(np.float32); pf=ps.astype(np.float32)
    g0=mf[ys,xs].mean()/max(1,pf[ys,xs].mean()); g=g0 if not gains else 0.7*gains[-1]+0.3*g0; gains.append(g)
    c=mf*(1-w)+np.clip(pf*g,0,255)*w
    enc.stdin.write(c.astype(np.uint8).tobytes())
enc.stdin.close(); enc.wait()
print('gain min/max', min(gains), max(gains))
