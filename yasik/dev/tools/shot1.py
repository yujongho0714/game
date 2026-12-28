import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8123'],stdout=-3,stderr=-3);time.sleep(.7)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1400,'height':900});g.on('console',lambda m:print(m.text[:300]));g.on('pageerror',lambda e:print('ERR',e))
  g.goto('http://localhost:8123/tools/t1.html');g.wait_for_function('window.ok',timeout=60000);g.screenshot(path='/tmp/a.png');g.evaluate('shot(1.8,2.6,2.2,1.7,.45,-.8)');g.screenshot(path='/tmp/b.png');g.evaluate('shot(1.8,1.3,4.2,1.8,.6,1)');g.screenshot(path='/tmp/c.png')
finally:s.kill()
