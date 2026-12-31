# 새 가게 기구·소품(블렌더 bpy) → dist/a/fd3.bin + src/fd3.json.  python3 tools/food3.py [이름,이름] [--shot 파일.png]
import sys,os
D_=os.path.dirname(os.path.abspath(__file__));av=sys.argv;sys.argv=['x']
exec(open(D_+'/food.py',encoding='utf8').read().split('# ══ 지금 파는 메뉴 ══')[0])
F2S=open(D_+'/food2.py',encoding='utf8').read();exec(F2S[:F2S.index("@dish('burger')")]);DEF.clear();sys.argv=av
want=[a for a in av[1:] if not a.startswith('-') and not a.endswith('.png')];want=want[0].split(',') if want else None
ST,ST2,IR='#d3d8df','#aab2bf','#2b2f38'
def cab(m,c='#e9e2d2',c2='#cfc4ac',top='#eef1f4',kind='gloss'):  # 주방 수납장
    m.box('#3a3f4a',.90,.07,.90,0,.04,0,'iron',.01).box(c,.97,.36,.97,0,.255,0,'clay',.02)
    for k in range(4):
        a=k*PI/2;sx,cx=math.sin(a),math.cos(a)
        for t in(-.235,.235):m.box(c2,.44,.27,.014,sx*.487+cx*t,.25,cx*.487-sx*t,'clay',.008,ry=a)
    m.box(top,1.0,.045,1.0,0,.468,0,kind,.014);return m
# ── 작업대·조리대·쟁반 더미
@dish('kb_counter')
def _(m):cab(m)
@dish('kb_wood')
def _(m):cab(m,'#7d4d2c','#6b3d22','#e8dcc6','clay')
def tray(m,y,ry=0,c='#c8553d',s=1):
    m.box(c,.50*s,.012,.36*s,0,y,0,'gloss',.006,ry=ry)
    for a in(-1,1):
        q=.25*s;w=.18*s;C,S=math.cos(ry),math.sin(ry);m.box(c,.016,.035,.37*s,a*q*C,y+.014,-a*q*S,'gloss',.006,ry=ry);m.box(c,.51*s,.035,.016,a*w*S,y+.014,a*w*C,'gloss',.006,ry=ry)
@dish('kb_tray')
def _(m):
    cab(m,'#c8553d','#a94430')
    for i in range(5):tray(m,.505+i*.028,(i%3-1)*.05,s=1.45)
def basket(m,y=0,s=1):
    n=9
    for i in range(6):
        t=i/5;w=(.20+.05*t)*s;d=(.14+.04*t)*s;m.tube(('#c98b4a','#a8744b')[i%2],[(math.copysign(abs(math.cos(a))**.6,math.cos(a))*w,y+.02+.12*t*s,math.copysign(abs(math.sin(a))**.6,math.sin(a))*d) for a in np.linspace(0,2*PI,n)],.013*s,"woody",5)
    m.box('#a8744b',.36*s,.012,.24*s,0,y+.012,0,'woodx',.004);m.tube('#8a4b2a',[(-.24*s,y+.13*s,0),(-.2*s,y+.30*s,0),(0,y+.37*s,0),(.2*s,y+.30*s,0),(.24*s,y+.13*s,0)],.013*s,'woody')
@dish('kb_basket')
def _(m):cab(m,'#7d4d2c','#6b3d22','#e8dcc6','clay');basket(m,.49,1.5)
@dish('tray')
def _(m):tray(m,.02,s=1.0)
@dish('basket')
def _(m):basket(m,0,1)
# ── 손님 창구: 계산대, 안내대, 식탁, 음식 칸
@dish('kb_serve')
def _(m):
    cab(m,'#2f7d6b','#26685a','#f4ead6','clay');m.box('#ffd23e',.62,.012,.44,0,.497,.02,'fabric',.005).box('#fff8e8',.56,.012,.38,0,.501,.02,'fabric',.004)
    m.box('#3a3f4a',.16,.05,.13,-.33,.515,-.32,'clay',.012).box('#2b2f38',.17,.12,.02,-.33,.59,-.35,'gloss',.008,rx=-.3).box('#8fd0f0',.14,.09,.006,-.33,.592,-.337,'gloss',.002,rx=-.3)
