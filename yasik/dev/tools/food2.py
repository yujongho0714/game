# ══ 다음 가게 간판(지금 게임에서도 아이콘으로 씀) + 나중에 쓸 요리 ══
def bun(m,y,r,h,top=1,seed=0):lump(m,(0,y,0),(r,h,r),('#e8a24c','#b9691f') if top else ('#edb05c','#c98534'),pw=2.3,amp=.02,sub=4,rnd=1,seed=seed,dec=.5,kind='gloss',fn=(lambda U,V,C:(np.stack([V[:,0],np.maximum(V[:,1],-h*.42),V[:,2]],1),np.where((U[:,1]<-.35)[:,None],C_('#f8dfae'),C))) if top else None)
def frill(m,y,r,cols,amp=.010,seed=0,n=9,th=.004):
    A=np.linspace(0,2*PI,64);R=np.linspace(0,1,7);a,q=np.meshgrid(A,R);k=1+.07*np.sin(a*n+seed)+.05*np.sin(a*5+seed*2);X=np.cos(a)*q*r*k;Z=np.sin(a)*q*r*k;Y=y+amp*np.sin(a*n*1.5+seed)*q**3;t=(q**2)[...,None];C=C_(cols[0])*(1-t)+C_(cols[1])*t
    m.grid(None,X,Y+th/2,Z,C,'clay',flip=True);m.grid(None,X,Y-th/2,Z,C,'clay')
def slab(m,y,w,cols,rot=.4,th=.006,drop=.022):
    x=np.linspace(-w,w,15);X,Z=np.meshgrid(x,x);d=np.clip(np.hypot(X,Z)-w*.94,0,1);Y=y-d*drop/(w*.42);c,s=math.cos(rot),math.sin(rot);a,b=X*c-Z*s,X*s+Z*c
    m.grid(cols,a,Y+th/2,b,None,'gloss',flip=True);m.grid(cols,a,Y-th/2,b,None,'gloss')
    for i in range(4):
        q=x;o=[(q,0*q-w),(0*q+w,q),(-q,0*q+w),(0*q-w,-q)][i];e=np.clip(np.hypot(*o)-w*.94,0,1);X2,Z2=o[0]*c-o[1]*s,o[0]*s+o[1]*c;yy=y-e*drop/(w*.42);m.grid(cols,np.stack([X2,X2]),np.stack([yy-th/2,yy+th/2]),np.stack([Z2,Z2]),None,'gloss',flip=True)
def leaf(m,p,s,col='#4f9a35',rot=(0,0,0)):lump(m,p,(s,s*.10,s*.5),(col,'#357a28'),rot=rot,amp=.08,sub=2,kind='clay')
def plate_(m,r=.15,col='#fbfcfe',rim='#dfe6ee'):m.lathe(col,[(0,0),(r*.55,0),(r*.6,.006),(r*.97,.020),(r,.024),(r*.97,.027),(r*.62,.013),(0,.011)],kind='gloss',n=48);m.lathe(rim,[(r*.90,.0235),(r*.955,.0262)],kind='gloss',n=48)
def berry(m,p,s,rot=(0,0,0),glaze=0,seed=0):
    def fn(U,V,C):k=1-.42*sm(-U[:,1],-.2,1);V=V*np.stack([k,1+0*k,k],1);return V,C
    lump(m,p,(s*.86,s,s*.86),('#e92b2b','#c3101c'),rot=rot,amp=.02,sub=3,kind='gloss',fn=fn,seed=seed);R=rotm(rot).T
    for i in range(18):
        y=1-(i+.5)*2/18;q=math.sqrt(1-y*y);a=i*2.4;k=1-.42*float(sm(-y,-.2,1));v=np.array([math.cos(a)*q*.86*k,y,math.sin(a)*q*.86*k])*s*1.0;lump(m,tuple(v@R+np.array(p)),(s*.045,s*.075,s*.045),('#ffd76a','#ffd76a'),sub=1,amp=0,rot=rot)
    for i in range(5):a=i*1.257;v=np.array([math.cos(a)*s*.36,s*.93,math.sin(a)*s*.36]);lump(m,tuple(v@R+np.array(p)),(s*.34,s*.05,s*.13),('#5fae3c','#3f8a2c'),rot=(rot[0],-a,rot[2]),sub=1,amp=0)
