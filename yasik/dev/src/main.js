import * as S from './sim.js';
import {World,wx,wz} from './world.js';
import * as M from './models.js';
import {Net} from './net.js';
const $=q=>document.querySelector(q),el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),won=n=>Math.round(n).toLocaleString('ko-KR');
const LS={g(k,d){try{const v=localStorage.getItem('yasik_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},s(k,v){try{localStorage.setItem('yasik_'+k,JSON.stringify(v))}catch(e){}}};
const me={look:LS.g('look',null),coin:LS.g('coin',1500),own:LS.g('own',{}),name:LS.g('name',''),code:LS.g('code',''),mute:LS.g('mute',0)};
let W,st=null,id='h',mode='title',net=null,alley=null,pos=null,IC={},grabbing=0,act=0,seenEv=0,lastPhase='',coached=true,snapT=0,lastSnap=0,pubStr='',lookHost=null;
const URLC=new URLSearchParams(location.search).get('r');
// ── 소리
const SFX={pour:'반죽 붓기',fill:'속 넣기',flip:'뒤집기',sizzle:'굽는 소리',bag:'봉투 잡기',drop:'붕어빵 담기',cash:'돈 받기',take:'집기',put:'놓기',broth:'어묵 건지기'};
const sp=LS.g('sfx',{}),pick=k=>sp[k]||1;
const AU={b:{},
  init(){if(this.c)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.c=new C;this.g=this.c.createGain();this.g.gain.value=me.mute&1?0:1;{const q=this.c.createDynamicsCompressor();q.threshold.value=-10;q.ratio.value=5;const o=this.c.createGain();o.gain.value=1.7;this.g.connect(o);o.connect(q);q.connect(this.c.destination)}
    for(const k in SFX)for(let i=1;i<=3;i++)this.load(k+'_'+i);for(const n of['tss','scrape','bin','ding','warn','bell','bad','step_1','step_2','step_3','ui','el_pop','el_spark1','el_lvup1','el_win3','el_lose2'])this.load(n);this.bgm(this.want||'a')},
  load(n){fetch('s/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>this.c.decodeAudioData(b)).then(b=>{this.b[n]=b;if(n==='sizzle_'+pick('sizzle'))this.setSiz()}).catch(()=>{})},
  setSiz(){const n='sizzle_'+pick('sizzle');if(!this.b[n])return;if(this.siz){this.siz.gain.value=0;this.siz.disconnect()}this.siz=this.loop(n)},
  k(k,v=1,r=1,dl=0){this.p(k+'_'+pick(k),v,r,dl)},
  loop(n){const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=0;s.connect(g);g.connect(this.g);s.start();return g},
  p(n,v=1,r=1,dl=0){if(!this.c||!this.b[n])return;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(this.g);s.start(this.c.currentTime+dl)},
  // 배경음악: 앞뒤 0.5초 여유를 두고 가운데만 반복해서 이음매가 안 들림
  async bgm(n){this.want=n;if(!this.c||this.cur===n)return;this.cur=n;const o=this.m;if(o){this.m=null;o.g.gain.setTargetAtTime(0,this.c.currentTime,.25);setTimeout(()=>{try{o.s.stop()}catch(e){}},1200)}
    if(me.mute&2)return;if(!this.b['bgm_'+n])try{this.b['bgm_'+n]=await fetch('s/bgm_'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>this.c.decodeAudioData(b))}catch(e){if(this.cur===n)this.cur='';return}
    if(this.cur!==n||this.m||me.mute&2)return;const q=this.c.createBufferSource(),g=this.c.createGain();q.buffer=this.b['bgm_'+n];q.loop=true;q.loopStart=.5;q.loopEnd=.5+BGML[n];g.gain.value=0;g.gain.setTargetAtTime(.075,this.c.currentTime,.35);q.connect(g);g.connect(this.c.destination);q.start(0,.5);this.m={s:q,g}},
  tempo(r){const m=this.m;if(m&&m.r!==r){m.r=r;m.s.playbackRate.setTargetAtTime(r,this.c.currentTime,1.2)}},
  mute(v){me.mute=v;LS.s('mute',v);if(this.g)this.g.gain.value=v&1?0:1;const w=this.want;if(v&2){if(this.m){this.m.g.gain.value=0;this.m.s.stop();this.m=null}this.cur=''}else if(!this.m){this.cur='';this.bgm(w)}}};
const BGML={a:77.13,b:75,c:64.6263};
addEventListener('pointerdown',()=>{AU.init();if(AU.c&&AU.c.state==='suspended')AU.c.resume()},true);
document.addEventListener('visibilitychange',()=>{if(AU.c)document.hidden?AU.c.suspend():AU.c.resume()});
const click=()=>AU.p('ui',.8);
let tT;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),1500)};
const banner=(t,s)=>{const e=$('#banner');e.innerHTML=esc(t)+(s?`<small>${esc(s)}</small>`:'');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
const ui=n=>{const u=$('#ui');u.replaceChildren(...(n?[].concat(n):[]));return u};
const on=(r,q,f)=>r.querySelectorAll(q).forEach(b=>b.addEventListener('click',e=>{click();f(b,e)}));
const ic=(k,c='')=>`<span class="ic ${c}"><img alt="" src="${IC[k]||''}">${k==='fish:bean'?'<u>팥</u>':k==='fish:custard'?'<u class="c">슈</u>':k==='fish:sweet'?'<u class="s">고</u>':k==='fish:pz'?'<u class="z">피</u>':''}</span>`;
// ── 제목
function title(){mode='title';stopGame();W.setView('title');AU.bgm('a');
  const nm=me.name||'사장님';demo();
  const t=el(`<div class="title"><div class="logo"><b>야식골목</b><span>둘이서 여는 붕어빵 포장마차</span></div><div class="m">
   ${me.code?`<button class="btn" id="co">우리 가게 들어가기 (${esc(me.code)})</button><div class="rw"><button class="btn w" id="jn">다른 번호</button><button class="btn w" id="so">혼자 하기</button></div>`:`<button class="btn" id="mk">둘이 하기</button><div class="rw"><button class="btn w" id="jn">번호로 들어가기</button><button class="btn w" id="so">혼자 하기</button></div>`}
   <button class="btn y" id="dr">내 캐릭터 꾸미기</button></div></div>`);ui(t);
  on(t,'#mk',makeRoom);on(t,'#co',()=>enter(me.code));on(t,'#jn',joinPad);on(t,'#so',()=>solo());on(t,'#dr',()=>dress(title))}
function demo(){ // 제목 뒤에 서 있는 두 사람
  const s=S.newGame('bung',null);S.addPlayer(s,'h',me.look||M.defLook(0),'');S.addPlayer(s,'g',lookHost||M.defLook(me.look&&me.look.hair==='bob'?0:1),'');s.players.h.x=4;s.players.h.y=1.45;s.players.g.x=5.05;s.players.g.y=1.45;for(const p of Object.values(s.players))p.dy=-1;
  s.players.h.hold={k:'bag',c:['fish:bean','fish:bean']};s.demo=1;s.cust=[{id:1,slot:0,o:['fish:bean'],p:9,pm:10,st:'wait',t:0,v:7},{id:2,slot:3,o:['fish:bean'],p:9,pm:10,st:'wait',t:0,v:31}];s.phase='demo';st=s;id='h';pos=null}
async function makeRoom(){try{toast('가게 자리 알아보는 중');net=new Net;const c=await net.create();me.code=c;LS.s('code',c);await enter(c)}catch(e){console.warn(e);toast('서버에 연결하지 못했어요');net=null}}
function joinPad(){let v='';const n=el(`<div class="mid board"><h2>가게 번호 4자리</h2><div class="paper"><div class="code">----</div><div class="keys">${[1,2,3,4,5,6,7,8,9,'지우기',0,'입장'].map(k=>`<button class="btn ${k==='입장'?'':'w'} s" data-k="${k}">${k}</button>`).join('')}</div></div><div class="row"><button class="btn w s" id="bk">뒤로</button></div></div>`);ui(n);
  on(n,'[data-k]',async b=>{const k=b.dataset.k;if(k==='지우기')v=v.slice(0,-1);else if(k==='입장'){if(v.length<4)return toast('번호 4자리를 눌러 주세요');const t=new Net;try{if(!await t.exists(v))return toast('없는 가게 번호예요')}catch(e){return toast('서버에 연결하지 못했어요')}me.code=v;LS.s('code',v);return enter(v)}else if(v.length<4)v+=k;n.querySelector('.code').textContent=v.padEnd(4,'-')});on(n,'#bk',title)}
// ── 가게 들어가기
const ALLEY0=()=>({money:0,open:['bung'],shops:{}});
async function enter(code){try{net=net||new Net;const r=await net.enter(code);if(!r){toast('이미 두 명이 들어와 있어요');net=null;return title()}
    if(r==='host'){const sv=await net.load();alley=sv?JSON.parse(sv):ALLEY0();host(code)}else guest(code)}catch(e){console.warn(e);toast('서버에 연결하지 못했어요');net=null;title()}}
function solo(){net=null;alley=LS.g('solo',null)||ALLEY0();map()}
const SHOP=[['bung','붕어빵 포장마차','mold',0],['tang','탕후루','tang',150000],['cafe','카페','cafe',400000],['burger','햄버거','burger',800000],['pizza','피자','pizza',1500000]];
function map(){mode='map';W.setView('title');demo();const cur=alley.money;
  const n=el(`<div class="mid board"><h2>야식골목 가게</h2><div class="shops">${SHOP.map(([k,nm,i,c],j)=>{const op=alley.open.includes(k),nx=!op&&alley.open.includes(SHOP[j-1][0]),sv=alley.shops[k];
    return`<button class="shop ${op?'':'lk'}" data-s="${op?k:''}"><img alt="" src="${IC[i]}"><span><b>${nm}</b><small>${op?(sv?sv.day+'일째 · 최고 매출 '+won((sv.rec||{}).rev||sv.best||0)+'원':'새로 문 열기'):won(c)+'원 모으면 개업'}</small>${nx?`<span class="svb" style="display:block"><i style="width:${Math.min(100,cur/c*100)}%"></i></span>`:''}</span><em>${op?'영업':'준비 중'}</em></button>`}).join('')}</div>
    <p class="dim2" style="color:var(--cr2);margin-top:11px">가진 돈 ${won(cur)}원</p><div class="row"><button class="btn w s" id="bk">뒤로</button></div></div>`);ui(n);
  on(n,'.shop',b=>b.dataset.s?startShop(b.dataset.s):toast('다음에 열릴 가게예요. 돈은 계속 쌓여요'));on(n,'#bk',async()=>{if(net){await net.leave();net=null}title()})}
function startShop(k){const sv=alley.shops[k];const s=S.newGame(k,sv?{...sv,money:alley.money}:null);s.money=alley.money;st=s;id='h';S.addPlayer(s,'h',me.look,me.name||'사장님');if(sv&&sv.pick){s.phase='pick';s.pick=sv.pick}play()}
function host(code){id='h';startShop(alley.shops&&alley.last||'bung');
  net.watch('hello',v=>{if(v&&st&&!st.demo){const o=JSON.parse(v);if(o.id!==guestId){guestId=o.id;if(st.players.g)S.removePlayer(st,'g')}const nw=!st.players.g;if(nw){S.addPlayer(st,'g',o.look,o.name);fixPos('g');banner(o.name+' 도착','같이 장사 시작');AU.p('bell',1);st.ready={};menuKey=''}else{st.players.g.look=o.look;st.players.g.name=o.name}}});
  net.watch('guest',v=>{if(!v&&st&&st.players.g){clearTimeout(goneT);goneT=setTimeout(()=>{if(st&&st.players.g){S.removePlayer(st,'g');guestId=null;toast('상대가 나갔어요');menuKey=''}},3500)}else clearTimeout(goneT)});
  net.watch('in',v=>{const p=st&&st.players.g;if(!p||!v)return;const a=v.split('|');p.x=+a[0];p.y=+a[1];p.dx=+a[2];p.dy=+a[3];p.mv=+a[4];p.act=+a[5];p.tk=a[6]||null});
  net.cmds(o=>run(o,'g'));net.send('hello',null)}
let guestId=null,goneT,menuKey='';
function fixPos(i){const p=st.players[i];for(const[x,y]of[[5.5,2.5],[4.5,1.5],[2.5,2.5],[6.5,2.5],[4.5,4.5],[2.5,4.5]])if(!S.solid(st,Math.floor(x),Math.floor(y))){p.x=x;p.y=y;return}}
function guest(code){id='g';st=null;mode='wait';lastSnap=performance.now();W.setView('play');ui(el('<div class="mid board"><h2>가게로 가는 중</h2></div>'));
  const hello=()=>net&&net.send('hello',JSON.stringify({id:net.id,look:me.look,name:me.name||'여보',t:Date.now()%1e6}));hello();net.hello=hello;
  net.watch('st',v=>{if(!v)return;let o;try{o=JSON.parse(v)}catch(e){return}lastSnap=performance.now();const first=!st;st=o;if(!o.players.g){st=first?null:o;if(performance.now()-(net.hT||0)>1200){net.hT=performance.now();hello()}return}S.setSize(o.lv);if(first||!pos){pos={...o.players.g};seenEv=o.evn;mode='play';enterPlay()}});
  net.watch('host',v=>{clearTimeout(goneT);if(!v)goneT=setTimeout(async()=>{ // 상대(방 주인)가 나가면 내가 이어받음
      if(!net||net.role!=='guest')return;toast('상대가 나가서 가게를 이어받아요');const c=net.code;await net.leave();net=null;stopGame();enter(c)},5000)})}
function play(){pos=st.players[id];mode='play';seenEv=st.evn;enterPlay()}
function enterPlay(){W.setView('play');$('#tools').hidden=false;$('#pad').hidden=false;menuKey='';lastPhase=st.phase;ui()}
function stopGame(){$('#hud').hidden=$('#tools').hidden=$('#pad').hidden=$('#coach').hidden=true;if(st&&!st.demo&&id==='h')persist();st=null;pos=null;$('#ov').replaceChildren();OV.clear();if(AU.siz)AU.siz.gain.value=0}
async function quit(){const n=net;const go=!n;stopGame();if(n){net=null;await n.leave()}go?map():title()}
function persist(){if(!st||st.demo||id!=='h')return;alley.money=st.money+(st.phase==='open'?st.rev:0);alley.last=st.shop;alley.shops[st.shop]=S.saveOf(st);if(net)net.save(alley);else LS.s('solo',alley)}
// ── 명령
function run(o,who){if(!st||st.demo)return;const p=st.players[who];if(!p)return;const ph=st.phase;
  switch(o.k){case'grab':if(o.x!=null&&who!==id){p.x=o.x;p.y=o.y;p.dx=o.dx;p.dy=o.dy}S.grab(st,who,o.tk);break;case'drop':if(who!==id&&o.x!=null){p.x=o.x;p.y=o.y;p.dx=o.dx;p.dy=o.dy}S.drop(st,who);break;case'ready':S.setReady(st,who);break;case'buy':S.buy(st,o.t,who);break;case'sell':S.sell(st,who);break;case'rot':S.rot(st,who,o.tk);break;case'upg':S.upgrade(st,o.t);break;case'expand':S.expand(st);break;case'crowd':S.crowd(st,o.n);break;case'cdrop':S.dropCard(st,o.c);break;case'hard':S.setHard(st,o.v);break;case'pick':S.pickCard(st,o.c);break;case'next':S.nextDay(st);break;case'emo':S.emit(st,'emo',{x:p.x,y:p.y,id:who});break}
  if(ph!==st.phase||['buy','sell','rot','upg','expand','crowd','cdrop','hard'].includes(o.k)||(o.k==='grab'&&ph==='prep'))persist();pubNow=1}
const cmd=o=>{if(id==='h')run(o,'h');else if(net)net.cmd(o)};
let pubNow=0;
// ── 조작
const keys={},joy={x:0,y:0,id:null,cx:0,cy:0};let grabQ=0,dropQ=0,auto=null,vx=0,vy=0,stepD=0;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(!keys[e.code]){if(e.code==='Space'||e.code==='KeyJ')grabQ=1;if(['KeyE','KeyK','ShiftLeft','ShiftRight'].includes(e.code)){actPress();dropQ=1}}keys[e.code]=1;if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()});
addEventListener('keyup',e=>{keys[e.code]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0;joyEnd();act=0});
let actT=0;const actPress=()=>{actT=performance.now()+280};
const pad=$('#pad'),sk=$('#stick'),kn=sk.firstElementChild;
pad.addEventListener('pointerdown',e=>{if(e.target.closest('button')||joy.id!=null)return;joy.id=e.pointerId;joy.cx=joy.sx=e.clientX;joy.cy=joy.sy=e.clientY;joy.t=performance.now();joy.mv=0;try{pad.setPointerCapture(e.pointerId)}catch(_){}
  sk.style.left=e.clientX-62+'px';sk.style.top=e.clientY-62+'px';sk.style.bottom='auto';joyMove(e)});
function joyMove(e){joy.mv=Math.max(joy.mv||0,Math.hypot(e.clientX-joy.sx,e.clientY-joy.sy));if(joy.mv<9)return;auto=null;let dx=e.clientX-joy.cx,dy=e.clientY-joy.cy;const l=Math.hypot(dx,dy),R=46;if(l>R){dx*=R/l;dy*=R/l;joy.cx+=(e.clientX-joy.cx-dx)*.25;joy.cy+=(e.clientY-joy.cy-dy)*.25}joy.x=dx/R;joy.y=dy/R;kn.style.transform=`translate(${dx}px,${dy}px)`}
pad.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)joyMove(e)});function joyEnd(){joy.id=null;joy.x=joy.y=0;kn.style.transform='';sk.style.cssText=''}
for(const v of['pointerup','pointercancel'])pad.addEventListener(v,e=>{if(e.pointerId===joy.id){const tap=v==='pointerup'&&(joy.mv||0)<9&&performance.now()-joy.t<350;joyEnd();if(tap)tapAt(e.clientX,e.clientY)}});
// 화면을 톡 누르면 거기까지 걸어가서 알아서 함
function route(s,p,gx,gy,adj){const st0=[Math.floor(p.x),Math.floor(p.y)],q=[st0],pr={[st0]:null};let f=null;while(q.length){const c=q.shift();if(adj?Math.abs(c[0]-gx)+Math.abs(c[1]-gy)===1:c[0]===gx&&c[1]===gy){f=c;break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+a,c[1]+b];if(n in pr||S.solid(s,n[0],n[1]))continue;pr[n]=c;q.push(n)}}if(!f)return null;const L=[f];while(pr[L[0]])L.unshift(pr[L[0]]);return L.slice(1).map(c=>[c[0]+.5,c[1]+.5])}
function tapAt(x,y){const s=st;if(!s||s.demo||!pos||!['open','prep'].includes(s.phase)||['out','help'].includes(menuKey))return;const[tx,ty]=W.pick(x,y,s),X=Math.floor(tx),Y=Math.floor(ty);if(X<0||Y<0||X>=S.W||Y>=S.H)return;const k=X+','+Y,has=!!s.tiles[k],lift=s.phase==='prep'&&s.players[id]?.lift;
  const fl=(s.floor||[]).find(f=>Math.hypot(f.x-tx,f.y-ty)<.6);const pth=route(s,pos,X,Y,has||!!lift);if(!pth)return;auto={p:pth,k:has||lift?k:null,fl:!!fl,t:0};W.mark(X,Y);AU.p('ui',.35)}
