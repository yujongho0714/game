# 골목 지도에서 '가게 앞 대기 장소'를 누르면 가게 앞이 열리고, 그동안 폰은 안 열림
import sys;sys.path.insert(0,'/home/claude/mrg/tools')
from h import *
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
for w,h in((844,390),(390,844)):
  with game(w,h,save={'money':300000,'open':['bung','truck'],'sn':9,'last':'bung','shops':{'bung':{'day':6},'truck':{'day':5}}},port=8880+w%7) as g:
    g.st(2);g.evaluate("document.querySelector('#so').click()");g.wait_for_function("(__step(1,.03),document.querySelector('.mapv .lotr'))",polling=300)
    g.evaluate("document.querySelector('.mapv .shop[data-k=\"truck\"]').click()");g.st(2);g.evaluate("document.querySelector('.lotr [data-go=\"truck\"]').click()");g.wait_for_function("(__step(1,.03),__g.st&&!__g.st.demo)",polling=300);g.evaluate("__g.st.mb=0");g.st(4)
    b=g.evaluate("!!document.querySelector('#mp')");g.evaluate("document.querySelector('#mp').click()");g.wait_for_timeout(900);g.st(3)
    ok(f'{w} 지도 열림',g.evaluate("!!document.querySelector('.rmap #fr')"),b);g.screenshot(path=f'/tmp/fr{w}.png');g.evaluate("document.querySelector('.rmap #fr').click()");g.st(6);ok(f'{w} 가게 앞 열림',g.evaluate("document.body.classList.contains('frv')"));g.evaluate("__g.PH.open()");ok(f'{w} 폰은 안 열림',not g.evaluate("!!document.querySelector('.phw')"));g.screenshot(path=f'/tmp/fs{w}.png');ok('오류 없음',not g.errs,g.errs)
