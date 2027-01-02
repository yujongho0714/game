# 혼자 하기와 둘이 하기 저장 나누기
# 가게 번호 + 내 번호, 돈 안 사라지기 (가짜 서버 /tmp/distm)
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8791','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
CD='248135';L1={'skin':0,'hair':'wolf','hc':3,'out':'suit','oc':1,'ap':-1,'hat':'beret','tc':0,'face':'cool','ex':'glass'};L2={'skin':0,'hair':'twin','hc':6,'out':'dino','oc':3,'ap':-1,'hat':'crown','tc':0,'face':'star','ex':'wing'}
SEED="if(!localStorage.getItem('yasik_solo')&&!localStorage.getItem('FB:248135/made')){localStorage.setItem('yasik_solo',JSON.stringify({money:54321,open:['bung'],shops:{}}));localStorage.setItem('yasik_look',JSON.stringify("+json.dumps(L1)+"));localStorage.setItem('yasik_look2',JSON.stringify("+json.dumps(L2)+"));localStorage.setItem('yasik_own',JSON.stringify({outdino:1,hatcrown:1}))}"
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':640,'height':330})
  def page(pad=0,pre=''):
   g=c.new_page();g.set_default_timeout(25000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
   g.add_init_script(SEED+pre+";const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP="+('[mk(0),mk(1)]' if pad else '[]')+";navigator.getGamepads=()=>GP")
   g.goto('http://localhost:8791/?al=0',timeout=60000);g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}");g.wait_for_timeout(300)
   if pad:
    for i in(0,1):g.evaluate(f'GP[{i}].buttons[0].pressed=true');g.wait_for_timeout(400);g.evaluate(f'GP[{i}].buttons[0].pressed=false');g.wait_for_timeout(200)
   return g
  def num(g,v,end):
   for k in v:g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
   g.evaluate(f"document.querySelector('[data-k={end}]').click()");g.wait_for_timeout(250)
  IN="(()=>{const b=document.querySelector('.mapv .sgs.cur[data-s]');if(b&&b.dataset.s&&!window.NOPICK)b.click();return __g.st&&!__g.st.demo&&__g.st.players.h})()";look=lambda g,w='h':g.evaluate(f"__g.st.players.{w}.look.hat");sv=lambda g:json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))||'{}'"));free="['host','guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k))"
  def go(g,pin='2222'):g.evaluate("document.querySelector('#co').click()");g.wait_for_selector('.pinb');num(g,pin,'확인');g.wait_for_function(IN);g.evaluate('__g.st.mb=0');return g.evaluate('__g.st.money')
  OLD=json.dumps(json.dumps({'money':777000,'open':['bung','tang'],'shops':{'bung':{'day':9}},'sn':50,'sat':1,'pl':{'h':{'look':L1,'name':'하나','pin':None},'g':{'look':L2,'name':'둘','pin':None}}}))
  PH="const pinH=(c,p)=>{let a=2166136261;for(const q of c+':'+p+':yasik')a=Math.imul(a^q.charCodeAt(0),16777619)>>>0;return a.toString(36)};"
  INIT=PH+"if(!localStorage.getItem('INI')){localStorage.setItem('INI','1');const o=JSON.parse("+OLD+");o.pl.h.pin=pinH('248135','1111');o.pl.g.pin=pinH('248135','2222');localStorage.setItem('FB:248135/made','1');localStorage.setItem('FB:248135/save',JSON.stringify(JSON.stringify(o)));localStorage.setItem('yasik_code',JSON.stringify('248135'));localStorage.setItem('yasik_solo_in',JSON.stringify('248135'));localStorage.setItem('yasik_ok_248135','1');localStorage.setItem('FB:v123456',JSON.stringify({h:'x',m:0}))}"
  free="['host','guest','duo/host','duo/guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k));"
  raw=lambda g,k:g.evaluate("k=>JSON.parse(localStorage.getItem('FB:248135/'+k)||'null')",k)
  A=page(1,INIT+free);A.evaluate("window.DR=1");A.wait_for_timeout(300);A.screenshot(path='/tmp/w_title.png');A.evaluate("window.DR=0");s0=raw(A,'save')
  A.evaluate("document.querySelector('#du').click()");A.wait_for_function(IN+'&&__g.st.players.g');ok('둘이 하기는 새 가게 0원, 첫날',A.evaluate('[__g.st.money,__g.st.day]')==[0,1],A.evaluate('[__g.st.money,__g.st.day]'));ok('캐릭터는 그대로',look(A)=='beret' and look(A,'g')=='crown')
  A.evaluate('__g.st.mb=0;__g.st.money=5000');ok('혼자 저장은 한 글자도 안 바뀜',raw(A,'save')==s0);A.close()
  A=page(1,free);ok('나가도 혼자 저장 그대로',raw(A,'save')==s0);m=go(A,'1111');ok('혼자 하기 돈·날짜 그대로',m==777000 and A.evaluate('__g.st.day')==9,[m,A.evaluate('__g.st.day')]);A.wait_for_timeout(900);ok('혼자 하기에는 2P 없음',not A.evaluate('!!__g.st.players.g'))
  A.evaluate("__g.run({k:'safe',d:'in',no:'123456',h:'x',m:10000},'h')");A.wait_for_timeout(800);ok('금고에 1만원 넣음',A.evaluate('__g.st.money')==767000 and A.evaluate("JSON.parse(localStorage.getItem('FB:v123456')).m")==10000);ok('옛 가게 복사본 있음',A.evaluate("JSON.parse(localStorage.getItem('yasik_keep_248135')).money")==777000)
  # 혼자 하는 동안 다른 폰에서 둘이 하기
  B=page(1,"['duo/host','duo/guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k));");B.evaluate("document.querySelector('#du').click()");B.wait_for_function(IN+'&&__g.st.players.g');ok('둘이 가게 돈 이어짐',B.evaluate('__g.st.money')==5000,B.evaluate('__g.st.money'));B.evaluate('__g.st.mb=0')
  B.evaluate("__g.run({k:'safe',d:'out',no:'123456',h:'x',m:10000},'h')");B.wait_for_timeout(800);ok('둘이 가게로 1만원 꺼냄',B.evaluate('__g.st.money')==15000 and B.evaluate("JSON.parse(localStorage.getItem('FB:v123456')).m")==0,B.evaluate('__g.st.money'))
  n=B.evaluate("Object.keys(__g.st.tiles).length");B.evaluate("__g.run({k:'safe',d:'in',no:'123456',h:'x',t:'counter'},'h')");B.wait_for_timeout(500);ok('둘이 가게 기구는 안 옮겨짐',B.evaluate("Object.keys(__g.st.tiles).length")==n and not B.evaluate("JSON.parse(localStorage.getItem('FB:v123456')).it"))
  B.close();A.bring_to_front();A.close()
  # 같은 사람이 번호로 둘째 폰에서 둘이 하기에 들어옴
  A=page(0,free);A.evaluate("document.querySelector('#du').click()");A.wait_for_selector('.pinb');num(A,'1111','확인');A.wait_for_function(IN);A.evaluate('__g.st.mb=0');B=page(0,"");B.evaluate("document.querySelector('#du').click()");B.wait_for_selector('.pinb');num(B,'2222','확인');A.bring_to_front();A.wait_for_function('__g.st.players.g');ok('폰 두 대로 둘이 하기',look(A)=='beret' and look(A,'g')=='crown' and A.evaluate('__g.st.money')==15000)
  B.close();A.close();A=page(0,free);m=go(A,'1111');ok('다시 혼자, 767000원',m==767000,m)
  B=page(0,"");B.evaluate("document.querySelector('#co').click()");B.wait_for_selector('#du',state='detached');B.wait_for_selector('#du',state='attached',timeout=40000);ok('혼자 하는 중엔 다른 폰이 못 들어옴',not B.evaluate('!!(__g.st&&!__g.st.demo)'));ok('먼저 하던 사람은 그대로',A.evaluate('__g.st.money')==767000)
finally:s.kill()
