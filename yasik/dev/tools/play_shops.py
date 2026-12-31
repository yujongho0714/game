# 새 가게를 진짜 화면으로 하루씩 운영자 자동으로 돌리고 오류를 봄. 개업·옮기기·저장도 확인
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8393','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0];err=[]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':480,'height':270});g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(err.append(str(e)),print('ERR',str(e)[:200])))
  g.add_init_script('('+JS+")();if(!localStorage.yasik_solo){localStorage.setItem('yasik_solo',JSON.stringify({money:49000,open:['bung'],shops:{bung:{w:'x'}}}));const a=JSON.parse(localStorage.yasik_solo);a.shops={};localStorage.yasik_solo=JSON.stringify(a);localStorage.yasik_op='1'}")
  g.goto('http://localhost:8393/');g.wait_for_function('window.__g',timeout=90000,polling=200);st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d]);st(2);g.click('#so');g.wait_for_selector('.shop[data-s=bung]');print('4만9천원: 개업 단추',g.evaluate("document.querySelectorAll('[data-op]').length"))
  g.click('[data-s=bung]');st(3);g.evaluate("()=>{const s=__g.st;s.mb=0;s.money=5e6;s.bank&&(s.bank.x=1)}");st(3)
  D=g.evaluate("Object.fromEntries(Object.entries(__g.S.SHOPDEF).map(([k,d])=>[k,d.open]))")
  for k in D:
    m0=g.evaluate("__g.st.money");g.evaluate("document.querySelector('#mp').click()");g.wait_for_selector('.shops');n=g.evaluate("[...document.querySelectorAll('[data-op]')].map(b=>b.dataset.op).join()");g.evaluate(f"document.querySelector('[data-op={k}]').click()");st(3);m1=g.evaluate("__g.st.money")
    g.evaluate("document.querySelector('#mp').click()");g.wait_for_selector('.shops');g.evaluate(f"document.querySelector('[data-s={k}]').click()");g.wait_for_function(f"__g.st&&__g.st.shop==='{k}'",polling=100);st(3)
    ok=n==k and m0-m1==D[k] and g.evaluate("__g.st.money")==m1
    r=g.evaluate("""async()=>{const{S,tick}=__g,s=__g.st;for(const m of S.SHOPDEF[s.shop].menu)S.sideSet(s,m,1);s.mb=0;s.day=3;S.setHard(s,2);document.querySelector('[data-o=a]')&&!document.querySelector('[data-o=a].on')&&document.querySelector('[data-o=a]').click();__g.W.skip=1;let i=0;const t0=performance.now();
      while(i<14000&&__g.st.phase!=='result'){for(let j=0;j<20;j++,i++){__g.W.skip=1;tick(.033)}if(i%2000===0)await new Promise(r=>setTimeout(r))}const q=__g.st;return[q.phase,q.served,q.lost,q.rev,q.tg,Math.round((performance.now()-t0)/1000)+'s',i]}""")
    print(k,'개업·이동',ok,r,flush=True);g.screenshot(path=f'/tmp/res_{k}.png') if k in('rest',) else None
    for _ in range(12):
      if g.evaluate("__g.st.phase")=='prep':break
      g.evaluate("document.querySelector('[data-o=a].on')?.click();document.querySelector('#nx')?.click();document.querySelector('#sk')?.click()");st(3)
    g.evaluate("__g.st.mb=0");st(3)
  g.evaluate("__g.st.bank.test=7;document.querySelector('#mp').click()");g.wait_for_selector('.shops');g.click('.shops [data-s=bung]');g.wait_for_function("__g.st.shop==='bung'",polling=100);st(3);print('은행 장부 같이 씀',g.evaluate("__g.st.bank.test"))
  g.reload();g.wait_for_function('window.__g',polling=200);st(2);g.click('#so');g.wait_for_selector('.shop[data-s=hotel]');print('다시 켜도 다 열려 있음',g.evaluate("document.querySelectorAll('.shop[data-s]:not([data-s=\"\"])').length"),'오류',len(err))
finally:s.kill()
