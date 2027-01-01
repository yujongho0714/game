# 둘이 한 화면: python3 tools/shot_duo.py WxH 접두어 가게,가게
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];L=sys.argv[3].split(',');PT=str(8700+W%89)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0];M={'chick':('ck_fri','beer'),'rest':('steak','pasta'),'burger':('burger','fries')}
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in L:
    k,lv=n.rstrip('0123'),int(n[-1]) if n[-1].isdigit() else 0;c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',n,str(e)[:300]))
    g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','chick','pizza','rest','buffet','motel','hotel'],shops:{}}));const mk=i=>({index:i,id:'P',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP""")
    g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW||(a!==__g.W.S))return R.__r.call(R,a,b)}}")
    st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
    def shot(x):st(30);g.evaluate('window.DRAW=1');st(1);g.wait_for_timeout(250);g.screenshot(path=f'/tmp/{pre}_{n}_{x}.png');g.evaluate('window.DRAW=0');print(n,x,flush=True)
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    for i in(0,1):g.evaluate(f"GP[{i}].buttons[5].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[5].pressed=false");st(2)
    g.evaluate("([m,lv])=>{const{S,st:s}=__g;s.mb=0;s.day=5;s.seed=31;s.money=1e7;for(const x of m)S.sideSet(s,x,1);for(let i=0;i<lv;i++)S.expand(s);s.money=3e5}",[list(M[k]),lv]);st(3)
    g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.fx=[];__g.st.funT=1e9;__g.st.callT=1e9");shot('a')
    g.evaluate("""(m)=>{const s=__g.st,T=s.tiles,S=__g.S;s.cust=s.cust.slice(0,2);const at=(p,k)=>{const[x,y]=k.split(',').map(Number);const dx=x===0?1:x===S.W-1?-1:0,dy=y===0?1:y===S.H-1?-1:0;p.x=x+.5+dx*.85;p.y=y+.5+dy*.85;p.dx=-dx;p.dy=-dy};const k1=Object.keys(T).find(k=>T[k].t===m[0]),k2=Object.keys(T).find(k=>T[k].t===m[1]);T[k1].st='f';T[k1].rp=1;T[k2].st='p';T[k2].rp=1;at(__g.pos,k1);at(s.players.g,k2)}""",list(M[k]));shot('b')
    if k=='chick':g.evaluate("()=>{const s=__g.st,T=s.tiles,S=__g.S,k=Object.keys(T).find(k=>T[k].t==='ig_cold');S.grab(s,'h',k)}");shot('c')
    c.close()
finally:s.kill()