@dish('burger')
def _(m):
    lump(m,(0,.022,0),(.120,.026,.120),('#edb05c','#c98534'),pw=3.4,amp=.015,sub=3,rnd=1,kind='gloss');frill(m,.054,.142,('#8fd052','#4f9f30'),.012,1);frill(m,.060,.136,('#a5dc62','#5fb038'),.010,3,8)
    lump(m,(0,.080,0),(.122,.021,.122),('#7a4326','#4c2613'),pw=3.4,amp=.06,fq=7,sub=4,rnd=1,dec=.5,spot=6);slab(m,.104,.098,'#ffc22e',.5,.007,.034)
    for x,z in((-.05,.035),(.052,.02),(0,-.055)):lump(m,(x,.114,z),(.058,.008,.058),('#e23a26','#c4220f'),pw=3.4,rnd=1,sub=2,amp=.01,kind='gloss')
    bun(m,.146,.124,.074,seed=3);g=random.Random(4)
    for i in range(34):
        y=1-.62*(i+.5)/34*1.0;q=math.sqrt(1-y*y);a=i*2.399;lump(m,(math.cos(a)*q*.122,.146+y*.0745,math.sin(a)*q*.122),(.0062,.0026,.0038),('#fff3cf','#fff3cf'),rot=(math.sin(a)*q*.9,g.uniform(0,3),-math.cos(a)*q*.9),sub=1,amp=0)
@dish('pizza')
def _(m):
    # 한 조각: 앞이 뾰족
    n,k=22,30;t=np.linspace(0,1,k);u=np.linspace(-1,1,n);U,Tt=np.meshgrid(u,t);X=U*(.003+.127*Tt);Z=.15-Tt*.26;ed=np.clip((1-np.abs(U))*4,0,1);nz1=NZ(np.stack([X.ravel(),0*X.ravel(),Z.ravel()],1),16,3).reshape(X.shape)
    Y=.016+.010*ed**.5+.004*nz1;C=C_('#ffd257')*(1-sm(nz1,.1,.5)[...,None])+C_('#e88a26')*sm(nz1,.1,.5)[...,None];C=np.where((ed<.30)[...,None],C_('#d8431c'),C);m.grid(None,X,Y,Z,C,'gloss',flip=False)
    m.grid('#e0a452',X,0*X+.0,Z,None,'clay',flip=True)
    for s in(-1,1):e=(s*(.003+.127*t));m.grid('#e8b565',np.stack([e,e]),np.stack([0*t,0*t+.017]),np.stack([.15-t*.26]*2),None,'clay',flip=s>0)
    pts=[(-.134,.026,-.095),(-.075,.032,-.122),(0,.034,-.130),(.075,.032,-.122),(.134,.026,-.095)];lump(m,(0,.024,-.115),(.140,.029,.030),('#eeb25a','#b4681f'),pw=2.4,amp=.07,fq=4,sub=4,dec=.5,fn=lambda U_,V,C:(np.stack([V[:,0],V[:,1],V[:,2]+(V[:,0]/.14)**2*.022],1),C))
    for x,z in((-.045,-.055),(.050,-.045),(.002,.015),(.012,-.085),(-.018,.085)):lump(m,(x,.030,z),(.025,.0055,.025),('#d23c22','#a8230f'),pw=3.2,rnd=1,sub=2,amp=.02,kind='gloss');
    leaf(m,(-.030,.036,-.015),.021,rot=(.1,.6,.1));leaf(m,(.040,.036,-.002),.019,rot=(-.1,2.2,.1))
    for x,z in((.028,.045),(-.062,-.085),(.072,-.082)):m.lathe('#2c2a30',[(.0055,0),(.012,0),(.013,.004),(.012,.008),(.0055,.008),(.0055,0)],x,.028,z,'gloss',12)
@dish('tang')
def _(m):
    stick(m,-.16,.30,.008)
    for i in range(4):y=.0+i*.078;berry(m,(0,y,0),.045 if i<3 else .042,(0,i*1.3,0),seed=i)
    for i in range(4):
        y=.0+i*.078;lump(m,(-.018,y+.018,.035),(.006,.012,.003),('#ffffff','#ffffff'),rot=(0,-.4,-.3),sub=1,amp=0,kind='gloss')
@dish('cafe')
def _(m):
    m.lathe('#f6efe4',[(0,.02),(.040,.02),(.046,.024),(.070,.085),(.074,.120),(.070,.123),(.064,.090),(0,.090)],kind='gloss',n=44);m.lathe('#b9713a',[(.0685,.111),(0,.1125)],kind='gloss',n=44);m.lathe('#fbfcfe',[(0,.004),(.06,.004),(.105,.016),(.112,.021),(.108,.024),(.055,.013),(0,.013)],kind='gloss',n=48)
    m.tube('#f6efe4',[(.066,.105,0),(.105,.108,0),(.112,.075,0),(.090,.052,0),(.056,.050,0)],.0085,'gloss',8)
    n=40;X,Z=np.meshgrid(np.linspace(-.05,.05,n),np.linspace(-.05,.05,n));x,z=X/.036,-Z/.036;H=(x*x+(z*1.05-np.sqrt(np.abs(x))*.72)**2)<.72;m.grid('#fff6e6',X,0*X+.1150,Z,None,'gloss',H,flip=True)
    for i in range(2):m.tube('#ffffff',[(-.015+i*.03,.135,0),(-.03+i*.03,.16,.0),(0+i*.03,.185,0),(-.015+i*.03,.21,0)],.0035,'clay',6)
