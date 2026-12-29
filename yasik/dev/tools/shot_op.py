# 운영자 모드 자동 플레이 시험: python3 tools/shot_op.py 960x540 접두어 날수
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];D=int(sys.argv[3]);PT='8201' if W>H else '8202'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.3).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(200);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.click('#so');st(2);g.click('.shop');st(4);g.click('#n');st(3);g.click('#bSnd');st(2);shot('set');g.click('#op');st(1);g.click('#n');st(3);shot('prep');g.click('[data-o="m"]');st(2);g.click('[data-o="a"]');g.click('[data-o="x"]');g.click('[data-o="x"]');st(2)
  if D==0:st(30);shot('auto');raise SystemExit
  r=g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=()=>{};const o=[];let d=__g.st.day,ph='',n=0;while(o.length<%d&&n++<60000){__step(1,.033);const s=__g.st;if(s.phase!==ph){if(s.phase==='result')o.push([s.day,s.served,s.lost,s.rev,s.stat.burnt]);ph=s.phase}}R.render=R.__r;return [o,n,__g.st.phase]}"%D);print(r)
  st(300);shot('auto');g.click('[data-o="d"]');st(400);shot('next');print(g.evaluate("[__g.st.day,__g.st.phase,__g.st.money]"))
finally:s.kill()
