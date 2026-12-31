# 블렌더(bpy)로 포장마차 물건 만들기 → dist/a/bl.bin + src/bl.json. 좌표는 게임 기준(y가 위)으로 쓰고 여기서 바꿔 줌
import bpy,bmesh,math,json,numpy as np,random
from mathutils import Vector,Matrix,Euler
from mathutils.bvhtree import BVHTree
random.seed(3)
KIND=dict(clay=0,woodx=1,woodz=2,woody=3,metal=4,fabric=5,iron=6,gloss=7)
def srgb(h):h=h.lstrip('#');return [int(h[i:i+2],16)/255 for i in(0,2,4)]
class M:
    def __init__(s):s.o=[]
    def push(s,me,col,kind,mat=None,dec=0,bev=0,seg=2,smooth=True,sub=0,ang=40):
        ob=bpy.data.objects.new('x',me);bpy.context.collection.objects.link(ob)
        if mat is not None:me.transform(mat)
        if bev:
            m=ob.modifiers.new('b','BEVEL');m.width=bev;m.segments=seg;m.limit_method='ANGLE';m.angle_limit=math.radians(32);m.harden_normals=False
        if dec:m=ob.modifiers.new('d','DECIMATE');m.ratio=dec
        if sub:
            m=ob.modifiers.new('s','SUBSURF');m.levels=sub
        for p in me.polygons:p.use_smooth=smooth
        if bev:m=ob.modifiers.new('w','WEIGHTED_NORMAL');m.keep_sharp=False
        dg=bpy.context.evaluated_depsgraph_get();ev=ob.evaluated_get(dg);e=ev.to_mesh();e.calc_loop_triangles()
        P=np.array([v.co[:] for v in e.vertices]);N=np.array([c.vector[:] for c in e.corner_normals]);T=np.array([t.loops[:] for t in e.loop_triangles]);L=np.array([l.vertex_index for l in e.loops])
        c=np.array([a.color[:3] for a in e.color_attributes[0].data]) if e.color_attributes else None
        pos=P[L[T.ravel()]];nor=N[T.ravel()]
        colr=np.tile(srgb(col),(len(pos),1)) if col else None
        if c is not None:cc=c[L[T.ravel()]] if len(c)==len(P) else c[T.ravel()];colr=cc if colr is None else colr*cc
        s.o.append((pos,nor,colr,np.full(len(pos),KIND[kind])));ev.to_mesh_clear();bpy.data.objects.remove(ob);return s
    # 게임 좌표 상자
    def box(s,col,w,h,d,x,y,z,kind='clay',bev=.012,rx=0,ry=0,rz=0,taper=1,jit=0,seg=2):
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts:
            v.co=Vector((v.co.x*w*(taper if v.co.y>0 else 1),v.co.y*h,v.co.z*d*(taper if v.co.y>0 else 1)))
            if jit:v.co+=Vector((random.uniform(-jit,jit),random.uniform(-jit,jit),random.uniform(-jit,jit)))
        me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free()
        return s.push(me,col,kind,Matrix.Translation((x,y,z))@Euler((rx,ry,rz)).to_matrix().to_4x4(),0,bev,seg)
    # 돌려 만드는 그릇: [(반지름,높이)...]
    def lathe(s,col,prof,x=0,y=0,z=0,kind='metal',n=36,rx=0,ry=0,rz=0,sc=(1,1,1),ang=50):
        if prof[0][0]<1e-5 and prof[0][1]>prof[-1][1]:prof=prof[::-1]
        bm=bmesh.new();rings=[]
        for r,h in prof:
            rings.append([bm.verts.new((r*math.cos(2*math.pi*i/n),h,r*math.sin(2*math.pi*i/n))) for i in range(n)] if r>1e-5 else [bm.verts.new((0,h,0))])
        for a,b in zip(rings,rings[1:]):
            for i in range(n):
                j=(i+1)%n
                try:
                    if len(a)==1:bm.faces.new((a[0],b[i],b[j]))
                    elif len(b)==1:bm.faces.new((a[i],b[0],a[j]))
                    else:bm.faces.new((a[i],b[i],b[j],a[j]))
                except ValueError:pass
        for e in bm.edges:
            pass
        bm.normal_update();me=bpy.data.meshes.new('l');bm.to_mesh(me);bm.free();me.update()
        return s.push(me,col,kind,Matrix.Translation((x,y,z))@Euler((rx,ry,rz)).to_matrix().to_4x4()@Matrix.Diagonal((*sc,1)))
    def ball(s,col,r,x,y,z,kind='clay',sc=(1,1,1),noise=0,sub=3,seed=0,rz=0):
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
        if noise:
            from mathutils import noise as nz
            for v in bm.verts:v.co*=1+noise*nz.noise(v.co*(7/r*.12)+Vector((seed*3.1,seed,0)))
        me=bpy.data.meshes.new('s');bm.to_mesh(me);bm.free()
        return s.push(me,col,kind,Matrix.Translation((x,y,z))@Matrix.Rotation(rz,4,'Z')@Matrix.Diagonal((*sc,1)))
    def tube(s,col,pts,r,kind='metal',n=10,cap=True):
        cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=3;cu.use_fill_caps=cap;cu.resolution_u=8
        sp=cu.splines.new('NURBS');sp.points.add(len(pts)-1)
        for p,q in zip(sp.points,pts):p.co=(*q,1)
        sp.use_endpoint_u=True;sp.order_u=min(4,len(pts))
        ob=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(ob);bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg));bpy.data.objects.remove(ob);return s.push(me,col,kind)
    def grid(s,col,X,Y,Z,C,kind,mask=None,dec=0,flip=False):
        ny,nx=X.shape;idx=-np.ones(X.shape,int);ok=np.ones(X.shape,bool) if mask is None else mask;idx[ok]=np.arange(ok.sum());V=np.stack([X[ok],Y[ok],Z[ok]],1);F=[]
        for j in range(ny-1):
            for i in range(nx-1):
                q=[idx[j,i],idx[j,i+1],idx[j+1,i+1],idx[j+1,i]];q=[a for a in q if a>=0]
                if len(q)>2:F.append(q[::-1] if flip else q)
        me=bpy.data.meshes.new('g');me.from_pydata(V.tolist(),[],F);me.update()
        if C is not None:
            a=me.color_attributes.new('c','FLOAT_COLOR','POINT');c=C[ok];
            for i,d in enumerate(a.data):d.color=(*c[i],1)
        return s.push(me,col,kind,None,dec)
    def done(s,ao=.34,floor=True,strength=.72):
        p=np.concatenate([a[0] for a in s.o]);n=np.concatenate([a[1] for a in s.o]);c=np.concatenate([a[2] for a in s.o]).astype(float);k=np.concatenate([a[3] for a in s.o])
        key=np.round(np.concatenate([p*5000,n*60],1)).astype(int);u,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
        if ao:
            V=[Vector(v) for v in p];T=[(i,i+1,i+2) for i in range(0,len(p),3)]
            if floor:b=len(V);V+=[Vector(v) for v in[(-3,-.002,-3),(3,-.002,-3),(3,-.002,3),(-3,-.002,3)]];T+=[(b,b+1,b+2),(b,b+2,b+3)]
            bv=BVHTree.FromPolygons(V,T,epsilon=0);R=[]
            g=math.pi*(3-5**.5)
            for i in range(28):r=math.sqrt((i+.5)/28);R.append((r*math.cos(i*g),r*math.sin(i*g),math.sqrt(1-r*r)))
            A=np.ones(len(ix))
            for q,i in enumerate(ix):
                N=Vector(n[i]).normalized();t=N.orthogonal().normalized();b=N.cross(t);o=Vector(p[i])+N*.004;h=0
                for x,y,z in R:
                    d=bv.ray_cast(o,t*x+b*y+N*z,ao)[3]
                    if d is not None:h+=1-d/ao*.7
                A[q]=1-h/28
            c=c*(1-strength+strength*np.clip(A,0,1)[inv])[:,None]
        return p[ix],n[ix],c[ix],k[ix],inv.reshape(-1,3)
OUT={}
def save(name,m,**kw):OUT[name]=m.done(**kw);print(name,len(OUT[name][0]),'verts',len(OUT[name][4]),'tris',flush=True)
W1=['#9c6a42','#8f5f36','#a67549','#87592f'];STL,STD='#c3c9d2','#9aa3b0'
# ── 붕어 모양 높이판(진짜 틀에서 나온 것처럼: 테두리 날개, 비늘, 눈, 꼬리 주름)
def fishfield(nx,ny,L=.6,H=.36):
    x=np.linspace(-L/2,L/2,nx);y=np.linspace(-H/2,H/2,ny);X,Y=np.meshgrid(x,y)
    bx=np.clip((X+.235)/.40,0,1);up=.128*np.sin(np.pi*np.clip(bx,0,1)**.62)**.62+.014;lo=.118*np.sin(np.pi*np.clip(bx,0,1)**.6)**.62+.014
    body=np.where(Y>0,up-Y,lo+Y);body=np.where((X<-.235)|(X>.165),-1,body)
    d1=body/.14
    t=(X-.12)/.155;fan=.03+.115*np.clip(t,0,1)**1.15;notch=.05*np.clip(1-np.abs(Y)/.05,0,1)
    tail=np.where((t>0)&(t<1.0-notch/.155),(fan-np.abs(Y))/.085,-1)
    fin=(.052-np.hypot((X+.015)/1.35,(Y-.135)/.75))/.06;fin2=(.036-np.hypot((X-.02)/1.2,(Y+.128)/.8))/.055
    d=np.maximum.reduce([d1,tail*.75,fin*.6,fin2*.6])
    h=np.sqrt(np.clip(d,0,1))**.9
    rel=np.zeros_like(X);R=.043
    for r in range(-4,5):
        for c in range(0,7):
            cx=-.075+c*.036+(r%2)*.018;cy=r*.031
            q=np.hypot(X-cx,Y-cy);ring=np.exp(-((q-R*.62)/.0055)**2)*(X>cx-.004)*np.clip((.0-(np.abs(Y-cy)-.030))/.012,0,1);rel=np.maximum(rel,ring*((X>-.07)&(X<.135)))
    gill=np.exp(-((np.hypot(X+.21,(Y)*.8)-.105)/.0075)**2)*(np.abs(Y)<.095)*(X>-.16)
    eye=np.clip(1-np.hypot(X+.158,Y-.036)/.019,0,1)**.5;er=np.exp(-((np.hypot(X+.158,Y-.036)-.027)/.005)**2)
    mouth=np.exp(-((Y+.012+(X+.2)*.35)/.005)**2)*(X<-.195)
    ribs=np.clip(np.sin((np.arctan2(Y,X-.07))*26)*.5+.5,0,1)**2*(X>.175)*(tail>0);fr=np.clip(np.sin((X+.01)*230)*.5+.5,0,1)*((fin>0)&(Y>up-.012))
    det=np.clip(rel*.9+gill+eye*1.3+er*.6+ribs*.8+fr*.7-mouth,-1,1.4)*np.clip(d*6,0,1)
    return X,Y,d,h,det
