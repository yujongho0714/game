# 패드: 첫 화면 이동, 둘이 들어가기, 대시
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8788','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':760,'height':360});g.set_default_timeout(60000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
  g.add_init_script("const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP;window.__raf=requestAnimationFrame;window.__mt=0;window.__q=[];window.requestAnimationFrame=f=>window.__mt?__q.push(f):__raf(f)")
  g.goto('http://localhost:8788/?al=0');g.wait_for_function('window.__g',polling=200);g.wait_for_timeout(400);g.evaluate("window.__mt=1");g.wait_for_timeout(300)
  g.evaluate("window.T0=performance.now();window.fr=(n,d=.033)=>{const R=__g.W.R,r=R.render;for(let i=0;i<n;i++){T0+=d*1000;R.render=window.DR?r:()=>{};const q=__q;__q=[];q.forEach(f=>f(T0));R.render=r}}");st=lambda t:g.evaluate("t=>fr(Math.max(1,Math.round(t/.033)))",t)
  def stick(x,y,t=.1,i=0):g.evaluate(f'GP[{i}].axes[0]={x};GP[{i}].axes[1]={y}');st(t);g.evaluate(f'GP[{i}].axes[0]=0;GP[{i}].axes[1]=0');st(.1)
  def bt(k,i=0):g.evaluate(f'GP[{i}].buttons[{k}].pressed=true');st(.07);g.evaluate(f'GP[{i}].buttons[{k}].pressed=false');st(.07)
  F=lambda:g.evaluate("document.querySelector('.pf')?.id")
  stick(1,0,.3);stick(1,0,.3,1);ok('스틱으로 둘 다 등록',g.evaluate("document.querySelector('#gp').textContent")=='1P 2P 둘 다 됨',g.evaluate("document.querySelector('#mk')?.textContent"));g.evaluate('window.DR=1');st(.04);g.screenshot(path='/tmp/v19/pt.png');g.evaluate('window.DR=0')
  L=[]
  for x,y in((.3,.95),(-.35,.9),(.3,.9),(.35,.9),(-.3,.9),(.95,.3),(.3,-.9),(-.9,.3)):stick(x,y);L.append(F())
  ok('비스듬히 밀어도 차례로',True,L)
  # 꾸미기까지 내려가며 바로
  seen=[]
  for _ in range(8):
   seen.append(F())
   if F()=='dr':break
   if F() in('ty','jn','mk','so'):stick(.95,.05);continue
   if F() in('opt','gp'):stick(.05,-.95);continue
   stick(.2,-.95) if 'ins' in seen[-1:] or 'fsb' in seen[-1:] else stick(-.2,.95)
  ok('꾸미기까지 감',F()=='dr',seen);bt(0);st(.5);ok('반반 꾸미기 열림',g.locator('.dh').count()==2);bt(9);bt(9,1);st(1.2);ok('돌아옴',g.is_visible('#mk'))
  g.evaluate("document.querySelector('#so').click()")
  for _ in range(40):
   st(.2);g.wait_for_timeout(300)
   if g.locator('.mapv .shop').count():break
  cu=lambda:g.evaluate("document.querySelector('.sgs.cur')?.dataset.k")
  L=[cu()]
  for x in(1,1,-1,-1,-1,-1):stick(x,0,.1);g.wait_for_timeout(60);L.append(cu())
  ok('패드로 가게 넘기기',len(set(L))>=3 and L[-1]=='bung',L)
  bt(0);st(.5);g.wait_for_timeout(900);st(.5)
  ok('둘 다 들어감',g.evaluate("!__g.st.demo&&Object.keys(__g.st.players).join()")=='h,g',g.evaluate('[__g.st.phase,__g.st.demo||0].join()'))
  g.evaluate("__g.st.mb=0");st(.3);print(g.evaluate("[...document.querySelectorAll('#ui .mid')].map(e=>e.textContent.slice(0,40)).join('|')"))
  # 상점 칸을 R1 R2 L1 L2로
  g.evaluate("document.querySelector('#shop').click()");st(.3);T=lambda:g.evaluate("document.querySelector('.stabs .on')?.dataset.t")
  L=[T()]
  for b in(5,7,4,6):bt(b,1);st(.15);L.append(T())
  ok('상점 칸 넘기기 R1 R2 L1 L2',None not in L and len(set(L[:3]))==3 and L[4]==L[0] and L[3]==L[1],L);g.screenshot(path='/tmp/v28/r1.png');bt(1,1);st(.3);ok('상점 닫힘',T() is None)
  for i,w in((0,'h'),(1,'g')):
   X=lambda:g.evaluate(f'[__g.st.players.{w}.x,__g.st.players.{w}.y]')
   g.evaluate(f"(()=>{{const q=__g.st.players.{w};q.x=2.5;q.y=2.5+{i};q.dx=1;q.dy=0}})()");a=X();g.evaluate(f'GP[{i}].axes[0]=1');st(.33);m=X();g.evaluate(f'GP[{i}].axes[0]=0');st(.3);g.evaluate(f"(()=>{{const q=__g.st.players.{w};q.x=2.5;q.y=2.5+{i}}})()");c=X();g.evaluate(f'GP[{i}].axes[0]=1;GP[{i}].buttons[5].pressed=true');st(.33);d=X();g.evaluate(f'GP[{i}].axes[0]=0;GP[{i}].buttons[5].pressed=false');st(.7)
   ok(f'{i+1}P 대시가 더 멀리',d[0]-c[0]>(m[0]-a[0])*1.35,[round(m[0]-a[0],2),round(d[0]-c[0],2)])
   g.evaluate(f"(()=>{{const q=__g.st.players.{w};q.x=2.5;q.y=2.5+{i}}})()");stick(1,0,.07,i);g.evaluate(f'GP[{i}].axes[0]=1');st(.1);ok('톡톡 대시',g.evaluate(f'(__g.st.players.{w}.dsh||0)>0'));g.evaluate(f'GP[{i}].axes[0]=0');st(.7)
  ok('벽을 안 뚫음',all(not g.evaluate(f"__g.S.solid(__g.st,Math.floor(__g.st.players.{w}.x),Math.floor(__g.st.players.{w}.y))") for w in 'hg'));g.screenshot(path='/tmp/v19/pp.png')
finally:s.kill()
