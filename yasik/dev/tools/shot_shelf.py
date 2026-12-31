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
    g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','chick','pizza','rest','buffet','motel','hotel'],shops:{}}));const mk=i=>({index:i,id:'P',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];if(%d>1)navigator.getGamepads=()=>GP"""%np)
    g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW||(a!==__g.W.S))return R.__r.call(R,a,b)}}")
    st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
    def shot(x):g.evaluate('window.DRAW=1');st(1);g.wait_for_timeout(250);g.screenshot(path=f'/tmp/{pre}_{x}.png');g.evaluate('window.DRAW=0');print(x,flush=True)
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    if np>1:
      for i in(0,1):g.evaluate(f"GP[{i}].buttons[5].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[5].pressed=false");st(2)
    g.evaluate("""([k,lv])=>{const{S,st:s}=__g;s.mb=0;s.day=5;s.seed=31;s.money=1e7;S.setHard(s,1);if(k!=='bung')for(const m of S.SHOPDEF[k].menu)S.sideSet(s,m,1);for(let i=0;i<lv;i++)S.expand(s);s.money=3e5}""",[k,lv]);st(3)
    g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.fx=[];__g.st.funT=1e9;__g.st.callT=1e9")
    g.evaluate("()=>{const s=__g.st;s.spawnT=1e9;s.cust=[];s.calls=[{id:901,o:['ck_yang','cola'],v:31200,p:26,km:1.2,m:0,ck:1,nm:1},{id:902,o:['ck_half'],v:22400,p:15,km:.8,m:1,ck:1}];const R=()=>({k:'bag',c:['ck_fri'],by:{}});s.dlv=[{id:19,no:41,o:['ck_fri'],v:21000,t:1,st:'go',rdy:R(),m:2,ck:1},{id:20,no:42,o:['ck_yang','ck_yang'],v:41000,t:1,st:'go',nm:1,m:0,ck:1},{id:22,no:43,o:['ck_half','fries'],v:29000,t:1,st:'go',rdy:R(),m:2,ck:1}];s.players.h.hold={k:'bag',c:['ck_yang','ck_yang'],by:{},nm:1};const k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='pc'),[x,y]=k.split(',').map(Number);__g.pos.x=x-.35;__g.pos.y=y+.5;__g.pos.dx=1;__g.pos.dy=0}");st(12);shot('shelf');g.evaluate("__g.st.players.h.hold=null;__g.st.players.h.pc=1");st(8);shot('calls');IT=[]
    if n[-1]=='1':g.evaluate("()=>{const s=__g.st;s.spawnT=1e9;s.cust=[];for(const k in s.tiles)if(s.tiles[k].t==='steak'){s.tiles[k].st='x'}s.players.h.hold={k:'burnt',f:'pasta'};__g.pos.x=1.9;__g.pos.y=6.4;__g.pos.dx=-1;__g.pos.dy=0}");st(20);shot('burnt');IT=[]
    for m in IT:
      k0=g.evaluate("m=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>s.tiles[k].t===m),[x,y]=k.split(',').map(Number),W=__g.S.W,H=__g.S.H,a=s.tiles[k];s.spawnT=1e9;s.cust=[];a.st='m';a.rp=2;a.p=0;const dx=x===0?1:x===W-1?-1:0,dy=y===0?1:y===H-1?-1:0;__g.pos.x=x+.5+dx*.85;__g.pos.y=y+.5+dy*.85;__g.pos.dx=-dx;__g.pos.dy=-dy;return k}",m);st(3);z=None
      for j in range(3):
        st(9);shot('t')
        im=Image.open(f'/tmp/{pre}_t.png').convert('RGB')
        if z is None:z=Image.new('RGB',(im.width,im.height*3//2))
        if j==0:z.paste(im.resize((im.width,im.height)),(0,0))
        r=g.evaluate("(()=>{const r=document.querySelector('#zoom').getBoundingClientRect();return[r.left,r.top,r.right,r.bottom,innerWidth]})()");q=im.width/r[4];c2=im.crop([int(v*q) for v in r[:4]]);h2=im.height//2;c2=c2.resize((im.width//3,h2));z.paste(c2,(j*im.width//3,im.height))
      z.save(f'/tmp/{pre}_{m}.png')
    c.close()
finally:s.kill()
