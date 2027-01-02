# 오프닝 소리 만들기: CC0 녹음(빗소리, 물 튀김, 발소리)을 섞고, 시작 소리는 직접 만듦(다장조, 준비 노래와 같은 조)
import subprocess,numpy as np
from scipy.signal import butter,sosfilt
R=44100;P='x_game-sound-effects-0.2.6.tgz/package/public/sounds/'
rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
flt=lambda a,t,f:sosfilt(butter(2,f,t,fs=R,output='sos'),a)
def out(a,n,br='96k'):
    a=np.asarray(a);ch=1 if a.ndim==1 else 2;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac',str(ch),'-i','-','-b:a',br,n],input=a.astype(np.float32).tobytes(),check=True);print(n,round(len(a)/R,2),'초 최대',round(float(np.abs(a).max()),2))
# 비: 이음매 없이 도는 12초. 앞뒤 0.5초 여유
a=rd(P+'opengameart/rain-1.mp3');a=a[int(.3*R):int(13.8*R)];a=flt(flt(a,'high',180),'low',6500)
L=12*R;X=int(1.2*R);w=np.linspace(0,1,X);lp=a[:L].copy();lp[:X]=a[:X]*np.sqrt(w)+a[L:L+X]*np.sqrt(1-w)
d=rd(P+'opengameart/rain-3.mp3');rng=np.random.default_rng(4)
lr=np.stack([lp,np.roll(lp,int(5.3*R))],1)*.8
for i in range(11): # 가까이 떨어지는 물방울 조금
    t=rng.integers(0,L);s=rng.integers(0,len(d)-int(.5*R));q=flt(d[s:s+int(.5*R)],'high',900)*np.hanning(int(.5*R))*.5;ix=(t+np.arange(len(q)))%L;p=rng.uniform(.25,.75);lr[ix,0]+=q*(1-p);lr[ix,1]+=q*p
lr*=.5/np.abs(lr).max();h=R//2;out(np.concatenate([lr[-h:],lr,lr[:h]]),'rain.mp3','112k')
# 빗길 발소리 네 가지: 구두 소리 살짝 + 얕은 물 찰박. 찐득한 소리가 아니게 높고 짧게
def piece(f,s,n,hp,lpf):
    a=rd(f);i=int(s*R);b=a[i:i+int(n*R)];b=flt(flt(b,'high',hp),'low',lpf);e=np.ones(len(b));k=int(.004*R);e[:k]=np.linspace(0,1,k);e*=np.exp(-np.arange(len(b))/R/(n*.33));return b*e
S=[('splash-5',0,.34),('splash-2',.02,.32),('splash-4',.08,.22),('splash-1',0,.30)]
for i,(f,s,n) in enumerate(S):
    o=np.zeros(int(.42*R));c=flt(rd(P+f'impact-sounds/footstep_concrete_00{i}.mp3'),'low',1900);o[:len(c)]+=c*.55/np.abs(c).max()
    for k,(g,dl) in enumerate([(.62,.012),(.20,.075)]):
        q=piece(P+f'opengameart/{S[(i+k)%4][0]}.mp3',S[(i+k)%4][1],S[(i+k)%4][2],520,5200);q/=np.abs(q).max();j=int(dl*R);q=q[:len(o)-j];o[j:j+len(q)]+=q*g
    o[-800:]*=np.linspace(1,0,800);out(o*.8/np.abs(o).max(),f'wstep_{i+1}.mp3')
# 시작 소리: 간판 글자 넷이 켜질 때(0.55초부터 0.14초마다) 한 음씩, 1.25초에 환한 화음
N=int(4.6*R);o=np.zeros((N,2));T=np.arange(N)/R
def bell(t0,m,v,p=.5,dec=1.1):
    f=440*2**((m-69)/12);n=int(t0*R);t=T[:N-n];y=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/(dec*k)) for r,a,k in[(1,1,1),(2.0,.32,.6),(3.01,.12,.35),(5.4,.07,.12)]);y*=np.minimum(1,t/.003)*v;o[n:,0]+=y*np.sqrt(1-p);o[n:,1]+=y*np.sqrt(p)
def pad(t0,m,v,p):
    f=440*2**((m-69)/12);n=int(t0*R);t=T[:N-n];y=sum(np.sin(2*np.pi*f*(1+dt)*t*h+h)/h**1.7 for h in(1,2,3,4) for dt in(-.0022,.0022))*np.minimum(1,t/.07)*np.exp(-t/1.15)*v;o[n:,0]+=y*np.sqrt(1-p);o[n:,1]+=y*np.sqrt(p)
r=int(.55*R);nz=flt(rng.standard_normal(r),'band',[900,4200])*np.linspace(0,1,r)**3*.05;o[:r]+=nz[:,None]
for i,m in enumerate([67,72,76,79]):bell(.55+i*.14,m,.20,.3+.13*i,.7)
for m,p in[(48,.5),(55,.4),(64,.35),(67,.65),(72,.5)]:pad(1.25,m,.052,p)
for m,v,p in[(84,.20,.5),(79,.12,.35),(76,.11,.65)]:bell(1.25,m,v,p,1.5)
for i,m in enumerate([88,91,96]):bell(1.43+i*.11,m,.065,.7-.2*i,.9)
for dl,g in[(.083,.20),(.131,.15),(.197,.10),(.271,.07)]:
    k=int(dl*R);o[k:]+=o[:-k][:,::-1]*g
o[-R//2:]*=np.linspace(1,0,R//2)[:,None];out(np.tanh(o*1.5/np.abs(o).max())*.72,'opening.mp3','112k')
