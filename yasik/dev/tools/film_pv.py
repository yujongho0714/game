# 상점 미리보기 영상: 물건마다 실제 게임을 가까이서 찍음 → dist/v/<이름>.mp4
import subprocess,time,sys,os,shutil
PT=sys.argv[2] if len(sys.argv)>2 else '8129';PD='/tmp/pvdist'+PT
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server',PT,'-d',PD],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0];FPS=20
LIB='''()=>{const S=__g.S,W=__g.W;document.head.insertAdjacentHTML('beforeend','<style>#zoom,#hud,#pad,#tools,#coach,#banner,#toast,#ui,.nm,.ring.lab:not(.bl){display:none!important}</style>');
 window.R=(lv=0)=>{const s=__g.st;if((s.lv||0)!==lv){s.money=9e6;s.phase='prep';while((s.lv||0)<lv)S.expand(s)}for(const k in s.tiles)if(!s.tiles[k].fix){const[x,y]=k.split(',').map(Number);if(x>0&&y>0&&x<S.W-1&&y<S.H-1)delete s.tiles[k];else s.tiles[k].i=null}Object.assign(s,{cust:[],floor:[],spawnT:999,phase:'open',time:20,day:9,up:{},rush:9,money:5e5,menu:['fish:bean','fish:custard'],loveT:0,ms:null,staff:[]});s.players.h.hold=null;s.players.h.lift=null;return s};
 window.T=(k,t,o={})=>{__g.st.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty'}:{}),...(S.HOT[t]?{c:[]}:{}),...o}};
 window.PL=(x,y,dx=0,dy=1)=>{Object.assign(__g.st.players.h,{x,y,dx,dy,mv:0});Object.assign(__g.pos,{x,y,dx,dy})};
 window.CU=(slot,o,id)=>__g.st.cust.push({id:id||900+slot,slot,o,p:70,pm:80,st:'wait',t:2,v:id||31+slot*7});
 window.G=k=>S.grab(__g.st,'h',k);window.H=h=>{__g.st.players.h.hold=h};
 window.ST=(r,x,y)=>{__g.st.staff=[{id:'w1',name:'보리',v:r==='serve'?12:r==='cook'?41:77,role:r,on:1,lv:5,xp:999,x,y,dx:0,dy:1,hold:null}]};
 window.CAM=(x,y,d=4.6,h=4.4)=>{const V=W.C.position,wx=x-S.W/2,wz=y-S.H/2;W.target=()=>[V.clone().set(wx,h,wz+d),V.clone().set(wx,.45,wz),0]}}'''
