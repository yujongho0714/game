import subprocess,json,time,os
from playwright.sync_api import sync_playwright as P
OUT='/tmp/sk';os.makedirs(OUT,exist_ok=True);s=subprocess.Popen(['python3','-m','http.server','8799','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.5)
def ok(n,c,x=''):print('맞음' if c else '틀림',n,x,flush=True)
A={'money':500000,'open':['bung','truck','snack'],'shops':{},'sn':3,'sat':3,'last':'bung'}
with P() as p:
 b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 for n,w,h in(('fold',1000,790),('tall',390,844),('low',844,390)):
  g=b.new_context(viewport={'width':w,'height':h}).new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:ok('오류 없음',0,str(e)[:300]))
  g.add_init_script("if(!localStorage.getItem('yasik_solo')){localStorage.setItem('yasik_solo',%s)}"%json.dumps(json.dumps(A)));g.goto('http://localhost:8799/?al=0',timeout=90000);g.wait_for_function('window.__g')
  g.evaluate("document.querySelector('#so').click()");g.wait_for_selector('.mapv .sgs.cur');g.wait_for_timeout(900);g.screenshot(path=f'{OUT}/{n}_0.png');g.evaluate("document.querySelector('.lotr [data-go=bung]').click()");g.wait_for_function("__g.mode==='play'");g.evaluate("__g.st.mb=0");g.wait_for_selector('#ui #stk');g.wait_for_timeout(600)
  g.screenshot(path=f'{OUT}/{n}_1.png');g.click('#ui #stk');g.wait_for_timeout(450);g.screenshot(path=f'{OUT}/{n}_2.png');g.wait_for_timeout(1400);g.screenshot(path=f'{OUT}/{n}_3.png');g.click('[data-c=elec]');g.wait_for_timeout(250);g.click('[data-q="10"]');g.click('#bu');g.wait_for_timeout(1900);g.screenshot(path=f'{OUT}/{n}_4.png')
  m=g.evaluate('__g.st.money');sv=g.evaluate("JSON.parse(localStorage.getItem('yasik_solo'))");ok(n+' 10주 사고 돈 줄고 저장됨',m<500000 and sv['money']==m and sv['stk']['h']['elec']['n']==10,[m,sv['stk']])
  g.click('[data-q=m]');g.click('#se');g.wait_for_timeout(200);m2=g.evaluate('__g.st.money');ok(n+' 다 팔면 수수료만 빠짐',499000>m2-1000 and m2>=500000*.985 and m2<500000,m2);g.click('[data-q=m]');g.click('#bu');g.wait_for_timeout(100);ok(n+' 절반까지만',g.evaluate('__g.st.money')>=m2*.5-1,g.evaluate('__g.st.money'));g.click('#n');g.wait_for_timeout(300);ok(n+' 닫고 준비 화면',g.evaluate("!document.querySelector('.ph1')&&!!document.querySelector('#ui .rdy')"));g.close()
s.kill()
from PIL import Image
W=Image.new('RGB',(2000,1500));x=0
for j in range(5):
 W.paste(Image.open(f'{OUT}/fold_{j}.png').convert('RGB').resize((400,316)),(400*j,0));W.paste(Image.open(f'{OUT}/tall_{j}.png').convert('RGB').resize((350,757)),(400*j,320));W.paste(Image.open(f'{OUT}/low_{j}.png').convert('RGB').resize((400,185)),(400*j,1085))
W.save('/tmp/sk.png')
