# 가발 그림 → 머리 바깥 껍질(투명) + 삐친 가닥 판. 가발 자리 → ref: 앞 (x-231)*1.0+CX , y-242+68
h,hk=load('boy_hair');h[...,1]=np.minimum(h[...,1],np.maximum(h[...,0],h[...,2])+2);hk=np.clip((hk-.35)/.5,0,1);hk=np.where(np.arange(hk.shape[1])[None]>=1392,0,hk);hk[480:,60:225]=0;hk[480:,235:400]=0
q1=(403-119)/(384-79);top=68;yr=lambda y:(y-242)*q1+top
ys=np.array([259.5,261,265,272,282,294,308,324,342,362,384,408,432,456,480,505,522,536.])
L=np.interp(ys,[259,265,282,308,342,384,432,470,510,536],[226,196,158,125,106,98,104,112,122,132]);R=462-L;L[0],R[0]=225,237
F=np.interp(ys,[259,265,282,308,342,384,432,470,510,536],[8,44,84,116,136,142,140,134,120,104]);B=np.interp(ys,[259,265,282,308,342,384,432,470,510,536],[8,44,86,114,132,138,132,118,92,62]);hz=713
zz=lambda z:386+46*(1-2*np.abs(((z+9)/31)%1-.5)*1.0)**1.0*np.clip(1.15-(z-20)/150,.45,1)
def th(v,x,y,z):
    if v=='f':
        u=231+(x-231)*1.03;a=samp(hk,u,y)*(1-sm(y-zz(z),-3,3)*sm(z,14,24)*sm(np.abs(x-231),62,74));return samp(h,u,y),a
    if v=='b':
        u=1164-(x-231)*.99;return samp(h,u,np.minimum(y,531)),samp(hk,u,y)
    u=hz-z*.98;cut=1-sm(y-zz(z),-3,3)*sm(z,14,24);return samp(h,u,np.minimum(y,528)),samp(hk,u,y)*cut
cz=(SZ-((705-513)*.59+606))  # 머리 가운데 깊이
toM=lambda X,Y,Z:np.stack([(X-231)*q1*S,(Y0-yr(Y))*S,(Z*q1+cz-2)*S],1)
loft('hair',ys,L,R,F,B,0,th,512,384,cols=64,rows=34,xf=lambda P:toM(P[:,0],P[:,1],P[:,2]),mix=.18,alpha=True,sidew=(66,78))
# 안쪽 껍질(뒤통수 빈틈 막기)
# 삐친 가닥 판: 앞·뒤 그림 바깥 테두리를 살짝 안쪽 깊이에
def card(name,img,x0,x1,y0,y1,fx,zf,W,H):
    w0,h0=place(W,H);gx,gy=np.meshgrid(np.linspace(x0,x1,W),np.linspace(y0,y1,H));c=samp(h,gx,gy);a=samp(hk,gx,gy);AT.paste(Image.fromarray(np.dstack([np.clip(c,0,255),a*255]).astype('uint8'),'RGBA'),(w0,h0));n=14;P=[];U=[];I=[]
    for j in range(n+1):
        for i in range(n+1):
            X,Y=x0+(x1-x0)*i/n,y0+(y1-y0)*j/n;p=fx(X,Y);P+=[*p];U+=[(w0+.5+i/n*(W-1))/1024,1-(h0+.5+j/n*(H-1))/2048]
    for j in range(n):
        for i in range(n):a=j*(n+1)+i;I+=[a,a+n+1,a+1,a+n+1,a+n+2,a+1]
    J[name]={'p':[round(float(v),4) for v in P],'u':[round(float(v),4) for v in U],'i':I,'a':1}
m1=lambda X,Y,Z:toM(np.array([X]),np.array([Y]),np.array([Z]))[0]
card('hairF',h,76,386,240,480,lambda X,Y:m1(X,Y,34-abs(X-231)*.10),None,256,200)
card('hairB',h,1010,1318,272,538,lambda X,Y:m1(231-(X-1164),Y,-44+abs(X-1164)*.10),None,256,240)
card('hairS',h,640,780,240,282,lambda X,Y:np.array([0,(Y0-yr(Y))*S,((hz-X)*q1+cz-2)*S]),None,256,80)
