# 운영자 모드: 첫 화면에서 켜면 모든 가게, 끄면 원래대로, 오락실에서는 없음
import subprocess,time
from playwright.sync_api import sync_playwright as P
JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
s=subprocess.Popen(['python3','-m','http.server','8789','-d','/home/claude/foodstreet/dist'],stdout=-3,stderr=-3);time.sleep(.6)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  def page(q,vp=(1120,630)):
   g=b.new_context(viewport={'width':vp[0],'height':vp[1]}).new_page();g.set_default_timeout(40000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:300],flush=True))
   g.add_init_script('('+JS+")();if(!localStorage.getItem('yasik_solo'))localStorage.setItem('yasik_solo',JSON.stringify({money:82000,open:['bung','truck'],shops:{bung:{day:12,best:84000}}}))");go(g,q);return g
  def go(g,q):g.goto('http://localhost:8789/?'+q);g.wait_for_function('window.__g',polling=200);time.sleep(1.5);g.evaluate('__step(3,1/20)')
  ck=lambda g,q:g.evaluate("q=>{const e=document.querySelector(q);if(!e)return 0;e.click();return 1}",q)
  n=lambda g:g.evaluate("document.querySelectorAll('.sgs.op').length")
  def mp(g):ck(g,'#so');g.wait_for_selector('.mapv .shop',state='attached');g.evaluate('__step(3,1/20)')
  g=page('al=0');time.sleep(1);ok('첫 화면 단추',ck(g,'#opt')==1,g.evaluate("document.querySelector('#opt').textContent"));time.sleep(.6);g.screenshot(path='/tmp/v28/op1.png')
  mp(g);ok('열세 가게 모두 열림',n(g)==13,n(g));ck(g,'[data-k=hotel]');g.evaluate('__step(3,1/20)');ck(g,'[data-k=hotel]');g.wait_for_function("__g.st&&!__g.st.demo&&__g.st.shop==='hotel'",polling=100);ok('호텔 들어감',1)
  ok('돈 그대로',g.evaluate('__g.st.money')==82000);g.evaluate("window.dispatchEvent(new Event('pagehide'))")
  ok('연 가게 기록은 안 바뀜',g.evaluate("JSON.parse(localStorage.getItem('yasik_solo')).open.join()")=='bung,truck',g.evaluate("localStorage.getItem('yasik_solo').slice(0,120)"))
  go(g,'al=0');ck(g,'#opt');mp(g);ok('끄면 원래 두 곳',n(g)==2,n(g));go(g,'al=0');ck(g,'#opt')
  go(g,'al=0&from=arcade');ok('오락실: 첫 화면에 없음',g.evaluate("!document.querySelector('#opt')"));g.screenshot(path='/tmp/v28/op2.png');mp(g);ok('오락실: 잠긴 가게 그대로',n(g)==2,n(g));ck(g,'#bk');g.evaluate('__step(2,1/20)')
  go(g,'al=0');ok('오락실: 같은 창에서 계속 없음',g.evaluate("!document.querySelector('#opt')"));ck(g,'#bSnd');ok('오락실: 설정에도 없음',g.evaluate("!document.querySelector('#op')&&!!document.querySelector('.setb')"))
  g=page('al=0',(760,360));time.sleep(1.5);g.screenshot(path='/tmp/v28/op3.png');g=page('al=0',(400,860));time.sleep(1.5);g.screenshot(path='/tmp/v28/op4.png');b.close()
finally:s.kill()
