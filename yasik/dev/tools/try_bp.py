# 이불·파스타·나뭇잎 결과 모음
import subprocess,time
from playwright.sync_api import sync_playwright as P
from PIL import Image
s=subprocess.Popen(['python3','-m','http.server','8779','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);F=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':900,'height':420});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  g.add_init_script("const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],vibrationActuator:{playEffect:(k,o)=>{(window.RM=window.RM||[]).push(o.weakMagnitude);return Promise.resolve()}},buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0)];navigator.getGamepads=()=>GP;window.__raf=requestAnimationFrame;window.__mt=0;window.__q=[];window.requestAnimationFrame=f=>window.__mt?__q.push(f):__raf(f)")
  g.goto('http://localhost:8779/?try');g.wait_for_function('window.__g&&__g.TY&&__g.TY.on',polling=200);g.wait_for_timeout(700)
  def bt(i):g.evaluate(f'GP[0].buttons[{i}].pressed=true;GP[0].buttons[{i}].value=1');g.wait_for_timeout(450);g.evaluate(f'GP[0].buttons[{i}].pressed=false;GP[0].buttons[{i}].value=0');g.wait_for_timeout(450)
  bt(0);bt(15);bt(13);g.screenshot(path='/tmp/v19/pad.png');bt(0);print('패드로 고름',g.evaluate('!!__g.TY.T&&__g.TY.T.constructor.name+__g.TY.T.ph'));bt(1);print('동그라미로 나오기',g.evaluate('__g.TY.menu'))
  bt(0);bt(3) if 0 else None;g.evaluate('window.__mt=1')
  st=lambda t:g.evaluate("t=>{const n=Math.max(1,Math.round(t/.033));for(let i=0;i<n;i++){const R=__g.W.R,r=R.render;if(i<n-1)R.render=function(a,b){const T=__g.TY.T;if(T.rdy&&!T.SN){T.SN=1;r.call(R,a,b)}};__g.TY.tick(.033);R.render=r}}",t)
  dn=lambda i=0:g.evaluate(f'__g.TY.press({i})');up=lambda i=0:g.evaluate(f'__g.TY.rel({i})');e=lambda q:g.evaluate('()=>__g.TY.T.'+q)
  def shot(n):f=f'/tmp/v19/b_{n}.png';g.screenshot(path=f);F.append(f)
  g.evaluate('__g.TY.go(2);__g.TY.T.SN=0');st(.2)
  for h in[.45]+[.3]*6:dn();st(h);up();st(.3)
  st(4.5);shot('leaf');print(e('key'))
  for k,H in {'neat':[.75],'low':[.5],'sky':[.95],'ghost':[1.04,.75],'ghost2':[1.04,1.04,.75],'step':[.16]*6}.items():
   g.evaluate('__g.TY.go(5);__g.TY.T.SN=0');st(.2)
   for h in H:
    if e('st.p')=='done':break
    dn();st(h);up();st(3.6)
   st(1.6);shot('b'+k);print('이불',k,e('key'),e('res'),[round(x,2) for x in e('h')]);st(2)
  g.evaluate('__g.TY.two(1)');
  for k,(x,y) in {'duo':(.7,.7),'pair':(.7,.5),'split':(.8,.4)}.items():
   g.evaluate('__g.TY.go(5);__g.TY.T.SN=0');st(.2);dn(0);dn(1);st(min(x,y))
   if x!=y:up(1);st(x-y)
   up(0);up(1);st(3.6);shot('b'+k);print('둘이',k,e('key'),e('res'));st(2)
  print('진동 보낸 횟수',g.evaluate('(window.RM||[]).length'))
finally:s.kill()
I=Image.new('RGB',(4*480,3*224))
for i,f in enumerate(F):I.paste(Image.open(f).convert('RGB').resize((480,224)),((i%4)*480,i//4*224))
I.save('/tmp/v19/bp.jpg',quality=90)