def fish(m,scale=1):
    X,Y,d,h,det=fishfield(200,124);ms=d>-.02
    # 가장자리 점을 테두리로 당김
    Z=.012+.058*h+.0085*det
    tone=np.clip(.62-.30*h-.55*np.clip(det,0,1)+.42*np.clip(-(h-.25)*2,0,.5),0,1);tone=np.where(d<.10,.42,tone);C=np.repeat(tone[...,None],3,2)
    m.grid(None,X,Z,-Y,C,'gloss',ms,dec=.045);m.grid(None,X,-Z,-Y,C,'gloss',ms,dec=.014,flip=True)
    # 바삭한 날개
    from scipy.ndimage import binary_dilation
    ms2=binary_dilation(ms,iterations=4);C2=np.full(X.shape+(3,),.30)
    m.grid(None,X,np.full(X.shape,.007),-Y,C2,'gloss',ms2,dec=.012);m.grid(None,X,np.full(X.shape,-.007),-Y,C2,'gloss',ms2,dec=.012,flip=True)
f=M();fish(f);save('fish',f,ao=0)
# ── 붕어빵 틀: 진짜 물고기 홈이 파인 무쇠판
def plate(m,sgn,y0,zc,nx=120,ny=100,w=.9,dz=.74):
    x=np.linspace(-w/2,w/2,nx);z=np.linspace(-dz/2,dz/2,ny);Xg,Zg=np.meshgrid(x,z);H=np.zeros_like(Xg);D=np.zeros_like(Xg)
    from scipy.interpolate import RegularGridInterpolator as RI
    X,Y,d,h,det=fishfield(150,92)
    k=1.16
    for cz in(-.18,.18):
        fn=RI((Y[:,0],X[0]),h*.05-.006*det,bounds_error=False,fill_value=0);fd=RI((Y[:,0],X[0]),d,bounds_error=False,fill_value=-1)
        q=np.stack([-(Zg-cz)/k,Xg/k],-1);H+=fn(q);D=np.maximum(D,fd(q))
    E=np.minimum(np.minimum(Xg+w/2,w/2-Xg),np.minimum(Zg+dz/2,dz/2-Zg));edge=np.clip(1-E/.02,0,1)**2*.02;lip=np.exp(-((D-.0)/.05)**2)*.006*(D>-.5)
    Yg=y0+sgn*(-H*1.0+lip-edge) if sgn>0 else y0+H*1.0+lip-edge
    sh=np.clip(.62+.5*lip/.006-.9*H/.05*(sgn>0),.5,1.2);C=np.repeat(sh[...,None],3,2);m.grid('#4a4f5a',Xg,Yg,Zg+zc,C,'iron',flip=sgn>0,dec=.22)
mold=M()
mold.box('#4b515d',.94,.27,.9,0,.265,0,'iron',.03).box('#343842',.98,.05,.94,0,.405,0,'iron',.014)
for x in(-.38,.38):
    for z in(-.36,.36):mold.lathe('#2d3038',[(0,0),(.05,0),(.05,.02),(.035,.03),(.032,.15),(0,.15)],x,0,z,'iron',14)
for i in range(6):mold.box('#22252c',.075,.012,.02,-.29+i*.085,.33,.452,'iron',.004)
for x in(-.26,-.06):mold.lathe('#d9402a',[(0,.04),(.026,.04),(.042,.032),(.046,0),(.05,-.006),(0,-.006)],x,.225,.455,'gloss',22,rx=math.pi/2).box('#fff3df',.01,.034,.008,x,.225,.498,'clay',.002)
mold.box('#3a6ea8',.2,.1,.018,.24,.225,.455,'metal',.01).box('#e8ecf2',.14,.05,.012,.24,.228,.466,'clay',.006)
for x in(-.2,.2):mold.lathe(STL,[(.03,-.02),(.034,0),(.03,.035),(.024,.04)],x,.47,.40,'metal',16,rx=1.45).lathe('#8a4b2a',[(0,0),(.022,0),(.03,.02),(.034,.09),(.028,.16),(.033,.2),(.026,.225),(0,.23)],x,.475,.435,'woody',18,rx=1.45)
mold.box('#2b2f38',.93,.03,.77,0,.442,.02,'iron',.01)
def rim(m,y,h,zc,col='#2b2f38'):
    for sx in(-1,1):m.box(col,.03,h,.77,sx*.455,y,zc,'iron',.01)
    for sz in(-1,1):m.box(col,.93,h,.03,0,y,zc+sz*.375,'iron',.01)
rim(mold,.475,.075,.02);save('st_mold',mold)
c=M();plate(c,1,.512,.02);save('moldcav',c,ao=.12,floor=False,strength=.5)
l=M();l.box('#3a3f4a',.92,.035,.76,0,.082,.37,'iron',.014);rim(l,.045,.08,.37,'#3a3f4a');plate(l,-1,.012,.37);l.lathe('#8a4b2a',[(0,0),(.024,0),(.032,.03),(.035,.1),(.028,.16),(.034,.2),(0,.215)],0,.035,.74,'woody',18,rx=1.5).lathe(STL,[(.036,-.03),(.04,0),(.036,.02)],0,.035,.735,'metal',16,rx=1.5)
for x in(-.33,.33):l.lathe(STD,[(0,-.05),(.022,-.05),(.022,.05),(0,.05)],x,.02,.0,'metal',14,rz=math.pi/2)
save('moldlid',l,ao=.12,floor=False)
# ── 나무 조리대
def counter(m,top=True):
    for i in range(4):m.box(W1[(i*3+1)%4],.243,.066+random.uniform(-.004,.004),1.0,-.375+i*.25,.455+random.uniform(-.004,.004),0,'woodz',.012,jit=.0025)
    m.box('#6b4426',.96,.05,.05,0,.40,.455,'woodx',.01).box('#6b4426',.96,.05,.05,0,.40,-.455,'woodx',.01)
    for sx in(-1,1):
        for sz in(-1,1):m.box('#74492a',.085,.42,.085,sx*.44,.21,sz*.44,'woody',.014)
    for i in range(5):
        a=-.352+i*.176
        for s_ in(-1,1):m.box(W1[(i+(s_>0))%4],.166,.31,.026,a,.225,s_*.445,'woody',.008,jit=.002);m.box(W1[(i+2+(s_>0))%4],.026,.31,.166,s_*.445,.225,a,'woody',.008,jit=.002)
    m.box('#6b4426',.9,.04,.9,0,.055,0,'woodx',.008);return m
random.seed(5);save('st_counter',counter(M()))
# ── 손님 창구: 천을 덮은 상
random.seed(9);s=counter(M());nx,nz=34,60;u=np.linspace(-.41,.41,nx);v=np.linspace(0,1,nz);U,Vv=np.meshgrid(u,v)
Lz=.56+.5+.56;q=Vv*(1.06+.30*2);zf=np.clip(q-.30,0,1.06)-.53;hang_f=np.clip(q-1.36,0,.3);hang_b=np.clip(.30-q,0,.3)
wav=np.sin(U*27)*.012;Zc=zf+np.where(hang_f>0,.012+wav*hang_f/.3+hang_f*.06,0)-np.where(hang_b>0,.012+wav*hang_b/.3+hang_b*.06,0);Yc=.496-hang_f-hang_b-.012*np.clip((np.abs(zf)-.49)/.04,0,1)+.0025*np.sin(U*40+zf*9)
sc=.5-.0*U;Yc-=(hang_f>0)*np.abs(np.sin(U*math.pi/.205+math.pi/2))*0
st_=(np.floor((U+.41)/.137).astype(int)%2==0);red=np.array(srgb('#e8472f'));cr=np.array(srgb('#f7ead0'));top_=(hang_f+hang_b)<.012;border=(np.abs(U)>.36)|(np.abs(zf)>.46)
C=np.where(top_[...,None],np.where(border[...,None],red*.96,cr),np.where(st_[...,None],red,cr));s.grid(None,U,Yc,Zc,C,'fabric',flip=True)
s.box('#c58a4e',.4,.022,.3,0,.512,.12,'woodx',.01).box('#a06a38',.34,.006,.24,0,.524,.12,'woodx',.003)
s.box('#fff8e8',.17,.12,.012,.24,.56,-.25,'clay',.004,rx=-.28).box('#e8472f',.13,.02,.004,.24,.585,-.236,'clay',.001,rx=-.28).box('#8f5f36',.13,.012,.004,.24,.552,-.245,'clay',.001,rx=-.28);save('st_serve',s)
# ── 쇠 상판 조리대
def steel(m):
    m.box('#cfd5de',1.0,.045,1.0,0,.468,0,'metal',.014).box('#aab2bf',.94,.03,.94,0,.435,0,'metal',.006)
    for sx in(-1,1):
        for sz in(-1,1):m.lathe(STD,[(0,0),(.034,0),(.034,.03),(.026,.035),(.026,.43),(0,.43)],sx*.43,0,sz*.43,'metal',14)
    nx,ny=60,8
    for a in range(4):
        t=np.linspace(-.44,.44,nx);h=np.linspace(0,1,ny);T,Hh=np.meshgrid(t,h);w=np.sin(T*38+a)*.018*(.35+Hh)+np.sin(T*15+a*2)*.012*Hh;Y=.425-Hh*.35;out=.44+w+.012*Hh
        X,Z=[(T,out),(out,-T),(-T,-out),(-out,T)][a];col=np.where((np.floor((T+.44)/.11).astype(int)%2==0)[...,None],np.array(srgb('#ef5a2c')),np.array(srgb('#f7e6c6')));m.grid(None,X,Y,Z,col,'fabric',flip=True)
    return m
pot=steel(M());pot.lathe('#dfe4ea',[(0,.49),(.27,.49),(.31,.50),(.335,.53),(.345,.70),(.375,.715),(.383,.728),(.375,.74),(.35,.735),(.328,.72),(.318,.66)],kind='metal',n=44)
r=np.linspace(0,.325,16);a=np.linspace(0,2*np.pi,49);R_,A_=np.meshgrid(r,a);Yb=.692+.007*np.sin(R_*70-A_*2)*np.clip(1-R_/.32,0,1)+.006*np.clip((R_-.3)/.03,0,1);pot.grid('#f6e3b2',R_*np.cos(A_),Yb,R_*np.sin(A_),None,'gloss',flip=True)
for sx in(-1,1):pot.tube(STD,[(sx*.34,.64,-.075),(sx*.41,.645,-.07),(sx*.425,.645,0),(sx*.41,.645,.07),(sx*.34,.64,.075)],.014)
pot.tube(STL,[(.06,.69,.05),(.1,.75,.03),(.17,.9,-.03),(.21,.985,-.06),(.225,1.0,-.075)],.013).lathe('#8a4b2a',[(0,0),(.016,.0),(.022,.03),(.02,.12),(0,.13)],.205,.955,-.055,'woody',12,rz=-.38,rx=-.25);save('st_batter',pot)
def bowl(cols,name,cust):
    m=steel(M());m.lathe('#dfe4ea',[(0,.49),(.17,.49),(.19,.50),(.29,.57),(.355,.66),(.375,.668),(.38,.68),(.37,.69),(.345,.676),(.30,.62)],kind='metal',n=44)
    m.ball(cols[0],.325,0,.635,0,'gloss',(1,.46,1),.12,4,1)
    rng=random.Random(4)
    if not cust:
        for i in range(70):
            a=i*2.39996;rr=.30*math.sqrt((i+.5)/70);y=.635+.15*math.sqrt(max(0,1-(rr/.33)**2));m.ball(cols[1+i%2],rng.uniform(.026,.036),rr*math.cos(a),y,rr*math.sin(a),'gloss',(1.25,.85,.9),0,2,i,rng.uniform(-.5,.5))
    else:
        for i in range(3):
            t=np.linspace(0,1,1)
        pts=[(math.cos(t*2.3*2*math.pi)*.2*(1-t)+.0,.755+.12*t,math.sin(t*2.3*2*math.pi)*.2*(1-t)) for t in np.linspace(0,1,40)];m.tube(cols[1],pts,.048,'gloss')
    m.tube('#a86f3c',[(.08,.70,.06),(.16,.78,.08),(.27,.93,.12),(.33,1.0,.14)],.019,'woody').ball('#a86f3c',.055,.075,.70,.055,'woody',(1,.6,.8));save(name,m)