@dish('kb_desk')
def _(m):
    m.box('#5a371d',.90,.07,.90,0,.04,0,'woodx',.01).box('#7a4a28',.97,.36,.97,0,.255,0,'woodx',.02)
    for k in range(4):
        a=k*PI/2;sx,cx=math.sin(a),math.cos(a);m.box('#c9a13b',.80,.02,.012,sx*.489,.39,cx*.489,'metal',.004,ry=a);m.box('#8f5a32',.76,.22,.012,sx*.488,.23,cx*.488,'woodx',.006,ry=a)
    m.box('#f4efe6',1.02,.05,1.02,0,.468,0,'gloss',.016);m.lathe('#c9a13b',[(0,.495),(.075,.495),(.075,.51),(.03,.515),(0,.515)],-.3,0,-.25,'metal',24).lathe('#f2c14e',[(.062,.515),(.06,.545),(.035,.57),(0,.578)],-.3,0,-.25,'metal',24).ball('#f2c14e',.012,-.3,.588,-.25,'metal')
    m.box('#8a2b2b',.26,.02,.20,.26,.50,-.22,'clay',.004,ry=.2).box('#fffaf0',.24,.012,.18,.26,.514,-.22,'clay',.002,ry=.2)
@dish('kb_table')
def _(m):
    m.lathe('#5a371d',[(0,0),(.20,0),(.20,.03),(.05,.06),(.04,.42),(0,.42)],kind='woody',n=26)
    A=np.linspace(0,2*PI,97);v=np.linspace(0,1,12);a,t=np.meshgrid(A,v);r=np.where(t<.55,.44*t/.55,.44+.018*np.sin(a*9)*np.clip((t-.55)/.45,0,1)+.01);y=np.where(t<.55,.478,.478-(t-.55)/.45*.17);C=np.where((t<.42)[...,None],C_('#ffffff'),np.where((t>.92)[...,None],C_('#c8a24a'),C_('#f6efe4')));m.grid(None,np.cos(a)*r,y,np.sin(a)*r,C,'fabric')
    m.lathe('#e8f2f8',[(0,.48),(.018,.48),(.022,.53),(.012,.55),(0,.55)],.0,0,-.27,'gloss',16).tube('#4f9a35',[(0,.54,-.27),(.005,.60,-.27),(.012,.64,-.265)],.004,'clay').ball('#e8445a',.024,.012,.655,-.265,'gloss',noise=.3,seed=2)
@dish('chair')
def _(m):
    for sx in(-1,1):
        for sz in(-1,1):m.box('#6b3d22',.035,.26,.035,sx*.15,.13,sz*.14,'woody',.008)
        m.box('#6b3d22',.035,.34,.035,sx*.15,.42,-.15,'woody',.008)
    m.box('#a8323a',.36,.05,.34,0,.275,0,'fabric',.018).box('#a8323a',.30,.20,.035,0,.47,-.15,'fabric',.016)
@dish('dirty')
def _(m):
    for i,(x,z) in enumerate(((-.12,.08),(.14,.02))):
        for j in range(2-i):m.lathe('#fbfcfe',[(0,0),(.07,0),(.075,.006),(.13,.022),(.134,.026),(.128,.028),(.07,.012),(0,.011)],x+j*.012,.0+j*.022,z,'gloss',36,rz=.05*j)
        lump(m,(x+.02,.03+.022*(1-i),z),(.035,.008,.026),('#c98a3d','#8a4b1a'),amp=.3,sub=2,kind='gloss');lump(m,(x-.04,.028+.022*(1-i),z+.03),(.012,.006,.01),('#5fae3c','#3f8a2c'),amp=.2,sub=1)
    m.tube('#c3c9d2',[(-.02,.045,.10),(.08,.03,.16),(.16,.012,.20)],.006);m.box('#f6efe4',.10,.02,.08,.02,.012,.20,'fabric',.008,ry=.5)
@dish('kb_buffet')
def _(m):
    cab(m,'#a8323a','#8c2830');m.box('#8d96a3',.86,.05,.66,0,.505,.06,'metal',.014).box('#3a3f4a',.80,.012,.60,0,.533,.06,'iron',.003)
    for sx in(-1,1):m.tube(ST,[(sx*.42,.49,-.38),(sx*.42,.82,-.38),(sx*.42,.92,-.24),(sx*.42,.93,-.05)],.014)
    m.box('#ffd58a',.80,.03,.05,0,.93,-.05,'clay',.01)
