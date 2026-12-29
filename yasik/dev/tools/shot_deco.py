import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8191' if W>H else '8192'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.3).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):st(12,.1);g.wait_for_timeout(200);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  st(3);g.click('#so');st(2);g.click('.shop');st(4);g.evaluate("()=>{__g.st.money=99000;__g.st.day=3}");st(3);shot('prep')
  g.click('#sd');st(3);g.fill('.txs input[data-x="0"]','종호네 붕어빵');g.fill('.txs input[data-x="1"]','안성 1등');g.fill('.txs input[data-x="2"]','줄 서서 먹는 집');shot('text');g.click('#tx');st(3)
  g.click('[data-sg="3"]');st(3);g.click('.tabs [data-i="1"]');st(3);g.click('[data-d="4"]');shot('aw');g.click('#by');st(3)
  g.click('.tabs [data-i="2"]');st(3);g.click('[data-d="1"]');st(2);g.click('#by');st(2);g.click('.tabs [data-i="3"]');st(3);g.click('[data-d="4"]');st(2);g.click('#by');st(2)
  g.click('.tabs [data-i="4"]');st(3)
  for i in range(6):g.click(f'[data-d="{i}"]');st(2);g.click('#by');st(2)
  shot('pr');g.click('#n');st(3);shot('after');print(g.evaluate("JSON.stringify([__g.st.dz,__g.st.own,__g.st.money])"))
  g.click('.rdy .btn');st(40,.05);shot('open')
  g.reload();g.wait_for_function('window.__g',timeout=90000,polling=200);st(4);shot('title')
finally:s.kill()
