# 손에 잡히는 진짜 같은 재료(햄버거 층, 뼈 있는 스테이크, 초밥 네 가지, 핫도그, 닭다리, 오믈렛) → dist/a/fd5.bin + src/fd5.json
import sys,os
D_=os.path.dirname(os.path.abspath(__file__));a3=open(D_+'/food3.py',encoding='utf8').read()
exec(a3.split("def cab(m")[0])
t2=open(D_+'/food2.py',encoding='utf8').read();exec(t2[t2.index('def bun('):t2.index("@dish('burger')")])
DEF.clear();np.seterr(all='ignore')
def lerp(a,b,t):return a*(1-t)+b*t
def rnd2(n,s):g=np.random.RandomState(s);return g.rand(n)
# ── 햄버거 층(반지름 r, 바닥 y)
def patty(m,y,r,done,x=0,z=0,seed=0):
    c=(('#e08a7c','#c25a50'),('#6b3719','#3a1b0c'))[done]
    def fn(U,V,C):
        n=NZ(U,13,seed+4);w=sm(n,.12,.42)[:,None];C=C*(1-w*.5)+C_(('#f6cfc0','#a3602f')[done])*w*.5;return V,C
    lump(m,(x,y+r*.17,z),(r,r*.17,r),c,pw=3.2,rnd=1,amp=.055,fq=6.5,sub=5,spot=6,seed=seed,kind='gloss',fn=fn)
def bunb(m,y,r):
    lump(m,(0,y+r*.13,0),(r,r*.14,r),('#e6a04a','#c07a2c'),pw=3.6,rnd=1,amp=.012,sub=3,kind='gloss')
    m.lathe('#fbe7bd',[(0,r*.275),(r*.80,r*.275),(r*.90,r*.262)],0,y,0,'clay',34);lump(m,(0,y+r*.272,0),(r*.80,r*.012,r*.80),('#fdeecb','#e3b36a'),rnd=1,pw=4,spot=7,amp=.02,sub=3,mix=(.1,.6))
def bunt(m,y,r,seed=3):
    bun(m,y+r*.24,r*1.02,r*.60,seed=seed);g=random.Random(4)
    for i in range(40):
        q0=1-.66*(i+.5)/40;q=math.sqrt(1-q0*q0);a=i*2.399;lump(m,(math.cos(a)*q*r*1.005,y+r*.24+q0*r*.605,math.sin(a)*q*r*1.005),(r*.052,r*.021,r*.031),('#fff3cf','#f7e2ac'),rot=(math.sin(a)*q*.9,g.uniform(0,3),-math.cos(a)*q*.9),sub=1,amp=0)
def let(m,y,r):
    frill(m,y,r*1.20,('#a9dd66','#4f9f30'),r*.10,1);frill(m,y+r*.04,r*1.10,('#c8ec8a','#6cb83e'),r*.085,3,8)
def tom(m,y,r,x,z,seed=0):
    m.lathe('#d92f1e',[(0,0),(r*.96,0),(r,r*.05),(r,r*.13),(r*.96,r*.17)],x,y,z,'gloss',30);m.lathe('#f2604a',[(r*.96,r*.17),(r*.86,r*.182),(0,r*.182)],x,y,z,'gloss',30)
    for i in range(6):
        a=i*PI/3+seed;lump(m,(x+math.cos(a)*r*.56,y+r*.182,z+math.sin(a)*r*.56),(r*.24,r*.012,r*.17),('#c9281a','#e8492e'),rot=(0,-a,0),sub=2,amp=.04,kind='gloss')
        for j in range(3):b=a+(j-1)*.22;lump(m,(x+math.cos(b)*r*(.55+.08*(j%2)),y+r*.196,z+math.sin(b)*r*(.55+.08*(j%2))),(r*.045,r*.012,r*.026),('#ffe29a','#ffd06a'),rot=(0,-b,0),sub=1,amp=0,kind='gloss')
