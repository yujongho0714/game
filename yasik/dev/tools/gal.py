import subprocess,sys,time
from playwright.sync_api import sync_playwright as P
subprocess.run('npx esbuild test/gal.js --bundle --format=iife --outfile=dist/_gl.js --log-level=warning',shell=True,check=True)
open('dist/_gl.html','w').write('<meta charset=utf8><body style="margin:0"><script src=_gl.js></script>')
s=subprocess.Popen(['python3','-m','http.server','8734','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for i,L in enumerate(sys.argv[1:]):
    L=L.split(',');g=b.new_page(viewport={'width':1800,'height':360*-(-len(L)//5)});g.set_default_timeout(200000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('http://localhost:8734/_gl.html');g.evaluate('l=>go(l)',L);print(g.title());g.screenshot(path=f'/tmp/gal{i}.png');g.close()
finally:
  s.kill();subprocess.run('rm -f dist/_gl.js dist/_gl.html',shell=True)
