# 자동화 영상: 실제 게임을 시계를 멈춰 가며 한 장씩 찍음. 사람 조작도 화면을 톡 누르는 진짜 입력
import subprocess,time,sys,json,os,shutil
from playwright.sync_api import sync_playwright as P
PART=int(sys.argv[2])
s=subprocess.Popen(['python3','-m','http.server',str(8131+PART),'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
FPS=20;SEC=float(sys.argv[1]);PART=int(sys.argv[2]);O=f'/tmp/filmt{PART}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
W,H=960,540;log=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.0).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto('http://localhost:'+str(8131+PART)+'/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,dt=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,dt])
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate("""()=>{const s=__g.st,S=__g.S;s.day=3;S.setReady(s,'h');for(let i=0;i<30;i++)S.step(s,1/30);s.spawnT=99;s.cust=[{id:90,slot:1,o:['fish:bean','fish:bean'],p:58,pm:60,st:'wait',t:0,v:7}];s.tiles['0,4'].i={k:'bag',c:['fish:bean','fish:bean','fish:bean']};const p=s.players.h;p.hold={k:'bag',c:[]};p.x=1.5;p.y=4.5;p.dx=-1;p.dy=0;__g.pos.x=1.5;__g.pos.y=4.5;__g.pos.dx=-1;__g.pos.dy=0;let q=s.evn||0;window.__log=[];window.__pump=f=>{for(const e of s.ev)if(e.n>q){q=e.n;__log.push([f,e.k,0])}}}""")
  st(12,.05);f=0;tap=0
  def snap():
    global f
    on=True
    if PART and f==0:g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=()=>{}}')
    if PART and on and not hasattr(snap,'d'):snap.d=1;g.evaluate('()=>{const R=__g.W.R;R.render=R.__r}')
    st(1);g.evaluate('f=>__pump(f)',f)
    if on:g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90)
    f+=1
  for i in range(int(FPS*SEC)):
    if i in(30,56):
      b=g.locator('#bGrab').bounding_box();g.mouse.move(b['x']+40,b['y']+40);g.mouse.down();snap();g.mouse.up()
    snap()
  json.dump(g.evaluate('__log'),open(f'/tmp/filmt{PART}.json','w'))
finally:s.kill()