F=lambda f:"{k:'fish',f:'%s',by:{h:1}}"%f
A={
'flipper':("R();T('4,3','mold',{fx:1,st:'a',f:'bean',p:.72,by:{h:1}});PL(5.6,4.4,-1,-.5);CAM(4.6,3.6,3.6,3.6)",[(3.4,"__g.st.tiles['4,3'].p=.9")],5),
'warmer':("R();T('4,3','warmer',{c:['bean','bean','custard']});PL(4.5,2.42,0,1);H(%s);CAM(4.5,3.2,3.7,3.6)"%F('custard'),[(1,"G('4,3')"),(1.8,"H(%s)"%F('bean')),(2.5,"G('4,3')"),(3.3,"CU(1,['fish:bean','fish:custard']);H({k:'bag',c:[],by:{h:1}})"),(4,"G('4,3')"),(4.6,"G('4,3')")],5.4),
'picker':("R();T('3,3','mold',{st:'done',f:'bean',n:2,by:{h:1}});T('4,3','picker');T('5,3','warmer');PL(5.6,4.5,-.7,-.7);CAM(4.6,3.6,3.8,3.8)",[(2.4,"Object.assign(__g.st.tiles['3,3'],{st:'done',f:'custard',n:2,p:0,by:{h:1}})")],5),
'freezer':("R();T('4,3','freezer',{c:['bean','bean','custard']});PL(4.5,2.42,0,1);H(%s);CAM(4.5,3.2,3.7,3.6)"%F('bean'),[(.9,"G('4,3')"),(1.6,"H(%s)"%F('custard')),(2.2,"G('4,3')"),(2.9,"H(%s)"%F('bean')),(3.5,"G('4,3')"),(4.3,"G('4,3')")],5.2),
'belt':("R();T('2,4','belt',{d:1});T('3,4','belt',{d:1});T('4,4','belt',{d:0});T('4,3','belt',{d:0});T('4,2','warmer');__g.st.tiles['2,4'].i=%s;PL(5.6,4.3,-1,0);CAM(4,3.7,4.6,4.8)"%F('bean'),[(1,"__g.st.tiles['2,4'].i=%s"%F('custard')),(2,"__g.st.tiles['2,4'].i=%s"%F('bean')),(3,"__g.st.tiles['2,4'].i=%s"%F('custard'))],5),
'robo':("R();T('4,4','packer',{p:1,i:{k:'bag',c:['fish:bean','fish:custard'],by:{}}});T('6,4','robo',{b:{x:6.5,y:4.5,dx:0,dy:1,hold:null}});CU(2,['fish:bean','fish:custard']);PL(1.5,4.5,1,0);CAM(5.1,2.3,5.6,5.8)",[],4.6),
'pourer':("R();T('4,2','pourer');T('4,3','mold');T('3,3','filler',{d:1});T('5,3','picker');T('5,4','warmer');PL(6.4,2.5,-1,.5);CAM(4.5,3.0,4.1,4.2)",[],5),
'filler':("R();T('3,3','mold',{st:'batter',by:{}});T('4,3','filler',{d:0});T('5,3','mold',{st:'batter',by:{}});PL(4.5,2.42,0,1);CAM(4.5,3.2,3.8,3.8)",[(3.2,"Object.assign(__g.st.tiles['3,3'],{st:'batter',f:null});Object.assign(__g.st.tiles['5,3'],{st:'batter',f:null})")],5.6),
'packer':("R();T('3,3','warmer',{c:['bean','bean','custard','custard','bean']});T('4,3','packer');CU(2,['fish:bean','fish:bean','fish:custard']);PL(4.5,2.42,0,1);CAM(4.3,3.2,4.8,5)",[(2.6,"G('4,3')"),(3.4,"CU(1,['fish:custard'])")],5.4),
'mold':("R();T('4,3','mold');PL(4.5,2.42,0,1);H({k:'batter'});CAM(4.5,3.2,3.4,3.4)",[(.7,"G('4,3')"),(1.3,"H({k:'bean'})"),(1.8,"G('4,3')"),(2.4,"H({k:'batter'})"),(2.9,"G('4,3');H(null)"),(3.6,"Object.assign(__g.st.tiles['4,3'],{st:'flip',p:0})"),(4.3,"G('4,3')"),(5,"Object.assign(__g.st.tiles['4,3'],{st:'done',n:2,p:0})")],6),
'counter':("R();T('4,3','counter');PL(4.5,2.42,0,1);H({k:'bag',c:[],by:{h:1}});CAM(4.5,3.2,3.5,3.5)",[(.8,"G('4,3')"),(1.5,"H(%s)"%F('bean')),(2.1,"G('4,3')"),(2.7,"H(%s)"%F('custard')),(3.3,"G('4,3')"),(4.1,"G('4,3')")],5),
'shoe':("R();__g.st.up={shoes:3};PL(1.6,3.5,1,0);CAM(4.5,3.0,6.6,6.2);dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'}))",[(1.25,"dispatchEvent(new KeyboardEvent('keyup',{code:'KeyD'}));dispatchEvent(new KeyboardEvent('keydown',{code:'KeyA'}))"),(2.5,"dispatchEvent(new KeyboardEvent('keyup',{code:'KeyA'}));dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'}))"),(3.75,"dispatchEvent(new KeyboardEvent('keyup',{code:'KeyD'}))")],4.2),
'fire':("R();__g.st.up={fire:3};T('4,3','mold',{fx:1,st:'a',f:'bean',p:.1,by:{h:1}});PL(5.7,4.4,-1,-.5);CAM(4.6,3.6,3.4,3.5)",[],5.4),
'pan':("R();__g.st.up={thick:3};T('4,3','mold',{st:'done',n:2,f:'bean',p:.1,by:{h:1}});PL(5.7,4.4,-1,-.5);CAM(4.6,3.6,3.2,3.3)",[(3.4,"H({k:'bag',c:[],by:{h:1}});G('4,3')"),(4,"G('4,3')")],5),
'stool':("R();__g.st.up={regular:3};CU(1,['fish:bean']);CU(2,['fish:custard','fish:bean']);PL(3.6,1.6,.5,-1);H({k:'bag',c:['fish:bean'],by:{h:1}});CAM(5,1.2,5.2,4.6)",[(2.2,"G('4,0')")],4.6),
}
MN="__g.st.menu.push(%s);";CLOSE="PL(4.5,2.42,0,1);CAM(4.5,3.2,3.5,3.6)"
A.update({
'oden':("R();"+MN%"'oden'"+"T('4,3','oden',{n:4});"+CLOSE,[(1,"G('4,3')"),(1.9,"G('4,3')"),(2.8,"H(null)"),(3.4,"G('4,3')")],4.6),
'spicy':("R();"+MN%"'spicy'"+"T('4,3','spicy',{n:4});"+CLOSE,[(1,"G('4,3')"),(1.9,"G('4,3')"),(2.8,"H(null)"),(3.4,"G('4,3')")],4.6),
'st_tteok':("R();"+MN%"'tteok'"+"__g.st.up={au_tteok:3};T('4,3','tteok',{st:'e'});"+CLOSE,[(3.0,"__g.st.tiles['4,3'].p=0.95"),(6.2,"__g.st.tiles['4,3'].p=0.95")],8),
'st_hotteok':("R();"+MN%"'hotteok'"+"__g.st.up={au_hotteok:3};T('4,3','hotteok',{st:'e'});"+CLOSE,[(2.8,"__g.st.tiles['4,3'].p=0.9"),(6.0,"__g.st.tiles['4,3'].p=0.9"),(7.4,"__g.st.tiles['4,3'].p=0.9")],8.4),
'st_fryer':("R();"+MN%"'hb:sotteok'"+"__g.st.up={au_fryer:3};T('4,3','fryer',{c:[],w:null});"+CLOSE,[(2.9,"__g.st.tiles['4,3'].p=0.47"),(5.6,"__g.st.tiles['4,3'].p=0.97")],8.4),
'hotbar':("R();"+MN%"'hb:chili','hb:cheese'"+"T('4,3','fryer',{c:[],w:null});"+CLOSE,[(0.5,"G('4,3')"),(1.1,"G('4,3')"),(1.7,"G('4,3')"),(2.4,"G('4,3')"),(3.2,"__g.st.tiles['4,3'].p=.47"),(3.7,"G('4,3')"),(4.2,"G('4,3')"),(4.9,"__g.st.tiles['4,3'].p=.97"),(5.7,"G('4,3')"),(6.2,"G('4,3')")],7),
'sotteok':("R();"+MN%"'hb:sotteok'"+"T('4,3','fryer',{c:[],w:null});"+CLOSE,[(0.5,"G('4,3')"),(1.2,"G('4,3')"),(2.0,"G('4,3')"),(2.9,"__g.st.tiles['4,3'].p=.47"),(3.4,"G('4,3')"),(3.9,"G('4,3')"),(4.5,"__g.st.tiles['4,3'].p=.97"),(4.9,"G('4,3')"),(5.25,"G('4,3')"),(5.6,"G('4,3')"),(6.2,"G('4,3')"),(6.7,"G('4,3')")],7.4),
'tteok':("R();"+MN%"'tteok'"+"T('4,3','tteok',{st:'e'});"+CLOSE,[(0.5,"G('4,3')"),(1.2,"G('4,3')"),(1.9,"G('4,3')"),(2.7,"__g.st.tiles['4,3'].p=.93"),(3.5,"G('4,3')"),(4.0,"G('4,3')"),(4.5,"G('4,3')"),(5.2,"__g.st.tiles['4,3'].p=.93"),(5.9,"G('4,3')"),(6.9,"G('4,3')")],7.6),
'hotteok':("R();"+MN%"'hotteok'"+"T('4,3','hotteok',{st:'e'});"+CLOSE,[(0.5,"G('4,3')"),(1.1,"G('4,3')"),(1.7,"G('4,3')"),(2.4,"__g.st.tiles['4,3'].p=.9"),(3.0,"G('4,3')"),(3.5,"G('4,3')"),(4.0,"G('4,3')"),(4.6,"__g.st.tiles['4,3'].p=.9"),(5.2,"G('4,3')"),(6.0,"__g.st.tiles['4,3'].p=.9"),(6.8,"G('4,3')")],7.6),
'serve':("R();T('4,4','warmer',{c:['bean','bean','bean','custard','bean']});ST('serve',2.5,3.5);CU(1,['fish:bean']);CU(2,['fish:bean','fish:custard']);PL(8.6,5.5,-1,0);CAM(3.6,2.2,5.8,6.2)",[],9),
'cook':("R();T('3,3','mold');T('3,5','warmer');ST('cook',2.5,2.5);PL(8.6,5.5,-1,0);CAM(2.6,3.3,5,5.2)",[(4.6,"const q=__g.st.tiles['3,3'];if(q.st==='a')q.p=.9"),(6.4,"const q=__g.st.tiles['3,3'];if(q.st==='b')q.p=.9")],9.5),
'side':("R();"+MN%"'tteok','hotteok'"+"T('3,4','tteok',{st:'m',p:0,by:{}});T('5,4','hotteok',{st:'e'});ST('side',4.5,2.5);PL(8.6,5.5,-1,0);CAM(4.5,3.6,4.6,4.8)",[(3.4,"__g.st.tiles['3,4'].p=.9;__g.st.tiles['5,4'].p=.9")],7),
})
for n in(1,2,3):A[f'size{n}']=(f"R({n-1});for(const x of[3,5]){{T(x+',3','mold')}}PL(4.5,4.5);CAM({[5.5,6.5,7.5][n-1]},{[4,4.5,5][n-1]},{[8.6,9.6,10.8][n-1]},{[9,10.4,11.6][n-1]})",[(1.5,f"__g.st.phase='prep';__g.st.money=9e6;S_=__g.S;S_.expand(__g.st);__g.st.phase='open';CAM({[6.5,7.5,8.5][n-1]},{[4.5,5,5.5][n-1]},{[9.6,10.8,12][n-1]},{[10.4,11.6,13][n-1]})")],4)
want=sys.argv[1].split(',') if len(sys.argv)>1 else list(A)
shutil.rmtree(PD,ignore_errors=True);shutil.copytree('dist',PD);os.makedirs('dist/v',exist_ok=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in want:
   g=b.new_context(viewport={'width':480,'height':320},device_scale_factor=1).new_page();g.on('pageerror',lambda e:print(n,'ERR',str(e)[:200]))
   g.add_init_script('('+JS+')()');g.goto('http://localhost:'+PT+'/');g.wait_for_function('window.__g',timeout=90000,polling=200);st=lambda k,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[k,d])
   st(3);g.click('#so');st(2);g.click('.shop');st(3);g.evaluate("()=>{const s=__g.st;s.day=9;s.mb=0;__g.S.setReady(s,'h')}");st(3);g.evaluate(LIB)
   setup,tl,sec=A[n];g.evaluate('()=>{'+setup+'}');st(26,.05) if n not in('robo','packer','pourer','filler','picker','belt','flipper','mold','shoe','fire','serve','cook','side','tteok','hotteok','oden','spicy','hotbar','sotteok','st_tteok','st_hotteok','st_fryer') else (g.evaluate("()=>{__g.S0=__g.st.phase;__g.st.phase='prep'}"),st(26,.05),g.evaluate("()=>{__g.st.phase='open'}"))
   g.evaluate('()=>{'+setup+'}');O=f'/tmp/pv_{n}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O);t0=time.time();tl=sorted(tl)
   for f in range(int(sec*FPS)):
    while tl and f/FPS>=tl[0][0]:g.evaluate('()=>{'+tl.pop(0)[1]+'}')
    st(1);g.screenshot(path=f'{O}/{f:04d}.jpg',type='jpeg',quality=88)
   g.context.close();subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',f'{O}/%04d.jpg','-vf','format=yuv420p','-c:v','libx264','-profile:v','main','-crf','27','-preset','slow','-an','-movflags','+faststart',f'dist/v/{n}.mp4'],check=True)
   print(n,os.path.getsize(f'dist/v/{n}.mp4')//1024,'KB',round(time.time()-t0),'초',flush=True)
finally:s.kill()
