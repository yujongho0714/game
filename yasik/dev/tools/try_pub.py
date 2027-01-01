# 술집을 패드로: 민증검사(어른·학생), 술 냉장고, 빈 병, 대리, 기름 갈기
t=open('/home/claude/foodstreet/tools/try_stall.py').read();i=t.index("  st(.1);g.click('#so')");j=t.index("finally:")
t=t[:i]+'''  st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=pub]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo&&__g.st.shop==='pub'",polling=100);st(.1)
  for i in(0,1):bt(i,9);st(.2)
  ev("()=>{const{S,st:s}=__g;s.mb=0;s.money=5e6;for(const w in s.players)S.setReady(s,w);s.spawnT=1e9;s.tmd=1;s.gbd=1}");st(.2)
  stand="(k)=>{const s=__g.st,S=__g.S,[X,Y]=k.split(',').map(Number),d=[[0,1],[1,0],[-1,0],[0,-1]].find(([a,b])=>!s.tiles[(X+a)+','+(Y+b)]&&Y+b>0&&Y+b<S.H-1&&X+a>0&&X+a<S.W-1);const p=s.players.h;p.x=X+.5+d[0]*.9;p.y=Y+.5+d[1]*.9;p.dx=-d[0];p.dy=-d[1];}"
  put="(o)=>{const s=__g.st;s.cust=[{id:s.nid++,slot:0,o:['karaage','dk_s1'],p:900,pm:900,st:'wait',t:0,v:990,...o}];return Object.keys(s.tiles).find(k=>s.tiles[k].slot===0)}"
  P=lambda o:g.evaluate(put,o)
  k=P({'idn':1,'al':1,'yr':2000});g.evaluate(stand,k);st(.3);ok('민증 확인 표시',g.locator('.pbt.id').count()==1);bt(0,0);st(.3);ok('민증 창 뜸',g.locator('.idc').count()==1);pic('b1')
  ax(0,1,0);st(.1);ax(0,0,0);st(.1);bt(0,0);st(.3);ok('어른인데 막으면 다시 보기(벌 없음)',ev('__g.st.cust[0].idn')==1 and ev('__g.st.cust[0].p')>800)
  bt(0,0);st(.3);bt(0,0);st(.3);ok('어른이면 술 줌',ev('__g.st.cust[0].idn')==0 and 'dk_s1' in ev('__g.st.cust[0].o'));m=ev('__g.st.tips');ok('맞히면 팁',m>0,m)
  k=P({'idn':1,'al':1,'yr':2010});st(.2);bt(0,0);st(.3);ax(0,1,0);st(.1);ax(0,0,0);st(.1);bt(0,0);st(.3);ok('학생이면 콜라로',ev('__g.st.cust[0].o')==['karaage','dk_cola'],ev('__g.st.cust[0].o'))
  P({});f=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].t==='ig_cold')");g.evaluate(stand,f);st(.3);bt(0,0);st(1);ok('술 냉장고 열림',ev('__g.st.players.h.pc')==2);ax(0,1,0);st(.1);ax(0,0,0);st(.1);pic('b2');w=ev("document.querySelector('.fv .on')?.dataset.w");bt(0,0);st(.3);h=ev('JSON.stringify(__g.st.players.h.hold||__g.st.players.h.sb)');ok('고른 술을 꺼냄',w in(h or ''),[w,h]);bt(0,1);st(.3)
  ev("()=>{const p=__g.st.players.h;p.hold=null;p.sb=null;p.pc=0}")
  k=P({'st':'eat','t':8,'dr':1,'dw':0,'got':['karaage','dk_s1'],'o':[]});g.evaluate(stand,k);st(.3);ok('대리 표시',g.locator('.pbt.dr').count()==1);bt(0,0);st(.3);ok('대리 부름',ev('__g.st.cust[0]?.dr')==2);pic('b3')
  for _ in range(20):
   if ev('!__g.st.cust.length'):break
   st(.3)
  n=ev(f"__g.st.tiles['{k}'].dt");ok('빈 병 남음',n>1,n);pic('b4')
  for _ in range(n):bt(0,0);st(.25)
  ok('병 다 치움',not ev(f"__g.st.tiles['{k}'].dt"))
  f=ev("()=>{const s=__g.st,k=Object.keys(s.tiles).find(k=>__g.S.isFry(s.tiles[k]));s.tiles[k].ol=6;return k}");c=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].t==='oilc')");g.evaluate(stand,f);st(.4);ok('기름 갈아 주세요 표시',g.locator('.pbt.oil').count()>=1);pic('b5')
  g.evaluate(stand,c);st(.3);bt(0,0);st(.3);ok('식용유 통 듦',ev('__g.st.players.h.hold?.k')=='oil');g.evaluate(stand,f);st(.3);bt(0,0);st(.3);ok('헌 기름 뺌',ev(f"__g.st.tiles['{f}'].od")==1);pic('b6');bt(0,0);st(.4);ok('새 기름',ev(f"__g.st.tiles['{f}'].ol")==0 and not ev(f"__g.st.tiles['{f}'].od"));b.close()
'''+t[j:]
t=t.replace("open:['bung']","open:['bung','pub']").replace("open('tools/","open('/home/claude/foodstreet/tools/").replace("'8791'","'8796'").replace(":8791",":8796")
exec(compile(t,'pub','exec'))
