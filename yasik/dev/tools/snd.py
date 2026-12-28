import json,glob,subprocess,numpy as np,os
d=json.load(open(glob.glob('/tmp/claude-tool-results/*/toolu_01A6Hm8CpJuEenGQDcTRuZiC*')[0]))
ids="lUmtGPPG532ClfrbMfC8 bxla4NjbLXgzf5GRcmsw q1IWQCGpe0zkXLzn6p9k IyLu3Umosjr02x7UlnRL OkYrSW7pOWV3u1bCAcdF GoJAuoetIibpcmtdOnea jXp6nY1vAatbcrFyziGz 9QZXuaTFIpasD8E18WPw fqb80VPsP26CG0578GQ3 izE1yRGYeEGCyfsCkJZp fwhEit0yh3cnh6aC669h 3H5lI1flV5yFTgr8xtbb".split()
nm=[a+b for a in ['pour','flip','plop','tss','drop','broth'] for b in '12'];M=dict(zip(ids,nm));SR=44100
for g in d['generation_links']: subprocess.run(['curl','-sSL','-o','m_'+M[g['generation_id']]+'.src',g['download_url']])
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'f4').copy()
def env(a,w=.03):
    n=int(SR*w);k=len(a)//n;return np.sqrt((a[:k*n].reshape(k,n)**2).mean(1)+1e-12)
db=lambda x:20*np.log10(x+1e-9)
def proc(src,out,target,maxlen):
    a=load(src);e=env(a);pk=e.max();on=np.argmax(e>pk*.12);s=max(0,int((on*.03-.012)*SR));a=a[s:s+int(maxlen*SR)]
    a*=10**(target/20)/env(a).max();a=np.tanh(a*1.05)/1.02;f=int(.05*SR);a[-f:]*=np.linspace(1,0,f);a[:60]*=np.linspace(0,1,60)
    a.astype('f4').tofile('/tmp/x.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/x.f32','-b:a','96k',out])
    b=load(out);S=np.abs(np.fft.rfft(b));f=np.fft.rfftfreq(len(b),1/SR);return round(len(b)/SR,2),'loudest %.0f'%db(env(b).max()),'peak %.0f'%db(np.abs(b).max()),'centroid',int((S*f).sum()/S.sum())
for n in nm:
    a=load('m_'+n+'.src');e=env(a);print(n,'raw loudest %.0f dB'%db(e.max()),'env',''.join(str(min(9,int(9*x/e.max()))) for x in e))
for n in ['bag','cash','scrape','sizzle','street']:
    a=load('n_'+n+'.src');print(n,'raw loudest %.0f'%db(env(a).max()))
if os.environ.get('GO'):
    P=json.loads(os.environ['GO'])
    for o,(s,t,l) in P.items(): print(o,proc(s+'.src','../dist/s/n_'+o+'.mp3',t,l))
