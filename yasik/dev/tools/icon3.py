import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops,ImageEnhance
N=2048;rng=np.random.default_rng(7)
fg=Image.open('ic.png').convert('RGBA');assert fg.size==(N,N)
# 뒤: 게임 첫 화면의 밤거리 간판을 크게 흐려 빛망울로
w=Image.open('dist/a/st_wall.webp').convert('RGB');H=w.height//2;lit=w.crop((0,H,w.width,w.height));c=lit.crop((60,0,60+H,H)).resize((N,N),Image.NEAREST).filter(ImageFilter.GaussianBlur(34));bg=ImageEnhance.Color(ImageEnhance.Brightness(c).enhance(.95)).enhance(1.35)
Y,X=np.mgrid[0:N,0:N]/N
g=np.asarray(bg).astype(float)/255;r=np.hypot(X-.5,Y-.52);halo=np.exp(-(r/.36)**2)[...,None]*np.array([1.,.50,.20])*.62;tint=np.stack([.16+.20*X,.05+.03*Y,.30-.05*X],-1)
g=g*.62+tint*.55;g=1-(1-np.clip(g,0,1))*(1-halo);g*=(1-.62*np.clip((r-.34)/.42,0,1)**1.4)[...,None]
bg=Image.fromarray((np.clip(g,0,1)*255).astype('uint8'))
def add(a,b):return ImageChops.screen(a,b)
bk=Image.new('RGB',(N,N))
for i in range(26):
    x,y=rng.uniform(0,N),rng.uniform(0,N*.72);R=rng.uniform(40,130);col=[(255,120,60),(255,80,150),(70,200,255),(255,200,90),(150,110,255)][i%5];k=rng.uniform(.14,.42);L=Image.new('RGB',(N,N));d=ImageDraw.Draw(L);d.ellipse((x-R,y-R,x+R,y+R),fill=tuple(int(v*k) for v in col),outline=tuple(int(v*min(1,k*1.7)) for v in col),width=7);bk=add(bk,L.filter(ImageFilter.GaussianBlur(5)))
bg=add(bg,bk)
# 비
ra=Image.new('L',(N,N));d=ImageDraw.Draw(ra)
for i in range(120):
    x,y=rng.uniform(-100,N+200),rng.uniform(-100,N);l=rng.uniform(60,190);d.line((x,y,x-l*.2,y+l),fill=int(rng.uniform(40,120)),width=int(rng.integers(3,7)))
ra=ra.filter(ImageFilter.GaussianBlur(2.2));bg=add(bg,Image.merge('RGB',[ra.point(lambda v:int(v*.75)),ra.point(lambda v:int(v*.8)),ra]))
SG=Image.open('sign.png').convert('RGBA');sw=int(N*1.0);SG=SG.resize((sw,int(SG.height*sw/SG.width)),Image.LANCZOS);sx,sy=(N-sw)//2,int(N*.015)
lt=Image.new('L',(N,N));lt.paste(SG.split()[3],(sx,sy));lt=lt.filter(ImageFilter.GaussianBlur(90)).point(lambda v:int(v*.75));bg=add(bg,Image.composite(Image.new('RGB',(N,N),(255,96,40)),Image.new('RGB',(N,N)),lt));bgp=bg.convert('RGBA');bgp.alpha_composite(SG,(sx,sy));bg=bgp.convert('RGB')
# 앞 사람: 뒤로 번지는 네온 빛, 그림자
A=fg.split()[3]
for col,dx,bl,k in[((255,60,140),34,60,.85),((40,190,255),-34,60,.8),((255,170,70),0,26,.75)]:
    m=ImageChops.offset(A,dx,0).filter(ImageFilter.GaussianBlur(bl)).point(lambda v:int(v*k));bg=add(bg,Image.composite(Image.new('RGB',(N,N),col),Image.new('RGB',(N,N)),m))
im=bg.convert('RGBA');sh=Image.new('RGBA',(N,N),(20,4,30,0));sh.putalpha(ImageChops.offset(A,0,22).filter(ImageFilter.GaussianBlur(20)).point(lambda v:int(v*.5)));im.alpha_composite(sh);im.alpha_composite(fg);im=im.convert('RGB')
# 간판: 사람 뒤 위쪽. 둘레와 머리 위로 주황 빛이 번짐
# 김
st=Image.new('L',(N,N));d=ImageDraw.Draw(st)
for x0,s in[(.43,1),(.53,-1),(.62,1)]:
    P=[((x0+.018*s*np.sin(t*7))*N,(.70-.16*t)*N) for t in np.linspace(0,1,50)]
    for i,(x,y) in enumerate(P):
        q=i/49;R=10+22*q;d.ellipse((x-R,y-R,x+R,y+R),fill=int(120*np.sin(q*np.pi)))
