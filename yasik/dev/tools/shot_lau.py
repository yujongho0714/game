# 패스트푸드·배달·재밌는 일 화면: python3 tools/shot_v11.py [WxH] 접두어 이름,이름
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];L=sys.argv[3].split(',');PT=str(8500+W%89)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in L:
    k,lv=n.rstrip('0123'),int(n[-1]) if n[-1].isdigit() else 0;np=1;c=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.3);g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',n,str(e)[:300]))
    g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','pizza','rest','buffet','motel','hotel'],shops:{}}));const mk=i=>({index:i,id:'P',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];if(%d>1)navigator.getGamepads=()=>GP"""%np)
    g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW||(a!==__g.W.S))return R.__r.call(R,a,b)}}")
    st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
    def shot(x):g.evaluate('window.DRAW=1');st(1);g.wait_for_timeout(250);g.screenshot(path=f'/tmp/{pre}_{x}.png');g.evaluate('window.DRAW=0');print(x,flush=True)
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    if np>1:
      for i in(0,1):g.evaluate(f"GP[{i}].buttons[5].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[5].pressed=false");st(2)
    g.evaluate("""([k,lv])=>{const{S,st:s}=__g;s.mb=0;s.day=5;s.seed=31;s.money=1e7;S.setHard(s,1);if(k!=='bung')for(const m of S.SHOPDEF[k].menu)S.sideSet(s,m,1);for(let i=0;i<lv;i++)S.expand(s);s.money=3e5}""",[k,lv]);st(3)
    g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.fx=[];__g.st.funT=1e9;__g.st.callT=1e9")
    CU="""(l)=>{const s=__g.st,n=s.menu;s.spawnT=1e9;s.cust=l.map((q,i)=>({id:900+i,slot:q[0],o:q[4]||[n[i%n.length]],p:80,pm:90,st:q[1],t:q[2],v:i*91+5,...(q[3]?{sp:q[3]}:{})}))}"""
    m=g.evaluate("__g.st.tiles?Object.values(__g.st.tiles).filter(a=>a.t==='serve').length:4");ev=[]
    for i in range(m):ev.append([i,['wait','wait','happy','wait'][i%4],5 if i%4==2 and k!='hotel' and k!='motel' else 2])
    if k not in('truck','tang','bung','rest'):ev+=[[0,'happy',6 if k not in('hotel','motel') else 2.6],[1,'happy',7 if k not in('hotel','motel') else 1.8]]
    ev[-1 if k in('truck','tang','rest') else 3 if m>3 else 0][1:]=['come',.3]
    g.evaluate(CU,ev);g.evaluate("()=>{const s=__g.st;if(!s.tiles)return;for(const k in s.tiles){const a=s.tiles[k];if(a.t===\"lwash\"){a.st=\"r\";a.n=3;a.p=.2}if(a.t===\"ldry\"){a.st=\"d\";a.n=2;a.p=1}if(a.t===\"cartp\")a.i=null}s.players.h.hold={k:\"cart\",n:3,d:2}}");st(34);shot(n)
    c.close()
finally:s.kill()
