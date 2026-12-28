import subprocess,time,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8125','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':300,'height':500},device_scale_factor=1).new_page()
  g.on('console',lambda m:None if 'GL Driver' in m.text else print('LOG',m.text[:300]));g.on('pageerror',lambda e:print('ERR',e))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8125/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  g.evaluate("__step(3,.03)");g.click('#so');g.evaluate("__step(2,.03)");g.click('.shop');g.evaluate("__step(3,.03)")
  r=g.evaluate("""async(days)=>{ // 화살표 도우미만 따라 하는 사람: 키보드로만 조작
    const G=__g,S=G.S,out=[];const key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c}));const dn={};const set=(c,d)=>{if(!!dn[c]!==!!d){dn[c]=d;key(c,d)}};G.W.R.render=()=>{};
    const path=(s,p,k)=>{const[tx,ty]=k.split(',').map(Number),st=[Math.floor(p.x),Math.floor(p.y)],q=[st],pr={[st]:null};const goal=c=>Math.abs(c[0]-tx)+Math.abs(c[1]-ty)===1;let f=null;while(q.length){const c=q.shift();if(goal(c)){f=c;break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+a,c[1]+b];if(n in pr||S.solid(s,n[0],n[1]))continue;pr[n]=c;q.push(n)}}if(!f)return null;const L=[f];while(pr[L[0]])L.unshift(pr[L[0]]);return L};
    const click=q=>{const b=document.querySelector(q);if(!b)throw Error('no '+q);b.click()};
    for(let d=0;d<days;d++){click('.rdy .btn');let cd=0,n=0,wait=0;while(G.st.phase==='open'&&n++<9000){const s=G.st,p=s.players.h,g=S.guide(s,'h');for(const c of['KeyW','KeyA','KeyS','KeyD'])set(c,0);cd--;
        if(g&&cd<=0){const L=path(s,p,g.k),[tx,ty]=g.k.split(',').map(Number);if(L){const t=L.length>1?[L[1][0]+.5,L[1][1]+.5]:null,dx=(t?t[0]:tx+.5)-p.x,dy=(t?t[1]:ty+.5)-p.y;
            if(!t&&p.tk===g.k){if(/작업/.test(g.t)){key('KeyE',1);__step(8,.033);key('KeyE',0)}else{key('Space',1);__step(1,.033);key('Space',0)}cd=9}
            else{const ax=t&&Math.abs(dx)>.06,ay=t&&Math.abs(dy)>.06;if(t){set('KeyD',ax&&dx>0);set('KeyA',ax&&dx<0);set('KeyS',ay&&dy>0);set('KeyW',ay&&dy<0)}else{Math.abs(dx)>Math.abs(dy)?set(dx>0?'KeyD':'KeyA',1):set(dy>0?'KeyS':'KeyW',1)}}}}
        __step(1,.033)}
      const s=G.st;out.push({day:s.day,ok:s.ok,served:s.served,lost:s.lost,rev:s.rev,tg:s.tg,stars:s.stars,stat:s.stat,n});__step(3,.03);click('#nx');__step(3,.03);if(G.st.phase==='pick'){click('.card');__step(3,.03)}await new Promise(r=>setTimeout(r,5))}
    return {out,tiles:Object.values(G.st.tiles).map(t=>t.t).filter(t=>t!=='counter').join(),cards:G.st.cards,coin:G.me.coin,save:localStorage.yasik_solo.length}}""",int(sys.argv[1]))
  for o in r['out']:print(o)
  print({k:v for k,v in r.items() if k!='out'})
  g.reload();g.wait_for_function('window.__g',timeout=90000,polling=200);g.evaluate("__step(3,.03)");g.click('#so');g.evaluate("__step(2,.03)");print(g.inner_text('.shop small'));g.click('.shop');g.evaluate("__step(3,.03)");print(g.evaluate("[__g.st.day,__g.st.money,__g.st.phase]"))
finally:s.kill()