def chz(m,y,r):slab(m,y,r*.86,'#ffc22e',.5,r*.06,r*.30);slab(m,y+r*.05,r*.80,'#ffd04a',1.15,r*.05,r*.22)
def oni(m,y,r):
    for i,(x,z,q) in enumerate(((-.30,.24,.46),(.34,.16,.42),(.02,-.36,.44))):
        for k in(1,.66):m.lathe(('#f3e4f2','#ffffff')[k<1],[(q*k*.80,0),(q*k,0),(q*k*1.02,.045),(q*k,.09),(q*k*.80,.09),(q*k*.80,0)],x*r,y+i*r*.02,z*r,'gloss',26,sc=(r,r,r)) if 0 else m.lathe('#c98ac2' if k==1 else '#fbf4fb',[(q*k*.82*r,0),(q*k*r,0),(q*k*1.03*r,.045*r),(q*k*r,.09*r),(q*k*.82*r,.09*r),(q*k*.82*r,0)],x*r,y+i*r*.02,z*r,'gloss',26)
    for x,z in((-.02,.44),(-.46,-.20),(.46,-.26)):m.lathe('#6f9a34',[(0,0),(r*.21,0),(r*.22,r*.04),(r*.21,r*.08)],x*r,y+r*.04,z*r,'gloss',20);m.lathe('#b9cf62',[(r*.21,r*.08),(0,r*.084)],x*r,y+r*.04,z*r,'gloss',20)
def sau(m,y,r):
    t=np.linspace(0,1,40);m.tube('#d8281c',[(math.cos(a*2*PI*2.6)*r*(.12+.66*a),y+r*.03,math.sin(a*2*PI*2.6)*r*(.12+.66*a)) for a in t],r*.055,'gloss',7)
B=.158
dish('bk_p0')(lambda m:patty(m,0,B*1.02,0));dish('bk_p1')(lambda m:patty(m,0,B*1.02,1))
dish('bk_bb')(lambda m:bunb(m,0,B));dish('bk_sa')(lambda m:sau(m,0,B));dish('bk_le')(lambda m:let(m,B*.05,B))
@dish('bk_to')
def _(m):tom(m,0,B*.60,-B*.40,B*.30);tom(m,B*.02,B*.60,B*.44,B*.12,.5);tom(m,B*.05,B*.58,-B*.02,-B*.46,.2)
dish('bk_ch')(lambda m:chz(m,B*.05,B));dish('bk_on')(lambda m:oni(m,0,B));dish('bk_bt')(lambda m:bunt(m,0,B))
def burger(m,r,y=0):
    bunb(m,y,r);sau(m,y+r*.28,r);let(m,y+r*.34,r);tom(m,y+r*.40,r*.60,-r*.40,r*.30);tom(m,y+r*.41,r*.60,r*.44,r*.12,.5);tom(m,y+r*.42,r*.58,-r*.02,-r*.46,.2);patty(m,y+r*.58,r*1.02,1);chz(m,y+r*.94,r);oni(m,y+r*.98,r);bunt(m,y+r*1.06,r)
dish('burger')(lambda m:burger(m,.118))
# ── 뼈 있는 스테이크: a 각도별 바깥선
def outline(a):return 1+.13*np.cos(a-.35)+.07*np.cos(2*a+.9)-.05*np.cos(3*a-.5)+.02*np.sin(5*a)
def meat(m,s,y,done,x=0,z=0,ry=0,cut=0,seed=0):
    na=84;A=np.linspace(0,2*PI,na+1)[:-1];A=np.append(A,A[0]);pr=[(0,1.06),(.10,1.06),(.20,1.06),(.30,1.055),(.40,1.05),(.50,1.04),(.59,1.03),(.67,1.02),(.75,1.01),(.82,.99),(.89,.95),(.95,.86),(.99,.68),(1.0,.5),(.99,.32),(.95,.14),(.88,.04),(.70,0),(.4,0),(0,0)];Q=np.array([p[0] for p in pr]);H=np.array([p[1] for p in pr])
    a,q=np.meshgrid(A,Q);h=np.repeat(H[:,None],len(A),1);R=outline(a)*q;X=np.cos(a)*R*.232*s;Z=np.sin(a)*R*.176*s;P=np.stack([X.ravel()/s,h.ravel()*.05,Z.ravel()/s],1);n1=NZ(P,9,seed).reshape(X.shape);n2=NZ(P,22,seed+3).reshape(X.shape);n3=NZ(P*np.array([1,1,1.9]),7,seed+7).reshape(X.shape)
    th=.066*s;Y=h*th*(1+.10*n1*(q<.9))+.004*s*n2*(h>.5);fat=sm(q,.80,.90)*sm(np.cos(a+1.9),-.35,.15);mar=(1-sm(np.abs(n3),.0,.075))*(q<.86)*sm(n1,-.9,-.2)
    if not done:
        C=lerp(C_('#e2505a'),C_('#c43442'),sm(n2,-.3,.4)[...,None]);C=lerp(C,C_('#f7d9cf'),(mar*.85)[...,None]);C=lerp(C,C_('#f8ead8'),fat[...,None])
    else:
        C=lerp(C_('#a05a2c'),C_('#6b3416'),sm(n1+.5*n2,-.35,.35)[...,None]);C=lerp(C,C_('#a8622e'),(mar*.45)[...,None]);C=lerp(C,lerp(C_('#d99a4a'),C_('#a8621f'),sm(n2,-.2,.3)[...,None]),(fat*.85)[...,None])
        for r in(.62,-.62):
            u=(X*math.cos(r)+Z*math.sin(r))/s;g=np.exp(-((((u/.062)%1)-.5)/.13)**2)*((h>.9)|(h<.1))*(q<.93);C=lerp(C,C_('#2e150a'),(g*.78)[...,None])
    c0,s0=math.cos(ry),math.sin(ry);m.grid(None,X*c0-Z*s0+x,Y+y,X*s0+Z*c0+z,C,'gloss',flip=False)
    # 뼈
    T=lambda px,pz:(px*c0-pz*s0+x,px*s0+pz*c0+z);p0=T(-.17*s,-.05*s);p1=T(-.255*s,-.085*s);p2=T(-.335*s,-.125*s)
    bc=(('#f6e6da','#e9cfc2'),('#efdcb8','#c79a5e'))[done];m.tube(bc[0],[(p0[0],y+th*.55,p0[1]),(p1[0],y+th*.60,p1[1]),(p2[0],y+th*.55,p2[1])],.021*s,'clay',10)
    for d in(-1,1):e=T(-.345*s+d*.008*s,-.128*s-d*.020*s);lump(m,(e[0],y+th*.55,e[1]),(.026*s,.024*s,.024*s),bc,sub=2,amp=.05)
