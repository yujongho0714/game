import sys;sys.path.insert(0,'/home/claude/mrg/tools')
from h import *
W,H,N=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with game(W,H,1,8810+W%50) as g:
    for _ in range(50):g.st(3,.04)
    g.evaluate("window.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");g.st(60,.04);g.shot(N+'_title')
    print([b for b in g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>[b.id,b.innerText.slice(0,14)].join('/'))")])
    g.evaluate("(document.querySelector('#so')||document.querySelector('#co')).click()");g.wait_for_function("(__step(1,.03),document.querySelector('.mapv .shop'))",polling=300);g.st(10);g.shot(N+'_alley')
    for sh in sys.argv[4].split(','):
        g.evaluate("""s=>{const G=__g,S=G.S;G.alley.open=Object.keys(S.SHOPDEF);}""",sh)
        try:
            r=g.evaluate("""async s=>{const g=__g;await g.M.loadMore();const q='.mapv .shop[data-s="'+s+'"]';const b=document.querySelector(q);if(!b)return 'no';b.click();document.querySelector(q)?.click();return 'ok'}""",sh);g.st(20);print(sh,r,flush=True);print(g.evaluate("__g.st&&__g.st.shop"))
        except Exception as e:print(sh,str(e)[:200])
    g.evaluate("__g.st.mb=0");g.st(5);g.shot(N+'_prep')
    g.evaluate("__g.run({k:'ready'},'h')");g.st(250,.06);g.shot(N+'_open');print('오류',g.errs)
