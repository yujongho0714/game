# 냉장고 열고 꺼내기 + 생맥주 따르기 영상: 결과 /tmp/fq_fridge
import subprocess,time,json,os,shutil
from playwright.sync_api import sync_playwright as P
FPS=15;PT='8931';O='/tmp/fq_fridge';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/filmdist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1120,'height':630});g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
  g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','chick'],shops:{}}))");g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200)
  g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)}}');st=lambda n=1,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,d])
  st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate('window.DRAW=0');g.evaluate("document.querySelector('[data-s=chick]').click()");g.wait_for_function("__g.st&&__g.st.shop==='chick'",polling=100);st(2)
  g.evaluate("()=>{const{S,st:s}=__g;s.mb=0;s.day=3;s.money=1e6;S.sideSet(s,'beer',1);s.money=5e4}");st(3);g.evaluate("__g.S.setReady(__g.st,'h')");st(25)
  g.evaluate("""()=>{const s=__g.st,T=s.tiles;s.spawnT=1e9;s.callT=1e9;s.funT=1e9;s.fx=[];s.cust=[{id:900,slot:1,o:['ck_fri','dk_cola'],p:80,pm:90,st:'wait',t:2,v:96},{id:901,slot:2,o:['beer','beer'],p:80,pm:90,st:'wait',t:2,v:187}];const k=t=>Object.keys(T).find(k=>T[k].t===t);window.K={ck:k('ck_fri'),fr:k('ig_cold'),be:k('beer'),s1:Object.keys(T).find(k=>T[k].slot===1),s2:Object.keys(T).find(k=>T[k].slot===2)};T[K.ck].st='f';T[K.ck].rp=0;
   window.GO=k=>{const S=__g.S,[tx,ty]=k.split(',').map(Number),Q=S.walk(s,__g.pos,k),p=__g.pos;if(!Q)return 0;const q=Q.length>1?Q[1]:Q[0],dx=q[0]+.5-p.x,dy=q[1]+.5-p.y,l=Math.hypot(dx,dy),v=Math.min(l,.26);if(Q.length>1||l>.08){p.x+=dx/l*v;p.y+=dy/l*v;p.dx=dx/l;p.dy=dy/l;p.mv=1;return 0}p.dx=tx+.5-p.x;p.dy=ty+.5-p.y;return 1};
   window.G=k=>__g.run({k:'grab',tk:k,q:1},'h');window.SC=[['g','ck'],['g','fr'],['p','mu'],['p','sc'],['g','ck'],['g','ck'],['g','ck'],['g','fr'],['p','dk_cola'],['g','s1'],['g','be'],['g','be'],['g','be'],['g','be'],['g','be'],['g','be'],['g','be'],['g','be'],['g','be'],['g','s2']];window.CD=10;
   window.TICK=()=>{const e=SC[0];if(!e){return}if(e[0]==='g'&&!GO(K[e[1]])){CD=Math.max(CD,6);return}if(--CD>0)return;if(e[0]==='g')G(K[e[1]]);else __g.run({k:'fr',w:e[1]},'h');SC.shift();CD=e[1]==='fr'||(SC[0]&&SC[0][0]==='p')||e[0]==='p'?14:9}}""")
  g.evaluate("window.DRAW=1;window.__log=[];window.__sl=[];window.__lp={};window.__lg=[]")
  f=0;end=0
  while f<FPS*30 and end<20:
    g.evaluate('TICK()');st(1);g.evaluate('f=>{for(const q of __sl)__log.push([f,...q]);__sl.length=0;__lg.push({...__lp})}',f);g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90);f+=1
    if g.evaluate('!SC.length'):end+=1
  json.dump(g.evaluate('({log:__log,lp:__lg})'),open('/tmp/fq_fridge.json','w'));print(f,g.evaluate('[__g.st.served,__g.st.rev,SC.length]'))
finally:s.kill()
