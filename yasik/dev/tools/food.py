# 요리 모형(블렌더 bpy). 파는 메뉴는 dist/a/fd.bin + src/fd.json, 나중 가게 것은 dist/a/fd2.bin + src/fd2.json
# python3 tools/food.py [이름,이름] [--render 파일.png]
import sys,os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bl.py'),encoding='utf8').read().split('# ── 붕어 모양 높이판')[0]
exec(src)
from mathutils import noise as nz
PI=math.pi;C_=lambda h:np.array(srgb(h))
def sm(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
_ico={}
def ico(sub):
    if sub not in _ico:
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1);bm.verts.ensure_lookup_table();_ico[sub]=(np.array([v.co[:] for v in bm.verts]),[[v.index for v in f.verts] for f in bm.faces]);bm.free()
    return _ico[sub]
def NZ(P,f,seed=0):return np.array([nz.noise(Vector((p[0]*f+seed*7.3,p[1]*f+seed*3.1,p[2]*f-seed*5.7))) for p in P])
def rotm(r):return np.array(Euler(r).to_matrix())
# 울퉁불퉁한 덩어리. cols=(밝은색,진한색): 노릇노릇한 얼룩, top=(색,시작,끝): 위쪽만 칠, fn(V,C): 모양과 색을 더 만짐
def lump(m,pos,r,cols,rot=(0,0,0),amp=.03,fq=3,sub=3,kind='clay',pw=2,fn=None,dec=0,seed=0,spot=2.2,mix=(-.25,.45),top=None,rnd=0):
    if not hasattr(r,'__len__'):r=(r,r,r)
    U,F=ico(sub);V=U/((np.hypot(U[:,0],U[:,2])**pw+np.abs(U[:,1])**pw if rnd else np.sum(np.abs(U)**pw,1))**(1/pw))[:,None];n=NZ(U,fq,seed);V=V*(1+amp*n)[:,None];t=sm(NZ(U,spot,seed+11)+.35*NZ(U,spot*3.1,seed+5),*mix)[:,None]
    a,b=C_(cols[0]),C_(cols[-1]);C=a*(1-t)+b*t
    if top:q=sm(U[:,1]+.12*NZ(U,5,seed+2),top[1],top[2])[:,None];C=C*(1-q)+C_(top[0])*q
    V=V*np.array(r)
    if fn:V,C=fn(U,V,C)
    V=V@rotm(rot).T+np.array(pos);me=bpy.data.meshes.new('f');me.from_pydata(V.tolist(),[],F);me.update();ca=me.color_attributes.new('c','FLOAT_COLOR','POINT')
    ca.data.foreach_set('color',np.concatenate([np.clip(C,0,1),np.ones((len(C),1))],1).ravel().astype('f'));return m.push(me,None,kind,None,dec)
def stick(m,y0=-.12,y1=.24,r=.0085,col='#e6c78e',x=0,z=0,flat=0):
    if flat:return m.box(col,.030,y1-y0,.013,x,(y0+y1)/2,z,'woody',.006)
    return m.lathe(col,[(0,y0),(r*.4,y0+.004),(r,y0+.022),(r,y1),(0,y1+.003)],x,0,z,'woody',10)
def flecks(m,cen,r,n,cols,size,seed=0,yr=(-1,1),zr=(-1,1),lift=1.0,flat=.45,kind='gloss'):
    g=random.Random(seed);k=0;tr=0
    while k<n and tr<n*40:
        tr+=1;v=Vector((g.gauss(0,1),g.gauss(0,1),g.gauss(0,1))).normalized()
        if not(yr[0]<=v.y<=yr[1] and zr[0]<=v.z<=zr[1]):continue
        k+=1;p=[cen[i]+v[i]*r[i]*lift for i in range(3)];nv=Vector((v.x/r[0],v.y/r[1],v.z/r[2])).normalized();e=nv.to_track_quat('Y','Z').to_euler();s=size*g.uniform(.75,1.3)
        lump(m,p,(s*g.uniform(.8,1.7),s*flat,s*.8),(g.choice(cols),)*2,rot=tuple(e),amp=0,sub=1,kind=kind)
