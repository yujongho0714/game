# 패스트푸드·배달·재밌는 일 화면: python3 tools/shot_v11.py [WxH] 접두어 이름,이름
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];L=sys.argv[3].split(',');PT=str(8500+W%89)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
SC={'ff':('burger',0,1),'ff3':('burger',3,1),'call':('burger',1,2),'ride':('bung',0,1),'ride2':('cafe',0,1),'rest':('rest',1,1),'dark':('truck',0,1),'fun':('tang',0,1)}
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in L:
    k,lv,np=SC[n];c=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.3);g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',n,str(e)[:300]))
    g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','pizza','rest','buffet','motel','hotel'],shops:{}}));const mk=i=>({index:i,id:'P',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];if(%d>1)navigator.getGamepads=()=>GP"""%np)
    g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW||(a!==__g.W.S))return R.__r.call(R,a,b)}}")
    st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
    def shot(x):g.evaluate('window.DRAW=1');st(1);g.wait_for_timeout(250);g.screenshot(path=f'/tmp/{pre}_{x}.png');g.evaluate('window.DRAW=0');print(x,flush=True)
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    if np>1:
      for i in(0,1):g.evaluate(f"GP[{i}].buttons[5].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[5].pressed=false");st(2)
    g.evaluate("""([k,lv])=>{const{S,st:s}=__g;s.mb=0;s.day=5;s.seed=31;s.money=1e7;S.setHard(s,1);if(k!=='bung')for(const m of S.SHOPDEF[k].menu)S.sideSet(s,m,1);for(let i=0;i<lv;i++)S.expand(s);s.money=3e5}""",[k,lv]);st(3)
    if n in('ff',):shot('ff_prep')
    g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.fx=[];__g.st.funT=1e9;__g.st.callT=1e9")
    CU="""(l)=>{const s=__g.st,n=s.menu;s.spawnT=1e9;s.cust=l.map((q,i)=>({id:900+i,slot:q[0],o:q[4]||[n[i%n.length]],p:80,pm:90,st:q[1],t:q[2],v:i*91+5,...(q[3]?{sp:q[3]}:{})}))}"""
    if n in('ff','ff3'):
      g.evaluate(CU,[[0,'wait',2],[1,'wait',2,'tuber'],[2,'wait',2,'kid'],[3,'happy',5],[3,'happy',4.5],[0,'happy',5.2],[1,'happy',4],[2,'come',.2]]);st(30);shot(n)
    if n=='call':
      g.evaluate("""()=>{const s=__g.st;s.calls=[{id:21,o:['burger','fries','cola'],v:24300,p:26,km:1.2,m:1},{id:22,o:['chicken','cola'],v:18900,p:12,km:.8,m:8}];s.dlv=[{id:19,o:['burger','burger','cola'],v:27000,t:1,st:'go'},{id:20,o:['fries','chicken'],v:15000,t:1,st:'go'}];s.players.g.pc=1;__g.S.hire}""");g.evaluate(CU,[[0,'wait',2],[2,'wait',2]]);st(6);shot('call2');g.evaluate("__g.st.players.g.pc=0;__g.st.players.h.pc=1");st(4);shot('call1')
    if n in('ride','ride2'):
      g.evaluate(CU,[[0,'wait',2],[3,'come',0,'rider']]);st(45);shot(n+'_a');st(40);shot(n+'_b');st(50);g.evaluate("__g.st.dlv=[{id:3,o:__g.st.cust[1].o,v:9000,t:9,st:'in'}];__g.st.cust[1].d=3");st(4);shot(n+'_c');g.evaluate("const c=__g.st.cust[1];c.st='happy';c.t=3.6");st(8);shot(n+'_d')
    if n=='rest':
      g.evaluate(CU,[[0,'wait',2],[1,'eat',1],[2,'wait',2,'granny'],[3,'eat',1]]);st(10);shot('rest5');g.evaluate("__g.st.dz.tb=4");st(6);shot('rest4')
    if n=='dark':
      g.evaluate("()=>{const s=__g.st;s.dark=1;s.fx=[{id:5,k:'fuse',x:1.5,y:4.5,t:0,p:0}]}");g.evaluate(CU,[[0,'wait',2],[1,'wait',2]]);st(25);shot('dark')
    if n=='fun':
      g.evaluate("()=>{const s=__g.st;s.fx=[{id:5,k:'spill',x:5.5,y:3.6,t:0,p:0},{id:6,k:'coin',x:7.5,y:4.5,t:0,p:0},{id:7,k:'cat',x:8.5,y:3.5,t:0,p:0,o:'tang'}];__g.pos.x=5.3;__g.pos.y=2.9;__g.pos.dy=1;__g.pos.dx=0}");g.evaluate(CU,[[0,'wait',2,'granny'],[1,'wait',2,'tuber']]);st(5);shot('fun')
    c.close()
finally:s.kill()
