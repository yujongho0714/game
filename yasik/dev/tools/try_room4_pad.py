# 방4: 가짜 패드로 계약·시험 영업 누르기, 둘이 할 때, 접는 폰 크기
import re,sys
T=open('/home/claude/foodstreet/tools/try_room4.py').read();H=T[:T.index("try:\n")];exec(H)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':760,'height':640});g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:ok('오류 '+str(e)[:400],0))
  g.add_init_script(SEED+";['duo/host','duo/guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k));const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP")
  g.goto('http://localhost:8794/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
  def press(n,i=0):g.evaluate(f'GP[{i}].buttons[{n}].pressed=true');g.wait_for_timeout(260);g.evaluate(f'GP[{i}].buttons[{n}].pressed=false');g.wait_for_timeout(260)
  def shot(n):g.evaluate('window.DR=1');g.wait_for_timeout(900);g.screenshot(path=f'{OUT}/{n}.png');g.evaluate('window.DR=0')
  for i in(0,1):press(0,i)
  g.evaluate("document.querySelector('#du').click()");g.wait_for_selector('.mapv');g.evaluate("__g.alley.money=900000");g.evaluate("document.querySelector('.sgs[data-k=truck]').click()");g.wait_for_timeout(200);g.evaluate("document.querySelector('.sgs.cur').click()");g.wait_for_selector('.deed');shot('fold_contract')
  foc=lambda:g.evaluate("(document.querySelector('.pf')||{}).textContent||''")
  L=[]
  for _ in range(9):press(13);L.append(foc())
  ok('패드로 계약서 단추를 오감',len(set(L))>=3,sorted({x[:12] for x in L}))
  for _ in range(9):
   if '도장' in foc():break
   press(13)
  for _ in range(4):
   if '도장' in foc():break
   press(14)
  press(0);g.wait_for_function("__g.alley.open.includes('truck')");ok('패드로 도장 찍고 염(100,000)',g.evaluate('__g.alley.money')==800000);g.wait_for_selector('.mapv');g.wait_for_timeout(600)
  g.evaluate("document.querySelector('.sgs.cur').click()");g.wait_for_function("__g.mode==='play'&&!__g.st.demo&&__g.st.players.g");g.evaluate('__g.st.mb=0');g.wait_for_selector('#rm4');g.evaluate("document.querySelector('#rm4').click()");g.wait_for_selector('#go');g.evaluate("document.querySelector('#go').click()");g.wait_for_selector('.trl');ok('둘이 할 때도 시험 영업이 됨',g.evaluate('__g.RM.on'));press(0);press(2);shot('fold_trial')
  press(1);g.wait_for_timeout(400);ok('동그라미로 그만 보기',not g.evaluate('__g.RM.on'),foc());
  if g.evaluate('__g.RM.on'):g.evaluate("document.querySelector('#n').click()")
  ok('돌아오면 둘 다 그대로',g.evaluate("!!__g.st.players.h&&!!__g.st.players.g&&__g.st.phase==='prep'&&__g.st.money===800000&&!__g.st.demo"));x=g.evaluate('__g.pos.x');g.evaluate('GP[0].axes[0]=1');g.wait_for_timeout(700);g.evaluate('GP[0].axes[0]=0');ok('다시 걸을 수 있음',g.evaluate('__g.pos.x')!=x)
  ok('혼자 하기 저장은 안 바뀜','rm' not in sv(g))if 0 else None
  # 시험 영업 중에 나가기
  g.evaluate("document.querySelector('#rm4').click()");g.wait_for_selector('#go');g.evaluate("document.querySelector('#go').click()");g.wait_for_selector('.trl');g.evaluate("document.querySelector('#bOut').click()");g.wait_for_timeout(300);g.evaluate("(document.querySelector('#ui #y')||document.querySelector('#ui .mid .btn')).click()");g.wait_for_timeout(1200);o=json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/duo/save'))"));ok('시험 중에 나가도 저장 그대로',o['money']==800000 and o['shops'][o['last']]['day']==1 and o['rm']['sh']['truck']['c']['t']=='wol',o['money'])
  o=json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))"));ok('혼자 하기 저장은 그대로',o['money']==1190000 and 'rm' not in o)
  # 건물주 다섯 사람 얼굴
  g.evaluate("()=>{const d=document.createElement('div');d.style='position:fixed;inset:0;z-index:99;background:#2a2550;display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap;color:#ffe4a6;font:20px Jua;text-align:center';d.id='L5';document.body.append(d)}")
  g.evaluate("()=>{for(const l of __g.RM.L.LORD){const i=new Image;i.src=__g.RM.face(l);i.style='width:190px;display:block;border-radius:50%;background:#e89a4a';const e=document.createElement('div');e.append(i,l.n+' · '+l.job);L5.append(e)}}");g.wait_for_timeout(500);g.screenshot(path=f'{OUT}/lords5.png')
  print('틀린 것',bad)
finally:s.kill()
