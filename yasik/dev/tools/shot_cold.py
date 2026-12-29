# 입김·난로·내 캐릭터 창 촬영
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8197' if W>H else '8198'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.5).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(200);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.evaluate("()=>{__g.me.coin=30000}");g.click('#dr');st(3)
  if len(sys.argv)<4:
    g.click('.tabs [data-i="1"]');st(2);g.click('.it[data-v="star"]');st(6,.1);shot('dr1');g.click('.it[data-v="moon"]');g.click('.tabs [data-i="4"]');st(2);g.click('.it[data-v="longpad"]');g.click('.sw [data-c="10"]');st(2);g.click('.tabs [data-i="5"]');st(2);g.click('.it[data-v="gunbam"]');g.click('.sw [data-c="11"]');st(20,.1);shot('dr2');g.click('#by');st(3)
  g.click('#ok');st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate("""()=>{const s=__g.st,S=__g.S;s.money=99000;for(const i of[0,1])S.decoSet(s,{c:'ht',i:HT(i)});s.phase='prep'}""".replace('HT(i)','i') if len(sys.argv)<4 else "()=>{}");st(3);shot('prep')
  g.evaluate("""()=>{const s=__g.st,S=__g.S;S.setReady(s,'h');for(let i=0;i<20;i++)S.step(s,1/30);s.spawnT=99;s.cust=[0,1,2,3].map(i=>({id:90+i,slot:i,o:['fish:bean'],p:150,pm:150,st:'wait',t:2+i*.7,v:17+i*29}))}""");st(60,.05)
  for i in range(6):st(9,.05);shot(f'b{i}')
finally:s.kill()