L2=dict(later=1)
@dish('gyeranppang',1)
def _(m):
    lump(m,(0,.040,0),(.128,.046,.070),('#f0b558','#c47a2a'),pw=2.8,amp=.025,sub=4,dec=.5);lump(m,(0,.076,0),(.094,.019,.049),('#fffdf4','#fff1d2'),pw=2.5,amp=.05,sub=3,kind='gloss');lump(m,(.006,.090,0),(.038,.017,.034),('#ffb52a','#f2901a'),sub=3,kind='gloss');flecks(m,(0,.076,0),(.09,.021,.046),12,['#4c9a35'],.0052,3,yr=(.5,1));m.box('#fff8ea',.262,.045,.146,0,.018,0,'clay',.012)
@dish('gungoguma',1)
def _(m):
    f=lambda U,V,C:(V*np.stack([1+0*U[:,0],1-.35*sm(np.abs(U[:,0]),.4,1),1-.35*sm(np.abs(U[:,0]),.4,1)],1),C)
    lump(m,(-.02,.045,-.035),(.135,.046,.048),('#93406a','#5e2342'),rot=(0,.25,.03),amp=.10,fq=4,sub=4,fn=f,dec=.5);lump(m,(-.055,.048,.060),(.080,.046,.046),('#93406a','#5e2342'),rot=(0,.10,0),amp=.08,fq=4,sub=3,fn=f)
    lump(m,(.012,.050,.052),(.030,.039,.039),('#ffc638','#f09a1a'),amp=.12,fq=6,sub=3,kind='gloss');lump(m,(.010,.050,.053),(.020,.043,.043),('#a8527c','#7a3458'),amp=.05,sub=3)
@dish('bingsu',1)
def _(m):
    bowl(m,h=.085,r=.125,band='#7fb8dc');lump(m,(0,.080,0),(.112,.075,.112),('#ffffff','#e6f1fa'),amp=.10,fq=6,sub=4,dec=.5);lump(m,(0,.150,0),(.056,.024,.056),('#6a2a1c','#431610'),amp=.16,fq=7,sub=3,kind='gloss');g=random.Random(2)
    for i in range(16):a=i*2.4;q=.045*math.sqrt(i/16);lump(m,(math.cos(a)*q,.171-q*.25,math.sin(a)*q),(.0115,.0085,.0085),('#7c3020','#521a12'),rot=(0,a,0),sub=2,kind='gloss')
    for i in range(6):a=i*1.047+.3;m.box(['#fff3e2','#f5b4c0','#bfe0a0'][i%3],.024,.018,.024,math.cos(a)*.082,.128,math.sin(a)*.082,'clay',.005,ry=a)
    for a in(.0,2.1,4.2):berry(m,(math.cos(a)*.052,.158,math.sin(a)*.052),.021,(.5*math.sin(a),0,-.5*math.cos(a)))
@dish('tang_grape',1)
def _(m):
    stick(m,-.16,.29,.0075)
    for i in range(5):lump(m,(0,-.005+i*.060,0),(.034,.031,.034),[('#9ed04e','#6fae2c'),('#7a3f9a','#4f2170')][i%2],amp=.01,sub=3,kind='gloss');lump(m,(-.013,.007+i*.060,.028),(.0045,.009,.003),('#ffffff','#ffffff'),rot=(0,-.4,-.3),sub=1,amp=0,kind='gloss')
@dish('mandu',1)
def _(m):
    m.lathe('#c9964f',[(0,0),(.140,0),(.146,.01),(.146,.052),(.138,.054),(.136,.02),(0,.018)],kind='woody',n=44);m.lathe('#8f5f2c',[(.147,.014),(.149,.018),(.149,.024),(.147,.028)],n=44)
    for i in range(6):
        a=i*1.257;x,z=(0,0) if i==5 else (math.cos(a)*.084,math.sin(a)*.084)
        def fn(U,V,C):an=np.arctan2(U[:,2],U[:,0]);t=sm(U[:,1],.25,.95);k=1+.09*np.sin(an*9)*t;return np.stack([V[:,0]*k*(1-.45*t),V[:,1]+.010*t,V[:,2]*k*(1-.45*t)],1),C*(1-.10*(np.sin(an*9)<-.4)*t)[:,None]
        lump(m,(x,.045,z),(.043,.033,.043),('#fffaf0','#f4e6cc'),amp=.015,sub=3,fn=fn,seed=i,kind='gloss')
