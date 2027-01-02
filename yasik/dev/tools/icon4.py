# 안드로이드 둥근 아이콘: 갤럭시가 가운데 66%만 남기고 깎아도 간판과 얼굴이 다 들어오게. 원본은 tools/icon3_m512_src.png(덮어쓰지 말 것)
import numpy as np
from PIL import Image,ImageFilter
S=Image.LANCZOS;N=1024;src=Image.open('tools/icon3_m512_src.png').convert('RGB').resize((N,N),S)
a=np.asarray(src).astype(float);Y,X=np.mgrid[0:N,0:N]/N
r=np.hypot(X-.5,Y-.5)[...,None]
top=np.array([104,48,78.]);mid=np.array([122,56,92.]);bot=np.array([150,84,44.]);t=Y[...,None]
bg=np.where(t<.5,top+(mid-top)*t*2,mid+(bot-mid)*np.clip((t-.62)/.2,0,1));bg=bg*(1-.55*np.clip((r-.25)/.45,0,1))
k=int(N*.78);s=np.asarray(src.resize((k,k),S)).astype(float);y,x=np.mgrid[0:k,0:k]/k
# 그림 둘레를 둥글게 번지게 섞음
def sd(u,v,hw,hh,R):
    qx=np.abs(u-.5)-hw+R;qy=np.abs(v-.5)-hh+R;return np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-R
m=np.clip(-sd(x,y,.425,.425,.16)/.075,0,1);m=m*m*(3-2*m);o=(N-k)//2
b=bg[o:o+k,o:o+k];bg[o:o+k,o:o+k]=b*(1-m[...,None])+s*m[...,None]
Image.fromarray(bg.clip(0,255).astype('uint8')).resize((512,512),S).save('dist/icon4-m512.png',optimize=True)
