# 진짜 가게에서 손맛 창: python3 tools/try_shop.py 가게,.. [w h]
import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
C={'truck':('hotdog','f',0,{'k':'ing','g':'sauce'}),'chick':('ck_fri','m',0,None),'pizza':('pizza','m',0,None),'snack':('gimbap','m',0,None),'hotel':('towel','f',0,None),'pub':('beer','p',0,None),'bung':('mold','empty',0,{'k':'batter'}),'tang':('tang','e',0,{'k':'ing','g':'fruit'}),'cafe':('cafe','m',0,{'k':'ing','g':'milk'}),'burger':('burger','q',3,None),'rest':('pasta','m',0,None),'motel':('room','m',0,None)}
L=(sys.argv[1] if len(sys.argv)>1 else ','.join(C)).split(',');W,H=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else(900,420);duo=len(sys.argv)>4
s=subprocess.Popen(['python3','-m','http.server','8785','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6);ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for k in L:
    T,sT,rp,hd=C[k];c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:400]))
    g.add_init_script('('+JS+")();const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP="+('[mk(0),mk(1)]' if duo else '[]')+";navigator.getGamepads=()=>GP;localStorage.setItem('yasik_solo',JSON.stringify({money:900000,open:['bung','truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet','motel','hotel'],shops:{}}))")
    g.goto('http://localhost:8785/?al=0');g.wait_for_function('window.__g',polling=200);g.evaluate('()=>{const R=__g.W.R;R.__r=R.render;R.render=function(a,b){if(window.DRAW!==0)return R.__r.call(R,a,b)}}');st=lambda t:g.evaluate('n=>__step(n,1/30)',max(1,round(t*30)))
    st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');g.evaluate('window.DRAW=0');g.evaluate(f"[1,2].forEach(()=>{{const e=document.querySelector('[data-s={k}]');e&&e.click()}})");g.wait_for_function(f"__g.st&&!__g.st.demo&&__g.st.shop==='{k}'",polling=100);st(.1)
    g.evaluate('T=>{const{S,st:s}=__g;s.mb=0;s.day=3;if(T!=="mold")S.sideSet(s,T,1)}',T);st(.1)
    if duo:
     for i in(0,1):g.evaluate(f'GP[{i}].buttons[9].pressed=true');st(.1);g.evaluate(f'GP[{i}].buttons[9].pressed=false');st(.2)
    g.evaluate("document.querySelector('.rdy .btn')?.click()");st(.5);g.evaluate("if(__g.st.phase!=='open'){const s=__g.st;for(const w in s.players)__g.S.setReady(s,w)}");st(.3)
    pl="g" if duo else "h"
    r=g.evaluate('''([T,sT,rp,hd,pl])=>{const s=__g.st,S=__g.S;s.spawnT=1e9;s.callT=1e9;s.funT=1e9;s.fx=[];const k=Object.keys(s.tiles).find(k=>s.tiles[k].t===T);if(!k)return'기구 없음 '+Object.values(s.tiles).map(a=>a.t);Object.assign(s.tiles[k],{st:sT,rp,p:0,n:0,by:{}});s.cust=[{id:900,slot:1,o:[T==='mold'?'fish:bean':T],p:40,pm:60,st:'wait',t:20,v:96}];const[X,Y]=k.split(',').map(Number),p=s.players[pl];p.hold=hd;const d=[[0,1],[0,-1],[1,0],[-1,0]].find(([a,b])=>{const x=X+a,y=Y+b;return x>=0&&y>=0&&x<S.W&&y<S.H&&!s.tiles[x+','+y]&&y>0});p.x=X+.5+d[0]*.95;p.y=Y+.5+d[1]*.95;p.dx=-d[0];p.dy=-d[1];window.TK=k;return[k,s.phase,p.x,p.y,S.feelAt(s,pl,k)].join(' ')}''',[T,sT,rp,hd,pl]);st(.2)
    g.evaluate('window.DRAW=1')
    if duo:dn=lambda:g.evaluate('GP[1].buttons[0].pressed=true');up=lambda:g.evaluate('GP[1].buttons[0].pressed=false')
    else:
     PE="(t)=>document.querySelector('#bGrab').dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:1,clientX:800,clientY:380}))";dn=lambda:g.evaluate(PE,'pointerdown');up=lambda:g.evaluate(PE,'pointerup')
    R0=g.evaluate('__g.st.rev');dn();st(.07);up();st(.3);o=g.locator('.fwin').count();ok(k+' 창 열림',o==1,r)
    if o:st(.35);g.screenshot(path=f'/tmp/v19/sc_{k}.png')
    if not o:g.screenshot(path=f'/tmp/v19/sh_{k}.png');continue
    p0=g.evaluate('__g.st.cust[0].p');g.evaluate('window.DRAW=0');dn();st(1.5 if k!='tang' else 3);g.evaluate('window.DRAW=1');st(.05);g.screenshot(path=f'/tmp/v19/sh_{k}.png');ok(k+' 손님 천천히',p0-g.evaluate('__g.st.cust[0].p')<1.4,round(p0-g.evaluate('__g.st.cust[0].p'),2));g.evaluate('window.DRAW=0')
    for i in range(50):
     if g.locator('.fs.done').count():break
     st(.5)
    up();st(.3);g.evaluate('window.DRAW=1');st(.9);g.screenshot(path=f'/tmp/v19/si_{k}.png');nm=g.evaluate("document.querySelector('.fs b')?.textContent");st(.7);g.screenshot(path=f'/tmp/v19/sj_{k}.png')
    a=g.evaluate("(()=>{const a=__g.st.tiles[TK];return[a.st,a.rp||0,a.gd||0,(a.fm||[]).join(':'),a.n||0].join(' ')})()");ok(k+' 다음 단계로',g.locator('.fwin').count()==0 and a.split()[0]!=sT or k=='burger' and a.startswith('q 4'),[nm,a,g.evaluate('__g.st.rev')-R0]);ok(k+' 움직일 수 있음',not g.evaluate("document.body.classList.contains('feel')"));c.close()
finally:s.kill()
