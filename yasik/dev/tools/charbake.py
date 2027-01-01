# 앞·옆·뒤 그림 → 입체 조각 + 구운 그림. dist/a/ch3.webp + src/ch3.json
import json,numpy as np
from PIL import Image
from scipy import ndimage as nd
PI=np.pi;A='art/char/'
def load(n):
    a=np.asarray(Image.open(A+n+'.png').convert('RGB')).astype(float)[:,:1392];d=a[...,1]-np.maximum(a[...,0],a[...,2]);k=1-np.clip((d-28)/60,0,1);hard=k>.5
    hard=nd.binary_erosion(hard,iterations=2);i=nd.distance_transform_edt(~hard,return_distances=False,return_indices=True);return a[i[0],i[1]],k
def samp(im,x,y):return np.stack([nd.map_coordinates(im[...,c],[y,x],order=1,mode='nearest') for c in range(3)],-1) if im.ndim==3 else nd.map_coordinates(im,[y,x],order=1,mode='constant')
S=1.27/658;Y0=726
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
AT=Image.new('RGBA',(1024,2048));J={};cur=[0,0,0]
def place(w,h):
    if cur[0]+w>1024:cur[0]=0;cur[1]+=cur[2];cur[2]=0
    r=(cur[0],cur[1]);cur[0]+=w;cur[2]=max(cur[2],h);assert cur[1]+h<=2048,'넘침';return r
def ext(k,x0,x1,ys):
    L,R=[],[]
    for y in ys:
        r=np.where(k[int(round(y)),int(x0):int(x1)]>.5)[0];L.append(x0+r[0] if len(r) else np.nan);R.append(x0+r[-1]+1 if len(r) else np.nan)
    f=lambda v:np.interp(np.arange(len(v)),np.where(~np.isnan(v))[0],np.array(v)[~np.isnan(v)]);return f(np.array(L,float)),f(np.array(R,float))
def loft(name,ys,L,R,F,B,cz,tex,W,H,cols=40,rows=None,mix=.45,sq=2.0,xf=None,alpha=False,rev=0,sidew=(66,80),close=(0,0),keep=None):
    """ys: 줄의 그림 y(보간용), L,R 앞그림 x 경계, F,B 깊이(px, 앞+ 뒤-). tex(view,u/-1~1,y,z)->rgb,a"""
    rows=rows or len(ys)-1;n=len(ys);tv=np.linspace(0,1,rows+1);yi=np.interp(tv,np.linspace(0,1,n),ys);g=lambda q:np.interp(tv,np.linspace(0,1,n),q);l,r,f,b=g(L),g(R),g(F),g(B)
    th=np.linspace(-PI,PI,cols+1);P=[];U=[];w0,h0=place(W,H)
    for i in range(rows+1):
        cx=(l[i]+r[i])/2;rx=(r[i]-l[i])/2
        for t in th:
            s,c=np.sin(t),np.cos(t);e=2/sq;X=cx+rx*np.sign(s)*abs(s)**e;Z=(f[i] if c>0 else -b[i])*abs(c)**e;P.append([X,yi[i],Z]);U.append([(w0+1+(t+PI)/(2*PI)*(W-2))/1024,1-(h0+1+tv[i]*(H-2))/2048])
    I=[]
    for i in range(rows):
        for j in range(cols):a=i*(cols+1)+j;b_=a+cols+1;I+=[a,b_,a+1,b_,b_+1,a+1]
    if rev:I=[v for i in range(0,len(I),3) for v in(I[i],I[i+2],I[i+1])]
    # 굽기
    tt=(np.arange(W)-1)/(W-2)*2*PI-PI;vv=np.clip((np.arange(H)-1)/(H-2),0,1);T,V=np.meshgrid(tt,vv);yy=np.interp(V,np.linspace(0,1,n),ys);l2,r2,f2,b2=[np.interp(V,np.linspace(0,1,n),q) for q in(L,R,F,B)];cx=(l2+r2)/2;rx=(r2-l2)/2
    at=np.abs(T);fr=at<PI/2;ang=np.where(fr,at,PI-at);m=np.sign(T)*((1-mix)*np.sin(ang)+mix*ang/(PI/2))*.955;zz=np.where(np.cos(T)>0,f2,b2)*np.cos(T)
    cf,af=tex('f',cx+rx*m,yy,zz);cb,ab=tex('b',cx+rx*m,yy,zz);wf=1-sm(np.degrees(at),84,96);col=cf*wf[...,None]+cb*(1-wf[...,None]);al=af*wf+ab*(1-wf)
    q=tex('s',cx,yy,zz)
    if q is not None:
        cs,as_=q;d=np.degrees(ang);ws=sm(d,*sidew)*.999;col=col*(1-ws[...,None])+cs*ws[...,None];al=al*(1-ws)+as_*ws
    al=al if alpha else np.ones_like(al);AT.paste(Image.fromarray(np.dstack([np.clip(col,0,255),al*255]).astype('uint8'),'RGBA'),(w0,h0));P=np.array(P,float)
    if xf:P=xf(P)
    else:P=np.stack([(P[:,0]-262.5)*S,(Y0-P[:,1])*S,P[:,2]*S],1)
    J[name]={'p':[round(float(v),4) for v in P.ravel()],'u':[round(float(v),4) for v in np.array(U).ravel()],'i':I,'a':int(alpha)};return P
