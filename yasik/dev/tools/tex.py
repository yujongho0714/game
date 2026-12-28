# 바닥 돌, 나무결, 천, 찰흙 질감을 계산으로 만듦(이어 붙여도 티 안 나게)
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,zoom
rng=np.random.default_rng(5)
def noise(n,s,seed=0):
    a=np.random.default_rng(seed).normal(size=(n,n));f=G(a,s,mode='wrap');return (f-f.min())/(f.max()-f.min())
def fbm(n,s,seed):return sum(noise(n,s/2**i,seed+i)*.5**i for i in range(4))/1.875
N=1024
# ── 돌바닥: 벽돌식 돌, 모서리 둥글게, 색 제각각
R,C=12,6;H=np.zeros((N,N));V=np.zeros((N,N));T=np.zeros((N,N));yy,xx=np.mgrid[0:N,0:N]
wob=(fbm(N,60,1)-.5)*22;wob2=(fbm(N,60,9)-.5)*22
y=(yy+wob)%N;x=(xx+wob2)%N;row=(y/(N/R)).astype(int)%R;fy=(y/(N/R))%1
off=np.array([0 if r%2 else .5 for r in range(R)])+rng.uniform(-.08,.08,R);u=(x/(N/C)+off[row])%C;col=u.astype(int)%C;fx=u%1
gx=np.minimum(fx,1-fx)*(N/C);gy=np.minimum(fy,1-fy)*(N/R)
d=np.minimum(gx,gy);d=np.where((gx<16)&(gy<16),16-np.hypot(16-gx,16-gy),d)
h=np.clip((d-4)/13,0,1);h=h*h*(3-2*h)
val=rng.uniform(.78,1.1,(R,C))[row,col];til=rng.uniform(-.25,.25,(R,C))[row,col]
H=h*(1+.18*til)+.22*(fbm(N,14,3)-.5)*h+.05*(fbm(N,3,4)-.5)
base=np.array([98,104,116.]);warm=np.array([116,108,104.]);mixw=rng.uniform(0,1,(R,C))[row,col][...,None]
alb=(base*(1-mixw)+warm*mixw)*val[...,None]*(.78+.44*fbm(N,18,7))[...,None]
alb=alb*(.46+.54*h)[...,None]
Image.fromarray(np.clip(alb,0,255).astype('u1')).save('dist/a/stone.jpg',quality=86)
def nrm(H,k):
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))*k;gy=(np.roll(H,-1,0)-np.roll(H,1,0))*k;n=np.dstack([-gx,gy,np.ones_like(H)]);n/=np.linalg.norm(n,axis=2,keepdims=True);return n
rough=np.clip(.55+.35*(1-h)-.28*(noise(N,90,21)>.55)*1.0+.25*(fbm(N,10,8)-.5),.12,1);rough=G(rough,3,mode='wrap')
n=nrm(G(H,1.2,mode='wrap'),9);Image.fromarray(np.clip(np.dstack([n[...,0]*127+128,n[...,1]*127+128,rough*255]),0,255).astype('u1')).save('dist/a/stone_n.jpg',quality=88)
# ── 찰흙(R) · 나무결(G) · 천(B) · 512
M=512;clay=.5+(fbm(M,22,31)-.5)*.9+(fbm(M,3,35)-.5)*.35
g=noise(M,1,41);yy,xx=np.mgrid[0:M,0:M];ring=np.sin((yy+ (noise(M,70,42)-.5)*150)/M*2*np.pi*13+ (noise(M,30,43)-.5)*5)
lines=np.random.default_rng(4).normal(size=(M,M));lines=G(lines,(0.8,42),mode='wrap');lines=(lines-lines.mean())/lines.std()
wood=.56+.13*ring+.12*np.clip(lines,-2.5,2.5)
fab=.5+.16*np.sin(xx/M*2*np.pi*64)*np.sin(yy/M*2*np.pi*64)+(fbm(M,26,51)-.5)*.7
Image.fromarray(np.clip(np.dstack([clay,wood,fab])*255,0,255).astype('u1')).save('dist/a/mat.png')
