# 공사 모드 화면 시험. 쓰기: python3 tools/hb.py <phone|wide|fold|tv> [사진 폴더]. 가짜 번호, 혼자 하기(폰 안 저장)만 씀. 바깥 인터넷은 막음
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright as P
os.chdir('/home/claude/foodstreet');SZ={'phone':(390,844),'wide':(884,412),'fold':(884,1000),'tv':(1280,720)};n=sys.argv[1];W,H=SZ[n];OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/ph';PT=8800+list(SZ).index(n);bad=0
s=subprocess.Popen(['python3','-m','http.server',str(PT),'-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
def ok(t,c,x=''):
 global bad;bad+=0 if c else 1;print('맞음' if c else '틀림',t,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':H},has_touch=n!='tv');g.set_default_timeout(15000);er=[];g.on('pageerror',lambda e:(er.append(str(e)),print('ERR',str(e)[:600],flush=True)))
  g.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  g.add_init_script('('+JS+")();localStorage.setItem('yasik_solo',JSON.stringify({money:900000000,open:['bung'],shops:{}}))")
  g.goto(f'http://localhost:{PT}/?al=0');g.wait_for_function('window.__g',polling=200);ev=g.evaluate
  ev('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0||this.getRenderTarget())return R.__r.call(R,a,b)}}');ev('window.DRAW=0')
  step=lambda t:ev("n=>{for(let i=0;i<n;i++)__g.HOME.tick(1/30)}",max(1,round(t*30)))
  def pic(k):
   ev('window.DRAW=1');step(.07);g.wait_for_timeout(250);g.screenshot(path=f'{OUT}/b_{n}_{k}.png');ev('window.DRAW=0')
  # 겹치거나 화면 밖인 단추
  LAP="""()=>{const L=[...document.querySelectorAll('.hom .hs,.hom .hr button,.hom .bhx button,.hom .hc button,.hom .bs button,.hom .bb>.btn,.hom .hl,.hom .bht,.hom .hk button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>2&&!e.closest('[hidden]')&&getComputedStyle(e).display!=='none'}),B=[];const R=L.map(e=>e.getBoundingClientRect()),N=e=>(e.textContent||'').slice(0,14);R.forEach((r,i)=>{if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)B.push('밖:'+N(L[i]));R.forEach((q,j)=>{if(j>i&&Math.min(r.right,q.right)-Math.max(r.left,q.left)>2&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>2)B.push(N(L[i])+' x '+N(L[j]))})});return B}"""
  def lap(t):
   q=ev(LAP);ok('단추 안 겹침: '+t,not q,q)
  cl=lambda q:ev("q=>document.querySelector(q).click()",q)
  xy=lambda x,y,z=0:ev("([x,y,z])=>{const v=__g.HOME.v;return v.scr(x-v.h.w/2,z,y-v.h.h/2)}",[x,y,z])
  def tap(x,y,z=0):
   q=xy(x,y,z);g.mouse.click(*q);step(.1)
  def setup(k):ev("k=>{__g.HOME.on&&__g.HOME.close();__g.alley.money=9e8;__g.alley.home={v:1,at:k[0],own:['one',k[0]],z:0,h:{[k[0]]:k[1]}}}",k)
  g.click('#so');g.wait_for_selector('#myh');g.wait_for_timeout(300)
  exec(open(f'tools/hb_{sys.argv[3] if len(sys.argv)>3 else "a"}.py').read())
  ok('고장 글 없음',not er,er[:2]);print('틀림',bad)
finally:s.terminate()
