# 준비 화면 묶음 시험: 단추마다 눌러서 창이 뜨는지. python3 tools/try_prep.py 가로 세로 가게
import sys;sys.path.insert(0,'/home/claude/mrg/tools');0
from h import *
W,H,S=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];bad=0
def ok(n,c,x=''):
    global bad;bad+=not c;print('맞음' if c else '틀림',n,x,flush=True)
with game(W,H,1,8700+W%90,save={'money':900000,'open':['bung',S],'last':S,'sn':5,'sat':1,'shops':{S:{'day':8,'lv':1},'bung':{'day':5}}}) as g:
    enter(g,S);g.st(20);E=g.evaluate
    def real(q): # 사람 손가락처럼 그 자리를 눌러, 위에 덮인 것이 없는지도 봄
        b=E("q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,t=document.elementFromPoint(x,y);return[x,y,!!t&&e.contains(t)]}",q)
        if not b or not b[2]:return False
        g.touchscreen.tap(b[0],b[1]);g.wait_for_timeout(120);g.st(3);return True
    def back():
        for _ in range(4):
            if E("!!document.querySelector('#ui>.pmt')&&!document.querySelector('.ph1')&&!document.body.classList.contains('crane')&&!document.body.classList.contains('frv')"):return True
            E("""()=>{const F=document.querySelector('#frt [data-a=close]');if(F)return F.click();if(document.body.classList.contains('crane'))return __g.ST?.cr?.close?.()||document.querySelector('[data-a=act]')?.click();const P=document.querySelector('.ph1');if(P){const r=P.querySelector('.dev').getBoundingClientRect();return (P.querySelector('#n')||P).click()}const L=[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>4&&/^(닫기|그만|돌아가기|이대로|다 됐어요|안으로|가게 안|뒤로|나가기|취소|완료|됐어요|확인)/.test(b.textContent.trim()));(L.pop()||document.querySelector('#n,#bk,#x'))?.click()}""");g.wait_for_timeout(200);g.st(6)
        return E("!!document.querySelector('#ui>.pmt')")
    items=E("()=>[...document.querySelectorAll('.pmd .pmi')].map(b=>[b.closest('.pmg').dataset.g,b.id,b.dataset.px||''])")
    ok('상점 눌림',real('#ui #shop'));ok('상점 열림',E("!document.querySelector('#ui>.pmt')"));ok('상점 닫힘',back())
    for G,i,p in items:
        if p=='bOut':continue
        n=i or p;q='#ui .pmd #'+i if i else f'#ui .pmd [data-px={p}]'
        if not real(f'#ui [data-pg={G}]'):ok('묶음 눌림 '+G+n,0);g.shot('tp_'+n);print(E("()=>{const e=document.querySelector('#ui [data-pg=deco]').getBoundingClientRect(),t=document.elementFromPoint(e.x+20,e.y+20);return t.outerHTML.slice(0,200)+(t.parentElement?.outerHTML||'').slice(0,150)}"));break
        ok('누름 '+n,real(q));o=E("!document.querySelector('#ui>.pmt')||!!document.querySelector('.ph1')||['crane','frv','vault'].some(c=>document.body.classList.contains(c))||!!document.querySelector('#ui>.mid')");ok('열림 '+n,o)
        if not back():g.shot(f'tp_{n}');ok('돌아옴 '+n,0);print(E("()=>[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>4).map(b=>b.id+':'+b.textContent.trim().slice(0,12)).join(' | ')"));break
    real('#ui [data-pg=run]');g.touchscreen.tap(W*.62,H*.5);g.wait_for_timeout(100);ok('바깥 누르면 닫힘',not E("!!document.querySelector('.pmd.op')"))
    ok('장사 시작',real('#ui .rdy .btn'));g.st(10);ok('장사 됨',E("__g.st.phase")=='open',E("__g.st.phase"));ok('위 단추 다시 보임',E("document.querySelector('#tools').getBoundingClientRect().width>10"))
    ok('오류 없음',not g.errs,g.errs[:2])
print('틀림',bad)
