# 방2 화면 시험(가짜 서버 /tmp/distm): python3 tools/try_phone.py [가로 세로 이름]
import subprocess,time,sys,json,os
from playwright.sync_api import sync_playwright as P
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else(1280,720);N=sys.argv[3] if len(sys.argv)>3 else 'a';O='/tmp/r2s';os.makedirs(O,exist_ok=True)
PORT=8700+(W+H)%90;s=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:500],flush=True))
  g.add_init_script('('+JS+")();const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[];window.MK=mk;navigator.getGamepads=()=>GP;if(!localStorage.getItem('yasik_solo'))localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck'],shops:{}}))")
  g.goto(f'http://localhost:{PORT}/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};window.DRAW=0;const W=__g.W,ic=W.icon;W.icon=function(...a){const d=window.DRAW;window.DRAW=1;try{return ic.apply(W,a)}finally{window.DRAW=d}}}')
  ev=g.evaluate;st=lambda t:ev('n=>__step(n,1/30)',max(1,round(t*30)))
  def pic(n):ev('window.DRAW=1');st(.07);g.screenshot(path=f'{O}/{N}_{n}.png');ev('window.DRAW=0')
  def bt(i,k,h=.07):ev(f'GP[{i}].buttons[{k}].pressed=true');st(h);ev(f'GP[{i}].buttons[{k}].pressed=false');st(.07)
  st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=truck]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo",polling=100);st(.1)
  ev("()=>{const s=__g.st,S=__g.S;s.mb=0;s.day=3;S.hire(s,'side');S.hire(s,'serve');S.expand(s);S.expand(s);S.hire(s,'clean');s.staff[0].ps&&0}");st(.3)
  ev("document.querySelector('#n')&&document.querySelector('#n').click()");st(.3);pic('0prep');ok('준비 때 폰 그림',ev("!document.querySelector('#phn').hidden"))
  # 집게 로봇만 놓고 진열대는 없음
  ev("()=>{const s=__g.st;const c=Object.keys(s.tiles).find(k=>s.tiles[k].t==='hotdog'),[x,y]=c.split(',').map(Number),n=[[1,0],[-1,0],[0,-1],[0,1]].map(([a,b])=>(x+a)+','+(y+b)).find(k=>!s.tiles[k]||s.tiles[k].t==='counter');s.tiles[n]={t:'picker',i:null,p:0,n:0};s.staff.forEach((w,i)=>{w.ps&&(w.ps.dr=['sing','dance','magic'][i])});s.ready={};__g.S.setReady(s,'h')}");st(1);ok('장사 시작',ev("__g.st.phase")=='open',ev("document.querySelector('#toast').textContent"))
  for _ in range(6):
   st(2)
   if ev("__g.st.ph.q.length"):break
  ok('폰이 울림',ev("document.querySelector('#phn').classList.contains('ring')"),ev("JSON.stringify(__g.st.ph.q[0])"));ok('빨간 줄 없음',ev("!document.querySelector('.ring.lab.bl')"));pic('1ring')
  ov=ev("(()=>{const a=document.querySelector('#phn').getBoundingClientRect();return[...document.querySelectorAll('#daytag,#cstrip,#sales,#tools')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top}).map(e=>e.id).join()})()");ok('폰이 안 겹침',ov=='',ov)
  ev("document.querySelector('#phn').click()");st(.5);pic('2call');m=ev('__g.st.money');ev("document.querySelector('#phdo').click()");st(.4);pic('3fixed');ok('누르니 진열대 놓임',ev("Object.values(__g.st.tiles).some(a=>a.t==='warmer')") and ev('__g.st.money')<m,ev('__g.st.money')-m);ok('창 닫힘',ev("!document.querySelector('#ui .mid')"))
  # 재롱 셋
  for i,k in enumerate(ev("__g.S.PP.DKEY") if W==1280 else ['sing','dance']):
   ev("""k=>{const s=__g.st,w=s.staff[1];s.staff.forEach(q=>{q.sh=null;if(q.ps)q.ps.sT=999;q.hold=null});s.fx=[];s.funT=999;s.calls=[];s.time=40;s.cust=[2,4].map((slot,i)=>({id:900+i+Math.floor(Math.random()*1e5)*2,slot,o:['hotdog'],p:190,pm:200,st:'wait',t:20,v:31+i*77}));w.ps.dr=k;const t=Object.keys(s.tiles).find(q=>s.tiles[q].slot===2);const[x]=t.split(',').map(Number);w.x=x+.5;w.y=1.5;w.ps.sT=0}""",k);st(.4);st(2.1);ok('재롱 '+k,ev("!!(__g.st.staff[1].sh&&__g.st.staff[1].sh.on)"));pic('s_'+k);r=ev('__g.st.rev');st(2.3);ok('팁 '+k,ev('__g.st.rev')>r,ev('__g.st.rev')-r)
  pic('4tip')
  # 단골
  ev("()=>{const s=__g.st;s.rg={eun:{n:3,l:'hotdog',d:1}};s.cust=[['eun',2],['man',4],['ok',6]].map(([rg,slot],i)=>({id:5001+i,slot,o:['hotdog'],p:90,pm:100,st:'wait',t:9,v:5+i,rg,sm:rg==='eun'?1:0}))}");st(.6);pic('5reg')
  for i,n in enumerate(['6log','7crew','8reg','9mg']):
   ev("document.querySelector('#phn').click()");st(.2);ev(f"document.querySelector('.phw [data-t=\"{i}\"]').click()");st(.2);pic(n);ev("document.querySelector('#ui #n').click()");st(.2)
  ev("document.querySelector('#phn').click()");st(.1);ev("document.querySelector('.phw [data-t=\"3\"]').click();document.querySelector('[data-mh=\"2\"]').click()");st(.2);ev("__g.phoneEarn('bung',83000)");st(.2);pic('10mg');ok('점장 뽑힘',ev("!!__g.st.ph.mg"));ev("document.querySelector('#ui #n').click()");st(.2)
  ev("__g.st.ph.nx=0");ok('다른 방이 부르기: 점장이 해결',ev("__g.phoneCall({shop:'bung',who:{n:'보리',v:7,r:'cook'},kind:'stock',msg:'팥이 떨어졌어요',fix:{t:'바로 채우기',cost:3000,run:()=>{window.FX=1}}})")=='mg' and ev('window.FX')==1);r=ev("__g.phoneCall({shop:'bung',who:{n:'보리',v:7,r:'cook'},kind:'fire',msg:'불판이 고장 났어요',big:1,fix:{t:'고치러 부르기',how:'수리 기사님을 부르면 다시 돌아가요',cost:12000,ic:'mold',run:()=>{window.FX=2}}})");ok('큰일은 폰으로',r>0 and ev("__g.phoneCut('bung')")==.85);st(.3);ev("document.querySelector('#phn').click()");st(.2);pic('11big');ev("document.querySelector('#phdo').click()");st(.2);ok('해결하면 수입 돌아옴',ev('window.FX')==2 and ev("__g.phoneCut('bung')")==1);ok('또 부르면 조용',ev("__g.phoneCall({shop:'bung',kind:'z',msg:'ㅎ'})")==0);ev("document.querySelector('#ui #n')&&document.querySelector('#ui #n').click()")
  # 패드: L1 로 열고 동그라미로 닫기
  ev("GP.push(MK(0))");bt(0,0);st(.1);bt(0,4);ok('패드 L1로 폰',ev("!!document.querySelector('.phw')"));bt(0,5);ok('R1로 칸 넘김',ev("document.querySelector('.phw .stabs .on').dataset.t")=='1');bt(0,1);ok('동그라미로 닫기',ev("!document.querySelector('.phw')"));st(.1);pic('12pad')
  # 하루 끝, 저장
  ev("()=>{const s=__g.st;s.rev=90000;s.time=9999;s.cust=[];s.calls=[];s.dlv=[]}");st(2.5);pic('13end');ok('점장 월급 줄',ev("document.querySelector('.rcp').textContent.includes('점장 월급')"));sv=ev("JSON.parse(localStorage.getItem('yasik_solo'))");ok('저장에 폰·점장·인격',bool(sv.get('ph',{}).get('mg')) and all(w.get('ps') for w in sv['shops']['truck']['staff']) and len(sv['shops']['truck'].get('rg',{}))>0)
  g.reload();g.wait_for_function('window.__g',polling=200);st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=truck]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo",polling=100);st(.3);ok('다시 켜도 점장 그대로',ev("__g.st.ph.mg&&__g.st.ph.mg.i")==2)
finally:s.kill()
