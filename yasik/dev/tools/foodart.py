# 제미나이로 뽑은 음식 그림(art/food) → dist/a/food.webp(한 장) + src/fa.json(자리, 윤곽, 높낮이)
import json,os,base64,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
A='art/food/';S=2048;out=[]
def im(n):return np.asarray(Image.open(A+n+'.png').convert('RGB')).astype(float)
def key(a):  # 자홍 배경이면 0
    r,g,b=a[...,0],a[...,1],a[...,2];m=np.minimum(r,b)-g;k=1-np.clip((m-50)/90,0,1);return k
def bleed(a,k):
    M=k<.97;i=nd.distance_transform_edt(nd.binary_dilation(M,iterations=2),return_distances=False,return_indices=True);q=a[i[0],i[1]];return q
def cell(a,r,c,n):h,w=a.shape[0]/n,a.shape[1]/n;return a[int(r*h)+3:int((r+1)*h)-3,int(c*w)+3:int((c+1)*w)-3]
def add(n,a,w,h,meta=None):out.append([n,Image.fromarray(np.clip(a,0,255).astype('uint8')).resize((w,h),Image.LANCZOS),meta or {}])
def crop(a):
    k=key(a);L,nl=nd.label(k>.5);sz=nd.sum(k>.5,L,range(1,nl+1));m=np.isin(L,[i+1 for i,s in enumerate(sz) if s>.02*max(sz)]);y,x=np.where(m);b=(y.min(),y.max()+1,x.min(),x.max()+1);q=bleed(a,np.where(m,k,0));return q[b[0]:b[1],b[2]:b[3]],m[b[0]:b[1],b[2]:b[3]]
def disc(n,a,sz,plate=0):
    q,m=crop(a);h,w=m.shape;s=max(h,w);g=np.asarray(Image.fromarray(np.clip(q,0,255).astype('uint8')).resize((sz,sz),Image.LANCZOS)).astype(float)
    if plate:
        pc=np.median(g[int(sz*.06):int(sz*.10),int(sz*.45):int(sz*.55)].reshape(-1,3),0) if plate==1 else np.array(plate);d=np.clip((np.abs(g-pc).max(-1)-22)/60,0,1);H=nd.gaussian_filter(d,sz*.018)*.75+.25*nd.gaussian_filter(d,sz*.05)
    else:
        l=g.mean(-1);l=nd.gaussian_filter(l,sz*.008);H=np.clip(.5+(l-nd.gaussian_filter(l,sz*.07))/110,0,1)
    R,C=22,64;B=[];
    for i in range(R+1):
        for j in range(C):t=i/R*.985;A_=j/C*2*np.pi;B.append(int(255*H[min(sz-1,int((.5+.5*t*np.sin(A_))*sz)),min(sz-1,int((.5+.5*t*np.cos(A_))*sz))]))
    rm=g[int(sz*.02):int(sz*.045),int(sz*.47):int(sz*.53)].reshape(-1,3).mean(0);add(n,g,sz,sz,{'h':base64.b64encode(bytes(B)).decode(),'c':'#%02x%02x%02x'%tuple(int(v) for v in rm)})
def piece(n,a,sz):
    q,m=crop(a);h,w=m.shape;N=30;c=[]
    for i in range(N+1):
        x=min(w-1,max(0,int(i/N*(w-1))));x=min(w-2,max(1,x));y=np.where(m[:,x])[0]
        if len(y)==0:c.append(c[-1] if c else [0,1]);continue
        c.append([round(float(y.min())/h,3),round(float(y.max()+1)/h,3)])
    k=sz/max(w,h);add(n,q,max(16,int(w*k)),max(16,int(h*k)),{'w':round(w/h,3),'o':c})
def sw(n,a,sz=176):add(n,a,sz,sz)
g=im('gimbap')
for i,n in enumerate(('gimbap','gimbap_cheese','gimbap_tuna','gimbap_mayo')):disc(n,cell(g,i//2,i%2,2),272)
P=[('d1',('tbk','ramen','ramenjp')),('d2',('bibimbap','gopch','cheolu')),('d3',('jeon','pasta','donkas')),('d4',('sundae','karaage','tomsl'))]
for f,L in P:
    a=im(f)
    for i,n in enumerate(L):disc(n,cell(a,i//2,i%2,2),320,1 if f in('d3','d4') and n!='jeon' else 0)
a=im('p1')
for i,n in enumerate('sdc tom pep lem sal tun tam shr egg chz lat pin bac liv ham'.split()):
    c=cell(a,i//4,i%4,4);(disc if n in('lat',) else piece)('p_'+n,c,176)
a=im('p2')
for i,n in enumerate('pizza steak omu donut waffle cake berry croi'.split()):piece('p_'+n,cell(a,i//3,i%3,3),232)
if os.path.exists(A+'p3.png'):
    a=im('p3')
    for i,n in enumerate('dru dry drs tem gma mnd hdg grp'.split()):piece('p_'+n,cell(a,i//3,i%3,3),232)
a=im('strip')
for i,n in enumerate('yel car spi ubu jid ham tna che'.split()):piece('t_'+n,cell(a,i//3,i%3,3),232)
a=im('s1');w=388
def sq(a,x,y,s,m=14):return a[y+m:y+s-m,x+m:x+s-m]
for n,x,y in(('bun',0,0),('crust',393,0),('croi',0,393),('patty',393,393),('rice',781,393),('gim',1170,393)):sw('s_'+n,sq(a,x,y,378,34 if n in('bun','patty') else 14))
a=im('s2')
for n,x,y in(('foam',0,14),('temp',393,14),('waf',1170,14),('snow',0,402),('sponge',393,402),('mozz',781,402)):q=sq(a,x,y,376,40 if n in('foam','sponge','snow') else 14);q=(lambda l:np.stack([255-(255-l)*.50,253-(255-l)*.52,247-(255-l)*.56],-1))(np.clip(q.mean(-1)+14,0,255)) if n in('foam','snow') else q;sw('s_'+n,q)
a=im('s3')
for n,r,c in(('fried',0,0),('yang',0,1),('panko',1,0),('fry',1,1)):
    q=cell(a,r,c,2);q=q[20:300,20:300] if n=='fry' else q[20:-20,20:-20];sw('s_'+n,q,208)
# 선반처럼 채우기
out.sort(key=lambda o:-o[1].size[1]);T=Image.new('RGB',(S,S),(128,110,90));x=y=rh=0;J={};pd=6
for n,i,m in out:
    w,h=i.size
    if x+w+2*pd>S:x=0;y+=rh;rh=0
    e=np.pad(np.asarray(i),((pd,pd),(pd,pd),(0,0)),mode='edge');T.paste(Image.fromarray(e),(x,y));J[n]={'r':[x+pd,y+pd,w,h],**m};x+=w+2*pd;rh=max(rh,h+2*pd)
print('쓴 높이',y+rh,'/',S,len(J));assert y+rh<=S
T.save('dist/a/food.webp',quality=88,method=6);T.resize((1024,1024)).save('/tmp/v28/atlas.png');json.dump(J,open('src/fa.json','w'),separators=(',',':'));print(os.path.getsize('dist/a/food.webp')//1024,'KB',os.path.getsize('src/fa.json')//1024,'KB')