const hold=(b,dn,up)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('dn');dn();if(navigator.vibrate)navigator.vibrate(8)});for(const v of['pointerup','pointercancel','pointerleave'])b.addEventListener(v,()=>{b.classList.remove('dn');up&&up()})};
hold($('#bGrab'),()=>grabQ=1);hold($('#bAct'),()=>dropQ=1);$('#bLove').addEventListener('click',()=>{const t=performance.now();if(t<(joy.lv||0))return;joy.lv=t+900;cmd({k:'emo'})});
$('#bSnd').addEventListener('click',()=>{click();const n=el(`<div class="mid board"><h2>소리</h2><div class="row" style="margin:0 0 10px"><button class="btn s" data-m="2"></button><button class="btn s" data-m="1"></button></div><div class="paper sfx">${Object.keys(SFX).map(k=>`<div><span>${SFX[k]}</span>${[1,2,3].map(i=>`<button data-k="${k}" data-i="${i}">${i}</button>`).join('')}</div>`).join('')}</div><div class="row"><button class="btn s" id="n">닫기</button></div></div>`);ui(n);menuKey='help';
  const dr=()=>{n.querySelectorAll('[data-m]').forEach(b=>{const o=!(me.mute&+b.dataset.m);b.textContent=(b.dataset.m==='2'?'배경음악 ':'효과음 ')+(o?'켜짐':'꺼짐');b.classList.toggle('w',!o)});n.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',pick(b.dataset.k)==b.dataset.i))};dr();
  n.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{AU.mute(me.mute^+b.dataset.m);click();dr()});n.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sp[k]=+b.dataset.i;LS.s('sfx',sp);if(k==='sizzle'){AU.setSiz();AU.p('sizzle_'+sp[k],1);}else AU.k(k,1);dr();if(net&&net.db)net.picks(sp)});on(n,'#n',()=>{ui();menuKey=''})});$('#bOut').addEventListener('click',()=>{click();const n=el(`<div class="mid board"><h2>장사를 멈출까요</h2><div class="paper dim2">지금까지 번 돈은 받고 나가요.<br>산 물건과 배치도 그대로 남아요.</div><div class="row"><button class="btn" id="y">나가기</button><button class="btn w" id="n">계속 하기</button></div></div>`);ui(n);menuKey='out';on(n,'#y',quit);on(n,'#n',()=>{ui();menuKey=''})});
