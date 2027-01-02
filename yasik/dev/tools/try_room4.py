# 방4 화면 시험(가짜 서버, 시험 번호 248135)
import subprocess,time,json,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8794','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6);bad=0
def ok(n,c,x=''):
 global bad;bad+=0 if c else 1;print('맞음' if c else '틀림',n,x,flush=True)
L1={'skin':0,'hair':'wolf','hc':3,'out':'suit','oc':1,'ap':-1,'hat':'beret','tc':0,'face':'cool','ex':'glass'}
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/r4';import os;os.makedirs(OUT,exist_ok=True)
SEED="const pinH=(c,p)=>{let a=2166136261;for(const q of c+':'+p+':yasik')a=Math.imul(a^q.charCodeAt(0),16777619)>>>0;return a.toString(36)};if(!localStorage.getItem('INI')){localStorage.setItem('INI','1');const o={money:1190000,open:['bung','truck'],shops:{bung:{day:9,rec:{rev:30000,served:20,combo:3,day:9,tot:90}}},sn:50,sat:1,pl:{h:{look:"+json.dumps(L1)+",name:'하나',pin:pinH('248135','1111')},g:{look:"+json.dumps(L1)+",name:'둘',pin:pinH('248135','2222')}}};localStorage.setItem('FB:248135/made','1');localStorage.setItem('FB:248135/save',JSON.stringify(JSON.stringify(o)));localStorage.setItem('yasik_code',JSON.stringify('248135'));localStorage.setItem('yasik_solo_in',JSON.stringify('248135'));localStorage.setItem('yasik_ok_248135','1');localStorage.setItem('yasik_gq','0')}['host','guest'].forEach(k=>localStorage.removeItem('FB:248135/'+k));"
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':760,'height':360})
  def page():
   g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:ok('오류 '+str(e)[:500],0));g.add_init_script(SEED);g.goto('http://localhost:8794/?al=0',timeout=60000);g.wait_for_function('window.__g',polling=200)
   g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
   g.evaluate("document.querySelector('#co').click()");g.wait_for_selector('.pinb')
   for k in '1111':g.evaluate(f"document.querySelector('[data-k=\"{k}\"]').click()")
   g.evaluate("document.querySelector('[data-k=확인]').click()");return g
  def shot(g,n,w=0):
   g.evaluate('window.DR=1');g.wait_for_timeout(900+w);g.screenshot(path=f'{OUT}/{n}.png');g.evaluate('window.DR=0')
  def clk(g,q):g.evaluate("q=>document.querySelector(q).click()",q)
  sv=lambda g:json.loads(g.evaluate("JSON.parse(localStorage.getItem('FB:248135/save'))"))
  g=page();g.wait_for_selector('.mapv');ok('옛 저장은 첫 화면에서 돈 그대로',g.evaluate('__g.alley.money')==1190000)
  # 분식집(600,000원): 월세로는 1,200,000(10,000 모자람), 전세로는 5,400,000
  clk(g,'.sgs[data-k=snack]');g.wait_for_timeout(200);clk(g,'.sgs[data-k=snack]');g.wait_for_selector('.deed');shot(g,'contract_wol');clk(g,'[data-t=jeon]');g.wait_for_timeout(200);ok('전세는 모자라서 은행으로',g.evaluate("!!document.querySelector('#bank')&&!document.querySelector('#go')"));shot(g,'contract_jeon')
  clk(g,'[data-t=wol]');g.wait_for_timeout(200);clk(g,'#bank');g.wait_for_selector('.bank');shot(g,'bank');clk(g,'#go');g.wait_for_timeout(1500);ok('대출이 들어오고 계약서로 돌아옴',g.evaluate("__g.alley.money>1190000&&!!document.querySelector('.deed')"),g.evaluate('[__g.alley.money,__g.alley.bank.left]'));m=g.evaluate('__g.alley.money')
  clk(g,'[data-t=wol]');g.wait_for_timeout(200);clk(g,'#go');g.wait_for_timeout(120);clk(g,'#go');g.wait_for_selector('.mapv',timeout=60000);ok('두 번 눌러도 한 번만 냄(1,200,000)',g.evaluate('__g.alley.money')==m-1200000,g.evaluate('__g.alley.money'));ok('저장에 계약이 있음',sv(g)['rm']['sh']['snack']['c']['t']=='wol' and 'snack' in sv(g)['open'])
  shot(g,'map')
  # 푸드트럭에 들어가서 시험 영업. 기계 없이 하면 안 됨
  clk(g,'.sgs[data-k=truck]');g.wait_for_timeout(200);clk(g,'.sgs.cur');g.wait_for_function("__g.mode==='play'&&!__g.st.demo");g.evaluate('__g.st.mb=0');g.wait_for_selector('#rm4');m=g.evaluate('__g.st.money');shot(g,'prep');clk(g,'#rm4');g.wait_for_selector('.deed');shot(g,'panel');clk(g,'#go');g.wait_for_selector('.trl')
  FAST="()=>{for(let i=0;i<40&&__g.RM.on;i++)__g.RM.tick(.5)}"
  while g.evaluate('__g.RM.on'):g.evaluate(FAST)
  g.wait_for_selector('.cert');ok('맨손이면 인정 안 됨',g.evaluate("!!document.querySelector('#re')"));shot(g,'fail');clk(g,'#n');ok('돈·날짜 그대로',g.evaluate('[__g.st.money,__g.st.day]')==[m,1],g.evaluate('[__g.st.money,__g.st.day]'))
  g.evaluate("()=>{const s=__g.st,S=__g.S;s.money=9e6;for(const m of s.menu)for(let i=0;i<4;i++)S.upgrade(s,'au_'+m);const F=k=>!s.tiles[k];s.tiles[F('5,3')?'5,3':'5,5']={t:'packer',i:null,p:0,n:0};const k=['5,5','7,3','3,3','6,2','4,2'].find(F);s.tiles[k]={t:'robo',i:null,p:0,n:0};s.money=50000;S.freshDay(s)}")
  g.wait_for_selector('#rm4');clk(g,'#rm4');clk(g,'#go');g.wait_for_selector('.trl')
  for _ in range(6):g.evaluate(FAST)
  ok('보는 동안 저장이 안 바뀜',sv(g)['money']==50000);shot(g,'trial',800)
  while g.evaluate('__g.RM.on'):g.evaluate(FAST)
  g.wait_for_selector('.cert');shot(g,'pass',900);ok('자동 가게로 인정',sv(g)['rm']['sh']['truck'].get('a',{}).get('net',0)>0,sv(g)['rm']['sh']['truck'].get('a'));ok('인정 뒤에도 돈·날짜 그대로',g.evaluate('[__g.st.money,__g.st.day,__g.st.phase]')==[50000,1,'prep']);clk(g,'#n')
  net=sv(g)['rm']['sh']['truck']['a']['net']
  # 분식집도 인정된 것으로 두고 나갔다 4시간 뒤에 돌아옴. 시계는 저장의 시각을 뒤로 밀어서 흉내
  def back(h,extra=''):
   g.evaluate("()=>window.__yasikLeave()");g.wait_for_timeout(300);g.evaluate("([h,x])=>{const k='FB:248135/save',o=JSON.parse(JSON.parse(localStorage.getItem(k)));const d=h*36e5;o.rm.at-=d;for(const q of Object.values(o.rm.sh))if(q.since)q.since-=d;new Function('o',x)(o);o.sn+=5;localStorage.setItem(k,JSON.stringify(JSON.stringify(o)));localStorage.removeItem('yasik_bak_248135')}",[h,extra]);g.close();return page()
  g=back(4,"o.rm.sh.snack.a={net:200000,need:{},served:20};o.rm.sh.bung={a:{net:30000,need:{robo:1},served:9},since:1}");g.wait_for_selector('.back');shot(g,'back',2600);want=50000+net//2//10*10+100000-20000-3000;got=g.evaluate('__g.alley.money');ok('4시간 번 돈(손 계산)',0<=got-want<=900,[got,want,'새로 여는 몇십 초 동안 번 돈만큼 더']);ok('빠진 가게는 쉬는 중',g.evaluate("document.querySelector('.bkr.off').textContent.includes('서빙 로봇')"));clk(g,'#nx');clk(g,'#nx') if g.query_selector('#nx') else 0
  g.wait_for_selector('.mapv');ok('받기를 눌러도 두 번 안 들어감',g.evaluate('__g.alley.money')-got<50);clk(g,'.sgs[data-k=snack]');g.wait_for_timeout(200);clk(g,'#ct');g.wait_for_selector('.deed');shot(g,'deed')
  # 한 해가 지나 건물주가 옴
  who=g.evaluate("(()=>{for(let m=12;m<240;m+=12){const c={...__g.alley.rm.sh.snack.c,m,last:0,seen:m/12-1},v=__g.RM.L.visit('snack',c);if(v&&v.ask&&v.low>0)return m}return 12})()")
  for a in('yes','cut'):
   g=back(0.01,f"Object.assign(o.rm.sh.snack.c,{{r:.2,p0:.2,m:{who},last:0,seen:{who//12-1},free:0}})");g.wait_for_selector('[data-a]');(shot(g,'lord') if a=='yes' else 0);clk(g,f'[data-a={a}]');g.wait_for_timeout(300);shot(g,'lord_'+a);r=sv(g)['rm']['sh']['snack']['c'];ok('건물주 '+a,.2<=r['r']<=.21 and r['free']==(1 if a=='yes' else 0),[r['r'],r['free']]);clk(g,'#nx');g.wait_for_selector('.mapv')
  # 분식집 접기
  m=g.evaluate('__g.alley.money');clk(g,'.sgs[data-k=snack]');g.wait_for_timeout(200);clk(g,'#ct');g.wait_for_selector('#sh');clk(g,'#sh');g.wait_for_selector('#y');clk(g,'#y');g.wait_for_selector('.mapv');ok('접으면 보증금 600,000 + 권리금 240,000',g.evaluate('__g.alley.money')-m in range(840000,841000),g.evaluate('__g.alley.money')-m);ok('가게 기록은 남음','snack' not in sv(g)['open'])
  ok('다음 가게(탕후루)는 계속 열 수 있음',g.evaluate("!!document.querySelector('.sgs[data-k=tang]').dataset.op")==True)
  # 세로 폰
  g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(400);clk(g,'#ct');g.wait_for_selector('.deed');shot(g,'contract_port');clk(g,'#n');g.wait_for_selector('.mapv')
  g.set_viewport_size({'width':760,'height':360})
  # 직접 장사 하루: 월세가 영수증에 나오고, 다른 가게 돈도 들어옴
  clk(g,'.sgs[data-k=truck]');g.wait_for_timeout(200);clk(g,'.sgs.cur');g.wait_for_function("__g.mode==='play'&&!__g.st.demo");g.evaluate("()=>{const a=__g.alley;a.rm.sh.truck.c=__g.RM.L.sign('truck',50000,'wol');a.rm.sh.bung={a:{net:80000,need:{},served:9},since:1};a.rm.at=Date.now()-36e5;__g.st.ct=__g.RM.ct('truck');__g.st.mb=0}")
  m=g.evaluate('__g.st.money');g.evaluate("__g.run({k:'ready'},'h')");g.wait_for_function("__g.st.phase==='open'");g.evaluate("()=>{const s=__g.st;let n=0;while(s.phase==='open'&&s.time<__g.S.dayLen(s)-1&&n++<20000)__g.S.step(s,1/30)}");g.evaluate("()=>{const s=__g.st;s.cust=s.cust.filter(c=>c.st==='happy');s.time=__g.S.dayLen(s)-.05}")
  g.wait_for_function("__g.st.phase==='result'",timeout=120000);q=g.evaluate('(({rev,pay,debt,dfee,rt,oth,ms,money})=>({rev,pay,debt,dfee,rt,oth,mr:ms&&ms.ok?ms.r:0,money}))(__g.st)');e=q['rev']-q['pay']-q['dfee'];ok('월세 20%·관리비 3%',q['rt']['rent']==int(round(e*.2))//10*10 and q['rt']['fee']==int(round(e*.03))//10*10,q);ok('돈 셈',q['money']==m+q['rev']-q['pay']-q['debt']-q['dfee']-q['rt']['rent']-q['rt']['fee']+q['oth']+q['mr'],[m,q['money']]);ok('다른 가게 1시간 10,000',abs(q['oth']-10000)<=60,q['oth']);ok('한 달 지남',sv(g)['rm']['sh']['truck']['c']['m']==1)
  shot(g,'receipt',3000);print('틀린 것',bad)
finally:s.kill()
