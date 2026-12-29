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
  g.evaluate("()=>{const s=__g.st;s.phase='pick';s.pick=['custard','fire','jar']}");st(3);g.wait_for_timeout(600);shot('pick');g.click('.card');st(3)
  g.evaluate("()=>{const s=__g.st;s.cards.rumor=2;s.cards.shoes=1}");st(3);shot('cprep');g.click('#cds');st(3);shot('cards');g.click('[data-cd=custard]');st(2);shot('cards2');g.click('[data-cd=custard]');st(3);shot('cards3')
  print(g.evaluate("[JSON.stringify(__g.st.cards),__g.st.menu+'',Object.values(__g.st.tiles).some(t=>t.t==='custard')]"))
  g.click('#n');st(2);g.click('.rdy .btn');st(3);g.evaluate("()=>{const s=__g.st;s.time=118;s.lost=4;s.rev=8800;s.served=9;s.bestCombo=5;s.cust=[];const m=Object.values(s.tiles).find(t=>t.t==='mold');m.st='done';m.f='bean';m.n=2;m.by={}}");st(240,.05);shot('close')
  g.evaluate("()=>{const s=__g.st;for(let i=0;i<2400&&s.phase==='open';i++)__g.S.step(s,1/30)}")
  for _ in range(70): st(2,.05);g.wait_for_timeout(60)
  shot('res');print(g.evaluate("[__g.st.phase,__g.st.ok,__g.st.lost,__g.st.sale,__g.st.ez]"))
finally:s.kill()