@dish('gimbap',1)
def _(m):
    plate_(m,.165,'#e9d9bd','#cdb78f')
    for i in range(7):
        a=i*PI/3;x,z=(0,0) if i==6 else (math.cos(a)*.088,math.sin(a)*.088);y=.030+(.004 if i==6 else 0);rx=.10
        m.lathe('#1f2a22',[(0,-.017),(.040,-.017),(.0425,-.014),(.0425,.014),(.040,.017),(.0385,.0175)],x,y,z,'clay',26);lump(m,(x,y+.015,z),(.0385,.006,.0385),('#ffffff','#f1efe6'),rnd=1,pw=4,amp=.10,fq=14,sub=3)
        for j,(c,w) in enumerate((('#ffd23e',.011),('#f0813a',.009),('#5fa83c',.009),('#e0574a',.010),('#7a4a28',.009))):b=j*1.257+i;m.box(c,w*1.5,.008,w*1.5,x+math.cos(b)*.017,y+.020,z+math.sin(b)*.017,'gloss',.002,ry=b)
@dish('ramen',1)
def _(m):
    bowl(m,'#2f3542',.10,.140,'#d8452f');m.lathe('#e0601c',[(.128,.080),(0,.082)],kind='gloss',n=44);g=random.Random(5)
    for i in range(22):
        a=g.uniform(0,6.28);r=g.uniform(.01,.075);cx,cz=math.cos(a)*r*.6,math.sin(a)*r*.6;w=g.uniform(.022,.050);p=[(cx+math.cos(b+a)*w,.086+.007*math.sin(b*2+i)+i*.0005,cz+math.sin(b+a)*w) for b in np.linspace(0,5.2,8)];m.tube(g.choice(['#ffdf7e','#f8cd5c']),p,.0048,'gloss',6)
    egg(m,.052,.104,.040,.036);
    for i in range(2):m.box('#223026',.055,.066,.004,-.070+i*.018,.115,-.070-i*.012,'clay',.001,rx=-.25,ry=.6)
    lump(m,(-.05,.102,.040),(.036,.006,.026),('#f4b9a2','#d98668'),rot=(.1,.5,.1),pw=3,sub=2,kind='gloss');greens(m,.106,.07,14,4)
@dish('steak',1)
def _(m):
    m.lathe('#2a2d33',[(0,0),(.150,0),(.160,.010),(.156,.018),(.140,.013),(0,.012)],kind='iron',n=48)
    def fn(U,V,C):g=np.maximum(np.exp(-((((U[:,0]*2.6+U[:,2]*.9)%1)-.5)/.09)**2),0)*(U[:,1]>.2);V=V*(1+.18*np.sin(np.arctan2(U[:,2],U[:,0])*2+.6))[:,None]*[1,1,.92];return V,C*(1-g[:,None]*.75)
    lump(m,(-.018,.036,-.010),(.092,.022,.070),('#a0562c','#6e3417'),pw=3,rnd=1,amp=.04,fq=4,sub=4,fn=fn,kind='gloss',dec=.6);m.box('#ffe27a',.028,.012,.028,-.02,.064,-.005,'gloss',.004,ry=.4)
    for i in range(3):m.tube('#5a9e3a',[(.082,.028,.02+i*.022),(.110,.032,-.01+i*.02),(.128,.026,-.045+i*.018)],.0055,'gloss',7)
    for i in range(3):lump(m,(-.07+i*.045,.030,.092),(.021,.017,.017),('#f0b04a','#c8802a'),amp=.08,sub=2,seed=i)
    for x in(.082,.112):lump(m,(x,.030,.080-(x-.082)*.6),(.014,.014,.014),('#e8321f','#c81e10'),sub=2,amp=0,kind='gloss')
    m.tube('#4f8f35',[(-.06,.062,-.03),(-.02,.070,.0),(.03,.064,.03)],.003,'clay',6)
    for i in range(8):t=i/7;leaf(m,(-.06+.09*t,.066+.006*math.sin(t*3),-.03+.06*t),.011,rot=(0,2.2+(i%2)*1.6,0))
