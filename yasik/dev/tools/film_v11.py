# 가게마다 자동 장사 영상: python3 tools/film_shops.py 가게,가게 포트 초
import subprocess,time,sys,json,os,shutil
from playwright.sync_api import sync_playwright as P
L=sys.argv[1].split(',');PT=sys.argv[2];SEC=float(sys.argv[3]);FPS=20
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/filmdist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for k in L:
    O=f'/tmp/fs_{k}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O);c=b.new_context(viewport={'width':960,'height':540});g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    g.add_init_script('('+JS+""")();const mk=i=>({index:i,id:'P',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP;"""+"localStorage.setItem('yasik_op','1');localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','pizza','rest','buffet','motel','hotel'],shops:{}}))");g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200)
    g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)}}');st=lambda n=1,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,d])
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate('window.DRAW=0');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(2)
    g.evaluate("""k=>{const{S,st:s}=__g;s.mb=0;s.day=3;s.seed=77;S.setHard(s,1);if(k==='bung'){S.sideSet(s,'tteok',1);S.sideSet(s,'hotteok',1)}else for(const m of S.SHOPDEF[k].menu.slice(0,5))S.sideSet(s,m,1);s.money=9e5;S.hire(s,'side');s.money=300000;if(k==='truck')s.loc=0;let q=s.evn;window.__log=[];window.__pump=f=>{for(const e of __g.st.ev)if(e.n>q){q=e.n;__log.push([f,e.k,e.id==='h'?0:1])}};document.querySelector('#opb').style.display='none'}""",k);st(3)
    for i in(0,1):g.evaluate(f"GP[{i}].buttons[5].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[5].pressed=false");st(2)
    for i in(0,1):g.evaluate(f"GP[{i}].buttons[8].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[8].pressed=false");st(2)
    g.evaluate("__g.st.mb=0")
    g.evaluate("document.querySelector('.rdy .btn')?.click()");st(int(FPS*9));g.evaluate("()=>{const s=__g.st;s.funT=5;s.callT=1e9;const n=s.menu;s.dlv=[];s.calls=[{id:31,o:[n[0],n[1%n.length]],v:24300,p:30,km:1.2,m:1},{id:32,o:[n[0]],v:12300,p:26,km:.6,m:8}]}");g.evaluate("window.DRAW=1;__pump(-1);__log.length=0")
    g.evaluate("()=>{const s=__g.st;s.calls=[{id:31,o:[s.menu[0],s.menu[1%s.menu.length]],v:24300,p:30,km:1.2,m:1},{id:32,o:[s.menu[0]],v:12300,p:26,km:.6,m:8}];s.players.g.auto=0;s.players.h.auto=0;s.players.g.pc=1}")
    for f in range(int(FPS*SEC)):
      if f==34:g.evaluate("GP[1].buttons[0].pressed=true")
      if f==37:g.evaluate("GP[1].buttons[0].pressed=false")
      if f==50:g.evaluate("GP[1].buttons[1].pressed=true")
      if f==53:g.evaluate("GP[1].buttons[1].pressed=false;__g.st.players.g.auto=1;for(const d of __g.st.dlv)d.t=8.5;__g.st.fx.push({id:77,k:'cat',x:6.5,y:4.5,t:0,p:0,o:__g.st.menu[0]})")
      st(1,1.35/FPS);g.evaluate('f=>__pump(f)',f);g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90)
    json.dump(g.evaluate('__log'),open(f'/tmp/fs_{k}.json','w'));print(k,g.evaluate("[__g.st.phase,__g.st.served,__g.st.lost,__g.st.rev]"),flush=True);c.close()
finally:s.kill()
