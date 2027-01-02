// 식구: 집에 같이 사는 사람들이 배고프면 먹고 졸리면 자며 알아서 삶
// 숫자와 말은 맨 위 표에만. 저장은 alley.home.fam=[{k 열쇠, n 이름, v 생김새, r 담당}] 하나. 돈은 안 건드림
import * as M from './models.js';
// ── 표
export const LIFE={
  max:{one:0,villa:1,apt:2,house:3,manor:6,world:10}, // 같이 살 수 있는 사람 수
  start:{house:1,manor:3,world:5}, // 마당 있는 집에 처음 들어갈 때 저절로 같이 사는 수
  dec:{eat:.30,sleep:.20,wash:.22,fun:.50,talk:.42,wc:.34}, // 1초에 줄어드는 마음(가득 100)
  low:55,sad:25, // 이보다 낮으면 채우러 감, 이보다 낮으면 머리 위 그림
  rest:[1.5,4.5],icon:2.6,again:16,wish:45,wishAll:12, // 일 사이 쉬는 초, 그림이 떠 있는 초, 다시 뜨기까지, 바람을 말하는 사이(한 사람, 온 집)
  line:2.3,talk:34,play:30,join:30,off:[20,50],offUp:5, // 말 한마디 초, 이야기하면 차는 수다, 같이 노는 초, 놀고 나서 차는 재미, 다른 층에 있는 초, 거기서 1초에 차는 마음
};
export const NEED=[['eat','배부름','#ff9a4a'],['sleep','잠','#8f86e0'],['wash','씻기','#4fb4dc'],['fun','재미','#ffc02e'],['talk','수다','#ff7f9a'],['wc','화장실','#6fb061']];
// 하는 일: [어느 마음, 1초에 차는 만큼, 짧게, 길게(0 이면 저절로 끝남), 카드에 쓰는 말]
export const DO={
  eat:['eat',12,0,0,'냠냠 먹는 중'],cook:['eat',10,0,0,'맛있는 것 해 먹는 중'],sleep:['sleep',2.8,18,32,'낮잠 자는 중'],
  shower:['wash',8,8,12,'샤워하는 중'],bath:['wash',5.5,12,18,'거품 목욕하는 중'],wash:['wash',6,0,0,'손 씻는 중'],toilet:['wc',13,6,9,'화장실에 있는 중'],
  tv:['fun',0,0,0,'티비 켜는 중'],sit:['fun',2.6,13,24,'앉아서 쉬는 중'],game:['fun',4.5,11,20,'오락하는 중'],piano:['fun',4.5,11,20,'피아노 치는 중'],read:['fun',4,0,0,'책 읽는 중'],
  tube:['fun',4,16,28,'물에 둥둥 떠 있는 중'],slide:['fun',4,18,34,'물놀이하는 중'],jump:['fun',5,11,18,'방방 뛰는 중'],splash:['fun',4.5,11,20,'첨벙첨벙 노는 중'],sand:['fun',4.5,11,20,'모래놀이하는 중'],
  spin:['fun',3,0,0,'빨래 구경하는 중'],fish:['fun',4,0,0,'물고기 보는 중'],water:['fun',5,0,0,'물 주는 중'],pet:['fun',6,0,0,'동물 쓰다듬는 중'],mirror:['fun',3,0,0,'거울 보는 중'],gold:['fun',3,0,0,'붕어빵상 구경하는 중'],
};
const CHORE=['water','pet'],TWO=['sofa2','swing','bed2'],RIDE=['slide','tube','splash','jump','sand','sit'];
// 좋아하는 것: 하나씩 정해짐. [하는 일들, 카드에 쓰는 말]
export const LOVE=[[['piano'],'피아노'],[['slide','tube','splash'],'물놀이'],[['jump'],'방방'],[['game'],'오락기'],[['tv','sit'],'티비 보기'],[['read'],'책 읽기'],[['eat','cook'],'맛있는 것'],[['sleep'],'낮잠'],[['bath','shower'],'따뜻한 물'],[['water'],'화분 돌보기'],[['pet'],'동물'],[['talk'],'수다']];
const GOW={eat:'먹으러 가는 중',sleep:'자러 가는 중',wash:'씻으러 가는 중',fun:'놀러 가는 중',talk:'이야기하러 가는 중',wc:'화장실 가는 중'};
// 직원이 모자라면 들어오는 골목 친구 [이름, 생김새번호, 담당]
export const PALS=[['보리',23,'serve'],['호두',41,'cook'],['찰떡',58,'serve'],['감자',77,'side'],['달래',92,'serve'],['모카',113,'cook'],['밤톨',131,'clean'],['하루',150,'serve'],['콩떡',166,'side'],['나무',189,'serve']];
const SAY={
  low:{eat:['배고프다','배에서 꼬르륵 소리가 나요'],sleep:['하암, 졸려','눈이 감긴다'],wash:['씻고 싶다','머리 감을 때가 됐네'],fun:['심심해','뭐 재밌는 거 없나'],talk:['누구랑 얘기하고 싶다','다들 뭐 하지?'],wc:['화장실, 화장실!','잠깐 급한 일이!']},
  wish:{eat:['냉장고가 있으면 좋겠다','집에 싱크대가 있으면 좋겠다'],sleep:['침대가 있으면 좋겠다','푹신한 데 눕고 싶다'],wash:['샤워기가 있으면 좋겠다','욕조가 있으면 좋겠다'],fun:['재밌는 게 하나 있으면 좋겠다','소파에 앉아 티비 보고 싶다'],talk:['이야기할 사람이 있으면 좋겠다'],wc:['변기가 있으면 좋겠다','집에 화장실이 있으면 좋겠다']},
  idle:['집이 참 좋다','오늘 날씨 좋네','흥얼흥얼','여기 살길 잘했어','청소를 좀 할까','음, 뭐 하지?'],
  zz:['음냐, 5분만 더','쿨쿨… 붕어빵…'],use:['다 썼어요. 쓰세요!','먼저 쓰세요!'],play:['좋아요, 같이 놀아요!','뭐 하고 놀까요?'],end:['아, 재밌었다!','또 같이 놀아요'],live:['정말요? 잘 부탁해요!','와, 오늘부터 여기 살아요!'],out:['그동안 고마웠어요. 또 놀러 올게요!'],wc:['앗, 잠깐만요!'],
};
// 이야기: 번갈아 한마디씩
const TALK=[['오늘 저녁 뭐 먹지?','떡볶이 어때요?','좋다! 어묵도 넣자'],['이 집 정말 넓지 않아?','어제 길 잃을 뻔했어','하하, 나도!'],['아까 그 노래 뭐였지?','흥얼흥얼, 이거?','맞아, 그거!'],['요즘 잘 자?','베개가 아주 푹신해','나도 일찍 자야겠다'],['내일은 뭐 할까?','마당에서 놀자','좋아, 약속!'],['붕어빵은 어디부터 먹어?','난 꼬리부터','난 머리부터!'],['나 좀 도와줄래?','물론이지','역시 네가 최고야']];
const TOME=[['사장님, 집이 참 좋아요','그렇지? 편히 지내','네, 헤헤'],['오늘 장사 어땠어요?','아주 잘됐어','역시 사장님!'],['같이 놀아요, 사장님','좋지, 뭐 할까?','아무거나 다 좋아요'],['야식 생각 안 나세요?','방금 나 버렸다','하하, 저도요']];
const HI=[['안녕! 잘 지내?','네! 요즘 정말 즐거워요','다행이다'],['뭐 하고 있었어?','그냥 쉬고 있었어요','푹 쉬어'],['오늘 기분 어때?','최고예요!','나도 그래'],['필요한 거 있어?','지금 딱 좋아요','언제든 말해']];
const IC={eat:'<path d="M3 11h18a9 9 0 0 1-6 8v2H9v-2a9 9 0 0 1-6-8z"/><path d="M8 8c-2-2 2-3 0-5M13 8c-2-2 2-3 0-5" fill="none" stroke="currentColor" stroke-width="2"/>',sleep:'<path d="M15 3a9.500 9.500 0 1 0 6 13A8 8 0 0 1 15 3z"/>',wash:'<path d="M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z"/>',fun:'<path d="M12 2l3 6.500 7 .8-5.200 4.700 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.8z"/>',talk:'<path d="M3 4h18v12H11l-5 5v-5H3z"/>',wc:'<path d="M5 2h5v8h10c0 5-2 7-5 8l1 4H8l1-5c-3-1-4-4-4-7z"/>'};
const svg=(k,c)=>`<svg viewBox="0 0 24 24" style="color:${c}" fill="currentColor">${IC[k]}</svg>`;
const CSS=`.hlf{position:absolute;z-index:2;width:min(316px,calc(100vw - 20px));font-family:Jua}.hlf>div{zoom:var(--z);background:#fffdf6;color:#20140f;border:3px solid #20140f;border-radius:16px;box-shadow:0 5px 0 #20140f;padding:8px 12px 12px;text-align:left}.hlf b{font:400 22px/1.1 'Bagel Fat One',Jua}.hlf b small{font:400 13px Jua;color:#8a5a3a;margin-left:7px}.hlf em{display:block;font-style:normal;color:#c8301c;font-size:15.500px;line-height:1.2;margin:2px 0 5px}
.hlf .lfn{display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;margin-bottom:9px}.hlf .lfn span{display:flex;align-items:center;gap:4px;font-size:13.500px;line-height:1}.hlf .lfn svg{width:15px;height:15px;flex:none}.hlf .lfn s{text-decoration:none;width:38px;flex:none;white-space:nowrap}.hlf .lfn i{flex:1;height:10px;border-radius:9px;background:#e4d9c4;overflow:hidden}.hlf .lfn u{display:block;height:100%;border-radius:9px;transition:width .3s}
.hlf .lfb{display:grid;grid-template-columns:1fr 1fr;gap:9px 8px}.hlf .lfb .btn{min-height:44px;font-size:16.500px;padding:4px 4px 9px;gap:5px;white-space:nowrap}.hlf .lfb svg{color:#fff6e2!important;stroke:#fff6e2!important}
.hlt{position:absolute;left:0;top:0;z-index:0;pointer-events:none!important;background:#fffdf6;border:2px solid #20140f;border-radius:50%;width:27px;height:27px;display:grid;place-items:center}.hlt svg{width:17px;height:17px}.hlt.w{width:auto;height:auto;border-radius:11px;background:#20140f;color:#ffe9ae;padding:3px 10px 5px;font-size:14px;display:flex;gap:4px;align-items:center;white-space:nowrap}.hlt.w svg{color:#fff6e2;stroke:#fff6e2}`;
const rnd=(a,b)=>a+Math.random()*(b-a),any=l=>l[Math.floor(Math.random()*l.length)],cl=v=>Math.max(0,Math.min(100,v)),far=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),hash=s=>{let a=7;for(const c of String(s))a=Math.imul(a,31)+c.charCodeAt(0)>>>0;return(a^a>>>13)>>>0};
export const loveOf=f=>LOVE[hash(f.k+'/'+f.v)%LOVE.length];
export const maxOf=k=>LIFE.max[k]??0;
// 처음 들어올 사람들: 직원 먼저, 모자라면 골목 친구(이름이 겹치지 않게)
export function firstFam(staff,n){const L=[],nm=new Set;for(const w of staff)if(L.length<n&&!L.some(f=>f.k===w.key)){L.push({k:w.key,n:w.name,v:w.v,r:w.role});nm.add(w.name)}for(const[a,v,r]of PALS)if(L.length<n&&!nm.has(a))L.push({k:'nb'+v,n:a,v,r});return L}
const full=(a=55,b=96)=>Object.fromEntries(NEED.map(q=>[q[0],rnd(a,b)]));
// ── 화면과 동작
export function makeLife(E,A){
  const{AU,el,toast}=E.c,FU=E.FU;if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
  let MEM=[],HH=null,t=0,card=null,hi=null,was=0,ed=0,wishT=0,seen=null,seenT=-9,D0=null;const bad=new Map,tag=new Map;
  const at=()=>typeof E.h.up==='string'?E.h.up:E.h.k,top=()=>maxOf(at()),fl=()=>E.h.up?1:0,list=()=>E.H&&E.H.fam?E.H.fam:[],shown=()=>MEM.slice(0,top()),ppl=()=>E.ppl.filter(p=>p.gs&&!p.bye),mem=p=>p.fam?MEM.find(m=>m.k===p.gs):null,there=()=>A.call('floorR',1-fl())||null;
  const br=p=>p.B||(p.B={s:null,w:rnd(.5,4),h:0,need:p.fam&&mem(p)?mem(p).need:full(),ic:rnd(0,8),ws:rnd(5,20),last:''}),cell=p=>[Math.floor(p.x),Math.floor(p.y)],say=(p,l)=>A.say(p,l),walking=p=>!!(p.P&&p.P.length);
  // 기억: 마음과 층은 저장 안 함. 집에 들어갈 때 저장과 맞춤
  function load(){if(HH!==E.H){MEM=[];HH=E.H}const H=E.H;const n=LIFE.start[at()]||0,had=H.fam?H.famT||0:0;if(n>had&&!(H.fam&&!H.famT)){const old=H.fam||[],add=firstFam(E.c.staff().filter(w=>!old.some(f=>f.k===w.key)),n+old.length).filter(f=>!old.some(o=>o.k===f.k||o.n===f.n)).slice(0,Math.max(0,n-old.length));H.fam=[...old,...add];H.famT=n;E.save()}MEM=list().map(f=>MEM.find(m=>m.k===f.k)||{...f,need:full(),up:0,o:rnd(...LIFE.off)})}
  const stairs=()=>E.R.it.find(i=>i.t==='stair'||i.t==='stairdn');
  // 걸어서 갈 수 있는 칸(잠깐 기억)
  function flood(p){const c=cell(p);if(seen&&t-seenT<.5&&seen.has(c+''))return seen;const S=new Set;E.path(c,q=>{S.add(q+'');return false});seenT=t;return seen=S}
  const edge=it=>{const[w,d]=E.dim(it),L=[];for(let i=0;i<w;i++)L.push([it.x+i,it.y-1],[it.x+i,it.y+d]);for(let i=0;i<d;i++)L.push([it.x-1,it.y+i],[it.x+w,it.y+i]);return L};
  function stand(m,c,by){const h=E.h,me=A.me()[0]||{x:1,y:h.h-1},S=flood(me),no=E.solid();let L=(c||[...S].map(q=>q.split(',').map(Number))).filter(q=>S.has(q+'')&&!no.has(q+'')&&(c||!E.ppl.some(p=>Math.hypot(p.x-q[0]-.5,p.y-q[1]-.5)<1.2)));if(by){const q=L.filter(q=>Math.hypot(me.x-q[0]-.5,me.y-q[1]-.5)<7);if(q.length)L=q}if(!L.length)L=[cell(me)];const q=any(L),p=E.mkP(M.staffLook(m.v,m.r),{gs:m.k,nm:m.n,x:q[0]+.5,y:q[1]+.5,r:rnd(-1,1),life:1e9,nt:1e9,fam:1,s2:1});E.add(p);br(p);if(c)p.B.w=.2;return p}
  const calm=p=>{p.nt=1e9;p.life=1e9};
  // ── 고르기
  const capOf=it=>A.capOf(it)||(TWO.includes(it.t)?2:1),users=(it,p)=>E.ppl.filter(q=>q!==p&&(q.u&&q.u.it===it||q.it===it&&walking(q)||q.B&&q.B.s&&q.B.s.it===it)).length;
  const ok=(it,p,S)=>!(bad.get(it)>t)&&users(it,p)<capOf(it)&&edge(it).some(c=>S.has(c+''));
  const has=(R,n)=>R.it.some(i=>{const d=DO[A.act(i)];return d&&d[0]===n}),tvOn=()=>[...E.items.values()].some(e=>A.act(e.i)==='tv'&&e.on);
  const seat=(p,S,tv)=>{const L=E.R.it.filter(i=>A.act(i)==='sit'&&i.t!=='swing'&&ok(i,p,S));const T=tv||E.R.it.find(i=>A.act(i)==='tv'&&E.items.get(i)?.on);const c=T?E.cen(T):[0,0];return L.sort((a,b)=>Math.hypot(E.cen(a)[0]-c[0],E.cen(a)[1]-c[1])-Math.hypot(E.cen(b)[0]-c[0],E.cen(b)[1]-c[1]))[0]};
  function find(p,f,S){const lv=p.fam?loveOf(mem(p))[0]:[],L=[];for(const i of E.R.it){const a=A.act(i),d=DO[a];if(!d||!f(a,d)||!ok(i,p,S))continue;if(a==='tv'&&(E.items.get(i)?.on||!seat(p,S,i)))continue;if(a==='spin'&&E.items.get(i)?.spin>0)continue;const c=E.cen(i),q=Math.hypot(c[0]+E.h.w/2-p.x,c[1]+E.h.h/2-p.y);L.push([i,(lv.includes(a)?4:1)*(p.B.last===i.t?.25:1)*(CHORE.includes(a)?.5:1)/(5+q)])}let s=L.reduce((a,b)=>a+b[1],0)*Math.random();for(const[i,w]of L)if((s-=w)<=0)return i;return L.length?L[L.length-1][0]:null}
  function head(p,it,x={}){if(p.u)E.leave(p);p.P=null;p.it=null;const tv=A.act(it)==='tv';E.go(p,0,0,it);if(!p.u&&!walking(p)&&!(tv&&E.items.get(it)?.on)&&x.k!=='up'){p.it=null;bad.set(it,t+30);return 0}p.B.s={k:'go',it,t:0,...x,on:p.B.up_||0};p.B.up_=0;return 1}
  const walk=(p,ok_)=>{const L=E.path(cell(p),ok_);if(!L)return 0;p.it=null;p.P=L.map(c=>[c[0]+.5,c[1]+.5]);return 1};
  // 옆에 설 칸: 벽에 안 막힌 네 칸
  function beside(o){const[x,y]=cell(o),S=E.solid(),W=E.R.wa||{},h=E.h,K=new Set;for(const[a,b,k]of[[x+1,y,`v,${x+1},${y}`],[x-1,y,`v,${x},${y}`],[x,y+1,`h,${x},${y+1}`],[x,y-1,`h,${x},${y}`]])if(a>=0&&b>=0&&a<h.w&&b<h.h&&!S.has(a+','+b)&&!(W[k]&&W[k]!=='l')&&!(h.y&&(a<h.y)!==(x<h.y)))K.add(a+','+b);return K}
  const near=(p,o)=>{const K=beside(o),y=cell(o)[1],Z=new Set([...K].filter(c=>+c.split(',')[1]===y));return Z.size&&walk(p,c=>Z.has(c+''))||K.size&&walk(p,c=>K.has(c+''))||0};
  const free=q=>{const s=q.B&&q.B.s;return!(q.B&&q.B.h>0)&&!(s&&['talk','follow','up'].includes(s.k))&&!(q.u&&['sleep','toilet','shower'].includes(q.u.a))&&!q.bye};
  function chat(p){const me=Math.random()<.3?A.me().filter(q=>!(q.u&&['sleep','toilet','shower'].includes(q.u.a))):[],L=me.length?me:ppl().filter(q=>q!==p&&free(q)),o=any(L.length?L:A.me());if(!o)return 0;const S=flood(p);if(![...beside(o)].some(c=>S.has(c))||!near(p,o))return 0;p.B.s={k:'talk',o,ph:0,t:0,try:0,L:any(o.me!=null?TOME:TALK)};return 1}
  // 지금 제일 모자란 것부터. 없으면 좋아하는 것이나 어슬렁
  function think(p,m){const B=p.B,S=flood(p),N=m.need,lv=loveOf(m),low=NEED.map(q=>q[0]).filter(k=>N[k]<LIFE.low).sort((a,b)=>N[a]-N[b]);B.w=rnd(...LIFE.rest);if(E.solid().has(cell(p)+''))return unstuck(p);
    for(const n of low){if(n==='talk'){if(chat(p))return;continue}if(n==='fun'&&act1(p,m,S))return;if(n!=='fun'){const i=find(p,(a,d)=>d[0]===n,S);if(i&&head(p,i)){if(N[n]<LIFE.sad&&Math.random()<.5)say(p,SAY.low[n]);return}}
      if(!has(E.R,n)){const O=there();if(O&&has(O,n)&&climb(p))return;if((!O||!has(O,n))&&B.ws<0&&wishT<0){B.ws=LIFE.wish*rnd(.8,1.4);wishT=LIFE.wishAll;say(p,SAY.wish[n]);B.ic=Math.min(B.ic,0)}}}
    const r=Math.random();if(r<.45){if(lv[0][0]==='talk'){if(chat(p))return}else{const i=find(p,a=>lv[0].includes(a)&&!(a==='sleep'&&N.sleep>85),S);if(i&&head(p,i))return}}
    if(r<.60){const i=find(p,a=>CHORE.includes(a),S);if(i&&head(p,i))return}if(r<.75&&N.fun<85&&act1(p,m,S))return;if(r<.82&&N.talk<85&&chat(p))return;
    const me=any(A.me()),by=me&&Math.random()<.4,o=by?me:p,L=[...S].filter(c=>{const[x,y]=c.split(',').map(Number);return Math.hypot(x+.5-o.x,y+.5-o.y)<(by?3.5:8)&&!E.ppl.some(q=>q!==p&&Math.hypot(q.x-x-.5,q.y-y-.5)<1)});if(L.length){const c=any(L);walk(p,q=>q+''===c);if(Math.random()<.22)say(p,SAY.idle)}}
  function act1(p,m,S){if(tvOn()&&Math.random()<.4){const s=seat(p,S);if(s&&head(p,s,{tv:1}))return 1}const i=find(p,(a,d)=>d[0]==='fun'&&!CHORE.includes(a),S);return i?head(p,i):0}
  function climb(p){const i=stairs();return i&&!(bad.get(i)>t)&&edge(i).some(c=>flood(p).has(c+''))?head(p,i,{k:'up'}):0}
  function unstuck(p){const S=flood(A.me()[0]||p),no=E.solid();let b=null,bd=1e9;for(const c of S){if(no.has(c))continue;const[x,y]=c.split(',').map(Number),d=Math.hypot(x+.5-p.x,y+.5-p.y);if(d<bd){bd=d;b=[x+.5,y+.5]}}if(b)[p.x,p.y]=b}
  const gain=(N,a,dt,tv)=>{const d=DO[a];if(!d)return;N[d[0]]=cl(N[d[0]]+(d[1]+(tv?1.8:0)+LIFE.dec[d[0]])*dt);if(a==='sit')N.sleep=cl(N.sleep+.5*dt);if(a==='bath'||a==='pet')N.fun=cl(N.fun+dt*1.5)};
  const tidy=u=>{if(u&&u.m&&u.m.parent)u.m.removeFromParent()},heart=p=>{p.hp=2.2;for(let i=0;i<3;i++)E.puff((p.px??p.x-E.h.w/2)+rnd(-.3,.3),1.5,(p.pz??p.y-E.h.h/2)+rnd(-.1,.1),{c:'#ff8aa0',sz:.2,op:1,v:.6})};
  const face=(a,b,dt)=>{if(a.u||walking(a))return;let d=(Math.atan2((b.px??0)-(a.px??0),(b.pz??0)-(a.pz??0))-a.r)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;a.r+=d*Math.min(1,dt*9)};
  const hold=p=>{if(p.me!=null)return;const B=br(p);B.h=.5;if(!p.fam){p.nt=Math.max(p.nt,2);p.life=Math.max(p.life,6)}if(!p.u)p.P=null};
  // 이야기 한 걸음: a 가 b 에게. 끝나면 1
  function step(T_,a,b,dt){if(!E.ppl.includes(b)||b.bye)return 1;T_.t+=dt;const d=far(a,b);if(!T_.ph){if(T_.hi||d<2.6)hold(b);if(walking(a)){if(T_.t>40)return 1;return 0}if(d<1.65||a.u){if(!T_.hi&&b.B&&b.B.s&&['talk','follow'].includes(b.B.s.k))return 1;T_.ph=1;T_.i=0;T_.n=.15;return 0}if(T_.try++>4||T_.hi&&T_.try>2||!near(a,b))return 1;return 0}
    if(d>2.5)return 1;hold(b);face(a,b,dt);face(b,a,dt);if(b.u&&b.u.a==='sleep'){say(b,SAY.zz);heart(b);return 1}if((T_.n-=dt)>0)return 0;if(T_.i>=T_.L.length){for(const q of[a,b]){heart(q);if(q.B){q.B.need.talk=cl(q.B.need.talk+LIFE.talk);q.B.need.fun=cl(q.B.need.fun+6)}}return 1}(T_.i%2?a:b).sy=null;E.say(T_.i%2?b:a,T_.L[T_.i++]);T_.n=LIFE.line;return 0}
  // 같이 놀기: 나를 따라다니다 내가 타면 같이 탐
  function follow(p,s,dt){const o=s.o,u=o.u;if(!E.ppl.includes(o))return 1;const on=p.u&&u&&p.u.it===u.it;s.t-=dt*(on?.6:1);if(!p.fam){p.nt=Math.max(p.nt,3);p.life=Math.max(p.life,15)}if(on){gain(p.B.need,p.u.a,dt)}if(s.t<0&&(!p.u||calmEnd(p.u))){if(p.u)E.leave(p);p.P=null;say(p,SAY.end);heart(p);p.B.need.fun=cl(p.B.need.fun+LIFE.join);p.B.need.talk=cl(p.B.need.talk+20);if(!p.fam)p.nt=3;return 1}
    if(p.u&&!on&&calmEnd(p.u))E.leave(p);if(walking(p)&&far(p,o)>2.2){const[x,y]=p.P[0],d=Math.hypot(x-p.x,y-p.y);if(d>.06){const k=Math.min(1,dt*1.9/d);p.x+=(x-p.x)*k;p.y+=(y-p.y)*k}}
    if((s.n-=dt)>0||on||p.u)return 0;s.n=.35;if(u&&u.it&&RIDE.includes(A.act(u.it))&&users(u.it,p)<capOf(u.it)){if(p.it!==u.it||!walking(p)){p.P=null;E.go(p,0,0,u.it)}return 0}
    if(far(p,o)>1.7){const c=cell(o)+'';if(c!==s.c||!walking(p)){s.c=c;near(p,o)}}else if(!walking(p))face(p,o,.05);return 0}
  const calmEnd=u=>u.a==='slide'?u.s==='float':u.a==='jump'?!(u.y>.15):true;
  // ── 한 사람의 매 순간
  function brain(p,m,dt){const B=p.B,s=B.s,u=p.u;B.ws-=dt;
    if(s&&s.u&&s.u!==u)tidy(s.u);
    if(B.h>0){B.h-=dt;if(!u){if(s&&s.k!=='follow')B.s=null;return}}
    if(!s){if(u){if(!DO[u.a])return E.leave(p);const d=DO[u.a];B.s={k:'do',it:u.it,u,left:d[3]?rnd(d[2],d[3]):99}}else if(!walking(p)&&(B.w-=dt)<0)think(p,m);return}
    if(s.k==='go'){s.t+=dt;if(u){const d=DO[u.a]||[0,0,0,0];B.last=u.it.t;B.s={k:'do',it:u.it,u,tv:s.tv,left:d[3]?rnd(d[2],d[3]):99};return}if(walking(p)&&s.t<45)return;p.P=null;p.it=null;B.s=null;B.w=.8;if(A.act(s.it)==='tv'&&E.items.get(s.it)?.on){const q=seat(p,flood(p),s.it);B.last=s.it.t;if(q)head(p,q,{tv:s.it})}return}
    if(s.k==='do'){if(!u||u!==s.u){B.s=null;B.w=rnd(...LIFE.rest);return}const tv=s.tv&&tvOn();gain(m.need,u.a,dt,tv);s.left-=dt;const d=DO[u.a]||['fun'];if(m.need[d[0]]>=99.5&&d[3]&&s.left>2&&u.t>6)s.left=2;if(s.left<0&&calmEnd(u)){E.leave(p);B.s=null;B.w=rnd(...LIFE.rest);if(s.tv&&s.tv!==1&&!E.ppl.some(q=>q.u&&q.u.a==='sit')){const e=E.items.get(s.tv);if(e&&e.on)e.on=0}}return}
    if(s.k==='talk'){if(step(s,p,s.o,dt)){B.s=null;B.w=rnd(...LIFE.rest);m.need.talk=cl(m.need.talk+4)}return}
    if(s.k==='follow'){if(follow(p,s,dt)){B.s=null;B.w=rnd(1,3)}return}
    if(s.k==='up'){if(s.on){gone(p,m);return}if(!walking(p)){bad.set(s.it,t+30);B.s=null;B.w=2}}}
  function gone(p,m){const i=E.ppl.indexOf(p);if(i>=0)E.ppl.splice(i,1);E.S.remove(p.ch.root);p.bye=1;if(card&&card.p===p)shut();m.up=1-fl();m.o=rnd(...LIFE.off)}
  // 다른 층 식구: 어림셈으로 채우고 가끔 내려(올라)옴
  function away(m,dt){const O=there();if(!O||!stairs()){m.up=fl();return stand(m,stairs()?edge(stairs()):null)}let k='fun';for(const q of NEED)if(m.need[q[0]]<m.need[k])k=q[0];m.need[k]=cl(m.need[k]+LIFE.offUp*dt);if((m.o-=dt)<0){m.o=rnd(...LIFE.off);if(Math.random()<.65){m.up=fl();stand(m,edge(stairs()))}}}
  // ── 카드
  const job=p=>{const B=p.B||{},s=B.s,u=p.u;if(B.h>0&&!u||s&&s.k==='talk'&&s.ph)return'이야기하는 중';if(s&&s.k==='follow')return'같이 노는 중';if(u)return u.a==='sit'&&tvOn()?'티비 보는 중':(DO[u.a]||[])[4]||'쉬는 중';if(s&&s.k==='go')return GOW[(DO[A.act(s.it)]||['fun'])[0]];if(s&&s.k==='talk')return GOW.talk;if(s&&s.k==='up')return'계단으로 가는 중';return walking(p)?'집을 둘러보는 중':p.fam?'쉬는 중':'놀러 왔어요'};
  const shut=q=>{if(!card)return;card.n.remove();card=null;if(q)AU.p('ui',.5,.9)};
  function open(p,by){shut();br(p);AU.p('el_pop',.45,1.15);const g=E.c.gl,f=p.fam?mem(p):null,n=el(`<div class="hlf"><div><b></b><em></em><div class="lfn">${NEED.map(q=>`<span>${svg(q[0],q[2])}<s>${q[1]}</s><i><u style="background:${q[2]}"></u></i></span>`).join('')}</div><div class="lfb"><button class="btn s y" data-l="hi">${g('grab')}인사하기</button><button class="btn s g" data-l="play">${g('love')}<span></span></button><button class="btn s ${p.fam?'w':'y'}" data-l="live">${g('shop')}<span></span></button><button class="btn s w" data-l="x">${g('act')}닫기</button></div></div></div>`);
    n.querySelector('b').textContent=p.nm;if(f){const s=document.createElement('small');s.textContent='좋아하는 것: '+loveOf(f)[1];n.querySelector('b').append(s)}n.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>press(b.dataset.l));E.D.append(n);card={p,by,n,sure:0,ft:0};paint();place()}
  function paint(){const{p,n}=card,N=br(p).need,tx=(e,s)=>{if(e._t!==s)e.textContent=e._t=s};tx(n.querySelector('em'),job(p));n.querySelectorAll('.lfn u').forEach((u,i)=>{u.style.width=Math.max(4,N[NEED[i][0]])+'%'});const s=p.B.s;tx(n.querySelector('[data-l=play] span'),s&&s.k==='follow'?'그만 놀기':'같이 놀기');tx(n.querySelector('[data-l=live] span'),p.fam?(card.sure>0?'한 번 더 눌러요':'그만 살아요'):'같이 살아요');if(p.fam)n.querySelector('[data-l=live]').classList.toggle('w',!(card.sure>0))}
  // 눕힌 폰은 오른쪽 아래, 세운 폰은 왼쪽 아래 단추 줄 위
  function place(){const W=E.W().w,H=E.W().h,n=card.n,b=A.box(),st=n.style;if(W>H){st.right='max(10px,env(safe-area-inset-right))';st.left='auto';st.bottom='max(10px,env(safe-area-inset-bottom))'}else{const r=b&&[...b.querySelectorAll('.btn')].filter(x=>x.offsetParent).reduce((m,x)=>Math.min(m,x.getBoundingClientRect().top),H);st.left=Math.max(10,(W-n.offsetWidth)/2)+'px';st.right='auto';st.bottom=Math.max(12,H-(r??H)+12)+'px'}}
  const hero=()=>card&&card.by||A.me()[0];
  function press(k){if(!card)return;const p=card.p,me=hero();if(k==='x')return shut(1);if(!E.ppl.includes(p)||p.bye)return shut();
    if(k==='hi'){if(!me)return;shut();if(me.u)E.leave(me);me.P=null;AU.p('ui',.5,1.2);if(far(me,p)>1.65&&!near(me,p)){toast('거기까지 갈 길이 없어요');return}hi={a:me,o:p,ph:0,t:0,try:0,hi:1,L:any(HI)};hold(p);return}
    if(k==='play'){const s=p.B.s;AU.p('ui',.5,1.2);if(s&&s.k==='follow'){s.t=0;return shut()}if(!me)return;if(p.u)E.leave(p);p.P=null;p.it=null;p.B.h=0;p.B.s={k:'follow',o:me,t:LIFE.play,n:0,c:''};say(p,SAY.play);heart(p);return shut()}
    if(p.fam){if(!(card.sure>0)){card.sure=4;AU.p('ui',.6,.8);return paint()}const H=E.H;H.fam=list().filter(f=>f.k!==p.gs);MEM=MEM.filter(m=>m.k!==p.gs);shut();if(p.u)E.leave(p);p.fam=0;p.B.s=null;p.life=6;p.nt=99;E.save();AU.p('ui',.6,.8);say(p,SAY.out);return}
    if(list().length>=top()){AU.p('bad',.4);return toast(top()?`이 집은 ${top()}명까지 같이 살아요`:'원룸은 혼자 살기에 딱 맞아요')}
    const w=E.c.staff().find(w=>w.key===p.gs)||(p.v!=null?{key:'nb'+Date.now()%1e7,name:(PALS.find(q=>!list().some(f=>f.n===q[0]))||['친구'])[0],v:p.v,role:p.role}:null);if(!w)return toast('오늘은 놀기만 할래요');const f={k:w.key,n:w.name,v:w.v,r:w.role};(E.H.fam||(E.H.fam=[])).push(f);MEM.push({...f,need:p.B.need,up:fl(),o:rnd(...LIFE.off)});p.gs=f.k;p.nm=f.n;p.fam=1;calm(p);E.save();AU.p('el_win3',.6,1.1);say(p,SAY.live);heart(p);toast(f.n+' 님이 식구가 됐어요');shut()}
  // 가까운 사람: 패드로 부를 수 있나
  const callable=p=>{if(!p||p.me==null||p.u||A.G||E.edit||E.zz||E.near(p))return null;let b=null,d=1.3;for(const q of ppl()){const k=Math.min(far(p,q),q.px==null?9:Math.hypot(q.px+E.h.w/2-p.x,q.pz+E.h.h/2-p.y));if(k<d){d=k;b=q}}return b};
  // ── 머리 위 그림
  function icons(dt){const live=new Set,put=(k,c,html,p,dy)=>{live.add(k);let e=tag.get(k);if(!e){e=el(`<div class="hlt ${c}"></div>`);E.D.append(e);tag.set(k,e)}if(e._h!==html)e.innerHTML=e._h=html;const lie=p.rx<-.5,[x,y]=E.scr(p.px,p.py+(lie?.6:1.62-.25*(p.s1||0)),p.pz);e.style.transform=`translate(${x.toFixed(1)}px,${(y-dy).toFixed(1)}px) translate(-50%,-100%)`};
    if(!E.edit&&!E.zz&&!A.G){for(const p of E.ppl)if(p.fam&&p.B&&p.px!=null){const N=p.B.need;let k=null;for(const q of NEED)if(N[q[0]]<LIFE.sad&&(!k||N[q[0]]<N[k]))k=q[0];p.B.ic-=dt;if(k&&p.B.ic<0){if(p.B.ic<-LIFE.icon)p.B.ic=LIFE.again*rnd(.7,1.3);else if(!p.sy&&!(p.u&&DO[p.u.a]&&DO[p.u.a][0]===k))put(p.gs,'',svg(k,NEED.find(q=>q[0]===k)[2]),p,21)}else if(!k)p.B.ic=Math.max(0,p.B.ic)}
      if(!card&&!hi)for(const m of A.me())if(E.c.pads().has(m.me)||E.c.kbd()){const q=callable(m);if(q&&q.px!=null&&!q.sy)put('c'+m.me,'w',E.c.gl('grab')+'말 걸기',q,21)}}
    for(const[k,e]of tag)if(!live.has(k)){e.remove();tag.delete(k)}}
  const clear=()=>{shut();hi=null;for(const e of tag.values())e.remove();tag.clear();seen=null;bad.clear();was=0;ed=0};
  // ── 손잡이
  return{
    fam:()=>shown(),isFam:k=>list().some(f=>f.k===k)?1:0,
    ready(){clear();load();D0=E.D;if(!there())for(const m of MEM)m.up=fl();let n=0;for(const m of shown())if(m.up===fl())stand(m,null,n++<2)},
    wipe:clear,
    tick(dt){t+=dt;if(!E.H||D0!==E.D)return;wishT-=dt;for(const p of E.ppl)if(p.fam)calm(p);for(const m of shown())for(const k in LIFE.dec)m.need[k]=cl(m.need[k]-LIFE.dec[k]*dt);
      if(A.G){if(card)shut();hi=null;was=1;icons(dt);return}if(was){was=0;for(const p of E.ppl)if(p.gs&&p.B){p.B.s=null;p.B.h=0;p.B.w=rnd(1,4);if(p.fam&&p.u&&p.u.a==='hide')E.leave(p)}}
      if(E.edit){if(card)shut();hi=null;if(!ed){ed=1;for(const p of E.ppl)if(p.gs&&p.B&&!p.u){p.P=null;p.it=null;p.B.s=null}}icons(dt);return}if(ed){ed=0;bad.clear();seen=null;const S=E.solid();for(const p of E.ppl)if(p.fam&&!p.u&&S.has(cell(p)+''))unstuck(p)}
      if(E.zz){if(card)shut();icons(dt);return}
      for(const p of[...E.ppl]){if(!p.gs)continue;if(p.fam){const m=mem(p);if(m){br(p).need=m.need;brain(p,m,dt)}}else if(p.B&&!p.bye){if(p.B.h>0)p.B.h-=dt;if(p.B.s&&p.B.s.k==='follow'){if(!(p.B.h>0)&&follow(p,p.B.s,dt))p.B.s=null}}}
      for(const m of shown())if(m.up!==fl())away(m,dt);
      if(hi&&step(hi,hi.a,hi.o,dt))hi=null;
      if(card){const p=card.p;if(!E.ppl.includes(p)||p.bye||card.by&&!hi&&far(card.by,p)>5)shut();else{card.sure-=dt;if((card.ft-=dt)<0){card.ft=.25;paint();place()}}}icons(dt)},
    use(p,it,e,a){if(A.G)return 0;if(p.fam&&a==='stair'){p.u=null;p.P=null;if(p.B.s&&p.B.s.k==='up')p.B.s.on=1;else p.B.up_=1;return 1}
      // 내가 쓰려는데 식구가 쓰고 있으면 비켜 줌
      if(p.me!=null&&DO[a]){const L=E.ppl.filter(q=>q!==p&&q.u&&q.u.it===it);if(L.length>=capOf(it)){const q=L.find(q=>q.fam&&calmEnd(q.u));if(q){const s=q.u;E.leave(q);tidy(s);q.B.s=null;q.B.w=2;say(q,a==='toilet'?SAY.wc:SAY.use)}}}return 0},
    who(x,y){if(A.G||E.edit||E.zz)return 0;let b=null,bd=1e9;for(const p of ppl()){if(p.px==null||!p.ch.root.visible)continue;const lie=p.rx<-.5,f=E.scr(p.px,p.py+(p.s1>.4?.3:0),p.pz+(lie?.5:0)),h=E.scr(p.px,p.py+(lie?.45:1.55-.25*(p.s1||0)),p.pz-(lie?.5:0)),c=Math.abs(E.scr(p.px+.34,p.py,p.pz)[0]-f[0]),w=Math.max(15,c);if(x<Math.min(f[0],h[0])-w||x>Math.max(f[0],h[0])+w||y>Math.max(f[1],h[1])+5||y<Math.min(f[1],h[1])-5)continue;const d=Math.abs(x-(f[0]+h[0])/2)+Math.abs(y-(f[1]+h[1])/2)*.3;if(d<bd){bd=d;b=p}}if(b){open(b,null);return 1}if(card)shut();return 0},
    tap(p,it){if(it||A.G||card)return 0;const q=callable(p);if(!q)return 0;open(q,p);return 1},
    key(a,i){if(!card||A.G||E.edit)return 0;const me=A.me().find(p=>p.me===i);if(card.by?card.by!==me:i>0)return 0;const k={grab:'hi',rot:'play',sell:'live',back:'x'}[a];if(!k)return 0;if(!card.by&&me)card.by=me;press(k);return 1},
    life:{get card(){return card},get hi(){return hi},open,press,loveOf},
  }}