bowl(['#5a2430','#6e2f3c','#7f3a49'],'st_bean',0);bowl(['#f7c948','#ffdf78','#ffe693'],'st_custard',1)
# ── 종이봉투
def bagmesh(m,x,y,z,w=.3,h=.25,d=.15,open_=True,ry=0,seed=0,lay=False):
    nx=48;ny=14;t=np.linspace(0,1,nx);v=np.linspace(0,1,ny);T,Vv=np.meshgrid(t,v);per=2*(w+d);q=T*per
    def pt(q):
        X=np.where(q<w,-w/2+q,np.where(q<w+d,w/2,np.where(q<2*w+d,w/2-(q-w-d),-w/2)));Z=np.where(q<w,d/2,np.where(q<w+d,d/2-(q-w),np.where(q<2*w+d,-d/2,-d/2+(q-2*w-d))));return X,Z
    X,Z=pt(q);rng=np.random.default_rng(seed)
    side=((q>w)&(q<w+d))|(q>2*w+d);mid=np.where(q<2*w,np.abs(q-w-d/2),np.abs(q-2*w-1.5*d));pinch=side*np.clip(1-mid/(d/2),0,1)*.35*Vv
    X=X*(1+.03*Vv)-np.sign(X)*pinch*d*.5;Y=h*Vv+(np.where(np.abs(np.mod(q/.022,1)-.5)>.25,.007,0))*(Vv>.99);n=np.sin(X*31+Vv*9+seed)*.0035+np.sin(X*63-Vv*21)*.002;Z=Z*(1+.12*Vv*(1-Vv))+n*np.clip(Vv*3,0,1)
    if lay:Y,Z=.03+(Z+d/2)*.25,h/2-Y
    ca,sa=math.cos(ry),math.sin(ry);X,Z=X*ca+Z*sa,-X*sa+Z*ca
    cream=np.array(srgb('#f3e4c4'));redc=np.array(srgb('#e2492f'));band=(np.abs(Vv-.42)<.13);dots=(np.hypot((np.mod(q/.05,1)-.5),(Vv-.42)*5)<.32);C=np.where(band[...,None],redc,cream);C=np.where((band&dots)[...,None],cream,C)
    m.grid(None,X+x,Y+y,Z+z,C,'fabric')
    if not lay:m.grid(None,X*.985+x,Y+y,Z*.985+z,np.broadcast_to(cream*.8,X.shape+(3,)),'fabric',flip=True)
    if not lay:m.box('#e6d3ad',w*.97,.008,d*.95,x,y+.006,z,'fabric',.002,ry=ry)
    return m
b=counter(M());b.box('#7a4c2b',.76,.05,.62,0,.505,0,'woodx',.014)
for sx in(-1,1):b.box('#8f5f36',.03,.09,.62,sx*.375,.54,0,'woodz',.008);b.box('#8f5f36',.76,.09,.03,0,.54,sx*.305,'woodx',.008)
for i in range(5):bagmesh(b,random.uniform(-.015,.015),.525+i*.03,random.uniform(-.02,.02),.34,.42,.12,lay=True,ry=random.uniform(-.07,.07),seed=i)
bagmesh(b,.0,.70,.0,.28,.25,.14,ry=.25,seed=7);save('st_bag',b)
it=M();bagmesh(it,0,0,0,.32,.25,.17,seed=2);save('bag',it,ao=.2,floor=False)
# ── 쓰레기통
t=M();P=[(0,.02),(.27,.02),(.285,.03),(.30,.14),(.312,.145),(.314,.165),(.304,.17),(.335,.40),(.347,.405),(.35,.425),(.34,.43),(.355,.55),(.385,.555),(.39,.575),(.38,.59),(.345,.585),(.33,.5),(.29,.1),(0,.09)]
t.lathe('#43905a',P,kind='clay',n=44)
for sx in(-1,1):t.lathe('#c9ced6',[(0,-.02),(.026,-.02),(.026,.02),(0,.02)],sx*.372,.52,0,'metal',14,rz=math.pi/2)
t.tube('#c9ced6',[(-.385,.52,0),(-.40,.60,.12),(-.28,.60,.36),(0,.58,.44),(.28,.60,.36),(.40,.60,.12),(.385,.52,0)],.011)
for i in range(5):t.ball(['#f3e4c4','#e9dcc0','#d8c6a0'][i%3],.085,math.cos(i*2.4)*.15,.36+.02*i,math.sin(i*2.4)*.14,'fabric',(1.1,.8,1),.5,3,i)
save('st_bin',t)
# ── 어묵 통
o=steel(M());o.box('#c9d0d9',.86,.03,.76,0,.505,0,'metal',.01)
for sx in(-1,1):o.box('#d6dce4',.03,.24,.76,sx*.415,.61,0,'metal',.01);o.box('#d6dce4',.86,.24,.03,0,.61,sx*.365,'metal',.01)
o.box('#b9c1cc',.02,.2,.7,0,.6,0,'metal',.004).box('#c48a3e',.8,.02,.7,0,.695,0,'gloss',.003)
for x,z,q in[(-.24,.17,0),(.26,-.18,1),(.17,.2,2)]:o.lathe('#f3ecd2',[(0,.03),(.075,.03),(.088,.02),(.088,-.02),(0,-.02)],x,.71,z,'gloss',24).lathe('#ddd0a4',[(0,.033),(.045,.033),(.045,.02)],x,.71,z,'gloss',18)
for x,z in[(-.1,-.22),(.32,.05)]:o.box('#3f5a3a',.12,.012,.09,x,.712,z,'gloss',.004,ry=x*4)
save('st_oden',o)
# ── 플라스틱 의자
s=M();s.box('#e0382a',.46,.045,.46,0,.43,0,'clay',.02,seg=3).box('#c22a1e',.4,.035,.4,0,.395,0,'clay',.01).lathe('#7d1710',[(0,.002),(.055,.002),(.06,0)],0,.4535,0,'clay',24)
for sx in(-1,1):
    for sz in(-1,1):s.box('#e0382a',.095,.40,.095,sx*.195,.2,sz*.195,'clay',.018,rx=sz*-.1,rz=sx*.1,taper=.82)
for k_ in range(4):
    a=k_*math.pi/2;s.box('#d23226',.32,.05,.028,math.sin(a)*.215,.2,math.cos(a)*.215,'clay',.01,ry=a)
save('stool',s)
# ── 등불, 반죽 주전자
g=counter(M());g.box('#5a371d',.3,.035,.3,.05,.508,0,'woodx',.01).box('#5a371d',.34,.03,.34,.05,.905,0,'woodx',.012,taper=.7).box('#5a371d',.2,.04,.2,.05,.935,0,'woodx',.012,taper=.6)
for sx in(-1,1):
    for sz in(-1,1):g.box('#6b4426',.03,.4,.03,.05+sx*.125,.71,sz*.125,'woody',.006)
g.box('#6b4426',.26,.02,.02,.05,.71,.128,'woodx',.004).box('#6b4426',.26,.02,.02,.05,.71,-.128,'woodx',.004).tube('#2b2f38',[(-.03,.95,0),(-.04,1.02,0),(.05,1.08,0),(.14,1.02,0),(.13,.95,0)],.01,'iron');save('st_deco0',g)
k_=M();k_.lathe('#e3e8ee',[(0,.0),(.12,.0),(.145,.012),(.155,.05),(.145,.13),(.118,.19),(.112,.205),(.122,.212),(.12,.22),(.105,.215),(.10,.19)],kind='metal',n=36).lathe('#f6e3b2',[(0,.202),(.06,.2),(.102,.196)],kind='gloss',n=30)
k_.tube('#d5dbe3',[(.12,.08,0),(.18,.10,0),(.215,.16,0),(.25,.225,0),(.28,.235,0)],.021).tube('#8a4b2a',[(-.11,.19,0),(-.17,.25,0),(-.1,.34,0),(0,.36,0),(.1,.34,0),(.15,.25,0),(.11,.19,0)],.013,'woody');save('kettle',k_,ao=.16,floor=False)

# ══ 진짜 붕어빵 포장마차(주황 철판 손수레 · 은색 파이프 · 노랑 빨강 물결 차양 · 초록 천막과 투명 비닐)
OR,OR2,SV='#ee6a1f','#c94f12','#c3c9d2'
def cart(m):
    m.box('#d3d8df',1.0,.04,1.0,0,.47,0,'metal',.012).box('#aab2bf',.985,.03,.985,0,.44,0,'metal',.006)
    m.box(OR,.965,.36,.965,0,.255,0,'clay',.016)
    for k in range(4):
        a=k*math.pi/2;sx,cx=math.sin(a),math.cos(a)
        m.box(OR2,.80,.24,.012,sx*.484,.265,cx*.484,'clay',.005,ry=a).box('#f57c30',.75,.19,.012,sx*.489,.265,cx*.489,'clay',.005,ry=a)
        for t in(-.43,.43):
            for h in(.12,.39):m.lathe('#e8ebef',[(0,0),(.012,0),(.009,.007),(0,.009)][::-1],sx*.484+cx*t,h,cx*.484-sx*t,'metal',8,rx=math.pi/2*0+math.pi/2,ry=0) if k in(0,) else None
    m.box('#3a3f4a',.93,.06,.93,0,.05,0,'iron',.01);return m