ref,rk=load('boy_ref');bald,bk=load('boy_bald')
CX=262.5;BX=1132;SZ=722
# ── 머리(민머리 그림). 그림 자리 → ref 자리: x=(X-255)*q+CX, y=(Y-447)*q+278
q=.59;ys=np.concatenate([[156.5,158,162,169],np.linspace(178,540,34),[550,557,562,565.5]]);L,R=ext(bk,55,255,ys)[0],ext(bk,255,456,ys)[1]
ear=(ys>392)&(ys<502);ok=~ear;L=np.interp(ys,ys[ok],L[ok]);R=np.interp(ys,ys[ok],R[ok]);hw=nd.gaussian_filter1d((R-L)/2,1.0);hw[0]=6;L,R=255-hw,255+hw
sl,sr=ext(bk,505,895,ys);ns=(ys>432);sl2=np.interp(ys,[156,200,330,440,490,515,535,550,566],[690,585,531,545,556,574,602,636,682]);sl=np.minimum(sl2,np.where(ns,sl2,sl));sr=np.where(ys>500,np.interp(ys,[500,566],[820,705]),sr);czs=705;F=np.maximum(czs-sl,4);B=np.maximum(sr-czs,4);F[0]=B[0]=6
def th_(v,x,y,z):
    if v=='f':return samp(bald,x,y),1+0*y
    if v=='b':return samp(bald,1139-(x-255),y),1+0*y
    return samp(bald,np.clip(czs-z*.96,530,880),y),1+0*y
loft('head',ys,L,R,F,B,0,th_,512,384,cols=56,xf=lambda P:np.stack([(P[:,0]-255)*q*S,(Y0-((P[:,1]-447)*q+278))*S,(P[:,2]*q+(SZ-((czs-513)*q+606)))*S],1),mix=.25,sidew=(68,82))
# 귀: 옆그림 귀를 볼록하게
w0,h0=place(64,96);gx,gy=np.meshgrid(np.linspace(712,774,64),np.linspace(396,494,96));AT.paste(Image.fromarray(np.dstack([np.clip(samp(bald,gx,gy),0,255),0*gx+255]).astype('uint8'),'RGBA'),(w0,h0))
J['earuv']=[w0/1024,1-h0/2048,64/1024,96/2048]
# ── 몸통: 겨드랑이 안쪽만
ys=np.array([343,352,362,375,395,420,450,480,500,512,530,560,584,589]);L=np.array([226,212,200,191,189,188,187,186,184,182,180,177,175,178.]);R=2*CX-L
F=np.array([14,26,36,44,54,62,66,66,68,76,78,80,82,78.]);B=np.array([22,30,34,38,40,41,42,44,44,42,41,41,41,38.])
def tb(v,x,y,z):
    if v=='f':return samp(ref,np.clip(x,178,348),y),1+0*y
    if v=='b':
        xx=np.clip(BX-(x-CX)*.95,1049,1214);c=samp(ref,xx,np.minimum(y,556));return c,1+0*y
