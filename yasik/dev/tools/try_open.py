# 오프닝 시험. 쓰기: python3 try_open.py <묶은 폴더> <사진 폴더>
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright as P
D,O=sys.argv[1:3];PT=9200+os.getpid()%300;s=subprocess.Popen(['python3','-m','http.server',str(PT),'-d',D],stdout=-3,stderr=-3);time.sleep(.6);bad=0
def ok(n,c,x=''):
 global bad;bad+=not c;print('맞음' if c else '틀림',n,x,flush=True)
RMS="()=>{const A=__g.AU;if(!A.c||!A.g)return 0;if(!window.__an){__an=A.c.createAnalyser();__an.fftSize=32768;A.g.connect(__an)}const d=new Float32Array(32768);__an.getFloatTimeDomainData(d);return Math.sqrt(d.reduce((a,b)=>a+b*b,0)/d.length)}"
LOG="()=>window.__sl.map(q=>q[0])"
try:
 with P() as p:
  for name,pol,w,h in[('소리 허락된 기기','no-user-gesture-required',390,844),('처음 누르기 전에는 막는 기기','document-user-activation-required',884,412)]:
   b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy='+pol]);g=b.new_page(viewport={'width':w,'height':h});g.set_default_timeout(90000);er=[];g.on('pageerror',lambda e:(er.append(1),print('틀림 ERR',str(e)[:300])))
   g.add_init_script("window.__sl=[];window.__rec=[];setInterval(()=>{const g=window.__g,c=g&&g.cover&&g.cover();if(!c||!c.on)return;const A=g.AU;let v=0;if(A.c){if(!window.__a2){__a2=A.c.createAnalyser();__a2.fftSize=8192;A.g.connect(__a2)}const d=new Float32Array(8192);__a2.getFloatTimeDomainData(d);v=Math.sqrt(d.reduce((a,b)=>a+b*b,0)/8192)}__rec.push([c.ph(),A.c&&A.c.state,v,__sl.length,performance.now()])},100);addEventListener('pointerdown',()=>{window.__clk=window.__clk||performance.now()},true);");g.goto(f'http://localhost:{PT}/',wait_until='commit');g.wait_for_timeout(300);(w!=884) and ok(name+': 켤 때 글씨 없음',g.evaluate("document.querySelector('#load')?.innerText.trim()||''")=='')
   g.wait_for_timeout(3500) if w==884 else g.wait_for_function('window.__g&&__g.cover()&&__g.cover().on&&document.querySelector("#stv")?.style.display==="block"',polling=100)
   t0=time.time();tx=''
   if w==884:
    g.wait_for_timeout(2500);g.mouse.click(400,200);g.wait_for_timeout(9500);R=g.evaluate('({r:__rec,c:__clk})');B=[q for q in R['r'] if q[4]<R['c']];A=[q for q in R['r'] if R['c']+900<q[4]<R['c']+2200]
    ok(name+': 누르기 전에는 막혀 있음',all(q[1]!='running' and q[2]<1e-4 and q[3]==0 for q in B),len(B));ok(name+': 한 번 누르면 소리만 켜지고 오프닝은 이어짐',all(q[0]=='wait' and q[2]>.003 for q in A),[round(q[2],3) for q in A[:6]]);mx=max(q[2] for q in R['r'] if R['c']<q[4]<R['c']+600);ok(name+': 밀린 소리가 터지지 않음',mx<.12,round(mx,3))
   i=1;m=None
   while time.time()-t0<60:
    st=g.evaluate('[__g.cover().ph(),document.querySelector("#ui").innerText.trim().slice(0,20)]')
    if st[0]=='on':m=time.time()-t0;break
    if st[1]:tx=st[1]
    if i<9:g.screenshot(path=f'{O}/o{w}_{i}.png');print('  ',round(time.time()-t0,1),'초 소리 크기',round(g.evaluate(RMS),4));i+=1
    g.wait_for_timeout(600)
   ok(name+': 오프닝 동안 글씨 없음',tx=='',tx);ok(name+': 저절로 메뉴까지',bool(m),round(m or 0,1));g.wait_for_timeout(1200);g.screenshot(path=f'{O}/o{w}_9.png');L=g.evaluate(LOG);ok(name+': 발소리와 시작 소리',sum(q.startswith('wstep') for q in L)>6 and L.count('opening')==1,[sum(q.startswith('wstep') for q in L),L.count('opening')]);ok(name+': 메뉴 단추 있음',g.evaluate("document.querySelectorAll('#ui button').length")>3)
   # 골목으로 들어가면 비가 멈춤
   g.evaluate("[...document.querySelectorAll('#ui button')].find(b=>/혼자/.test(b.textContent)).click()");g.wait_for_selector('.mapv');g.wait_for_timeout(1500);n=len([q for q in g.evaluate(LOG) if q.startswith('wstep')]);g.wait_for_timeout(1500);ok(name+': 들어가면 발소리 멈춤',n==len([q for q in g.evaluate(LOG) if q.startswith('wstep')]));ok(name+': 오류 없음',not er);b.close()
  # 빨리 넘기기
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=document-user-activation-required']);g=b.new_page(viewport={'width':640,'height':330});g.set_default_timeout(60000);g.add_init_script("window.__sl=[]");g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g&&__g.cover()&&__g.cover().on&&document.querySelector("#stv")?.style.display==="block"');g.wait_for_timeout(400);g.mouse.click(300,100);g.wait_for_timeout(400);g.keyboard.press('Space');g.wait_for_function("__g.cover().ph()==='on'",timeout=20000);ok('두 번 누르면 빨리 넘어감',True);ok('시작 소리는 한 번',g.evaluate(LOG).count('opening')==1);b.close()
finally:s.kill()
print('틀림',bad)
