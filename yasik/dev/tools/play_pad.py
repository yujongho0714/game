# 가짜 패드 두 개로: 신호 잡기, 메뉴 옮기기, 키 바꾸기, 2P 같이 장사
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8397','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':1280,'height':720}).new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger'],shops:{}}));
   const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP""")
  g.goto('http://localhost:8397/');g.wait_for_function('window.__g',polling=200);st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  g.evaluate('()=>{const R=__g.W.R;R.__r=R.__r||R.render;R.render=function(a,b){if(window.DRAW)return R.__r.call(R,a,b)}}')
  def shot(f):g.evaluate('window.DRAW=1');st(1);g.screenshot(path=f);g.evaluate('window.DRAW=0')
  def pr(i,b,n=2):g.evaluate(f'GP[{i}].buttons[{b}].pressed=true');st(n);g.evaluate(f'GP[{i}].buttons[{b}].pressed=false');st(2)
  def ax(i,x,y,n):g.evaluate(f'GP[{i}].axes=[{x},{y},0,0]');st(n);g.evaluate(f'GP[{i}].axes=[0,0,0,0]');st(1)
  F=lambda:g.evaluate("(document.querySelector('.pf')||{}).textContent||''")
  st(3);shot('/tmp/pad_title.png');g.click('#gp');st(2);pr(1,5);print('첫 신호는 1P',g.evaluate("[...document.querySelectorAll('.pc em')].map(e=>e.textContent)"));pr(0,0);st(2);print('둘 다',g.evaluate("[...document.querySelectorAll('.pc em')].map(e=>e.textContent)"))
  g.evaluate("GP[1].buttons[3].pressed=true;GP[0].axes=[.8,.5,-.6,0]");st(2);g.wait_for_timeout(200);shot('/tmp/pad_ui.png');g.evaluate("GP[1].buttons[3].pressed=false;GP[0].axes=[0,0,0,0]");st(2)
  g.click('[data-k="1,grab"]');st(1);pr(0,2);print('2P 잡기를 네모로',g.evaluate("localStorage.yasik_pad1"));g.click('[data-r="1"]');st(1);print('처음 키로',g.evaluate("localStorage.yasik_pad1"))
  pr(1,1);print('동그라미로 닫힘',g.evaluate("!document.querySelector('.padb')"))
  for k in(13,13,15,12,15,12):
    if '혼자' in F():break
    pr(1,k)
  print('고른 칸',F());pr(1,0);g.wait_for_selector('.shop');st(2)
  for _ in range(9):
    if F().startswith('카페'):break
    pr(1,13)
  print('고른 칸',F());pr(1,0);g.wait_for_function("__g.st&&__g.st.shop==='cafe'",polling=100);st(4);print('사람',g.evaluate("Object.values(__g.st.players).map(p=>p.name).join()"));pr(1,1);st(3)
  a=g.evaluate("[__g.pos.x,__g.st.players.g.x]");ax(1,.9,.3,12);ax(0,-.9,.4,12);print('걷기',a,'→',g.evaluate("[__g.pos.x,__g.st.players.g.x]"));shot('/tmp/pad_prep.png')
  pr(1,2);print('네모=상점',g.evaluate("!!document.querySelector('.shopb')"));pr(1,15);pr(1,1);st(2);print('닫힘',g.evaluate("!document.querySelector('.shopb')"));pr(1,9);st(6);print('장사',g.evaluate("__g.st.phase"))
  # 컴퓨터: 2P만 콜 화면, 1P는 계속 움직임
  g.evaluate("()=>{const s=__g.st;s.callT=1e9;s.calls=[{id:5,o:['americano','waffle'],v:9000,p:30,km:1,m:0},{id:6,o:['waffle'],v:7000,p:30,km:1,m:1}];s.players.g.pc=1}");st(3);x0=g.evaluate("[__g.pos.x,__g.st.players.g.x]");g.evaluate("GP[0].axes=[.9,0,0,0];GP[1].axes=[.9,0,0,0]");st(8);g.evaluate("GP[0].axes=[0,0,0,0];GP[1].axes=[0,0,0,0]");st(1);x1=g.evaluate("[__g.pos.x,__g.st.players.g.x]");print('콜 화면: 1P(둘째 패드) 움직임',x1[0]!=x0[0],'2P 멈춤',x1[1]==x0[1]);pr(0,13);pr(0,0);print('둘째 콜 받음',g.evaluate("[__g.st.dlv.map(d=>d.id).join(),__g.st.calls.length,document.querySelectorAll('#bills .bill').length]"));pr(0,1);print('닫힘',g.evaluate("[__g.st.players.g.pc,!document.querySelector('.callp')]"))
  pr(0,8);pr(1,8);print('둘 다 자동',g.evaluate("[__g.st.players.h.auto,__g.st.players.g.auto]"));r0=0
  for t in range(330):
    r0=g.evaluate("()=>{__step(8,.04);return[__g.st.phase,__g.st.served,__g.st.lost,__g.st.rev,__g.st.day]}")
    if r0[4]>1:break
  print('자동 둘이 하루',r0)
  g.evaluate("document.querySelectorAll('#bAuto.on,#bAuto2.on').forEach(b=>b.click())");st(2);print('끄기',g.evaluate("[__g.st.players.h.auto,__g.st.players.g.auto]"));raise SystemExit
  # 둘 다 도우미대로 일함
  for t in range(260):
    g.evaluate("""()=>{const{S,st}=__g;if(st.phase!=='open')return st.phase;['h','g'].forEach((w,i)=>{const p=GP[i?0:1],P=w==='h'?__g.pos:st.players.g,u=S.guide(st,w);p.axes=[0,0,0,0];p.buttons[0].pressed=false;if(!u)return;const[x,y]=u.k.split(',').map(Number),dx=x+.5-P.x,dy=y+.5-P.y,d=Math.hypot(dx,dy);const near=S.aim(st,P,false,w)===u.k;if(near&&d<1.4){p.buttons[0].pressed=(window.tg=!window.tg);p.axes=[dx/d*.3,dy/d*.3,0,0]}else{p.axes=[dx/d,Math.abs(dy)>.3?dy/d:0,0,0]}});__step(6,.04);return st.served}""")
    if t==90:shot('/tmp/pad_open.png')
  print('받은 손님',g.evaluate("[__g.st.served,__g.st.lost,__g.st.rev,__g.st.team]"));g.evaluate("GP.splice(0,1)");st(3);print('끊김 안내',g.evaluate("document.querySelector('#toast').textContent"))
finally:s.kill()