def drizzle(m,pts,col,r=.007):return m.tube(col,pts,r,'gloss',6)
def cup(m,h=.15,r0=.05,r1=.070,cols=('#fff6e4','#e8391f'),y=0,stripe=.45):
    m.lathe(cols[0],[(0,y+.004),(r0*.95,y),(r0,y+.004),(r1,y+h),(r1+.005,y+h+.004),(r1+.004,y+h+.010),(r1-.004,y+h+.006),(r0-.002,y+.02),(0,y+.02)],kind='clay',n=36)
    if stripe:
        a=.30;b=a+stripe*.55;q=lambda t:r0+(r1-r0)*t+.0012
        m.lathe(cols[1],[(q(a),y+h*a),(q(b),y+h*b)],kind='clay',n=36)
def bowl(m,col='#f4f7fa',h=.085,r=.135,band='#3a6ea8',kind='gloss'):
    m.lathe(col,[(0,.0),(.055,.0),(.058,.012),(.062,.014),(r*.80,h*.42),(r,h),(r-.007,h+.003),(r*.76,h*.46),(.04,.026),(0,.024)],kind=kind,n=44)
    if band:m.lathe(band,[(r*.945,h*.80),(r*.985,h*.93)],kind=kind,n=44)
def ribbon(m,P,w,th,cols,z=0,kind='clay',seed=0):  # 구불구불 접힌 판(어묵)
    P=np.array(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.stack([-T[:,1],T[:,0]],1);k=12;a=np.linspace(0,2*PI,k,endpoint=False);ca,sa=np.cos(a),np.sin(a)
    u=np.sign(ca)*np.abs(ca)**.35*w/2;v=np.sign(sa)*np.abs(sa)**.7*th/2;idx=list(range(k))+[0];X=P[:,0][:,None]+N[:,0][:,None]*v[idx];Y=P[:,1][:,None]+N[:,1][:,None]*v[idx];Z=np.repeat((u[idx]+z)[None],len(P),0)
    n=NZ(np.stack([X.ravel(),Y.ravel(),Z.ravel()],1),16,seed).reshape(X.shape);t=sm(n,-.3,.5)[...,None];C=C_(cols[0])*(1-t)+C_(cols[1])*t
    m.grid(None,X,Y,Z,C,kind,flip=True)
    for e,f in((0,1),(-1,0)):
        me=bpy.data.meshes.new('e');me.from_pydata([[X[e,i],Y[e,i],Z[e,i]] for i in range(k)],[],[list(range(k))[::-1 if f else 1]]);me.update();m.push(me,cols[0],kind,smooth=False)
def fold(n=3,h=.075,w=.052,y0=-.02):
    t=np.linspace(0,1,54);w=w*(1+.16*np.sin(t*9.7+1)+.10*np.sin(t*23));x=np.sign(np.sin(t*2*PI*n/2+PI/2))*np.abs(np.sin(t*2*PI*n/2+PI/2))**.8*w;y=y0+t*h*n;return np.stack([x,y],1)
F1={};F2={}
def food(name,m,later=0,**kw):
    k=dict(ao=.10,floor=False,strength=.62);k.update(kw);d=m.done(**k);(F2 if later else F1)[name]=d;print(name,len(d[0]),'점',len(d[4]),'면',flush=True)
RED,RED2='#d8301a','#a81c0c'
want=[a for a in sys.argv[1:] if not a.startswith('-') and not a.endswith('.png')];want=want[0].split(',') if want else None
DEF=[]
def dish(name,later=0,**kw):
    def w(f):DEF.append((name,later,f,kw));return f
    return w
# ══ 지금 파는 메뉴 ══
def eomuk(m,cols,kind,seed):
    P=fold(6,.034,.043,-.035);b=M();ribbon(b,P,.080,.0225,cols,kind=kind,seed=seed)
    r=rotm((0,.72,0)).T
    for i,(p,n,c,k) in enumerate(b.o):b.o[i]=(p@r,n@r,c,k)
    m.o+=b.o
@dish('oden')
def _(m):stick(m,-.14,.215);eomuk(m,('#f6e2b4','#dba85c'),'clay',1)
@dish('spicy')
def _(m):
    stick(m,-.14,.215);eomuk(m,('#ee6f38','#bd2f13'),'gloss',2);flecks(m,(0,.07,0),(.050,.10,.050),22,['#ffe9b0','#4c9a35','#ffb03a'],.0062,3,zr=(.2,1))
def hotbar(m,a,b,fl,sz,n):
    stick(m,-.14,.10,.010);lump(m,(0,.085,0),(.046,.108,.040),(a,b),pw=2.7,amp=.05,fq=4.5,sub=4,seed=n,spot=2.6,dec=.55,kind='gloss');flecks(m,(0,.085,0),(.049,.106,.043),n,fl,sz,n,lift=1.0)
@dish('hb_chili')
def _(m):hotbar(m,'#d9793a','#9c4218',['#e0261a','#3f8f34','#c81e12','#5aa83c'],.0118,30)
@dish('hb_cheese')
def _(m):hotbar(m,'#eeb350','#c27a26',['#fff1a6','#ffd84a','#ffe98a'],.0165,16)
def sausage(m,x,y,z,L,r,cols=('#d2553a','#a5301c'),cut=1,seed=0,rot=(0,0,PI/2)):
    def fn(U,V,C):
        if cut:g=np.exp(-((((U[:,1]*3.2)%1)-.5)/.10)**2)*(U[:,2]>.1);V=V*(1-.10*g)[:,None];C=C*(1-g[:,None]*.55)+C_('#f0b08a')*g[:,None]*.55
        return V,C
    lump(m,(x,y,z),(r,L/2,r),cols,rot=rot,pw=3.2,amp=.015,sub=3,kind='gloss',fn=fn,seed=seed)
def ricecake(m,x,y,z,L,r,cols=('#fbeed6','#e8b878'),rot=(0,0,PI/2),seed=0,kind='gloss',sub=3):lump(m,(x,y,z),(r,L/2,r),cols,rot=rot,pw=4.2,amp=.012,sub=sub,kind=kind,seed=seed)
@dish('hb_sotteok')
def _(m):
    stick(m,-.14,.255)
    for i in range(6):
        y=-.025+i*.047
        if i%2:ricecake(m,0,y,0,.112,.0255,('#fae3bd','#e29a52'),seed=i)
        else:sausage(m,0,y,0,.124,.0275,seed=i)
    drizzle(m,[((.034 if i%2 else -.034),-.03+i*.040,.029) for i in range(8)],'#d1260f',.0075)
    flecks(m,(0,.09,0),(.045,.13,.030),16,['#fff3cf','#ffe9a8'],.0040,7,zr=(.4,1))
def tteokpile(m,y,R,n,seed,cols=('#f2743a','#cf3413'),r=.0165,L=.066,h=.02):
    g=random.Random(seed)
    for i in range(n):
        a=i*2.399+g.uniform(-.3,.3);q=R*math.sqrt((i+.4)/n);ricecake(m,math.cos(a)*q,y+h*(1-q/R)+g.uniform(0,.008),math.sin(a)*q,L,r,cols,(PI/2+g.uniform(-.28,.28),g.uniform(0,PI),0),i+seed)
def greens(m,y,R,n,seed,h=.0):
    g=random.Random(seed)
    for i in range(n):
        a=g.uniform(0,6.3);q=R*math.sqrt(g.random());m.lathe(g.choice(['#4f9a35','#7cc257','#a8d97c']),[(.0045,0),(.0085,0),(.0085,.006),(.0045,.006),(.0045,0)],math.cos(a)*q,y+h*(1-q/R),math.sin(a)*q,'clay',8,rx=g.uniform(-.5,.5),rz=g.uniform(-.5,.5))
@dish('tteok')
def _(m):
    cup(m,.104,.052,.073);m.lathe('#c42a10',[(0,.098),(.070,.094)][::-1],kind='gloss',n=30);tteokpile(m,.106,.054,11,3,r=.0195,L=.070,h=.034)
    for a,x,z in((.4,.030,.026),(2.6,-.032,.012)):lump(m,(x,.142,z),(.030,.0045,.022),('#eab271','#cf7d38'),rot=(.5,a,.25),pw=5,amp=.03,sub=2,kind='gloss')
    greens(m,.158,.048,9,2);flecks(m,(0,.122,0),(.058,.040,.058),14,['#fff3cf'],.0034,4,yr=(.4,1));m.lathe('#e6c78e',[(0,0),(.0035,.004),(.0035,.16),(0,.162)],.014,.125,.0,'woody',8,rz=-.35,rx=.15)
def hotdisc(m,y=0,r=.105,seed=0,cols=('#efb75f','#9a4f14'),pos=(0,0),rot=(0,0,0),bite=0,sub=4,th=.019,dec=.5):
    def fn(U,V,C):
        q=np.hypot(U[:,0],U[:,2]);c=sm(1-q,.0,.62)*(np.abs(U[:,1])>.2);t=(sm(NZ(U,3.4,seed+3)+.42*c,.0,.42)*(q<.9))[:,None];C=C*(1-t*.9)+C_(cols[1])*t*.9;e=sm(q,.86,1)[:,None];C=C*(1-e*.6)+C_('#f7deac')*e*.6;return V,C
    lump(m,(pos[0],y+th,pos[1]),(r,th,r),(cols[0],cols[0]),rot=rot,pw=2.9,amp=.035,fq=2.4,sub=sub,seed=seed,fn=fn,kind='gloss',dec=dec,rnd=1)
@dish('hotteok')
def _(m):
    hotdisc(m,.125,.088,2,rot=(PI/2-.10,0,0),th=.0115);X=np.linspace(-.098,.098,20);Y=np.linspace(-.02,.105,14);Xg,Yg=np.meshgrid(X,Y)
    for s in(1,-1):m.grid('#fffaf0',Xg,Yg+.010*np.sin(Xg*70)*(Yg>.09)+np.where(s<0,.022,0)*(Yg>.02),s*(.030-.022*np.abs(Xg/.098)**3)+.004*np.sin(Xg*38+s),None,'clay',flip=s<0)
    for i in range(3):m.box('#e8472f',.12,.007,.0016,0,.012+i*.020,.0315,'clay',0)
    lump(m,(.034,.118,.026),(.013,.018,.007),('#7a2e08','#5a1e05'),amp=.2,sub=2,kind='gloss');lump(m,(.040,.094,.029),(.0065,.012,.0055),('#7a2e08','#6a2406'),sub=2,kind='gloss')
# 철판 위
def pan(m,st,N=34):
    nog=st=='b';st='d' if nog else st;red={'a':'#e8804a','m':'#dc4a22','d':'#c62a10'}[st];nx,ny=34,30;X,Z=np.meshgrid(np.linspace(-.40,.40,nx),np.linspace(-.365,.365,ny));P=np.stack([X.ravel(),0*X.ravel(),Z.ravel()],1);n=NZ(P,7,{'a':1,'m':2,'d':3}[st]).reshape(X.shape);t=sm(n,-.4,.5)[...,None];m.grid(None,X,.585+n*.012,Z,C_(red)*(1-t)+C_(red)*t*1.18,'gloss',flip=True)
    cols={'a':('#fff3df','#f7dcb8'),'m':('#f8bd8c','#ee8450'),'d':('#f2743a','#cf3413')}[st];g=random.Random(8)
    for i in range(N):
        a=i*2.399;q=.33*math.sqrt((i+.5)/34);ricecake(m,math.cos(a)*q*1.06,.598+g.uniform(0,.014),math.sin(a)*q*.93,.115,.0265,cols,(PI/2+g.uniform(-.13,.13),g.uniform(0,PI),0),i,sub=2)
    R=math.sqrt(N/34)
    for i in range(max(2,round(6*N/34))):a=i*1.05*(34/N if N<20 else 1)+.3;lump(m,(math.cos(a)*.23*R,.622,math.sin(a)*.20*R),(.062,.007,.044),(('#f0d9a4','#dcb268') if st=='a' else ('#eab271','#cc7434')),rot=(g.uniform(-.25,.25),a*2,g.uniform(-.2,.2)),pw=5,amp=.03,sub=2,kind='gloss')
    if st!='a':
        for x,z in((-.14,-.05),(.17,.12),(.05,-.21))[:3 if N>30 else 2 if N>20 else 1]:egg(m,x*R,.614,z*R,.058)
    if not nog:greens(m,.632,.31*R,(26 if st!='a' else 10)*N//34,5)
def egg(m,x,y,z,r,rot=.1):
    lump(m,(x,y,z),(r,r*.62,r*.80),('#fffdf4','#fff3df'),rot=(rot,x*9,0),amp=.01,sub=2,kind='gloss',fn=lambda U,V,C:(np.stack([V[:,0],np.minimum(V[:,1],r*.16),V[:,2]],1),C));lump(m,(x,y+r*.15,z),(r*.50,r*.16,r*.46),('#ffc23c','#f59a1c'),rot=(rot,0,0),amp=.02,sub=2)
for q,st_,N_ in(('a','a',34),('m','m',34),('d3','d',34),('d2','d',23),('d1','d',12)):dish('pan_'+q,ao=.14)(lambda m,st_=st_,N_=N_:pan(m,st_,N_))
@dish('dough_a')
def _(m):lump(m,(0,.036,0),(.088,.044,.088),('#fff4dc','#f3dcae'),amp=.05,fq=2,sub=3,kind='clay',seed=3)
@dish('dough_b')
def _(m):hotdisc(m,0,.122,5,('#f6dba4','#dba65a'),sub=3,dec=0)
@dish('dough_d')
def _(m):hotdisc(m,0,.124,2,sub=4,dec=.45);
# 만드는 중간 모습
def broth(m,cols,seed,extra=None):
    X,Z=np.meshgrid(np.linspace(-.40,.40,34),np.linspace(-.365,.365,30));P=np.stack([X.ravel(),0*X.ravel(),Z.ravel()],1);n=NZ(P,6,seed).reshape(X.shape);t=sm(n,-.35,.4)[...,None];m.grid(None,X,.585+n*.012,Z,C_(cols[0])*(1-t)+C_(cols[1])*t,'gloss',flip=True)
    if extra:extra()
@dish('pan_w',ao=.14)
def _(m):broth(m,('#e9c98a','#f6e0ae'),4,lambda:[lump(m,(x,.590,z),(.020,.006,.020),('#fff3d2','#f7dfa6'),sub=1,amp=0,kind='gloss') for x,z in((-.2,.1),(.1,-.15),(.24,.14),(-.08,-.2),(.02,.12))])
@dish('pan_r',ao=.14)
def _(m):broth(m,('#d8431c','#f0772e'),5,lambda:[lump(m,(x,.590,z),(r,.010,r*.7),('#b8240c','#93170a'),amp=.2,sub=2,kind='gloss',seed=i) for i,(x,z,r) in enumerate(((-.1,.05,.09),(.14,-.08,.07),(.05,.17,.05)))])
@dish('pan_b',ao=.14)
def _(m):pan(m,'b')
@dish('paddle')
def _(m):m.lathe('#b9804a',[(0,.0),(.012,.002),(.013,.30),(.017,.40),(0,.41)],0,.10,0,'woody',12);m.box('#c98f56',.105,.15,.016,0,.055,0,'woody',.007)
@dish('dough_o')
def _(m):lump(m,(0,.014,0),(.112,.014,.112),('#fff6e2','#f6e4bd'),amp=.06,fq=2,sub=3,rnd=1,pw=2.6)
@dish('dough_s')
def _(m):
    lump(m,(0,.014,0),(.112,.014,.112),('#fff6e2','#f6e4bd'),amp=.06,fq=2,sub=3,rnd=1,pw=2.6);lump(m,(0,.030,0),(.060,.026,.060),('#8a4a1c','#5e2c0c'),amp=.14,fq=8,sub=3);g=random.Random(3)
    for i in range(12):a=i*2.4;q=.048*math.sqrt(i/12);lump(m,(math.cos(a)*q,.054-q*.32,math.sin(a)*q),(.0085,.005,.006),('#e9cf96','#cfa968') if i%3 else ('#6f9a4a','#547a36'),rot=(0,a,.3),sub=1,amp=0)
@dish('mk_board')
def _(m):m.box('#c99255',.74,.030,.56,0,0,0,'woodx',.010);m.box('#a8743c',.74,.032,.022,0,0,.240,'woodx',.004)
def sheet(m,top):
    lump(m,(0,.012,0),(.060,.013,.120),('#f6d9b8','#e8bd93'),pw=3,amp=.05,fq=4,sub=3,kind='gloss');g=random.Random(5)
    for i in range(14 if top else 0):
        x,z=g.uniform(-.036,.036),g.uniform(-.09,.09)
        if top==1:lump(m,(x,.026,z),(.010,.0055,.0065),(g.choice(['#e0261a','#3f8f34','#5aa83c']),)*2,rot=(0,g.uniform(0,3),0),sub=1,amp=0,kind='gloss')
        elif i<8:m.box('#ffd23e',.018,.014,.020,x,.028,z,'gloss',.003,ry=g.uniform(0,3))
for i_,n_ in enumerate(('mk_sheet','mk_chili','mk_cheese')):dish(n_)(lambda m,i_=i_:sheet(m,i_))
def so(m,cols,sa,kind):
    stick(m,-.14,.255)
    for i in range(6):
        y=-.025+i*.047
        if i%2:ricecake(m,0,y,0,.098,.0212,cols,seed=i,kind=kind,sub=2)
        elif sa:sausage(m,0,y,0,.107,.0232,sa,seed=i)
@dish('so_rice')
def _(m):so(m,('#fffaf0','#f6e8d0'),None,'clay')
@dish('so_fry')
def _(m):so(m,('#fbe0b2','#dd9648'),('#d2553a','#a5301c'),'gloss')
# 자동화 부품(뒤쪽과 옆에 붙음. 음식은 안 가림)
ST_,SD_='#c3c9d2','#8d96a3'
@dish('au1')
def _(m):
    for x in(-.44,.44):m.box(SD_,.035,.50,.035,x,.80,-.44,'metal',.006)
    m.box(ST_,.93,.035,.07,0,1.03,-.44,'metal',.008)
    for x,c in((-.22,'#f6e4bd'),(.02,'#d8391c'),(.26,'#fff6e2')):m.lathe('#e8ecf2',[(0,1.02),(.030,1.02),(.036,1.06),(.095,1.12),(.098,1.25),(.090,1.25),(.086,1.13),(0,1.12)],x,0,-.44,'metal',26);m.lathe(c,[(.088,1.225),(.05,1.245),(0,1.25)],x,0,-.44,'gloss',22)
@dish('au2')
def _(m):
    m.box('#f0912d',.07,.62,.07,.45,.86,-.30,'gloss',.014);m.box('#f0912d',.07,.07,.44,.45,1.15,-.10,'gloss',.014);m.lathe(SD_,[(0,-.06),(.055,-.06),(.055,.06),(0,.06)],.45,1.15,.10,'metal',20,rz=PI/2);m.box(ST_,.30,.035,.035,.32,1.15,.10,'metal',.008);m.lathe(ST_,[(0,0),(.016,0),(.016,.30),(0,.30)],.20,.85,.10,'metal',12);m.box(ST_,.12,.016,.09,.20,.85,.10,'metal',.005)
@dish('au3')
def _(m):
    m.box('#3a6ea8',.16,.26,.07,-.47,.66,.36,'gloss',.014);m.box('#e8ecf2',.11,.08,.008,-.47,.72,.399,'clay',.003)
    for i,c in enumerate(('#5fd35f','#ffd23e','#e8472f')):m.lathe(c,[(0,.012),(.010,.012),(.014,.004),(.014,-.004),(0,-.004)],-.51+i*.04,.63,.399,'gloss',14,rx=PI/2)
    m.lathe(SD_,[(0,.79),(.010,.79),(.010,.86),(0,.86)],-.47,0,.36,'metal',10);m.lathe('#5fd35f',[(0,.855),(.032,.86),(.036,.885),(.026,.915),(0,.925)],-.47,0,.36,'gloss',18)
@dish('au4')
def _(m):
    m.box(SD_,.16,.05,.46,.50,.545,.16,'metal',.010);m.box('#2b2f38',.12,.012,.44,.50,.576,.16,'iron',.003)
    for z in(.02,.14,.26):m.box('#ffd23e',.055,.006,.018,.50,.585,z,'gloss',.002)
    m.box('#e8472f',.18,.13,.06,.50,.63,.40,'gloss',.012);m.box('#fff3df',.10,.05,.008,.50,.635,.432,'clay',.002)
# 속 재료 그릇
def fbowl(m,cols,fn,spoon=1):
    m.lathe('#c9ced6',[(0,0),(.085,0),(.095,.006),(.145,.085),(.156,.100),(.153,.106),(.143,.098),(.09,.03),(0,.03)],kind='metal',n=40);lump(m,(0,.080,0),(.134,.040,.134),cols,amp=.10,fq=4,sub=4,rnd=1,pw=2.2,dec=.5,kind='gloss');fn()
    if spoon:m.lathe('#b9804a',[(0,0),(.012,.004),(.014,.11),(.017,.20),(.012,.225),(0,.228)],.055,.085,.0,'woody',12,rz=-.62);lump(m,(.040,.092,0),(.034,.012,.026),('#b9804a','#a06a38'),rot=(0,0,-.62),sub=2,amp=0)
@dish('fl_bean')
def _(m):fbowl(m,('#6e2f3c','#45141f'),lambda:[lump(m,(math.cos(i*2.4)*.105*math.sqrt(i/26),.118-.030*(i/26),math.sin(i*2.4)*.105*math.sqrt(i/26)),(.0165,.0115,.0115),('#84394a','#561b28'),rot=(0,i*1.9,0),sub=2,kind='gloss') for i in range(26)])
@dish('fl_custard')
def _(m):fbowl(m,('#ffe27a','#f5bd34'),lambda:[m.tube('#fff0a6',[(math.cos(b)*(.085-.0125*b),.112+.0045*b,math.sin(b)*(.085-.0125*b)) for b in np.linspace(0,6.2,14)],.013,'gloss',8)])
@dish('fl_sweet')
def _(m):fbowl(m,('#9a63bf','#6d3a94'),lambda:[lump(m,(math.cos(i*2.4)*.09*math.sqrt(i/9),.120-.02*(i/9),math.sin(i*2.4)*.09*math.sqrt(i/9)),(.030,.018,.026),('#c79be0','#8a55b0') if i%3 else ('#ffd257','#f0a72c'),amp=.16,fq=5,sub=2,seed=i) for i in range(10)])
@dish('fl_pz')
def _(m):fbowl(m,('#d8431f','#a82410'),lambda:[m.box('#ffe08a' if i%2 else '#fff0b8',.048,.0075,.0085,math.cos(i*2.4)*.10*math.sqrt(i/20),.121-.026*(i/20),math.sin(i*2.4)*.10*math.sqrt(i/20),'gloss',.002,ry=i*1.7) for i in range(20)]+[leaf(m,(-.03,.126,.03),.020,rot=(.1,.6,0))])
@dish('raw_hb')
def _(m):stick(m,-.14,.10,.010);lump(m,(0,.085,0),(.044,.104,.038),('#f3d2ae','#e2ab80'),pw=2.7,amp=.05,fq=4.5,sub=3,seed=5)
@dish('raw_so')
def _(m):
    stick(m,-.14,.255)
    for i in range(6):
        y=-.025+i*.047
        if i%2:ricecake(m,0,y,0,.098,.0210,('#fffaf0','#f6e8d0'),seed=i,kind='clay')
        else:sausage(m,0,y,0,.106,.0230,('#e39a86','#cf7a66'),seed=i)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'food2.py'),encoding='utf8').read())
for name,later,f,kw in DEF:
    if want and name not in want:continue
    random.seed(3);m=M();f(m);food(name,m,later,**kw)
if not want:
    for D,fn in((F1,'fd'),(F2,'fd2')):
        B=[];J={};off=0
        def add(a):
            global off
            b=a.tobytes();b+=b'\0'*(-len(b)%4);B.append(b);o=off;off+=len(b);return o
        for n,(p,nn,c,k,t) in D.items():
            nn=nn/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-6);J[n]=dict(v=len(p),c=t.size,p=add(p.astype('<f4')),n=add(np.round(nn*127).astype('i1')),q=add(np.clip(np.round(c*255),0,255).astype('u1')),k=add(k.astype('u1')),i=add(t.astype('<u2')))
        open(f'dist/a/{fn}.bin','wb').write(b''.join(B));json.dump(J,open(f'src/{fn}.json','w'));print(fn,'bytes',off)
