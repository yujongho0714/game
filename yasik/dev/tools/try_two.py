t=open('/home/claude/foodstreet/tools/try_pub.py').read();a=t.index("t=t[:i]+'''");b=t.index("'''+t[j:]")
t=t[:a]+"""t=t[:i]+'''  st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=pub]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo&&__g.st.shop==='pub'",polling=100);st(.1)
  def mv(n,w):
   for i in(0,1):
    k='hg'[i];ev("()=>{const s=__g.st;s.players.h.x=6.5;s.players.h.y=5.5;s.players.g.x=8.5;s.players.g.y=5.5}");x=ev(f"[__g.st.players.{k}.x,__g.st.players.{k}.y]");ax(i,0,-1);st(.5);ax(i,0,0);st(.1);y=ev(f"[__g.st.players.{k}.x,__g.st.players.{k}.y]");d=abs(x[0]-y[0])+abs(x[1]-y[1]);
    if i in w:ok(n+' '+str(i+1)+'P 움직임',d>.3,round(d,2))
  for i in(0,1):bt(i,9);st(.2)
  mv('준비',(0,1))
  for w in(0,1):
   bt(w,2);st(.4);print('상점 연 사람',w+1,ev('[...document.querySelectorAll("#ui>*")].map(e=>e.className).join()'));pic('p%d'%w);mv('상점',(1-w,));bt(w,1);st(.3);print(ev('[...document.querySelectorAll("#ui>*")].map(e=>e.className).join()'))
  ev("()=>{const{S,st:s}=__g;s.mb=0;s.money=5e6;s.players.h.pc=s.players.g.pc=0;for(const w in s.players)S.setReady(s,w);s.spawnT=1e9;s.tmd=1;s.gbd=1}");st(.3);print(ev('__g.st.phase'))
  mv('장사',(0,1))
  for w in(0,1):
   for q,n in((2,'냉장고'),(1,'컴퓨터')):
    ev(f"__g.st.players.{'hg'[w]}.pc={q}");st(.4);mv(n,(1-w,));pic('o%d%d'%(w,q));ev(f"__g.st.players.{'hg'[w]}.pc=0");st(.2)
  # 기구에 닿기 조금 전에 눌러도 잡힘
  for w in(0,1):
   c=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].t==='ig_meat')");ev(f"()=>{{const s=__g.st,p=s.players.{'hg'[w]},[X,Y]='{c}'.split(',').map(Number);s.players.{'gh'[w]}.x=2.5;s.players.{'gh'[w]}.y=3.5;p.auto=0;p.hold=null;p.x=X+.5;p.y=Y-1.2;p.dx=0;p.dy=1}}");ax(w,1,1);st(.03);bt(w,0);st(.7);ax(w,0,0);st(.1);h=ev(f"JSON.stringify(__g.st.players.{'hg'[w]}.hold)");ok('일찍 눌러도 잡힘 '+str(w+1)+'P','meat' in(h or ''),h);ev(f"__g.st.players.{'hg'[w]}.hold=null")
  # 기구를 살짝 지나친 뒤 눌러도 잡힘
  for w in(0,1):
   ax(0,0,0);ax(1,0,0);me,ot='hg'[w],'gh'[w];ev(f"()=>{{const s=__g.st,p=s.players.{me},[X,Y]='{c}'.split(',').map(Number);p.hold=null;p.x=X+.5;p.y=Y-.45;p.dx=0;p.dy=1}}");st(.6);ev(f"()=>{{GP[{w}].buttons[0].pressed=true;const s=__g.st,p=s.players.{me},[X,Y]='{c}'.split(',').map(Number);p.y=Y-1.1;p.dy=-1}}");st(.3);ev(f'GP[{w}].buttons[0].pressed=false');st(.1);h=ev(f"JSON.stringify(__g.st.players.{me}.hold)");ok('지나친 뒤 눌러도 잡힘 '+str(w+1)+'P','meat' in(h or ''),h);ev(f"__g.st.players.{me}.hold=null")
  f=ev("Object.keys(__g.st.tiles).find(k=>__g.st.tiles[k].slot===0)");ev("()=>{__g.st.cust=[{id:900,slot:0,o:['dk_s1'],p:900,pm:900,st:'wait',t:0,v:9,idn:1,yr:2009}]}")
  for w in(0,1):
   ev(f"__g.st.players.{'hg'[w]}.fy='{f}'");st(.3);mv('민증',(1-w,));ev(f"__g.st.players.{'hg'[w]}.fy=null");st(.2)
  b.close()
"""+t[b:]
exec(compile(t,'two','exec'))