dish('st_m0')(lambda m:meat(m,1,0,0));dish('st_m1')(lambda m:meat(m,1,0,1))
def rosem(m,x,y,z,s,ry):
    c,q=math.cos(ry),math.sin(ry);P=lambda t:(x+(t-.5)*.20*s*c,y+.012*s*math.sin(t*3),z+(t-.5)*.20*s*q);m.tube('#6a5a34',[P(t) for t in np.linspace(0,1,5)],.0035*s,'clay',6)
    for i in range(22):
        t=.06+.92*i/22;p=P(t);d=1 if i%2 else -1;lump(m,(p[0]+d*-q*.014*s,p[1]+.004*s,p[2]+d*c*.014*s),(.020*s,.0032*s,.0042*s),('#5f9a4a','#33662c'),rot=(0,-ry-d*.85,.2),sub=1,amp=0)
def aspa(m,x,y,z,s,ry,done):
    c,q=math.cos(ry),math.sin(ry);col=('#86cf56','#6a9a34')[done];m.tube(col,[(x+(t-.5)*.24*s*c,y,z+(t-.5)*.24*s*q) for t in(0,.5,1)],.0115*s,'gloss',9);e=(x+.135*s*c,y,z+.135*s*q);lump(m,e,(.034*s,.0145*s,.0145*s),(('#5a9e3a','#4a6a8a'),('#4f7a2a','#3a4a2a'))[done],rot=(0,-ry,0),amp=.12,fq=7,sub=2,kind='gloss')
    for i in range(3):t=-.08+i*.07;lump(m,(x+t*s*c,y+.010*s,z+t*s*q),(.011*s,.005*s,.008*s),('#5a9e3a','#3f7a2c'),rot=(0,-ry,.3),sub=1,amp=0)
def cher(m,x,y,z,r,done):
    lump(m,(x,y+r*.9,z),(r,r*.92,r),(('#ee3a24','#d0200f'),('#d8301a','#8f1a0c'))[done],sub=3,amp=.02 if not done else .06,kind='gloss')
    for i in range(5):a=i*1.257;lump(m,(x+math.cos(a)*r*.36,y+r*1.80,z+math.sin(a)*r*.36),(r*.40,r*.07,r*.13),('#5fae3c','#3f7a2c'),rot=(0,-a,.25),sub=1,amp=0)
for d in(0,1):
    dish(f'st_a{d}')(lambda m,d=d:[aspa(m,.215+i*.026,.018+.014*(i%2),.02+i*.012,1,-1.25+.08*i,d) for i in range(5)])
    dish(f'st_t{d}')(lambda m,d=d:[cher(m,x,0,z,r,d) for x,z,r in((-.17,.215,.040),(-.075,.255,.037),(.025,.262,.039))])
@dish('st_bu')
def _(m):
    m.box('#ffe27a',.075,.030,.060,0,.016,0,'gloss',.010,ry=.4);lump(m,(0,.004,0),(.075,.006,.060),('#ffd75a','#f2b83a'),amp=.25,fq=3,sub=3,kind='gloss')