random.seed(5);save('st_counter',cart(M()))
s=cart(M())
nx,nz=34,60;u=np.linspace(-.41,.41,nx);v=np.linspace(0,1,nz);U,Vv=np.meshgrid(u,v);q=Vv*(1.06+.22*2);zf=np.clip(q-.22,0,1.06)-.53;hf=np.clip(q-1.28,0,.22);hb=np.clip(.22-q,0,.22);wav=np.sin(U*27)*.012
Zc=zf+np.where(hf>0,.012+wav*hf/.22+hf*.05,0)-np.where(hb>0,.012+wav*hb/.22+hb*.05,0);Yc=.503-hf-hb-.012*np.clip((np.abs(zf)-.49)/.04,0,1)+.002*np.sin(U*40+zf*9)
red=np.array(srgb('#e23b22'));ye=np.array(srgb('#ffd23e'));top_=(hf+hb)<.012;st_=(np.floor((U+.41)/.137).astype(int)%2==0);bd=(np.abs(U)>.36)|(np.abs(zf)>.46)
s.grid(None,U,Yc,Zc,np.where(top_[...,None],np.where(bd[...,None],red,ye),np.where(st_[...,None],red,ye)),'fabric',flip=True)
s.box('#d3d8df',.44,.02,.32,0,.518,.12,'metal',.009).box('#b4bcc8',.39,.006,.27,0,.529,.12,'metal',.002)
s.box('#fff8e8',.17,.12,.012,.24,.57,-.25,'clay',.004,rx=-.28).box('#e2492f',.13,.02,.004,.24,.595,-.236,'clay',.001,rx=-.28).box('#8f5f36',.13,.012,.004,.24,.562,-.245,'clay',.001,rx=-.28);save('st_serve',s)
random.seed(4);b=cart(M());b.box('#4d6fa8',.76,.03,.62,0,.50,0,'clay',.01)
for sx in(-1,1):b.box('#5c82c2',.03,.10,.62,sx*.375,.54,0,'clay',.01);b.box('#5c82c2',.76,.10,.03,0,.54,sx*.305,'clay',.01)
for i in range(5):bagmesh(b,random.uniform(-.015,.015),.52+i*.03,random.uniform(-.02,.02),.34,.42,.12,lay=True,ry=random.uniform(-.07,.07),seed=i)
bagmesh(b,.0,.695,.0,.28,.25,.14,ry=.25,seed=7);save('st_bag',b)
# 손전등 대신 알전구 등(모서리 장식)
g=cart(M());g.box('#2f7d4a',.36,.30,.30,.02,.64,0,'clay',.03).box('#f0f3f6',.38,.07,.32,.02,.82,0,'clay',.025).tube('#e8ebef',[(-.12,.84,0),(-.12,.94,0),(.16,.94,0),(.16,.84,0)],.012).box('#fff3df',.2,.1,.01,.02,.65,.153,'clay',.004);save('st_deco0',g)
# 바퀴: 고무 타이어 + 파란 휠
w=M();w.lathe('#23262d',[(.20,-.05),(.27,-.055),(.30,-.03),(.305,0),(.30,.03),(.27,.055),(.20,.05)],kind='fabric',n=36,rz=math.pi/2);w.lathe('#1f6fb8',[(0,-.035),(.05,-.05),(.07,-.02),(.17,-.015),(.205,-.045),(.205,.045),(.17,.015),(.07,.02),(.05,.05),(0,.035)],kind='clay',n=30,rz=math.pi/2)
for i in range(6):
    a=i*math.pi/3
    for sx in(-1,1):w.box('#1a5a96',.02,.10,.03,sx*.02,math.cos(a)*.12,math.sin(a)*.12,'clay',.006,rx=a)
save('wheel',w,ao=.12,floor=False)
# 가스통, 아이스박스
g=M();g.lathe('#8d95a1',[(0,0),(.17,0),(.19,.02),(.20,.05),(.21,.10),(.212,.55),(.20,.64),(.15,.70),(.06,.725),(0,.73)],kind='metal',n=32).lathe('#e8ebef',[(.213,.30),(.214,.30),(.214,.42),(.213,.42)],kind='clay',n=32)
for i in range(3):a=i*2.1;g.box('#767e8b',.02,.12,.05,math.sin(a)*.12,.77,math.cos(a)*.12,'metal',.006,ry=a)
g.lathe('#767e8b',[(.115,.82),(.125,.80),(.135,.82),(.125,.84)],kind='metal',n=24).lathe('#c9a13b',[(0,.73),(.035,.73),(.03,.80),(0,.81)][::1],kind='metal',n=12).box('#d9402a',.1,.03,.03,.02,.82,0,'clay',.01).tube('#e0672a',[(.05,.77,0),(.22,.75,.05),(.30,.45,.12),(.28,.08,.2),(.5,.02,.3)],.013,'clay');save('gas',g)
# ── 자동화 기계
def base2(m,c='#3f6fa6',c2='#2f5683'):
    m.box(c,.94,.38,.94,0,.215,0,'clay',.035).box('#d3d8df',.98,.04,.98,0,.42,0,'metal',.014).box(c2,.7,.16,.014,0,.24,.472,'clay',.006)
    for x,cc in[(-.2,'#ffd23e'),(-.1,'#5fd06a')]:m.ball(cc,.022,x,.24,.482,'gloss',(1,1,.6),0,2)
    for x in(-.38,.38):
        for z in(-.38,.38):m.lathe('#23262d',[(0,0),(.06,0),(.06,.03),(0,.03)],x,0,z,'iron',14)
    return m
# 보온 진열대: 노란 불빛 유리장
w=base2(M(),'#d9402a','#a92c1a');w.box('#3a3f4a',.86,.03,.7,0,.455,0,'iron',.008)
for sx in(-1,1):
    for z in(-.36,.36):w.box('#d3d8df',.035,.42 if z<0 else .10,.035,sx*.42,.66 if z<0 else .50,z,'metal',.008)
w.box('#d3d8df',.92,.05,.24,0,.885,-.29,'metal',.018).box('#ffd23e',.80,.09,.02,0,.835,-.16,'clay',.008).box('#e8ebef',.86,.012,.012,0,.5,.40,'metal',.003)
for i in range(9):w.lathe('#c3c9d2',[(0,-.33),(.008,-.33),(.008,.33),(0,.33)],-.36+i*.09,.485,0,'metal',8,rx=math.pi/2)
save('st_warmer',w)
# 자동 뒤집개: 기둥 + 회전 팔
f=base2(M());f.lathe('#c3c9d2',[(0,.44),(.16,.44),(.17,.46),(.12,.5),(.09,.52),(.09,.74),(.0,.75)],kind='metal',n=28).lathe('#ffd23e',[(0,.70),(.14,.70),(.16,.72),(.16,.80),(.13,.83),(0,.83)],kind='clay',n=28);save('st_flipper',f)
a=M();a.box('#e8ebef',.50,.05,.09,.22,.0,0,'metal',.02).box('#2b2f38',.05,.05,.30,.46,-.02,0,'iron',.012)
for z in(-.12,-.04,.04,.12):a.tube('#c3c9d2',[(.46,-.03,z),(.52,-.06,z),(.60,-.07,z)],.012)
save('arm_flip',a,ao=.1,floor=False)
# 집게 로봇
r=base2(M(),'#e0a021','#b07a10');r.lathe('#3a3f4a',[(0,.44),(.20,.44),(.21,.47),(.16,.50),(0,.5)],kind='iron',n=28).box('#e8ebef',.16,.34,.16,0,.64,0,'clay',.04).lathe('#3a3f4a',[(0,-.11),(.075,-.11),(.075,.11),(0,.11)],0,.80,0,'iron',22,rz=math.pi/2);save('st_picker',r)
a=M();a.box('#e8ebef',.42,.085,.10,.19,.0,0,'clay',.03).ball('#3a3f4a',.06,.40,0,0,'iron').box('#3a3f4a',.05,.12,.06,.40,-.08,0,'iron',.012)
for z in(-1,1):a.tube('#d9402a',[(.40,-.13,z*.03),(.40,-.16,z*.10),(.40,-.24,z*.09),(.40,-.28,z*.04)],.018,'clay')
save('arm_pick',a,ao=.1,floor=False)
# 벨트
b=M();b.box('#4a515d',.90,.30,.98,0,.20,0,'clay',.02)
for sx in(-1,1):b.box('#ffd23e',.07,.12,1.0,sx*.455,.43,0,'clay',.016)
b.box('#23262d',.82,.05,1.0,0,.43,0,'fabric',.004)
for i in range(3):
    for sx in(-1,1):b.box('#ffd23e',.30,.012,.06,sx*.115,.458,-.27+i*.33,'clay',.003,ry=-sx*.62)
save('st_belt',b)
# 반죽 기계: 투명해 보이는 흰 통 + 꼭지
d=base2(M(),'#e9e4d6','#cfc6b0');d.box('#c3c9d2',.12,.40,.12,-.30,.62,0,'metal',.02).lathe('#f4efe2',[(0,.60),(.08,.60),(.10,.62),(.27,.76),(.29,.80),(.29,1.02),(.30,1.03),(.30,1.05),(.27,1.05),(.26,1.0)],.04,0,0,'clay',36).lathe('#f3dfae',[(.265,.985),(.15,.995),(0,.99)][::-1],.04,0,0,'gloss',30)
d.lathe('#c3c9d2',[(0,.49),(.03,.49),(.035,.52),(.035,.60),(0,.60)],.04,0,0,'metal',16).box('#d9402a',.14,.025,.03,.04,.565,.05,'clay',.008).box('#6e9fd0',.02,.17,.10,.34,.9,0,'clay',.004);save('st_pourer',d)
# 속 넣는 기계: 두 칸 통
d=base2(M(),'#7b4a8a','#5d3569')
for x,c1,c2 in[(-.2,'#5a2430','#6e2f3c'),(.2,'#f7c948','#ffe693')]:
    d.lathe('#e8ebef',[(0,.60),(.05,.60),(.06,.62),(.15,.72),(.165,.75),(.165,.93),(.175,.94),(.175,.955),(.15,.955),(.145,.92)],x,0,0,'metal',28).ball(c1,.14,x,.91,0,'gloss',(1,.42,1)).ball(c2,.05,x+.03,.955,.03,'gloss').lathe('#c3c9d2',[(0,.50),(.022,.50),(.028,.60),(0,.60)],x,0,0,'metal',12)
d.box('#c3c9d2',.60,.05,.10,0,.68,-.14,'metal',.015).box('#c3c9d2',.08,.26,.08,0,.56,-.2,'metal',.015);save('st_filler',d)
# 자동 포장기
k=base2(M(),'#2f8f78','#22705d');k.box('#e8ebef',.80,.10,.22,0,.98,-.28,'clay',.03)
for sx in(-1,1):k.box('#c3c9d2',.05,.55,.05,sx*.36,.70,-.30,'metal',.01)
k.box('#3a3f4a',.60,.02,.50,0,.45,.08,'iron',.008).lathe('#ffd23e',[(0,-.05),(.09,-.05),(.09,.05),(0,.05)],0,.98,-.14,'clay',24,rx=math.pi/2)
bagmesh(k,-.24,1.03,-.28,.18,.13,.1,seed=3);bagmesh(k,.24,1.03,-.28,.18,.13,.1,seed=4);save('st_packer',k)
# ── 냉동 보관대: 하늘색 몸통, 서리 낀 유리 뚜껑
z=M();z.box('#dff1f7',.96,.40,.94,0,.225,0,'clay',.04).box('#8fc9de',.80,.20,.014,0,.24,.472,'clay',.006).box('#e8f6fb',1.0,.06,.98,0,.445,0,'metal',.02).box('#9cc7d8',.82,.02,.76,0,.474,0,'metal',.004)
for x in(-.36,.36):
    for zz in(-.36,.36):z.lathe('#5a6b78',[(0,0),(.05,0),(.05,.03),(0,.03)],x,0,zz,'iron',14)
