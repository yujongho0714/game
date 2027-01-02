exec(open('/tmp/hm_a.py').read().split("g.click('#myh')")[0])
ev("()=>{const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0),mk(1)];navigator.getGamepads=()=>GP}")
def bt(i,k):
 ev(f'GP[{i}].buttons[{k}].pressed=true');ev('__step(3,1/30)');ev(f'GP[{i}].buttons[{k}].pressed=false');ev('__step(3,1/30)')
for _ in range(3):
 for i in(0,1):bt(i,9)
 if ev('!!(__g.pads&&__g.pads.joined())'):break
print('등록',ev("[__g.pads.has(0),__g.pads.has(1),__g.pads.joined(),__g.two(),document.querySelector('#toast').textContent,navigator.getGamepads().length,__g.mode]"))
ev("document.querySelectorAll('#ui .mid').forEach(e=>e.querySelector('#pn,#n')?.click())");g.wait_for_timeout(300)
ev("()=>{__g.alley.home={v:1,at:'villa',own:['one','villa'],z:0,h:{villa:{wl:3,fl:1,it:[{t:'bed2',x:0,y:0,r:0},{t:'sofa2',x:4,y:2,r:0},{t:'tv2',x:4,y:0,r:0},{t:'dog',x:7,y:3,r:0}]}}}}")
if ev("!document.querySelector('#myh')"):ev("__g.map()");g.wait_for_selector('#myh')
g.click('#myh');ev('__step(6,1/30)');ok('둘이 같이 집에 들어옴',ev('__g.HOME.v.ppl.filter(p=>p.me!=null).length')==2)
P0=lambda i:ev(f"[__g.HOME.v.ppl[{i}].x,__g.HOME.v.ppl[{i}].y]")
a=[P0(0),P0(1)];ev('GP[0].axes[0]=1;GP[1].axes[1]=-1');ev('__step(30,1/30)');ev('GP[0].axes[0]=0;GP[1].axes[1]=0');ev('__step(3,1/30)');b_=[P0(0),P0(1)];ok('막대로 각각 걷기',a[0]!=b_[0] and a[1]!=b_[1],[a,b_])
ev("()=>{const v=__g.HOME.v;v.ppl[0].x=4.5;v.ppl[0].y=3.5;v.ppl[1].x=5.5;v.ppl[1].y=3.5}");ev('__step(3,1/30)');bt(0,0);bt(1,0);ok('둘이 소파에 나란히',ev("__g.HOME.v.ppl.slice(0,2).map(p=>p.u&&p.u.a+p.u.j).join()") in('sit0,sit1','sit1,sit0'),ev("__g.HOME.v.ppl.slice(0,2).map(p=>p.u&&p.u.a+p.u.j).join()"));step(1);pic('duo')
bt(0,0);ok('일어나기',ev("!__g.HOME.v.ppl[0].u"));bt(0,1);ev('__step(6,1/30)');g.wait_for_timeout(300);ok('동그라미로 골목',ev('!__g.HOME.on')or ev('__g.mode')=='map',ev('__g.mode'))
