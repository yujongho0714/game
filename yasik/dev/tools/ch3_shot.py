import subprocess,time
from playwright.sync_api import sync_playwright as P
subprocess.run('npx esbuild test/ch3.js --bundle --format=iife --outfile=dist/_c3.js --log-level=warning',shell=True,check=True);open('dist/_c3.html','w').write('<meta charset=utf8><body style="margin:0"><script src=_c3.js></script>')
s=subprocess.Popen(['python3','-m','http.server','8771','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1840,'height':900});g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('console',lambda m:m.type=='error' and print(m.text[:400]));g.goto('http://localhost:8771/_c3.html');g.evaluate('go()');g.screenshot(path='/tmp/v28/ch3s.png');b.close()
finally:s.kill();subprocess.run('rm -f dist/_c3.*',shell=True)