@dish('pasta',1)
def _(m):
    plate_(m,.16);g=random.Random(7)
    for i in range(34):
        a=g.uniform(0,6.28);h=i/34;w=.080*(1-h*.72);p=[(math.cos(b+a)*w*(1+.12*math.sin(b*3+i)),.020+h*.062+.004*math.sin(b*2+i),math.sin(b+a)*w*(1+.12*math.cos(b*2+i))) for b in np.linspace(0,5.0,9)];m.tube(g.choice(['#ffd97a','#f3bd52','#f0a848']),p,.0052,'gloss',6)
    lump(m,(0,.082,0),(.050,.022,.046),('#d8391c','#ad2410'),amp=.22,fq=5,sub=3,kind='gloss')
    for x,z in((.02,.012),(-.022,.004),(.002,-.024)):lump(m,(x,.106,z),(.019,.018,.019),('#8a4a2a','#5c2c16'),amp=.10,fq=6,sub=2)
    leaf(m,(.002,.126,.004),.022,rot=(.2,.4,.2));leaf(m,(-.010,.126,.012),.018,rot=(.1,2.4,-.2))
@dish('fries',1,strength=.4)
def _(m):
    g=random.Random(3)
    for i in range(26):x,z=-.055+.110*((i*.618)%1),-.020+.045*((i*.37)%1);h=g.uniform(.13,.19);m.box(g.choice(['#ffd45a','#f8bf3e','#ffde78']),.0145,h,.0145,x,.055+h/2,z,'clay',.003,rx=g.uniform(-.12,.12),rz=-x*3+g.uniform(-.08,.08),ry=g.uniform(0,1))
    X=np.linspace(-1,1,43);Yv=np.linspace(0,1,10);U,Vv=np.meshgrid(X,Yv);W=.052+.024*Vv
    for s in(1,-1):top=.125-(.040 if s>0 else 0)*(1-U**2)+(.018 if s<0 else 0);C=np.where(((np.floor((U+1)*3.5).astype(int))%2==0)[...,None],C_('#fff6e4'),C_('#2f9c8c'));m.grid(None,U*W,Vv*top,s*(.030+.010*Vv)*np.sqrt(np.clip(1-.75*U**2,0,1))+0*U,C,'clay',flip=s<0)
@dish('hotdog',1)
def _(m):
    for s in(-1,1):lump(m,(0,.040,s*.030),(.140,.036,.030),('#eeb055','#c27628'),rot=(s*.25,0,0),pw=2.7,amp=.02,sub=3)
    lump(m,(0,.026,0),(.138,.024,.040),('#f6d79c','#e2aa5a'),pw=2.7,sub=3);sausage(m,0,.066,0,.310,.0245,('#d2553a','#9c2a17'),0,rot=(0,0,PI/2))
    drizzle(m,[(-.12+i*.0171,.0925,.013*(1 if i%2 else -1)) for i in range(15)],'#ffcb1f',.0055);drizzle(m,[(-.12+i*.0171,.0905,-.013*(1 if i%2 else -1)) for i in range(15)],'#d1260f',.0050)
@dish('chicken',1)
def _(m):
    m.box('#f7efe0',.25,.05,.19,0,.025,0,'clay',.01);m.box('#e23b22',.252,.016,.192,0,.030,0,'clay',.003);g=random.Random(6)
    for i,(x,y,z,r) in enumerate(((-.07,.068,-.035,.4),(.060,.070,-.040,2.2),(-.055,.072,.045,1.2),(.065,.070,.045,-.5),(0,.105,0,.9))):
        c=('#e29a3e','#a85a1a') if i%2 else ('#d4481f','#a02a0e');d=np.array([math.cos(r),0,math.sin(r)]);lump(m,(x,y,z),(.052,.036,.038),c,rot=(0,-r,0),amp=.16,fq=7,sub=4,spot=5,dec=.55,kind='gloss',seed=i);lump(m,(x+d[0]*.058,y+.004,z+d[2]*.058),(.030,.0105,.0105),('#fff3df','#eed9b4'),rot=(0,-r,0),sub=2);lump(m,(x+d[0]*.086,y+.004,z+d[2]*.086),(.012,.014,.017),('#fff8ea','#f0e0c0'),rot=(0,-r,0),amp=.1,sub=2)
    flecks(m,(0,.09,0),(.105,.050,.075),18,['#fff3cf'],.0042,4,yr=(.35,1))