$('#bHelp').addEventListener('click',()=>{click();const H=[['pourer','상점에서 기계를 사면 저절로 구워져요. 틀 바로 옆 칸에 놓기'],['batter','반죽 주전자를 들고 빈 틀에 붓기'],['bean','팥이나 슈크림을 넣기'],['batter','반죽을 한 번 더 부어 덮기'],['mold','다 익으면 눌러서 뒤집기'],['bag','봉투를 들고 주문한 만큼 담기'],['coin','손님 앞에서 주기 버튼'],['warmer','버튼 하나로 다 돼요. 봉투를 들고 붕어빵을, 붕어빵을 들고 봉투를 눌러도 담겨요'],['heart','상대 앞에서 물건을 건네면 둘이 번 팁']];
  const n=el(`<div class="mid board"><h2>붕어빵 굽는 순서</h2><div class="paper help">${H.map(h=>`<div><img alt="" src="${IC[h[0]]}"><span>${h[1]}</span></div>`).join('')}</div><div class="row"><button class="btn y s" id="co">화살표 도우미 ${coached?'끄기':'켜기'}</button><button class="btn s" id="n">닫기</button></div></div>`);ui(n);menuKey='help';on(n,'#co',b=>{coached=!coached;b.textContent='화살표 도우미 '+(coached?'끄기':'켜기')});on(n,'#n',()=>{ui();menuKey=''})});
