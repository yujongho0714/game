# 패스트푸드점 시안(블렌더 장면): python3 tools/mock_ff.py 파일.png
import sys,os,json,math
D_=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1];sys.argv=['x']
exec(open(D_+'/food3.py',encoding='utf8').read().split("F1.clear()")[0].replace("av=sys.argv","av=['x']"))
A={}
for f in('bl','fd','fd2','fd3'):
    b=open(f'dist/a/{f}.bin','rb').read()
    for n,d in json.load(open(f'src/{f}.json')).items():
        v=d['v'];g=lambda k,t,c:np.frombuffer(b,t,c,d[k]);A[n]=(g('p','<f4',v*3).reshape(-1,3),g('n','i1',v*3).reshape(-1,3)/127.,g('q','u1',v*3).reshape(-1,3)/255.,g('k','u1',v),g('i','<u2',d['c']).reshape(-1,3))
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
sc=bpy.context.scene;lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def mat(n,r,e=0,m=0):
    t=bpy.data.materials.new(n);t.use_nodes=True;nt=t.node_tree;bs=nt.nodes['Principled BSDF'];at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='c';nt.links.new(at.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=r;bs.inputs['Metallic'].default_value=m
    if e:nt.links.new(at.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=e
    return t
MA,MG,MM,ME=mat('a',.65),mat('g',.22),mat('m',.35,0,.6),mat('e',.5,2.2)
def add(d,x=0,y=0,z=0,ry=0,k=1,glow=0):
    p,n,c,kd,t=d;t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];me=bpy.data.meshes.new('o');C,S=math.cos(ry),math.sin(ry);q=np.asarray(p)*k;P=np.stack([q[:,0]*C+q[:,2]*S+x,q[:,1]+y,-q[:,0]*S+q[:,2]*C+z],1);P=np.stack([P[:,0],-P[:,2],P[:,1]],1);me.from_pydata(P.tolist(),[],t.tolist());me.update()
    ca=me.color_attributes.new('c','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.concatenate([lin(np.asarray(c)),np.ones((len(c),1))],1).ravel().astype('f'))
    for m in((ME,)*3 if glow else(MA,MG,MM)):me.materials.append(m)
    kt=np.asarray(kd)[t[:,0]] if len(me.polygons)==len(t) else np.zeros(len(me.polygons));me.polygons.foreach_set('material_index',np.where(kt==7,1,np.where(kt==4,2,0)).astype('i4'));me.polygons.foreach_set('use_smooth',np.zeros(len(me.polygons),bool) if glow else np.ones(len(me.polygons),bool))
    try:
        N=np.asarray(n);N=np.stack([N[:,0]*C+N[:,2]*S,-(-N[:,0]*S+N[:,2]*C),N[:,1]],1);me.normals_split_custom_set_from_vertices(N.tolist())
    except Exception:pass
    ob=bpy.data.objects.new('o',me);sc.collection.objects.link(ob)
def put(n,*a,**k):add(A[n],*a,**k)
def mk(f,glow=0,ao=0):m=M();f(m);add(m.done(ao=ao,floor=False),glow=glow)
RED,YEL,CR,DK='#d8342a','#ffc628','#fff3dd','#3a2320'
X0,X1,ZB,ZC,Z1=-8.6,8.6,-6.6,-1.6,6.2
def base(m):
    # 바깥: 아스팔트, 인도, 차선
    m.box('#4a4e5a',46,.05,40,0,-.06,0,'clay',0);m.box('#b9b2a6',19.6,.08,17,0,-.02,1.2,'clay',.03)
    for i in range(9):m.box('#ffe9a8',.14,.02,1.1,11.9,-.02,-9+i*2.4,'clay',.01)
    # 주방 바닥(회색 타일)과 홀 바닥(빨강 크림)
    for i in range(17):
        for j in range(5):m.box(('#c9ced6','#b8bec8')[(i+j)%2],1.0,.05,1.0,-8+i,.02,ZB+.6+j,'gloss',.012)
        for j in range(8):m.box(('#f6e6c8','#e9c9a0')[(i+j)%2] if not(6<=i<=10) else(RED if (i+j)%2 else '#f6e6c8'),1.0,.05,1.0,-8+i,.02,ZC+.4+j,'gloss',.012)
    # 벽
    m.box('#8a2a22',17.6,3.4,.2,0,1.7,ZB-.1,'clay',.03);m.box('#f4efe6',17.4,1.5,.06,0,.95,ZB+.03,'gloss',.01)
    for o in(-1,1):
        m.box(CR,.2,1.05,7.9,o*8.7,.52,ZC+3.9,'clay',.03).box(RED,.24,.36,7.9,o*8.7,.40,ZC+3.9,'clay',.03);m.box('#8a2a22',.2,1.6 if o<0 else 1.0,5,o*8.7,.8 if o<0 else .5,ZB+2.5,'clay',.03)
    m.box(CR,6.2,.5,.2,-5.6,.25,Z1+.25,'clay',.03).box(CR,6.2,.5,.2,5.6,.25,Z1+.25,'clay',.03).box(RED,6.2,.14,.24,-5.6,.28,Z1+.25,'clay',.03).box(RED,6.2,.14,.24,5.6,.28,Z1+.25,'clay',.03);m.box(DK,2.6,.03,1.5,0,.05,Z1-.4,'fabric',.01)
    for o in(-1,1):m.box('#c3c9d2',.10,2.1,.10,o*2.45,1.05,Z1+.25,'metal',.02)
    # 앞 카운터: 빨강 몸통, 노란 띠, 계산대 4개
    m.box(RED,13.4,.92,.95,-1.2,.46,ZC,'gloss',.05).box(YEL,13.42,.12,.97,-1.2,.70,ZC,'gloss',.02).box('#fbf8f2',13.6,.08,1.1,-1.2,.95,ZC,'gloss',.03)
    for i in range(4):
        x=-6.2+i*3.2;m.box('#2b2f38',.62,.42,.08,x,1.28,ZC-.05,'gloss',.03,rx=-.25).box('#5fc8f0',.52,.32,.02,x,1.285,ZC-.005,'gloss',.005,rx=-.25).box('#2b2f38',.2,.14,.2,x,1.04,ZC-.1,'clay',.02).box(YEL,.9,.02,.55,x+.95,1.0,ZC+.1,'gloss',.01)
    # 완성 음식 받는 선반(미끄럼대)
    for y in(1.0,1.42):m.box('#d3d8df',9.6,.04,.7,-1.2,y,-3.3,'metal',.01,rx=.22)
    for i in range(6):m.box('#aab2bf',.05,1.6,.7,-5.95+i*1.9,.8,-3.35,'metal',.01)
    # 키오스크 3대
    for i in range(3):
        x=-7.3;z=.4+i*1.35;m.box('#f4f1ea',.42,.10,.62,x,.09,z,'clay',.03).box('#f4f1ea',.20,1.75,.60,x-.05,.95,z,'clay',.05).box('#2b2f38',.05,1.15,.50,x+.07,1.22,z,'gloss',.02);m.box(YEL,.22,.12,.62,x-.05,1.88,z,'gloss',.03)
    # 붙박이 의자와 탁자
    for z in(1.0,3.4):
        for x in(3.2,6.4):
            for o in(-1,1):m.box(RED,.72,.42,1.5,x+o*1.02,.24,z,'gloss',.09).box('#b8281f',.20,.95,1.5,x+o*1.36,.55,z,'gloss',.08).box(YEL,.22,.07,1.52,x+o*1.36,1.02,z,'gloss',.03)
            m.box('#fbf8f2',1.05,.07,1.35,x,.80,z,'gloss',.03).box('#8d96a3',.14,.76,.14,x,.4,z,'metal',.03)
    for x in(-3.8,-1.9 if 0 else -4.9):pass
    for x,z in((-4.4,1.6),(-4.4,4.0),(-1.0+.0,9)):
        if z<8:
            m.lathe('#fbf8f2',[(0,.76),(.62,.76),(.64,.80),(.60,.83),(0,.83)],x,0,z,'gloss',40).lathe('#8d96a3',[(0,0),(.34,0),(.34,.04),(.07,.07),(.06,.76),(0,.76)],x,0,z,'metal',24)
            for i in range(4):a=i*PI/2+.785;m.lathe((RED,YEL)[i%2],[(0,.42),(.24,.42),(.27,.46),(.25,.52),(0,.53)],x+math.cos(a)*1.02,0,z+math.sin(a)*1.02,'gloss',26).lathe('#8d96a3',[(0,0),(.2,0),(.2,.03),(.045,.05),(.045,.42),(0,.42)],x+math.cos(a)*1.02,0,z+math.sin(a)*1.02,'metal',18)
    # 쟁반 반납대
    m.box('#7a4a28',1.5,1.2,.7,-7.4,.6,5.6,'woodx',.04);
    for o in(-1,1):m.box('#2b2320',.46,.30,.04,-7.4+o*.36,.80,5.96,'clay',.02)
    # 드라이브스루 창
    m.box('#f4efe6',.3,2.3,2.4,8.72,1.15,-3.2,'clay',.05).box('#26385a',.34,1.0,1.5,8.74,1.45,-3.2,'gloss',.02).box(RED,1.3,.14,2.6,9.2,2.35,-3.2,'clay',.05,rz=-.12).box('#d3d8df',.7,.06,1.4,9.0,.92,-3.2,'metal',.01)
    # 드라이브스루 메뉴 간판
    m.box('#3a3f4a',.16,1.5,.16,10.3,.75,1.9,'clay',.03).box(RED,.24,1.3,2.0,10.3,2.0,1.9,'gloss',.06)
mk(base)
# 큰 메뉴 전광판(카운터 위, 손님 쪽을 봄)
def bd(m):
    m.box('#2b1a18',13.4,1.75,.16,-1.2,3.05,-6.35,'gloss',.05,rx=-.30)
mk(bd)
def pn(m):
    for i,c in enumerate(('#ffb52e','#ff6a3c','#ffd76a','#ff8a4a')):m.box(c,3.05,1.42,.06,-6.0+i*3.2,3.07,-6.25,'clay',.01,rx=-.30)
mk(pn,1)
for i,(a,b,c) in enumerate((('burger','fries','cola'),('chicken','cola','fries'),('burger','softcone','cola'),('shrimp','fries','cola'))):
    for j,(n,k) in enumerate(((a,2.9),(b,2.3),(c,2.2))):
        p=A[n][0];h=(p[:,1].max()+p[:,1].min())/2;put(n,-6.95+i*3.2+(0,1.12,1.95)[j],3.04-h*k*.92,-5.90,.25,k)
def gl(m):
    for i in range(3):m.box(('#ffd76a','#ff8a4a','#8fe0a0')[i],.02,.9,.40,-7.20,1.25,.4+i*1.35,'clay',.005)
    m.box('#ffe9a8',.03,1.1,1.8,10.16,2.0,1.9,'clay',.01);m.box('#ffe9b0',9.2,.05,.10,-1.2,1.75,-3.55,'clay',.01)
mk(gl,1)
# 주방: 두 줄 작업대(하얀 빈 조리대 없이 할 일마다 자리)
for i,n in enumerate(('kb_grill','kb_grill','kb_board','kb_fry','kb_fry','kb_fry','kb_drink','kb_drink')):put(n,-6.6+i*1.42,0,-5.0,0,1.28)
for x,n,k in((-6.6,'burger',.9),(-5.18,'burger',.9),(-2.34+.0,'fries',1.0),(-.92,'chicken',1.0),(.5,'shrimp',1.0)):put(n,x-.0,.70,-4.95,0,k)
for i,n in enumerate(('burger','burger','burger','fries','fries','chicken','chicken','shrimp')):put(n,-5.45+i*1.18,1.05+.42*(i%2),-3.15,.3,1.0)
for i in range(2):put('kb_steam',5.0+i*1.42,0,-5.0,0,1.28)
put('kb_tray',6.9,0,-2.0,0,1.2)
for x,z,L in((3.2,1.0,('burger','fries','cola')),(6.4,3.4,('chicken','cola')),(-4.4,1.6,('burger','cola')),(3.2,3.4,('softcone',))):
    for i,n in enumerate(L):put('tray',x,.84,z,0,1.5) if i==0 else None;put(n,x-.28+i*.28,.87,z+(.1 if i%2 else -.05),.3,.95)
for i in range(4):put(('burger','fries','cola','chicken')[i],-5.25+i*3.2,1.02,ZC+.1,.2,.95)
for x,z in((-8.0,-.9),(8.0,5.6),(-2.7,5.7),(2.7,5.7)):put('d_pot',x,0,z,0,1.5)
put('cab',11.4,0,-3.4,-PI/2,1.0)
# 빛과 카메라
def ar(e,s,l,t,c=(1,.93,.82)):
    q=bpy.data.lights.new('l','AREA');q.energy=e;q.size=s;q.color=c;o=bpy.data.objects.new('l',q);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
ar(1500,7,(-5,-9,13),(0,0,0));ar(700,5,(3,3,8),(0,3,0));ar(260,5,(14,6,7),(9,2,0),(.6,.75,1))
w=bpy.data.worlds.new('w');w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.13,.26,1);w.node_tree.nodes['Background'].inputs[1].default_value=.9;sc.world=w
cam=bpy.data.cameras.new('c');cam.angle=math.radians(46);co=bpy.data.objects.new('c',cam);co.location=(1.4,-17.2,17.6);co.rotation_euler=(Vector((1.4,.1,.2))-co.location).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(co);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('SPP','40'));sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.view_settings.view_transform='Standard';sc.render.resolution_x=int(os.environ.get('PX','960'));sc.render.resolution_y=sc.render.resolution_x*9//16;sc.render.filepath=out
try:bpy.ops.render.render(write_still=True)
except Exception:sc.cycles.use_denoising=False;bpy.ops.render.render(write_still=True)
