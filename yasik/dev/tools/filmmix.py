import json,subprocess,numpy as np,os,sys,soundfile as sf
L=json.load(open('/tmp/film_log.json'));FPS=20;n=len(os.listdir('/tmp/film'));dur=n/FPS;sr=44100;mix=np.zeros((int(dur*sr)+sr*4,2))
def rd(f,ss=0,t=None):
    c=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss else [])+['-i',f'dist/s/{f}.mp3']+(['-t',str(t)] if t else [])+['-f','f32le','-ac','2','-ar',str(sr),'-'];return np.frombuffer(subprocess.run(c,capture_output=True).stdout,np.float32).reshape(-1,2)
M={'pour':'pour_1','plop':'fill_1','flip':'flip_1','drop':'drop_1','bag':'bag_1','packed':'ding','ding':'ding','done':'ding','cust':'bell','serve':'cash_1','open':'el_lvup1','step':'step_1','iced':'drop_2'};C={}
for f,k,a in L:
    if k in M:
        w=C.setdefault(M[k],rd(M[k]));i=int(f/FPS*sr);g=(.6 if a else 1.)*(.45 if k in('done','ding') else 1);w=w[:len(mix)-i];mix[i:i+len(w)]+=w*g
b=rd('bgm_b',0,dur)[:int(dur*sr)];mix[:len(b)]+=b*.12
mix=mix[:int(dur*sr)];mix*=.8/np.abs(mix).max();mix[-sr:]*=np.linspace(1,0,sr)[:,None];sf.write('/tmp/film.wav',mix,sr)
subprocess.run(['ffmpeg','-v','error','-y','-framerate','20','-i','/tmp/film/%05d.jpg','-i','/tmp/film.wav','-vf','scale=1280:720:flags=lanczos,format=yuv420p','-c:v','libx264','-crf','19','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',sys.argv[1]],check=True)
