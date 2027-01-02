# 장사 준비 중에 다른 가게로 옮길 때, 그사이 자동 가게가 번 돈이 안 사라지는지
import sys,time;sys.path.insert(0,'/home/claude/mrg/tools')
from h import *
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
now=int(time.time()*1000);C={'t':'wol','open':50000,'dep':5000,'r':.08,'m':5,'last':0,'seen':0,'free':0,'who':'coin'}
with game(844,390,save={'money':100000,'open':['bung','truck'],'sn':9,'sat':now,'last':'bung','shops':{'bung':{'day':6},'truck':{'day':5}},'rm':{'v':1,'at':now,'tx':[],'sh':{'truck':{'a':{'net':80000,'need':{},'served':20},'since':0,'c':C}}}},port=8872) as g:
  g.st(2);g.evaluate("document.querySelector('#so').click()");g.wait_for_function("(__step(1,.03),document.querySelector('.mapv .lotr'))",polling=300)
  g.evaluate("(()=>{const q=s=>document.querySelector(s);const b=q('.mapv .shop[data-k=\"bung\"]');if(!b.classList.contains('cur'))b.click()})()");g.st(3);g.evaluate("document.querySelector('.lotr [data-go=\"bung\"]').click()");g.wait_for_function("(__step(1,.03),__g.st&&!__g.st.demo)",polling=300);g.evaluate("__g.st.mb=0");g.st(4)
  m=g.evaluate("__g.st.money");g.evaluate("__g.alley.rm.at-=4*3600e3");g.evaluate("document.querySelector('#mp').click()");g.wait_for_timeout(900);g.st(3);g.evaluate("document.querySelector('.rmap [data-go=\"truck\"]').click()");g.wait_for_function("(__step(1,.03),__g.st.shop==='truck')",polling=300);g.st(5)
  d=g.evaluate("__g.st.money")-m;t=g.evaluate("Object.values(__g.alley.tx||{}).map(q=>q[0])");ok('네 시간 번 돈이 들어옴(40,000에서 월세·관리비 빼고 35,600)',34000<d<36500,[d,t]);ok('오류 없음',not g.errs,g.errs)
