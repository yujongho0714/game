# 모든 가게·모든 음식 단계를 눌러 보며 나는 소리를 적음(소리 없는 동작 찾기)
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8879','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':640,'height':360});g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
  g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:9000000,open:['bung','truck','tang','cafe','burger','chick','pizza','rest','buffet','motel','hotel'],shops:{}}))""")
  for k in ['truck','tang','cafe','burger','chick','pizza','rest','buffet','motel','hotel']:
    g.goto('http://localhost:8879/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=()=>{};window.__sl=[];window.__lp={}}");st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d]);st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(1)
    g.evaluate("()=>{const{S,st:s}=__g;s.mb=0;s.day=3;s.money=1e9;for(let i=0;i<3;i++)S.expand(s);for(const m of S.SHOPDEF[s.shop].menu)S.sideSet(s,m,1)}");st(2);g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3);g.evaluate("__g.st.spawnT=__g.st.callT=__g.st.funT=1e9;__g.st.cust=[]");st(3)
    R=g.evaluate("""()=>{const{S,st:s}=__g,out=[],T=s.tiles,seen={};for(const k in T){const a=T[k],m=a.t;if(!S.TWO[m]||seen[m])continue;seen[m]=1;const[x,y]=k.split(',').map(Number),p=s.players.h;a.st='e';a.rp=0;a.n=0;a.p=0;let sig='',same=0;for(let i=0;i<40&&a.st!=='d';i++){s.cust=[];const nd=S.needAt(s,k,'h');p.hold=nd?{k:'ing',g:nd,c:['mu','sc']}:null;const h=S.hint(s,'h',k).g,st0=a.st+a.rp;__sl.length=0;if(h){S.grab(s,'h',k,1);__step(1,.03);out.push([m,st0,h,[...new Set(__sl.map(q=>Array.isArray(q)?q[0]:q))].join(' ')])}else{__step(6,.5)}}
      p.hold=null;__sl.length=0;S.grab(s,'h',k);__step(1,.03);out.push([m,a.st,'담기',[...new Set(__sl.map(q=>Array.isArray(q)?q[0]:q))].join(' ')]);p.hold=null}return out}""")
    print('##',k,len(R));cur=''
    for m,q,h,sn in R:
      if m!=cur:print(' -',m,end=': ');cur=m
      print(f"{h}[{sn or '없음!!'}]",end=' ');
    print(flush=True)
finally:s.kill()
