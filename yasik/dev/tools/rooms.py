# 가게 바닥·벽 재질(높낮이까지): dist/a/rm_<이름>.webp, rm_<이름>_n.webp
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=np.random.default_rng(7);N=1024
def hx(c):return np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
def noise(s,seed,n=N,sx=1):  # 이어지는 잡음
    r=np.random.default_rng(seed);o=np.zeros((n,n));a=1;t=0
    for k in(0,1,2,3):
        m=max(2,int(s*2**k));g=r.random((m,max(2,int(m*sx))));g=np.pad(g,((0,1),(0,1)),mode='wrap');y=np.linspace(0,g.shape[0]-1,n,endpoint=False);x=np.linspace(0,g.shape[1]-1,n,endpoint=False);f=lambda v:(np.floor(v).astype(int),(lambda u:u*u*(3-2*u))(v%1));(yi,yu),(xi,xu)=f(y),f(x);v=(g[yi][:,xi]*(1-xu)+g[yi][:,xi+1]*xu)*(1-yu)[:,None]+(g[yi+1][:,xi]*(1-xu)+g[yi+1][:,xi+1]*xu)*yu[:,None];o+=v*a;t+=a;a*=.5
    return o/t
def save(n,C,H,st=3.0,size=N):
    hp=np.pad(H,2,mode='wrap');gx=(hp[2:-2,3:-1]-hp[2:-2,1:-3])*st;gy=(hp[3:-1,2:-2]-hp[1:-3,2:-2])*st;nz=1/np.sqrt(gx**2+gy**2+1);nm=np.dstack([-gx*nz,gy*nz,nz])*.5+.5
    Image.fromarray(np.clip(C,0,255).astype('uint8')).resize((size,size),Image.LANCZOS).save(f'dist/a/rm_{n}.webp',quality=86,method=6);Image.fromarray((nm*255).astype('uint8')).resize((size//2,size//2),Image.LANCZOS).save(f'dist/a/rm_{n}_n.webp',quality=88,method=6)
yy,xx=np.mgrid[0:N,0:N].astype(float)
def tiles(nx,ny,pick,gr,g=.05,bev=.10,var=.05,off=0,seed=1,spk=0,rough=.03):
    w,h=N/nx,N/ny;j=np.floor(yy/h).astype(int);x=(xx+(j%2)*off*w)%N;i=np.floor(x/w).astype(int);u,v=(x/w)%1,(yy/h)%1;asp=w/h;d=np.minimum(np.minimum(u,1-u)*asp,np.minimum(v,1-v));r=np.random.default_rng(seed);b=r.normal(0,var,(ny,nx))[j,i%nx];C=pick(i%nx,j)*(1+b)[...,None];big=noise(5,seed+3);fine=noise(90,seed+5);C*=(1+(big-.5)*.10+(fine-.5)*rough*2)[...,None]
    if spk:s=noise(200,seed+9);C=np.where((s>.68)[...,None],C*1.14,np.where((s<.33)[...,None],C*.84,C))
    k=np.clip((d-g)/.03,0,1)[...,None];edge=np.clip(1-(d-g)/bev,0,1);C*=(1-.10*edge**2)[...,None];G=hx(gr)*(1+(fine-.5)*.25)[...,None];H=np.clip((d-g)/bev,0,1)**.6*8+big*1.5+fine*.35;tilt=(r.normal(0,1.2,(ny,nx))[j,i%nx])*(u-.5)+(r.normal(0,1.2,(ny,nx))[j,i%nx])*(v-.5);return G*(1-k)+C*k,H+tilt*k[...,0]
def choose(cols,p,seed,nx,ny):
    r=np.random.default_rng(seed);A=r.choice(len(cols),(ny,nx),p=p);K=np.array([hx(c) for c in cols]);return lambda i,j:K[A[j,i]]
save('snack',*tiles(12,12,choose(['#eadbbd','#f0e4ca','#e3d1ae','#a9cbbb','#e8d5b0'],[.38,.28,.14,.06,.14],3,12,12),'#cdbd9f',g=.03,bev=.10,var=.03),st=1.6)
ck=lambda a,b:(lambda i,j:np.where(((i+j)%2==0)[...,None],hx(a),hx(b)))
save('burger',*tiles(4,4,ck('#efe4cf','#4b4b52'),'#8b847a',g=.012,bev=.03,var=.025,spk=1,seed=5),st=2.0)
save('chick',*tiles(4,4,ck('#f0dcae','#b9482f'),'#8d7a5c',g=.014,bev=.035,var=.04,spk=1,seed=8),st=2.0)
save('pizza',*tiles(4,4,ck('#dcb688','#bd6446'),'#9c6a4a',g=.008,bev=.03,var=.05,spk=1,seed=18),st=1.8)
save('wsnack',*tiles(6,6,choose(['#6fab9a','#7db8a6','#639e8e','#88c0ae'],[.4,.3,.2,.1],6,6,6),'#dfe8dc',g=.035,bev=.10,var=.05,seed=9))
save('wwhite',*tiles(6,12,choose(['#f3ede0','#ebe3d2','#f8f3e8'],[.5,.25,.25],4,6,12),'#b9ae9a',g=.05,bev=.12,var=.02,off=.5,seed=12))
save('wbrick',*tiles(6,16,choose(['#a5472f','#b4553a','#8f3b28','#bb6547'],[.4,.3,.2,.1],5,6,16),'#cdb89c',g=.07,bev=.16,var=.08,off=.5,seed=14,spk=1),st=4)
# 나무: 헤링본, 널마루, 세로 살
def grain(L,W_,seed,base):  # 길이 방향 L(0~1), 폭 W_
    n=noise(6,seed,sx=.15)
def wood(mode,cols,seed=2,pl=.0):
    r=np.random.default_rng(seed);C=np.zeros((N,N,3));H=np.zeros((N,N));K=[hx(c) for c in cols]
    if mode=='herr':
        q=N/16;ln=4  # 폭 q, 길이 ln*q
        gx=np.floor(xx/q).astype(int);gy=np.floor(yy/q).astype(int);k=(gx-gy)%(2*ln);hor=k<ln;a=np.where(hor,(gx-k),gx)%16;b=np.where(hor,gy,(gy-(2*ln-1-k)))%16;L=np.where(hor,(k+(xx/q)%1)/ln,((2*ln-1-k)+(yy/q)%1)/ln);V=np.where(hor,(yy/q)%1,(xx/q)%1);idx=(a*17+b*31+hor*7)%997;d=np.minimum(np.minimum(V,1-V),np.minimum(L,1-L)*ln)
    else:
        nc=8 if mode=='slat' else 7;q=N/nc;c=np.floor(xx/q).astype(int);V=(xx/q)%1;o=r.random(nc)[c%nc];rows=1 if mode=='slat' else 2;L0=(yy/N*rows+o)%rows;L=L0%1;idx=(c*13+np.floor(L0).astype(int)*29)%997;d=np.minimum(V,1-V) if mode=='slat' else np.minimum(np.minimum(V,1-V),np.minimum(L,1-L)*(N/rows/q))
    rv=np.random.default_rng(seed+1).random(997);rw=np.random.default_rng(seed+2).random(997);t=rv[idx];n1=noise(4,seed+4);wav=V*9+rw[idx]*40+2.2*np.sin(L*5+rw[idx]*9)+n1*3;gr=.5+.5*np.sin(wav*2.4+noise(40,seed+6)*2.5);fib=noise(160,seed+7)
    base=np.stack([K[int(i)%len(K)] for i in range(997)])[idx];C=base*(.90+.20*t)[...,None]*(1-.09*gr**2-.07*(fib-.5))[...,None];g=.014;k=np.clip((d-g)/.03,0,1);C=C*k[...,None]+base*.40*(1-k)[...,None];C*=(1+(noise(3,seed+8)-.5)*.14)[...,None];H=np.clip((d-g)/.09,0,1)**.6*6-gr*.5+fib*.6;return C,H
save('cafe',*wood('herr',['#b88a5e','#c09468','#ae8055','#bb8f63']),st=2.4)
save('wslat',*wood('slat',['#6d4630','#77503a','#5f3c29'],seed=5),st=5)
save('pub',*wood('plank',['#8a5a36','#7a4d2d','#966440','#6c4327'],seed=9),st=2.6)
# 골목 보도블록(젖음)
C,H=tiles(6,12,choose(['#a3907f','#b09c8a','#94816f','#bda994'],[.4,.3,.2,.1],9,6,12),'#6f6258',g=.05,bev=.14,var=.06,off=.5,seed=21,spk=1,rough=.08);w=np.clip((noise(3,33)-.52)*6,0,1)[...,None];save('bung',C*(1-.20*w),H*(1-.5*w[...,0]),st=3.2)
I=[Image.open(f'dist/a/rm_{n}.webp').resize((460,460)) for n in('snack','burger','cafe','bung','pub','chick','wsnack','wslat')];o=Image.new('RGB',(1840,920));[o.paste(a,((i%4)*460,i//4*460)) for i,a in enumerate(I)];o.save('/tmp/v28/rooms.png')