@dish('st_ro')
def _(m):rosem(m,0,.006,0,1.15,.55);rosem(m,.01,.010,.028,1.0,.35)
@dish('steak',1)
def _(m):
    m.box('#8a5530',.34,.020,.235,0,.010,0,'woodx',.012);m.lathe('#23262c',[(0,.020),(.110,.020),(.128,.030),(.132,.036),(.124,.034),(.106,.028),(0,.027)],0,0,0,'iron',44,sc=(1.18,1,.84))
    meat(m,.42,.032,1,-.052,-.018,.12)
    # 썬 조각: 속이 분홍
    for i in range(5):
        x=.024+i*.0235;rz=.95;h=.034;w=.074-.007*abs(i-1.5);C='#5a2a12'
        m.box(C,.0150,h,w,x,.047,.004-i*.004,'gloss',.005,rz=rz,ry=-.10);
        for d,cc,k in((.0077,'#b9684a',.93),(.0081,'#e0605a',.74),(.0084,'#d2404a',.46)):
            m.box(cc,.0006,h*k,w*k,x+d*math.cos(rz),.047+d*math.sin(rz),.004-i*.004,'gloss',.0002,rz=rz,ry=-.10)
    m.box('#ffe27a',.026,.011,.022,-.055,.066,-.018,'gloss',.004,ry=.4);lump(m,(-.050,.062,-.012),(.026,.004,.020),('#ffd75a','#f2b83a'),amp=.3,fq=3,sub=2,kind='gloss');rosem(m,-.030,.070,-.030,.40,.5)
    for i in range(4):aspa(m,.0+i*.004,.036+.004*(i%2),-.068-i*.0085,.52,.10,1)
    for i,(x,z) in enumerate(((-.098,.052),(-.066,.066),(-.030,.072))):cher(m,x,.030,z,.0165,1)
    for i,(x,z) in enumerate(((.012,.070),(.046,.066),(.078,.056))):lump(m,(x,.043,z),(.019,.015,.015),('#f3bb58','#b87424'),amp=.10,fq=4,sub=3,seed=i,kind='gloss')
# ── 초밥: 밥 위에 넓은 재료가 늘어짐 (길이 z)
def shari(m,x,y,z,s,seed=0,k0=1):
    h0=k0;    lump(m,(x,y+.030*s*h0,z),(.052*s,.031*s*h0,.088*s),('#ffffff','#f3f0e4'),pw=2.7,amp=.05,fq=9,sub=3,seed=seed);g=random.Random(seed)
    for i in range(110):
        u=g.uniform(-1,1);a=g.uniform(-.35,PI+.35);k=(1-abs(u)**3)**.4;px=x+math.cos(a)*.052*s*k;py=y+(.030*s+math.sin(a)*.031*s*k)*h0;lump(m,(px,max(y+.004*s,py),z+u*.086*s),(.0090*s,.0044*s,.0048*s),('#ffffff','#faf7ec'),rot=(g.uniform(-.5,.5),g.uniform(0,3),a-PI/2),sub=1,amp=0,kind='gloss')
