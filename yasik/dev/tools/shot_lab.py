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
  g.click('#n');st(10);shot('prep');g.click('.rdy .btn');st(5)
  g.evaluate("""()=>{const s=__g.st;s.menu=['fish:bean','fish:custard'];const M=(k,o)=>Object.assign(s.tiles[k]=s.tiles[k]||{t:'mold',i:null,p:0,n:0},{t:'mold',by:{h:1}},o);M('3,4',{st:'flip',f:'bean',p:.7});M('7,4',{st:'done',f:'custard',n:2,p:.7});M('3,6',{st:'fill',f:'bean',p:0});M('7,6',{st:'a',f:'bean',p:.5});M('5,6',{st:'burnt',p:0});
   s.tiles['5,4'].i={k:'bag',c:['fish:bean','fish:custard'],by:{}};s.cust=[{id:91,slot:0,o:['fish:bean','fish:custard'],p:80,pm:90,st:'wait',t:9,v:1},{id:92,slot:2,o:['fish:custard'],p:20,pm:90,st:'wait',t:9,v:2}];s.spawnT=99;Object.assign(__g.pos,{x:4.5,y:3.5,dx:-.5,dy:1});}""");st(6);shot('open')
  g.evaluate("()=>{Object.assign(__g.pos,{x:3.5,y:3.3,dx:0,dy:1});__g.st.players.h.hold={k:'batter'};__g.st.tiles['3,4']={t:'mold',i:null,p:0,n:0,st:'empty'}}");st(6);__import__('time');g.evaluate("()=>{__g.st.players.h.hold={k:'bag',c:['fish:bean','fish:custard'],by:{h:1}}}");st(4);shot('near')
finally:s.kill()
