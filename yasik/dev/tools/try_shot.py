# 연습장 찍기: 눌렀다 떼며 장면 모음
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '900x420').split('x'))
s=subprocess.Popen(['python3','-m','http.server','8774','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);F=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  g.add_init_script("window.__raf=requestAnimationFrame;window.__mt=0;window.requestAnimationFrame=f=>window.__mt?(window.__f=f,1):__raf(f)")
  g.goto('http://localhost:8774/?try');g.wait_for_function('window.__g&&__g.TY&&__g.TY.on',polling=200);g.wait_for_timeout(500);g.evaluate('window.__mt=1')
  st=lambda t:g.evaluate("t=>{const n=Math.round(t/.033);for(let i=0;i<n;i++){const R=__g.W.R,r=R.render;if(i<n-1)R.render=()=>{};__g.TY.tick(.033);R.render=r}}",t)
  def shot(n):f=f'/tmp/v19/t_{n}.png';g.screenshot(path=f);F.append(f)
  dn=lambda i=0:g.evaluate(f'__g.TY.press({i})');up=lambda i=0:g.evaluate(f'__g.TY.rel({i})')
  st(.8);shot('a0')
  for w in(.5,.9,.5,1.5):st(w);dn();up()
  st(.3);shot('a1')
  for i in range(8):st(.6);dn();up()
  st(.8);st(2.2);shot('a2')
  g.evaluate('__g.TY.go(1)');st(.5);shot('b0');dn();st(.6);shot('b1');up();st(.28);shot('b2');st(.5);shot('b3');st(1.5);shot('b4')
  g.evaluate('__g.TY.go(1)');st(.3);dn();st(1.15);up();st(1.1);shot('b5')
  g.evaluate('__g.TY.two(1)');st(.3);dn();dn(1);st(.35);up(1);st(.4);up();st(.45);shot('b6');st(2);shot('b7')
  g.evaluate('__g.TY.go(2)');st(.5);shot('c0');dn();st(.5);shot('c1');up();st(.38);shot('c2');st(.55);shot('c3')
  for i in range(3):st(1);dn();st(.5);up()
  st(3.2);shot('c4')
  print('끝',g.evaluate('__g.TY.T.st.p'))
finally:s.kill()
c=3;w=600;h=int(600*H/W);n=len(F);I=Image.new('RGB',(c*w,-(-n//c)*h))
for i,f in enumerate(F):I.paste(Image.open(f).convert('RGB').resize((w,h)),((i%c)*w,i//c*h))
I.save('/tmp/v19/try.jpg',quality=88)