def neta(m,x,y,z,s,kind,flat=0,seed=0):
    nu,nv=17,37;u=np.linspace(-1,1,nu);v=np.linspace(-1,1,nv);U,V=np.meshgrid(u,v)
    w=.0435*(1-.26*np.abs(V)**3.2+.04*np.sin(V*3+seed));L=.128;X=U*w+.010*np.sin(V*1.6+seed)*(1-flat);Z=V*L
    dr=0 if flat else 1;top=.0735-dr*(.020*np.abs(U)**2.8+.046*np.maximum(0,np.abs(V)-.55)**1.5*2.1);th=.0145*(1-.45*np.abs(U)**4)*(1-.4*np.abs(V)**6)
    if flat:top=0*top+th*1.0
    n=NZ(np.stack([X.ravel(),Z.ravel(),0*X.ravel()],1),18,seed).reshape(X.shape)
    if kind=='sal':
        f=(Z+.55*X+.030*np.abs(X/.05)**2+.004*n)/.0245;st=np.exp(-((f%1-.5)/.15)**2);C=lerp(lerp(C_('#ff7a3c'),C_('#ff9a62'),sm(n,-.3,.3)[...,None]),C_('#ffe6d2'),(st*.92)[...,None]);top=top+.0016*st
    if kind=='tun':
        f=(Z-.8*X+.003*n)/.020;st=np.exp(-((f%1-.5)/.10)**2);C=lerp(lerp(C_('#c8203a'),C_('#a3142c'),sm(n,-.3,.3)[...,None]),C_('#e86a78'),(st*.45)[...,None])
    if kind=='shr':
        k=sm(np.sin((V+.02*n)*PI*5.2),-.15,.45)*sm(np.abs(U),.05,.75);C=lerp(C_('#fff3e8'),C_('#f4793f'),(k*.88)[...,None]);C=lerp(C,C_('#e86a3a'),(np.exp(-(U/.09)**2)*.55)[...,None]);top=top+.0035*np.abs(np.sin(V*PI*2.6))
    if kind=='egg':
        X=U*.043;Z=V*.108;top=(.082 if not flat else .034)+0*U;top=top-.006*np.abs(U)**8-.006*np.abs(V)**14;th=.032+0*U;C=lerp(C_('#ffd84f'),C_('#f4b52c'),sm(n,-.1,.5)[...,None]);C=lerp(C,C_('#d98f2a'),(np.exp(-(((V*4)%1-.5)/.08)**2)*.35)[...,None])
    pt=lambda A,B,D:(x+A*s,y+B*s,z+D*s);kd='gloss';X1,Y1,Z1=pt(X,top,Z);m.grid(None,X1,Y1,Z1,C,kd,flip=True);X2,Y2,Z2=pt(X,top-th,Z);m.grid(None,X2,Y2,Z2,C*.92,kd)
    for S_,fl in(((slice(None),0),0),((slice(None),-1),1),((0,slice(None)),0),((-1,slice(None)),1)):
        m.grid(None,np.stack([X1[S_],X2[S_]]),np.stack([Y1[S_],Y2[S_]]),np.stack([Z1[S_],Z2[S_]]),np.stack([C[S_],C[S_]*.94]),kd,flip=bool(fl))
    if kind=='shr':
        for d in(-1,1):lump(m,pt(d*.020,(.030 if not flat else .014),.146),(.018*s,.0045*s,.034*s),('#f2612e','#c83a16'),rot=(.15,d*.50,0),sub=2,amp=.05,kind='gloss')
    if kind=='egg' and not flat:
        y0,y1=.004,.086;P=[(-.058,y0),(-.057,.045),(-.046,y1),(0,y1+.0015),(.046,y1),(.057,.045),(.058,y0)];Xb=np.array([[p[0]]*2 for p in P])*s+x;Yb=np.array([[p[1]]*2 for p in P])*s+y;Zb=np.array([[-.014,.014]]*len(P))*s+z;m.grid('#1c2a20',Xb,Yb,Zb,None,'clay');m.grid('#1c2a20',Xb,Yb,Zb,None,'clay',flip=True)
dish('su_ri')(lambda m:shari(m,0,0,0,1,1))
for k in('sal','tun','shr','egg'):
    dish('su_'+k)(lambda m,k=k:neta(m,0,0,0,1,k,1,2));dish('su_n'+k)(lambda m,k=k:(shari(m,0,0,0,1,2,.80),neta(m,0,0,0,1,k,0,2)))
@dish('sushi',1)
def _(m):
    m.box('#d9a868',.34,.018,.215,0,.031,0,'woodx',.006);[m.box('#b9844a',.030,.024,.200,a*.11,.012,0,'woodx',.004) for a in(-1,1)]
    s=.62
    for i,k in enumerate(('sal','tun','shr','egg')):x=-.125+i*.070;shari(m,x,.040,.004,s,i,.80);neta(m,x,.040,.004,s,k,0,i)
    for i in range(7):lump(m,(.148+.006*math.cos(i*2.1),.044+i*.0035,.052+.012*math.sin(i*2.1)),(.016,.0035,.013),('#ffd9cf','#f5a79a'),rot=(.4*math.sin(i),i*1.3,.5*math.cos(i)),amp=.2,fq=3,sub=2,seed=i,kind='gloss')
    lump(m,(.148,.052,-.048),(.018,.016,.018),('#b5d468','#8fb83f'),amp=.18,fq=6,sub=3)
