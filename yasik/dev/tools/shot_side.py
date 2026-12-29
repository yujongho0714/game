# 메뉴판·매운 오뎅·핫바 화면: python3 tools/shot_side.py 960x540 접두어
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8211' if W>H else '8212'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.6).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(250);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);shot('title');g.click('#so');st(2);g.click('.shop');st(4);shot('mb0')
  for k in('oden','spicy','hotbar'):g.click(f'[data-s={k}]');st(2)
  shot('mb1');g.click('#n');st(20);shot('prep');print(g.evaluate("[__g.st.mb,__g.st.menu.join()]"))
  g.click('.rdy .btn');st(5)
  g.evaluate("""()=>{const s=__g.st,T=t=>Object.keys(s.tiles).find(k=>s.tiles[k].t===t);const f=s.tiles[T('fryer')];f.c=['chili','cheese'];f.w=['chili','cheese'];f.p=.3;
   s.cust=[{id:91,slot:0,o:['hb:chili','hb:cheese'],p:80,pm:90,st:'wait',t:9,v:1},{id:92,slot:1,o:['spicy'],p:80,pm:90,st:'wait',t:9,v:2},{id:93,slot:2,o:['fish:bean','oden'],p:60,pm:90,st:'wait',t:9,v:3}];s.spawnT=99;
   s.players.h.hold={k:'bag',c:['hb:chili','hb:cheese','spicy']}}""");st(12);shot('open')
  g.evaluate("()=>{const s=__g.st;s.t=999;s.cust=[];s.clock=999}")
finally:s.kill()
