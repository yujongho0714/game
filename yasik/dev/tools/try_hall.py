# 화면으로 옮겨 보기: 홀 물건 들기·놓기·치우기·되돌리기, 손님이 옮긴 자리로 오는지. 사진은 OUT
import subprocess,json,time,sys,os
from playwright.sync_api import sync_playwright as P
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/hl';os.makedirs(OUT,exist_ok=True);s=subprocess.Popen(['python3','-m','http.server','8799','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.5);BAD=[0]
def ok(n,c,x=''):BAD[0]+=0 if c else 1;print('맞음' if c else '틀림',n,x,flush=True)
ALL='bung,truck,snack,tang,cafe,burger,chick,pub,pizza,rest,buffet,motel,hotel'.split(',');A={'money':9e6,'open':ALL,'shops':{},'sn':3,'sat':3,'last':'bung'}
with P() as p:
 b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':960,'height':540}).new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:ok('오류 없음',0,str(e)[:300]))
 g.add_init_script("if(!localStorage.getItem('yasik_solo')){localStorage.setItem('yasik_solo',%s)}"%json.dumps(json.dumps(A)));g.goto('http://localhost:8799/?al=0',timeout=90000);g.wait_for_function('window.__g');g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
 def shot(n,ms=2200):g.evaluate('window.DR=1');g.wait_for_timeout(ms);g.screenshot(path=f'{OUT}/{n}.png');g.evaluate('window.DR=0')
 g.evaluate("document.querySelector('#so').click()");g.wait_for_selector('.mapv .sgs.cur');g.wait_for_timeout(500);g.evaluate("document.querySelector('.lotr [data-go=bung]').click()");g.wait_for_function("__g.mode==='play'")
 for k in ALL:
  if k!='bung':g.evaluate(f"__g.run({{k:'go',s:'{k}'}},'h')");g.wait_for_function(f"__g.st.shop==='{k}'")
  g.evaluate("__g.st.mb=0");g.wait_for_timeout(500)
  r=g.evaluate("""async()=>{const G=__g,H=G.W.hall,S=G.S,w=ms=>new Promise(f=>setTimeout(f,ms));if(!H.any())return{none:1};const C=G.ST.cr;C.open(0);await w(60);const o={n:0,fail:[]};
   for(const q of H.L){const d=H.def(q),x=Math.round(d[0]),y=Math.round(d[1]);if(!H.out(x,y))continue;const hit=H.at(G.st.hp,x,y);if(!hit)continue;const b=H.box();let T=null;for(let X=b[0];X<=b[2]&&!T;X++)for(let Y=b[1];Y<=b[3]&&!T;Y++)if(H.out(X,Y)&&!H.at(G.st.hp,X,Y)&&Math.hypot(X-x,Y-y)>1.5)T=[X,Y];if(!T)continue;
     C.set(0,x,y);C.act(0,'grab');C.set(0,...T);C.act(0,'grab');await w(90);const v=(G.st.hp||{})[hit.i],p=hit.o.position;if(!v||v[0]!==T[0]||v[1]!==T[1]||Math.abs(p.x+S.W/2-T[0]-.5)>.01)o.fail.push(hit.i);else o.n++;}
   o.seats=(G.W.seats||[]).length;return o}""");print(k,r,flush=True)
  if r.get('none'):continue
  ok(k+' 홀 물건 옮기기',not r['fail'] and r['n']>0,r)
  if k in('cafe','burger','snack','bung'):shot('hall_'+k)
  r=g.evaluate("""async()=>{const G=__g,H=G.W.hall,C=G.ST.cr,w=ms=>new Promise(f=>setTimeout(f,ms));const q=H.L.find(q=>{const p=H.pos(q,G.st.hp);return p&&H.out(Math.round(p[0]+G.S.W/2-.5),Math.round(p[1]+G.S.H/2-.5))}),p=H.pos(q,G.st.hp);C.set(0,Math.round(p[0]+G.S.W/2-.5),Math.round(p[1]+G.S.H/2-.5));const h=H.at(G.st.hp,Math.round(p[0]+G.S.W/2-.5),Math.round(p[1]+G.S.H/2-.5));C.act(0,'shop');await w(90);const gone=!h.o.visible,sv=JSON.stringify(G.S.saveOf(G.st).hp);C.act(0,'all');await w(90);const back=h.o.visible&&Math.abs(h.o.position.x-h.x)<.01;C.close();return[gone,back,sv.length]}""");ok(k+' 홀 물건 치우기, 처음대로',r[0] and r[1],r)
 # 손님 자리를 네 방향으로 옮기고 장사: 손님이 그 앞에 서는지
 for k,T in(('snack',['0,3','10,4','5,7']),('burger',['0,3','10,4','5,0']),('tang',['0,3','10,4','5,7']),('motel',['3,0','10,1','5,7']),('hotel',['10,3','0,5','4,7']),('rest',['5,5','7,6','2,5'])):
  g.evaluate(f"__g.run({{k:'go',s:'{k}'}},'h')");g.wait_for_function(f"__g.st.shop==='{k}'");g.evaluate("__g.st.mb=0");g.wait_for_timeout(300)
  n=g.evaluate("""T=>{const G=__g,S=G.S,s=G.st,p=s.players.h;p.cr=1;let n=0;const L=Object.keys(s.tiles).filter(q=>s.tiles[q].t==='serve');T.forEach((t,i)=>{S.grab(s,'h',L[i]);S.grab(s,'h',t);if(p.lift){S.grab(s,'h',L[i])}if(s.tiles[t]&&s.tiles[t].t==='serve')n++});p.cr=0;p.lift=null;return n}""",T)
  g.evaluate("__g.run({k:'ready'},'h')");
  try:g.wait_for_function("__g.st.phase==='open'",timeout=8000)
  except Exception:ok(k+' 옮긴 뒤 장사 시작',0,g.evaluate("JSON.stringify(__g.st.ev.slice(-2))"));continue
  g.evaluate("""()=>{const G=__g,s=G.st;s.spawnT=99;s.cust=[];for(const q of Object.values(s.tiles).filter(a=>a.t==='serve'))s.cust.push({id:900+q.slot,slot:q.slot,o:[s.menu[0]],p:400,pm:400,st:'come',t:0,v:7+q.slot*31})}""");g.wait_for_timeout(1300);shot(f'walk_{k}',900);g.wait_for_timeout(3500)
  r=g.evaluate("""()=>{const G=__g,s=G.st;let bad=[];for(const c of s.cust){const e=G.W.cust.get(c.id),k=Object.keys(s.tiles).find(q=>s.tiles[q].slot===c.slot),[x,y]=k.split(',').map(Number);if(!e){bad.push('none');continue}const d=Math.hypot(e.ch.root.position.x+G.S.W/2-x-.5,e.ch.root.position.z+G.S.H/2-y-.5);if(d>1.3||c.st!=='wait'||!e.ch.root.visible)bad.push([k,d.toFixed(1),c.st])}return bad}""");ok(k+' 손님이 옮긴 자리 앞에 섬',n==3 and not r,[n,r]);shot(f'wait_{k}',1200)
  g.evaluate("__g.st.cust.forEach(c=>{c.st='happy';c.t=0})");g.wait_for_timeout(5000);g.evaluate("(()=>{const s=__g.st;s.cust=[];s.phase='prep';s.ready={};__g.S.freshDay&&__g.S.freshDay(s)})()");g.wait_for_timeout(300)
s.kill();print('틀림',BAD[0])
