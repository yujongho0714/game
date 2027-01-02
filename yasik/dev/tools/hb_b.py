# 이사, 추천 구조, 마당 벽, 글자판, 패드, 그만두기
VIS="q=>{const e=document.querySelector(q),r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!t&&(t===e||e.contains(t))}"
D="__g.HOME.v.BD.v.D"
setup(['one',{'it':[{'t':'mat','x':0,'y':0,'r':0}],'wl':0,'fl':0}]);g.click('#myh');step(1);cl('.hr [data-a=move]');step(.1);ok('이사 창 앞이 안 가려짐',ev("getComputedStyle(document.querySelector('.hom .hs')).visibility")=='hidden' and ev(VIS,'.mvh [data-k=house]'));pic('move')
m0=ev('__g.alley.money');cl('.mvh [data-k=apt]');cl('.mvh [data-k=apt]');step(.5);ok('아파트 이사 값만 나감',m0-ev('__g.alley.money')==30000000);ev("document.querySelector('#toast').classList.remove('on')");pic('apt');lap('아파트')
cl('.hr [data-a=move]');step(.1);cl('.mvh [data-k=house]');cl('.mvh [data-k=house]');step(.5);ev("document.querySelector('#toast').classList.remove('on')");pic('house');lap('전원주택');ok('새 집에 벽 있음',ev("Object.keys(__g.HOME.v.R.wa).length")==20,ev("Object.keys(__g.HOME.v.R.wa).length"))
ev("()=>{const p=__g.HOME.v.ppl[0];__g.HOME.go(p,12,4)}");mx=0
for i in range(60):
 step(.1);mx=max(mx,ev("Math.max(0,...__g.HOME.v.BD.v.doors.filter(d=>d.t==='g').map(d=>d.o))"))
