# 음식 그림 -> 입체. python3 relief.py 그림 칸이름들(2x2) 나올곳
import sys,json,numpy as np,onnxruntime as ort
from PIL import Image,ImageFilter
from scipy import ndimage as N
import os;KS=float(os.environ.get('KS','.8'))
SS=ort.InferenceSession('/tmp/fq/model-f6b98070.onnx');IN=SS.get_inputs()[0].name
def depth(im):
    a=np.asarray(im.convert('RGB').resize((384,384),Image.BICUBIC),np.float32)/255
    a=(a-[.485,.456,.406])/[.229,.224,.225];d=SS.run(None,{IN:a.transpose(2,0,1)[None].astype(np.float32)})[0][0]
    return np.asarray(Image.fromarray(d).resize(im.size,Image.BICUBIC))
def cut(im,sz=640):
    im=im.convert('RGB');im=im.resize((sz,sz),Image.LANCZOS);a=np.asarray(im).astype(int);e=np.concatenate([a[:6].reshape(-1,3),a[-6:].reshape(-1,3),a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3)]);b=np.median(e,0)
    near=np.abs(a-b).max(2)<11;L,k=N.label(near);ids=set(np.unique(np.concatenate([L[0],L[-1],L[:,0],L[:,-1]])))-{0};bg=np.isin(L,list(ids))
    sz_=N.sum(near,L,range(k+1));
    m=~bg;m=N.binary_opening(m,iterations=2);L2,k2=N.label(m);s=N.sum(m,L2,range(1,k2+1));m=L2==1+int(np.argmax(s));m=N.binary_fill_holes(m);m=N.gaussian_filter(m.astype(float),1.6)>.55
    return im,m
def mesh(im,m,th,G=72,ho=.9):
    S=im.size[0];d=depth(im);ys,xs=np.where(m);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();W=x1-x0
    v=lambda y:(y1-y)/W;u=lambda x:(x-(x0+x1)/2)/W;c,s=np.cos(th),np.sin(th)
    er=N.binary_erosion(m,iterations=6);yy,xx=np.where(er);up=yy<y0+(y1-y0)*.66;yy,xx=yy[up],xx[up];V=v(yy);M=d[yy,xx];sl=np.polyfit(V,M,1)[0]
    k=(-c/s)/sl if sl<0 else .9/(M.max()-M.min());k=min(k,1.6/(d[er].max()-d[er].min()))*KS
    # 가장자리는 안쪽 값으로
    idx=N.distance_transform_edt(~er,return_distances=False,return_indices=True);D=d[idx[0],idx[1]];D=N.gaussian_filter(D,1.2)
    Y,X=np.mgrid[0:S,0:S];H=v(Y)*c+(k*D)*s;bot=np.percentile(H[er],.5);H=H-bot;Z=-v(Y)*s+(k*D)*c
    return dict(H=H,Z=Z,U=u(X),box=(x0,y0,x1,y1),k=k,d=d)
def build(im,m,th,G=72):
    q=mesh(im,m,th);x0,y0,x1,y1=q['box'];W=x1-x0;st=W/G;gx=np.arange(x0-st,x1+st*1.5,st);gy=np.arange(y0-st,y1+st*1.5,st);S=im.size[0]
    dil=N.binary_dilation(m,iterations=int(st*.75));idx={};P=[];T=[];F=[]
    cl=lambda a:np.clip(a.round().astype(int),0,S-1);IX,IY=cl(gx),cl(gy);ok=dil[np.ix_(IY,IX)]
    for j in range(len(gy)):
        for i in range(len(gx)):
            if ok[j,i]:
                a,b=IY[j],IX[i];idx[j,i]=len(P);P.append([q['U'][a,b],q['H'][a,b],q['Z'][a,b]]);T.append([b/S,1-a/S])
    for j in range(len(gy)-1):
        for i in range(len(gx)-1):
            k=[idx.get(t) for t in((j,i),(j+1,i),(j+1,i+1),(j,i+1))]
            if None not in k:F+=[k[0],k[1],k[2],k[0],k[2],k[3]]
    P=np.array(P);P[:,2]-=(P[:,2].min()+P[:,2].max())/2;return P,np.array(T),F,q
if __name__=='__main__':
    src,names,out,deg=sys.argv[1],sys.argv[2].split(','),sys.argv[3],float(sys.argv[4]);I=Image.open(src).convert('RGB');w,h=I.size;n=2;R={}
    for t,nm in enumerate(names):
        c=I.crop((t%n*w//n,t//n*h//n,(t%n+1)*w//n,(t//n+1)*h//n));im,m=cut(c);P,T,F,q=build(im,m,np.radians(deg))
        a=np.asarray(im).copy();er=N.binary_erosion(m,iterations=3);ix=N.distance_transform_edt(~er,return_distances=False,return_indices=True);a=a[ix[0],ix[1]];al=N.gaussian_filter(N.binary_erosion(m,iterations=1).astype(float),.9)
        Image.fromarray(np.dstack([a,(al*255).astype('uint8')])).save(f'{out}/{nm}.png');R[nm]=dict(p=P.round(4).ravel().tolist(),t=T.round(4).ravel().tolist(),i=F);print(nm,'k',round(q['k'],4),'h',P[:,1].max().round(3),'z',np.ptp(P[:,2]).round(3),len(F)//3)
        dd=q['d'];Image.fromarray(((dd-dd.min())/np.ptp(dd)*255).astype('uint8')).save(f'{out}/{nm}_d.png')
    json.dump(R,open(f'{out}/m.json','w'))