# ── 조리 기구
@dish('kb_board')
def _(m):
    cab(m,'#e9e2d2','#d8ccb2');m.box('#d9a35e',.74,.035,.60,0,.508,.05,'woodx',.012).box('#e8ebef',.05,.006,.20,.41,.497,.10,'metal',.002).box(IR,.045,.022,.12,.41,.502,.27,'clay',.008)
    for i,(c,d) in enumerate((('#e92b2b','#c3101c'),('#5fae3c','#3f8a2c'),('#ffe9b0','#f0c869'))):
        x=-.27+i*.27;m.lathe('#fbfcfe',[(0,.49),(.05,.49),(.09,.53),(.095,.545),(.088,.545),(.05,.50),(0,.50)],x,0,-.36,'gloss',26);lump(m,(x,.535,-.36),(.074,.028,.074),(c,d),amp=.3,fq=6,sub=2,seed=i,kind='gloss')
@dish('kb_grill')
def _(m):
    cab(m,'#c9ced6','#b4bbc6');m.box('#3a3f4a',.92,.05,.84,0,.505,.03,'iron',.014).box('#59626e',.84,.012,.72,0,.534,.04,'iron',.004)
    for a in(-1,1):m.box('#8d96a3',.03,.08,.80,a*.45,.545,.03,'metal',.008)
    m.box('#8d96a3',.92,.12,.03,0,.56,-.40,'metal',.008)
    for x in(-.27,-.09,.09,.27):m.lathe('#e8391f',[(0,.03),(.026,.03),(.032,.02),(.036,0),(0,0)],x,.40,.487,'gloss',18,rx=PI/2)
    m.box(ST,.12,.008,.13,.32,.548,-.22,'metal',.002,ry=.4).tube(IR,[(.30,.56,-.27),(.24,.60,-.40)],.013,'clay')
@dish('kb_fry')
def _(m):
    cab(m,'#c9ced6','#b4bbc6');m.box(ST,.92,.03,.84,0,.50,0,'metal',.01)
    for a in(-1,1):m.box(ST,.05,.16,.74,a*.40,.57,.03,'metal',.014);m.box(ST,.85,.16,.05,0,.57,.03+a*.35,'metal',.014)
    m.box('#e9a520',.77,.016,.66,0,.60,.03,'gloss',.004)
    for i in range(12):m.box('#8f98a5',.005,.005,.56,-.31+i*.0565,.612,.03,'iron',.001)
    for i in range(10):m.box('#8f98a5',.64,.005,.005,0,.612,-.22+i*.0565,'iron',.001)
    m.tube(ST2,[(-.33,.655,-.26),(.33,.655,-.26),(.33,.655,.32),(-.33,.655,.32),(-.33,.655,-.26)],.012).tube(ST2,[(-.05,.655,.32),(-.04,.71,.44),(0,.725,.50),(.04,.71,.44),(.05,.655,.32)],.011).tube('#e8391f',[(0,.72,.48),(0,.74,.62)],.024,'clay')
@dish('kb_oven')
def _(m):
    cab(m,'#b8674a','#9a5239','#d8ccb8','clay');m.box('#8d8478',.92,.05,.90,0,.505,0,'clay',.012)
    # 벽돌 화덕: 뒤쪽 반구, 앞은 돌판
    for r in range(5):
        a=r/5*PI/2;R0=.40*math.cos(a);y=.53+.36*math.sin(a);n=max(6,int(16*math.cos(a))+3)
        for i in range(n):
            b=PI+PI*(i+.5+(r%2)*.5)/n if r<3 else 2*PI*(i+.5)/n
            m.box(('#c9785a','#b8674a','#d28a68')[(i+r)%3],.12,.082,.09,math.cos(b)*R0,y+.035,-.10+math.sin(b)*R0*.85,'clay',.012,ry=-b+PI/2,rx=0)
    m.ball('#8a4a35',.36,0,.52,-.10,'clay',(1,1.02,.86));m.lathe('#3a2320',[(0,0),(.17,0),(.17,.05),(0,.05)],0,.60,.20,'iron',30,rx=PI/2).lathe('#ff9a3c',[(0,0),(.145,0),(.145,.055),(0,.055)],0,.60,.20,'gloss',30,rx=PI/2)
    m.box('#6f665c',.84,.03,.32,0,.535,.32,'clay',.01).lathe('#6b6560',[(0,.85),(.06,.85),(.055,1.02),(.07,1.03),(.07,1.06),(0,1.06)],0,0,-.16,'iron',20)
