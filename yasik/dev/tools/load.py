import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8126','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
try:
 with P() as p:
  for i in range(6):
   b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':412,'height':880});rq={}
   g.on('request',lambda r:rq.__setitem__(r.url,1));g.on('requestfinished',lambda r:rq.pop(r.url,0));g.on('requestfailed',lambda r:print('FAIL',r.url,r.failure))
   g.on('console',lambda m:None if 'GL Driver' in m.text else print('LOG',m.text[:300]));g.on('pageerror',lambda e:print('ERR',e))
   g.add_init_script("window.requestAnimationFrame=f=>0");t=time.time();g.goto('http://localhost:8126/')
   try:g.wait_for_function('window.__g',timeout=40000,polling=200);print(i,'ok',round(time.time()-t,1))
   except Exception:print(i,'멈춤',list(rq),g.evaluate("[document.fonts.status,document.querySelector('#load p')?.textContent]"))
   b.close()
finally:s.kill()
