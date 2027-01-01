# 새 손맛 여섯: 잘하면 황금, 가만있어도 막히지 않음. python3 tools/try_feel3.py
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8771','-d','/home/claude/foodstreet/dist'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
# 눌러야 하면 1
POL={6:'(T,n)=>T.any?(T.L.length?Math.sin(T.x*9)>0:1):1',7:'(T,n)=>T.c<.95',8:'(T,n)=>T.r<.80&&!T.fly',9:'(T,n)=>T.x-(T.Q.length?T.Q[T.Q.length-1]:-1.15)>.27',10:'(T,n)=>T.c<.52',11:'(T,n)=>T.l+T.f<.97&&!(T.on?T.hd>.8:T.any&&T.id<1.1)'}
MID={6:1.5,7:2.2,8:1.2,9:2.0,10:1.4,11:2.2}
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':760,'height':470}).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8771/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate('__g.tryOpen(6)');g.wait_for_function('__g.TY&&__g.TY.T',polling=100)
  for k in POL:
   g.evaluate(f'__g.TY.go({k})');g.evaluate('__step(3,1/30)')
   R="""([pol,n])=>{const f=eval(pol),T=__g.TY.T,R=__g.W.R;if(!R.__r){R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)}}window.DRAW=0;let h=window.HD||0;for(let i=0;i<n&&T.ph!=='done';i++){const w=f(T,i)?1:0;if(w!==h){h=w;w?T.down(0):T.up(0)}__step(1,1/30)}window.HD=h;window.DRAW=1;__step(1,1/30);return[T.ph,T.key||'']}"""
   g.evaluate('window.HD=0');g.evaluate(R,[POL[k],round(MID[k]*30)]);g.screenshot(path=f'/tmp/v28/f{k}a.png');r=g.evaluate(R,[POL[k],900]);g.evaluate('()=>{window.DRAW=0;__step(34,1/30);window.DRAW=1;__step(1,1/30)}');g.screenshot(path=f'/tmp/v28/f{k}b.png');ok(f'놀이 {k} 잘하면 황금',g.evaluate('__g.TY.T.gold')==1,r+[g.evaluate('__g.TY.T.res')])
   # 막 눌러도 끝남
   g.evaluate(f'__g.TY.go({k})');g.evaluate('window.HD=0');r=g.evaluate(R,['(T,n)=>n%23<11',1500]);ok(f'놀이 {k} 막 눌러도 끝남',r[0]=='done',r)
  b.close()
finally:s.kill()
