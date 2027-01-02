# 모든 화면 모양에서 잘리는 것 찾기: python3 tools/try_fit.py [포트] [사진크기 WxH,..]
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright as P
PORT=sys.argv[1] if len(sys.argv)>1 else '8901';SH=sys.argv[2].split(',') if len(sys.argv)>2 else []
SZ=[(320,568),(360,640),(344,882),(412,915),(430,932),(568,320),(640,360),(740,360),(882,344),(915,412),(932,430),(673,841),(841,673),(820,1180),(1180,820),(412,450),(1024,600),(1280,720),(1920,1080),(2560,1080)]
if len(sys.argv)>3:SZ=[tuple(map(int,q.split('x'))) for q in sys.argv[3].split(',')]
JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
AU='''()=>{const W=innerWidth,H=innerHeight,out=[],seen=new Set();
const vis=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05)return 0}return 1};
const nm=e=>(e.id?'#'+e.id:'.'+String(e.className).split(' ')[0])+'['+(e.textContent||'').trim().replace(/\\s+/g,' ').slice(0,16)+']';
for(const e of document.querySelectorAll('#ui *,#hud *,#tools *,#pad button,.vt *,.fpk *,#bills *,#leg *,#crbar *,body>div *')){
 if(seen.has(e)||e.closest('#cv,svg'))continue;seen.add(e);
 const leaf=e.matches('button,img,canvas,input')||[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!leaf)continue;
 const r=e.getBoundingClientRect();if(r.width<4||r.height<4||!vis(e))continue;
 if(e.closest('#ov')&&!e.closest('.fpk'))continue;if(e.closest('#stick,#toast,.city,.sky'))continue;
 let box=[0,0,W,H],sx=0,sy=0,dead=0;
 for(let n=e.parentElement;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n),q=n.getBoundingClientRect();
  const ax=/auto|scroll/.test(c.overflowX)&&n.scrollWidth>n.clientWidth+1,ay=/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+1;
  if(ax)sx=1;if(ay)sy=1;
  if(/hidden|clip/.test(c.overflowX)&&!sx){box[0]=Math.max(box[0],q.left);box[2]=Math.min(box[2],q.right)}
  if(/hidden|clip/.test(c.overflowY)&&!sy){box[1]=Math.max(box[1],q.top);box[3]=Math.min(box[3],q.bottom)}
  if(ax||ay){if(q.left<-2||q.right>W+2||q.top<-2||q.bottom>H+2)dead=1}}
 const o=[];if(!sx&&(r.left<box[0]-3||r.right>box[2]+3))o.push('가로'+Math.round(Math.max(box[0]-r.left,r.right-box[2])));if(!sy&&(r.top<box[1]-3||r.bottom>box[3]+3))o.push('세로'+Math.round(Math.max(box[1]-r.top,r.bottom-box[3])));if(dead)o.push('창밖');
 const cs=getComputedStyle(e);if(/hidden|clip/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+3&&!e.matches('img,input'))o.push('글씨잘림');
 if(!o.length&&!sx&&!sy&&e.matches('button')&&!e.closest('.fpk')&&e.offsetParent!==null){const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(t&&t!==e&&!t.closest('#load')&&!(e.closest('#tools,#pad,#hud,#bills')&&document.querySelector('.mid,.ptb,.vt,.dz')) &&!e.contains(t)&&!t.contains(e)&&getComputedStyle(e).pointerEvents!=='none'&&!['pad','cv'].includes(t.id))o.push('가려짐 '+nm(t))}
 if(o.length)out.push(nm(e)+' '+o.join(' '))}
return out}'''
SC=[('준비',"home()"),('상점0',"home();q('#shop')"),('상점2',"home();q('#shop');q('[data-t=\"2\"]')"),('상점4',"home();q('#shop');q('[data-t=\"4\"]')"),('메뉴판',"home();q('#mn')"),('은행',"home();q('#bk')"),('꾸미기',"home();q('#sd')"),('손님방식',"home();q('#hm')"),('옮기기',"home();q('#mp')"),('설정',"home();q('#bSnd')"),('도움',"home();q('#bHelp')"),('패드',"home();q('#bSnd');q('#gpb')"),('나가기',"home();q('#bOut')"),('금고',"home();q('#sf')"),('포크레인',"home();q('#cr')"),('장사',"play()"),('맛창',"play();fy()"),('결과',"home();s().phase='result';s().rev=5200;s().ms=null"),('캐릭터',"home();q('#dr')")]
HE='''window.q=x=>{const e=document.querySelector(x);if(!e){window.MISS=x;return}e.click();__step(2,1/20)};window.s=()=>__g.st;
window.home=()=>{for(let i=0;i<4;i++){const b=[...document.querySelectorAll('.vtx,.vtout button,#dok,#ok2')][0];if(b)b.click()}const z=document.body.classList;if(z.contains('vault')){const e=[...document.querySelectorAll('.vt button')].find(b=>/닫기|나가기/.test(b.textContent));e&&e.click()}if(z.contains('crane')){const e=[...document.querySelectorAll('#crbar button')].find(b=>/끝|닫기/.test(b.textContent));e&&e.click()}const n=document.querySelector('#ui #n');if(n)n.click();for(const t of[1,2]){const b=[...document.querySelectorAll('#ui button,.dz button')].find(b=>/^(닫기|다 됐어요|완료|끝내기|확인|그만)/.test(b.textContent.trim()));if(b)b.click()}const S=s();S.mb=0;S.cust=[];S.ready={};S.phase='prep';__step(4,1/20)};
window.play=()=>{home();const S=s();S.ms=null;__g.S.sideSet(S,'hotbar',true);for(const w in S.players)__g.S.setReady(S,w);S.spawnT=S.callT=S.funT=1e9;S.cust=[0,1,2].map(i=>({id:900+i,slot:i,o:['hb:chili','fish:bean','fish:bean'],p:900,pm:900,st:'wait',t:0,v:41+i}));S.time=5;__step(40,1/20)};
window.fy=()=>{const S=s(),F=Object.keys(S.tiles).find(k=>S.tiles[k].t==='fryer');Object.values(S.players)[0].fy=F;__step(4,1/20)}'''
s=subprocess.Popen(['python3','-m','http.server',PORT,'-d','/home/claude/foodstreet/dist'],stdout=-3,stderr=-3);time.sleep(.6);bad=0
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for W,H in SZ:
   c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True);g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300],flush=True));ev=g.evaluate
   g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','tang','cafe','burger'],shops:{}}))")
   g.goto(f'http://localhost:{PORT}/?al=0');g.wait_for_function('window.__g',polling=200);ev("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};window.DRAW=0;const t=document.createElement('style');t.textContent='*{animation:none!important;transition:none!important}';document.head.append(t)}");ev(HE);st=lambda n:ev('n=>__step(n,1/20)',n);st(4)
   def chk(n):
    global bad
    r=list(dict.fromkeys(ev(AU)));m=ev("(()=>{const m=window.MISS;window.MISS=0;return m})()")
    if m:print(f'  {W}x{H} {n} 못 엶 {m}',flush=True)
    if r:bad+=len(r);print(f'{W}x{H} {n} {len(r)}: '+' / '.join(r[:5]),flush=True)
    if f'{W}x{H}' in SH:ev('window.DRAW=1');st(1);g.screenshot(path=f'/tmp/fit/{W}x{H}_{n}.png');ev('window.DRAW=0')
   chk('첫화면');ev("document.querySelector('#so').click()");st(6);g.wait_for_timeout(200);chk('가게고르기')
   for _ in range(25):
    ev("()=>{const e=document.querySelector('[data-k=bung],[data-s=bung]');e&&e.click()}");st(8);g.wait_for_timeout(150)
    if ev("!!(__g.st&&!__g.st.demo)"):break
   st(4);ev("()=>{const S=s();S.money=9e6}")
   if not ev('!!__g.st')or ev('!!__g.st.demo'):print(W,H,'못 들어감',flush=True);continue
   chk('처음메뉴')
   for n,j in SC:
    try:ev('()=>{'+j+'}');st(4);chk(n)
    except Exception as e:print(W,H,n,'오류',str(e)[:160],flush=True)
   c.close();print(f'-- {W}x{H} 끝',flush=True)
  b.close()
finally:s.kill()
print('잘린 것',bad)
