# 옛 저장이 옛 게임과 같은 그림인지. 같은 씨앗, 같은 걸음으로 찍음. 인자 4 = 사진 이름
TAG=sys.argv[4];VISQ="()=>{const e=document.querySelector('.mvh [data-k=house]'),r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!t&&(t===e||e.contains(t))}"
ev("()=>{window.seed=()=>{let a=12345;Math.random=()=>{a=(a*16807)%2147483647;return a/2147483647}}}")
F=[['bed1',0,0,0],['tv1',3,0,0],['sofa1',3,2,2],['plant',5,0,0],['rug1',2,2,0],['low',1,3,0]]
for k,wl,fl in[('one',0,0),('one',4,3),('villa',5,2),('villa',1,1),('apt',2,4),('apt',3,5),('house',0,0),('house',5,3)]:
 L=F+([['pool',11,5,0],['tree',14,0,0]] if k=='house' else [])
 setup([k,{'it':[dict(t=a,x=b_,y=c,r=d) for a,b_,c,d in L],'wl':wl,'fl':fl}]);g.wait_for_selector('#myh');ev('seed()');g.click('#myh');ev('seed()');step(2);ev('window.DRAW=1');step(.04);g.wait_for_timeout(200);ev("document.querySelectorAll('.hom .hsay,.hom .hnm,.hom .bhx').forEach(e=>e.style.display='none')");g.screenshot(path=f'/tmp/ph/o_{k}{wl}{fl}_{TAG}.png');ev('window.DRAW=0');print(k,wl,fl,ev('__g.HOME.v.stars()'))
cl('.hr [data-a=move]');step(.1);g.wait_for_timeout(500);print('이사 단추가 손가락에 닿나',ev(VISQ))
