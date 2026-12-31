# 새 가게 화면: python3 tools/shot_shops.py 960x540 접두어 [가게,가게] [prep]
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];L=(sys.argv[3] if len(sys.argv)>3 else 'truck,tang,cafe,burger,pizza,rest,buffet,motel,hotel').split(',');PT=str(8300+W%97)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.5).new_page();g.set_default_timeout(90000)
  g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:m.type=='error' and print('CON',m.text[:200]));g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','pizza','rest','buffet','motel','hotel'],shops:{}}))");g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  def shot(n):g.wait_for_timeout(250);st(1);g.screenshot(path=f'/tmp/{pre}_{n}.png');print(n,flush=True)
  st(2);g.click('#so');g.wait_for_selector('.shop',timeout=90000);st(1);shot('map')
  for i,k in enumerate(L):
    if i:g.click('#mp');g.wait_for_selector('.shops')
    g.click(f'[data-s={k}]');g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",timeout=60000,polling=200);st(3)
    if k in('truck','cafe') or len(L)==1:shot(k+'_menu')
    for q in g.evaluate("[...document.querySelectorAll('.mbs button:not(.on)')].map(b=>b.dataset.s)"):g.click(f'.mbs [data-s={q}]');st(1)
    g.click('#n');st(3)
    if k=='truck':shot('loc');g.click('.lvs button');st(3)
    if i==0 or len(L)==1:shot(k+'_prep')
    g.evaluate("""()=>{const s=__g.st,S=[['p',0],['q',0],['a',0],['m',0],['f',0],['d',9],['d',9],['e',0]];let i=0;s.ready={};document.querySelector('.rdy .btn').click()}""");st(3)
    g.evaluate("""()=>{const s=__g.st,n=s.menu,K=Object.keys(s.tiles);let i=0;for(const k of K){const a=s.tiles[k];if(n.includes(a.t)){const S=['d','m','a','d','f','p','d','q'];let c=S[i++%8];const L={room:'epqmfd',suite:'epqmfd'}[a.t]||(__g.S.TWO[a.t].L.join('')+'d');if(!L.includes(c))c='d';a.st=c;a.p=.3;a.n=3;if(a.t==='room'||a.t==='suite')a.st=['d','z','e','q'][i%4],a.n=1}if(a.t==='tray')a.n=6-(i++%3)*2}
      const sl=Object.values(s.tiles).filter(a=>a.t==='serve').length;s.cust=[];for(let j=0;j<Math.min(4,sl);j++)s.cust.push({id:90+j,slot:j,o:[n[j%n.length],n[(j+1)%n.length]],p:80-j*18,pm:90,st:s.shop==='rest'&&j===1?'eat':'wait',t:3,v:j*77+3});s.spawnT=99;if(s.shop==='rest'){const t=Object.values(s.tiles).find(a=>a.slot===3);if(t){t.dt=1;s.cust=s.cust.filter(c=>c.slot!==3)}}
      s.players.h.hold={k:'bag',c:[n[0],n[1%n.length]]}}""");st(10);shot(k)
    g.evaluate("""()=>{const s=__g.st;s.players.h.hold=null;s.cust=[];s.time=9999;}""");st(8)
    for _ in range(9):
      if g.evaluate("__g.st.phase")=='prep':break
      g.evaluate("document.querySelector('#nx,#sk')?.click()");st(3)
    if g.query_selector('.mbd #n'):g.click('.mbd #n');st(3)
    if g.query_selector('.lvs'):g.click('.lvb #n');st(2)
finally:s.kill()
