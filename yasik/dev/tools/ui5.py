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
   def pic(k,dr=.4):
    ev('window.DRAW=1');st(.1);g.wait_for_timeout(700);st(dr);g.screenshot(path=f'/tmp/ph/w_{k}.png');ev('window.DRAW=0')
   ev("()=>{const s=__g.st;s.mb=0;s.day=5;s.money=3e6;s.up.au_robo=0;__g.S.hire(s,Object.keys(__g.S.rolesOf(s))[0]);__g.S.hire(s,'serve');document.querySelectorAll('#ui>*').forEach(e=>e.remove())}");ev('window.DRAW=1');g.wait_for_timeout(200);st(.3);ev('window.DRAW=0')
   ev("document.querySelector('#rm4').click()");st(.1);ok('자동 가게 창',g.locator('.rmw').count()==1);pic('auto');ev("document.querySelector('.rmw #go').click()");st(.5);ok('시험 영업 시작',ev('__g.RM.on'),ev('__g.st.demo'));m0=ev('__g.RM.real().money')
   for _ in range(60):
    st(4)
    if not ev('__g.RM.on'):break
   ok('시험 영업 끝, 돈 그대로',not ev('__g.RM.on') and ev('__g.st.money')==m0,[ev('__g.st.money'),m0]);pic('trial');print(g.inner_text('#ui')[:200].replace(chr(10),' '));ev("document.querySelector('#ui #n')?.click()");st(.3)
   r=ev("__g.PH.open()");st(.2);pic('phone');print('폰',g.inner_text('#ui')[:160].replace(chr(10),' '));ev("[...document.querySelectorAll('#ui button')].filter(b=>/닫기|끄기|넣기/.test(b.textContent)).pop()?.click()");st(.3);print('남은 창',ev("document.querySelectorAll('#ui .mid,#ui .dimbg').length"))
   ok('가게 앞 열림',ev('__g.FRT.open()'));st(1);ev("()=>{const s=__g.st;__g.run({k:'wt',a:'buy',t:'tent'},'h')}");st(1);pic('front',1);print('가게 앞',g.inner_text('body')[-300:].replace(chr(10),' '));ev('__g.FRT.close()');st(1)
   ev("()=>{const s=__g.st;document.querySelectorAll('#ui>*').forEach(e=>e.remove());for(const p of Object.values(s.players))p.lift=null;__g.S.setReady(s,'h')}");st(1);ok('그 뒤 장사 시작',ev('__g.st.phase')=='open',ev("document.querySelector('#toast').textContent"));st(20);ok('20초 장사 이상 없음',ev('__g.st.time')>18)
   g.close()
finally:s.terminate()