// ── 화면 위 표시(주문표·시간·이름)
const OV=new Map();
function ov(k,mk,x,y,seen){let e=OV.get(k);if(!e){e=mk();OV.set(k,e);$('#ov').append(e)}e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;seen.add(k);return e}
const setK=(e,k,v,f)=>{if(e['_'+k]!==v){e['_'+k]=v;f(v)}};
let revShow=0;const blT={};const grp=o=>{const m=new Map;[...o].sort().forEach(k=>m.set(k,(m.get(k)||0)+1));return[...m]};
const TG={'fish:bean':['팥','b'],'fish:custard':['슈','c'],'fish:sweet':['고','s'],'fish:pz':['피','z'],oden:['어묵','o']},tags=c=>grp(c).map(([k,n])=>`<u class="${(TG[k]||['',''])[1]}">${(TG[k]||[k])[0]}<b>${n}</b></u>`).join('');
const tag=(k,c,x,y,seen,cl='')=>{if(!c||!c.length)return;const e=ov('t'+k,()=>el(`<div class="tags ${cl}"><div></div></div>`),x,y,seen);setK(e,'t',c.join(),()=>e.firstChild.innerHTML=tags(c))};
function overlay(dt){const seen=new Set,s=st;const big=W.w>900?46:W.w<430?36:40;
  if(s&&!s.demo&&mode==='play'){
    const h=s.players[id]?.hold;
    let pX=-999,pU=0;for(const c of[...s.cust].sort((a,b)=>a.slot-b.slot)){if(c.st!=='wait')continue;const X=wx(S.SLOTS[c.slot]+.5),[x,y]=W.screen(X,1.32,-S.H/2-.62),f=c.p/c.pm,cw=(grp(c.o).length*(big+17)+24)/2;const up=x-cw<pX&&!pU?1:0;pU=up;pX=x+cw;
      const e=ov('o'+c.id,()=>el(`<div class="ord"><div style="--is:${big}px"><span class="r">${grp(c.o).map(([k,n])=>`<span class="g">${ic(k)}<b>${n>1?'×'+n:''}</b></span>`).join('')}</span><span class="pt"><i></i></span></div></div>`),Math.max(cw+8,Math.min(W.w-cw-8,x)),Math.max(big+26,Math.max(big+22+(W.w>W.h&&(x<(W.h<=620?460:330)||x>W.w-210)?56:0),y)-up*(big+30)),seen);
      e.querySelector('.pt i').style.transform=`scaleX(${Math.max(0,f)})`;setK(e,'f',S.onWay(s,c)?'way':f<.25?'low':f<.55?'mid':'',v=>e.className='ord '+v)
      const got=h&&h.k==='bag'?[...h.c].sort().join():'';setK(e,'g',got,()=>{const q=got?got.split(','):[];grp(c.o).forEach(([k,n],i)=>{e.querySelectorAll('.g')[i].classList.toggle('got',q.filter(x=>x===k).length>=n)})})}
    if(s.phase==='open')for(const k in s.tiles){const a=s.tiles[k];if(a.t!=='mold')continue;let p=null,c='',hot=0,t='',lab='';const nm=a.f?TG['fish:'+a.f][0]:'';
      if(a.st==='a'||a.st==='b'){p=a.p;c='#5fae57';t=nm}else if(a.st==='flip'){if(a.fx)continue;lab='뒤집기';hot=a.p>.55}else if(a.st==='done'){p=1-a.p;c=a.p>.55?'#e33d2b':'#f5b93b';hot=a.p>.55;t=nm}else if(a.st==='burnt'){if(a.p>0){p=a.p;c='#f5b93b'}else lab='탔어요'}else if(a.st==='fill'&&!S.autoOn(s,k,'pourer'))lab='반죽 덮기';
      if(p==null&&!lab)continue;const[tx,ty]=k.split(',').map(Number),[x,y]=lab?W.tileXY(k,.95):W.screen(wx(tx+.5),.42,wz(ty+1));const e=ov('r'+k+(lab?'L':''),()=>el(`<div class="ring ${lab?'lab':''}"><div><b></b><span></span></div></div>`),x,y,seen);
      if(lab)setK(e,'t',lab,v=>e.querySelector('span').textContent=v);else{const d=e.firstChild;d.style.setProperty('--p',(p*100).toFixed(1));setK(e,'c',c,v=>d.style.setProperty('--c',v));setK(e,'t',t,v=>e.querySelector('b').textContent=v)}e.classList.toggle('hot',!!hot)}
    if(s.phase==='open')for(const k in s.tiles){const a=s.tiles[k];if(a.t==='packer'&&a.i&&a.p>=1){const[qx,qy]=k.split(',').map(Number),[x,y]=W.screen(wx(qx+.5),.25,wz(qy+1.02)),e=ov('p'+k,()=>el('<div class="ring lab"><div><span>포장 끝</span></div></div>'),x,y,seen)}
      if(!a.bl){a.bt=0;continue}const q=blT[k]=(blT[k]||0)+dt;if(q<1.2)continue;const[x,y]=W.tileXY(k,1.05);ov('b'+k,()=>el(`<div class="ring lab bl"><div><span>${a.t==='belt'?'벨트 막힘':'놓을 곳 없음'}</span></div></div>`),x,y,seen)}
    for(const k in blT)if(!s.tiles[k]||!s.tiles[k].bl)delete blT[k];
    if(s.phase!=='result'&&s.phase!=='pick'){
      for(const k in s.tiles){const a=s.tiles[k];if(a.i&&a.i.k==='bag'&&(a.t!=='packer'||a.p>=1)){const[x,y]=W.tileXY(k,1.3);tag(k,a.i.c,x,y,seen)}
        if((a.t==='warmer'||a.t==='freezer')&&a.c&&a.c.length){const[qx,qy]=k.split(',').map(Number),[x,y]=W.screen(wx(qx+.5),.2,wz(qy+1.02));tag(k,a.c.map(f=>'fish:'+f),x,y,seen,'in');}
        if(a.b&&a.b.hold&&W.bots&&W.bots.get(k)){const c=W.bots.get(k),[x,y]=W.screen(wx(c.x),1.55*W.ps,wz(c.y));tag('b'+k,a.b.hold.c,x,y,seen)}
        if(a.t==='filler'&&s.phase==='prep'){const[tx,ty]=k.split(',').map(Number);S.DIR.forEach(([p,q],d)=>{const m=s.tiles[(tx+p)+','+(ty+q)];if(!m||m.t!=='mold')return;const f=S.fillFor(s,a,d),[x,y]=W.screen(wx(tx+.5+p*.34),.95,wz(ty+.5+q*.34));const e=ov('f'+k+d,()=>el('<div class="tags"><div></div></div>'),x,y,seen);const xf=f?S.extraFill(s):[];setK(e,'t',(f||'x')+s.menu.length+xf,()=>e.firstChild.innerHTML=xf.length?[f,...xf].map(q=>`<u class="${TG['fish:'+q][1]}">${TG['fish:'+q][0]}</u>`).join(''):f==='bean'?'<u class="b">팥만</u>':f==='custard'?'<u class="c">슈크림만</u>':s.menu.filter(m=>TG[m]&&m!=='oden').map(m=>`<u class="${TG[m][1]}">${TG[m][0]}</u>`).join(''))})}}
      for(const i in s.players){const q=s.players[i].hold,c=W.people.get(i);if(q&&c){const[x,y]=W.screen(wx(c.x),0,wz(c.y)+.42);tag('h'+i,q.k==='bag'?q.c:q.k==='fish'?['fish:'+q.f]:null,x,y,seen)}}
      (s.floor||[]).forEach((f,i)=>{const[x,y]=W.screen(wx(f.x),.5,wz(f.y));tag('g'+i,f.i.k==='bag'?f.i.c:null,x,y,seen)})}
    if(Object.keys(s.players).length>1)for(const i in s.players){const c=W.people.get(i);if(!c)continue;const[x,y]=W.screen(wx(c.x),1.42,wz(c.y));const e=ov('n'+i,()=>el('<div class="nm"><span></span></div>'),x,y,seen);setK(e,'t',s.players[i].name,v=>e.firstChild.textContent=v)}
  }
  for(const[k,e]of OV)if(!seen.has(k)){e.remove();OV.delete(k)}
  const hud=mode==='play'&&s&&(s.phase==='open');$('#hud').hidden=!hud;
  if(hud){setK(hudE,'d',s.day,v=>$('#dayN').textContent=v+'일째');$('#clock i').style.width=Math.min(100,s.time/S.BAL.dayLen*100)+'%';revShow+=(s.rev-revShow)*(1-Math.pow(.002,dt));if(Math.abs(s.rev-revShow)<6)revShow=s.rev;$('#rev').textContent=won(revShow);const tg=s.tg0||(s.tg0=S.target(s));const T=S.target(s);$('#goal i').style.width=Math.min(100,revShow/T*100)+'%';setK(hudE,'t',T,v=>$('#goalT').textContent='목표 '+won(v));
    setK(hudE,'c',s.combo,v=>$('#combo').textContent=v>1?v+' 콤보':'');
    const two=Object.keys(s.players).length>1;$('#love').hidden=!two;$('#love i').style.width=(s.loveT>0?s.loveT/S.BAL.loveTime*100:s.love)+'%';$('#love').classList.toggle('max',s.loveT>0)}}
