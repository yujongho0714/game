# 패드 연결 창: python3 tools/shot_pad.py WxH 결과.png [누를 줄]
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));PT=str(8800+W%89)
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.add_init_script('('+JS+""")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','chick'],shops:{}}));const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP""")
  g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200);st=lambda m=1,d=.04:g.evaluate('([n,d])=>__step(n,d)',[m,d])
  def hit(i,k):g.evaluate(f"GP[{i}].buttons[{k}].pressed=true");st(2);g.evaluate(f"GP[{i}].buttons[{k}].pressed=false");st(2)
  st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate("document.querySelector('[data-s=chick]').click()");g.wait_for_function("__g.st&&__g.st.shop==='chick'",polling=100);st(1);hit(0,5)
  g.evaluate("[...document.querySelectorAll('#tools button')].find(b=>b.textContent.includes('설정')).click()");st(3);g.screenshot(path='/tmp/pad_set.png');g.evaluate("document.querySelector('#gpb').click()");st(3)
  if len(sys.argv)>3:
    g.evaluate("document.querySelector('[data-k=\"0,grab\"]').click()");st(2);g.screenshot(path='/tmp/pad_cap.png');hit(0,7);st(2);print(g.evaluate("localStorage.getItem('yasik_pad0')||JSON.stringify(Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.includes('pad'))))"))
  g.evaluate("GP[0].buttons[0].pressed=true");st(1);g.screenshot(path=sys.argv[2])
finally:s.kill()
