m=lambda:ev('__g.alley.money');D="__g.HOME.v.BD.v.D"
old={'wl':1,'fl':1,'it':[{'t':'bed1','x':0,'y':0,'r':0},{'t':'sofa2','x':3,'y':3,'r':0},{'t':'tv1','x':4,'y':0,'r':0},{'t':'plant','x':7,'y':5,'r':0},{'t':'cat','x':7,'y':3,'r':0},{'t':'dine','x':1,'y':4,'r':0}]}
setup(['villa',old]);g.click('#myh');ok('내 집 열림',ev('__g.HOME.on'));step(1);m0=m();pic('old');lap('거실')
ok('옛 저장 그대로',ev("JSON.stringify(__g.alley.home.h.villa)")==__import__('json').dumps(old,separators=(',',':')))
cl('.bhx [data-a=gift]');step(.5);ok('욕실과 티비 선물, 돈 그대로',ev("__g.HOME.v.R.it.filter(i=>i.f).length")==3 and m()==m0);ok('두 번은 안 줌',ev("!document.querySelector('.bhx [data-a=gift]')"))
g.click('.hr [data-a=edit]');step(.3);lap('꾸미기');g.click('.hr [data-a=bd]');step(.3);ok('공사 모드',ev('__g.HOME.v.BD.on'));lap('바닥')
tap(2.5,2.5);ok('한 칸 바닥',ev(D+".tl['2,2']")==2)
cl('.bs [data-b=box]');cl('.hl [data-k="11"]');tap(5.5,1.5);tap(7.5,3.4);ok('네모 두 번 누르기',ev(f"Object.values({D}.tl).filter(v=>v===11).length")==9)
q=xy(.5,4.5);w=xy(2.5,5.5);g.mouse.move(*q);g.mouse.down();g.mouse.move((q[0]+w[0])/2,(q[1]+w[1])/2,steps=4);g.mouse.move(*w,steps=4);g.mouse.up();ok('네모 끌기',ev(f"Object.values({D}.tl).filter(v=>v===11).length")==15);pic('floor')
cl('.hr [data-a=undo]');ok('되돌리기',ev(f"Object.values({D}.tl).filter(v=>v===11).length")==9);cl('.hr [data-a=redo]');ok('다시',ev(f"Object.values({D}.tl).filter(v=>v===11).length")==15);cl('.hr [data-a=undo]')
cl('.hc [data-t=w]');step(.2);lap('벽과 문');cl('.bs [data-b=box]');tap(5.5,.5);tap(7.5,2.5);ok('네모 방 벽 6개',ev(f"Object.keys({D}.wa).length")==6);step(.5);pic('wall')
ok('확정 전 돈 그대로',m()==m0 and not ev('__g.HOME.v.R.wa'))
cl('.bb [data-go]');g.wait_for_selector('.bdq');ok('막힌 방 알려 줌',ev("document.querySelector('.bdq .nt.bad')?.textContent||''").startswith('못 들어가는'));pic('block');cl('.bdq #dr');g.wait_for_timeout(200);ok('문 내 주기',ev(f"Object.values({D}.wa).filter(v=>v==='d').length")==1);cl('.bdq #n')
cl('.bs [data-b=one]');cl('.hl [data-k=a]');q=xy(5.5,2.9);g.mouse.move(*q);step(.1);tap(5.5,2.9);ok('한 곳에 뚫린 문',ev(D+".wa['h,5,3']")=='a');cl('.hr [data-a=undo]')
cl('.bs [data-b=line]');cl('.hl [data-k=l]');tap(3,3);tap(3,5);ok('줄 긋기',ev(D+".wa['v,3,3']")=='l'and ev(D+".wa['v,3,4']")=='l');cl('.hr [data-a=undo]')
cl('.hc [data-t=p]');step(.2);lap('벽지');q=xy(2.5,0,1.9);g.mouse.click(*q);ok('이쪽만 벽지(벽을 직접 누름)',ev(D+".wp['h,2,0,1']")==6,ev(f"JSON.stringify({D}.wp)"))
cl('.bs [data-b=room]');cl('.hl [data-k="8"]');q=xy(7.5,0,1.9);g.mouse.click(*q);ok('욕실 방 전체 벽지',ev(f"Object.values({D}.wp).filter(v=>v===8).length")>=10,ev(f"JSON.stringify({D}.wp)"));step(.3);pic('paper')
cl('.hc [data-t=r]');step(.2);lap('추천');cl('.hc [data-t=f]')
cl('.bb [data-go]');g.wait_for_selector('.bdq');T=ev("+document.querySelector('.bdq .ln.t b').textContent.replace(/[^0-9]/g,'')");ok('견적서 화면 안',ev("()=>{const r=document.querySelector('.bdq').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}"));pic('quote')
cl('.bdq #go');ok('견적만큼만 나감',m0-m()==T,[m0-m(),T]);ok('저장은 바로 됨',ev("Object.keys(JSON.parse(localStorage.getItem('yasik_solo')).home.h.villa.wa||{}).length")==6)
step(1.6);pic('work1');step(1.6);pic('work2');step(1.4);pic('work3');lap('공사 중');t=0
while ev('__g.HOME.v.BD.busy') and t<9:step(.5);t+=.5
ok('공사 끝남',not ev('__g.HOME.v.BD.busy') and not ev('__g.HOME.v.BD.on'),round(4.6+t,1));step(2);pic('done');lap('공사 뒤')
d=ev("Object.entries(__g.HOME.v.R.wa).find(e=>e[1]==='d')[0]").split(',')
ev("()=>{const p=__g.HOME.v.ppl[0];__g.HOME.go(p,6,2)}");mx=0;cr=0
for i in range(40):
 step(.1);mx=max(mx,ev("Math.max(...__g.HOME.v.BD.v.doors.map(d=>d.o))"))
ok('문이 열리고 욕실로 들어감',mx>.6 and ev("Math.floor(__g.HOME.v.ppl[0].x)+','+Math.floor(__g.HOME.v.ppl[0].y)")=='6,2',[round(mx,2),ev("[__g.HOME.v.ppl[0].x,__g.HOME.v.ppl[0].y]")]);step(.5);pic('in')
cl('.bhx [data-a=low]');step(.5);ok('벽 낮추기',ev("__g.HOME.v.BD.v.runs.every(r=>r.lo.visible)"));cl('.bhx [data-a=low]');step(.5);ok('벽 세우기',ev("__g.HOME.v.BD.v.runs.every(r=>r.hi.visible)"));cl('.bhx [data-a=low]')