st=st.filter(ImageFilter.GaussianBlur(17)).point(lambda v:int(v*.42));im=add(im,Image.merge('RGB',[st,st.point(lambda v:int(v*.93)),st.point(lambda v:int(v*.8))]))
# 밝은 곳 번짐, 반짝임
a=np.asarray(im).astype(float);hi=np.clip(a-205,0,50)/50*255*.30;im=add(im,Image.fromarray(hi.astype('uint8')).filter(ImageFilter.GaussianBlur(26)))
def spark(im,x,y,R,k=1):
    L=Image.new('L',(N,N));d=ImageDraw.Draw(L)
    for a,b in[(R,R*.07),(R*.07,R)]:d.polygon([(x-a,y),(x,y-b),(x+a,y),(x,y+b)],fill=int(255*k))
    d.ellipse((x-R*.16,y-R*.16,x+R*.16,y+R*.16),fill=int(255*k));B=L.filter(ImageFilter.GaussianBlur(R*.13));L=ImageChops.lighter(L.filter(ImageFilter.GaussianBlur(2)),B);return add(im,Image.merge('RGB',[L,L.point(lambda v:int(v*.93)),L.point(lambda v:int(v*.72))]))
im=spark(im,.285*N,.745*N,80)
# 아래 어둡게, 전체 색
a=np.asarray(im).astype(float)/255;a*=(1-.45*np.clip((Y-.86)/.14,0,1)**1.3)[...,None];a=a+(a-a**2)*(a-.45)*.55;full=Image.fromarray((np.clip(a,0,1)*255).astype('uint8'));full.save('ic_full.png')
def frame(im,rad):
    # 금빛 테두리: 바깥 어두운 선, 금 띠(위 밝고 아래 짙음), 안쪽 윤
    im=im.copy();m=lambda p,r:(lambda L:(ImageDraw.Draw(L).rounded_rectangle((p,p,N-1-p,N-1-p),r,fill=255),L)[1])(Image.new('L',(N,N)))
    t=np.clip(Y*1.05+(X-.5)*.25,0,1)[...,None];s=[(0,(255,244,196)),(.22,(255,196,84)),(.5,(214,118,36)),(.72,(255,186,80)),(1,(140,58,22))];gold=np.zeros((N,N,3))
    for (p,c1),(q,c2) in zip(s,s[1:]):k=np.clip((t-p)/(q-p),0,1);gold=np.where((t>=p),np.array(c1)*(1-k)+np.array(c2)*k,gold)
    G=Image.fromarray(gold.clip(0,255).astype('uint8'));ring=ImageChops.subtract(m(14,rad-14),m(66,rad-66));im.paste((38,12,28),(0,0),ImageChops.subtract(m(0,rad),m(78,rad-78)));im.paste(G,(0,0),ring);li=ImageChops.subtract(m(20,rad-20),m(27,rad-27));im=add(im,Image.merge('RGB',[li.point(lambda v:int(v*.55))]*3))
    inn=m(78,rad-78);ed=ImageChops.subtract(inn,inn.filter(ImageFilter.GaussianBlur(40)));dk=Image.new('RGB',(N,N),(16,4,24));im=Image.composite(dk,im,ed.point(lambda v:int(v*.9)))
    gl=Image.new('L',(N,N));ImageDraw.Draw(gl).ellipse((-N*.25,-N*.95,N*1.25,N*.24),fill=22);gl=ImageChops.multiply(gl.filter(ImageFilter.GaussianBlur(6)),inn);im=add(im,Image.merge('RGB',[gl]*3))
    o=im.convert('RGBA');o.putalpha(m(0,rad));return o
S=Image.LANCZOS;ic=frame(full,430)
for n in(512,192):ic.resize((n,n),S).save(f'dist/icon3-{n}.png',optimize=True)
# 안드로이드 둥근 아이콘: 가운데 80% 안에 얼굴이 다 들어오게 조금 작게, 아이폰: 꽉 찬 네모
bgx=full.resize((96,96),S).filter(ImageFilter.GaussianBlur(7)).resize((N,N),S).filter(ImageFilter.GaussianBlur(30));bgx=ImageEnhance.Brightness(bgx).enhance(.62);k=int(N*.86);sm=full.resize((k,k),S);mk=Image.new('L',(k,k));ImageDraw.Draw(mk).rounded_rectangle((60,60,k-60,k-60),200,fill=255);mk=mk.filter(ImageFilter.GaussianBlur(38));bm=bgx.copy();bm.paste(sm,((N-k)//2,(N-k)//2),mk);bm.resize((512,512),S).save('dist/icon3-m512.png',optimize=True)
full.resize((180,180),S).save('dist/icon3-180.png',optimize=True)
sh=Image.new('RGB',(1120,560),(235,238,245));a=Image.open('dist/icon3-512.png');sh.paste(a,(20,20),a);x=560
for n,f in[(192,'192'),(180,'180')]:
    b=Image.open(f'dist/icon3-{f}.png').convert('RGBA');sh.paste(b,(x,20),b);x+=210
M=Image.open('dist/icon3-m512.png').resize((230,230),S);q=Image.new('L',(230,230));ImageDraw.Draw(q).ellipse((0,0,229,229),fill=255);sh.paste(M,(560,260),q);t=a.resize((64,64),S);sh.paste(t,(830,280),t);t=a.resize((48,48),S);sh.paste(t,(920,290),t);sh.save('s.png')
