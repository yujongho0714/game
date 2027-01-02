# 둘이 하기에서 폰: 패드 둘 한 화면, 폰 두 대(가짜 서버)
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8793','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
PH="const pinH=(c,p)=>{let a=2166136261;for(const q of c+':'+p+':yasik')a=Math.imul(a^q.charCodeAt(0),16777619)>>>0;return a.toString(36)};if(!localStorage.getItem('INI')){localStorage.setItem('INI','1');const L={skin:0,hair:'short',hc:3,out:'suit',oc:1,ap:-1,hat:'beret',tc:0,face:'cool',ex:'glass'},o={money:500000,open:['bung'],shops:{},sn:5,sat:1,pl:{h:{look:L,name:'하나',pin:pinH('248135','1111')},g:{look:{...L,hat:'crown'},name:'둘',pin:pinH('248135','2222')}}};localStorage.setItem('FB:248135/made','1');for(const k of['save','duo/save'])localStorage.setItem('FB:248135/'+k,JSON.stringify(JSON.stringify(o)));localStorage.setItem('yasik_code',JSON.stringify('248135'));localStorage.setItem('yasik_ok_248135','1');localStorage.setItem('yasik_solo_in',JSON.stringify('248135'))}"
IN="(()=>{const b=document.querySelector('.mapv .sgs.cur[data-s]');if(b&&b.dataset.s)b.click();return __g.st&&!__g.st.demo&&__g.st.players.h})()"
CALL="()=>{const s=__g.st;s.mb=0;s.day=3;s.ph.nx=0;__g.S.hire(s,'serve');__g.phoneCall({shop:'bung',who:'w1',kind:'stock',msg:'팥이 떨어졌어요',fix:{t:'바로 채우기',cost:3000,ic:'bean',how:'팥을 시키면 금방 와요',run:()=>{window.FX=(window.FX||0)+1}}})}"
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':960,'height':540})
  def page(pads,pre=''):
   g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]));g.add_init_script(PH+pre+";const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP="+('[mk(0),mk(1)]' if pads else '[]')+";navigator.getGamepads=()=>GP");g.goto('http://localhost:8793/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
   return g
  bt=lambda g,i,k:(g.evaluate(f'GP[{i}].buttons[{k}].pressed=true'),g.wait_for_timeout(300),g.evaluate(f'GP[{i}].buttons[{k}].pressed=false'),g.wait_for_timeout(300))
  A=page(1);
  for i in(0,1):bt(A,i,0)
  A.evaluate("document.querySelector('#du').click()");A.wait_for_function(IN+'&&__g.st.players.g');A.evaluate(CALL);A.wait_for_timeout(900);bt(A,1,4);ok('2P가 L1로 폰',A.evaluate("!!document.querySelector('.phw')&&document.body.classList.contains('hr')"));A.evaluate('window.DR=1');A.wait_for_timeout(700);A.screenshot(path='/tmp/r2s/duo.png');A.evaluate('window.DR=0')
  m=A.evaluate('__g.st.money');A.evaluate("document.querySelector('#phdo').click()");A.wait_for_timeout(400);ok('눌러서 해결',A.evaluate('window.FX')==1 and A.evaluate('__g.st.money')==m-3000);A.close()
  free="['duo/host','duo/guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k));"
  def num(g,v):
   for k in v:g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
   g.evaluate("document.querySelector('[data-k=확인]').click()");g.wait_for_timeout(300)
  def go(g,pin):
   g.evaluate("document.querySelector('#du').click()");g.wait_for_timeout(500)
   if g.evaluate("!!document.querySelector('.pinb')"):num(g,pin)
  A=page(0,free);go(A,'1111');A.wait_for_function(IN);ok('점장 없어도 폰 기록 이어짐',A.evaluate('!!__g.st.ph'));A.evaluate(CALL);B=page(0);go(B,'2222');A.bring_to_front();A.wait_for_function('__g.st.players.g');A.evaluate('__g.st.ph.nx=0');A.evaluate(CALL);A.wait_for_timeout(600);B.bring_to_front();B.wait_for_timeout(900);ok('둘째 폰도 울림',B.evaluate("__g.st.ph.q.length")==1,B.evaluate("document.querySelector('#phn').hidden"));B.evaluate("__g.PH.open()");B.wait_for_timeout(300);m=A.evaluate('__g.st.money');B.evaluate("document.querySelector('#phdo')&&document.querySelector('#phdo').click()");B.wait_for_timeout(300);A.bring_to_front();A.wait_for_timeout(500);ok('둘째 폰에서 눌러도 해결',A.evaluate('__g.st.ph.q.length')==0 and A.evaluate('__g.st.money')==m-3000,[m,A.evaluate('__g.st.money'),A.evaluate('window.FX')])
finally:s.kill()