z.box('#e8f6fb',.94,.09,.05,0,.50,-.42,'metal',.012).box('#e8f6fb',.94,.09,.05,0,.50,.42,'metal',.012)
for sx in(-1,1):z.box('#e8f6fb',.05,.09,.84,sx*.445,.50,0,'metal',.012)
for i in range(26):
    a=random.uniform(-.40,.40);b=random.choice([-.36,.36]) if i%2 else random.uniform(-.36,.36);a=a if i%2 else random.choice([-.39,.39]);z.ball('#ffffff',random.uniform(.022,.045),a,.487,b,'clay',(1.2,.6,1),.3,2,i)
def flake(m,x,y,zz,r_):
    for k in range(3):m.box('#ffffff',r_*2,.012,.008,x,y,zz,'clay',.002,rz=k*math.pi/3)
flake(z,0,.24,.482,.075);z.box('#3aa0c8',.10,.05,.012,.30,.24,.480,'clay',.004);save('st_freezer',z)
# ── 로봇 자리(충전판)
k=M();k.box('#4a515d',.92,.08,.92,0,.04,0,'iron',.03).lathe('#ffd23e',[(.30,.08),(.36,.08),(.36,.092),(.30,.092)],kind='clay',n=40).lathe('#2f8f78',[(0,.08),(.28,.08),(.28,.088),(0,.088)][::-1],kind='clay',n=36)
k.box('#e8ebef',.30,.44,.12,0,.28,-.38,'clay',.03).box('#5fd06a',.16,.05,.012,0,.42,-.316,'gloss',.004).box('#3a3f4a',.10,.16,.012,0,.24,-.316,'iron',.004);save('st_robo',k)
# ── 서빙 로봇: 둥근 몸, 화면 얼굴, 쟁반
b=M();b.lathe('#f4f6f9',[(0,.06),(.20,.06),(.235,.09),(.25,.18),(.235,.34),(.19,.44),(.16,.47),(0,.47)],kind='clay',n=36).lathe('#ee6a1f',[(.248,.165),(.256,.17),(.254,.225),(.246,.23)],kind='clay',n=36)
for sx in(-1,1):b.lathe('#2b2f38',[(0,-.03),(.075,-.03),(.085,-.02),(.085,.02),(.075,.03),(0,.03)],sx*.19,.085,0,'fabric',22,rz=math.pi/2)
b.lathe('#c3c9d2',[(0,.46),(.05,.46),(.05,.54),(0,.54)],kind='metal',n=16)
b.box('#f4f6f9',.42,.30,.32,0,.68,0,'clay',.09,seg=4).box('#1c2230',.33,.20,.03,0,.68,.152,'gloss',.03,seg=3)
for sx in(-1,1):b.ball('#7ff0ff',.030,sx*.075,.695,.168,'gloss',(.8,1.25,.4)).box('#ff9db0',.04,.018,.008,sx*.125,.64,.167,'clay',.004).lathe('#ee6a1f',[(0,-.02),(.05,-.02),(.055,0),(.05,.02),(0,.02)],sx*.22,.68,0,'clay',18,rz=math.pi/2)
b.tube('#7ff0ff',[(-.03,.645,.169),(0,.632,.170),(.03,.645,.169)],.006,'gloss').tube('#c3c9d2',[(0,.82,0),(0,.90,0)],.010).ball('#ffd23e',.034,0,.915,0,'gloss')
for sx in(-1,1):b.tube('#c3c9d2',[(sx*.21,.36,.02),(sx*.26,.34,.14),(sx*.20,.31,.28)],.022).ball('#ee6a1f',.036,sx*.20,.31,.29,'clay')
b.box('#d3d8df',.40,.022,.26,0,.325,.36,'metal',.009).box('#b4bcc8',.35,.006,.21,0,.337,.36,'metal',.002);save('robot',b,ao=.12,floor=False)
# ── 빠른 신발(발에 덧신김): 밑창과 날개
f=M();f.ball('#ffffff',.082,0,0,.02,'clay',(1.0,.62,1.38)).box('#ffd23e',.13,.022,.21,0,-.045,.03,'clay',.008).ball('#e8362a',.050,0,.028,.085,'clay',(1.1,.55,1.0))
for sx in(-1,1):
    for i in range(2):f.box('#ffd23e',.010,.030,.10,sx*.082,.012+i*.030,-.055-i*.014,'clay',.004,rx=.5)
save('shoe',f,ao=0)
# ── 새 속 재료, 길고양이, 라디오
bowl(['#6a3a8e','#8a55b0','#a878cc'],'st_sweet',1);bowl(['#c23a1c','#ffd85e','#e8552e'],'st_pz',0)
c=M();O_,W_,D_='#e79a4a','#fff4e2','#c4722c'
c.ball(O_,.17,0,.17,-.02,'fabric',(1.0,1.08,.92)).ball(W_,.115,0,.17,.075,'fabric',(.9,1.15,.7)).ball(O_,.165,0,.43,.03,'fabric',(1.12,.94,.98)).ball(W_,.075,0,.385,.155,'fabric',(1.15,.75,.7))
for sx in(-1,1):
    c.lathe(O_,[(0,.10),(.022,.07),(.062,0),(0,-.01)],sx*.105,.545,.02,'fabric',14,rz=-sx*.30,sc=(1,1,.62)).lathe('#f7b3a8',[(0,.07),(.014,.05),(.038,.005),(0,0)],sx*.105,.548,.036,'fabric',12,rz=-sx*.30,sc=(1,1,.5))
    c.tube('#3a2a24',[(sx*.092,.440,.182),(sx*.066,.458,.192),(sx*.040,.440,.196)],.0085,'gloss').ball(W_,.05,sx*.062,.03,.115,'fabric',(1,.7,1.25))
    for q in(0,1):c.tube('#fff9ee',[(sx*.075,.392-q*.018,.198),(sx*.17,.402-q*.034,.175)],.0035,'clay')
c.ball('#e8746c',.017,0,.408,.207,'gloss',(1.25,.8,.8)).tube('#5a3a2c',[(-.03,.378,.200),(-.012,.368,.206),(0,.384,.208),(.012,.368,.206),(.03,.378,.200)],.0045,'gloss')
for i in range(3):c.box(D_,.030,.012,.085,(i-1)*.052,.584-abs(i-1)*.012,.03,'fabric',.005,rz=-(i-1)*.25)
for i in range(3):
    for sx in(-1,1):c.box(D_,.012,.028,.075,sx*(.160-i*.004),.24-i*.055,-.02,'fabric',.005,rz=sx*.15)
c.lathe('#d8322a',[(.108,-.012),(.122,0),(.108,.012)],0,.305,.02,'fabric',26).ball('#ffd23e',.024,0,.290,.140,'gloss');save('cat',c,ao=.12)
t_=M();t_.tube(O_,[(0,0,0),(.10,-.02,-.02),(.19,.0,-.02),(.23,.10,-.02),(.19,.19,-.02)],.032,'fabric').ball(W_,.038,.19,.20,-.02,'fabric');save('cat_tail',t_,ao=0)
r_=M();r_.box('#d9553a',.50,.30,.17,0,.16,0,'clay',.045,seg=4).box('#fff1d6',.44,.24,.02,0,.16,.080,'clay',.02,seg=3)
r_.lathe('#3a3f4a',[(0,0),(.085,0),(.092,.006),(.085,.014),(0,.014)],-.115,.15,.088,'fabric',28,rx=math.pi/2)
for i in range(4):r_.lathe('#c3c9d2',[(.016+i*.018,.014),(.022+i*.018,.018),(.028+i*.018,.014)],-.115,.15,.088,'metal',24,rx=math.pi/2)
r_.box('#2f8f78',.17,.055,.012,.105,.215,.092,'gloss',.006)
for i in range(6):r_.box('#fff4d8',.005,.022 if i%2 else .034,.004,.035+i*.028,.215,.099,'clay',.001)
r_.box('#ff5a3c',.006,.044,.005,.118,.215,.101,'clay',.001)
for q in(0,1):r_.lathe('#ffd23e',[(0,0),(.030,0),(.033,.006),(.030,.028),(0,.028)],.065+q*.082,.115,.088,'clay',20,rx=math.pi/2)
r_.tube('#8f5328',[(-.17,.30,0),(-.17,.385,0),(0,.41,0),(.17,.385,0),(.17,.30,0)],.014,'woody').tube('#c3c9d2',[(.20,.30,-.03),(.30,.60,-.05)],.007).ball('#c3c9d2',.013,.30,.605,-.05,'metal');save('radio',r_)
# ── 가게 꾸미기 소품
v=M();v.ball('#ffffff',.36,0,.32,0,'fabric',(1.05,.95,1.0),.05).ball('#ffffff',.26,0,.80,0,'fabric',(1.04,.98,1.0),.05,3,4)
for sx in(-1,1):v.ball('#2b2320',.030,sx*.085,.855,.235,'gloss').tube('#6b4226',[(sx*.30,.42,.05),(sx*.46,.56,.08),(sx*.56,.70,.10)],.018,'woody').tube('#6b4226',[(sx*.49,.60,.085),(sx*.60,.60,.10)],.012,'woody').ball('#ffb0b8',.030,sx*.145,.785,.210,'clay',(1.2,.7,.5))
v.lathe('#f08a2c',[(.036,0),(.022,.09),(0,.18)],0,.795,.235,'clay',14,rx=math.pi/2-.06)
for i in range(5):a=(i-2)*.34;v.ball('#2b2320',.013,math.sin(a)*.115,.735-math.cos(a)*.030,.243,'gloss')
for i in range(2):v.ball('#d8322a',.028,0,.42-i*.15,.335+(.012 if i else 0),'gloss')
v.lathe('#2f8a4b',[(.215,-.03),(.245,0),(.215,.035)],0,.605,0,'fabric',28).box('#2f8a4b',.10,.24,.045,.13,.49,.24,'fabric',.015,rx=-.35,rz=.12)
v.lathe('#d8322a',[(.215,0),(.225,.02),(.20,.07),(.15,.17),(.06,.24),(0,.25)],0,.975,-.01,'fabric',28).lathe('#fff6e4',[(.215,-.02),(.245,.012),(.215,.05)],0,.975,-.01,'fabric',28).ball('#fff6e4',.055,0,1.245,-.01,'fabric');save('d_snowman',v)
e=M();BR,BL='#b9793f','#f0d3a2'
e.ball(BR,.27,0,.27,0,'fabric',(1,1.02,.86)).ball(BL,.19,0,.26,.115,'fabric',(1,1.05,.6)).ball(BR,.25,0,.70,.02,'fabric',(1.1,.96,.94)).ball(BL,.115,0,.645,.205,'fabric',(1.15,.82,.62)).ball('#3a2418',.030,0,.680,.275,'gloss',(1.3,.85,.8))
for sx in(-1,1):e.ball(BR,.085,sx*.195,.895,0,'fabric',(1,1,.6)).ball(BL,.050,sx*.195,.895,.035,'fabric',(1,1,.5)).ball('#2b1a12',.024,sx*.095,.735,.225,'gloss').ball(BR,.10,sx*.255,.38,.08,'fabric',(.8,1.45,.8),rz=sx*.55).ball(BR,.115,sx*.15,.10,.20,'fabric',(.92,.95,1.25)).ball(BL,.070,sx*.15,.10,.325,'fabric',(.95,.95,.35))
e.tube('#3a2418',[(-.040,.617,.268),(-.018,.603,.275),(0,.620,.279),(.018,.603,.275),(.040,.617,.268)],.007,'gloss')
for sx in(-1,1):e.box('#e23b22',.12,.09,.05,sx*.075,.475,.205,'fabric',.02,rz=sx*.18)
e.ball('#ffd23e',.034,0,.475,.232,'gloss');save('d_bear',e)
g_=M();g_.lathe('#b5502c',[(0,0),(.17,0),(.20,.20),(.225,.20),(.225,.245),(.19,.245),(0,.23)],kind='clay',n=28).lathe('#7a4a28',[(.045,.23),(.04,.42)],kind='woody',n=12)
for i,(r_1,y0,h1) in enumerate([(.42,.36,.42),(.34,.60,.38),(.25,.83,.36)]):
    g_.lathe('#2f7d46' if i%2==0 else '#37914f',[(0,y0+.04),(r_1*.55,y0+.02),(r_1,y0-.03),(r_1*.97,y0+.02),(r_1*.55,y0+h1*.5),(.02,y0+h1),(0,y0+h1)],kind='fabric',n=22)