@dish('kb_drink')
def _(m):
    cab(m,'#4b3a34','#3c2e29','#e8dcc6','clay');m.box(ST,.78,.42,.34,0,.70,-.28,'metal',.035).box('#c8553d',.80,.08,.36,0,.93,-.28,'gloss',.03).box(IR,.70,.10,.02,0,.80,-.10,'gloss',.008).box(ST2,.74,.03,.40,0,.505,.14,'metal',.010).box(IR,.66,.006,.32,0,.522,.14,'iron',.002)
    for x in(-.2,0,.2):m.lathe(ST2,[(0,0),(.035,0),(.04,.03),(.03,.06),(0,.06)],x,.70,-.06,'metal',18)
    for i,c in enumerate(('#ffd23e','#5fd06a','#8fd0f0')):m.ball(c,.018,-.26+i*.07,.805,-.088,'gloss',(1,1,.5),0,2)
    for i in range(3):m.lathe('#fffaf0',[(.035,0),(.045,.06),(.048,.062)],.24,.975+i*.022,-.28,'gloss',20)
@dish('kb_steam')
def _(m):
    cab(m,'#c9ced6','#b4bbc6');m.lathe(ST2,[(0,.49),(.40,.49),(.42,.51),(.42,.56),(.40,.57),(0,.57)],0,0,.02,'metal',40)
    m.lathe('#d9a35e',[(.33,.57),(.36,.57),(.365,.60),(.365,.70),(.35,.71),(.335,.70),(.33,.62)],0,0,.02,'woody',44).lathe('#8f5f36',[(.366,.60),(.372,.605),(.372,.625),(.366,.63)],0,0,.02,'woody',44).lathe('#f3e4c4',[(0,.625),(.33,.625)],0,0,.02,'fabric',36)
@dish('kb_wash')
def _(m):
    m.box('#f2f5f8',.97,.46,.97,0,.25,0,'clay',.04).box('#dfe5ec',.97,.045,.97,0,.475,0,'clay',.015)
    for k in range(4):
        a=k*PI/2;q=np.array([math.sin(a),0,math.cos(a)]);m.lathe('#8d96a3',[(.10,0),(.165,0),(.17,.02),(.15,.035),(.12,.03)],*(q*.485+[0,.25,0]),'metal',32,rx=PI/2,ry=0,rz=0) if k==0 else None
    m.lathe('#6fc0e8',[(0,0),(.12,0),(.10,.02),(0,.03)],0,.25,.485,'gloss',28,rx=PI/2);m.box('#d9a35e',.80,.03,.62,0,.505,.05,'woodx',.01)