const hudE={};
const fly=(x,y,h,c='')=>{const e=el(`<div class="fly ${c}">${h}</div>`);e.style.left=x+'px';e.style.top=y+'px';$('#ov').append(e);setTimeout(()=>e.remove(),1300)};
// ── 사건 → 소리·연출
function events(){if(!st||!st.ev)return;for(const e of st.ev){if(e.n<=seenEv)continue;seenEv=e.n;const mine=!e.id||e.id===id,v=e.auto?.32:mine?1:.55,X=e.x!=null?wx(e.x):0,Z=e.y!=null?wz(e.y):0;const tk=e.x!=null?Math.floor(e.x)+','+Math.floor(e.y):null,pop=()=>{const t=W.tiles.get(tk);if(t)t.pop=1};if(mine&&e.id&&['take','put','drop','bag','pour','plop','cover','flip','give'].includes(e.k))vib(9);
  switch(e.k){
    case'take':AU.k('take',v);pop();break;case'put':AU.k('put',v);pop();break;case'give':AU.k('take',1);AU.p('el_pop',.5,1,.05);W.heart(X,Z);break;
    case'bag':AU.k('bag',v);pop();break;case'drop':AU.k('drop',v,.96+Math.random()*.08);pop();break;case'broth':AU.k('broth',v);pop();break;
    case'pour':AU.k('pour',v);pop();for(let i=0;i<3;i++)W.puff(X,.7,Z,{op:.4});break;case'plop':AU.k('fill',v);pop();break;case'cover':AU.k('pour',v,1.06);AU.k('flip',.45*v,1.1,.75);pop();for(let i=0;i<4;i++)W.puff(X,.7,Z,{op:.45});break;
    case'flip':AU.k('flip',v);pop();for(let i=0;i<5;i++)W.puff(X,.8,Z,{op:.5,v:.9});break;
    case'ding':case'done':AU.p('ding',.8,e.k==='done'?1.12:1);for(let i=0;i<4;i++)W.puff(X,.8,Z,{op:.5});break;case'warn':AU.p('warn',.9);break;case'burnt':AU.p('tss',.9,.75);for(let i=0;i<8;i++)W.puff(X,.8,Z,{c:'#3a3440',op:.7,sz:.5});break;
    case'scraped':AU.p('scrape',v);break;case'bin':AU.p('bin',v);break;case'bad':if(mine){AU.p('bad',.7);if(e.m)toast(e.m)}break;case'msg':toast(e.m);AU.p('bad',.7);break;
    case'serve':{AU.k('cash',1,1+Math.min(5,e.combo-1)*.03);const[x,y]=W.screen(X,1.2,Z);fly(x,y,'+'+won(e.v)+(e.bn?'<small>서비스! 팁 '+won(e.tip)+'</small>':e.team?'<small>둘이 만든 팁</small>':e.tip?'<small>팁 '+won(e.tip)+'</small>':'')+(e.fr?'<small>바삭</small>':''),e.team?'y':'');if(e.team||e.bn)W.heart(X,Z-.5);pop();if(!e.bot)vib(20);break}
    case'cust':AU.p('bell',.8);break;case'hurry':AU.p('warn',.8,1.15);break;case'lost':AU.p('el_lose2',.25);{const[x,y]=W.screen(wx(S.SLOTS[e.slot]+.5),1.3,-S.H/2-.6);fly(x,y,'손님이 떠남')}break;
    case'rush':banner('손님 몰려와요','둘이 한꺼번에');AU.p('bell',1);AU.p('bell',1,1,.35);break;case'love':banner('찰떡 호흡','잠깐 동안 안 타고 손님도 기다려요');AU.p('el_lvup1',.8);for(const p of Object.values(st.players))W.heart(wx(p.x),wz(p.y));break;
    case'emo':W.heart(X,Z);AU.p('el_spark1',.6);break;case'open':banner(st.day+'일째 장사','목표 '+won(S.target(st))+'원');AU.p('el_lvup1',.6);revShow=0;break;case'cdrop':AU.k('bag',.9,.85);toast(S.CARDS[e.c].t+' 카드를 버렸어요');break;case'closing':if(e.n)banner('마감','남은 손님만 받으면 끝');break;case'card':AU.p('el_spark1',.8);break;case'upg':AU.k('cash');AU.p('el_spark1',.7,1,.12);break;case'sold':AU.k('cash');{const[x,y]=W.screen(X,1.2,Z);if(e.v)fly(x,y,'+'+won(e.v))}break;case'rot':AU.k('take',.8,1.15);break;case'packed':AU.p('ding',.6,1.2);pop();break;case'expand':AU.p('el_lvup1',.8);banner('가게가 넓어졌어요','창구 '+S.SLOTS.length+'개 · 손님도 더 많이');break;case'buy':AU.k('cash');if(e.lift){if(mine)toast('원하는 칸에 놓으세요');}if(e.at)setTimeout(()=>{const t=W.tiles.get(e.at);if(t)t.pop=1.5},60);break;case'lift':AU.k('take',1,.85);break;case'place':AU.k('put',1.2,.8);break;
    case'win':AU.p('el_win3',.75);break;case'lose':AU.p('el_lose2',.8);break}}}
// ── 상점: 기계 / 편의 용품 / 가게 넓히기 / 기본 기구
let shopTab=null,pvK=null;const fxN=s=>Object.values(s.tiles).filter(a=>a.fx).length;
const STAB=[['기계','pourer'],['편의 용품','shoe'],['가게 넓히기','size1'],['기본 기구','mold'],['내 카드','heart']];let dropA=null;
function shopUI(s){const two=Object.keys(s.players).length>1,cnt=t=>t==='flipper'?fxN(s):Object.values(s.tiles).filter(a=>a.t===t).length,M=s.money;let rows='';
  const row=(img,nm,ds,pr,at,ex='',no='')=>`<div data-pv="${img}" class="it2 ${no||(pr!=null&&M<pr)?'no':''}"><span class="pvi"><img alt="" src="${IC[img]}"><i></i></span><div><b>${nm}${ex}</b><small>${ds}</small></div>${pr!=null&&!no?`<button class="btn s ${M<pr?'w':'y'}" ${at}>${won(pr)}</button>`:`<em>${no}</em>`}</div>`;
  if(shopTab===0||shopTab===3)rows=S.GOODS[s.shop].filter(g=>(['mold','counter'].includes(g[0]))===(shopTab===3)).map(g=>{const c=cnt(g[0]);return row(g[0],g[2],g[3],g[1],`data-buy="${g[0]}"`,c?`<u>${c}대</u>`:'')}).join('');
  if(shopTab===1)rows=Object.keys(S.UPN).map(k=>{const[n,d,i]=S.UPN[k],l=s.up[k]||0,c=S.BAL.up[k][l];return row(i,n,d,c??null,`data-up="${k}"`,`<span class="lv">${[0,1,2].map(j=>`<i class="${j<l?'on':''}"></i>`).join('')}</span>`,c==null?'다 올림':'')}).join('');
  if(shopTab===2){rows=[1,2,3].map(n=>{const z=S.BAL.size[n],own=s.lv>=n;return row('size'+n,`${z[0]}×${z[1]}칸 가게`,`창구 ${z[2].length}개 · 손님 ${Math.round((1/z[4]-1)*100)}% 더`,z[3],'data-ex="1"','',own?'넓힘':s.lv<n-1?'앞 단계부터':'')}).join('');
    if(s.lv)rows+=`<div class="crowd"><b>받을 손님 수</b><div>${[...Array(s.lv+1).keys()].map(n=>`<button class="btn s ${n===s.dm?'y on2':'w'}" data-cr="${n}">${['보통','많이','아주 많이','꽉 차게'][n]}</button>`).join('')}</div></div>`}
  if(shopTab===4){const cs=Object.keys(s.cards).filter(c=>s.cards[c]>0&&S.CARDS[c]);rows=cs.length?cs.map(c=>{const d=S.CARDS[c],a=dropA===c;return`<div class="it2"><img alt="" src="${IC[d.g]}"><div><b>${d.t}${s.cards[c]>1?`<u>${s.cards[c]}장</u>`:''}</b><small>${a&&d.st?'메뉴와 기구도 같이 빠짐'+(n=>n?` · 냉동 ${n}개 +${won(n*300)}원`:'')(Object.values(s.tiles).filter(q=>q.t==='freezer').reduce((n,q)=>n+q.c.filter(f=>'fish:'+f===d.menu).length,0)):d.d}</small></div><button class="btn s ${a?'':'w'}" data-cd="${c}">${a?'정말 버리기':'버리기'}</button></div>`}).join(''):'<div class="none">아직 뽑은 카드가 없어요</div>'}
  const old=$('#ui .shopb .list'),keep=old&&+old.dataset.t===shopTab?old.scrollTop:0;
  const n=el(`<div class="mid board shopb"><div class="sh"><h2>상점</h2><span class="mny">${won(M)}원</span></div><div class="stabs">${STAB.map((t,i)=>`<button class="${i===shopTab?'on':''}" data-t="${i}"><img alt="" src="${IC[t[1]]}">${t[0]}</button>`).join('')}</div><div class="list" data-t="${shopTab}">${rows}</div><div class="row"><button class="btn w s" id="n">닫기</button></div></div>`);ui([el('<div class="dimbg"></div>'),n]);n.querySelector('.list').scrollTop=keep;
  const pv=pvK&&n.querySelector(`[data-pv="${pvK}"]`);if(pv){const b=pv.querySelector('.btn'),nm=pv.querySelector('b').firstChild.textContent,w=el(`<div class="mid board pvw"><h2>${nm}</h2><div class="scr"><img alt="" src="${IC[pvK]}"><video muted loop autoplay playsinline src="v/${pvK}.mp4"></video></div><p>${pv.querySelector('small').textContent}</p><div class="row"><button class="btn w s" id="pn">뒤로</button></div></div>`);const vd=w.querySelector('video');vd.muted=true;vd.addEventListener('playing',()=>vd.classList.add('on'));vd.play().catch(()=>{});
    if(b){const q=b.cloneNode(true);q.classList.remove('s');q.textContent=q.textContent+'원에 사기';w.querySelector('.row').append(q)}$('#ui').append(el('<div class="dimbg"></div>'),w);on(w,'#pn',()=>{pvK=null;menuKey=''});on(w,'[data-buy]',b=>{pvK=null;cmd({k:'buy',t:b.dataset.buy})});on(w,'[data-up]',b=>cmd({k:'upg',t:b.dataset.up}));on(w,'[data-ex]',()=>{pvK=null;shopTab=null;cmd({k:'expand'});menuKey=''})}
  n.querySelectorAll('[data-pv]').forEach(q=>q.addEventListener('click',e=>{if(e.target.closest('.btn'))return;click();pvK=q.dataset.pv;menuKey=''}));
  on(n,'[data-cd]',b=>{const c=b.dataset.cd;if(dropA===c){dropA=null;cmd({k:'cdrop',c})}else dropA=c;menuKey=''});on(n,'[data-t]:not(.list)',b=>{dropA=null;pvK=null;shopTab=+b.dataset.t;menuKey=''});on(n,'[data-buy]',b=>cmd({k:'buy',t:b.dataset.buy}));on(n,'[data-up]',b=>cmd({k:'upg',t:b.dataset.up}));on(n,'[data-ex]',b=>{if(!b.closest('.no'))shopTab=null;cmd({k:'expand'});menuKey=''});on(n,'[data-cr]',b=>cmd({k:'crowd',n:+b.dataset.cr}));on(n,'#n',()=>{dropA=null;pvK=null;shopTab=null;menuKey=''})}
