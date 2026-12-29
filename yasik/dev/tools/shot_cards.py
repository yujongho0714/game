# 카드 화면 촬영: python3 tools/shot_cards.py 960x540 접두어 [배율]
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT=str(8140+hash(pre)%40)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=float(sys.argv[3]) if len(sys.argv)>3 else 1).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(300);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate("""()=>{const s=__g.st,S=__g.S;s.day=5;s.phase='pick';s.pick=['sweet','cat','snow']}""");st(4);shot('pick1')
  g.evaluate("()=>{__g.st.pick=['pz','radio','crisp']}");st(4);shot('pick2')
  g.evaluate("""()=>{const s=__g.st,S=__g.S;for(const c of['pz','sweet','custard','oden','cat','radio','snow','bonus','crisp','crisp']){s.phase='pick';s.pick=[c];S.pickCard(s,c)}s.money=90000}""");st(6);shot('prep')
  g.click('#cds');st(3);shot('mycards');g.evaluate("()=>{const l=document.querySelector('.list');l.scrollTop=9999}");shot('mycards2');g.click('#n');st(2)
  g.evaluate("""()=>{const s=__g.st,S=__g.S;S.setReady(s,'h');for(let i=0;i<60;i++)S.step(s,1/30);const F=['fish:bean','fish:custard','fish:sweet','fish:pz'];s.spawnT=99;s.cust=[0,1,2,3].map(i=>({id:90+i,slot:i,o:[[F[0],F[0]],[F[1],F[2]],[F[3]],[F[2],F[3]]][i],p:58,pm:60,st:'wait',t:0,v:7+i*13}));
   const k=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='counter'&&!s.tiles[k].fix&&k.split(',')[1]>0);s.tiles[k[0]].i={k:'bag',c:F};const m=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='mold');Object.assign(s.tiles[m[0]],{st:'done',f:'sweet',n:2,p:.1});Object.assign(s.tiles[m[1]],{st:'done',f:'pz',n:2,p:.1});s.players.h.hold={k:'pz'}}""");st(10);shot('play')
finally:s.kill()
