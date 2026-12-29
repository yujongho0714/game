import subprocess,time
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
s=subprocess.Popen(['python3','-m','http.server','8131','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':512,'height':512},device_scale_factor=2).new_page()
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8131/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  g.evaluate("()=>{document.head.insertAdjacentHTML('beforeend','<style>body>*:not(canvas):not(:has(canvas)),#ui,#ov{display:none!important}</style>');const W=__g.W,V=W.C.position;W.target=()=>[V.clone().set(.25,1.75,-8.3),V.clone().set(0,1.62,-2.4),0]}")
  g.evaluate("()=>__step(80,.05)");g.screenshot(path='/tmp/ys.png')
finally:s.kill()
m=Image.open('/tmp/ys.png').convert('RGB').resize((256,256),Image.LANCZOS);k=Image.new('L',(1024,1024),0);ImageDraw.Draw(k).rounded_rectangle((0,0,1023,1023),130,fill=255);m.putalpha(k.resize((256,256),Image.LANCZOS));m.save('/tmp/ys_ic.webp',quality=90);m.resize((512,512)).save('/tmp/ys_v.png')
