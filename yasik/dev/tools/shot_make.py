# 만드는 과정 촬영: python3 tools/shot_make.py 960x540 접두어
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8241' if W>H else '8242'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.5).new_page()
  g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(200);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  for k in('tteok','hotteok','hotbar','sotteok'):g.click(f'[data-s={k}] b');st(1)
  shot('menu');g.click('#n');st(4)
  g.click('.rdy .btn');st(5);g.wait_for_timeout(1300)
  g.evaluate("""()=>{const s=__g.st;window.T=t=>s.tiles[Object.keys(s.tiles).find(k=>s.tiles[k].t===t)];s.spawnT=999;s.cust=[{id:91,slot:0,o:['tteok','hotteok'],p:80,pm:90,st:'wait',t:9,v:1},{id:92,slot:1,o:['hb:sotteok','hb:chili'],p:80,pm:90,st:'wait',t:9,v:2}];const k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='tteok').split(',').map(Number),p=s.players[Object.keys(s.players)[0]];p.x=k[0]-.5;p.y=k[1]-.5}""");st(40)
  F=[("Object.assign(T('tteok'),{st:'p'});Object.assign(T('hotteok'),{st:'p'});T('fryer').mk={l:['chili','chili','cheese','cheese'],i:1}",'1'),("Object.assign(T('tteok'),{st:'q'});Object.assign(T('hotteok'),{st:'q'});T('fryer').mk={l:['chili','chili','cheese','cheese'],i:2}",'2'),("Object.assign(T('tteok'),{st:'a',p:.3});Object.assign(T('hotteok'),{st:'a',p:.4});T('fryer').mk={l:['sotteok','sotteok'],i:1}",'3'),("Object.assign(T('tteok'),{st:'m',p:0,rp:0});Object.assign(T('hotteok'),{st:'m',p:0,rp:0});T('fryer').mk={l:['sotteok','sotteok'],i:2}",'4'),("Object.assign(T('tteok'),{rp:1});Object.assign(T('hotteok'),{rp:1});Object.assign(T('fryer'),{mk:null,w:['sotteok','sotteok'],p:.5,tn:1})",'5'),("Object.assign(T('tteok'),{st:'f',p:0,rp:0});Object.assign(T('hotteok'),{st:'f',p:0,rp:0});Object.assign(T('fryer'),{tn:3})",'6'),("Object.assign(T('tteok'),{st:'d',n:3,gd:1});Object.assign(T('hotteok'),{st:'c',p:.01});Object.assign(T('fryer'),{w:null,tn:0,c:['sotteok','sotteok','chili','chili','cheese','cheese']})",'7'),("Object.assign(T('hotteok'),{st:'d',n:3});Object.assign(T('tteok'),{n:1})",'8')]
  AT="(t)=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>s.tiles[k].t===t).split(',').map(Number);__g.pos&&Object.assign(__g.pos,{x:k[0]+.5,y:k[1]-.5,dx:0,dy:1})}"
  for i,(j,n) in enumerate(F):g.evaluate('()=>{'+j+'}');g.evaluate(AT,['tteok','hotteok','fryer','hotteok','hotteok','fryer','hotteok','tteok'][i]);st(5 if n!='7' else 3);shot(n)
  g.evaluate("()=>{const s=__g.st;Object.values(s.players)[0].hold={k:'bag',c:['tteok','hotteok','hb:sotteok','hb:chili'],by:{}}}");st(8);shot('bag')
finally:s.kill()
