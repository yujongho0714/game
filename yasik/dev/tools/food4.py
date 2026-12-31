# 테이블 세트 시안 → dist/a/fd4.bin 은 아직 안 만듦. python3 tools/food4.py 파일.png
import sys,os
D_=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
S=open(D_+'/mock_ff.py',encoding='utf8').read();sys.argv=['x',out]
exec(S.split("RED,YEL,CR,DK=")[0].replace("out=sys.argv[1];sys.argv=['x']","sys.argv=['x']"))
RED,YEL,CR='#d8342a','#ffc628','#fff3dd'
def leg(m,x,z,h,c='#8d96a3',r=.3,kind='metal'):m.lathe(c,[(0,0),(r,0),(r,.04),(.06,.07),(.05,h),(0,h)],x,0,z,kind,26)
def stool(m,x,z,c,h=.46,r=.24):leg(m,x,z,h-.06,r=r*.8);m.lathe(c,[(0,h-.06),(r*.9,h-.06),(r,h-.02),(r*.94,h+.04),(0,h+.05)],x,0,z,'gloss',28)
def chair(m,x,z,ry,c='#a8743f',s='#e8d3a4'):
    C,Q=math.cos(ry),math.sin(ry);P=lambda a,b:(x+a*C+b*Q,z-a*Q+b*C)
    for a in(-.19,.19):
        for b in(-.17,.17):q=P(a,b);m.box(c,.05,.44,.05,q[0],.22,q[1],'woody',.01,ry=ry)
        q=P(a,-.19);m.box(c,.05,.52,.05,q[0],.70,q[1],'woody',.01,ry=ry)
    q=P(0,0);m.box(s,.46,.07,.42,q[0],.46,q[1],'fabric',.025,ry=ry)
    for y in(.68,.86):q=P(0,-.19);m.box(c,.40,.09,.035,q[0],y,q[1],'woodx',.012,ry=ry)
def booth(m):
    for o in(-1,1):m.box(RED,.62,.42,1.5,o*.95,.24,0,'gloss',.09).box('#b8281f',.2,.98,1.5,o*1.24,.55,0,'gloss',.08).box(YEL,.22,.07,1.52,o*1.24,1.05,0,'gloss',.03)
    m.box('#fbf8f2',1.0,.07,1.35,0,.80,0,'gloss',.03);leg(m,0,0,.77)
def round4(m):
    m.lathe('#fbf8f2',[(0,.76),(.62,.76),(.64,.80),(.60,.83),(0,.83)],0,0,0,'gloss',44);leg(m,0,0,.76)
    for i in range(4):a=i*PI/2+.785;stool(m,math.cos(a)*.98,math.sin(a)*.98,(RED,YEL)[i%2])
def wood2(m):m.box('#b9814a',1.0,.07,.80,0,.76,0,'woodx',.02);[m.box('#7d4d2c',.07,.74,.07,a*.42,.37,b*.32,'woody',.01) for a in(-1,1) for b in(-1,1)];chair(m,-.82,0,PI/2);chair(m,.82,0,-PI/2)
def bar(m):
    m.box('#5b3a26',2.5,.09,.55,0,1.05,-.25,'woodx',.03).box('#2f7d6b',2.4,1.0,.12,0,.5,-.42,'clay',.02)
    for i in range(3):stool(m,-.8+i*.8,.42,('#e9b44c','#d9654b','#4f9c8c')[i],.78,.22)
def sofa(m):
    for o,c in((-1,'#4f8c7c'),(1,'#d98a4e')):m.box(c,.75,.36,1.3,o*1.02,.24,0,'fabric',.10).box(c,.24,.80,1.3,o*1.36,.44,0,'fabric',.10);[m.box(c,.74,.52,.2,o*1.02,.32,b*.68,'fabric',.09) for b in(-1,1)];lump(m,(o*1.14,.52,-.28),(.09,.16,.17),('#fff0d0','#f0d8a4'),amp=.04,sub=3,kind='fabric')
    m.lathe('#b9814a',[(0,.42),(.42,.42),(.44,.45),(.41,.48),(0,.48)],0,0,0,'woody',40);leg(m,0,0,.42,'#5a3a24',.26,'woody')
def family(m):
    m.box('#f7f1e4',2.2,.07,.95,0,.77,0,'fabric',.03).box('#c8a24a',2.22,.03,.97,0,.735,0,'fabric',.01).box('#a8323a',.5,.008,.97,0,.81,0,'fabric',.003)
    for a in(-1,1):m.box('#5a371d',.10,.74,.6,a*.85,.37,0,'woody',.02);[chair(m,a*.55,b*.80,0 if b<0 else PI,'#5a371d','#a8323a') for b in(-1,1)]
