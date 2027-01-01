# 토마토 써는 모양별 결과 모음
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
from PIL import Image
s=subprocess.Popen(['python3','-m','http.server','8776','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);F=[]
C={'gold':[.15]*6,'king':[.45,.44],'paper':[.055]*15,'thin':[.075,.06,.09,.07,.08,.06,.09,.07,.08,.07,.08],'thick':[.2,.26,.2,.24],'stairs':[.06,.1,.15,.22,.34],'slide':[.3,.22,.15,.1,.07],'zebra':[.2,.07,.2,.07,.2,.07],'boss':[.1,.1,.3,.1,.1,.1,.1],'hide':[.17,.05,.16,.17,.16,.17],'mix':[.1,.15,.13,.2,.17,.1]}
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':900,'height':420});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  g.add_init_script("window.__raf=requestAnimationFrame;window.__mt=0;window.requestAnimationFrame=f=>window.__mt?(window.__f=f,1):__raf(f)")
  g.goto('http://localhost:8776/?try');g.wait_for_function('window.__g&&__g.TY&&__g.TY.on',polling=200);g.wait_for_timeout(400);g.evaluate('window.__mt=1')
  st=lambda t:g.evaluate("t=>{const n=Math.round(t/.033);for(let i=0;i<n;i++){const R=__g.W.R,r=R.render;if(i<n-1)R.render=function(a,b){if(__g.TY.T.rdy&&!__g.TY.T.SN){__g.TY.T.SN=1;r.call(R,a,b)}};__g.TY.tick(.033);R.render=r}}",t)
  for k,W in C.items():
   g.evaluate('__g.TY.go(3);__g.TY.T.SN=0');st(.1)
   for w in (W if k=='king' else W+W+W):g.evaluate('w=>{const T=__g.TY.T;if(!T.end)T.chop(w)}',w);st(.1)
   st(1.2);st(1.6);st(1.6);f=f'/tmp/v19/u_{k}.png';g.screenshot(path=f);F.append(f);st(3);print(k,g.evaluate('[__g.TY.T.key,__g.TY.T.N,__g.TY.T.won,__g.TY.T.sl.length].join()'),flush=True)
  g.evaluate("document.querySelector('#bk').click()");g.wait_for_timeout(300);f='/tmp/v19/u_book.png';g.screenshot(path=f);F.append(f)
finally:s.kill()
I=Image.new('RGB',(1800,280*4))
for i,f in enumerate(F):I.paste(Image.open(f).convert('RGB').resize((600,280)),((i%3)*600,i//3*280))
I.save('/tmp/v19/bur.jpg',quality=88)
