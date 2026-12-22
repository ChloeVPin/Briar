"""The score: three bars of Bach's prelude in C, then the last chord of the same recording. Cut so that the chord falls on the rose."""
import json, subprocess, sys, numpy as np
r = 48000; LEAD = .15; LENGTH = 960/60
def load(path, a, d): 
    raw = subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(d),'-i',path,'-ac','2','-ar',str(r),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
notes = json.load(open('audio/notes.json'))['notes']; o = np.array(notes); CHORD = o[48]-o[0]+LEAD
# where the last chord is struck: the first sample that stands clear of what rings before it
end = load('audio/last-chord.flac', 0, 5.2); m = abs(end).max(1); fast = np.sqrt(np.convolve((end.mean(1))**2, np.ones(96)/96,'same'))
i0 = int(.86*r); before = fast[int(.6*r):int(.85*r)].max(); strike = next(i for i in range(i0-int(.03*r), i0+int(.2*r)) if fast[i] > before*2.2); STRIKE = strike/r
print('last chord struck at', round(STRIKE,4))
body = load('audio/first-bars.flac', o[0]-LEAD, CHORD+.06); tail = load('audio/last-chord.flac', STRIKE-.03, LENGTH-CHORD+.03)
n = int(LENGTH*r); mix = np.zeros((n,2),np.float32); c = int(CHORD*r)
lift = 10**(float(sys.argv[1] if len(sys.argv)>1 else 2.5)/20)
x = int(.045*r); a = c-int(.006*r)-x  # the bar lets go just before the chord
g = np.ones(len(body)); g[a:a+x] = np.cos(np.linspace(0,np.pi/2,x)); g[a+x:] = 0; mix[:len(body)] += body*g[:,None]
k = c-int(.03*r); up = np.ones(len(tail)); q = int(.02*r); up[:q] = np.sin(np.linspace(0,np.pi/2,q)); d = np.ones(len(tail)); f0 = int(1.3*r); f1 = min(len(tail), int(2.98*r)); d[f0:f1] = np.cos(np.linspace(0,np.pi/2,f1-f0))**1.4; d[f1:] = 0
e = min(n-k,len(tail)); mix[k:k+e] += (tail*up[:,None]*d[:,None]*lift)[:e]
fade = int(.05*r); mix[:fade] *= np.linspace(0,1,fade)[:,None]
print('peaks', [round(float(abs(mix[int(a*r):int(b*r)]).max()),3) for a,b in ((0,4.4),(4.4,8.6),(8.6,12.95),(12.95,16))]); np.save('work/bed.npy', mix)
