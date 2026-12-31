// 게임패드(듀얼센스 등) 두 개: 신호 잡기, 1P·2P 자리, 키 바꾸기, 메뉴 이동
export const ACT=[['grab','잡기 · 확인'],['act','내려놓기 · 돌리기 · 닫기'],['love','하트 보내기'],['shop','상점'],['start','장사 시작 · 다음 날'],['auto','자동 켜기 · 끄기']];
const DEF={grab:0,act:1,love:3,shop:2,start:9,auto:8};
const sv=(d,c='')=>`<svg class="pg ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const G=[sv('<path d="M6 6l12 12M18 6L6 18"/>','x'),sv('<circle cx="12" cy="12" r="7.500"/>','o'),sv('<path d="M5.500 5.500h13v13h-13z"/>','s'),sv('<path d="M12 4.500l8 14H4z"/>','t')];
const T=['L1','R1','L2','R2','만들기','옵션','L3','R3','위','아래','왼쪽','오른쪽','PS','터치패드'];
export const glyph=(n,std=1)=>!std?`<b class="pk">${n+1}번</b>`:n<4?G[n]:`<b class="pk">${T[n-4]||n+1+'번'}</b>`;
// 화면에 그리는 패드: 누르면 그 자리에 불이 들어옴
const PIC=`<svg class="pic" viewBox="0 0 300 190"><path class="bd" d="M72 34c18-9 30-7 42-5h72c12-2 24-4 42 5 26 13 44 72 48 112 3 32-20 42-37 24l-28-32H89l-28 32c-17 18-40 8-37-24 4-40 22-99 48-112z"/><rect data-b="17" x="112" y="38" width="76" height="40" rx="8"/><rect data-b="4" x="62" y="18" width="42" height="11" rx="5"/><rect data-b="5" x="196" y="18" width="42" height="11" rx="5"/><rect data-b="6" x="66" y="2" width="34" height="13" rx="6"/><rect data-b="7" x="200" y="2" width="34" height="13" rx="6"/><rect data-b="12" x="73" y="52" width="14" height="17" rx="4"/><rect data-b="13" x="73" y="83" width="14" height="17" rx="4"/><rect data-b="14" x="56" y="69" width="17" height="14" rx="4"/><rect data-b="15" x="87" y="69" width="17" height="14" rx="4"/><circle data-b="3" cx="220" cy="54" r="10"/><circle data-b="0" cx="220" cy="98" r="10"/><circle data-b="2" cx="198" cy="76" r="10"/><circle data-b="1" cx="242" cy="76" r="10"/><rect data-b="8" x="100" y="42" width="7" height="15" rx="3.500"/><rect data-b="9" x="193" y="42" width="7" height="15" rx="3.500"/><circle class="rg" cx="114" cy="112" r="19"/><circle class="rg" cx="186" cy="112" r="19"/><circle data-b="10" data-a="0" cx="114" cy="112" r="13"/><circle data-b="11" data-a="2" cx="186" cy="112" r="13"/><circle data-b="16" cx="150" cy="100" r="7"/></svg>`;
export function makePads(c){const{LS,el,on,AU,toast}=c,S=[null,null],map=[0,1].map(i=>({...DEF,...LS.g('pad'+i,{})})),P=[0,1].map(()=>({x:0,y:0,b:[],now:{},hit:{},nav:null,rp:0}));let last=[],cap=null,box=null,foc=null,sig='',seen=0;
  const list=()=>{try{return[...navigator.getGamepads()].filter(Boolean)}catch(e){return[]}},padOf=i=>S[i]==null?null:list().find(g=>g.index===S[i]);
  const down=g=>g.buttons.map(b=>b.pressed||b.value>.5);
  const hat=g=>{const h=g.axes[9];if(g.mapping==='standard'||h==null||h>1.05)return[0,0];const k=Math.round((h+1)*3.5)%8;return[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]][k]};
  const o={map,P,active:()=>seen&&S.some((v,i)=>v!=null&&padOf(i)),has:i=>S[i]!=null,
    glyph:(i,a)=>glyph(map[i][a],padOf(i)?.mapping==='standard'||!padOf(i)),
    rumble(i,a=.35,ms=70){const g=padOf(i);try{g&&g.vibrationActuator&&g.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:a*.6,weakMagnitude:a}).catch(()=>{})}catch(e){}},
    poll(dt){const L=list();for(const i of[0,1])if(S[i]!=null&&!L.some(g=>g.index===S[i])){S[i]=null;P[i].x=P[i].y=0;P[i].now={};P[i].hit={};toast((i+1)+'P 패드 신호가 끊겼어요');draw()}
      for(const g of L){const b=down(g),was=last[g.index]||b.map(()=>false),nw=b.map((v,i)=>v&&!was[i]);last[g.index]=b;let i=S.indexOf(g.index);
        if(i<0){if(!nw.some(Boolean))continue;i=S.indexOf(null);if(i<0)continue;S[i]=g.index;seen=1;AU.init();AU.p('el_spark1',.8,1+i*.12);toast((i+1)+'P 패드 연결됨');P[i].b=b;P[i].now={};P[i].hit={};o.rumble(i,.7,160);draw();continue}
        const p=P[i],h=hat(g),dz=v=>Math.abs(v||0)<.18?0:v,m=map[i];p.b=b;let x=dz(g.axes[0]),y=dz(g.axes[1]);p.ax=g.axes;const dx=(b[15]?1:0)-(b[14]?1:0)||h[0],dy=(b[13]?1:0)-(b[12]?1:0)||h[1];p.dp=[dx,dy];p.x=x;p.y=y;
        if(cap&&cap.i===i){p.now={};p.hit={};const k=nw.findIndex(Boolean);if(k>=0){const o2=Object.keys(m).find(a=>m[a]===k);if(o2)m[o2]=m[cap.a];m[cap.a]=k;LS.s('pad'+i,m);cap=null;AU.p('ding',.8);draw()}continue}
        for(const[a]of ACT){p.now[a]=b[m[a]];p.hit[a]=nw[m[a]]}
        if(p.lock){p.md=false;p.nav=null;if(foc)focus(null);p.now.grab=false;continue}
        // 메뉴 칸 옮기기: 방향키, 창이 떠 있으면 왼쪽 막대도
        const md=modal(),X=dx||(md?Math.abs(x)>.55?Math.sign(x):0:0),Y=dy||(md?Math.abs(y)>.55?Math.sign(y):0:0),k=X+','+Y;p.rp-=dt;if(k!=='0,0'&&(k!==p.nav||p.rp<=0)){p.rp=k!==p.nav?.38:.13;move(X,Y)}p.nav=k==='0,0'?null:k;if(!md&&(Math.abs(x)>.3||Math.abs(y)>.3)&&foc)focus(null);p.md=md;
        if(p.hit.act&&md){p.hit.act=false;back()}
        if(p.hit.grab&&foc&&foc.isConnected){p.hit.grab=false;p.eat=1;sig=sg(foc);if(foc.tagName==='INPUT')foc.focus();else foc.click()}else if(p.hit.grab&&md){p.hit.grab=false;move(0,1)}
        if(!p.now.grab)p.eat=0;if(p.eat||md)p.now.grab=false}
      if(foc&&!foc.isConnected){const q=sig&&items().find(e=>sg(e)===sig);foc=null;if(q)focus(q);else if(modal()&&o.active()){const l=items();if(l.length)focus(l.find(e=>e.matches('.on,.y,.g'))||l[0])}}
      if(box&&box.isConnected)live()},
    open,joined:()=>S[1]!=null,drop2(){S[1]=null;last=[];draw()},swap(){[S[0],S[1]]=[S[1],S[0]];const t=map[0];map[0]=map[1];map[1]=t;LS.s('pad0',map[0]);LS.s('pad1',map[1]);draw()}};
  // ── 메뉴 이동
  const ui=()=>document.querySelector('#ui'),modal=()=>!!ui().querySelector('.mid,.dress,.title');
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&!e.closest('[hidden]')&&!e.disabled};
  function items(){const D=[...ui().querySelectorAll('.dimbg')].pop();let root=[ui()];if(D){root=[];for(let n=D.nextElementSibling;n;n=n.nextElementSibling)root.push(n)}else if(!modal()&&document.querySelector('#tools'))root.push(document.querySelector('#tools'));return root.flatMap(r=>[...(r.matches('button')?[r]:[]),...r.querySelectorAll('button,input')]).filter(vis)}
  const sg=e=>e.id+'|'+JSON.stringify({...e.dataset})+'|'+(e.id||Object.keys(e.dataset).length?'':e.textContent);
  function focus(e){if(foc)foc.classList.remove('pf');foc=e;if(e){sig=sg(e);e.classList.add('pf');e.scrollIntoView({block:'nearest',inline:'nearest'})}else sig=''}
  function move(X,Y){const L=items();if(!L.length)return;AU.p('ui',.45,1.15);if(!foc||!L.includes(foc))return focus(L.find(e=>e.matches('.on,.y,.g'))||L[0]);const a=foc.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let b=null,bs=1e9;for(const e of L){if(e===foc)continue;const r=e.getBoundingClientRect(),x=r.left+r.width/2-ax,y=r.top+r.height/2-ay,f=x*X+y*Y;if(f<6)continue;const g=Math.abs(X?Math.max(0,Math.max(r.top-a.bottom,a.top-r.bottom)):Math.max(0,Math.max(r.left-a.right,a.left-r.right))),s=f+g*3+Math.abs(X?y:x)*.4;if(s<bs){bs=s;b=e}}if(b)focus(b)}
  function back(){const D=[...ui().querySelectorAll('.mid,.dress')].pop();const b=(D||ui()).querySelector('#pn,#n,#bk,#sk')||ui().querySelector('#ok');if(b&&vis(b))b.click()}
  // ── 패드 연결 창
  function card(i){const g=padOf(i),std=!g||g.mapping==='standard';return`<div class="pc ${g?'on':''}" data-p="${i}"><div class="ph"><b>${i+1}P</b><em>${g?'연결됨':S[0]==null&&i?'1P 다음에':'단추를 누르세요'}</em></div>${PIC}<div class="kl">${ACT.map(([a,n])=>{const w=cap&&cap.i===i&&cap.a===a;return`<button data-k="${i},${a}" class="${w?'wt':''}" ${g?'':'disabled'}><span>${n}</span>${w?'<i>새 단추 누르기</i>':glyph(map[i][a],std)}</button>`}).join('')}</div>${g?`<button class="btn w s" data-r="${i}">처음 키로</button>`:''}</div>`}
  let done=null;function draw(){if(!box||!box.isConnected)return;const f=foc&&box.contains(foc)?sg(foc):'';box.innerHTML=`<h2>패드 연결</h2><p class="pt">폰 블루투스에서 패드를 먼저 등록해요. 듀얼센스는 PS 단추와 만들기 단추를 같이 3초 누르면 찾아져요.</p><div class="pcs">${card(0)}${card(1)}</div><div class="row">${S[0]!=null&&S[1]!=null?'<button class="btn w s" id="sw">1P 2P 바꾸기</button>':''}${S[1]!=null?'<button class="btn w s" id="d2">2P 빼기</button><button class="btn w s" id="l2">2P 꾸미기</button>':''}<button class="btn w s" id="fs">전체 화면</button><button class="btn y s" id="n">다 됐어요</button></div>`;
    on(box,'[data-k]',b=>{const[i,a]=b.dataset.k.split(',');cap=cap&&cap.i===+i&&cap.a===a?null:{i:+i,a};draw()});on(box,'[data-r]',b=>{const i=+b.dataset.r;Object.assign(map[i],DEF);LS.s('pad'+i,map[i]);cap=null;draw()});on(box,'#sw',()=>o.swap());on(box,'#d2',()=>{o.drop2();c.leave2()});on(box,'#l2',()=>{cap=null;c.dress2()});on(box,'#fs',()=>{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.().catch(()=>toast('화면을 손이나 마우스로 한 번 눌러야 커져요'))});on(box,'#n',()=>{cap=null;const f=done;done=null;f&&f()});
    if(f){foc=null;const q=[...box.querySelectorAll('button')].find(e=>sg(e)===f);if(q)focus(q)}}
  function live(){box.querySelectorAll('.pc').forEach((e,i)=>{const p=P[i],g=S[i]!=null;e.querySelectorAll('[data-b]').forEach(q=>{q.classList.toggle('hit',!!(g&&p.b[q.dataset.b]));if(q.dataset.a&&p.ax)q.style.transform=g?`translate(${(p.ax[+q.dataset.a]||0)*6}px,${(p.ax[+q.dataset.a+1]||0)*6}px)`:''})})}
  function open(back){done=back;box=el('<div class="mid board padb"></div>');c.show([el('<div class="dimbg"></div>'),box]);draw();return box}
  return o}
