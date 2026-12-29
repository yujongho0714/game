# 금고 화면: python3 tools/shot_safe.py 960x540 접두어
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2];PT='8221' if W>H else '8222'
s=subprocess.Popen(['python3','-m','http.server',PT,'-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
MOCK="""()=>{const D=window.__D={},W={};const P=__g.Net.prototype;P.vtx=async(no,f)=>{await 0;const r=f(D[no]?JSON.parse(JSON.stringify(D[no])):null);D[no]=r.v;(W[no]||[]).forEach(g=>g(JSON.parse(JSON.stringify(r.v))));return r};P.vwatch=(no,f)=>{(W[no]=W[no]||[]).push(f);f(D[no]);return()=>{W[no]=W[no].filter(q=>q!==f)}}}"""
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1.6).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('LOG',m.text[:200]) if m.type in('error','warning') and 'GL' not in m.text and 'three' not in m.text.lower() else None);g.add_init_script('('+JS+')()');g.goto(f'http://localhost:{PT}/');g.wait_for_function('window.__g',timeout=90000,polling=200);g.evaluate(MOCK)
  st=lambda n=1,d=.033:g.evaluate('([n,d])=>{const r=__g.safe.room();if(r&&!r._r){r._r=r.render;r.render=()=>{window.__on&&r._r()}}window.__on=0;if(!__g.W.R._r){__g.W.R._r=1}if(n>1)__step(n-1,d);window.__on=1;__step(1,d);window.__on=0}',[n,d])
  def shot(n):print(n,round(time.time()-T0),flush=True);st(1);g.wait_for_timeout(100);g.screenshot(path=f'/tmp/{pre}_{n}.png')
  def pin(q):
   for c in q:g.dispatch_event(f'.sfk [data-k="{c}"]','pointerdown');g.wait_for_timeout(60)
   g.wait_for_timeout(450);st(1)
  T0=time.time();st(3);g.click('#so');st(2);g.click('.shop');st(4);g.click('#n');st(3);g.evaluate("()=>{const s=__g.st;s.money=386000;for(const[k,t]of[['2,5','warmer'],['8,5','packer'],['3,2','freezer'],['7,2','robo'],['5,5','picker'],['5,2','pourer']])s.tiles[k]={t,c:[],i:null,p:0,n:0,...(t==='robo'?{b:{x:7.5,y:2.5,dx:0,dy:1,hold:null}}:{})}}");st(3);shot('prep')
  def safe():g.click('#sf');g.wait_for_selector('.vtp',timeout=60000);st(3)
  safe();shot('pick');g.click('#mk');g.wait_for_timeout(300);st(2);pin('1234');pin('1234');g.wait_for_timeout(300)
  for i,n in((26,'o1'),(26,'o2'),(22,'o3'),(24,'o4'),(26,'in0')):st(i);shot(n)
  st(6);g.click('[data-a="50000"]')
  for _ in range(5):g.click('#pi');g.wait_for_timeout(460);st(3)
  for k in('packer','warmer','freezer','robo','mold','pourer'):g.click(f'[data-in={k}]');g.wait_for_timeout(460);st(3)
  st(60);shot('in');print(g.evaluate("[JSON.stringify(__D).slice(0,300),__g.st.money,JSON.stringify(__g.st.vp)]"))
  print('그리기',g.evaluate("()=>{const i=__g.W.R.info,r=__g.safe.room();r._r();const a=[i.render.calls,i.render.triangles];__g.W.R.render(__g.W.S,__g.W.C);return [a,[i.render.calls,i.render.triangles]]}"));k=g.evaluate("()=>{const o=Object.values(__D)[0].it;return Object.keys(o).find(k=>o[k].t==='robo')}");x,y=g.evaluate("k=>__g.safe.room().at(k)",k);g.mouse.click(x,y-25);st(14);shot('sel');g.click('#lk');st(12);shot('shut');st(50)
  g.wait_for_selector('#sf',timeout=120000);safe();pin('9999');shot('bad')
finally:s.kill()
