# 가게마다 준비 화면 사진. 인자: 나갈 폴더, 먼저 돌릴 코드(선택)
import subprocess,json,time,sys,os
from playwright.sync_api import sync_playwright as P
OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True);JS=sys.argv[2] if len(sys.argv)>2 else '';KS=(sys.argv[3] if len(sys.argv)>3 else 'bung,truck,snack,tang,cafe,burger,chick,pub,pizza,rest,buffet,motel,hotel').split(',')
s=subprocess.Popen(['python3','-m','http.server','8799','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.5)
A={'money':9e6,'open':['bung','truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet','motel','hotel'],'shops':{},'sn':3,'sat':3,'last':'bung'}
with P() as p:
 b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':960,'height':540}).new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
 g.add_init_script("if(!localStorage.getItem('yasik_solo')){localStorage.setItem('yasik_solo',%s)}"%json.dumps(json.dumps(A)));g.goto('http://localhost:8799/?al=0',timeout=90000);g.wait_for_function('window.__g');g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
 g.evaluate("document.querySelector('#so').click()");g.wait_for_selector('.mapv .sgs.cur');g.wait_for_timeout(500);g.evaluate("document.querySelector('.lotr [data-go=bung]').click()");g.wait_for_function("__g.mode==='play'")
 for k in KS:
  if k!='bung':g.evaluate(f"__g.run({{k:'go',s:'{k}'}},'h')");g.wait_for_function(f"__g.st.shop==='{k}'")
  g.evaluate("__g.st.mb=0");g.wait_for_timeout(400)
  if JS:print(k,g.evaluate(JS))
  g.evaluate("window.DR=1");g.wait_for_timeout(2600);g.screenshot(path=f'{OUT}/{k}.png');g.evaluate("window.DR=0")
s.kill()
from PIL import Image
I=[Image.open(f'{OUT}/{k}.png').convert('RGB').resize((640,360)) for k in KS];W=Image.new('RGB',(640*3,360*((len(I)+2)//3)));[W.paste(x,(640*(i%3),360*(i//3))) for i,x in enumerate(I)];W.save(f'{OUT}/all.jpg',quality=85)
