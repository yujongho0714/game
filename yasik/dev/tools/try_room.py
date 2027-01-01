# 가게 번호 248135: 한 화면 둘이 → 나중에 폰 두 대로 (가짜 서버 /tmp/distm)
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8789','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':640,'height':330})
  def page(pad,pre=''):
   g=c.new_page();g.set_default_timeout(40000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
   g.add_init_script(pre+"const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP="+('[mk(0),mk(1)]' if pad else '[]')+";navigator.getGamepads=()=>GP")
   g.goto('http://localhost:8789/');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}");g.wait_for_timeout(500);return g
  L2={'skin':0,'hair':'twin','hc':6,'out':'dino','oc':3,'ap':-1,'hat':'crown','tc':0,'face':'star','ex':'wing'}
  A=page(1,"if(!localStorage.getItem('yasik_solo')){localStorage.setItem('yasik_solo',JSON.stringify({money:54321,open:['bung'],shops:{}}));localStorage.setItem('yasik_look2',JSON.stringify("+json.dumps(L2)+"));localStorage.setItem('yasik_own',JSON.stringify({outdino:1,hatcrown:1}))}")
  for i in(0,1):A.evaluate(f'GP[{i}].buttons[0].pressed=true');A.wait_for_timeout(500);A.evaluate(f'GP[{i}].buttons[0].pressed=false');A.wait_for_timeout(300)
  def code(g,v):
   for k in v:g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
   g.evaluate("document.querySelector('[data-k=입장]').click()")
  A.evaluate("document.querySelector('#mk').click()");code(A,'248135');A.wait_for_selector('#nw');ok('없는 번호면 새로 만들기',True,A.inner_text('.dim2').replace('\n',' '));A.evaluate("document.querySelector('#ok').click()");A.wait_for_function("__g.st&&!__g.st.demo&&Object.keys(__g.st.players).length===2")
  ok('한 화면에 둘 다',True,A.evaluate("Object.keys(__g.st.players).join()"));ok('혼자 하던 돈 가져옴',A.evaluate('__g.st.money')==54321,A.evaluate('__g.st.money'));A.evaluate('__g.st.mb=0;__g.st.money=77000');A.wait_for_timeout(600)
  A.evaluate("document.querySelector('#bOut').click()");A.wait_for_timeout(900)
  for q in('#ok','#y'):
   if A.locator(q).count():A.evaluate(f"document.querySelector('{q}').click()");A.wait_for_timeout(700)
  sv=json.loads(A.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))||'{}'"));ok('2P 모습이 가게에 저장',(sv.get('pl')or{}).get('g',{}).get('look',{}).get('hair')=='twin',[sv.get('money'),list((sv.get('pl')or{}).keys())]);A.close()
  # 이제 폰 두 대
  A=page(0);A.evaluate("document.querySelector('#co').click()");A.wait_for_function("__g.st&&!__g.st.demo&&__g.st.players.h");A.evaluate('__g.st.mb=0');ok('혼자 다시 들어가도 이어짐',A.evaluate('__g.st.money')==77000,A.evaluate('__g.st.money'))
  B=page(0,"localStorage.setItem('yasik_look',JSON.stringify({skin:0,hair:'bob',hc:1,out:'sweat',oc:7,ap:8,hat:'none',tc:0,face:'smile',ex:'none'}));localStorage.setItem('yasik_own','{}');localStorage.removeItem('yasik_code');localStorage.removeItem('yasik_pl_248135');localStorage.removeItem('yasik_bak_248135');")
  B.evaluate("document.querySelector('#jn').click()");code(B,'248135');B.wait_for_selector('.pkc');B.evaluate('window.DR=1');B.wait_for_timeout(500);B.screenshot(path='/tmp/v19/room.png');B.evaluate("document.querySelector('.pkc [data-w=g]').click()")
  A.bring_to_front();A.wait_for_function("__g.st.players.g",timeout=25000);ok('와이프 폰이 2P 캐릭터로 들어옴',A.evaluate("__g.st.players.g.look.hair+','+__g.st.players.g.look.hat")=='twin,crown');B.bring_to_front();B.wait_for_function("__g.st&&__g.st.players&&__g.st.players.g");ok('돈도 같음',B.evaluate('__g.st.money')==A.evaluate('__g.st.money'),B.evaluate('__g.st.money'));ok('산 옷도 내려받음',B.evaluate("JSON.parse(localStorage.getItem('yasik_own')).outdino")==1)
  B.close();
  # 돈이 사라지지 않는지: 갑자기 꺼짐, 서버 저장 없어짐·깨짐, 자리 뺏김
  sv=lambda g:json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))||'{}'"))
  def enter(g):g.evaluate("document.querySelector('#co').click()");g.wait_for_function("__g.st&&!__g.st.demo&&__g.st.players.h");g.evaluate('__g.st.mb=0');return g.evaluate('__g.st.money')
  A.evaluate("__g.st.money=88000");A.evaluate("if(__g.st.phase==='prep')for(const w in __g.st.players)__g.S.setReady(__g.st,w)");A.wait_for_timeout(1500);ph=A.evaluate('__g.st.phase');A.evaluate("__g.st.rev=5500");A.reload();A.evaluate("localStorage.removeItem('FB:248135/host');localStorage.removeItem('FB:248135/guest')");A.close()
  A=page(0);m=enter(A);ok('장사 중에 갑자기 꺼져도 번 돈까지 남음',m==93500,[ph,m])
  A.evaluate("__g.st.money=99000");A.close();
  A=page(0);A.evaluate("localStorage.removeItem('FB:248135/host');localStorage.removeItem('FB:248135/save')");m=enter(A);ok('서버 저장이 없어져도 폰 복사본으로',m>=93500,m);A.close()
  A=page(0);A.evaluate("localStorage.removeItem('FB:248135/host');localStorage.setItem('FB:248135/save',JSON.stringify('{깨진 글자'))");m=enter(A);ok('서버 저장이 깨져도',m>=93500,m)
  A.evaluate("__g.st.money=1");C=c.new_page();C.goto('http://localhost:8789/style.css');C.evaluate("v=>{localStorage.setItem('FB:248135/save',JSON.stringify(JSON.stringify({money:150000,open:['bung'],shops:{},sn:9999})));localStorage.setItem('FB:248135/host',JSON.stringify({id:'other'}))}",0);A.bring_to_front();A.wait_for_timeout(1500);A.close();m=json.loads(json.loads(C.evaluate("localStorage.getItem('FB:248135/save')")))['money'];ok('자리를 뺏긴 폰이 옛날 돈으로 안 덮어씀',m==150000,m)
  A=page(0);A.evaluate("localStorage.removeItem('FB:248135/host')");m=enter(A);ok('나중 저장을 고름',m==150000,m);A.close()
  # 새 폰이 혼자 먼저 들어올 때
  A=page(0,"['yasik_pl_248135','yasik_bak_248135','FB:248135/host'].forEach(k=>localStorage.removeItem(k));localStorage.setItem('yasik_look',JSON.stringify({skin:0,hair:'bob',hc:1,out:'sweat',oc:7,ap:8,hat:'none',tc:0,face:'smile',ex:'none'}));localStorage.setItem('FB:248135/save',JSON.stringify(JSON.stringify({money:160000,open:['bung'],shops:{},sn:10000,pl:{h:{look:{hair:'dandy'},name:'가'},g:{look:{skin:0,hair:'twin',hc:6,out:'dino',oc:3,ap:-1,hat:'crown',tc:0,face:'star',ex:'wing'},name:'나'},own:{},coin:5}})));");A.evaluate("document.querySelector('#jn').click()");code(A,'248135');A.wait_for_selector('.pkc');A.evaluate("document.querySelector('.pkc [data-w=g]').click()");A.wait_for_function("__g.st&&!__g.st.demo&&__g.st.players.h");ok('새 폰이 혼자 먼저 와도 2P 캐릭터와 돈',A.evaluate("__g.st.players.h.look.hat+__g.st.money")=='crown160000',A.evaluate("__g.st.players.h.look.hat+__g.st.money"));A.close();A=page(0);sx=sv(A)['pl'];ok('1P 모습은 그대로',sx['h']['name']=='가' and sx['g']['look']['hat']=='crown',[sx['h']['name'],sx['g']['name']]);A.evaluate("localStorage.removeItem('yasik_who_248135')");A.close()
  # 혼자 하기, 새로 켜기 세 번
  L=[]
  for i in range(3):
   A=page(0);A.evaluate("document.querySelector('#so').click()");A.wait_for_selector('.shop');A.evaluate("document.querySelector('[data-s=bung]').click()");A.wait_for_function("__g.st&&!__g.st.demo");L.append(A.evaluate('__g.st.money'));A.evaluate("__g.st.mb=0;__g.st.money+=1000");A.close()
  ok('혼자 하기도 계속 쌓임',L==[54321,55321,56321],L)
finally:s.kill()
