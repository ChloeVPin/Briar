"""The piano, and a few quiet clicks where something is pressed. Writes work/mix.wav and work/effects.wav."""
import json, subprocess, re, numpy as np
from scipy.io import wavfile
from scipy.signal import resample
r = 48000; bed = np.load('work/bed.npy'); n = len(bed)
o = np.array(json.load(open('audio/notes.json'))['notes']); N = o-o[0]+.15
def take(name, speed=1.0):
    x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'audio/{name}.ogg','-ac','1','-ar',str(r),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    x = resample(x, int(len(x)/speed)); x = x/abs(x).max(); return x, int(abs(x).argmax())
# what is pressed, when, how loud (dB under full scale), how high, and where on the screen
relief, radius = (N[34], N[36]+.1), (N[38]+.12, N[40]+.05)
cues = [('click_002',relief[0],-23,1.0,-.16),('select_001',relief[1]+.02,-32,.9,.16),('click_002',radius[0],-23,1.06,0),('select_001',radius[1]+.02,-32,.95,.16),
        ('click_002',N[42],-21,1.12,.02),('click_002',N[43],-21,1.19,.05),('click_002',N[44],-21,1.26,.08)]
fx = np.zeros((n,2)); log = []
for name, at, db, speed, pan in cues:
    x, peak = take(name, speed); i = int(round(at*r))-peak; x = x*10**(db/20); a = (pan+1)*np.pi/4
    fx[i:i+len(x)] += np.stack([x*np.cos(a),x*np.sin(a)],1)*np.sqrt(2)*.7071*1.2; log.append(dict(frame=int(round(at*60)),action=name))
def lufs(x):
    wavfile.write('work/_.wav', r, x.astype(np.float32)); t = subprocess.run(['ffmpeg','-hide_banner','-i','work/_.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',t)[-1])
l, p = lufs(bed); g = min(-16.0-l, -2.0-p); print('piano', l, 'LUFS, peak', p, '→ gain', round(g,1))
mix = bed*10**(g/20)+fx; print('mix', lufs(mix)); wavfile.write('work/mix.wav', r, mix.astype(np.float32)); wavfile.write('work/effects.wav', r, fx.astype(np.float32)); json.dump(log, open('work/cues.json','w'))
