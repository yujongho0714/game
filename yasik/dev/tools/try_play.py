# 연습장을 진짜 터치·패드·키보드로 해 보기
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8775','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for W,H in((820,380),(400,780)):
   g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:300]))
   g.add_init_script("const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP;window.__raf=requestAnimationFrame;window.__mt=0;window.__q=[];window.requestAnimationFrame=f=>window.__mt?__q.push(f):__raf(f)")
   g.goto('http://localhost:8775/?al=0');g.wait_for_function('window.__g',polling=200);g.click('#ty');g.wait_for_function('__g.TY&&__g.TY.on',polling=200);g.screenshot(path=f'/tmp/v19/pm{W}.png');go=lambda i:g.click(f'.tmc[data-i="{i}"]');go(3);g.evaluate("window.__mt=1");g.wait_for_timeout(300)
   g.evaluate("window.T0=performance.now();window.fr=(n,d=.033)=>{const R=__g.W.R,r=R.render;for(let i=0;i<n;i++){T0+=d*1000;if(i<n-1)R.render=()=>{};{const q=__q;__q=[];q.forEach(f=>f(T0))}R.render=r}}");st=lambda t:g.evaluate("t=>fr(Math.round(t/.033))",t)
   e=lambda q:g.evaluate('()=>__g.TY.T.'+q);B=g.locator('.tg.p0').bounding_box();cx,cy=B['x']+B['width']/2,B['y']+B['height']/2
   st(.3);g.mouse.move(cx,cy);g.mouse.down();g.mouse.up();st(.1);ok(f'{W}x{H} 터치 한 번에 한 조각',e('sl.length')==1);st(1);ok('안 누르면 안 썰림',e('sl.length')==1)
   g.keyboard.press('Space');st(.1);ok('스페이스로 또 한 조각',e('sl.length')==2);g.evaluate("GP[0].buttons[0].pressed=true");st(.1);g.evaluate("GP[0].buttons[0].pressed=false");st(.1);n=e('sl.length');ok('패드 첫 누름은 등록, 둘째는 썰기',n in(2,3),n);g.evaluate("GP[0].buttons[0].pressed=true");st(.1);g.evaluate("GP[0].buttons[0].pressed=false");st(.1);ok('패드로 썰림',e('sl.length')>n)
   g.mouse.down();st(6);g.mouse.up();ok('꾹 누르고만 있어도 끝',e('st.p')=='done');st(4.5);g.screenshot(path=f'/tmp/v19/bg{W}.png');ok('햄버거에 내 조각',e('it.length')>=7,e('res'));st(1);g.mouse.down();g.mouse.up();st(.1);ok('다시 하기',e('sl.length')==0)
   g.click('#tb');go(5);st(.3);g.mouse.move(cx,cy);g.mouse.down();st(.6);ok('누르는 동안 들림',e('h[0]')>.5);g.mouse.up();st(2);ok('떼면 펼쳐짐',e('st.p')=='done',e('res'));st(1.5);g.mouse.down();g.mouse.up();st(.1)
   g.mouse.down();st(4);ok('계속 눌러도 완성',e('st.p')=='done');g.mouse.up()
   g.click('#tb');go(4);st(.3);g.mouse.move(cx,cy)
   for i in range(3):g.mouse.down();st(.5);g.mouse.up();st(1.6)
   st(1);ok('세 번 휙에 파스타',e('st.p')=='done',e('res'));g.screenshot(path=f'/tmp/v19/pa{W}.png');
   for i,nm in((0,'붕어빵'),(1,'탕후루'),(2,'라테')):
    g.click('#tb');go(i);st(.3);g.mouse.move(cx,cy);g.mouse.down();st(1.2);g.screenshot(path=f'/tmp/v19/pp{i}{W}.png');st(10);g.mouse.up();st(2.6);ok(nm+' 꾹 누르고만 있어도 끝',e('st.p')=='done',e('res'));st(.8);g.screenshot(path=f'/tmp/v19/pq{i}{W}.png');ok(nm+' 도감 저장',g.evaluate("k=>Object.keys(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(x=>x.endsWith(k)))||'{}')).length",['bk_bung','bk_tang','bk_latte'][i])==1);st(1);g.mouse.down();st(.06);g.mouse.up();st(.1);ok(nm+' 다시 하기',e('st.p')!='done')
   ok('버거 도감에 안 섞임',g.evaluate("Object.keys(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(x=>x.endsWith('burbook'))))).length")<=2)
   g.click('#tb');st(.3);g.click('#tx');st(.3);ok('나가면 첫 화면',g.is_visible('#so'));g.close()
finally:s.kill()
