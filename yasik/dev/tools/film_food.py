# 가게 음식마다 만드는 순서 영상 → dist/v/<음식>.mp4. python3 tools/film_food.py 포트 몇번째/몇개
import subprocess,time,sys,os,shutil
PT=sys.argv[1];I,N=map(int,sys.argv[2].split('/'));only=sys.argv[3].split(',') if len(sys.argv)>3 else None;PD='/tmp/ffdist'+PT
from playwright.sync_api import sync_playwright as P
shutil.rmtree(PD,ignore_errors=True);shutil.copytree('dist',PD,ignore=shutil.ignore_patterns('v'))
s=subprocess.Popen(['python3','-m','http.server',PT,'-d',PD],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0];FPS=12
CAP="""()=>{document.head.insertAdjacentHTML('beforeend','<style>#zoom,#zoom2,#hud,#pad,#tools,#coach,#banner,#toast,#ui,.nm,.ring.lab:not(.bl),#cstrip,#leg,#crbar,.go,.goH,.cno,.nmk,.note,.ndl,.ord,.beat,.ph2,.fwin{display:none!important}#pcap{position:fixed;z-index:99;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;justify-content:center;background:#33231fee;color:#fff6e2;font-size:24px;padding:8px 10px 11px;text-align:center}#pcap b{background:#f5b93b;color:#3a211c;border-radius:9px;padding:1px 12px 3px;font-weight:400;white-space:nowrap}#pcap i{font-style:normal;color:#ffd76a}</style>');const d=document.createElement('div');d.id='pcap';document.body.append(d);window.cap=h=>{if(d._h!==h)d.innerHTML=d._h=h}}"""
SET="""t=>{const s=__g.st,S=__g.S,W=__g.W;s.cust=[];s.floor=[];s.fx=[];s.staff=[];s.calls=[];Object.assign(s,{spawnT:1e9,callT:1e9,funT:1e9,phase:'open',time:20,rush:9,up:{},tmd:1,gbd:1,sch:9,ms:null,slow:1,ing:1});for(const k in s.tiles){const[x,y]=k.split(',').map(Number);if(x>0&&y>0&&x<S.W-1&&y<S.H-1)delete s.tiles[k]}const K='5,4';s.tiles[K]={t,i:null,p:0,n:0,st:'e',rp:0,by:{},ol:0};const p=s.players.h;Object.assign(p,{x:5.5,y:3.42,dx:0,dy:1,mv:0,hold:null,sb:null,auto:0,pc:0,fy:null});Object.assign(__g.pos,{x:5.5,y:3.42,dx:0,dy:1});window.K=K;window.nx=.6;window.no=0;const V=W.C.position,wx=5.5-S.W/2,wz=4.2-S.H/2;W.target=()=>[V.clone().set(wx,2.75,wz+2.45),V.clone().set(wx,.55,wz+.05),0]}"""
# 한 장마다: 차례가 되면 재료를 들고 한 번 누름
STEP="""dt=>{const s=__g.st,S=__g.S,a=s.tiles[K],p=s.players.h;window.nx-=dt;s.spawnT=1e9;s.cust=[];const A={x:5.5,y:3.42,dx:0,dy:1};Object.assign(p,A);Object.assign(__g.pos,A);if(a.st==='d'){p.hold=null;cap('<b>완성</b><span>누르면 그대로 들려요</span>');return 1}const z=S.TWO[a.t].st[a.st];if(!z){if(window.ls!==a.st){window.ls=a.st;window.no++}cap('<b>'+window.no+'</b><span>익는 동안 기다리기</span>');a.p=Math.max(a.p,Math.min(.97,a.p+dt*.55));window.nx=.45;window.nw=1;return 0}if(window.ls!==a.st){window.ls=a.st;window.no++}
 const g=S.needAt(s,K,'h'),L=S.MENU[a.t];if(g){if(!p.hold||p.hold.g!==g){p.hold={k:'ing',g,c:g==='cold'?['mu','sc']:undefined};window.nx=Math.max(window.nx,.45)}}else if(p.hold)p.hold=null;const nm=g?S.ndName(s,K):'';cap('<b>'+window.no+'</b><span>'+(nm?'<i>'+nm+'</i> 들고 ':'')+z[0]+(z[2]>1?' '+Math.min(z[2],(a.rp||0)+1)+'/'+z[2]:'')+'</span>');if(window.nx<=0){if(S.GIM[a.t]&&a.st==='q'){p.hold=null;p.auto=1;S.grab(s,'h',K);p.auto=0}else S.grab(s,'h',K,S.PLAYS[z[1]]?1:0);window.nx=z[2]>3?.38:.55}return 0}"""
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':600,'height':400}).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:300],flush=True))
  g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet','motel','hotel'],shops:{}}))");g.goto('http://localhost:'+PT+'/');g.wait_for_function('window.__g',polling=200)
  g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};const W=__g.W,ic=W.icon;W.icon=function(...a){const d=window.DRAW;window.DRAW=1;try{return ic.apply(W,a)}finally{window.DRAW=d}};window.DRAW=0}');st=lambda k,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[k,d])
  L=g.evaluate("()=>{const S=__g.S,o=[];for(const k in S.SHOPDEF)for(const m of S.SHOPDEF[k].menu)if(!S.isDk(m)&&!o.some(q=>q[1]===m))o.push([k,m]);return o}");L=[q for q in L if not only or q[1] in only];L=[q for i,q in enumerate(L) if i%N==I];print(len(L),flush=True)
  st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate(f"document.querySelector('[data-s={L[0][0]}]').click()");g.wait_for_function(f"__g.st&&!__g.st.demo&&__g.st.shop==='{L[0][0]}'",polling=100);g.evaluate(CAP);cur=L[0][0]
  for sh,m in L:
   t0=time.time();O=f'/tmp/ff_{m}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
   if sh!=cur:g.evaluate("sh=>{__g.st.phase='prep';__g.st.players.h.lift=null;__g.run({k:'go',s:sh},'h')}",sh);g.wait_for_function(f"__g.st.shop==='{sh}'",polling=100);cur=sh
   st(2);g.evaluate('()=>{window.ls=null}');g.evaluate(SET,m);st(6);end=0;i=0
   while i<FPS*17 and end<FPS*1.3:
    if g.evaluate(STEP,1/FPS):end+=1
    g.evaluate('window.DRAW=1');st(1);g.screenshot(path=f'{O}/{i:04d}.jpg',type='jpeg',quality=86);g.evaluate('window.DRAW=0');i+=1
   subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',f'{O}/%04d.jpg','-vf','scale=480:-2,format=yuv420p','-c:v','libx264','-profile:v','main','-crf','31','-preset','slow','-an','-movflags','+faststart',f'dist/v/{m}.mp4'],check=True)
   print(m,'완성' if end else '끝까지 못 감',i,'장',os.path.getsize(f'dist/v/{m}.mp4')//1024,'KB',round(time.time()-t0),'초',flush=True)
finally:s.kill()
