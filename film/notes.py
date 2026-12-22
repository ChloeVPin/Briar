"""When each note of the first bars is struck, from the energy at its own pitch."""
import subprocess, json, numpy as np
r = 48000
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/first-bars.flac','-ac','1','-ar',str(r),'-f','f32le','-'],capture_output=True).stdout, np.float32)
midi = dict(B3=59,C4=60,D4=62,E4=64,G4=67,A4=69,C5=72,D5=74,E5=76,F5=77,A5=81)
bars = ['C4 E4 G4 C5 E5','C4 D4 A4 D5 F5','B3 D4 G4 D5 F5','C4 E4 G4 C5 E5','C4 E4 A4 E5 A5']
seq = []
for b in bars:
    a = b.split(); seq += (a + a[2:]) * 2
h = 120
def rise(note):
    out = 0
    for k in (1,2,3):
        f = 440*2**((midi[note]-69)/12)*k; n = 2400
        w = np.hanning(n)*np.exp(-2j*np.pi*f*np.arange(n)/r)
        e = abs(np.convolve(x[:r*24], w, 'same'))[::h]; e = 20*np.log10(e+1e-3)
        d = np.zeros_like(e); d[6:-6] = e[12:]-e[:-12]; out = out + np.clip(d,0,30)
    return out
R = {n: rise(n) for n in set(seq)}
# the tempo that fits, then the best path through all the notes near it
best = max(((sum(R[n][int((t0+i*p)*r/h)] for i,n in enumerate(seq[:64])), t0, p) for t0 in np.arange(.5,2,.02) for p in np.arange(.22,.32,.002)))
print('grid', best)
_, t0, p = best; T = []
span = int(.09*r/h); cost = None; back = []
for i,n in enumerate(seq):
    c = int((t0+i*p)*r/h)
    idx = np.arange(c-span*2, c+span*2+1); s = R[n][np.clip(idx,0,len(R[n])-1)].copy()
    if cost is None: cost = s; back.append(None)
    else:
        gap = (idx[:,None]-pidx[None,:])*h/r - p; m = cost[None,:] - (gap/.03)**2*6; j = m.argmax(1); back.append(j); cost = m.max(1)+s
    pidx = idx; T.append(idx)
k = cost.argmax(); out = []
for i in range(len(seq)-1,-1,-1):
    out.append(T[i][k]*h/r); k = back[i][k] if back[i] is not None else k
o = np.array(out[::-1]); print(np.round(o,3).tolist()); print('bars', np.round(o[::16],3), 'len', np.round(np.diff(o[::16]),3))
json.dump(dict(notes=o.tolist()), open('audio/notes.json','w'))