# ── 방: 침대가 단계마다 달라짐
def bed(m,k,su=0):
    f,hb,q=('#6b3d22','#7a4626','#4f8fc9') if not su else ('#2b2320','#6a1f33','#8a2744');m.box(f,.96,.16,.92,0,.13,.02,'woodx',.02).box(hb,.98,.62,.08,0,.42,-.44,'woodx' if not su else 'fabric',.03)
    if su:
        for i in range(5):m.box('#f2c14e',.012,.54,.012,-.36+i*.18,.44,-.395,'metal',.004)
        m.box('#f2c14e',1.0,.03,.10,0,.735,-.44,'metal',.01)
    for x in(-.4,.4):m.box(f,.07,.08,.07,x,.04,.38,'woody',.01)
    m.box('#f7f3ea' if k else '#e6dcc6',.90,.16,.84,0,.29,.03,'fabric',.05)
    if k==0: # 흐트러진 이불
        x=np.linspace(-.44,.44,30);z=np.linspace(-.12,.46,22);X,Z=np.meshgrid(x,z);n=NZ(np.stack([X.ravel(),0*X.ravel(),Z.ravel()],1),6,3).reshape(X.shape);Y=.40+.06*n+.02*np.sin(X*17+Z*9);ed=np.clip((np.abs(X)-.38)/.06,0,1)+np.clip((Z-.40)/.06,0,1);Y=Y-ed*.05;a=.35;C=C_(q)*(1-np.clip(n*.8+.3,0,.5)[...,None])+C_('#ffffff')*np.clip(n*.8+.3,0,.5)[...,None];m.grid(None,X*math.cos(a)*.95-Z*math.sin(a)*.4,Y,Z+X*.14,C,'fabric',flip=True)
        lump(m,(-.20,.42,-.20),(.17,.06,.11),('#ffffff','#e6e9ef'),rot=(.2,.5,.2),amp=.10,sub=3,kind='fabric');lump(m,(.30,.45,-.05),(.14,.055,.09),('#ffffff','#e6e9ef'),rot=(.5,-.8,.1),amp=.10,sub=3,kind='fabric')
    if k>1:m.box('#ffffff',.93,.05,.62,0,.375,.14,'fabric',.022).box(q,.935,.052,.42,0,.382,.24,'fabric',.022).box(q,.935,.16,.03,0,.29,.455,'fabric',.012)
    if k>2:
        for x in((-.23,.23)if not su else(-.31,-.1,.12,.33)):lump(m,(x,.42,-.24),((.18,.055,.11) if not su else (.12,.06,.10)),('#ffffff','#eef1f6'),rot=(.25,0,0),amp=.05,sub=3,pw=3,kind='fabric')
    if k>3:
        if su:
            for i in range(9):a=i*2.4;lump(m,(math.cos(a)*.05*math.sqrt(i),.47+.05*(1-i/9),.22+math.sin(a)*.05*math.sqrt(i)),(.032,.028,.032),('#ff6a86','#d63a5c'),amp=.35,fq=7,sub=2,seed=i)
            for i in range(5):leaf(m,(math.cos(i*1.26)*.12,.43,.22+math.sin(i*1.26)*.12),.05,rot=(.1,-i*1.26,.2))
        else:
            for i in range(3):m.box(('#ffffff','#e9f4fb','#ffffff')[i],.30,.035,.20,0,.43+i*.036,.22,'fabric',.014)
for k in range(5):
    for su in(0,1):DEF.append((f'bed{su}_{k}',0,(lambda k,su:lambda m:bed(m,k,su))(k,su),{}))
# ── 파는 것
@dish('cola')
def _(m):
    cup(m,.17,.052,.070,('#fff6e4','#2a6f8f'),stripe=.5);m.lathe('#4a1d12',[(0,.168),(.064,.168)],kind='gloss',n=30)
    for i in range(4):m.box('#e9f6ff',.034,.030,.034,math.cos(i*1.7)*.030,.178,math.sin(i*1.7)*.030,'gloss',.007,rx=i,rz=i*.7)
    m.tube('#ffd23e',[(.02,.10,0),(.03,.22,-.005),(.034,.265,-.008),(.075,.285,-.01)],.0085,'clay')
def key(m,c,tag,n):
    m.lathe(c,[(.045,-.010),(.072,-.012),(.076,0),(.072,.012),(.045,.010),(.041,0)],0,.20,0,'metal',30,rx=PI/2).box(c,.024,.17,.018,0,.055,0,'metal',.006)
    for y in(-.012,.022):m.box(c,.052,.018,.016,.034,y,0,'metal',.004)
    m.box(tag,.11,.17,.022,-.105,.085,.012,'clay',.012,rz=.18).tube('#c9a13b',[(0,.155,.012),(-.045,.18,.018),(-.088,.160,.016)],.006)
    m.box('#fffaf0',.07,.05,.006,-.105,.09,.026,'clay',.002,rz=.18)
    if n:m.lathe('#f2c14e',[(0,.0),(.022,0),(.022,.008),(0,.008)],-.112,.135,.024,'metal',5,rx=PI/2)
