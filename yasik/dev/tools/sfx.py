import subprocess,numpy as np,glob,os
SR=44100;V='/home/claude/v2/';G=V+'game-sound-effects/package/public/sounds/';F=V+'_fastmotion_sfx/package/sounds/';O='/home/claude/foodstreet/dist/s/'
def load(f,af=''):
    m=glob.glob(f) or glob.glob(G+'*/'+f+'.mp3') or glob.glob(F+'*/'+f+'.flac');assert m,f
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',m[0]]+(['-af',af] if af else [])+['-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'f4').copy()
def lvl(a):n=SR//40;k=max(1,len(a)//n);return np.sqrt((a[:k*n].reshape(k,n)**2).mean(1)).max() if len(a)>n else np.abs(a).max()
def cut(a,s,d,fi=.01,fo=.12):
    a=a[int(s*SR):int((s+d)*SR)].copy();i=min(len(a)//3,int(fi*SR));o=min(len(a)//2,int(fo*SR));a[:i]*=np.linspace(0,1,i);a[-o:]*=np.linspace(1,0,o)**1.5;return a
def trim(a):
    e=np.abs(a);w=np.where(e>e.max()*.06)[0];return a[max(0,w[0]-200):]
def nrm(a,db=-15):return a*10**(db/20)/lvl(a)
def mix(*ps):
    L=max(int(t*SR)+len(a) for a,t in ps);o=np.zeros(L,'f4')
    for a,t in ps:i=int(t*SR);o[i:i+len(a)]+=a
    return o
def pitch(a,r):x=np.arange(0,len(a)-1,r);return np.interp(x,np.arange(len(a)),a).astype('f4')
def out(n,a,db=-15):
    a=nrm(a,db);p=np.abs(a).max()
    if p>.89:a=np.tanh(a*1.1/ max(1,p/1.1))
    a.astype('f4').tofile('/tmp/x.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/x.f32','-b:a','112k',O+n+'.mp3']);print(n,round(len(a)/SR,2),end=' | ')
siz=lambda i,s,d,fo=.35:cut(load('frying_sizzle-%d'%i),s,d,.02,fo)
soft='lowpass=f=3600'
P=[pitch(cut(load('water_flow-2',soft),1.2,.95,.06,.3),.86),cut(trim(load('pour-1')),0,.9,.005,.3),pitch(cut(load('water_flow-3','lowpass=f=2600'),2.,.9,.08,.35),.75)]
for i,a in enumerate(P):out('pour_%d'%(i+1),mix((nrm(a,-15),0),(nrm(siz([2,4,2][i],3+i,.8,.6),-23),.35)),-16)
for i,(n,r,t) in enumerate([('impactSoft_medium_000',1,'impactPlate_light_000'),('pop-small-in',.8,None),('handleSmallLeather',.9,'impactPlate_light_002')]):
    a=pitch(trim(load(n)),r);out('fill_%d'%(i+1),mix((nrm(a,-15),0),*([(nrm(trim(load(t)),-24),.09)] if t else [])),-17)
for i,(n,d,r) in enumerate([('metalPot3',.5,.85),('metalPot1',.5,.9),('impactPlate_heavy_001',.5,.8)]):
    out('flip_%d'%(i+1),mix((nrm(pitch(cut(trim(load(n)),0,d,.002,.2),r),-14),0),(nrm(siz(2,5,.7,.5),-21),.14)),-15)
for i,(n,a0) in enumerate([('frying_sizzle-2',2),('cooking-3',.2),('frying_sizzle-4',4)]):
    a=load(n,'highpass=f=250');L=4.0 if n=='cooking-3' else 7.0;x=int(.4*SR);s=int(a0*SR);b=a[s:s+int(L*SR)+x].copy();n_=len(b)-x;b[:x]=b[:x]*np.linspace(0,1,x)**.5+b[n_:]*np.linspace(1,0,x)**.5;b=b[:n_];b*=10**(-24/20)/np.sqrt((b**2).mean());b=np.clip(b,-.6,.6);out_=b;b.astype('f4').tofile('/tmp/x.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/x.f32','-b:a','96k',O+'sizzle_%d.mp3'%(i+1)])
for i,n in enumerate(['paper-1','page_turn-2','bookFlip2']):out('bag_%d'%(i+1),trim(load(n)),-17)
for i,(n,p) in enumerate([('paper-2','impactSoft_medium_001'),('page_turn-4','cloth3'),('paper-5','bookPlace2')]):out('drop_%d'%(i+1),mix((nrm(trim(load(n)),-17),.03),(nrm(trim(load(p)),-17),0)),-16)
for i,n in enumerate(['handleCoins','money-coin-drop','cash-1']):out('cash_%d'%(i+1),cut(trim(load(n)),0,1.0,.002,.25),-16)
for i,n in enumerate(['cloth3','handleSmallLeather','impactWood_light_002']):out('take_%d'%(i+1),trim(load(n)),-20)
for i,n in enumerate(['bookPlace2','impactWood_medium_001','footstep05']):out('put_%d'%(i+1),trim(load(n)),-18)
for i,n in enumerate(['bubbles-2','drip-3','splash-1']):out('broth_%d'%(i+1),cut(trim(load(n)),0,.6,.005,.2),-17)
out('tss',siz(2,1,1.0,.8),-19);out('scrape',mix((nrm(trim(load('drawKnife3')),-16),0),(nrm(trim(load('drawKnife3')),-17),.22)),-17);out('bin',trim(load('dropLeather')),-17)
out('ding',cut(trim(load('ding-1')),0,1.0,.002,.6),-21);out('warn',cut(trim(load('clock_tick-1')),0,.6),-19);out('bell',cut(trim(load('props-shop-bell')),0,1.1,.002,.5),-24);out('bad',pitch(trim(load('impactSoft_heavy_000')),.9),-19)
for i in range(3):out('step_%d'%(i+1),trim(load('footstep_wood_00%d'%i)),-26)
out('ui',trim(load('impactWood_light_000')),-19)
for f in glob.glob(O+'*'):
    b=os.path.basename(f)
    if b.startswith('n_') or b=='malang.mp3' or b in('el_bpop1.mp3','el_piece2.mp3','el_bell1.mp3','el_slap1.mp3','el_alarm4.mp3','el_ding1.mp3','el_chime_b1.mp3','el_wood1.mp3','el_click.mp3','el_swoosh1.mp3') or b.startswith('el_combo'):os.remove(f)
