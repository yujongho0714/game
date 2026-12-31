# 가게마다 자동 장사 영상: python3 tools/film_shops.py 가게,가게 포트 초
import subprocess,time,sys,json,os,shutil
from playwright.sync_api import sync_playwright as P
L=sys.argv[1].split(',');PT=sys.argv[2];SEC=float(sys.argv[3]);FPS=15;IT=dict(truck='fries',tang='tang_grape',cafe='cafe',burger='burger',pizza='pizza',rest='steak',buffet='gimbap',hotel='suite',motel='towel')
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/filmdist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for k in L:
    O=f'/tmp/fp_{k}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O);c=b.new_context(viewport={'width':1120,'height':630});g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    g.add_init_script('('+JS+")();localStorage.setItem('yasik_op','1');localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','tang','cafe','burger','pizza','rest','buffet','motel','hotel'],shops:{}}))");g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',polling=200)
    g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)}}');st=lambda n=1,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[n,d])
    st(2);g.click('#so');g.wait_for_selector('.shop');g.evaluate('window.DRAW=0');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(2)
    g.evaluate('''([k,m])=>{const{S,st:s}=__g;s.mb=0;s.day=3;s.seed=77;S.setHard(s,1);const M=[...s.menu];S.sideSet(s,m,1);for(const x of M)if(x!==m)S.sideSet(s,x,0);let q=s.evn;window.__log=[];window.__pump=f=>{};document.querySelector('[data-o=a]').click();document.querySelector('#opb').style.display='none'}''',[k,IT[k]]);st(3)
    g.evaluate("document.querySelector('.rdy .btn')?.click()");st(6);g.evaluate('''m=>{const s=__g.st;s.spawnT=1e9;s.callT=1e9;s.funT=1e9;s.fx=[];s.cust=[{id:900,slot:1,o:[m],p:80,pm:90,st:'wait',t:2,v:96},{id:901,slot:2,o:[m],p:80,pm:90,st:'wait',t:2,v:187}];for(const k in s.tiles)if(s.tiles[k].t===m){s.tiles[k].st=['room','suite'].includes(m)&&s.tiles[k].st==='d'?'e':'e';s.tiles[k].n=0}}''',IT[k]);st(2)
    for w in range(400):
      if g.evaluate("m=>{const s=__g.st;return Object.values(s.tiles).some(a=>a.t===m&&a.st!=='e')}",IT[k]):break
      st(1)
    g.evaluate("window.DRAW=1;__log.length=0;window.__sl=[];window.__lp={};window.__lg=[]")
    for f in range(int(FPS*SEC)):st(1,1/FPS);g.evaluate('f=>{for(const q of __sl)__log.push([f,...q]);__sl.length=0;__lg.push({...__lp})}',f);g.screenshot(path=f'{O}/{f:05d}.jpg',type='jpeg',quality=90)
    json.dump(g.evaluate('({log:__log,lp:__lg})'),open(f'/tmp/fp_{k}.json','w'));print(k,g.evaluate("[__g.st.phase,__g.st.served,__g.st.lost,__g.st.rev]"),flush=True);c.close()
finally:s.kill()