CO=['#ff5a4c','#ffd23e','#5ab8ff','#ff9ad0','#ffffff']
for i in range(17):
    t=i/16;a=i*2.05;rr=.40*(1-t)+.07;y=.36+t*.72;g_.ball(CO[i%5],.031,rr*math.cos(a),y,rr*math.sin(a),'gloss',sub=2)
for k in range(5):g_.box('#ffd23e',.045,.12,.03,math.sin(k*2*math.pi/5)*.045,1.235+math.cos(k*2*math.pi/5)*.045,0,'gloss',.006,rz=-k*2*math.pi/5,taper=.35)
save('d_tree',g_)
h_=M();h_.box('#8a5a34',.24,.12,.24,0,.06,0,'woodx',.02)
for i,(c_,x,y,z) in enumerate([('#ff5a4c',-.17,1.02,.02),('#ffd23e',.15,1.10,-.03),('#5ab8ff',0,1.30,.03),('#ff9ad0',-.03,.86,.14)]):
    h_.tube('#f4f0e4',[(0,.12,0),(x*.4,.45,z*.4),(x,y-.22,z)],.005,'clay').ball(c_,.17,x,y,z,'gloss',(.92,1.12,.92)).lathe(c_,[(0,.0),(.026,-.02),(.012,.02)],x,y-.20,z,'clay',10).ball('#ffffff',.028,x-.055,y+.075,z+.135,'gloss',(1,1.4,.4))
save('d_balloon',h_,ao=.10)
j_=M();j_.lathe('#d9785a',[(0,0),(.16,0),(.215,.24),(.24,.24),(.24,.30),(.20,.30),(0,.275)],kind='clay',n=28).lathe('#fff1d6',[(.190,.115),(.198,.12),(.208,.165),(.200,.17)],kind='clay',n=28)
rg=random.Random(9)
for i in range(16):
    a=i*2.399;rr=.05+.17*math.sqrt(i/16);x,z_=rr*math.cos(a),rr*math.sin(a);j_.ball('#3f9a52',.085,x*1.05,.36+rg.uniform(0,.08),z_*1.05,'fabric',(1.1,.8,1.1),sub=2)
for i in range(9):
    a=i*2.399+.4;rr=.05+.19*math.sqrt(i/9);x,z_=rr*math.cos(a),rr*math.sin(a);y=.52-rr*.25+rg.uniform(-.02,.04);c_=['#ff7a9c','#fff4f0','#ffcf4a'][i%3]
    for q in range(5):b_=q*2*math.pi/5;j_.ball(c_,.034,x+math.cos(b_)*.042,y,z_+math.sin(b_)*.042,'clay',(1.1,.5,1.1),sub=2)
    j_.ball('#f0a020' if i%3 else '#ffe27a',.024,x,y+.012,z_,'clay',sub=2)
save('d_pot',j_)
l_=M();l_.lathe('#5b3f33',[(0,.10),(.25,.10),(.255,.12),(.255,.30),(.268,.32),(.255,.34),(.255,.54),(.268,.56),(.255,.58),(.255,.72),(.268,.735),(.25,.75),(.215,.75),(.21,.62),(0,.60)],kind='iron',n=32)
for i in range(3):a=i*2*math.pi/3;l_.box('#3a3432',.05,.12,.05,math.cos(a)*.20,.05,math.sin(a)*.20,'iron',.01)
for i in range(6):a=i*math.pi/3+.26;l_.box('#ff8a2c',.075,.095,.012,math.sin(a)*.257,.44,math.cos(a)*.257,'gloss',.02,ry=a).box('#ffc04a',.075,.05,.012,math.sin(a)*.257,.215,math.cos(a)*.257,'gloss',.02,ry=a)
for i in range(9):a=i*2.4;rr=.06*math.sqrt(i);l_.ball('#ff6a1f' if i%3 else '#ffc04a',.055,rr*math.cos(a),.64,rr*math.sin(a),'gloss',(1.2,.8,1),.2,2,i)
for i in range(3):a=i*2.1;l_.lathe('#8a5a34',[(0,0),(.034,0),(.034,.34),(0,.34)],math.cos(a)*.10,.60,math.sin(a)*.10,'woody',12,rz=math.cos(a)*-.35,rx=math.sin(a)*.35)
save('d_stove',l_)
# 손님용 히터(우산 모양 가스 히터)와 열풍기
q_=M();q_.lathe('#c3c9d2',[(0,0),(.27,0),(.29,.03),(.27,.07),(.20,.10),(.19,.50),(.16,.54),(0,.55)],kind='metal',n=32).box('#ee6a1f',.17,.11,.02,0,.33,.185,'gloss',.02).box('#fff4d8',.10,.02,.006,0,.33,.198,'clay',.003)
q_.lathe('#9aa3b0',[(.034,.54),(.034,1.36)],kind='metal',n=16).lathe('#4a4f5c',[(0,1.34),(.09,1.34),(.11,1.37),(.11,1.40)],kind='iron',n=24).lathe('#ff7a2c',[(.10,1.40),(.108,1.48),(.10,1.60)],kind='gloss',n=24)
for i in range(12):a=i*math.pi/6;q_.box('#5a5f6c',.010,.21,.010,math.cos(a)*.112,1.50,math.sin(a)*.112,'iron',.002)
for y in(1.45,1.52):q_.lathe('#ffd05a',[(.111,y),(.115,y+.012),(.111,y+.024)],kind='gloss',n=24)
q_.lathe('#e4e8ee',[(.12,1.60),(.13,1.63),(.44,1.655),(.46,1.67),(.30,1.75),(.08,1.80),(0,1.805)],kind='metal',n=40).ball('#ee6a1f',.035,0,1.82,0,'gloss');save('d_heater',q_)
u_=M()
for sx in(-1,1):u_.tube('#2b2f38',[(sx*.17,.0,-.20),(sx*.17,.03,-.05),(sx*.17,.03,.05),(sx*.17,.0,.20)],.022,'iron').tube('#2b2f38',[(sx*.17,.02,0),(sx*.19,.18,0),(sx*.20,.36,0)],.020,'iron')
u_.lathe('#f0912d',[(.0,-.24),(.13,-.235),(.175,-.20),(.185,-.10),(.185,.22),(.20,.23),(.20,.26),(.170,.26),(.165,.20),(0,.19)],0,.38,0,'gloss',36,rx=math.pi/2).lathe('#2b2f38',[(.187,-.06),(.192,-.05),(.192,-.01),(.187,0)],0,.38,0,'iron',36,rx=math.pi/2)
u_.lathe('#ff6a1f',[(0,.200),(.155,.205),(.150,.21),(0,.21)][::-1],0,.38,0,'gloss',30,rx=math.pi/2)
for r_1 in(.045,.09,.135):u_.lathe('#ffd05a' if r_1!=.09 else '#3a3432',[(r_1-.007,.215),(r_1,.225),(r_1+.007,.215)],0,.38,0,'iron',28,rx=math.pi/2)
for i in range(4):a=i*math.pi/4;u_.box('#3a3432',.33,.010,.010,0,.38,.232,'iron',.002,rz=a)
u_.tube('#2b2f38',[(0,.56,-.12),(0,.65,-.10),(0,.65,.10),(0,.56,.12)],.016,'iron').box('#3a3f4a',.12,.09,.06,.0,.24,-.10,'clay',.012).ball('#5fd06a',.016,.03,.255,-.066,'gloss')
save('d_blower',u_)
# 매운 오뎅 통, 핫바 튀김기
o2=steel(M());o2.box('#c9d0d9',.86,.03,.76,0,.505,0,'metal',.01)
for sx in(-1,1):o2.box('#d6dce4',.03,.24,.76,sx*.415,.61,0,'metal',.01);o2.box('#d6dce4',.86,.24,.03,0,.61,sx*.365,'metal',.01)
o2.box('#b9c1cc',.02,.2,.7,0,.6,0,'metal',.004).box('#c22a10',.8,.02,.7,0,.695,0,'gloss',.003)
for x,z in[(-.24,.17),(.26,-.18),(.17,.2)]:o2.lathe('#e2683c',[(0,.03),(.075,.03),(.088,.02),(.088,-.02),(0,-.02)],x,.71,z,'gloss',24)
rg=random.Random(4)
for i in range(16):o2.box('#5aa03c' if i%3 else '#ff7a3a',.05,.010,.028,rg.uniform(-.34,.34),.709,rg.uniform(-.3,.3),'gloss',.003,ry=rg.uniform(0,3))
for x,z,r_1 in[(-.12,-.2,.5),(.3,.06,2.2)]:o2.lathe('#e0301a',[(.0,.0),(.020,.03),(.026,.10),(.016,.15),(0,.155)],x,.72,z,'gloss',12,rx=1.5,rz=r_1).tube('#4c8a35',[(x,.72,z),(x-.03,.735,z-.03)],.008,'clay')
save('st_spicy',o2)
f_=steel(M());f_.box('#c9d0d9',.90,.03,.80,0,.505,0,'metal',.01)
for sx in(-1,1):f_.box('#d6dce4',.035,.22,.78,sx*.43,.60,0,'metal',.01);f_.box('#d6dce4',.89,.22,.035,0,.60,sx*.38,'metal',.01)
f_.box('#b9c1cc',.03,.21,.74,0,.60,0,'metal',.004).box('#e9a520',.84,.02,.74,0,.655,0,'gloss',.003)
for sx in(-1,1):
    for i in range(6):f_.box('#8f98a5',.006,.006,.50,sx*.21-.15+i*.06,.672,-.03,'iron',.001)
    for i in range(8):f_.box('#8f98a5',.33,.006,.006,sx*.21,.672,-.26+i*.066,'iron',.001)
    f_.tube('#aab2bf',[(sx*.21-.17,.70,-.29),(sx*.21+.17,.70,-.29),(sx*.21+.17,.70,.23),(sx*.21-.17,.70,.23),(sx*.21-.17,.70,-.29)],.011).tube('#aab2bf',[(sx*.21-.04,.70,.23),(sx*.21-.03,.76,.40),(sx*.21,.78,.52),(sx*.21+.03,.76,.40),(sx*.21+.04,.70,.23)],.010).tube('#2b2f38',[(sx*.21,.77,.46),(sx*.21,.785,.60)],.022,'clay')