@dish('jeon',1)
def _(m):
    plate_(m,.165,'#d9c3a0','#b99a6a');hotdisc(m,.014,.128,4,('#efc062','#b26d20'),th=.012);g=random.Random(9)
    for i in range(12):a=g.uniform(0,3.1);x,z=g.uniform(-.07,.07),g.uniform(-.07,.07);d=g.uniform(.03,.05);m.tube('#4f9235',[(x-math.cos(a)*d,.0385,z-math.sin(a)*d),(x,.041,z),(x+math.cos(a)*d,.0385,z+math.sin(a)*d)],.0062,'gloss',6)
    for i in range(6):a=i*1.05+.4;lump(m,(math.cos(a)*.07,.040,math.sin(a)*.07),(.015,.006,.009),('#f8b7a0','#ee8a70'),rot=(0,a,0),sub=2,kind='gloss')
    for i in range(5):a=i*1.3;m.lathe('#d8301a',[(.006,0),(.011,0),(.011,.004),(.006,.004),(.006,0)],math.cos(a)*.035,.040,math.sin(a)*.035,'gloss',10)
@dish('bibimbap',1)
def _(m):
    bowl(m,'#3a3230',.090,.140,None,'iron');lump(m,(0,.070,0),(.122,.020,.122),('#ffffff','#f0ece0'),rnd=1,pw=3,amp=.08,fq=14,sub=3);g=random.Random(3)
    for k,c in enumerate((['#5fa83c','#3f7f2a'],['#f0813a','#e06a22'],['#7a4326','#5c2f18'],['#fff6dc','#efe0b0'],['#8a5a34','#6b4222'],['#a7d46a','#7eb648'])):
        a=k*PI/3
        for i in range(9):x,z=math.cos(a)*.078+g.uniform(-.022,.022),math.sin(a)*.078+g.uniform(-.022,.022);b=a+g.uniform(-.5,.5);m.tube(c[i%2],[(x-math.cos(b)*.024,.090,z-math.sin(b)*.024),(x,.100+g.uniform(0,.008),z),(x+math.cos(b)*.024,.090,z+math.sin(b)*.024)],.0050,'gloss',6)
    egg(m,0,.106,0,.046,.05);flecks(m,(0,.106,0),(.09,.012,.09),12,['#fff3cf'],.004,3,yr=(.6,1))
@dish('shrimp',1)
def _(m):
    m.box('#f1e3c6',.24,.012,.17,0,.006,0,'clay',.004)
    for j in range(3):
        z=-.050+j*.050;P=[(math.cos(b)*.066-.01,.034+0*b,math.sin(b)*.032+z) for b in np.linspace(.2,2.7,8)]
        for i,p in enumerate(P):r=.024-.0016*i;lump(m,p,(r*.80,r,r),('#f0ad4a','#cf7d24'),amp=.22,fq=9,sub=3,seed=i+j*9,dec=.6)
        for s in(-1,1):lump(m,(-.090,.036,z+.020+s*.009),(.024,.005,.010),('#f0603a','#d23c1c'),rot=(0,s*.45,.2),sub=2,kind='gloss')
@dish('softcone',1)
def _(m):
    m.lathe('#e0a452',[(0,-.13),(.010,-.128),(.046,.02),(.052,.024),(.052,.046),(.044,.048),(0,.045)],kind='woody',n=30)
    for i in range(7):
        for s in(-1,1):m.tube('#b9772c',[(math.sin(a_:=i*.897+s*t*1.3)*(.012+.036*t),-.12+.14*t,math.cos(a_)*(.012+.036*t)) for t in np.linspace(0,1,6)],.0016,'woody',4)
    t=np.linspace(0,1,60);m.tube('#fffaf0',[(math.cos(q*22)*.036*(1-q),.052+.135*q,math.sin(q*22)*.036*(1-q)) for q in t],.0205,'gloss',10);lump(m,(0,.090,0),(.036,.060,.036),('#fffaf0','#fff1da'),sub=3,kind='gloss');lump(m,(.004,.196,0),(.010,.018,.010),('#fffaf0','#fffaf0'),rot=(0,0,-.4),sub=2,kind='gloss')
def jar(m,liq,top,ice=1,straw='#e8472f'):
    m.lathe(liq,[(0,.004),(.044,.0),(.047,.004),(.0495,.03),(.052,.055),(.0557,.09),(.0588,.12),(.0605,.138),(.062,.150),(0,.152)],kind='gloss',n=36);m.lathe('#f4fbff',[(.0625,.150),(.067,.152),(.0675,.160),(.064,.161),(.0625,.152)],kind='gloss',n=36);m.lathe('#ffffff',[(.0528,.056),(.0564,.090)],kind='clay',n=36);m.tube(straw,[(.012,.10,.0),(.020,.17,0),(.032,.255,0)],.0062,'clay',8)
    for i in range(3 if ice else 0):a=i*2.1+.8;m.box('#eaf6fc',.026,.022,.026,math.cos(a)*.030,.156,math.sin(a)*.030,'gloss',.005,ry=a,rx=.3)
    top(m)