ok('유리 미닫이 열고 마당으로',mx>.6 and ev("__g.HOME.v.ppl[0].x")>12,[round(mx,2),ev("__g.HOME.v.ppl[0].x")])
# 벽으로 막대 밀기: 안 뚫림
ev("()=>{const p=__g.HOME.v.ppl[0];p.P=null;p.x=5.5;p.y=4.5}");ev("()=>{const e=c=>new KeyboardEvent(c,{code:'ArrowUp',bubbles:true});document.body.dispatchEvent(e('keydown'))}");step(1.5);y1=ev('__g.HOME.v.ppl[0].y');ev("()=>{document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'ArrowUp',bubbles:true}));const p=__g.HOME.v.ppl[0];p.x=4.5;p.y=4.5;document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowUp',bubbles:true}))}");step(1.5);y2=ev('__g.HOME.v.ppl[0].y');ev("document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'ArrowUp',bubbles:true}))");ok('문은 지나가고 벽은 못 지나감',y1<4 and y2>=4,[y1,y2])
# 글자판으로 공사
key=lambda k:(ev("k=>{document.body.dispatchEvent(new KeyboardEvent('keydown',{code:k,bubbles:true}));document.body.dispatchEvent(new KeyboardEvent('keyup',{code:k,bubbles:true}))}",k),step(.1))
g.click('.hr [data-a=edit]');g.click('.hr [data-a=bd]');step(.3);lap('공사 전원주택');n0=ev(f"Object.keys({D}.tl).length");key('Space');ok('글자판으로 바닥',ev(f"Object.keys({D}.tl).length")==n0+1);key('KeyZ');ok('글자판 되돌리기',ev(f"Object.keys({D}.tl).length")==n0);key('KeyX');ok('글자판 다시',ev(f"Object.keys({D}.tl).length")==n0+1)
cl('.hc [data-t=w]');key('KeyR');key('Space');ok('글자판으로 벽',ev(f"Object.keys({D}.wa).length")==21)
# 마당에 벽 미로, 마당 경계에 벽
ev("()=>{const B=__g.HOME.v.BD;B.set({tab:'w',br:'box',pk:'w'})}");tap(11.5,5.5);tap(13.5,7.5);ev("()=>__g.HOME.v.BD.set({tab:'w',br:'line',pk:'l'})");tap(10,1);tap(10,3);ev("()=>__g.HOME.v.BD.set({tab:'f',br:'box',pk:12})");tap(10.5,3.5);tap(14.5,4.5);step(.4);pic('yard');ok('마당에도 벽과 바닥',ev(D+".wa['v,10,1']")=='l' and ev(D+".tl['12,4']")==12)
cl('.hc [data-t=r]');cl('.hl [data-k=org]');ok('처음부터 다시',ev("__g.HOME.v.BD.v.Q.estimate(__g.HOME.v.h,__g.HOME.v.R,"+D+").n")==0);cl('.hr [data-a=undo]');m1=ev('__g.alley.money')
cl('.hr [data-a=bye]');ok('한 번 눌러선 안 버려짐',ev('__g.HOME.v.BD.on'));cl('.hr [data-a=bye]');step(.2);ok('그만두면 돈도 집도 그대로',not ev('__g.HOME.v.BD.on') and ev('__g.alley.money')==m1 and ev("Object.keys(__g.HOME.v.R.wa).length")==20)
# 가구 있는 옛 전원주택에 추천 구조, 바로 완성
it=[['bed2',0,0,0],['ward',3,0,0],['vanity',4,0,0],['tv2',6,0,0],['rug2',6,2,0],['sofa2',6,3,2],['low',7,2,0],['fridge',0,6,1],['sink',0,4,1],['dine',2,5,0],['piano',4,7,2],['bath',7,6,0],['pool',11,5,0],['swing',11,0,0]]
setup(['house',{'it':[dict(t=a,x=b_,y=c,r=d) for a,b_,c,d in it],'wl':0,'fl':0}]);g.wait_for_selector('#myh');g.click('#myh');step(.5);g.click('.hr [data-a=edit]');g.click('.hr [data-a=bd]');cl('.hc [data-t=r]');cl('.hl [data-k=plan]');step(.5);pic('plan');cl('.bb [data-go]');step(.1);ok('견적서 단추가 안 가려짐',ev(VIS,'.bdq .row .btn:last-child') and ev(VIS,'.bdq #n'));t=ev("document.querySelector('.bdq .paper').textContent");print('견적서:',t);pic('planq')
n0=ev('__g.HOME.v.R.it.length');cl('.bdq #go');step(2);t0=ev('performance.now()');ok('바로 완성 전 공사 중',ev('__g.HOME.v.BD.busy'));cl('.hr [data-a=fin]');step(1);ok('바로 완성',not ev('__g.HOME.v.BD.busy'));ok('가구 수 그대로, 막힌 방 없음',ev('__g.HOME.v.R.it.length')==n0 and ev("__g.HOME.v.BD.v.Q.blocked(__g.HOME.v.h,__g.HOME.v.R).length")==0);ev("document.querySelector('#toast').classList.remove('on')");pic('planned')
ev("()=>{const W=__g.W;W.R.info.autoReset=true}");ev('window.DRAW=1');step(.04);print('그리기 횟수',ev('__g.W.R.info.render.calls'),'세모',ev('__g.W.R.info.render.triangles'));ev('window.DRAW=0')
print('다시 묶는 시간 ms',ev("()=>{const B=__g.HOME.v.BD;let t=performance.now();for(let i=0;i<10;i++)B.deco();return (performance.now()-t)/10}"))
# 공사 중에 나가도 저장은 남음
g.click('.hr [data-a=edit]');g.click('.hr [data-a=bd]');ev("()=>__g.HOME.v.BD.set({tab:'f',br:'all',pk:3})");tap(6.5,5.5);cl('.bb [data-go]');cl('.bdq #go');step(1);ev('__g.HOME.close()');g.wait_for_selector('#myh');ok('공사 중에 나가도 저장됨',ev("JSON.parse(localStorage.getItem('yasik_solo')).home.h.house.fl")==3);g.click('#myh');step(.5);ok('다시 들어오면 다 된 집',ev('__g.HOME.v.R.fl')==3 and not ev('__g.HOME.v.BD.on'))
# 패드
ev("()=>{const mk=i=>({index:i,id:'DualSense',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:[...Array(18)].map(()=>({pressed:false,value:0}))});window.GP=[mk(0)];navigator.getGamepads=()=>GP}")
def bt(k):
 ev(f'GP[0].buttons[{k}].pressed=true');ev('__step(3,1/30)');ev(f'GP[0].buttons[{k}].pressed=false');ev('__step(3,1/30)')
bt(9);ok('패드 등록',ev('__g.pads.has(0)'));ev("document.querySelectorAll('#ui .mid').forEach(e=>e.querySelector('#pn,#n')?.click())");cl('.hr [data-a=edit]');cl('.hr [data-a=bd]');ev('__step(3,1/30)');c0=ev('__g.HOME.v.BD.v.hv&&__g.HOME.v.BD.v.hv.c');ev('GP[0].axes[0]=1');ev('__step(8,1/30)');ev('GP[0].axes[0]=0');ev('__step(3,1/30)');c1=ev('__g.HOME.v.BD.v.hv&&__g.HOME.v.BD.v.hv.c');ok('막대로 칸 옮기기',c1 and c0!=c1,[c0,c1]);n0=ev(f"Object.keys({D}.tl).length");ev("__g.HOME.v.BD.set({tab:'f',br:'one',pk:10})");bt(0);ok('패드로 바닥',ev(f"Object.values({D}.tl).includes(10)"));bt(2);ok('패드로 되돌리기',not ev(f"Object.values({D}.tl).includes(10)"));bt(1);ok('동그라미로 그만',not ev('__g.HOME.v.BD.on'))
