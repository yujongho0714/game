# 손동작이 진짜 손가락 움직임으로 되는지
import subprocess,time,math
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8271','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':844,'height':390}).new_page()
  g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.add_init_script('('+JS+')()');g.goto('http://localhost:8271/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d]);st(3);g.click('#so');st(2);g.click('.shop');st(4)
  for k in('tteok','hotteok','sotteok'):g.click(f'[data-s={k}] b');st(1)
  g.click('#n');g.evaluate('()=>{__g.st.money=90000;__g.st.up.au_tteok=1}');st(6);g.click('#shop');st(3);g.wait_for_timeout(300);g.screenshot(path='/tmp/au_shop.png');g.click('[data-pv=st_tteok] img');st(2);g.wait_for_timeout(500);g.screenshot(path='/tmp/au_tip.png');g.click('#pn');st(2);g.click('#n');st(2);g.click('.rdy .btn');st(5);g.wait_for_timeout(1300);st(3)
  g.evaluate("()=>{const s=__g.st;window.T=t=>s.tiles[Object.keys(s.tiles).find(k=>s.tiles[k].t===t)];s.spawnT=999;s.cust=[]}")
  at=lambda t:(g.evaluate("(t)=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>s.tiles[k].t===t).split(',').map(Number);Object.assign(__g.pos,{x:k[0]+.5,y:k[1]-.5,dx:0,dy:1})}",t),st(3))
  at('tteok')
  for L in(1,2,3,4):g.evaluate("(L)=>{__g.st.up={au_tteok:L,au_hotteok:L,au_fryer:L};Object.assign(T('tteok'),{st:'m',p:0,rp:0,by:{}})}",L);st(3);g.wait_for_timeout(150);g.screenshot(path=f'/tmp/au_{L}.png')
finally:s.kill()
