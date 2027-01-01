# 재료 들기 화면: python3 tools/shot_ing.py WxH 접두어 가게:음식:단계:몇번:든것,…
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];L=sys.argv[3].split(',');PT=str(8600+W%89)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in L:
    k,m,q,rp,hg=n.split(':');c=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.3);g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',n,str(e)[:300]))
    g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','chick','pizza','rest','buffet','motel','hotel'],shops:{}}))""")
    g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW||(a!==__g.W.S))return R.__r.call(R,a,b)}}")
    st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    g.evaluate("()=>{const{S,st:s}=__g;s.mb=0;s.day=5;s.seed=31;s.money=9e5;if(s.shop==='chick')S.sideSet(s,'beer',1)}");st(2)
    g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.fx=[];__g.st.funT=1e9;__g.st.callT=1e9")
    g.evaluate("""([m,q,rp,hg])=>{const s=__g.st,T=s.tiles,k=Object.keys(T).find(k=>T[k].t===m),W=__g.S.W,H=__g.S.H;s.players.h.lk=k;const a=T[k];a.st=q;a.rp=+rp;a.p=0;const at=hg[0]==='@'?Object.keys(T).find(k=>T[k].t==='ig_'+hg.slice(1)):k,[x,y]=at.split(',').map(Number);if(hg&&hg[0]!=="@"&&hg!=="*")s.players.h.hold={k:'ing',g:hg};const dx=x===0?1:x===W-1?-1:0,dy=y===0?1:y===H-1?-1:0;__g.pos.x=x+.5+dx*.85;__g.pos.y=y+.5+dy*.85;__g.pos.dx=-dx;__g.pos.dy=-dy}""",[m,q,rp,hg]);st(14)
    if hg=='*':
      g.evaluate("()=>{const s=__g.st,S=__g.S,T=s.tiles,k=Object.keys(T).find(k=>T[k].t==='ig_cold'),[x,y]=k.split(',').map(Number);s.players.h.hold=null;__g.pos.x=x===0?1.45:S.W-1.45;__g.pos.y=y+.5;__g.pos.dx=x===0?-1:1;__g.pos.dy=0;S.grab(s,'h',k)}");st(24);KB=len(sys.argv)>4 and (g.keyboard.press('ArrowDown'),st(3),g.keyboard.press('ArrowDown'),st(12))
    g.evaluate('window.DRAW=1');st(1);g.wait_for_timeout(250);f=f'/tmp/{pre}_{k}_{m}_{q}{rp}.png';g.screenshot(path=f);print(f,flush=True);c.close()
finally:s.kill()
