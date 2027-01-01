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

# 놓는 법 → 쓰는 법
U={ # 이름:(사는 물건, 놓는 칸, 쓰는 법 글)
'warmer':('warmer','4,3','구운 붕어빵을 넣으면 안 타요'),'picker':('picker','4,3','다 구우면 꺼내서 옆 진열대로'),'freezer':('freezer','4,3','남은 붕어빵을 내일까지'),'belt':('belt','3,4','화살표 쪽으로 옮겨 줘요'),'robo':('robo','6,4','포장된 음식을 손님에게'),'pourer':('pourer','4,2','옆 틀에 반죽을 부어 줘요'),'filler':('filler','4,3','옆 틀에 속을 넣어 줘요'),'packer':('packer','4,3','옆 진열대에서 주문대로 담아요'),'mold':('mold','4,3','반죽, 속, 반죽, 뒤집기'),'counter':('counter','4,3','음식을 잠깐 올려 둬요'),'oden':('oden','4,3','누르면 바로 들려요'),'spicy':('spicy','4,3','누르면 바로 들려요'),'tteok':('tteok','4,3','순서대로 누르면 완성'),'hotteok':('hotteok','4,3','순서대로 누르면 완성'),
'fryer':('fryer','4,3','맛을 고르고 만들어요'),'fryer2':('fryer2','4,3','꽂고 튀기고 양념'),'mold2':('mold2','4,3','다 익어도 안 타고 기다려요'),'batter':('batter','4,3','들고 빈 틀에서 누르기'),'bean':('bean','4,3','들고 반죽 부은 틀에서 누르기'),'custard':('custard','4,3','들고 반죽 부은 틀에서 누르기'),'sweet':('sweet','4,3','들고 반죽 부은 틀에서 누르기'),'pz':('pz','4,3','들고 반죽 부은 틀에서 누르기'),'bag':('bag','4,3','들고 다 된 음식에서 누르면 담겨요'),'bin':('bin','4,3','안 쓰는 음식을 버려요'),'window':('serve','6,0','음식을 들고 앞에서 누르면 줘요'),'pc':('pc','4,3','누르면 배달 콜이 떠요'),'flipper':(None,'4,3','다 익으면 저절로 뒤집어요'),
}
HB=A['hotbar'][0].replace("{c:[],w:null}","{c:[],w:null,so:0}")
A['fryer']=(HB,[(0.5,"G('4,3')"),(1.7,"__g.S.fryPick(__g.st,'h','chili')"),(2.2,"G('4,3')"),(2.8,"G('4,3')"),(3.3,"G('4,3')"),(3.8,"G('4,3')"),(4.6,"__g.st.tiles['4,3'].p=.47"),(5.1,"G('4,3')"),(5.5,"G('4,3')"),(6.1,"__g.st.tiles['4,3'].p=.97"),(6.8,"CU(1,['hb:chili']);G('4,3')")],7.8)
A['fryer2']=(A['sotteok'][0].replace("{c:[],w:null}","{c:[],w:null,so:1}"),A['sotteok'][1],A['sotteok'][2])
A['mold2']=("R();T('4,3','mold',{nb:1,st:'done',f:'bean',n:2,by:{h:1}});T('6,3','mold',{st:'done',f:'bean',n:2,p:.8,by:{h:1}});PL(5.5,2.0,0,1);CAM(5.5,3.3,4,4)",[(1.5,"__g.st.tiles['6,3'].p=.97"),(3.6,"PL(4.5,2.42,0,1)"),(4.1,"G('4,3')")],5)
TA=",T('6,3','mold',"
A['batter']=("R();T('4,3','batter');T('6,3','mold');PL(4.5,2.42,0,1);CAM(5.5,3.4,4,4)",[(.7,"G('4,3')"),(1.5,"PL(6.5,2.42,0,1)"),(2.1,"G('6,3')")],3.4)
for q in('bean','custard','sweet','pz'):A[q]=(f"R();T('4,3','{q}');T('6,3','mold',{{st:'batter',by:{{h:1}}}});PL(4.5,2.42,0,1);CAM(5.5,3.4,4,4)",[(.7,"G('4,3')"),(1.5,"PL(6.5,2.42,0,1)"),(2.1,"G('6,3')")],3.4)
A['bag']=("R();T('4,3','bag');T('6,3','warmer',{c:['bean','custard','bean']});CU(2,['fish:bean','fish:custard']);PL(4.5,2.42,0,1);CAM(5.5,3.4,4,4)",[(.7,"G('4,3')"),(1.5,"PL(6.5,2.42,0,1)"),(2.1,"G('6,3')"),(2.8,"G('6,3')")],3.8)
A['bin']=("R();T('4,3','bin');PL(4.5,2.42,0,1);H(%s);CAM(4.5,3.4,3.6,3.7)"%F('bean'),[(1,"G('4,3')"),(1.9,"H({k:'bag',c:['fish:bean'],by:{h:1}})"),(2.6,"G('4,3')")],3.8)
A['window']=("R();T('6,0','serve',{slot:2});CU(2,['fish:bean']);PL(6.5,1.5,0,-1);H({k:'bag',c:['fish:bean'],by:{h:1}});CAM(6.5,.5,3.6,6)",[(1.6,"G('6,0')")],3.6)
A['pc']=("R();T('4,3','pc');PL(4.5,2.42,0,1);CAM(4.5,3.4,3.7,3.7);__g.S.emit&&0",[(.9,"__g.st.calls=[{id:77,o:['fish:bean'],v:3000,p:30,km:1.2,t:0}];document.body.classList.add('pvpc')"),(1.6,"G('4,3')")],4)
U['oilc']=('oilc','4,3','기름이 거메지면 통을 들고 튀김기에서 누르기')
A['oilc']=("R();"+MN%"'hb:chili'"+"T('4,3','oilc');T('6,3','fryer',{c:[],w:null,ol:99});PL(4.5,2.42,0,1);CAM(5.5,3.4,4,4)",[(.9,"G('4,3')"),(1.8,"PL(6.5,2.42,0,1)"),(2.6,"G('6,3')"),(3.4,"G('6,3')"),(4.2,"G('6,3')"),(5.0,"G('6,3')")],5.8)
want=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else list(U)
FPS=15;shutil.rmtree(PD,ignore_errors=True);shutil.copytree('dist',PD);os.makedirs('dist/v',exist_ok=True)
CAP="""()=>{document.head.insertAdjacentHTML('beforeend','<style>#cstrip,#leg,#crbar,.go,.goH,.cno{display:none!important}.ph2{display:none!important}#pcap{position:fixed;z-index:99;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;justify-content:center;background:#33231fee;color:#fff6e2;font-size:23px;padding:8px 10px 10px;text-align:center}#pcap b{background:#f5b93b;color:#3a211c;border-radius:9px;padding:1px 12px 3px;font-weight:400;white-space:nowrap}</style>');const d=document.createElement('div');d.id='pcap';document.body.append(d);window.cap=(a,b)=>d.innerHTML=a?`<b>${a}</b><span>${b}</span>`:'';cap('','')}"""
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for n in want:
   g=b.new_context(viewport={'width':600,'height':400},device_scale_factor=1).new_page();g.on('pageerror',lambda e:print(n,'ERR',str(e)[:200],flush=True))
   g.add_init_script('('+JS+')()');g.goto('http://localhost:'+PT+'/');g.wait_for_function('window.__g',timeout=90000,polling=200);g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)};const W=__g.W,ic=W.icon;W.icon=function(...a){const d=window.DRAW;window.DRAW=1;try{return ic.apply(W,a)}finally{window.DRAW=d}};window.DRAW=0}');st=lambda k,d=1/FPS:g.evaluate('([n,d])=>__step(n,d)',[k,d])
   st(3);g.click('#so');st(2);g.click('.shop');st(3);g.evaluate("()=>{const s=__g.st;s.day=9;s.mb=0;__g.S.setReady(s,'h')}");st(3);g.evaluate(LIB);g.evaluate(CAP)
   it,key,how=U[n];setup,tl,sec=A[n];O=f'/tmp/pv_{n}';shutil.rmtree(O,ignore_errors=True);os.makedirs(O);t0=time.time();fr=[0]
   def shot():
    g.evaluate('window.DRAW=1');st(1);g.screenshot(path=f'{O}/{fr[0]:04d}.jpg',type='jpeg',quality=88);g.evaluate('window.DRAW=0');fr[0]+=1
   X,Y=map(int,key.split(','))
   if it:
    g.evaluate('()=>{'+setup+'}');g.evaluate("([it,k])=>{const s=__g.st;if(k.endsWith(',0'))s.tiles[k]={t:'counter'};else delete s.tiles[k];if(it==='serve')for(const q in s.tiles)if(s.tiles[q].slot===2)s.tiles[q]={t:'counter'};if(it==='pc')for(const q in s.tiles)if(s.tiles[q].t==='pc')s.tiles[q]={t:'counter'};s.cust=[];s.staff=[];s.phase='prep';s.money=9e6;s.players.h.hold=null;s.players.h.lift=null;__g.S.buy(s,it,'h')}",[it,key]);st(20,.05)
    pa=[(X+2,min(6,Y+2)),(X+2,Y+1),(X+1,Y+1),(X,Y+1),(X,Y)];g.evaluate("t=>cap('1 놓기',t)",'상점에서 사면 포크레인이 들고 와요')
    for f in range(int(3.5*FPS)):
     t=f/FPS;i=min(len(pa)-1,int(max(0,t-.5)/.32));g.evaluate('([x,y])=>__g.ST.cr.set(0,x,y)',list(pa[i]))
     if f==int(1.5*FPS):g.evaluate("cap('1 놓기','원하는 칸에서 X를 누르면 끝')")
     if f==int(2.5*FPS):g.evaluate("__g.ST.cr.act(0,'grab')")
     shot()
    if not g.evaluate("k=>{const a=__g.st.tiles[k];return!!a&&a.t!=='counter'||a?.t==='counter'}",key):print(n,'안 놓임',flush=True)
    g.evaluate("__g.ST.cr.close()")
   g.evaluate("()=>{__g.st.phase='open'}");g.evaluate('()=>{'+setup+'}');g.evaluate("t=>cap('2 쓰기',t)" if it else "t=>cap('쓰기',t)",how);tl=sorted(tl)
   for f in range(int(sec*FPS)):
    while tl and f/FPS>=tl[0][0]:g.evaluate('()=>{'+tl.pop(0)[1]+'}')
    shot()
   g.context.close();subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',f'{O}/%04d.jpg','-vf','format=yuv420p','-c:v','libx264','-profile:v','main','-crf','26','-preset','slow','-an','-movflags','+faststart',f'dist/v/{n}.mp4'],check=True)
   print(n,os.path.getsize(f'dist/v/{n}.mp4')//1024,'KB',round(time.time()-t0),'초',flush=True)
finally:s.kill()
