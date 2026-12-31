# 새 곁들이·알바·은행·설명 화면: python3 tools/shot_crew.py 960x540 접두어
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8231' if W>H else '8232'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.5).new_page()
  g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(250);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  for k in('tteok','hotteok','sotteok'):g.click(f'[data-s={k}] b');st(2)
  shot('menu');g.click('[data-q=tteok]');shot('tip1');g.click('#pn');g.click('#n');g.evaluate('()=>{__g.st.money=90000}');st(6);shot('prep')
  g.click('#shop');st(2);shot('shop');g.click('[data-pv=warmer] img');st(2);shot('tip2');g.click('#pn');st(2);g.click('.stabs [data-t="5"]');st(2);g.click('#hire');st(2);g.click('#hire');st(2);shot('crew');print(g.evaluate("JSON.stringify(__g.st.staff.map(w=>[w.name,w.role]))"))
  g.click('[data-tp=serve]');shot('tip3');g.click('#pn');g.click('#n');st(3)
  g.click('#bk');st(2);shot('bank0');g.click('#go');g.wait_for_timeout(420);g.screenshot(path=f'/tmp/{pre}_bank1.png');g.wait_for_timeout(900);st(2);shot('bank2');print(g.evaluate("JSON.stringify([__g.st.money,__g.st.bank])"));g.click('#n');st(30);shot('prep2')
  g.click('.rdy .btn');st(5);g.wait_for_timeout(1300)
  g.evaluate("""()=>{const s=__g.st,T=t=>s.tiles[Object.keys(s.tiles).find(k=>s.tiles[k].t===t)];Object.assign(T('tteok'),{st:'d',n:4,gd:1});Object.assign(T('hotteok'),{st:'d',n:3});Object.assign(T('fryer'),{c:['sotteok','sotteok']});
   s.cust=[{id:91,slot:0,o:['tteok','hotteok'],p:80,pm:90,st:'wait',t:9,v:1},{id:92,slot:1,o:['hb:sotteok','fish:bean'],p:80,pm:90,st:'wait',t:9,v:2},{id:93,slot:3,o:['tteok','tteok'],p:60,pm:90,st:'wait',t:9,v:3}];s.spawnT=99}""");st(75);shot('open');st(60);shot('open2')
  g.evaluate("""()=>{const s=__g.st,T=t=>s.tiles[Object.keys(s.tiles).find(k=>s.tiles[k].t===t)];Object.assign(T('tteok'),{st:'m',p:.2});Object.assign(T('hotteok'),{st:'m',p:.2})}""");st(3);shot('mid')
  g.evaluate("()=>{const s=__g.st;s.rev=26000;s.tips=3000;s.served=11;s.time=999;s.cust=[];__g.S.step(s,.03)}");st(4)
  for _ in range(26):st(6,.05);g.wait_for_timeout(15)
  shot('res')
finally:s.kill()