loft('torso',ys,L,R,F,B,0,tb,512,256,cols=36,rows=20,sq=2.3)
# ── 팔(A자 → 아래로). 축: 어깨 (196,378) → 손끝 (82,527)
def arm(name,sh,tip,bsh,btip,mir):
    sh,tip,bsh,btip=map(np.array,(sh,tip,bsh,btip));ln=np.hypot(*(tip-sh));d=(tip-sh)/ln;nrm=np.array([-d[1],d[0]]);bl=np.hypot(*(btip-bsh));bd=(btip-bsh)/bl;bn=np.array([-bd[1],bd[0]]);tv=np.linspace(0,1,19);W0,W1=[],[]
    for t in tv:
        c=sh+d*ln*t;e=[]
        for o in(-1,1):
            k=0
            while k<34 and nd.map_coordinates(rk,[[c[1]+o*nrm[1]*k],[c[0]+o*nrm[0]*k]],order=1)[0]>.5:k+=.5
            e.append(min(k,[30,27,25,24,24,24,24,24,24,24,24,24,24,20,20,20,20,20,20][int(t*18)]))
        W0.append(-e[0]);W1.append(e[1])
    W0,W1=np.array(W0),np.array(W1);W0[-1]=-4;W1[-1]=4;dep=(W1-W0)/2;dep=np.where(tv>.74,dep*.72,dep);dep[:2]=dep[2];k=np.array([.45,.86,1.0]);mid=(W0+W1)/2;W0[:3]=mid[:3]+(W0[2]-mid[2])*k;W1[:3]=mid[:3]+(W1[2]-mid[2])*k;dep[:3]=dep[3]*k
    def ta(v,x,y,z):
        c0=np.interp(y,tv,(W0+W1)/2);hw=np.interp(y,tv,(W1-W0)/2);x=c0+np.clip((x-c0)/np.maximum(hw,1),-.74,.74)*hw
        if v=='f':p=sh[:,None,None]+d[:,None,None]*y*ln+nrm[:,None,None]*x
        elif v=='b':p=bsh[:,None,None]+bd[:,None,None]*y*bl-bn[:,None,None]*x
        else:return None
        return samp(ref,p[0],p[1]),1+0*y
    g=-1 if mir else 1
    loft(name,tv,W0,W1,dep,dep,0,ta,160,224,cols=20,rows=18,rev=1,xf=lambda P:np.stack([P[:,0]*S*(-1 if nrm[0]<0 else 1),-P[:,1]*ln*S,P[:,2]*S],1))
arm('armL',(198,380),(80,527),(1196,380),(1315,527),0);arm('armR',(327,380),(445,527),(1068,380),(950,527),1)
# ── 다리
def leg(name,x0,x1,bx0,bx1):
    ys=np.array([560,585,600,620,640,655,662,668,676,686,696,706,716,722,725.]);l,r=ext(rk,x0,x1,np.maximum(ys,592));cx=(l+r)/2
    dF=np.array([38,38,37,36,35,35,32,30,42,58,70,78,80,80,76.]);dB=np.array([38,38,36,35,34,34,26,25,27,28,28,28,27,26,24.])
    def tl(v,x,y,z):
        y=np.maximum(y,592)
        if v=='f':return samp(ref,x,y),1+0*y
        if v=='b':return samp(ref,np.clip(bx0+(bx1-bx0)*(1-(x-x0)/(x1-x0)),bx0+5,bx1-5),y),1+0*y
        c=samp(ref,np.clip(707-z*.93,np.where(y>664,646,678),744),np.where(y>664,y,np.minimum(y,655)));return c,1+0*y
    c=(x0+x1)/2;loft(name,ys,l,r,dF,dB,0,tl,224,224,cols=28,rows=24,sq=2.2,sidew=(50,70),xf=lambda P:np.stack([(P[:,0]-c)*S,(585-P[:,1])*S,P[:,2]*S],1));return c
J['lx']=[(leg('legL',172,251,1140,1221)-CX)*S,(leg('legR',274,353,1044,1112)-CX)*S];J['ly']=(Y0-585)*S;J['ax']=[(198-CX)*S,(327-CX)*S];J['ay']=(Y0-380)*S
# ── 머리카락(가발 그림)
import os
if os.path.exists(A+'boy_hair.png'):exec(open('tools/charhair.py').read())
AT.save('dist/a/ch3.webp',quality=92,method=6,exact=True);AT.save('/tmp/v28/ch3.png');json.dump(J,open('src/ch3.json','w'),separators=(',',':'));print('맨 아래',cur,os.path.getsize('dist/a/ch3.webp')//1024,'KB',os.path.getsize('src/ch3.json')//1024,'KB')