# 자르기 전 연어 덩어리 한 조각(다섯 개가 이어짐)
def blk(m,tn=0):
    w,h,d=.150,.105,.27;v=np.linspace(-1,1,41);e=np.sign(v)*(1-(1-np.abs(v))**1.0)
    ZT=v*d/2;YT=h*(1-.34*np.abs(v)**3.4);xs=np.linspace(-w/2,w/2,5);X,Z=np.meshgrid(xs,ZT);Y=np.repeat(YT[:,None],5,1)
    def col(Z,Y,cut=0):
        f=(Z*1.0+(.55 if cut else 0)*Y+.22*np.abs(Z)*np.sign(Z))/.036;st=np.exp(-((f%1-.5)/.12)**2)[...,None];n=sm(np.sin(Z*90+Y*70),-1,1)[...,None]
        if tn:return lerp(lerp(C_('#c8203a'),C_('#a3142c'),n),C_('#e8707e'),st*.5)
        return lerp(lerp(C_('#ff7f42'),C_('#ff9560'),n),C_('#ffe8d6'),st*.9)
    m.grid(None,X,Y,Z,col(Z,Y),'gloss',flip=True)
    for sx in(-1,1):
        t=np.linspace(0,1,9);Z2=np.repeat(ZT[None],9,0);Y2=t[:,None]*YT[None];X2=0*Z2+sx*w/2;m.grid(None,X2,Y2,Z2,col(Z2,Y2,1),'gloss',flip=sx<0)
    for sz in(0,-1):yy=np.linspace(0,YT[sz],5);X3,Y3=np.meshgrid(xs,yy);m.grid(None,X3,Y3,0*X3+ZT[sz],col(0*X3+ZT[sz],Y3*4),'gloss',flip=sz==0)
dish('su_blk')(blk);dish('su_blt')(lambda m:blk(m,1))
# ── 핫도그(길이 z)
def hbun(m,s,x=0,y=0,z=0):
    n,k=33,25;v=np.linspace(-1,1,n);a=np.linspace(0,1,k);A,V=np.meshgrid(a,v);e=(1-np.abs(V)**5)**.5*1.0
    # 단면: 왼쪽 볼록 → 가운데 골 → 오른쪽 볼록
    u=(A-.5)*2;W=.088*(.22+.78*e);px=u*W;hh=.082*(1-np.abs(u)**4)**.5-.052*np.exp(-(u/.26)**2);Y_=np.maximum(hh,0)*(.35+.65*e)+.002;n1=NZ(np.stack([px.ravel()*1.0,V.ravel()*.2,0*px.ravel()],1),9,2).reshape(px.shape);inn=np.exp(-(u/.20)**2);C=lerp(lerp(C_('#eaa94f'),C_('#c57a2b'),sm(n1+.6*np.abs(u),.1,.7)[...,None]),C_('#fdebc4'),(sm(inn,.35,.7))[...,None])
    m.grid(None,px*s+x,Y_*s+y,V*.205*s+z,C,'gloss',flip=True)
def hsaus(m,s,done,x=0,y=0,z=0):
    c=(('#f0a08a','#dd8270'),('#b8431f','#7a2410'))[done]
    def fn(U,V,C):
        V=V.copy();V[:,1]+=.010*s*np.cos(U[:,2]*1.6)
        if done:g=np.exp(-((((U[:,2]*4.2+U[:,0]*.8)%1)-.5)/.13)**2)*(U[:,1]>-.1);C=C*(1-g[:,None]*.72)
        return V,C
    lump(m,(x,y+.058*s,z),(.041*s,.041*s,.232*s),c,pw=3.0,amp=.02,sub=5,fn=fn,kind='gloss',spot=3)
def zig(m,s,col,x,y,z,ph,n=8,w=.026):m.tube(col,[(x+math.sin(t*PI*n+ph)*w*s,y+.103*s+.010*s*math.cos((t-.5)*3.2),z+(t-.5)*.38*s) for t in np.linspace(0,1,n*4)],.0085*s,'gloss',7)
dish('hd_b')(lambda m:hbun(m,1));dish('hd_s0')(lambda m:hsaus(m,1,0));dish('hd_s1')(lambda m:hsaus(m,1,1));dish('hd_k')(lambda m:zig(m,1,'#d8281c',0,0,0,0));dish('hd_m')(lambda m:zig(m,1,'#ffc628',0,.003,0,1.57))
# ── 닭다리(길이 z, 뼈는 +z)
def drum(m,s,st,x=0,y=0,z=0,ry=0,seed=0):
    c=(('#fbeed0','#f0d6a4'),('#eda345','#b9651c'),('#d8361a','#981c0a'),('#8a4a1c','#56280c'),('#f6b8a4','#e2907c'),('#fffaf0','#f4e8d0'))[st];R=(0,ry,0);q=rotm(R)
    def fn(U,V,C):
        t=sm(U[:,2],-.9,1.0);k=1.12-.62*t**1.3;V=V*np.stack([k,k,1+0*k],1);n=NZ(U,15,seed);V=V*(1+(.010 if st in(0,4) else .055)*np.abs(n))[:,None];w=sm(n,.05,.40)[:,None];C=C*(1-w*.55)+C_(('#fffaf0','#ffcf7a','#f2683c','#c07a34','#fbd9cc','#ffffff')[st])*w*.55;return V,C
    lump(m,(x,y+.066*s,z),(.078*s,.066*s,.125*s),c,rot=R,pw=2.2,amp=.05,fq=3.5,sub=5,fn=fn,kind='clay' if st in(0,5) else 'gloss',seed=seed,dec=.5)
    P=lambda dx,dz:(x+(dx*math.cos(ry)+dz*math.sin(ry))*s,y+.064*s,z+(-dx*math.sin(ry)+dz*math.cos(ry))*s);m.tube('#fbf0dc',[P(0,.09),P(0,.15),P(0,.185)],.015*s,'clay',9)
    for d in(-1,1):lump(m,P(d*.013,.192),(.019*s,.018*s,.018*s),('#fffaf0','#ecd9b8'),sub=2,amp=.05)
