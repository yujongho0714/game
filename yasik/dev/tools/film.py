# 자동화 영상: 실제 게임을 시계를 멈춰 가며 한 장씩 찍음. 사람 조작도 화면을 톡 누르는 진짜 입력
import subprocess,time,sys,json,os,shutil
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8127','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
FPS=20;SEC=float(sys.argv[1]);O='/tmp/film';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
W,H=960,540;log=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.0).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto('http://localhost:8127/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,dt=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,dt])
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate('''()=>{const s=__g.st,S=__g.S;s.money=36000;s.menu.push('fish:custard');const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(t==='warmer'?{c:[]}:{}),...o};for(const k of['3,3','4,3','5,3'])delete s.tiles[k];set('3,2','pourer');set('2,3','filler');set('3,3','mold');set('4,3','picker');set('5,3','mold');set('5,2','pourer');set('6,3','filler');set('4,4','belt',{d:2});set('4,5','warmer');set('5,5','packer');s.day=4;s.cards={custard:1};s.up={shoes:2,regular:1};const p=s.players.h;p.x=6.5;p.y=4.5;__g.pos.x=6.5;__g.pos.y=4.5;
    window.__log=[];let q=0;const E=S.step;window.__pump=f=>{for(const e of s.ev)if(e.n>q){q=e.n;__log.push([f,e.k,e.auto?1:0])}};
    window.__next=()=>{const T=s.tiles,k=Object.keys(T).find(k=>T[k].t==='packer'),p=s.players.h,h=p.hold,eq=(a,b)=>[...a].sort().join()===[...b].sort().join(),slot=n=>Object.keys(T).find(t=>T[t].slot===n);if(h&&h.k==='bag'){const c=s.cust.find(c=>c.st==='wait'&&eq(c.o,h.c));return c?slot(c.slot):null}if(T[k].i&&T[k].p>=1)return k;return null}}''')
  st(12,.05);f=0;tap=0
  def snap():
    global f
    st(1);g.evaluate('f=>__pump(f)',f);g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90);f+=1
  for _ in range(int(FPS*2.6)):snap()
  g.evaluate("()=>{const c=document.querySelector('.rdy .btn');c.click()}")
  while f<FPS*SEC:
    if f>=tap:
      k=g.evaluate('()=>__next()')
      if k:
        x,y=g.evaluate('k=>__g.W.tileXY(k,.5)',k);g.mouse.click(x,y);tap=f+int(FPS*2.1)
    snap()
    if f%120==0:print(f,g.evaluate("[__g.st.phase,__g.st.rev,__g.st.served,__g.st.time|0]+''"),flush=True)
  json.dump(g.evaluate('__log'),open('/tmp/film_log.json','w'))
finally:s.kill()