// ── 준비·카드·정산 창
function menus(){if(!st||st.demo||mode!=='play'||['out','help'].includes(menuKey))return;const s=st,k=s.phase==='prep'?['prep',s.day,s.money,JSON.stringify(s.ready),Object.keys(s.players).length,s.lv,s.dm,JSON.stringify(s.cards),JSON.stringify(s.up),shopTab,pvK,s.hard,(s.players[id]?.lift||{}).t,(s.players[id]?.lift||{}).fx,fxN(s)].join():s.phase==='pick'?'pick'+s.day+s.pick:s.phase==='result'?'res'+s.day+s.rev:'open';if(k===menuKey)return;const was=menuKey;menuKey=k;AU.bgm(s.phase==='open'?s.cards.radio?'c':'b':'a');
  if(s.phase!==lastPhase){if(s.phase==='result'&&s.coin){me.coin+=s.coin;LS.s('coin',me.coin)}lastPhase=s.phase}
  $('#pad').hidden=s.phase==='pick'||s.phase==='result';$('#tools').hidden=false;
  if(s.phase==='open'){coached=coached&&s.day<=2;return ui()}
  if(s.phase==='prep'){const two=Object.keys(s.players).length>1,cfg=S.dayCfg(s),nx=SHOP[1];
    const R=s.rec||{},lf=s.players[id]&&s.players[id].lift;const sh=shopTab!=null&&!lf;$('#pad').hidden=$('#tools').hidden=sh;if(sh)return shopUI(s);shopTab=null;
    const top=el(`<div class="ptop paper"><b>${s.day}일째 준비</b><br><span>손님 약 ${S.estCust(s)}명 · 한 번에 ${cfg.size}개까지${s.day>=3?' · 몰려오는 때 2번':''}</span><br>${s.ms?`<span>미션 <i>${S.msText(s.ms)}</i> · +${won(s.ms.r)}원</span><br>`:''}<span>가진 돈 <i>${won(s.money)}원</i></span>${R.rev?`<br><span>최고 매출 <i>${won(R.rev)}원</i> · 손님 <i>${R.served}명</i> · 콤보 <i>${R.combo}</i></span>`:''}</div>`);
    const gd=el(lf?`<div class="goods L"><button class="gd sl" id="sell"><img alt="" src="${IC[lf.t]||IC.counter}">${S.sellOK(s,lf)?'되팔기<br><em>'+won(S.sellOK(s,lf))+'</em>':'치우기'}</button></div>`:`<div class="goods L"><button class="gd big1" id="shop"><img alt="" src="${IC.pourer}">상점</button>${Object.keys(s.cards).length?`<button class="gd cdb" id="cds"><img alt="" src="${IC.heart}">내 카드</button>`:''}</div>`);
    const gr=el(`<div class="goods"><button class="gd" id="dr"><img alt="" src="${IC.me}">꾸미기</button><button class="gd ${s.hard?'hd':''}" id="hm"><img alt="" src="${IC.fire}">${s.hard?'하드':'보통'}</button>${net&&!two?`<button class="gd" id="iv"><img alt="" src="${IC.heart}">초대하기</button>`:''}${!net?`<button class="gd" id="mp"><img alt="" src="${IC.fish}">가게 목록</button>`:''}</div>`);
    const rd=el(`<div class="rdy"><small>${two?(s.ready.h||s.ready.g?(s.ready[id]?'상대를 기다리는 중':'상대는 준비됐어요'):'둘 다 누르면 시작'):net?'가게 번호 '+esc(net.code):''}</small><button class="btn ${s.ready[id]?'on2 w':'g'}">${s.ready[id]?'준비 취소':'장사 시작'}</button></div>`);
    ui([top,gd,gr,rd]);on(gd,'#shop',()=>{shopTab=0;menuKey=''});on(gd,'#cds',()=>{shopTab=4;menuKey=''});on(gd,'#sell',()=>cmd({k:'sell'}));on(gr,'#dr',()=>dress(()=>{W.setView('play');$('#pad').hidden=$('#tools').hidden=false;mode='play';menuKey='';ui();const p=st&&st.players[id];if(p){p.look=me.look;p.name=me.name||p.name}if(net&&id==='g')net.hello();pubNow=1}));on(gr,'#iv',invite);on(gr,'#hm',()=>{cmd({k:'hard',v:s.hard?0:1});toast(s.hard?'보통: 서로 안 부딪힘':'하드: 서로 부딪힘 · 매출 +30%')});on(gr,'#mp',()=>{stopGame();map()});on(rd,'.btn',()=>cmd({k:'ready'}));return}
  if(s.phase==='pick'){const n=el(`<div class="mid board"><h2>가게에 더할 것 하나</h2><div class="cards">${s.pick.map(c=>{const d=S.CARDS[c];return`<button class="card" data-c="${c}"><img alt="" src="${IC[d.g]}"><b>${d.t}</b><small>${d.d}</small></button>`}).join('')}</div><div class="row"><button class="btn w s" id="sk">안 뽑고 넘어가기</button></div></div>`);ui(n);AU.k('bag',.8);on(n,'#sk',()=>cmd({k:'pick',c:null}));on(n,'.card',b=>cmd({k:'pick',c:b.dataset.c}));return}
  if(s.phase==='result'){const w=s.stat||{},tip=w.burnt>=4?`붕어빵 ${w.burnt}개를 태웠어요. 한 명은 불판 앞을 맡아 보세요`:s.lost>=2?'손님을 기다리게 했어요. 미리 구워 두면 빨라요':w.wrong>=3?'주문과 다른 봉투가 많았어요. 주문표를 먼저 보세요':s.team<2&&Object.keys(s.players).length>1?'서로 건네주면 팁이 늘어요':s.stars>=3?'빈틈없는 하루였어요':'틀이 쉬지 않게 계속 채워 보세요';
    const rows=[['받은 손님',s.served,'명'],['음식값',s.rev-s.tips-(s.sale||0),'원'],['팁',s.tips,'원'],...(Object.keys(s.players).length>1?[['둘이 만든 주문',s.team,'번']]:[]),['최고 콤보',s.bestCombo,'번'],...(s.kept?[['냉동 보관',s.kept,'개']]:[]),...(s.sale?[['남은 붕어빵 떨이',s.sale,'원']]:[]),...(s.ms&&s.ms.ok?[['미션 · '+S.msText(s.ms),s.ms.r,'원']]:[])],nb=s.nb||[],bn={'받은 손님':'served','최고 콤보':'combo'};
    const n=el(`<div class="mid"><div class="paper rcp"><h3>${s.day+'일째 장사 끝'}</h3>${rows.map(r=>`<div class="ln"><span>${r[0]}${nb.includes(bn[r[0]])?'<b class="nb">최고 기록</b>':''}</span><span><span data-n="${r[1]}">0</span>${r[2]}</span></div>`).join('')}<div class="ln t"><span>오늘 번 돈${nb.includes('rev')?'<b class="nb">최고 기록</b>':''}</span><span><span data-n="${s.rev}">0</span>원</span></div><div class="stars">${[1,2,3].map(()=>`<img alt="" src="${IC.fish}">`).join('')}</div>${s.ez>(s.ez0||0)?'<div class="kept">내일은 손님이 조금 천천히 와요</div>':''}<div class="tipbox">${tip}</div><div class="ln" style="justify-content:center;gap:6px;font-size:17px;margin-top:5px">꾸미기 코인 +${won(s.coin)}</div></div><div class="row"><button class="btn g" id="nx">다음 날</button></div></div>`);ui(n);
    const q=[...n.querySelectorAll('[data-n]')];q.forEach((e,i)=>roll(e,+e.dataset.n,260+i*240,i===q.length-1?900:420));setTimeout(()=>[...n.querySelectorAll('.stars img')].forEach((e,i)=>{if(i<s.stars)setTimeout(()=>{e.classList.add('on');AU.p('ding',1,1+i*.12)},i*330)}),260+q.length*240+800);on(n,'#nx',()=>cmd({k:'next'}))}}