for i in range(3):dish(f'cd_{i}')(lambda m,i=i:drum(m,1,i,seed=i*0+3))
# ── 오믈렛(길이 x)
def omel(m,s,x=0,y=0,z=0):
    def fn(U,V,C):
        e=1-.55*np.abs(U[:,0])**2.4;V=V*np.stack([1+0*e,.55+.45*e,e],1);V[:,1]=np.maximum(V[:,1],-.045*s);f=np.exp(-((U[:,2]*1.0-.55+.10*np.sin(U[:,0]*3))/.07)**2)*(U[:,1]>0);V[:,1]-=f*.006*s
        return V,C*(1-f[:,None]*.14)
    lump(m,(x,y+.052*s,z),(.285*s,.074*s,.135*s),('#ffd640','#f7b51e'),amp=.022,fq=3,sub=5,fn=fn,kind='gloss',spot=3,mix=(-.05,.75))
dish('om_e')(lambda m:omel(m,1));dish('om_k')(lambda m:m.tube('#d8281c',[(-.21+.42*t,.128-.052*abs(t*2-1)**2.2,.0+math.sin(t*PI*7)*.045) for t in np.linspace(0,1,36)],.0115,'gloss',7))
# ── 치킨집: 날것 r, 반죽 0, 가루 f, 튀긴 것 1, 양념 2, 간장 3 / 통살 조각
def thigh(m,s,st,x=0,y=0,z=0,ry=0,seed=5):
    c=(('#fbeed0','#f0d6a4'),('#eda345','#b9651c'),('#d8361a','#981c0a'),('#8a4a1c','#56280c'),('#f6b8a4','#e2907c'),('#fffaf0','#f4e8d0'))[st];w2=C_(('#fffaf0','#ffcf7a','#f2683c','#c07a34','#fbd9cc','#ffffff')[st])
    def fn(U,V,C):n=NZ(U,13,seed);V=V*(1+(.012 if st in(0,4) else .065)*np.abs(n)[:,None]);w=sm(n,.05,.40)[:,None];return V,C*(1-w*.55)+w2*w*.55
    lump(m,(x,y+.055*s,z),(.092*s,.056*s,.076*s),c,rot=(0,ry,0),pw=2.5,amp=.16,fq=1.9,sub=4,fn=fn,kind='clay' if st in(0,5) else 'gloss',seed=seed,dec=.6)
def seeds(m,P,s,col,n,sd):
    g=random.Random(sd)
    for x,y,z in P:
        for i in range(n):a=g.uniform(0,6.28);q=g.uniform(0,.045)*s;lump(m,(x+math.cos(a)*q,y+.118*s-q*.45,z+math.sin(a)*q),(.0085*s,.0035*s,.0050*s),(col,col),rot=(0,a,0),sub=1,amp=0)
ST={'r':4,'0':0,'f':5,'1':1,'2':2,'3':3}
for k,v in ST.items():
    dish('cw_'+k)(lambda m,v=v:(drum(m,1,v,seed=3),v in(2,3) and seeds(m,[(0,.012,-.02)],1,'#fff3cf' if v==2 else '#f6dfa8',9,v)));dish('ct_'+k)(lambda m,v=v:(thigh(m,1,v),v in(2,3) and seeds(m,[(0,-.012,0)],1,'#fff3cf' if v==2 else '#f6dfa8',8,v)))