@dish('room')
def _(m):key(m,'#d5dbe3','#2f6fb0',0)
@dish('suite')
def _(m):key(m,'#f2c14e','#8a2744',1)
@dish('towel')
def _(m):
    for i,c in enumerate(('#ffffff','#a9dcf0','#ffffff')):
        m.box(c,.27,.055,.19,0,.030+i*.056,0,'fabric',.026).box('#7fbfe0' if i!=1 else '#ffffff',.274,.057,.022,.0,.030+i*.056,.045,'fabric',.010)
# ── 푸드트럭 앞머리(오른쪽을 봄)
@dish('cab')
def _(m):
    C,C2='#f4ead6','#e8472f';m.box(C,1.35,.62,2.5,.60,.78,0,'clay',.14).box(C2,1.42,.36,2.54,.62,.50,0,'clay',.10).box(C,.62,.72,2.36,.20,1.42,0,'clay',.12).box(C2,.50,.03,2.0,.18,1.785,0,'clay',.01)
    m.box('#22324a',.86,.05,2.06,.76,1.42,0,'gloss',.02,rz=-.92).box('#6f9fc8',.30,.012,1.9,.70,1.535,0,'gloss',.004,rz=-.92)
    for z in(-1,1):m.box(C,.90,.09,.10,.76,1.42,z*1.10,'clay',.03,rz=-.92).box('#22324a',.40,.42,.04,.22,1.44,z*1.175,'gloss',.02).box('#3a3f4a',.14,.24,.10,.92,1.30,z*1.36,'clay',.03);m.lathe('#fff3c4',[(0,.05),(.12,.045),(.15,.02),(.155,0),(0,0)],1.30,.74,z*.85,'gloss',26,rz=-PI/2);m.lathe(ST,[(.155,-.01),(.185,-.01),(.185,.03),(.155,.035)],1.30,.74,z*.85,'metal',26,rz=-PI/2);m.box('#ff9a3c',.04,.07,.16,1.30,.98,z*.92,'gloss',.012)
    m.tube(ST2,[(.98,1.12,-.5),(.90,1.30,-.1)],.014).tube(ST2,[(.98,1.12,.4),(.90,1.30,.8)],.014)
    for z in(-.4,0,.4):m.box('#ff9a3c',.10,.07,.16,.34,1.80,z,'gloss',.02)
    m.box(ST,.06,.16,1.2,1.29,.66,0,'metal',.02).box(ST,.14,.13,2.6,1.34,.34,0,'metal',.04)
    for i in range(5):m.box('#8d96a3',.02,.012,1.1,1.325,.605+i*.027,0,'metal',.003)
@dish('lamp')
def _(m):m.lathe('#2f7d6b',[(.03,.20),(.05,.19),(.10,.14),(.19,.02),(.20,0),(.185,.005),(.09,.125),(.03,.17)],kind='clay',n=36).ball('#fff0b8',.06,0,.05,0,'gloss')
F1.clear()
for name,later,f,kw in DEF:
    if want and name not in want:continue
    random.seed(3);m=M();f(m);k=dict(ao=.22,floor=name.startswith(('kb','bed','cab','chair')),strength=.6);k.update(kw);food(name,m,0,**k)
B=[];J={};off=0
if want and os.path.exists('src/fd3.json'):
    b0=open('dist/a/fd3.bin','rb').read();J0=json.load(open('src/fd3.json'))
else:b0=b'';J0={}
def add(b):
    global off
    b+=b'\0'*(-len(b)%4);B.append(b);o=off;off+=len(b);return o
for n in dict.fromkeys([*J0,*F1]):
    if n in F1:
        p,nn,c,k,t=F1[n];assert len(p)<65536,n;nn=nn/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-6);R=dict(p=p.astype('<f4').tobytes(),n=np.round(nn*127).astype('i1').tobytes(),q=np.clip(np.round(c*255),0,255).astype('u1').tobytes(),k=k.astype('u1').tobytes(),i=t.astype('<u2').tobytes());v,cc=len(p),t.size
    else:
        d=J0[n];v,cc=d['v'],d['c'];R={x:b0[d[x]:d[x]+l] for x,l in(('p',v*12),('n',v*3),('q',v*3),('k',v),('i',cc*2))}
    J[n]=dict(v=v,c=int(cc),**{x:add(b) for x,b in R.items()})
open('dist/a/fd3.bin','wb').write(b''.join(B));json.dump(J,open('src/fd3.json','w'));print('fd3 bytes',off)
