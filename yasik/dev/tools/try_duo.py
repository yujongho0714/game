# 반반 꾸미기: 가짜 패드 두 개
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8787','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for W,H in((900,420),):
   g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(60000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
   g.add_init_script("const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP;window.__raf=requestAnimationFrame;window.__mt=0;window.__q=[];window.requestAnimationFrame=f=>window.__mt?__q.push(f):__raf(f)")
   g.goto('http://localhost:8787/?al=0');g.wait_for_function('window.__g',polling=200);g.wait_for_timeout(400);g.evaluate("window.__mt=1");g.wait_for_timeout(400)
   g.evaluate("window.T0=performance.now();window.fr=(n,d=.033)=>{const R=__g.W.R,r=R.render;for(let i=0;i<n;i++){T0+=d*1000;const q=__q;__q=[];q.forEach(f=>f(T0));R.render=r}}");st=lambda t:g.evaluate("t=>{R=__g.W.R;fr(Math.max(1,Math.round(t/.033)))}",t)
   def bt(i,k):g.evaluate(f'GP[{i}].buttons[{k}].pressed=true');st(.07);g.evaluate(f'GP[{i}].buttons[{k}].pressed=false');st(.07)
   g.evaluate('GP[0].axes[0]=1');st(.3);g.evaluate('GP[0].axes[0]=0');bt(1,0);st(.2)
   g.evaluate("document.querySelector('#dr').click()");st(.6);ok(f'{W} 반반으로 열림',g.locator('.dh').count()==2)
   n0=g.locator('.dp .it em').count();bt(1,8);st(.1);ok('운영자 켜면 값이 사라짐',n0>0 and g.locator('.dp .it em').count()==0,[n0,g.evaluate("document.querySelector('.opx').textContent")])
   val=lambda i:g.evaluate(f"document.querySelectorAll('.dh')[{i}].querySelector('.it.on span')?.textContent")
   a0,a1=val(0),val(1);bt(0,15);ok('1P만 바뀜',val(0)!=a0 and val(1)==a1,[a0,val(0)]);bt(1,13);bt(1,15);ok('2P만 바뀜',val(1)!=a1,[a1,val(1)])
   bt(0,5);bt(0,5);bt(0,5);bt(0,5);ok('R1로 갈래',g.evaluate("document.querySelector('.p0 .tb_.on').textContent")=='옷');bt(0,15);bt(0,15);bt(1,3);st(.5);g.screenshot(path=f'/tmp/v19/dd{W}.png')
   w0=val(0);bt(0,1);ok('1P 완료',g.locator('.dd').count()==1);bt(1,1);g.screenshot(path=f'/tmp/v19/de{W}.png');st(1.2);ok('둘 다 완료하면 나감',g.locator('.dh').count()==0 and g.is_visible('#dr'));ok('저장됨',g.evaluate("!!localStorage.getItem('yasik_look')&&!!localStorage.getItem('yasik_look2')"))
   r=[];
   for v in(0,1,2):g.evaluate(f'__g.W.setQ({v})');st(.1);r.append(g.evaluate('__g.W.R.getPixelRatio()'))
   ok('화질 단계',r[0]<r[1]<r[2],r);g.evaluate("document.querySelector('#dr').click()");st(.5);ok('다시 열림',g.locator('.dh').count()==2);g.close()
finally:s.kill()
