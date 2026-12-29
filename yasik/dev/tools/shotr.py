import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8124','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2]
JS="""()=>{const r=window.requestAnimationFrame;window.__raf=r;let q=[];window.requestAnimationFrame=f=>{q.push(f);return q.length};window.__step=(n,dt)=>{for(let i=0;i<n;i++){window.__now=(window.__now||performance.now())+dt*1000;const a=q;q=[];a.forEach(f=>f(window.__now))}}}"""
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=float(sys.argv[3]) if len(sys.argv)>3 else 1).new_page()
  g.on('console',lambda m:None if 'GL Driver' in m.text else print('LOG',m.text[:300]));g.on('pageerror',lambda e:print('ERR',e))
  g.add_init_script('('+JS+')()');t=time.time();g.goto('http://localhost:8124/');g.wait_for_function('window.__g',timeout=90000,polling=200);print('load',round(time.time()-t,1))
  def st(n=1,dt=.033): g.evaluate('([n,d])=>__step(n,d)',[n,dt])
  def shot(n): g.wait_for_timeout(500);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png');print(n)
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate('''()=>{const s=__g.st,S=__g.S;s.money=400000;S.expand(s);s.money=90000;s.menu.push('fish:custard');const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(S.HOT[t]?{c:[]}:{}),...o};for(const k of['3,3','4,3','5,3'])delete s.tiles[k];set('3,2','pourer');set('2,3','filler',{d:0});set('3,3','mold');set('4,3','picker');set('5,3','mold');set('5,2','pourer');set('6,3','filler',{d:0});set('4,4','belt',{d:2});set('4,5','warmer');set('5,5','packer');set('8,3','robo');set('3,5','freezer',{c:['bean','bean','custard','custard','custard','bean','bean']});s.up={shoes:3};const p=s.players.h;p.x=7.5;p.y=4.4}''')
  st(20);shot('prep');g.click('#shop');st(3);shot('shop');g.click('[data-pv=robo] img');st(3);shot('pv');g.click('#pn');st(2);g.click('#n');st(2)
  g.evaluate("()=>{const s=__g.st;s.day=6;__g.S.setReady(s,'h')}");st(3);g.wait_for_timeout(1700);
  g.evaluate("()=>{const s=__g.st;for(let i=0;i<1000;i++)__g.S.step(s,1/30);let n=0;while(n++<900&&!Object.values(s.tiles).some(t=>t.b&&t.b.hold&&t.b.mv))__g.S.step(s,1/30);s.players.h.hold={k:'bag',c:['fish:bean','fish:custard','fish:custard'],by:{}};s.tiles['4,6'].i={k:'fish',f:'custard'};s.tiles['6,6'].i={k:'fish',f:'bean'}}");st(6);shot('play')
finally:s.kill()