@dish('americano',1)
def _(m):jar(m,'#4a2412',lambda m:None)
@dish('strawlatte',1)
def _(m):
    def top(m):berry(m,(-.032,.170,.020),.022,(.3,0,.4))
    jar(m,'#f7a9b8',top,1,'#ffffff');m.lathe('#e8455c',[(.0482,.012),(.0510,.040)],kind='gloss',n=36)
@dish('bubbletea',1)
def _(m):
    jar(m,'#d8a066',lambda m:None,0,'#5a2f1a');g=random.Random(1)
    for i in range(46):a=i*2.399;y=.010+.045*((i*.618)%1);r=.0465+y*.10;lump(m,(math.cos(a)*r,y,math.sin(a)*r),(.0082,.0082,.0045),('#2c140c','#1c0c06'),rot=(0,-a+PI/2,0),sub=1,amp=0,kind='gloss')
@dish('cake',1,strength=.25)
def _(m):
    plate_(m,.14)
    def wedge(y0,y1,col,s=1.0,kind='clay'):
        A=np.linspace(-.42,.42,14)+PI/2;R=.20*s;o=.10;X=np.cos(A)*R;Z=np.sin(A)*R-o
        m.grid(col,np.stack([X,X]),np.stack([0*X+y0,0*X+y1]),np.stack([Z,Z]),None,kind)
        m.grid(col,np.stack([0*X,X]),np.full((2,14),y1),np.stack([0*X-o,Z]),None,kind)
        for i,f in((0,0),(-1,1)):m.grid(col,np.array([[0,X[i]]]*2),np.array([[y0,y0],[y1,y1]]),np.array([[-o,Z[i]]]*2),None,kind,flip=not f)
    for i,(h,c) in enumerate(((.028,'#ffe0a0'),(.012,'#fff8ee'),(.028,'#ffe0a0'),(.012,'#fff8ee'))):y=.014+sum((.028,.012,.028,.012)[:i]);wedge(y,y+h,c,1 if i%2 else .994)
    for x in(-.050,.0,.050):lump(m,(x,.103,.075-abs(x)*.25),(.017,.014,.017),('#ffffff','#fff3e2'),amp=.05,sub=2)
    berry(m,(0,.118,.020),.030,(.25,0,.1));
    for i in range(5):lump(m,(-.045+i*.022,.050,.0),(.002,.002,.002),('#e8323a','#e8323a'),sub=1)
@dish('croissant',1)
def _(m):
    for i in range(9):
        t=(i-4)/4;a=t*1.25;r=.034*(1-.62*abs(t)**1.4)+.004;x=math.sin(a)*.100;z=-math.cos(a)*.095+.045;lump(m,(x,.036*(1-.35*abs(t)),z),(.024,r*1.02,r*1.25),('#eda948','#a85a18'),rot=(0,-a,0),pw=2.4,amp=.05,fq=5,sub=3,seed=i,spot=3,kind='gloss')
@dish('donut',1)
def _(m):
    def torus(R,r,cols,y,y0=-9,amp=0,kind='clay',sd=0):
        A=np.linspace(0,2*PI,48);B=np.linspace(0,2*PI,18);a,b=np.meshgrid(A,B);w=amp*np.sin(a*7+sd)*(np.sin(b)<.2);Y=np.maximum(np.sin(b)*r,y0+w) if y0>-9 else np.sin(b)*r;q=R+np.cos(b)*r;e=np.exp(-(np.sin(b)/.28)**2)[...,None];m.grid(None,np.cos(a)*q,y+Y,np.sin(a)*q,C_(cols[0])*(1-e)+C_(cols[1])*e,kind,flip=True)
    torus(.078,.043,('#dd9440','#f4cf8c'),.042);torus(.078,.0455,('#ff9fbc','#ff9fbc'),.0435,.002,.010,'gloss');g=random.Random(4)
    for i in range(34):a=i*2.399;b=g.uniform(.7,2.4);q=.078+math.cos(b)*.047;lump(m,(math.cos(a)*q,.044+math.sin(b)*.0465,math.sin(a)*q),(.0085,.0026,.0026),(g.choice(['#ffd23e','#ffffff','#5ab6e8','#8fd052','#e8472f']),)*2,rot=(0,g.uniform(0,3),0),sub=1,amp=0)
