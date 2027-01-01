# 클로즈업 장면 모아 보기: python3 tools/close_sheet.py out.png "[[...]]" cols w h
import subprocess,sys,time
from playwright.sync_api import sync_playwright as P
subprocess.run(['npx','esbuild','test/close_sheet.js','--bundle','--format=esm','--outfile=/tmp/csh/t.js','--log-level=warning'],check=True);subprocess.run('mkdir -p /tmp/csh;ln -sfn $PWD/dist/a /tmp/csh/a',shell=True)
open('/tmp/csh/i.html','w').write('<body style="margin:0;background:#222"><canvas></canvas><script type=module src=t.js></script>')
s=subprocess.Popen(['python3','-m','http.server','8771','-d','/tmp/csh'],stdout=-3,stderr=-3);time.sleep(.6)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c,w,h=map(int,sys.argv[3:6]);g=b.new_page(viewport={'width':c*w,'height':900});g.set_default_timeout(200000);g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('console',lambda m:m.type=='error' and print('C',m.text[:300]))
  g.goto('http://localhost:8771/i.html');g.wait_for_function('window.ok');g.evaluate(f'async()=>{{await run({sys.argv[2]},{c},{w},{h})}}');g.locator('canvas').screenshot(path=sys.argv[1])
finally:s.kill()
