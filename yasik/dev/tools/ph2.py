import subprocess,time,sys,os
from playwright.sync_api import sync_playwright as P
os.chdir('/home/claude/foodstreet');os.makedirs('/tmp/ph',exist_ok=True)
s=subprocess.Popen(['python3','-m','http.server','8795','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
SZ={'open':(932,780),'cover':(880,374),'port':(780,932),'coverp':(374,880),'tv':(1280,720)}
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in sys.argv[2:]:
   W,H=SZ[n];g=b.new_page(viewport={'width':W,'height':H},has_touch=True);g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:400],flush=True))
   g.add_init_script('('+JS+")();localStorage.setItem('yasik_op','1')");g.goto('http://localhost:8795/?al=0');g.wait_for_function('window.__g',polling=200);ev=g.evaluate
   ev('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};window.DRAW=0}')
   st=lambda t:ev('n=>__step(n,1/30)',max(1,round(t*30)))
   st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=bung]');e&&e.click()})");print('a',flush=True);g.wait_for_function("__g.st&&!__g.st.demo",polling=100);print('b',flush=True);st(.1)
   CREW=os.environ.get('CREW')
   for sh in sys.argv[1].split(','):
     ev("()=>{const s=__g.st;s.phase='prep';s.cust=[];s.mb=0;document.querySelectorAll('#ui>*').forEach(e=>e.remove())}")
     if ev('__g.st.shop')!=sh:ev(f"__g.run({{k:'go',s:'{sh}'}},'h')");g.wait_for_function(f"__g.st.shop==='{sh}'",polling=100)
     st(.3)
     ev("()=>{const{S,st:s}=__g;s.mb=0;s.day=3;S.setReady(s,'h')}");st(.3)
     ev("()=>{document.querySelectorAll('#ui>*').forEach(e=>e.remove());const s=__g.st,M=s.menu;s.spawnT=s.callT=s.funT=1e9;s.cust=[0,1,2,3].map(i=>({id:900+i,slot:i,o:i%2?[M[i%M.length],M[(i+1)%M.length]]:[M[i%M.length]],p:i===3?15:80,pm:90,st:'wait',t:9,v:i*977+41,...(i===1?{sp:'rider',d:5}:i===0?{sp:'tuber'}:{})}));s.dlv=[{id:5,no:53,o:[M[0],M[1%M.length],M[2%M.length]],v:15800,st:'wait',pt:{c:[M[0]]}},{id:6,no:54,o:[M[1%M.length]],v:5000,st:'wait'}];Object.assign(s.players.h,{x:5.5,y:4.5,hold:{k:'bag',c:[M[0],M[1%M.length]],by:{h:1}},bk:s.shop==='bung'?[{k:'batter'}]:[{k:'ing',g:Object.values(s.tiles).find(a=>a.t.startsWith('ig_'))?.t.slice(3)||'egg'}]})}")
     if CREW:
      ev("()=>{const s=__g.st,S=__g.S;s.phase='prep';s.money=9e5;S.hire(s,Object.keys(S.rolesOf(s))[0]);S.hire(s,'serve');s.staff[0].lv=3;s.staff[0].x=4.5;s.phase='open';s.staff.forEach((w,i)=>{w.x=3.5+i*2;w.y=3.5})}")
     st(1)
     if CREW:ev("document.querySelector('#bCrew').click()")
     ev('window.DRAW=1');st(.07);g.screenshot(path=f'/tmp/ph/{n}_{sh}.png');print(n,ev("getComputedStyle(document.documentElement).getPropertyValue('--uz')"),flush=True);
   g.close()
finally:s.terminate()
