# 음식마다 만드는 단계 모아 보기
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8391','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':900,'height':500}).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8391/');g.wait_for_function('window.__g',timeout=90000,polling=200);g.evaluate("__step(2,.03)");g.click('#so');g.wait_for_selector('.shop')
  g.evaluate("""()=>{const{S,W,M}=__g,K=Object.keys(S.MENU);let h='<div id=X style="position:fixed;inset:0;z-index:99999;background:#e9d9ba;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font:15px Jua;width:1500px;height:1100px">';
   for(const k of K){const L=[...S.TWO[k].L,'d'];h+='<div style="display:flex;align-items:center"><b style="width:74px">'+S.MENU[k].n+'</b>';for(const st of L){const g=M.stationMesh(k);g.userData.food.add(M.ownFood(k,st,S.MENU[k].y,S.TWO[k].L));h+='<img style="width:58px;height:58px" src="'+W.icon(g,100,{from:[0,2.5,1.5],at:[0,.55,.05]})+'">'}h+='</div>'}document.body.insertAdjacentHTML('beforeend',h+'</div>')}""")
  g.set_viewport_size({'width':1500,'height':1100});g.wait_for_timeout(500);g.screenshot(path='/tmp/stage.png')
finally:s.kill()