def pile(m,s,A,B,x=0,y=0,z=0):
    L=[(0,-.085,.0,-.055,.5),(1,.065,.0,-.070,.2),(0,.085,.0,.050,2.4),(1,-.080,.0,.065,1.2),(0,.0,.062,-.010,4.0)]
    for i,(k,dx,dy,dz,r) in enumerate(L):
        v=A if dx<=.001 or A==B else B;(thigh if k else drum)(m,.92*s,v,x+dx*s,y+dy*s,z+dz*s,r,3+i)
        if v in(2,3):seeds(m,[(x+dx*s,y+dy*s-.01*s,z+dz*s)],.92*s,'#fff3cf' if v==2 else '#f6dfa8',5,i)
def cbox(m,s,x=0,y=0,z=0,lid=1):
    W,Dp,H=.40,.30,.105;c,c2='#f4ead4','#d23a24'
    m.box('#e6d8ba',W*s,.010*s,Dp*s,x,y+.005*s,z,'clay',.002)
    for a in(-1,1):m.box(c,.010*s,H*s,Dp*s,x+a*W/2*s,y+H/2*s,z,'clay',.002).box(c,W*s,H*s,.010*s,x,y+H/2*s,z+a*Dp/2*s,'clay',.002);m.box(c2,W*s*1.002,.030*s,.011*s,x,y+.045*s,z+a*(Dp/2+.0006)*s,'clay',.001)
    m.box(c,.006*s,H*.8*s,Dp*.96*s,x+.095*s,y+H*.4*s,z,'clay',.001)
    if lid:m.box(c,W*s,.008*s,Dp*.62*s,x,y+(H+.075)*s,z-(Dp/2+.052)*s,'clay',.002,rx=1.05).box(c2,W*.5*s,.009*s,Dp*.16*s,x,y+(H+.082)*s,z-(Dp/2+.048)*s,'clay',.002,rx=1.05)
def mu(m,s,x,y,z):
    m.lathe('#e8f4f6',[(0,0),(.038*s,0),(.046*s,.046*s),(.049*s,.050*s),(.045*s,.050*s),(.040*s,.040*s),(0,.040*s)],x,y,z,'gloss',22);g=random.Random(2)
    for i in range(16):a=i*2.4;q=.032*math.sqrt(i/16)*s;m.box(('#ffffff','#f2f8ee')[i%2],.015*s,.015*s,.015*s,x+math.cos(a)*q,y+(.046+.006*(i%3))*s,z+math.sin(a)*q,'gloss',.002,ry=i,rx=g.uniform(-.5,.5))
def scup(m,s,x,y,z,c='#c8261a'):m.lathe('#fbfbf8',[(0,0),(.026*s,0),(.034*s,.034*s),(.037*s,.036*s),(.033*s,.037*s),(.030*s,.030*s),(0,.030*s)],x,y,z,'gloss',20);m.lathe(c,[(.0325*s,.0335*s),(0,.035*s)],x,y,z,'gloss',20)
def can(m,s,x,y,z,rx=0):
    m.lathe('#5a2414',[(.030*s,-.044*s),(.033*s,-.040*s),(.033*s,.040*s),(.030*s,.046*s)],x,y,z,'gloss',22,rx=rx);m.lathe('#c9ced6',[(0,-.045*s),(.028*s,-.046*s),(.030*s,-.044*s)],x,y,z,'metal',22,rx=rx);m.lathe('#d8dde3',[(.030*s,.046*s),(.027*s,.048*s),(.025*s,.044*s),(0,.044*s)],x,y,z,'metal',22,rx=rx);m.lathe('#f4c14a',[(.0334*s,-.012*s),(.0334*s,.012*s)],x,y,z,'gloss',22,rx=rx)
dish('pk_bx')(lambda m:cbox(m,1));dish('pk_mu')(lambda m:mu(m,1.12,0,0,0));dish('pk_sc')(lambda m:scup(m,1.1,0,0,0));dish('pk_ck')(lambda m:can(m,1.05,0,.036,0,1.57))
for k,(A,B_) in dict(fri=(1,1),yang=(2,2),soy=(3,3),half=(1,2)).items():
    dish('cp_'+k)(lambda m,A=A,B_=B_:pile(m,.80,A,B_))
    def f(m,A=A,B_=B_,k=k):
        s=.80;cbox(m,s);pile(m,.80*s,A,B_,-.050*s,.010*s,0);mu(m,1.12*s,.147*s,.010*s,.085*s)
        if k in('fri','half'):scup(m,1.1*s,.147*s,.010*s,.004*s)
        can(m,1.05*s,.147*s,.046*s,-.088*s,1.57)
    dish('ck_'+k)(f)
exec(a3[a3.index("F1.clear()"):].replace('fd3','fd5').replace("('kb','bed','cab','chair')","('zz',)"))
