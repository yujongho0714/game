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
  st(3);shot('title')
  g.click('#dr');st(3);shot('dress')
  g.click('.tabs button:nth-child(3)');st(2);shot('hats');g.click('#ok');st(2)
  g.click('#so');st(2);shot('map');g.click('.shop');st(4);shot('prep')
  g.click('.rdy .btn');st(3);g.wait_for_timeout(1500)
  g.evaluate("""()=>{const s=__g.st;for(let i=0;i<500;i++)__g.S.step(s,1/30);s.day=4;const m=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='mold');Object.assign(s.tiles[m[0]],{st:'done',f:'bean',n:2,p:.2});Object.assign(s.tiles[m[1]],{st:'b',f:'bean',p:.5});s.players.h.hold={k:'bag',c:['fish:bean']};s.rev=4200;s.lost=1;s.combo=3}""")
  st(6);shot('play')
  g.evaluate("()=>{const s=__g.st;s.rev=9100;s.tips=1500;s.served=8;s.time=999;s.cust=[];s.lost=0;__g.S.step(s,.03)}");st(4)
  for _ in range(40): st(3,.05);g.wait_for_timeout(20)
  g.wait_for_timeout(1800);shot('result');g.click('#nx');st(3);shot('cards');g.click('.card');st(3);shot('prep2')
finally:s.kill()
