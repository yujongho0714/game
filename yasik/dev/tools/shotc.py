import re
q=open('tools/shot3.py').read();a=q.index("  st(3);shot('title')");q=q[:a]+"""  st(3);g.click('#so');st(2);g.click('.shop');st(4)
  g.evaluate("()=>{const s=__g.st;s.phase='pick';s.pick=['custard','fire','jar']}");st(3);g.wait_for_timeout(600);shot('pick');g.click('.card');st(3)
  g.evaluate("()=>{const s=__g.st;s.cards.rumor=2;s.cards.shoes=1}");st(3);shot('cprep');g.click('#cds');st(3);shot('cards');g.click('[data-cd=custard]');st(2);shot('cards2');g.click('[data-cd=custard]');st(3);shot('cards3')
  print(g.evaluate("[JSON.stringify(__g.st.cards),__g.st.menu+'',Object.values(__g.st.tiles).some(t=>t.t==='custard')]"))
  g.click('#n');st(2);g.click('.rdy .btn');st(3);g.evaluate("()=>{const s=__g.st;s.time=118;s.lost=4;s.rev=8800;s.served=9;s.bestCombo=5;s.cust=[];const m=Object.values(s.tiles).find(t=>t.t==='mold');m.st='done';m.f='bean';m.n=2;m.by={}}");st(240,.05);shot('close')
  g.evaluate("()=>{const s=__g.st;for(let i=0;i<2400&&s.phase==='open';i++)__g.S.step(s,1/30)}")
  for _ in range(70): st(2,.05);g.wait_for_timeout(60)
  shot('res');print(g.evaluate("[__g.st.phase,__g.st.ok,__g.st.lost,__g.st.sale,__g.st.ez]"))
finally:s.kill()
"""
open('tools/shotc_run.py','w').write(q)
