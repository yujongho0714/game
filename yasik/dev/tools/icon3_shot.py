import subprocess,time,base64
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','9444','-d','ic'],stdout=-3,stderr=-3);time.sleep(.5)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1024,'height':1024});g.on('pageerror',lambda e:print(e));g.goto('http://localhost:9444/');g.wait_for_function('window.done',timeout=120000);print(g.evaluate('done'));open('ic.png','wb').write(base64.b64decode(g.evaluate("document.querySelector('canvas').toDataURL()").split(',')[1]))
  open('sign.png','wb').write(base64.b64decode(g.evaluate('sign').split(',')[1]))
finally:s.kill()