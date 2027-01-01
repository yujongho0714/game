# 듀얼센스 흉내: 키를 R2 로 바꾸고 냉장고를 패드만으로 열기·고르기·꺼내기·닫기
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8877','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
def ok(n,c,x=''):print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1280,'height':720});g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','chick'],shops:{}}));const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP""")
  g.goto('http://localhost:8877/');g.wait_for_function('window.__g',polling=200);st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
  def hit(i,k,n=2):g.evaluate(f"GP[{i}].buttons[{k}].pressed=true");st(n);g.evaluate(f"GP[{i}].buttons[{k}].pressed=false");st(3)
  P1=lambda e:g.evaluate('()=>{const s=__g.st,p=s.players.h,q=s.players.g;return '+e+'}')
  st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate("document.querySelector('[data-s=chick]').click()");g.wait_for_function("__g.st&&__g.st.shop==='chick'",polling=100);st(1);hit(0,5);hit(1,5);ok('패드 둘 연결',P1('!!q'))
  g.evaluate("[...document.querySelectorAll('#tools button')].find(b=>b.textContent.includes('설정')).click()");st(3);g.evaluate("document.querySelector('#gpb').click()");st(3)
  g.evaluate("document.querySelector('[data-t=\"0\"]').click()");g.evaluate("document.querySelector('[data-k=\"0,grab\"]').click()");st(2);hit(0,12);ok('방향키로는 안 바뀜',g.evaluate("!!document.querySelector('.wt')"));hit(0,7);ok('잡기가 R2',g.evaluate("document.querySelector('[data-k=\"0,grab\"] em').textContent")=='R2')
  g.evaluate("document.querySelector('[data-t=\"1\"]').click()");st(1);g.evaluate("document.querySelector('[data-k=\"1,act\"]').click()");st(2);hit(1,3);ok('2P 는 따로(놓기 세모)',json.loads(g.evaluate("JSON.stringify([...document.querySelectorAll('[data-k]')].map(e=>e.querySelector('svg')?.classList[1]||e.querySelector('em')?.textContent))"))[1]=='t');g.screenshot(path='/tmp/pad2.png')
  g.evaluate("document.querySelector('#n').click()");st(2);g.evaluate("[...document.querySelectorAll('#ui button')].filter(b=>b.textContent==='닫기').pop()?.click()");st(3)
  g.evaluate("for(const i in __g.st.players)__g.S.setReady(__g.st,i)");st(3)
  g.evaluate("()=>{const s=__g.st,S=__g.S,T=s.tiles;s.spawnT=s.callT=s.funT=1e9;s.fx=[];s.cust=[{id:900,slot:1,o:['ck_fri','dk_cola'],p:80,pm:90,st:'wait',t:2,v:96}];const k=Object.keys(T).find(k=>T[k].t==='ig_cold'),[x,y]=k.split(',').map(Number),q=s.players.g;__g.pos.x=x===0?1.45:S.W-1.45;__g.pos.y=y+.5;__g.pos.dx=x===0?-1:1;__g.pos.dy=0;const c=Object.keys(T).find(k=>T[k].t==='ck_fri');T[c].st='f';T[c].rp=1;s.players.h.lk=c}");st(3)
  hit(0,0);ok('이제 X 로는 안 열림',not P1('p.pc'));hit(0,7);ok('R2 로 냉장고 열림',P1('p.pc')==2);st(20);ok('안내에 R2',g.evaluate("document.querySelector('.phb').textContent").count('R2')==1,g.evaluate("document.querySelector('.phb').textContent"));g.screenshot(path='/tmp/fr_pad.png')
  on=lambda:g.evaluate("document.querySelector('.fv .on')?.dataset.w");ok('처음엔 필요한 치킨무',on()=='mu',on());hit(0,15);ok('오른쪽 소스',on()=='sc');hit(0,13);ok('아래 사이다',on()=='dk_cider',on());hit(0,14);ok('왼쪽 콜라',on()=='dk_cola')
  g.evaluate("GP[0].axes[1]=-1");st(3);g.evaluate("GP[0].axes[1]=0");st(3);ok('왼쪽 막대로 위',on()=='mu',on());hit(0,7);ok('치킨무 꺼냄',P1("p.hold?.c?.join()")=='mu');st(6);ok('다음 필요한 소스로',on()=='sc',on());g.screenshot(path='/tmp/fr_pad2.png');hit(0,7);ok('소스까지 꺼내면 닫힘',P1("p.hold?.c?.join()")=='mu,sc' and not P1('p.pc'))
  hit(0,7);ok('다시 열림',P1('p.pc')==2);hit(0,1);ok('동그라미로 닫힘',not P1('p.pc'))
finally:s.kill()
