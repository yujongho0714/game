# 새 놀이 결과 모음: python3 tools/try_new.py [번호들]
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
W,H=900,420;WH=sys.argv[1] if len(sys.argv)>1 else '012'
s=subprocess.Popen(['python3','-m','http.server','8778','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);F=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  g.add_init_script("window.__raf=requestAnimationFrame;window.__mt=0;window.__q=[];window.requestAnimationFrame=f=>window.__mt?__q.push(f):__raf(f)")
  g.goto('http://localhost:8778/?try');g.wait_for_function('window.__g&&__g.TY&&__g.TY.on',polling=200);g.wait_for_timeout(900);g.screenshot(path='/tmp/v19/n_menu.png');g.evaluate('window.__mt=1')
  st=lambda t:g.evaluate("t=>{const n=Math.max(1,Math.round(t/.033));for(let i=0;i<n;i++){const R=__g.W.R,r=R.render;if(i<n-1)R.render=function(a,b){const T=__g.TY.T;if(T.rdy&&!T.SN){T.SN=1;r.call(R,a,b)}};__g.TY.tick(.033);R.render=r}}",t)
  dn=lambda:g.evaluate('__g.TY.press(0)');up=lambda:g.evaluate('__g.TY.rel(0)');e=lambda q:g.evaluate('()=>__g.TY.T.'+q);go=lambda i:(g.evaluate(f'__g.TY.go({i});__g.TY.T.SN=0'),st(.1))
  def shot(n):f=f'/tmp/v19/n_{n}.png';g.screenshot(path=f);F.append(f)
  if '0' in WH:
   FX=(-.98,0,.98);lo,hi=g.evaluate("()=>{__g.TY.go(0);const b=__g.TY.T.fb;return[b.min.x,b.max.x]}")
   C={'gold':[(x+lo-.02,x+hi+.02) for x in FX],'train':[(-1.47,1.47)],'notail':[(x+lo-.02,x+hi-.24) for x in FX],'nohead':[(x+lo+.25,x+hi+.02) for x in FX],'step':[(x+lo+d,x+lo+d+.13) for x in FX for d in(0,.27,.54)],'twin':[(-.98+lo-.02,hi+.02)]}
   for k,S in C.items():
    go(0);i=0
    for z in range(400):
     x=e('x');
     if e('ph')!='pour':break
     on=any(a<=x<b for a,b in S)
     if on!=bool(e('on')):(dn if on else up)()
     g.evaluate("()=>{const R=__g.W.R,r=R.render;R.render=()=>{};__g.TY.tick(.033);R.render=r}")
     if k=='notail' and abs(x-.30)<.011:st(.03);shot('0p')
    if k=='gold':st(.03);shot('0q');st(1);shot('0l')
    st(3.6);st(.6);shot('0'+k);print(0,k,e('key'),e('res'),e('won'));st(3)
  if '1' in WH:
   for z,(hold) in enumerate((.7,.2,1.7)):
    go(1);n=0
    for q in range(40):
     if e('ph')!='stab':break
     dn();up();st(.15 if z==0 and n==1 else .5)
     if z==0 and n==1:shot('1s')
     n+=1;st(.4)
    st(.6);dn();st(hold);shot(f'1d{z}');up();st(2.6);shot(f'1r{z}');print(1,e('key'),e('res'),e('won'),e('L.map(g=>g.userData.k).join()'));st(3)
  if '2' in WH:
   for k,S in {'heart':[(1,.85)],'mush':[(.3,1.1),(.9,.25)],'twin':[(.3,.5),(.5,.5)],'bean':[(1,.12)],'moon':[(.3,3)],'snow':[(.3,.3),(.9,.9)],'tulip':[(.2,.7),(.5,.5),(.5,.4)],'leaf':[(.1,.3)]+[(.35,.25)]*6,'tree':[(.1,.1),(.3,.2),(.3,.35),(.3,.5),(.3,.7)]}.items():
    go(2)
    for i,(w,h) in enumerate(S):st(w);dn();st(h*.9);(k=='tulip' and i==1 and shot('2p'));up()
    for z in range(40):
     if e('ph')=='done':break
     st(.3)
    st(1.3);shot('2'+k);print(2,k,e('key'),e('res'),e('won'));st(3)
  g.evaluate("document.querySelector('#bk').click()");g.wait_for_timeout(300);shot('book')
finally:s.kill()
c=4;w=480;h=int(w*H/W);I=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for i,f in enumerate(F):I.paste(Image.open(f).convert('RGB').resize((w,h)),((i%c)*w,i//c*h))
I.save('/tmp/v19/new.jpg',quality=90)