function roll(e,to,dl,ms){const t0=performance.now()+dl;let lt=0;const f=t=>{const u=Math.max(0,Math.min(1,(t-t0)/ms)),q=1-Math.pow(1-u,3);e.textContent=won(to*q);if(u>0&&u<1&&t-lt>65){lt=t;AU.p('ui',.3,1+u*.3)}if(u<1&&e.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)}
async function invite(){const url=location.origin+location.pathname+'?r='+net.code;const n=el(`<div class="mid board"><h2>같이 할 사람 초대</h2><div class="paper"><div class="dim2">가게 번호</div><div class="code">${esc(net.code)}</div><div class="dim2">링크를 보내면 누르자마자 들어와요</div></div><div class="row"><button class="btn" id="sh">링크 보내기</button><button class="btn w" id="n">닫기</button></div></div>`);ui(n);menuKey='help';on(n,'#n',()=>{ui();menuKey=''});on(n,'#sh',async()=>{try{if(navigator.share)await navigator.share({title:'야식골목',text:'붕어빵 포장마차 같이 하자',url});else{await navigator.clipboard.writeText(url);toast('링크를 복사했어요')}}catch(e){}})}
// ── 꾸미기
const TABS=[['머리','hair',M.HAIR,'hc','머리색',M.HAIRC],['옷','out',M.OUTFIT,'oc','옷 색',M.CLOTHC],['모자','hat',M.HAT,'tc','모자 색',M.CLOTHC],['얼굴','face',M.FACE,'skin','피부색',M.SKIN],['소품','ex',M.EXTRA,'ap','앞치마',M.CLOTHC]];
const thumb={};
function dress(back){mode='dress';$('#hud').hidden=$('#pad').hidden=$('#tools').hidden=$('#coach').hidden=true;W.setView('dress');let tab=0,try_={...me.look};
  if(!W.mir){W.mir=new M.Chef(try_);W.S.add(W.mir.root);W.mirPl=new M.Mk().cyl('#8f5328',.6,.66,.12,0,.02,0,{seg:40}).cyl('#ef5a2c',.6,.6,.04,0,.08,0,{seg:40}).cyl('#fff3df',.5,.5,.046,0,.08,0,{seg:40}).mesh();W.S.add(W.mirPl)}
  W.mir.root.visible=W.mirPl.visible=true;W.mir.set(try_);W.mir.root.position.y=.03;
  const top=el(`<div class="dtop"><div><button class="btn w s" id="ok">다 됐어요</button><br><input class="nmi" maxlength="6" placeholder="이름" value="${esc(me.name)}" aria-label="이름"></div><div class="coin"><img alt="" src="${IC.coin}"><span></span></div></div>`),box=el('<div class="dress board"></div>');ui([top,box]);
  const cost=()=>TABS.reduce((a,t)=>{const o=t[2].find(o=>o[0]===try_[t[1]]);return a+(o[2]&&!me.own[t[1]+o[0]]?o[2]:0)},0);
  const draw=()=>{const[nm,k,L,ck,cn,C]=TABS[tab];top.querySelector('.coin span').textContent=won(me.coin);const c=cost();box.innerHTML=`<div class="tabs">${TABS.map((t,i)=>`<button class="${i===tab?'on':''}" data-i="${i}">${t[0]}</button>`).join('')}</div><div class="grid">${L.map(o=>{const key=k+o[0];if(!thumb[key]){const c=new M.Chef({...M.defLook(k==='hair'?1:0),hat:'none',ap:k==='ex'?-1:8,...(k==='hair'?{hc:2}:{}),[k]:o[0]});c.anim(.01,0,0,0);thumb[key]=k==='out'?W.icon(c.root,80,{from:[.5,1.05,2.6],at:[0,.42,0]}):W.icon(c.root,84,{from:[.6,1.25,k==='hair'||k==='hat'?2.95:2.6],at:[0,k==='hat'?.95:.84,0]})}return`<button class="it ${try_[k]===o[0]?'on':''}" data-v="${o[0]}"><img alt="" src="${thumb[key]}">${o[1]}${o[2]&&!me.own[k+o[0]]?`<em>${won(o[2])}</em>`:''}</button>`}).join('')}</div><div class="sw"><span>${cn}</span>${ck==='ap'?`<button class="nn ${try_.ap<0?'on':''}" data-c="-1" aria-label="앞치마 없음"></button>`:''}${C.map((x,i)=>`<button style="background:${x}" class="${try_[ck]===i?'on':''}" data-c="${i}" aria-label="${cn} ${i+1}"></button>`).join('')}</div>${c?`<button class="btn y" id="by">${won(c)} 코인으로 사기</button>`:''}`;
    on(box,'[data-i]',b=>{tab=+b.dataset.i;draw()});on(box,'.it',b=>{const sc=box.querySelector('.grid').scrollTop;try_[k]=b.dataset.v;W.mir.set(try_);W.mir.setMood('happy');W.mjump=.5;AU.p('el_pop',.6);keep();draw();box.querySelector('.grid').scrollTop=sc});on(box,'[data-c]',b=>{try_[ck]=+b.dataset.c;W.mir.set(try_);keep();draw()});
    on(box,'#by',()=>{const c=cost();if(me.coin<c)return toast('코인이 '+won(c-me.coin)+' 모자라요. 장사하면 쌓여요');me.coin-=c;for(const t of TABS){const o=t[2].find(o=>o[0]===try_[t[1]]);if(o[2])me.own[t[1]+o[0]]=1}LS.s('coin',me.coin);LS.s('own',me.own);AU.k('cash');AU.p('el_spark1',.7,1,.15);keep();draw()})};
  const keep=()=>{const o={...me.look};for(const t of TABS){const q=t[2].find(o=>o[0]===try_[t[1]]);if(!q[2]||me.own[t[1]+q[0]])o[t[1]]=try_[t[1]];o[t[3]]=try_[t[3]]}me.look=o;LS.s('look',o)};
  draw();on(top,'#ok',()=>{me.name=top.querySelector('input').value.trim().slice(0,6);LS.s('name',me.name);keep();IC.me=meIcon();W.mir.root.visible=W.mirPl.visible=false;back()})}
const meIcon=()=>{const c=new M.Chef(me.look);c.anim(.01,0,0,0);return W.icon(c.root,72,{from:[.6,1.3,2.9],at:[0,.82,0]})};
// ── 한 프레임
let bmpT=0;const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
let savT=0,last=0,acc=0,inT=0,inStr='';
function frame(t){requestAnimationFrame(frame);const rd=(t-last)/1000||.016,dt=Math.min(.1,rd);last=t;W.perf(rd);tick(dt)}
function tick(dt){const s=st,playing=mode==='play'&&s&&!s.demo;let tk=null,g=null;
  if(playing&&pos){const move=(s.phase==='open'||s.phase==='prep')&&!['out','help'].includes(menuKey);const jm=joy.mv>=9||joy.id==null;let mx=(jm?joy.x:0)+(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),my=joy.y+(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
    if(l>.15)auto=null;
    if(id==='h'&&s.players.h!==pos)pos=s.players.h;
    if(auto&&move){auto.t+=dt;const w=auto.p[0];if(w){const dx=w[0]-pos.x,dy=w[1]-pos.y,d=Math.hypot(dx,dy);if(d<.1)auto.p.shift();else{const q=Math.min(1,d*5);mx=dx/d*q;my=dy/d*q}}
      if(!auto.p.length){if(auto.k){const[x,y]=auto.k.split(',').map(Number),dx=x+.5-pos.x,dy=y+.5-pos.y,d=Math.hypot(dx,dy);pos.dx=dx/d;pos.dy=dy/d;cmd({k:'grab',tk:auto.k,x:+pos.x.toFixed(3),y:+pos.y.toFixed(3),dx:+pos.dx.toFixed(2),dy:+pos.dy.toFixed(2)})}else if(auto.fl)cmd({k:'grab',tk:null,x:+pos.x.toFixed(3),y:+pos.y.toFixed(3),dx:+pos.dx.toFixed(2),dy:+pos.dy.toFixed(2)});auto=null;mx=my=0}else if(auto.t>4)auto=null}
    {const q=1-Math.pow(1e-9,dt);vx+=(mx-vx)*q;vy+=(my-vy)*q;if(!mx&&!my&&Math.hypot(vx,vy)<.2)vx=vy=0;mx=vx;my=vy}
    const ox=pos.x,oy=pos.y;
    if(move)S.move(s,pos,mx,my,dt,id);else pos.mv=0;stepD+=Math.hypot(pos.x-ox,pos.y-oy);if(stepD>.72){stepD=0;AU.p('step_'+(1+Math.floor(Math.random()*3)),2.1,.92+Math.random()*.16)}const lift=s.phase==='prep'&&s.players[id]?.lift;tk=move?S.aim({...s,players:{...s.players,[id]:{...s.players[id],x:pos.x,y:pos.y,dx:pos.dx,dy:pos.dy}}},pos,!!lift,id):null;if(tk&&s.phase==='prep'&&!lift&&s.tiles[tk]?.fix)tk=null;
    const a=(act||keys.KeyE||keys.KeyK||keys.ShiftLeft||keys.ShiftRight||performance.now()<actT)?1:0;pos.act=a;pos.tk=tk;
    if(grabQ){grabQ=0;if(move)cmd({k:'grab',tk,x:+pos.x.toFixed(3),y:+pos.y.toFixed(3),dx:+pos.dx.toFixed(2),dy:+pos.dy.toFixed(2)})}
    if(dropQ){dropQ=0;if(move){if(s.phase==='prep')cmd({k:'rot',tk});else cmd({k:'drop',x:+pos.x.toFixed(3),y:+pos.y.toFixed(3),dx:+pos.dx.toFixed(2),dy:+pos.dy.toFixed(2)})}}
    const saved=s.players[id],vw={...s,players:{...s.players,[id]:{...saved,x:pos.x,y:pos.y,dx:pos.dx,dy:pos.dy}}},h=S.hint(vw,id,tk),hd=saved&&(saved.hold||saved.lift),bg=$('#bGrab'),ba=$('#bAct');
    const lb=h.g||(hd?'놓기':s.phase==='open'&&S.floorNear(s,pos)>=0?'줍기':'');setK(bg,'t',lb||(s.phase==='prep'?'들기':'잡기'),v=>bg.firstChild.textContent=v);bg.classList.toggle('dim',!lb);bg.classList.toggle('go',!!h.a);const rb=s.phase==='prep'&&(S.ROT[(lift||{}).t]||(!lift&&S.ROT[s.tiles[tk]?.t]));setK(ba,'t','돌리기',v=>ba.firstChild.textContent=v);ba.hidden=!rb;$('#bLove').hidden=Object.keys(s.players).length<2;
    if(coached&&s.phase==='open')g=S.guide({...s,players:{...s.players,[id]:{...saved,x:pos.x,y:pos.y}}},id);const co=$('#coach');co.hidden=!g;if(g)setK(co,'t',g.t,v=>co.textContent=v);
    AU.tempo(s.phase==='open'&&s.time>S.BAL.dayLen-25&&s.time<S.BAL.dayLen?1.07:1);if(pos.bmp){pos.bmp=0;if(performance.now()-bmpT>450){bmpT=performance.now();AU.p('put_1',.9,.7);vib(14);W.puff(wx(pos.x+pos.dx*.3),.5,wz(pos.y+pos.dy*.3),{op:.5,l:.4})}}
    if(id==='h'){acc+=dt;while(acc>=1/30){acc-=1/30;const ph=s.phase;S.step(s,1/30);if(ph!==s.phase)persist()}if(s.phase==='open'&&(savT+=dt)>12){savT=0;persist()}
      if(net){snapT+=dt;if(snapT>.1||pubNow){snapT=0;pubNow=0;const j=JSON.stringify(s,(k,v)=>typeof v==='number'&&!Number.isInteger(v)?Math.round(v*1000)/1000:k==='tg0'||k==='seed'?undefined:v);if(j!==pubStr){pubStr=j;net.send('st',j)}}}}
    else if(net){inT+=dt;if(inT>.075){inT=0;const q=[pos.x.toFixed(2),pos.y.toFixed(2),pos.dx.toFixed(2),pos.dy.toFixed(2),pos.mv.toFixed(1),a,tk||''].join('|');if(q!==inStr){inStr=q;net.send('in',q)}}
      if(performance.now()-lastSnap>9000&&s.phase==='open'){lastSnap=performance.now();toast('상대 화면이 꺼져 있어요')}}
    const n=Object.values(s.tiles).filter(a=>a.t==='mold'&&['a','b','flip','done'].includes(a.st)).length;if(AU.siz)AU.siz.gain.value+=((s.phase==='open'?Math.min(.8,n*.4):0)-AU.siz.gain.value)*.08}
  if(mode==='play'||(s&&s.demo))events();
  if(mode==='dress'&&W.mir){W.mirT=(W.mirT||0)+dt;W.mjump=Math.max(0,(W.mjump||0)-dt);W.mir.root.position.y=.1+Math.abs(Math.sin(W.mjump*Math.PI*2))*.14;W.mir.root.rotation.y=Math.sin(W.mirT*.7)*.45;W.mir.anim(dt,0,0,W.mjump>0?4:0);if(!W.mjump)W.mir.setMood('')}
  W.sync(s,playing?id:null,playing?pos:null,dt,tk,g?.k);overlay(dt);if(playing)menus()}
// ── 시작
(async()=>{try{await Promise.all([M.loadKit('a/'),document.fonts.load('40px Jua')]);if(!me.look){me.look=M.defLook(URLC?1:0);LS.s('look',me.look)}
  W=new World($('#cv'));W.redrawSign();W.resize();addEventListener('resize',()=>W.resize());
  for(const k of['fish:bean','fish:custard','fish:sweet','fish:pz','sweet','pz','bonus','crisp','cat','radio','snow','oden','bag','batter','bean','custard','mold','counter','coin','heart','shoe','fire','pan','jar','stool','warmer','flipper','picker','belt','pourer','filler','packer','size1','size2','size3','freezer','robo'])IC[k]=W.icon(M.iconModel(k),k==='mold'?100:84,k.startsWith('fish')?{dir:[.1,1.6,1]}:{});IC.fish=IC['fish:bean'];IC.tang=W.icon(M.iconModel('tang'));IC.cafe=W.icon(M.iconModel('cafe'));IC.burger=W.icon(M.iconModel('burger'));IC.pizza=W.icon(M.iconModel('pizza'));IC.me=meIcon();
  $('#bLove').innerHTML=`<img alt="하트 보내기" src="${IC.heart}">`;$('#bSnd').textContent='소리';
  if(URLC&&/^\d{4}$/.test(URLC)){me.code=URLC;LS.s('code',URLC)}title();requestAnimationFrame(frame);$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),450);window.__yasikLeave=async()=>{const n=net;stopGame();net=null;if(n)await n.leave()};window.__g={get st(){return st},get pos(){return pos},S,W,M,tick,run,me,get net(){return net},get mode(){return mode}}}
  catch(e){console.error(e);$('#load p').textContent='화면을 여는 데 실패했어요. 새로고침해 주세요'}})();
addEventListener('pagehide',()=>{if(id==='h')persist()});document.addEventListener('contextmenu',e=>e.preventDefault());
