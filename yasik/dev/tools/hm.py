import subprocess,time,sys,os
from playwright.sync_api import sync_playwright as P
os.chdir('/home/claude/foodstreet')
s=subprocess.Popen(['python3','-m','http.server','8797','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0];SZ={'open':(932,780),'cover':(880,374),'coverp':(374,880),'tv':(1280,720)}
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);n=sys.argv[1];W,H=SZ[n]
  g=b.new_page(viewport={'width':W,'height':H},has_touch=True);g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:500],flush=True))
  g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:%s,open:['bung','truck','snack'],shops:{}}))"%(sys.argv[2] if len(sys.argv)>2 else '900000000'))
  g.goto('http://localhost:8797/?al=0');g.wait_for_function('window.__g',polling=200);ev=g.evaluate
  ev('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0||this.getRenderTarget())return R.__r.call(R,a,b)}}');ev('window.DRAW=0')
  g.click('#so');g.wait_for_selector('#myh');g.wait_for_timeout(300)
  ev("()=>{__g.alley.shops={bung:{staff:[{id:'w1',name:'콩이',v:5,role:'serve',on:1},{id:'w2',name:'단추',v:9,role:'cook',on:1}],menu:['fish:bean']},snack:{menu:['tbk','ramen'],staff:[]}}}")
  exec(open(sys.argv[3] if len(sys.argv)>3 else '/tmp/hm_a.py').read())
finally:s.terminate()
