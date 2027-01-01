# 모든 가게 포크레인 + 금고 반쪽
t=open('/home/claude/foodstreet/tools/try_stall.py').read();i=t.index("  st(.1);g.click('#so')");j=t.index("finally:")
t=t[:i]+'''  L=['pub','snack','burger','truck','tang','cafe','chick','pizza','rest','buffet']
  st(.1);g.click('#so');g.wait_for_selector('.mapv .shop',state='attached');ev("[1,2].forEach(()=>{const e=document.querySelector('[data-s=pub]');e&&e.click()})");g.wait_for_function("__g.st&&!__g.st.demo&&__g.st.shop==='pub'",polling=100);st(.1)
  for i in(0,1):bt(i,9);st(.1)
  def go(i,X,Y):
   for _ in range(50):
    c=ev(f"__g.ST.cr.key({i})").split(',');dx,dy=X-int(c[0]),Y-int(c[1])
    if not dx and not dy:break
    ax(i,(dx>0)-(dx<0),0 if dx else (dy>0)-(dy<0));st(.04);ax(i,0,0);st(.04)
  for sh in L:
   if sh!='pub':ev(f"__g.run({{k:'go',s:'{sh}'}},'h')");st(.5)
   ev("()=>{const s=__g.st;s.mb=0}");st(.4)
   bt(0,3);st(.3);on=ev("document.body.classList.contains('crane')")
   A,B=ev("""()=>{const s=__g.st,S=__g.S,K=Object.keys(s.tiles);return[K.find(k=>S.MENU[s.tiles[k].t]),K.find(k=>s.tiles[k].t==='counter'&&!S.fixd(s,s.tiles[k])&&k!=='1,1')]}""")
   ta,tb=T(A),T(B);go(0,*map(int,A.split(',')));bt(0,0);st(.1);go(0,*map(int,B.split(',')));pic('c_'+sh);bt(0,0);st(.1)
   ok(sh+' 포크레인으로 바꾸기',on and T(A)==tb and T(B)==ta,[A,B,ta,T(A),T(B)])
   bt(0,1);st(.2);ok(sh+' 끝내기',not ev("document.body.classList.contains('crane')"))
  ev("""()=>{const D=window.__D={},W={};const P=__g.Net.prototype;P.vtx=async(no,f)=>{await 0;const r=f(D[no]?JSON.parse(JSON.stringify(D[no])):null);D[no]=r.v;(W[no]||[]).forEach(g=>g(JSON.parse(JSON.stringify(r.v))));return r};P.vwatch=(no,f)=>{(W[no]=W[no]||[]).push(f);f(D[no]);return()=>{W[no]=W[no].filter(q=>q!==f)}}}""")
  for w in(0,1):
   bt(w,2);st(.2);bt(w,1);st(.3);ev("document.querySelector('#ui #sf').click()");g.wait_for_selector('.vtp',timeout=60000);st(1);ok('금고 반쪽 '+str(w+1)+'P',ev("document.body.className").count('vaulth')==1 and(ev("document.body.className").count('vaultr')==w),ev("document.body.className"));pic('v%d'%w)
   o=1-w;k='hg'[o];x=ev(f"__g.st.players.{k}.x-__g.st.players.{k}.y");ax(o,-.7 if o else .7,.7);st(.5);ax(o,0,0);y=ev(f"__g.st.players.{k}.x-__g.st.players.{k}.y");ax(o,.7,-.7);st(.5);ax(o,0,0);z=ev(f"__g.st.players.{k}.x-__g.st.players.{k}.y");ok('금고 여는 동안 '+str(o+1)+'P 움직임',abs(x-y)+abs(z-y)>.2,[x,y,z])
   if not w:
    M=ev("__g.st.money");g.click('#mk');st(.8)
    for r in(0,1):
     if r:g.wait_for_function("document.querySelector('.sflcd small')?.textContent==='한 번 더 누르기'",polling=100)
     for ch in '1234':g.dispatch_event(f'.sfk [data-k="{ch}"]','pointerdown');st(.1)
    for _ in range(90):
     if ev("document.querySelector('.vtin')?1:0"):break
     st(.5)
    st(1);pic('vin');g.click('#pi');st(1);ok('금고에 넣고 돈 합계 그대로',ev("__g.st.money+Object.values(__D)[0].m")==M and ev("__g.st.money")<M,[M,ev("__g.st.money")]);g.click('#lk')
    for _ in range(60):
     if not ev("document.body.classList.contains('vault')"):break
     st(.5)
   else:g.click('.vtx');st(.3)
   ok('금고 닫힘',not ev("document.body.classList.contains('vault')"))
  b.close()
'''+t[j:]
t=t.replace("open:['bung']","open:['bung','truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet']").replace("open('tools/","open('/home/claude/foodstreet/tools/").replace("'8791'","'8798'").replace(":8791",":8798")
exec(compile(t,'half','exec'))