def baby(m):
    wood2(m);x,z=0,.86
    for a in(-1,1):
        for b in(-1,1):m.box('#f4f1ea',.05,.80,.05,x+a*.20,.40,z+b*.18,'clay',.012,rz=-a*.08)
    m.box(YEL,.38,.08,.34,x,.72,z,'gloss',.03).box(YEL,.38,.38,.06,x,.94,z+.17,'gloss',.03).box('#8fd0f0',.46,.04,.24,x,.92,z-.18,'gloss',.02)
def parasol(m):
    m.lathe('#f4f1ea',[(0,.72),(.58,.72),(.60,.75),(.57,.78),(0,.78)],0,0,0,'gloss',40);leg(m,0,0,.72);m.lathe('#e8ebef',[(0,.78),(.028,.78),(.028,2.1),(0,2.1)],0,0,0,'metal',12)
    n=10
    for i in range(n):
        A0=np.linspace(i/n,(i+1)/n,6)*2*PI;R=np.linspace(0,1.12,7);a,r=np.meshgrid(A0,R);m.grid((RED,'#fff6e2')[i%2],np.cos(a)*r,2.14-.36*(r/1.12)**1.5,np.sin(a)*r,None,'fabric',flip=True);m.grid((RED,'#fff6e2')[i%2],np.cos(a)*r,2.13-.36*(r/1.12)**1.5,np.sin(a)*r,None,'fabric')
    for i in range(3):a=i*2.09+.5;stool(m,math.cos(a)*.95,math.sin(a)*.95,'#e0382a',.44)
L=[booth,round4,wood2,bar,sofa,family,baby,parasol]
F=[('burger','fries','cola'),('chicken','cola'),('cake','cafe'),('strawlatte','donut','bubbletea'),('waffle','cafe'),('steak','pasta','omurice'),('omurice','softcone'),('hotdog','cola')];HY=[.84,.83,.80,1.10,.49,.815,.80,.79]
def flo(m):m.box('#e6d2ac',60,.05,40,0,-.03,0,'clay',0)
mk(flo)
for i,f in enumerate(L):
    x=-5.4+(i%4)*3.6;z=-1.7+(i//4)*3.5;m=M();f(m);add(m.done(ao=.35,floor=True,strength=.5),x,0,z)
    for j,n in enumerate(F[i]):N=len(F[i]);put(n,x+(j-(N-1)/2)*(.62 if f in(bar,family) else .33),HY[i]-A[n][0][:,1].min()*1.05,z+(-.22 if f is bar else .12*(j%2)-(.06)),.3,1.05)
def ar(e,s,l,t,c=(1,.95,.87)):
    q=bpy.data.lights.new('l','AREA');q.energy=e;q.size=s;q.color=c;o=bpy.data.objects.new('l',q);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
ar(900,6,(-5,-7,10),(0,0,0));ar(300,8,(8,4,8),(0,0,0))
w=bpy.data.worlds.new('w');w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1);w.node_tree.nodes['Background'].inputs[1].default_value=.45;sc.world=w
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=14.8;co=bpy.data.objects.new('c',cam);co.location=(0,-12,12.5);co.rotation_euler=(Vector((0,-.15,.5))-co.location).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(co);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('SPP','36'));sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.view_settings.view_transform='Standard';sc.render.resolution_x=1400;sc.render.resolution_y=760;sc.render.filepath=out
try:bpy.ops.render.render(write_still=True)
except Exception:sc.cycles.use_denoising=False;bpy.ops.render.render(write_still=True)
from PIL import Image,ImageDraw,ImageFont
im=Image.open(out).convert('RGB');d=ImageDraw.Draw(im);ft=ImageFont.truetype('/tmp/Jua2.ttf',27)
for i,t in enumerate(('붙박이 소파석','동그란 4인석','나무 2인석','창가 바 자리','푹신한 소파','가족 큰 식탁','아기 의자','파라솔 자리')):
    x=1400*(.5+(-5.4+(i%4)*3.6)/14.8);y=(368,742)[i//4];w=d.textlength(t,font=ft);d.rounded_rectangle((x-w/2-14,y-19,x+w/2+14,y+17),10,fill='#8a4a28');d.text((x,y-1),t,font=ft,fill='#fff3dd',anchor='mm')
im.save(out)
