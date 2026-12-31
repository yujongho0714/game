# 손동작이 진짜 손가락 움직임으로 되는지
import subprocess,time,math
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8261','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':844,'height':390}).new_page()
  g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.add_init_script('('+JS+')()');g.goto('http://localhost:8261/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d]);st(3);g.click('#so');st(2);g.click('.shop');st(4)
  for k in('tteok','hotteok','sotteok'):g.click(f'[data-s={k}] b');st(1)
  g.click('#n');st(4);g.click('.rdy .btn');st(5);g.wait_for_timeout(1300);st(3)
  g.evaluate("()=>{const s=__g.st;window.T=t=>s.tiles[Object.keys(s.tiles).find(k=>s.tiles[k].t===t)];s.spawnT=999;s.cust=[]}")
  at=lambda t:(g.evaluate("(t)=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>s.tiles[k].t===t).split(',').map(Number);Object.assign(__g.pos,{x:k[0]+.5,y:k[1]-.5,dx:0,dy:1})}",t),st(3))
  def box():r=g.locator('#bGrab').bounding_box();return r['x']+r['width']/2,r['y']+r['height']/2
  at('tteok');g.evaluate("()=>Object.assign(T('tteok'),{st:'m',p:0,rp:0,by:{}})");st(3);x,y=box();print('표시',g.get_attribute('#bGrab','data-z'));g.mouse.move(x+30,y);g.mouse.down();st(2);L=[]
  for i in range(1,60):
   a=i*.35;g.mouse.move(x+30*math.cos(a),y+30*math.sin(a));st(1);L.append(g.evaluate("()=>T('tteok').st+(T('tteok').rp||0)"))
   if i==14:g.screenshot(path='/tmp/ges_stir.png')
  g.mouse.up();print('젓기',sorted(set(L),key=L.index))
  at('hotteok');g.evaluate("()=>Object.assign(T('hotteok'),{st:'m',p:0,rp:0,by:{}})");st(3);g.mouse.move(x,y);g.mouse.down();L=[]
  for i in range(50):
   st(1);L.append(g.evaluate("()=>T('hotteok').st+(T('hotteok').rp||0)"))
   if i==14:g.screenshot(path='/tmp/ges_press.png')
  g.mouse.up();print('누르기',sorted(set(L),key=L.index))
  at('fryer');g.evaluate("()=>Object.assign(T('fryer'),{w:['sotteok','sotteok'],tn:3,p:1,rp:0,by:{}})");st(3);print('표시',g.get_attribute('#bGrab','data-z'));g.mouse.move(x,y);g.mouse.down();L=[]
  for i in range(70):
   g.mouse.move(x,y+(18 if i%2 else -18));st(1);L.append(g.evaluate("()=>T('fryer').tn+'/'+(T('fryer').rp||0)+'/'+T('fryer').c.length+'/'+(Object.values(__g.st.players)[0].hold?1:0)"))
   if i==6:g.screenshot(path='/tmp/ges_brush.png')
  g.mouse.up();print('바르기',sorted(set(L),key=L.index))
finally:s.kill()
