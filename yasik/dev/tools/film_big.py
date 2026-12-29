# 자동화 영상: 실제 게임을 시계를 멈춰 가며 한 장씩 찍음. 사람 조작도 화면을 톡 누르는 진짜 입력
import subprocess,time,sys,json,os,shutil
from playwright.sync_api import sync_playwright as P
PART=int(sys.argv[2])
s=subprocess.Popen(['python3','-m','http.server',str(8131+PART),'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
FPS=20;SEC=float(sys.argv[1]);PART=int(sys.argv[2]);O=f'/tmp/filmb{PART}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
W,H=960,540;log=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.0).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto('http://localhost:'+str(8131+PART)+'/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,dt=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,dt])
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate('()=>{'+open('tools/bigshop.js').read()+'}');g.evaluate("""()=>{const s=__g.st;__big(__g.S,s);s.money=250000;s.seed=100;s.up={shoes:2,regular:1};const p=s.players.h;p.x=__g.pos.x=7.5;p.y=__g.pos.y=4.5;p.dx=__g.pos.dx=0;p.dy=__g.pos.dy=-1;let q=0;window.__log=[];window.__pump=f=>{for(const e of s.ev)if(e.n>q){q=e.n;__log.push([f,e.k,e.auto||e.bot?1:0])}};window.__next=()=>null;const P=[[7.5,4.5,130],[7.5,8.4,0],[1.5,8.4,0],[1.5,1.5,50],[7.5,1.5,60],[13.5,1.5,30],[13.5,8.4,0],[7.5,8.4,0],[7.5,4.5,999]];let i=0,w=0;window.__walk=()=>{const p=__g.pos,t=P[i],dx=t[0]-p.x,dy=t[1]-p.y,d=Math.hypot(dx,dy);if(d>.13){p.x+=dx/d*.125;p.y+=dy/d*.125;p.dx=dx/d;p.dy=dy/d}else if(++w>t[2]){i++;w=0}}}""")
  st(12,.05);f=0;tap=0
  def snap():
    global f
    on=(f<FPS*SEC/2)==(PART==0)
    if PART and f==0:g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=()=>{}}')
    if PART and on and not hasattr(snap,'d'):snap.d=1;g.evaluate('()=>{const R=__g.W.R;R.render=R.__r}')
    st(1);g.evaluate('f=>__pump(f)',f)
    if on:g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90)
    f+=1
  for _ in range(int(FPS*2.6)):snap()
  g.evaluate("()=>{const c=document.querySelector('.rdy .btn');c.click()}")
  while f<FPS*SEC*(1 if PART else .5):
    g.evaluate('()=>__walk()')
    if f>=tap:
      k=g.evaluate('()=>__next()')
      if k:
        x,y=g.evaluate('k=>__g.W.tileXY(k,.5)',k);g.mouse.click(x,y);tap=f+int(FPS*2.1)
    snap()
    if f%120==0:print(f,g.evaluate("[__g.st.phase,__g.st.rev,__g.st.served,__g.st.time|0]+''"),flush=True)
  json.dump(g.evaluate('__log'),open(f'/tmp/filmb{PART}.json','w'))
finally:s.kill()
