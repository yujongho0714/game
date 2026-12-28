import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8123'],stdout=-3,stderr=-3);time.sleep(.7)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1400,'height':900});g.on('console',lambda m:print(m.text[:300]));g.on('pageerror',lambda e:print('ERR',e))
  g.goto('http://localhost:8123/tools/t2.html');g.wait_for_function('window.ok',timeout=60000);g.screenshot(path='/tmp/m1.png');g.evaluate('shot(-1.5,2.6,4.2,-1.4,.5,.5)');g.screenshot(path='/tmp/m2.png');g.evaluate('shot(1.8,1.3,4.2,1.8,.6,1)');g.screenshot(path='/tmp/m3.png')
finally:s.kill()