@dish('waffle',1)
def _(m):
    n=66;X,Z=np.meshgrid(np.linspace(-.115,.115,n),np.linspace(-.115,.115,n));q=np.hypot(X,Z)/.115;gx=np.abs(((X/.230*5)%1)-.5);gz=np.abs(((Z/.230*5)%1)-.5);w=np.clip((np.maximum(gx,gz)-.30)/.08,0,1);Y=.024+.018*w*np.clip((1-q)*12,0,1);C=C_('#c47c28')*(1-w[...,None])+C_('#f0b652')*w[...,None];M_=q<1;m.grid(None,X,Y,Z,C,'gloss',M_,flip=True);m.lathe('#d8963a',[(0,0),(.105,0),(.115,.010),(.116,.024),(.110,.028)],n=60)
    for i,p in enumerate(((0,0),(.04,.02),(-.035,.03))):lump(m,(p[0]*.5,.060+i*.018,p[1]*.5),(.040-.009*i,.022,.040-.009*i),('#ffffff','#fff1de'),amp=.10,fq=4,sub=3,seed=i)
    berry(m,(.052,.062,.030),.024,(.5,0,-.6));berry(m,(-.050,.062,.036),.022,(.4,.5,.7));drizzle(m,[(-.09+i*.018,.047+.006*(i%2),-.045+.022*(1 if i%2 else -1)) for i in range(11)],'#5a2a12',.0045)
@dish('omurice',1)
def _(m):
    plate_(m,.165);lump(m,(0,.044,0),(.120,.040,.066),('#ffd34a','#f4b228'),amp=.03,sub=4,dec=.5,kind='gloss',fn=lambda U,V,C:(V*np.stack([1+0*U[:,0],1-.2*U[:,0]**2,1-.35*U[:,0]**2],1),C));drizzle(m,[(-.085+i*.0155,.084-.9*(i-5.5)**2*.0009,.026*(1 if i%2 else -1)) for i in range(12)],'#d1260f',.0068)
    for i in range(3):a=i*.5+.9;lump(m,(math.cos(a)*.115,.030,-.03-math.sin(a)*.06),(.020,.018,.020),('#4f9a35','#357a28'),amp=.3,fq=8,sub=3,seed=i)
    for x in(.105,.128):lump(m,(x,.030,.055-(x-.1)),(.013,.013,.013),('#e8321f','#c81e10'),sub=2,amp=0,kind='gloss')
@dish('sushi',1)
def _(m):
    m.box('#b98146',.30,.020,.150,0,.012,0,'woodx',.005)
    for i,(c,d) in enumerate((('#ff8d5a','#ffd0b0'),('#e8445a','#c62a44'),('#fff3e0','#f7a68c'))):
        x=-.095+i*.095;lump(m,(x,.042,0),(.032,.021,.052),('#ffffff','#f1efe6'),pw=3,amp=.06,fq=12,sub=3)
        def fn(U,V,C):s=(np.sin(V[:,2]*150+V[:,0]*60)>.72)[:,None];return np.stack([V[:,0],V[:,1]-(np.abs(U[:,2])**3)*.014,V[:,2]],1),np.where(s,C_(d),C)
        lump(m,(x,.067,0),(.036,.0095,.066),(c,c),pw=3,amp=.02,sub=4,fn=fn,kind='gloss')
    m.box('#1f2a22',.074,.052,.018,.095,.046,0,'clay',.004)
@dish('sundae',1)
def _(m):
    plate_(m,.16)
    for i in range(10):
        a=i*2.399;q=.092*math.sqrt((i+.3)/10);x,z=math.cos(a)*q,math.sin(a)*q;rx=.35*math.sin(a*2);m.lathe('#3a201c',[(0,-.013),(.030,-.013),(.033,-.009),(.033,.009),(.030,.013)],x,.034+.008*(i%2),z,'gloss',20,rx=rx);lump(m,(x,.034+.008*(i%2)+.0125*math.cos(rx),z+.0125*math.sin(rx)),(.029,.003,.029),('#7a4a3a','#f0dcc8'),rot=(rx,0,0),spot=9,mix=(.1,.35),amp=.03,sub=3)
@dish('tornado',1,ao=0)
def _(m):
    stick(m,-.15,.30,.008);t=np.linspace(0,1,170);a=t*2*PI*8;y=-.02+t*.28;R=np.array([.012,.030,.050,.058]);X=np.stack([np.cos(a)*r for r in R]);Z=np.stack([np.sin(a)*r for r in R]);W=np.stack([y+.010*np.sin(a*5.3+i)*(i/3)+i*.004 for i in range(4)]);e=np.linspace(0,1,4)[:,None,None]**2*np.ones((4,170,1));C=C_('#ffdc7a')*(1-e)+C_('#c8781f')*e
    m.grid(None,X,W+.0025,Z,C,'gloss');m.grid(None,X,W-.0025,Z,C,'gloss',flip=True)
