# 방1 화면 시험(가짜 서버). 옛 판 /tmp/distold, 새 판 /tmp/distm. 기기는 DEV 로 나눔(폰 저장 따로, 서버는 같이)
import subprocess,json,time,sys,os
from playwright.sync_api import sync_playwright as P
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/r1';os.makedirs(OUT,exist_ok=True)
S=[subprocess.Popen(['python3','-m','http.server',str(p),'-d',d],stdout=-3,stderr=-3)for p,d in((8795,'/tmp/distold'),(8796,'/tmp/distm'))];time.sleep(.6);BAD=[0]
def ok(n,c,x=''):
 BAD[0]+=0 if c else 1;print('맞음' if c else '틀림',n,x,flush=True)
L1={'skin':0,'hair':'wolf','hc':3,'out':'suit','oc':1,'ap':-1,'hat':'beret','tc':0,'face':'cool','ex':'glass'}
PIN="const pinH=(c,p)=>{let a=2166136261;for(const q of c+':'+p+':yasik')a=Math.imul(a^q.charCodeAt(0),16777619)>>>0;return a.toString(36)};"
def init(dev,extra=''):return """(()=>{const D='%s:';for(const f of['getItem','setItem','removeItem']){const o=Storage.prototype[f];Storage.prototype[f]=function(k,...a){return o.call(this,String(k).startsWith('yasik_')?D+k:k,...a)}}
const s=(k,v)=>{if(localStorage.getItem('yasik_'+k)==null)localStorage.setItem('yasik_'+k,JSON.stringify(v))};s('look',%s);s('look2',%s);s('code','248135');s('ok_248135',1);s('solo_in','248135');%s})();navigator.getGamepads=()=>[]"""%(dev,json.dumps(L1),json.dumps({**L1,'hair':'twin','out':'dino'}),extra)
with P() as p:
 b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);ctx={}
 def page(dev,port=8796,extra='',vp=(740,360),al=0):
  c=ctx.setdefault('o' if port==8795 else 'n',b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=1))
  g=c.new_page();g.set_viewport_size({'width':vp[0],'height':vp[1]});g.set_default_timeout(40000);g.on('pageerror',lambda e:ok('오류 없음',0,str(e)[:400]));g.add_init_script(init(dev,extra));g.goto(f'http://localhost:{port}/?al={al}',timeout=90000);g.wait_for_function('window.__g',polling=200)
  g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}");g.wait_for_timeout(300);return g
 def shot(g,n):g.evaluate('window.DR=1');g.wait_for_timeout(1500);g.screenshot(path=f'{OUT}/{n}.png');g.evaluate('window.DR=0')
 raw=lambda g,k:g.evaluate("k=>{const v=JSON.parse(localStorage.getItem('FB:248135/'+k)||'null');try{return typeof v==='string'?JSON.parse(v):v}catch(e){return v}}",k)
 free="['host','guest','duo/host','duo/guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k))"
 IN="__g.st&&!__g.st.demo&&__g.mode==='play'"
 def solo(g,key=None,pin='1111'):
  g.evaluate("document.querySelector('#co').click()");g.wait_for_selector('.pinb')
  for k in [*pin,'확인']:g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
  g.wait_for_selector('.mapv .sgs.cur')
  if key:g.evaluate(f"document.querySelector('.lotr [data-go=\"{key}\"]').click()")
  elif key is None:g.evaluate("document.querySelector('.mapv .sgs.cur').click()")
  else:return
  g.wait_for_function(IN);g.evaluate('__g.st.mb=0');g.wait_for_timeout(300)
 K="(__g.st.shop+(__g.st.br>1?'#'+__g.st.br:''))"
 try:
  # 1. 옛 판에서 만든 저장이 그대로인지
  g=page('A',8795);old=g.evaluate("""()=>{const S=__g.S,a={money:777000,open:['bung','truck','snack'],shops:{},sn:50,sat:1,last:'snack'};
   for(const[k,d,lv]of[['bung',9,2],['truck',4,0],['snack',6,1]]){const s=S.newGame(k,null);s.money=3e6;s.mb=0;for(let i=0;i<lv;i++)S.expand(s);S.addPlayer(s,'h',null,'가');for(const t of k==='bung'?['flipper','warmer','picker','freezer','pourer','robo','mold2']:['warmer','counter']){try{S.buy(s,t,'h');const p=s.players.h;if(p.lift){const f=Object.keys(s.tiles).find(q=>s.tiles[q].t==='counter'&&!s.tiles[q].i);if(f){s.tiles[f]=p.lift;p.lift=null}}}catch(e){}}s.day=d;s.rec.day=d;s.rec.rev=12345*d;s.best=12345*d;s.rib=k==='snack'?2:0;s.up={shoes:1};s.cards={radio:1};s.money=777000;a.shops[k]=S.saveOf(s)}return a}""")
  seed=PIN+"if(!localStorage.getItem('INI')){localStorage.setItem('INI','1');const o="+json.dumps(old,ensure_ascii=False)+";o.pl={h:{look:"+json.dumps(L1)+",name:'하나',pin:pinH('248135','1111')},g:{look:"+json.dumps(L1)+",name:'둘',pin:pinH('248135','2222')}};localStorage.setItem('FB:248135/made','1');localStorage.setItem('FB:248135/save',JSON.stringify(JSON.stringify(o)))}"
  g.close();snap={}
  for port,d in((8795,'O'),(8796,'A')):
   g=page(d,port,seed);g.evaluate(free);r=[]
   for k in('bung','truck','snack'):
    if k=='bung':
     g.evaluate("document.querySelector('#co').click()");g.wait_for_selector('.pinb')
     for q in [*'1111','확인']:g.evaluate(f"document.querySelector('[data-k=\"{q}\"]').click()")
     g.wait_for_selector('.mapv .sgs.cur');g.wait_for_timeout(300)
     for _ in range(2):
      if not g.evaluate(IN):g.evaluate("document.querySelector('.mapv .sgs[data-s=bung]').click()");g.wait_for_timeout(500)
     g.wait_for_function(IN)
    else:g.evaluate(f"__g.run({{k:'go',s:'{k}'}},'h')");g.wait_for_function(f"__g.st.shop==='{k}'")
    g.wait_for_timeout(300);r.append(g.evaluate("""()=>{const s=JSON.parse(JSON.stringify(__g.S.saveOf(__g.st)));delete s.vl;s.staff&&0;return s}"""))
   snap[port]=r;g.evaluate("document.dispatchEvent(new Event('x'))");sv=raw(g,'save');snap[port,'m']=[sv['money'],sv['open'],{k:v['day'] for k,v in sv['shops'].items()}]
   if port==8795:g.close()
  ok('옛 저장: 돈·가게·날짜 그대로',snap[8796,'m']==[777000,['bung','truck','snack'],{'bung':9,'truck':4,'snack':6}],snap[8796,'m'])
  for i,k in enumerate(('bung','truck','snack')):ok(f'옛 저장: {k} 기구·배치·리본·기록이 옛 판과 똑같음',snap[8795][i]==snap[8796][i],[len(snap[8796][i]['tiles']),snap[8796][i].get('rib')])
  ok('저장 수정번호가 생김',raw(g,'save').get('rv',0)>0,raw(g,'save').get('rv'))
  # 2. 호점
  g.evaluate("__g.run({k:'go',s:'bung'},'h')");g.wait_for_function("__g.st.shop==='bung'");g.wait_for_timeout(600);t1=g.evaluate("JSON.stringify(__g.S.saveOf(__g.st).tiles)");shot(g,'1_prep')
  g.evaluate("document.querySelector('#mp').click()");g.wait_for_selector('.rmap');g.wait_for_timeout(500);shot(g,'2_map')
  ok('지도에 가진 가게 셋, 다음 호점 값',g.evaluate("[document.querySelectorAll('.rmap .rst').length,document.querySelector('.rmap [data-new=\"bung#2\"]').dataset.p]")==[3,'33000'])
  g.evaluate("document.querySelector('.rmap [data-new=\"bung#2\"]').click()");ok('한 번 눌러서는 안 차려짐',g.evaluate('__g.st.money')==777000);g.wait_for_selector('.rmw #go');shot(g,'2b_contract');g.evaluate("document.querySelector('.rmw #go').click()");g.wait_for_timeout(2500);g.evaluate("document.querySelector('.rmap #n')?.click()");g.wait_for_selector('#mp')
  ok('두 번 누르면 창업비만 나감',g.evaluate('__g.st.money')==740700,g.evaluate('__g.st.money'));ok('아직 1호점에 있음',g.evaluate(K)=='bung')
  g.evaluate("document.querySelector('#mp').click()");g.wait_for_selector('.rmap');g.evaluate("document.querySelector('.rmap [data-go=\"bung#2\"]').click()");g.wait_for_function(K+"==='bung#2'");g.evaluate('__g.st.mb=0');g.wait_for_timeout(700)
  ok('2호점은 1일째, 처음 배치, 돈은 공용',g.evaluate("[__g.st.day,__g.st.money,__g.st.lv]")==[1,740700,0]);shot(g,'3_branch2')
  g.evaluate("__g.run({k:'buy',t:'mold'},'h')");g.wait_for_timeout(200);m=g.evaluate('__g.st.money');ok('2호점에서 기구를 삼',m<740700,m);g.evaluate("__g.run({k:'drop'},'h')");g.evaluate("(()=>{const p=__g.st.players.h;if(p.lift){const f=Object.keys(__g.st.tiles).find(q=>__g.st.tiles[q].t==='counter');__g.st.tiles[f]=p.lift;p.lift=null}})()")
  n2=g.evaluate("JSON.stringify(__g.S.saveOf(__g.st).tiles)");g.evaluate("__g.run({k:'go',s:'bung'},'h')");g.wait_for_function(K+"==='bung'");g.wait_for_timeout(300);ok('1호점 배치·날짜는 그대로, 돈은 이어짐',g.evaluate("JSON.stringify(__g.S.saveOf(__g.st).tiles)")==t1 and g.evaluate('[__g.st.day,__g.st.money]')==[9,m])
  g.evaluate("__g.run({k:'go',s:'bung#2'},'h')");g.wait_for_function(K+"==='bung#2'");g.wait_for_timeout(300);ok('2호점 배치도 그대로',g.evaluate("JSON.stringify(__g.S.saveOf(__g.st).tiles)")==n2)
  sv=raw(g,'save');ok('저장 열쇠 bung, bung#2',sorted(sv['shops'])==['bung','bung#2','snack','truck'] and sv['last']=='bung#2',[sorted(sv['shops']),sv['last'],sv['sn'],g.evaluate("[__g.net.sv.busy,__g.net.sv.want&&__g.net.sv.want.sn,__g.net.lost,__g.st.br]")])
  # 3. 하루 장사 정산
  g.evaluate("__g.st.mb=0;__g.run({k:'ready'},'h')");g.wait_for_function("__g.st.phase==='open'");g.evaluate("__g.st.rev=5000;__g.st.time=__g.S.dayLen(__g.st)-.05;__g.st.cust=[]");g.wait_for_function("__g.st.phase==='result'",timeout=60000);g.wait_for_timeout(600)
  sv=raw(g,'save');tx=[v for k,v in sv['tx'].items() if k.startswith('d:bung#2:1:')];E=g.evaluate("[__g.st.money,__g.st.rev-(__g.st.pay||0)-(__g.st.dfee||0)-(__g.st.mp||0)-__g.RM.owe(__g.st)+(__g.st.ms&&__g.st.ms.ok?__g.st.ms.r:0)]");ok('정산이 장부에 한 줄, 돈은 한 번만',len(tx)==1 and tx[0][0]==E[1] and sv['money']==E[0]==m+E[1]-g.evaluate('__g.st.debt||0'),[tx,E,m])
  for _ in range(5):g.evaluate("dispatchEvent(new Event('pagehide'))")
  g.wait_for_timeout(300);ok('저장을 여러 번 해도 돈 그대로',raw(g,'save')['money']==E[0]);ok('서버 백업 1~3개',1<=g.evaluate("[0,1,2].filter(i=>localStorage.getItem('FB:248135/bak/'+i)).length")<=3)
  # 4. 끊긴 채 더 벌고, 그사이 다른 기기가 이어 함
  g.evaluate("window.FB={off:1};__g.run({k:'next'},'h')");g.wait_for_timeout(200);g.evaluate("if(__g.st.phase==='pick')__g.run({k:'pick',c:null},'h')");g.evaluate("__g.st.ready={};__g.run({k:'ready'},'h')");g.wait_for_function("__g.st.phase==='open'");g.evaluate("__g.st.rev=8000;__g.st.time=__g.S.dayLen(__g.st)-.05;__g.st.cust=[]");g.wait_for_function("__g.st.phase==='result'",timeout=60000);g.wait_for_timeout(300);off=g.evaluate("[__g.st.money,__g.st.rev-(__g.st.pay||0)-(__g.st.dfee||0)-(__g.st.mp||0)-__g.RM.owe(__g.st)+(__g.st.ms&&__g.st.ms.ok?__g.st.ms.r:0)]");base=raw(g,'save')['money'];ok('끊긴 동안 서버는 옛 값',base==E[0])
  # 첫째 폰은 갑자기 꺼진 셈(정리 없이 닫기 전에 저장 못 함)
  g.evaluate("window.FB={off:1}");g.close()
  B=page('B');B.evaluate(free);solo(B,'bung');ok('둘째 기기가 서버 최신으로 시작',B.evaluate('__g.st.money')==E[0],B.evaluate('__g.st.money'));B.evaluate("__g.st.money+=100000;__g.run({k:'crowd',n:0},'h')");B.evaluate("dispatchEvent(new Event('pagehide'))");B.wait_for_timeout(500);ok('둘째 기기 저장',raw(B,'save')['money']==E[0]+100000,raw(B,'save')['money'])
  # 둘째 기기가 켜진 채로 첫째 기기가 자리를 이어받음 → 둘째의 옛 저장은 못 덮음
  B.evaluate(free);A=page('A');A.evaluate(free);solo(A,'bung#2');w=E[0]+100000+off[1];ok('첫째 기기: 서버 최신 + 끊긴 날 번 돈 한 번',A.evaluate('__g.st.money')==w,[A.evaluate('__g.st.money'),w]);A.evaluate("dispatchEvent(new Event('pagehide'))");A.wait_for_timeout(600);ok('서버에도 들어감',raw(A,'save')['money']==w,raw(A,'save')['money'])
  B.evaluate("window.ND=1;__g.st&&!__g.st.demo&&(__g.st.money=5,dispatchEvent(new Event('pagehide')))");B.wait_for_timeout(600);ok('옛 기기가 저장해도 안 덮임',raw(A,'save')['money']==w,raw(A,'save')['money']);ok('옛 기기는 첫 화면으로',B.evaluate("__g.mode")=='title',B.evaluate("__g.mode"));B.close()
  A.evaluate("dispatchEvent(new Event('pagehide'))");A.close();A=page('A');A.evaluate(free);solo(A,'bung#2');ok('다시 켜도 두 번 안 더함',A.evaluate('__g.st.money')==w)
  # 5. 저장하는 중간에 꺼짐
  A.evaluate("window.FB={slow:3000};__g.st.money+=777;dispatchEvent(new Event('pagehide'))");A.close();A=page('A');A.evaluate(free);solo(A,'bung#2');ok('서버에 닿기 전에 꺼져도 폰 것으로 이어짐',A.evaluate('__g.st.money')==w+777,A.evaluate('__g.st.money'));A.evaluate("dispatchEvent(new Event('pagehide'))");A.wait_for_timeout(500);A.close()
  # 6. 깨진 저장
  keep=w+777;A=page('A');A.evaluate(free);A.evaluate("localStorage.setItem('FB:248135/save',JSON.stringify('{\"money\":12'))");solo(A,'bung#2');ok('서버 저장이 깨져도 폰 복사본으로',A.evaluate('__g.st.money')==keep);A.evaluate("dispatchEvent(new Event('pagehide'))");A.wait_for_timeout(500);ok('고쳐진 저장이 서버에',raw(A,'save')['money']==keep);A.close()
  C=page('C');C.evaluate(free);C.evaluate("localStorage.setItem('FB:248135/save',JSON.stringify('{\"money\":12'))");solo(C,'bung');ok('새 기기 + 깨진 서버 저장: 서버 백업으로',C.evaluate('__g.st.money')>700000,C.evaluate('__g.st.money'));C.close()
  D=page('D');D.evaluate(free);D.evaluate("localStorage.setItem('FB:248135/save',JSON.stringify('{\"money\":12'));[0,1,2].forEach(i=>localStorage.removeItem('FB:248135/bak/'+i))");D.evaluate("document.querySelector('#co').click()");D.wait_for_selector('#z');ok('다 깨졌으면 새 게임 대신 멈춤',raw(D,'save')=='{"money":12');shot(D,'5_bad');D.close()
  D=page('D','8796' and 8796,"window.FB={loadErr:1};");D.evaluate(free);D.evaluate("document.querySelector('#co').click()");D.wait_for_timeout(1200);ok('읽기 오류면 첫 화면, 저장 안 건드림',D.evaluate("!!document.querySelector('#co')") and raw(D,'save')=='{"money":12');D.close()
  # 7. 번호 없이 하던 폰 저장이 깨짐
  F=page('F',8796,"localStorage.removeItem('yasik_code');if(!localStorage.getItem('yasik_f')){localStorage.setItem('yasik_f','1');localStorage.setItem('yasik_solo','{\"mon');localStorage.setItem('yasik_solo_bak',JSON.stringify({money:4321,open:['bung'],shops:{},sn:3,sat:3}))}");F.evaluate("document.querySelector('#so').click()");F.wait_for_selector('.mapv .mny');ok('폰 저장이 깨지면 앞 저장으로',F.inner_text('.mapv .mtop .mny')=='4,321원',F.inner_text('.mapv .mtop .mny'));F.close()
  # 8. 둘이 하기: 상대 화면도 같이 2호점으로, 상대가 이어받아도 그대로
  H=page('H');H.evaluate(free);H.evaluate("()=>{"+PIN+"const P=(p,n)=>({look:__g.me.look,name:n,pin:pinH('248135',p)});localStorage.setItem('FB:248135/duo/save',JSON.stringify(JSON.stringify({money:500000,open:['bung'],shops:{},sn:5,sat:5,pl:{h:P('1111','하나'),g:P('2222','둘')}})))}")
  def duo(x,pin):
   x.evaluate("document.querySelector('#du').click()");x.wait_for_selector('.pinb')
   for k in [*pin,'확인']:x.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
  duo(H,'1111')
  H.wait_for_selector('.mapv .sgs.cur');H.wait_for_timeout(300);H.evaluate("document.querySelector('.mapv .sgs.cur').click()");H.wait_for_function(IN);H.evaluate('__g.st.mb=0')
  J=page('J');duo(J,'2222');J.wait_for_function(IN);H.bring_to_front();H.wait_for_function('!!__g.st.players.g');J.bring_to_front()
  J.evaluate("__g.net.cmd({k:'openshop',s:'bung#2'})");H.bring_to_front();H.wait_for_function("__g.st.al&&__g.st.al.o.includes('bung#2')");ok('상대가 차려도 값은 한 번',H.evaluate('__g.st.money')==463700,H.evaluate('__g.st.money'))
  J.evaluate("__g.net.cmd({k:'go',s:'bung#2'})");H.wait_for_function(K+"==='bung#2'&&!!__g.st.players.g");J.bring_to_front();J.wait_for_function(K+"==='bung#2'");J.wait_for_timeout(800);ok('상대 화면도 2호점, 둘 다 있음',J.evaluate('!!__g.st.players.g&&__g.st.money')==463700);shot(J,'4_duo')
  H.bring_to_front();H.wait_for_timeout(300);H.close();J.evaluate("localStorage.setItem('FB:248135/duo/host','null');dispatchEvent(new StorageEvent('storage',{key:'FB:248135/duo/host'}))");J.bring_to_front();J.wait_for_selector('.pinb',timeout=30000);[J.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()") for k in [*'2222','확인']];J.wait_for_function("__g.net&&__g.net.role==='host'&&"+IN,timeout=60000);ok('주인이 나가면 상대가 2호점 그대로 이어받음',J.evaluate(K)=='bung#2' and J.evaluate('__g.st.money')==463700,[J.evaluate(K),J.evaluate('__g.st.money')]);J.close()
 finally:
  for s in S:s.kill()
print('틀림',BAD[0]);sys.exit(1 if BAD[0] else 0)