f_.box('#e8391f',.20,.12,.02,-.21,.30,.462,'gloss',.02).box('#ffcf45',.20,.12,.02,.21,.30,.462,'gloss',.02);save('st_fryer',f_)
# 떡볶이 철판(빨간 국물은 게임에서 채움), 호떡 철판
t2=steel(M());t2.box('#c9d0d9',.90,.03,.82,0,.505,0,'metal',.01)
for sx in(-1,1):t2.box('#dfe4ea',.045,.15,.80,sx*.42,.585,0,'metal',.016);t2.box('#dfe4ea',.88,.15,.045,0,.585,sx*.385,'metal',.016)
t2.box('#59626e',.80,.012,.73,0,.526,0,'iron',.002).tube('#c9d0d9',[(.31,.62,-.18),(.40,.74,-.27),(.47,.88,-.35)],.017).box('#d6dce4',.17,.018,.14,.27,.605,-.14,'metal',.006,rz=.35,ry=.6).tube('#8a4b2a',[(.445,.83,-.325),(.50,.95,-.39)],.026,'woody')
t2.box('#e8391f',.44,.13,.02,0,.30,.462,'gloss',.02).box('#fff4d8',.30,.03,.008,0,.30,.474,'clay',.004);save('st_tteok',t2)
h2=steel(M());h2.box('#2f333c',.94,.075,.88,0,.522,0,'iron',.022).box('#454a55',.84,.008,.76,0,.563,.02,'iron',.002)
for sx in(-1,1):h2.tube('#c3c9d2',[(sx*.47,.52,-.16),(sx*.53,.54,-.16),(sx*.53,.54,.16),(sx*.47,.52,.16)],.014)
h2.lathe('#e8ebef',[(0,0),(.11,0),(.14,.03),(.15,.12),(.135,.12),(.125,.03),(0,.02)],-.31,.565,-.27,'metal',26).ball('#fbf0d6',.11,-.31,.655,-.27,'clay',(1,.62,1),.05)
h2.lathe('#e8ebef',[(0,0),(.075,0),(.095,.02),(.10,.09),(.088,.09),(.08,.02),(0,.015)],.33,.565,-.29,'metal',22).ball('#7a431c',.078,.33,.625,-.29,'clay',(1,.5,1),.10,seed=2)
h2.box('#f0b429',.40,.13,.02,0,.30,.462,'gloss',.02).box('#7a3d14',.28,.03,.008,0,.30,.474,'clay',.004);save('st_hotteok',h2)
pr=M();pr.lathe('#d6dce4',[(0,0),(.135,0),(.142,.008),(.142,.020),(.12,.028),(.03,.034),(0,.034)],kind='metal',n=36).tube('#aab2bf',[(0,.03,0),(0,.17,0)],.014).lathe('#8a4b2a',[(0,.16),(.030,.165),(.036,.20),(.036,.27),(.028,.30),(0,.305)],kind='woody',n=18);save('press',pr,floor=False,ao=.1)
# ══ 대형 창고 금고: 둥근 철문, 벽, 빗장, 핸들, 창고 선반, 돈다발, 금괴, 지게차
PI=math.pi
def mg(m,q,k=1.0,x=0,y=0,z=0,rz=0,ry=0):  # 다른 모형을 줄여서 붙임
    R=np.array((Matrix.Rotation(ry,3,'Y')@Matrix.Rotation(rz,3,'Z')));
    for p,n,c,kk in q.o:m.o.append((p*k@R.T+np.array([x,y,z]),n@R.T,c,kk))
    return m
def ax(m,col,prof,kind='metal',n=96,x=0,y=0,z=0):return m.lathe(col,prof,x,y,z,kind,n,rx=PI/2)
def ring(m,col,r0,r1,h0,h1,kind='metal',n=96,b=.012):  # 모서리를 깎은 고리
    return ax(m,col,[(r1-b,h0),(r1,h0+b),(r1,h1-b),(r1-b,h1),(r0+b,h1),(r0,h1-b),(r0,h0+b),(r0+b,h0),(r1-b,h0)],kind,n)
def nut(m,x,y,z,r=.05,col='#aeb7c0'):  # 육각 볼트
    ax(m,'#7d8791',[(0,0),(r*1.45,0),(r*1.45,r*.25),(r*1.3,r*.35),(0,r*.35)],'metal',18,x,y,z);ax(m,col,[(0,0),(r,0),(r,r*.75),(r*.8,r*.95),(0,r*.95)],'metal',6,x,y,z+r*.3)
ST1,ST2,ST3='#aab4bd','#8b96a1','#6b7681'
def vdoor(n=112,det=1):
    d=M();ax(d,ST2,[(0,-.34),(1.30,-.34),(1.33,-.31),(1.33,-.17),(1.44,-.16),(1.45,-.14),(1.45,.0),(1.56,.01),(1.575,.03),(1.575,.17),(1.555,.19),(1.40,.19),(1.385,.165),(1.30,.165),(1.285,.18),(0,.18)],'metal',n)
    ring(d,ST1,1.02,1.27,.18,.225,n=n);ring(d,'#5b6670',.98,1.03,.17,.20,'iron',n);ring(d,ST1,.60,.93,.18,.21,n=n);ring(d,'#c79b3b',.565,.60,.18,.235,n=n,b=.008);ring(d,'#c79b3b',1.272,1.292,.17,.20,n=n,b=.006)
    for i in range(24 if det else 12):a=i*2*PI/(24 if det else 12);nut(d,math.cos(a)*1.48,math.sin(a)*1.48,.19,.030)
    for i in range(12):a=i*2*PI/12;nut(d,math.cos(a)*1.145,math.sin(a)*1.145,.225,.042)
    for i in range(6):  # 가운데 판을 잡는 갈비
        a=i*PI/3+PI/6;c,q=math.cos(a),math.sin(a);d.box(ST3,.30,.13,.05,c*.765,q*.765,.215,'metal',.014,rz=a);nut(d,c*.68,q*.68,.24,.020);nut(d,c*.85,q*.85,.24,.020)
    if det:  # 뒤쪽(열렸을 때 보이는) 기계 장치
        ring(d,'#5b6670',.45,.62,-.40,-.34,'iron',72);ring(d,'#c79b3b',.30,.42,-.42,-.34,'metal',72)
        for i in range(12):a=(i+.5)*2*PI/12;d.box(ST1,.62,.075,.06,math.cos(a)*.93,math.sin(a)*.93,-.375,'metal',.014,rz=a)
        for sx in(-1,1):d.box('#59646e',.16,1.5,.07,sx*.0,0,-.37,'iron',.02) if sx>0 else None
    return d
dr_=vdoor();save('vt_door',dr_,floor=False,ao=.25)
h=M();  # 경첩 팔
for y in(-.78,.78):h.box(ST3,.62,.30,.16,-1.47,y,.24,'metal',.03).box(ST1,.40,.18,.06,-1.40,y,.33,'metal',.016);nut(h,-1.30,y,.36,.04);nut(h,-1.50,y,.36,.04);h.lathe(ST1,[(0,-.26),(.135,-.26),(.15,-.245),(.15,.245),(.135,.26),(0,.26)],-1.86,y,.24,'metal',32);h.lathe('#c79b3b',[(0,0),(.085,0),(.085,.05),(.06,.075),(0,.08)],-1.86,y+.26,.24,'metal',24)
save('vt_hinge',h,floor=False)
b=M();b.lathe('#d5dce2',[(0,0),(.070,0),(.078,.02),(.078,.40),(.070,.45),(.045,.47),(0,.475)],kind='metal',n=28).lathe('#c79b3b',[(.079,.05),(.092,.055),(.092,.10),(.079,.105)],kind='metal',n=28);save('vt_bolt',b,floor=False)
w=M();ax(w,'#59646e',[(0,0),(.20,0),(.20,.05),(.13,.08),(.10,.30),(0,.30)],'metal',40)
ring(w,'#c79b3b',.40,.455,.245,.300,'metal',80,.020)
for i in range(5):
    a=i*2*PI/5+PI/2;c,q=math.cos(a),math.sin(a);w.tube('#dfe5ea',[(c*.05,q*.05,.27),(c*.30,q*.30,.275),(c*.60,q*.60,.29)],.026,n=14).ball('#e3b84e',.055,c*.62,q*.62,.29,'metal');ax(w,'#c79b3b',[(.03,-.03),(.045,-.02),(.045,.02),(.03,.03)],'metal',18,c*.43,q*.43,.27)
ax(w,'#e3b84e',[(0,.28),(.125,.28),(.135,.295),(.135,.33),(.10,.37),(0,.385)],'metal',40);save('vt_wheel',w,floor=False)
# 벽: 둥근 구멍 뚫린 철판
def holed(m,col,R,x0,x1,y0,y1,z,cx=0,cy=0,kind='clay',n=128):
    bm=bmesh.new();A=[];B=[]
    for i in range(n):
        a=2*PI*i/n;c,q=math.cos(a),math.sin(a);t=min(((x1-cx)/c if c>1e-9 else (x0-cx)/c if c<-1e-9 else 1e9),((y1-cy)/q if q>1e-9 else (y0-cy)/q if q<-1e-9 else 1e9));A.append(bm.verts.new((cx+c*R,cy+q*R,z)));B.append(bm.verts.new((cx+c*t,cy+q*t,z)))
    for i in range(n):j=(i+1)%n;bm.faces.new((A[i],B[i],B[j],A[j]))
    for sx in(x0,x1):
        for sy in(y0,y1):
            v=bm.verts.new((sx,sy,z));near=sorted(range(n),key=lambda i:(B[i].co-v.co).length)[:2];a,b_=sorted(near);
            if a==0 and b_==n-1:a,b_=b_,a
            f=bm.faces.new((B[a],v,B[b_]));f.normal_update()
            if f.normal.z<0:f.normal_flip()
    bm.normal_update();me=bpy.data.meshes.new('h');bm.to_mesh(me);bm.free();return m.push(me,col,kind)
CY=2.02;wl=M();holed(wl,'#52616d',1.70,-6,6,0,5.6,0,0,CY)
for sx in(-1,1):  # 철판 이음새와 기둥
    for x,w_ in((2.42,.10),(4.35,.10)):wl.box('#445360',w_,5.6,.07,sx*x,2.8,.03,'clay',.012)
    for x in(3.38,5.2):
        for y in(.95,2.75,4.55):wl.box('#5d6d7a',1.55 if x<4 else 1.4,1.55,.045,sx*x,y,.02,'clay',.03);[nut(wl,sx*x+a*.66,y+c*.66,.04,.024,'#93a0aa') for a in(-1,1) for c in(-1,1)]
