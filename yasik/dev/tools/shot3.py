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
  st(3);shot('title');g.click('#so');st(2);g.click('.shop');st(4);shot('prep')
  g.evaluate("()=>{__g.st.money=400000}");st(3);g.click('#shop');st(3);shot('shop0')
  for i in(1,2,3):g.click(f'.stabs button:nth-child({i+1})');st(3);shot(f'shop{i}')
  g.click('#n');st(2)
  g.evaluate('''lv=>{const s=__g.st,S=__g.S;for(let i=0;i<lv;i++)S.expand(s);s.menu.push('fish:custard');const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(t==='warmer'?{c:[]}:{}),...o};delete s.tiles['3,3'];delete s.tiles['4,3'];delete s.tiles['5,3'];set('3,2','pourer');set('2,3','filler');set('3,3','mold');set('4,3','picker');set('5,3','mold');set('5,2','pourer');set('6,3','filler');set('4,4','belt',{d:2});set('4,5','warmer');set('5,5','packer');const p=s.players.h;p.x=7.5;p.y=4.4}''',int(sys.argv[4]) if len(sys.argv)>4 else 0)
  st(8);shot('auto_prep');g.evaluate("()=>{const s=__g.st;s.day=5;__g.S.setReady(s,'h')}");st(3);g.wait_for_timeout(1700)
  g.evaluate("()=>{for(let i=0;i<900;i++)__g.S.step(__g.st,1/30)}");st(12);shot('auto')
  g.evaluate("()=>{const s=__g.st;s.lost=9;s.rev=18800;s.served=14;s.bestCombo=9;s.rec={rev:100,served:1,combo:1,day:1};__g.S.step(s,.03)}")
  for _ in range(40): st(3,.05);g.wait_for_timeout(20)
  for _ in range(30): st(2,.05);g.wait_for_timeout(90)
  shot('lose')
finally:s.kill()
