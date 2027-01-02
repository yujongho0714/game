step=lambda t:ev("n=>{for(let i=0;i<n;i++)__g.HOME.tick(1/30)}",max(1,round(t*30)))
def pic(k):
 ev('window.DRAW=1');step(.07);g.wait_for_timeout(200);g.screenshot(path=f'/tmp/ph/h_{n}_{k}.png');ev('window.DRAW=0')
g.click('#myh');ok('내 집 열림',ev('__g.HOME.on'));step(.5);pic('one')
ev("__g.HOME.close()");g.wait_for_selector('#myh');ok('골목으로 돌아옴',ev('__g.mode')=='map');g.click('#myh')
m=lambda:ev('__g.alley.money');m0=m()
g.click('.hr [data-a=edit]');step(.2);ok('꾸미기 열림',g.locator('.hl .gd').count()>2);ev("document.querySelector('[data-b=bed1]').click()");ok('침대 삼',m0-m()==30000);step(.5);pic('edit');ev("document.querySelector('.hk [data-a=rot]').click()");ev("document.querySelector('.hk [data-a=place]').click()");ok('놓음',ev('__g.HOME.v.sel')is None)
g.click('.hr [data-a=done]')
g.click('.hr [data-a=move]');g.wait_for_selector('.mvh');pic('move');ev("document.querySelector('.mvh [data-k=house]').click()");ok('한 번 눌러선 안 사짐',ev('__g.alley.home.at')=='one');ev("document.querySelector('.mvh [data-k=house]').click()");ok('전원주택 이사',ev('__g.alley.home.at')=='house')
L=[('bed2',0,0,0),('ward',3,0,0),('vanity',4,0,0),('tv2',6,0,0),('rug2',6,2,0),('sofa2',6,3,2),('low',7,2,0),('lamp',8,0,0),('book',9,0,0),('fridge',0,6,1),('sink',0,4,1),('dine',2,5,0),('chair',2,6,2),('piano',4,7,2),('game',9,7,3),('aqua',3,3,0),('dog',5,5,0),('cat',8,5,0),('plant',2,0,0),('bath',7,6,0),('gold',5,1,0),('pool',11,5,0),('grill',13,2,0),('swing',11,0,0),('tree',14,0,0)]
ev("L=>{const v=__g.HOME.v;v.R.it.length=0;for(const[t,x,y,r]of L)v.R.it.push({t,x,y,r})}",[list(q) for q in L]);step(1);ev("()=>{for(const e of __g.HOME.v.items.values())if(['tv2','lamp'].includes(e.i.t))e.on=1}")
ok('별 다섯',ev('__g.HOME.v.stars()')==5);step(8);pic('house')
it="t=>__g.HOME.v.R.it.find(i=>i.t===t)"
def use(t,sec=6):
 q=ev("t=>{const H=__g.HOME,i=H.v.R.it.find(i=>i.t===t);return H.v.scr(H.v.cen(i)[0],.4,H.v.cen(i)[1])}",t);g.mouse.click(*q);step(sec);return ev("()=>{const u=__g.HOME.v.ppl[0].u;return u&&u.a}")
ok('소파에 앉음',use('sofa2')=='sit');pic('sit');ok('피아노',use('piano')=='piano');pic('piano');r=use('bath');ok('목욕',r=='bath',r);r=use('sink',5);ok('요리',r in('cook',),r);pic('cook');ok('수영',use('pool',9)=='bath');pic('pool')
use('bed2',9);step(3);ok('자고 나면 팁 24%',ev('__g.alley.home.z')==24,ev('__g.alley.home.z'));pic('sleep');g.wait_for_timeout(2300);step(25);ok('직원이 놀러 옴',ev('__g.HOME.v.ppl.length')>1,ev('__g.HOME.v.ppl.map(p=>p.nm)'));pic('guest')
ev("document.querySelector('.hr [data-a=out]').click()");g.wait_for_selector('.sgs');ev("__g.HOME.on||document.querySelector('[data-k=bung]').click()");g.wait_for_timeout(300);ev("document.querySelector('[data-k=bung]').click()");g.wait_for_function("__g.st&&!__g.st.demo");ok('가게에서 팁 보너스',ev('__g.st.hz')==24,ev('__g.st.hz'));ok('저장에 집이 남음',ev("JSON.parse(localStorage.getItem('yasik_solo')).home.at")=='house')
