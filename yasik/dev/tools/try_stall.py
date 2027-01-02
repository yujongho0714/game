# 포장마차 v28: 패드 두 개로 준비(포크레인)부터 장사까지 진짜 입력. python3 tools/try_stall.py [w h]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright as P
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else(1280,720);os.makedirs('/tmp/v28',exist_ok=True)
s=subprocess.Popen(['python3','-m','http.server','8791','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:500],flush=True))
  g.add_init_script('('+JS+")();const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP;localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung'],shops:{}}))")
  g.goto('http://localhost:8791/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};window.DRAW=0;const W=__g.W,ic=W.icon;W.icon=function(...a){const d=window.DRAW;window.DRAW=1;try{return ic.apply(W,a)}finally{window.DRAW=d}}}')
  ev=g.evaluate;st=lambda t:ev('n=>__step(n,1/30)',max(1,round(t*30)))
  def pic(n):ev('window.DRAW=1');st(.07);ev("document.querySelector('#cstrip')&&0");g.screenshot(path=f'/tmp/v28/{n}.png');ev('window.DRAW=0')
  def bt(i,k,h=.07):ev(f'GP[{i}].buttons[{k}].pressed=true');st(h);ev(f'GP[{i}].buttons[{k}].pressed=false');st(.07)
  def ax(i,x,y):ev(f'GP[{i}].axes[0]={x};GP[{i}].axes[1]={y}')
  T=lambda k:ev(f"__g.st.tiles['{k}']?.t")
  st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=bung]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo",polling=100);st(.1);ev("()=>{const{S,st:s}=__g;s.mb=0;s.day=3;for(const k of['oden','hotbar','sotteok'])S.sideSet(s,k,1)}");st(.1)
  for i in(0,1):bt(i,9);st(.2)
  ok('핫바·소떡 튀김기 따로',ev("Object.values(__g.st.tiles).filter(a=>a.t==='fryer').map(a=>a.so).sort().join()")=='0,1');pic('1prep')
  # 포크레인
  bt(0,3);st(.2);ok('세모로 포크레인',ev("document.body.classList.contains('crane')"));p0=ev("[__g.pos?.x??__g.st.players.h.x]")
  def go(i,X,Y):
   for _ in range(40):
    c=ev(f"__g.ST.cr.key({i})").split(',');dx,dy=X-int(c[0]),Y-int(c[1])
    if not dx and not dy:break
    ax(i,(dx>0)-(dx<0),0) if dx else ax(i,0,(dy>0)-(dy<0));st(.034);ax(i,0,0);st(.034)
  mo=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].t==='mold')");od=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].t==='oden')")
  go(0,*map(int,mo.split(',')));bt(0,0);ok('들기',ev("__g.st.players.h.lift?.t")=='mold');go(0,*map(int,od.split(',')));pic('2crane');bt(0,0);ok('서로 바뀜',T(mo)=='oden' and T(od)=='mold',[T(mo),T(od)])
  go(1,2,0);bt(1,0);go(1,0,5);bt(1,0);ok('2P가 창구를 왼쪽으로',T('0,5')=='serve',ev("JSON.stringify(__g.S.SPOS)"));
  go(0,3,0);bt(0,2);ok('무늬만 있는 앞줄 조리대 지우기',T('3,0') is None);go(0,10,2);bt(0,2);go(0,10,3);bt(0,2);ok('반죽·팥 한 벌 지우기',T('10,2') is None and T('10,3') is None);go(0,0,3);bt(0,2);ok('마지막 팥 지우면 메뉴도 빠짐',ev("!__g.st.menu.includes('fish:bean')"),ev("__g.st.menu.join()"))
  bt(0,1);ok('동그라미로 끝',not ev("document.body.classList.contains('crane')"));ev("__g.S.buy(__g.st,'bean','h')");st(.2);ok('사면 바로 포크레인',ev("document.body.classList.contains('crane')"));go(0,0,3);bt(0,0);ok('팥 다시 놓으면 메뉴 돌아옴',ev("__g.st.menu.includes('fish:bean')"),[T('0,3')]);bt(0,1)
  sv=ev("JSON.stringify(__g.S.saveOf(__g.st))");ok('저장하고 불러와도 그대로',ev("v=>{const n=__g.S.newGame('bung',JSON.parse(v)),a=__g.st;return Object.keys(a.tiles).filter(k=>(n.tiles[k]||{}).t!==a.tiles[k].t).concat(Object.keys(n.tiles).filter(k=>!a.tiles[k])).join()}",sv)=='','');ev("__g.S.seatSync(__g.st)");pic('3prep')
  bt(0,9);st(.4);ok('장사 시작',ev("__g.st.phase")=='open',ev("document.querySelector('#toast').textContent"))
  ev("()=>{const s=__g.st;s.spawnT=s.callT=s.funT=1e9;s.fx=[];s.cust=[[0,['fish:bean','fish:bean'],96],[2,['hb:chili'],41],[3,['fish:bean','oden'],77]].map(([slot,o,v],i)=>({id:901+i,slot,o,p:50,pm:60,st:'wait',t:20,v}))}")
  ev("()=>{const s=__g.st,p=s.players.h;Object.assign(p,{x:8.5,y:3.5,dx:0,dy:-1,hold:{k:'bag',c:['fish:bean'],by:{h:1}}})}");st(.4);pic('4open');ok('하나만 있어도 안내',ev("!!document.querySelector('.go:not(.no)')"),ev("document.querySelector('.go')?.textContent"))
  # 빈 데서 누르기: 안 떨어짐
  bt(0,0);ok('바닥에 안 떨어짐',ev("!!__g.st.players.h.hold&&!__g.st.floor.length"))
  # 왼쪽 창구로 걸어가서 대충 주기
  ev('Object.assign(__g.st.players.h,{x:3.6,y:5.9})');ax(0,-.95,-.12);st(1.1);ax(0,0,0);st(.1);pic('5give');bt(0,0);ok('하나 먼저 주기',ev("__g.st.cust[0].o.length")==1 or ev("__g.st.cust[2].o.length")==1,ev("JSON.stringify([__g.st.cust.map(c=>c.o),__g.st.players.h.hold,__g.st.players.h.x])"))
  # 튀김기 맛 고르기 2P
  fk=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].so===0)");X,Y=map(int,fk.split(','));ev(f"()=>{{const p=__g.st.players.g;Object.assign(p,{{x:{X}+.62,y:{Y}-.6,dx:.2,dy:.98,hold:null}})}}");st(.1);bt(1,0);ok('맛 고르기 뜸',g.locator('.fpk').count()==1,ev("__g.st.players.g.fy"));pic('6pick')
  ax(1,1,0);st(.1);ax(1,0,0);st(.1);bt(1,0);st(.1);bt(1,0);ok('치즈로 정함',ev(f"__g.st.tiles['{fk}'].mk?.l.join()")=='cheese,cheese')
  for _ in range(4):bt(1,0)
  st(7);ev(f"()=>{{const a=__g.st.tiles['{fk}'];__g.st.cust[1].o=['hb:cheese'];a.tn=2;a.w=a.w||['cheese','cheese'];a.p=.99}}");st(.5);bt(1,0);ok('하나씩 꺼냄',ev("JSON.stringify(__g.st.players.g.hold?.c)")=='["hb:cheese"]',ev(f"JSON.stringify(__g.st.tiles['{fk}'])"))
  # 옆 기구 안 눌림: 어느 기구 앞에서든 그 기구
  r=ev("""()=>{const s=__g.st,S=__g.S,B=[];const p={...s.players.h,hold:null};for(const k in s.tiles){const a=s.tiles[k];if(['counter','serve','pc'].includes(a.t)||a.t.startsWith('deco'))continue;const[X,Y]=k.split(',').map(Number);for(const[a_,b_]of[[0,1],[0,-1],[1,0],[-1,0]]){const x=X+a_,y=Y+b_;if(x<0||y<0||x>=S.W||y>=S.H||s.tiles[x+','+y])continue;for(const off of[-.3,-.15,0,.15,.3])for(const an of[-.35,0,.35]){const q={...p,x:X+.5+a_*.82+(a_?0:off),y:Y+.5+b_*.82+(b_?0:off)};const t=Math.atan2(-b_,-a_)+an;q.dx=Math.cos(t);q.dy=Math.sin(t);const s2={...s,players:{...s.players,h:q}},r=S.aim(s2,q,false,'h');if(r!==k)B.push([k,a.t,r&&s.tiles[r].t,off,an].join(' '))}}}return B}""");ok('앞에 선 기구가 눌림',len(r)==0,[len(r),r[:6]])
  # 정전
  ev("()=>{const s=__g.st;s.dark=1;s.fx=[{id:5,k:'fuse',x:1.5,y:4.5,t:0,p:0}]}");st(1);pic('7fuse');ok('두꺼비집 안내',g.locator('.fuz').count()==1);ev("()=>{const p=__g.st.players.h;p.x=2.3;p.y=4.5;p.dx=-1;p.dy=0;p.hold=null}");[bt(0,0) for _ in range(3)];ok('불 켜짐',ev("__g.st.dark")==0)
  # 틀 한 마리
  ev("()=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='mold');Object.assign(s.tiles[k],{st:'done',n:1,f:'bean',p:0})}");st(.2);pic('8one')
  ev("()=>{const s=__g.st;s.cust=[];s.phase='prep'}");st(.3)
  # 금고
  ev("__g.safe.open()");g.wait_for_timeout(1500);st(1);ax(0,0,1);st(.1);ax(0,0,0);st(.1);ok('금고에서 패드가 고름',g.locator('.vt .pf').count()==1,ev("document.querySelector('.vt')?.textContent.slice(0,60)"));pic('9safe');b.close()
finally:s.kill()
