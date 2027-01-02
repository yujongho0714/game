# 지도 사진: 폰 가로·세로, 접는 폰, 티비, 둘이 한 화면. 인자: 저장 폴더
import subprocess,json,time,sys,os
from playwright.sync_api import sync_playwright as P
OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True);s=subprocess.Popen(['python3','-m','http.server','8797','-d','/tmp/distm'],stdout=-3,stderr=-3);time.sleep(.6)
A={'money':432100,'open':['bung','truck','snack','bung#2','bung#3','snack#2'],'shops':{},'sn':3,'sat':3,'last':'bung#2'}
I="if(!localStorage.getItem('yasik_solo')){localStorage.setItem('yasik_look',JSON.stringify({skin:0,hair:'wolf',hc:3,out:'suit',oc:1,ap:-1,hat:'beret',tc:0,face:'cool',ex:'glass'}));localStorage.setItem('yasik_solo',JSON.stringify(%s))}"%json.dumps(A)
PAD=";const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=%s;navigator.getGamepads=()=>GP"
V=[('phone',740,360,2,1),('tall',390,844,2,0),('fold',884,1000,1,0),('tv',1600,900,1,1)]
only=sys.argv[2:] 
with P() as p:
 b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 for n,w,h,r,pad in V:
  if only and n not in only:continue
  g=b.new_context(viewport={'width':w,'height':h},device_scale_factor=r).new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:300]));g.add_init_script(I+PAD%('[mk(0)]' if pad else '[]'));g.goto('http://localhost:8797/?al='+('1' if n in('phone','tv') else '0'),timeout=90000);g.wait_for_function('window.__g',polling=200)
  g.evaluate("()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(this.getRenderTarget()||window.DR)return R.__r.call(R,a,b)}}")
  def shot(k):g.evaluate('window.DR=1');g.wait_for_timeout(2500);g.screenshot(path=f'{OUT}/{n}_{k}.png');g.evaluate('window.DR=0')
  def btn(i):g.evaluate(f'GP[0].buttons[{i}].pressed=true');g.wait_for_timeout(350);g.evaluate(f'GP[0].buttons[{i}].pressed=false');g.wait_for_timeout(250)
  if n in('phone','tv'):g.mouse.click(w/2,h/2);g.wait_for_timeout(700);g.mouse.click(w/2,h/2)
  g.wait_for_selector('#so');g.evaluate("document.querySelector('#so').click()");g.wait_for_selector('.mapv .sgs.cur');g.wait_for_timeout(800);shot('alley')
  small=g.evaluate("[...document.querySelectorAll('.lotr .lot')].map(e=>{const r=e.getBoundingClientRect();return[r.width|0,r.height|0]})");print(n,'호점 칸 크기',small)
  g.evaluate("document.querySelector('.lotr [data-go=\"bung#2\"]').click()");g.wait_for_function("__g.mode==='play'");g.evaluate("__g.st.mb=0");g.wait_for_timeout(600);g.evaluate("document.querySelector('#mp').click()");g.wait_for_selector('.rmap');g.wait_for_timeout(500)
  if pad:
   btn(0);f=[]
   for k in(15,15,13,14):btn(k);f.append(g.evaluate("(e=>e&&(e.dataset.go||e.dataset.new||e.textContent))(document.querySelector('.pf'))"))
   print(n,'패드로 옮겨 다님',f)
  shot('map')
  if pad:btn(1);print(n,'동그라미로 닫힘',g.evaluate("!document.querySelector('.rmap')"))
  g.context.close()
s.kill()