for sx in(-1,1):wl.box('#37434d',4,.34,.20,sx*4.08,.17,.08,'clay',.02)
wl.box('#37434d',12,.30,.16,0,4.42,.06,'clay',.03)
for i in range(38):wl.box('#f2c230' if i%2 else '#23272c',.33,.17,.02,-6.0+i*.325,4.42,.145,'clay',.003,rz=-.0)
for y in(4.85,5.25):wl.box('#445360',12,.09,.10,0,y,.04,'clay',.02)
for sx in(-1,1):wl.tube('#7d8791',[(sx*2.62,5.6,.16),(sx*2.62,3.55,.16),(sx*2.62,3.35,.12)],.05).tube('#c06a2a',[(sx*2.80,5.6,.14),(sx*2.80,2.2,.14)],.03,'clay')
save('vt_wall',wl,floor=False,ao=.4)
f=M();ax(f,ST3,[(1.95,0),(1.98,.03),(1.98,.10),(1.94,.14),(1.74,.14),(1.70,.11),(1.605,.06),(1.60,.03),(1.60,-.20),(1.475,-.21),(1.47,-.36),(1.36,-.37),(1.35,-.80),(1.95,-.80),(1.95,0)],'metal',128)
for i in range(28):a=(i+.5)*2*PI/28;nut(f,math.cos(a)*1.85,math.sin(a)*1.85,.14,.038)
for y in(-.78,.78):f.box('#59646e',.34,.62,.30,-2.02,y,.17,'metal',.03)
for i in range(12):
    a=(i+.5)*PI/6;c_,q_=math.cos(a),math.sin(a);f.box('#59646e',.17,.30,.27,c_*1.845,q_*1.845,.255,'metal',.028,rz=a).box('#c79b3b',.05,.24,.285,c_*1.745,q_*1.745,.262,'metal',.010,rz=a)
save('vt_frame',f,floor=False,ao=.3)
# 비밀번호 기계가 붙은 벽 등
l=M();l.box('#37434d',.26,.42,.10,0,0,.05,'clay',.02)
for y in(-.13,.13):ax(l,'#8b96a1',[(.075,0),(.10,0),(.10,.07),(.075,.07)],'metal',24,0,y,.10)
for t in(-.05,.05):l.tube('#8b96a1',[(t,.24,.10),(t,.22,.21),(t,-.22,.21),(t,-.24,.10)],.008)
save('vt_lamp',l,floor=False)
# 창고 방(폭 8, 깊이 12, 높이 4.6)
r=M();r.box('#8d9196',11,.10,12,0,-.05,-6,'fabric',.0)
for i in range(1,6):r.box('#7a7f85',11,.006,.02,0,.001,-i*2,'clay',0)
for x in(-1.9,1.9):r.box('#f2c230',.09,.008,11.4,x,.003,-6,'clay',0)
for sx in(-1,1):
    r.box('#5d6d79',.10,4.6,12,sx*5.45,2.3,-6,'clay',0)
    for i in range(24):r.box('#6b7c89',.08,4.6,.24,sx*5.38,2.3,-.25-i*.5,'clay',.02)
    r.box('#37434d',.16,.36,12,sx*5.34,.18,-6,'clay',.02).box('#f2c230',.17,.07,12,sx*5.34,.42,-6,'clay',.01)
    for i in range(5):r.box('#48555f',.20,4.6,.26,sx*5.30,2.3,-.5-i*2.75,'clay',.03)
r.box('#5d6d79',11,4.6,.10,0,2.3,-12.05,'clay',0)
for i in range(22):r.box('#6b7c89',.26,4.6,.08,-5.25+i*.5,2.3,-11.98,'clay',.02)
r.box('#3f4b55',11.1,.10,12.2,0,4.65,-6,'clay',0)
for i in range(5):z=-.5-i*2.75;r.box('#c4602a',11,.24,.16,0,4.42,z,'clay',.02).box('#a94f20',11,.03,.30,0,4.30,z,'clay',.008).box('#a94f20',11,.03,.30,0,4.54,z,'clay',.008)
r.tube('#9aa5af',[(-4.6,4.25,0),(-4.6,4.25,-12)],.12).tube('#9aa5af',[(4.7,4.32,0),(4.7,4.32,-12)],.07)
save('vt_room',r,floor=False,ao=.7)
# 선반 한 칸(폭 2.5, 두 자리 x 세 층)
k=M()
for sx in(-1,1):
    for z in(-.46,.46):
        k.box('#2f66b0',.09,3.62,.09,sx*1.27,1.81,z,'clay',.010).box('#24528f',.18,.03,.18,sx*1.27,.015,z,'metal',.006)
        for i in range(17):k.box('#1b3f70',.030,.075,.006,sx*1.27,.25+i*.2,z+(.047 if z>0 else -.047),'clay',.002)
    for i in range(4):a=(-1)**i;k.tube('#2f66b0',[(sx*1.27,.35+i*.8,-.44*a),(sx*1.27,1.12+i*.8,.44*a)],.016,'clay',6)
for y in(.16,1.40,2.64):
    for z in(-.46,.46):k.box('#e8772a',2.46,.12,.055,0,y,z,'clay',.012);[k.box('#c05f1e',.05,.17,.075,sx*1.215,y,z,'clay',.008) for sx in(-1,1)]
    for i in range(11):k.box('#c39055' if i%2 else '#b98348',.205,.028,.96,-1.09+i*.218,y+.074,0,'woodx',.005,jit=.001)
save('vt_rack',k,ao=.5)
p=M()
for i in range(7):p.box(W1[i%4],.235,.032,1.10,-.78+i*.26,.145,0,'woodx',.005,jit=.0015)
for z in(-.5,0,.5):p.box(W1[(int(z*2)+1)%4],1.8,.085,.10,0,.085,z,'woodx',.006).box(W1[2],1.8,.028,.11,0,.022,z,'woodx',.004)
save('vt_pallet',p)
c=M();rg=random.Random(7)
for i in range(6):c.box(['#dfe8c8','#cfe0b4','#e6eed4'][i%3],.262+rg.uniform(-.003,.003),.0125,.122+rg.uniform(-.002,.002),rg.uniform(-.0015,.0015),.0075+i*.0133,rg.uniform(-.0015,.0015),'fabric',.0012,ry=rg.uniform(-.012,.012),seg=1)
c.box('#6fa05a',.246,.0015,.108,0,.0808,0,'clay',0).box('#eaf2da',.226,.0015,.090,0,.0815,0,'clay',0).box('#e2563a',.052,.0835,.1255,0,.0415,0,'clay',.001).lathe('#6fa05a',[(0,0),(.026,0),(.026,.0015),(0,.0015)],-.075,.0822,0,'clay',18).lathe('#6fa05a',[(0,0),(.026,0),(.026,.0015),(0,.0015)],.075,.0822,0,'clay',18);save('vt_cash',c,ao=.05)
g=M();g.box('#f0bf3c',.34,.105,.145,0,.0525,0,'metal',.014,taper=.80).box('#d79f22',.17,.004,.055,0,.1045,0,'metal',.003);save('vt_gold',g,ao=.08)
# 지게차
t=M();t.box('#f0a91e',.92,.44,1.05,0,.52,-.12,'clay',.06).box('#d98f12',.94,.16,1.10,0,.30,-.10,'clay',.03).box('#33383f',.86,.52,.34,0,.58,-.70,'iron',.08).box('#23272c',.46,.10,.42,0,.80,-.20,'fabric',.03).box('#23272c',.46,.46,.10,0,1.03,-.42,'fabric',.04,rx=-.12)
for sx in(-1,1):
    for z in(-.62,.42):t.tube('#33383f',[(sx*.41,.72,z),(sx*.39,1.92,z*.82)],.030,'iron')
    for z,R_ in((.34,.27),(-.62,.22)):t.lathe('#23262b',[(0,-.09),(R_*.62,-.10),(R_*.93,-.095),(R_,-.06),(R_,.06),(R_*.93,.095),(R_*.62,.10),(0,.09)],sx*.47,R_,z,'fabric',34,rz=PI/2);t.lathe('#e6e9ec',[(0,0),(R_*.52,0),(R_*.46,.02),(0,.03)],sx*(.565),R_,z,'metal',24,rz=-sx*PI/2)
    t.box('#4b535c',.09,1.95,.11,sx*.27,1.08,.60,'iron',.012).box('#23272c',.10,.045,.95,sx*.20,.10,1.16,'iron',.01).box('#23272c',.10,.62,.045,sx*.20,.40,.70,'iron',.01)
for z in(-.5,-.3,-.1,.1,.3):t.box('#33383f',.80,.035,.045,0,1.93,z,'iron',.01)
for y in(.30,.62,1.98):t.box('#4b535c',.62,.09,.07,0,y,.66,'iron',.012)
t.tube('#33383f',[(0,.72,.34),(0,1.02,.14)],.022,'iron').lathe('#23272c',[(.125,-.012),(.14,0),(.125,.012),(.11,0),(.125,-.012)],0,1.03,.13,'iron',30,rx=-.6);ax(t,'#fff0b8',[(0,0),(.05,0),(.05,.03),(0,.045)],'gloss',18,-.33,.66,.405);ax(t,'#fff0b8',[(0,0),(.05,0),(.05,.03),(0,.045)],'gloss',18,.33,.66,.405);save('vt_lift',t)
# 가게 구석에 놓는 작은 금고(같은 둥근 문)
def minisafe(m,y=0):
    m.box('#4a5a66',.74,.70,.46,0,y+.36,-.02,'clay',.045).box('#37434d',.78,.05,.50,0,y+.03,-.02,'clay',.015);q=vdoor(48,0);w2=M();ax(w2,'#c79b3b',[(0,0),(.17,0),(.15,.30),(0,.34)],'metal',20)
    for i in range(5):a=i*2*PI/5+PI/2;w2.tube('#e3b84e',[(0,0,.27),(math.cos(a)*.62,math.sin(a)*.62,.29)],.045,n=8).ball('#e3b84e',.09,math.cos(a)*.62,math.sin(a)*.62,.29,'metal',sub=2)
    mg(m,q,.195,0,y+.37,.23);mg(m,w2,.195,0,y+.37,.265);return m
save('safe',minisafe(M()),floor=False,ao=.12);g=cart(M());minisafe(g,.485);save('st_deco0',g)
# ── 파일로
B=[];J={};off=0
def add(a):
    global off
    b=a.tobytes();b+=b'\0'*(-len(b)%4);B.append(b);o=off;off+=len(b);return o
for part,fn in((0,'bl'),(1,'vt')):
  B=[];J={};off=0
  for n,(p,nn,c,k,t) in OUT.items():
    if n.startswith('vt_')!=bool(part):continue
    ln=np.linalg.norm(nn,axis=1,keepdims=True);nn=nn/np.maximum(ln,1e-6)
    J[n]=dict(v=len(p),c=t.size,p=add(p.astype('<f4')),n=add(np.round(nn*127).astype('i1')),q=add(np.clip(np.round(c*255),0,255).astype('u1')),k=add(k.astype('u1')),i=add(t.astype('<u2')))
    assert len(p)<65536,n
  open(f'dist/a/{fn}.bin','wb').write(b''.join(B));json.dump(J,open(f'src/{fn}.json','w'));print(fn,'bytes',off)
