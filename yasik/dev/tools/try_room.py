# 가게 번호 + 내 번호, 돈 안 사라지기 (가짜 서버 /tmp/distm)
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8789','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
CD='248135';L1={'skin':0,'hair':'wolf','hc':3,'out':'suit','oc':1,'ap':-1,'hat':'beret','tc':0,'face':'cool','ex':'glass'};L2={'skin':0,'hair':'twin','hc':6,'out':'dino','oc':3,'ap':-1,'hat':'crown','tc':0,'face':'star','ex':'wing'}
SEED="if(!localStorage.getItem('yasik_solo')&&!localStorage.getItem('FB:248135/made')){localStorage.setItem('yasik_solo',JSON.stringify({money:54321,open:['bung'],shops:{}}));localStorage.setItem('yasik_look',JSON.stringify("+json.dumps(L1)+"));localStorage.setItem('yasik_look2',JSON.stringify("+json.dumps(L2)+"));localStorage.setItem('yasik_own',JSON.stringify({outdino:1,hatcrown:1}))}"
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':640,'height':330})
  def page(pad=0,pre=''):
   g=c.new_page();g.set_default_timeout(25000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
   g.add_init_script(SEED+pre+";const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP="+('[mk(0),mk(1)]' if pad else '[]')+";navigator.getGamepads=()=>GP")
   g.goto('http://localhost:8789/?al=0',timeout=60000);g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}");g.wait_for_timeout(300)
   if pad:
    for i in(0,1):g.evaluate(f'GP[{i}].buttons[0].pressed=true');g.wait_for_timeout(400);g.evaluate(f'GP[{i}].buttons[0].pressed=false');g.wait_for_timeout(200)
   return g
  def num(g,v,end):
   for k in v:g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
   g.evaluate(f"document.querySelector('[data-k={end}]').click()");g.wait_for_timeout(250)
  IN="(()=>{const b=document.querySelector('.mapv .sgs.cur[data-s]');if(b&&b.dataset.s&&!window.NOPICK)b.click();return __g.st&&!__g.st.demo&&__g.st.players.h})()";look=lambda g,w='h':g.evaluate(f"__g.st.players.{w}.look.hat");sv=lambda g:json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))||'{}'"));free="['host','guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k))"
  def go(g,pin='2222'):g.evaluate("document.querySelector('#co').click()");g.wait_for_selector('.pinb');num(g,pin,'확인');g.wait_for_function(IN);g.evaluate('__g.st.mb=0');return g.evaluate('__g.st.money')
  A=page(1);A.evaluate("document.querySelector('#mk').click()");num(A,CD,'입장');A.wait_for_selector('#nw');A.evaluate("document.querySelector('#ok').click()");A.wait_for_selector('.pinb');A.evaluate('window.DR=1');A.wait_for_timeout(300);A.screenshot(path='/tmp/v19/pin.png');A.evaluate('window.DR=0');num(A,'1111','확인');A.wait_for_timeout(300);num(A,'1111','확인');ok('같은 번호는 안 됨','2P' in A.inner_text('.pinb h2'));num(A,'2222','확인');A.wait_for_function(IN+'&&__g.st.players.g')
  ok('번호 정하고 둘 다 들어감',look(A)=='beret' and look(A,'g')=='crown',[look(A),look(A,'g')]);ok('혼자 하던 돈',A.evaluate('__g.st.money')==54321);A.evaluate('__g.st.mb=0;__g.st.money=77000');A.close()
  A=page(1,free+';');A.evaluate("document.querySelector('#co').click()");A.wait_for_function(IN+'&&__g.st.players.g');ok('다음부터 둘이면 안 묻고 바로',A.evaluate('__g.st.money')==77000);A.close()
  A=page(0,free+';');m=go(A,'2222');ok('혼자, 둘째 번호 → 둘째 캐릭터, 같은 돈',look(A)=='crown' and m==77000,[look(A),m]);A.close();A=page(0,free+';');q=sv(A)['pl'];ok('첫째 모습 그대로',q['h']['look']['hat']=='beret' and q['g']['look']['hat']=='crown',[q['h']['look']['hat'],q['g']['look']['hat']]);m=go(A,'1111');ok('첫째 번호 → 첫째 캐릭터',look(A)=='beret');A.evaluate("__g.S.setReady(__g.st,'h')");A.wait_for_timeout(800);A.evaluate('__g.st.rev=5500');A.close()
  A=page(0,free+';');m=go(A);ok('장사 중 갑자기 꺼도 번 돈까지',m==82500,m);A.close()
  A=page(0,free+";localStorage.removeItem('FB:248135/save');");m=go(A);ok('서버 저장이 없어져도',m>=82500 and look(A)=='crown',m);A.close()
  A=page(0,free+";localStorage.setItem('FB:248135/save',JSON.stringify('{깨진'));");m=go(A);ok('서버 저장이 깨져도',m>=82500,m);A.close()
  # 우리 가게: 골목에서 먼저 고르고, 뒤로 가면 자리도 비워짐
  A=page(0,free+";window.NOPICK=1;");A.evaluate("document.querySelector('#co').click()");A.wait_for_selector('.pinb');num(A,'2222','확인');A.wait_for_selector('.mapv .sgs',state='attached');ok('우리 가게도 고르는 화면부터',A.evaluate("__g.st.demo&&document.querySelector('.mapv .mny').textContent"),A.evaluate("document.querySelector('.mapv .mny').textContent"));S0=A.evaluate("localStorage.getItem('yasik_solo')")
  A.evaluate("document.querySelector('#bk').click()");A.wait_for_selector('#co',state='attached');ok('뒤로 가면 첫 화면, 자리 비움',not A.evaluate("localStorage.getItem('FB:248135/host')"),A.evaluate("localStorage.getItem('FB:248135/host')"))
  A.evaluate("document.querySelector('#opt').click();document.querySelector('#co').click()");A.wait_for_timeout(400)
  if A.locator('.pinb').count():num(A,'2222','확인')
  A.wait_for_selector('.mapv .sgs',state='attached');A.evaluate("[1,2,3].forEach(()=>{const b=document.querySelector('[data-k=pizza]');b&&b.click()})");A.wait_for_function("__g.st&&!__g.st.demo&&__g.st.shop==='pizza'");A.wait_for_timeout(1200);ok('고른 가게로 들어감, 돈 그대로',A.evaluate('__g.st.money')>=82500 and A.evaluate("localStorage.getItem('yasik_solo')")==S0,A.evaluate('__g.st.money'));A.evaluate("localStorage.setItem('yasik_op','0')");A.close()
  # 새 폰: 이 폰의 기록을 모두 지우고
  NEW="for(const k of Object.keys(localStorage))if(k.startsWith('yasik_'))localStorage.removeItem(k);"
  A=page(0,free+';');m=go(A,'2222');B=page(0,NEW);B.evaluate("document.querySelector('#jn').click()");num(B,CD,'입장');B.wait_for_selector('.pinb');num(B,'9999','확인');ok('틀린 번호는 못 들어감',B.locator('.pinb').count()==1);B.close();B=page(0,NEW+"localStorage.removeItem('FB:248135/guest');");B.evaluate("document.querySelector('#jn').click()");num(B,CD,'입장');B.wait_for_selector('.pinb');num(B,'1111','확인');A.bring_to_front();A.wait_for_function('__g.st.players.g');ok('새 폰 첫째 번호 → 첫째 캐릭터로 같이',look(A,'g')=='beret' and look(A)=='crown',[look(A),look(A,'g')]);B.bring_to_front();B.wait_for_function('__g.st&&__g.st.players&&__g.st.players.g');ok('돈 같음, 산 옷 받음',B.evaluate('__g.st.money')==m and B.evaluate("JSON.parse(localStorage.getItem('yasik_own')).outdino")==1);B.close();A.close()
  A=page(0,NEW+free+";");A.evaluate("document.querySelector('#jn').click()");num(A,CD,'입장');A.wait_for_selector('.pinb');num(A,'1111','확인');A.wait_for_function(IN);ok('새 폰이 혼자 먼저 와도',look(A)=='beret' and A.evaluate('__g.st.money')==m,A.evaluate('__g.st.money'));A.close()
finally:s.kill()
