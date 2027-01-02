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
   ok=lambda a,c,x='':print('맞음' if c else '틀림',a,x,flush=True)
   sh=sys.argv[1]
   if sh!='bung':ev("()=>{const s=__g.st;s.phase='prep';s.cust=[];s.mb=0}");ev(f"__g.run({{k:'go',s:'{sh}'}},'h')");g.wait_for_function(f"__g.st.shop==='{sh}'",polling=100)
   ev("()=>{const s=__g.st;s.mb=0;s.day=5;s.money=3e6;__g.S.hire(s,Object.keys(__g.S.rolesOf(s))[0]);__g.S.hire(s,'serve');document.querySelectorAll('#ui>*').forEach(e=>e.remove())}");ev('window.DRAW=1');g.wait_for_timeout(300);st(.4);g.wait_for_timeout(300);st(.2);g.screenshot(path=f'/tmp/ph/m_{n}_{sh}_prep.png')
   for a,tx in ev("[...document.querySelectorAll('.gd,#tools button,#hud button')].filter(b=>b.offsetParent).map(b=>[b.id,b.textContent])"):print(a,tx,end=' / ')
   print()
   bx=ev("""()=>{const L=[...document.querySelectorAll('.gd,#tools .tb,.ptop,.rdy .btn')].filter(b=>b.offsetParent).map(b=>[b.id||b.textContent.slice(0,8),b.getBoundingClientRect()]),o=[];for(const[i,r]of L){if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)o.push(i+' 화면 밖');for(const[k,q]of L)if(i<k&&r.left<q.right-3&&q.left<r.right-3&&r.top<q.bottom-3&&q.top<r.bottom-3)o.push(i+'×'+k)}return o}""");ok('준비 화면 안 겹침',not bx,bx)
   ev('window.DRAW=0');ev("__g.S.setReady(__g.st,'h')");st(3);ev("()=>{const s=__g.st;s.spawnT=0}");st(6)
   ev('window.DRAW=1');st(.07);g.screenshot(path=f'/tmp/ph/m_{n}_{sh}_open.png');ok('장사 중',ev('__g.st.phase')=='open')
   bx=ev("""()=>{const L=[...document.querySelectorAll('#tools .tb,#daytag,#sales,#bills .bl2,#cstrip .cc,#hud button,.phb,#phn')].filter(b=>b.offsetParent||getComputedStyle(b).position==='fixed').map(b=>[b.id||b.className||b.textContent.slice(0,8),b.getBoundingClientRect()]).filter(q=>q[1].width>2),o=[];for(const[i,r]of L){for(const[k,q]of L)if(r!==q&&r.left<q.right-5&&q.left<r.right-5&&r.top<q.bottom-5&&q.top<r.bottom-5)o.push(i+'×'+k)}return o}""");ok('장사 화면 안 겹침',not bx,bx)
   ev("__g.FRT&&document.querySelector('#bFront,.frb,[data-front]')");ev("window.DRAW=1")
   print(ev("Object.keys(__g.FRT).join()+' | '+Object.keys(__g.PH).join()+' | '+[...document.querySelectorAll('#tools button')].map(b=>b.id+':'+b.textContent).join()"))
   g.close()
finally:s.terminate()
