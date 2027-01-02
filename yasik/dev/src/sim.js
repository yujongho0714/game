import * as RE_ from './room_real.js';
import {gbNeed,gbWi,gbMiss,gbGive,gbOn,isGb,GBSET} from './room_gimbap.js';
import {boxOpen,boxPick,isBox} from './room_gimbox.js';import {gbTray} from './room_gimbap.js';
import {SETM,ALCO,isAlc,GIM,isDk,IG,NEED,igName,CHK,MEMO2,NOMU,callOf,nth,MENU,SHOPDEF,LOCS,LOVE,TABLES,FUN,CALL,MEMO,TBN,TB0,planOf,PLV,LAU,PLAYS,beatOf,BURN,price as shPrice} from './shops.js';
// 야식골목 규칙(화면과 분리). 밸런스 숫자는 모두 BAL 에 있음.
import {B0,bankDay} from './bank.js';import * as STR from './room_star.js';export {STR};import * as LAB_ from './room_lab.js';import * as SH_ from './room_fireshow.js';
import * as PP from './room_people.js';export {PP};
import {qStep,qJoin,qN,qReset,wtSave,wtDo} from './room_wait.js';export const waitDo=(s,o,who)=>wtDo(s,o,who,emit);
import {dues,tenPay} from './room_law.js';
export const BAL={
  // 황금 굽기: 뒤집기·젓기·누르기를 때맞춰(초) 하면 한 개에 팁(원)
  gold:{tip:200},two:{tteok:{a:4.5,b:3.5,n:3},hotteok:{a:2.5,b:2.5,c:2.5,n:3}},
  // 알바: 뽑는 값, 일당(레벨별), 걷는 속도, 손 빠르기(초), 레벨에 필요한 일 횟수, 가게 넓이별 인원
  crew:{hire:[10000,20000,35000,50000,70000],hour:[10700,11000,11500,12000,13000],hrs:3,week:5,edu:10700,spd:[2.5,2.8,3.1,3.4,3.7],lag:[.75,.6,.48,.38,.3],xp:[0,300,650,1300,2000],max:[2,3,4,5],cap:.4},
  speed:3.1, dash:13.2,walk:2.4, radius:.23, dayLen:125,rush:[.45,.8],
  mold:{a:5.5,b:5.5,burn:28}, grill:{cook:7,burn:26}, oden:{refill:7,max:4},fry:{t:7,hot:26},next:150000,
  chop:1.5, wash:1.6, scrape:1.0, jug:4, plates:4, bagMax:4, skill:{xp:[0,60,180,400,800],bag:[4,5,6,7,8],kind:[2,2,3,3,4]},
  // 날짜별: 손님 간격(초) · 참을성(초) · 주문 최대 크기
  days:[[15,80,2],[14.5,80,2],[14,78,2],[13.5,78,3],[13,75,3],[12.4,72,3],[11.8,70,3]],
  wait:{hand:12}, // 손 많이 가는 음식 종류마다 더 기다리는 초
  // 난이도 [보통, 하드, 느긋(처음 기본값)]. 하드도 힘들지 않게: 손님이 더 자주 오고 더 버는 것이 차이
  // gap 손님 간격 배수, pat 참을성 배수, burn 붕어빵 타는 시간(초), day 하루(초), tgt 목표 배수, gold 황금 시간(초), size 주문 최대, floor 참을성이 안 내려가는 선, see 내 음식 만드는 동안 지치는 빠르기, rush 몰려오기, end 마감 뒤 기다리는 초, pay 음식값 배수
  lvl:[{gap:1.15,pat:3.1,burn:120,day:230,tgt:.8,gold:12,size:3,floor:.12,see:.3,rush:0,end:75,pay:1.3},
       {gap:.72,pat:2.9,burn:85,day:215,tgt:.8,gold:9,size:3,floor:0,see:.35,rush:1,end:60,pay:1.7},
       {gap:1.6,pat:3.5,burn:150,day:260,tgt:.6,gold:15,size:2,floor:.28,see:.35,rush:0,end:90,pay:1}],
  solo:{gap:1.45,pat:1.4}, price:{'fish:bean':700,'fish:custard':900,'fish:sweet':1000,'fish:pz':1200,crisp:200,oden:1000,spicy:1300,'hb:chili':1800,'hb:cheese':2000,'hb:sotteok':2200,tteok:2500,hotteok:1700,bun:800,patty:1800,lettuce_c:500,tomato_c:600,cheese_c:700},
  tip:.35, combo:.05, comboMax:8, teamBonus:.2, loveServe:20, loveTime:9,
  // 가게 넓히기: [가로,세로,창구,값,손님 간격 배수,목표 배수]
  size:[[11,8,[2,4,6,8],0,1,1],[13,9,[2,4,6,8,10],30000,.70,1.35],[15,10,[2,4,6,8,10,12],80000,.48,1.8],[17,11,[2,4,6,8,10,12,14],180000,.33,2.4]],
  bot:2.5,auto:{flip:.7,pour:1.5,fill:1.5,pick:.8,pack:1.3,belt:.55,hot:8},
  up:{shoes:[4000,10000,20000],fire:[6000,14000,28000],thick:[4000,10000,20000],regular:[5000,12000,24000],
    au_tteok:[8000,18000,32000,50000],au_hotteok:[8000,18000,32000,50000],au_fryer:[8000,18000,32000,50000]}, // 요리 자동화 4단계
  mc:{k:[1,1.6,2.4,3.6],mold:[2,3,4,6],warmer:[0,4,8,16],freezer:[0,4,8,16],big:[0,1,2,4],price:{mold:[30000,80000,200000],flipper:[12000,30000,75000],pourer:[25000,60000,150000],filler:[25000,60000,150000],picker:[25000,60000,150000],packer:[50000,120000,300000],robo:[50000,120000,300000],belt:[8000,20000,50000],warmer:[15000,40000,100000],freezer:[20000,50000,120000],big:[40000,110000,280000]}},
  fly:[[0,0],[5000,1.3],[15000,1.6],[40000,2]], // 전단지: 값, 손님 배수
  aut:{tap:.65,mid:1.1},
  target:[7000,9000,11000,14000,17000,20000,23000], growth:1.12,
};
export let W=11,H=8,SLOTS=[2,4,6,8],SPOS=[[2,0],[4,0],[6,0],[8,0]]; // SPOS: 손님 자리 칸
export const kindOf=sh=>(SHOPDEF[sh]||{}).kind||'';
export let PLAN=null,SDIR=[];
export {PLAYS,beatOf,BURN};
export function setSize(lv,sh){[W,H,SLOTS]=BAL.size[lv||0];if(sh==='truck')H-=2;SPOS=SLOTS.map(x=>[x,flipOf(sh)?H-1:0]);if(kindOf(sh)==='table'){SPOS=TABLES[lv||0].map(q=>[...q]);SLOTS=SPOS.map(q=>q[0])}PLAN=sh&&sh!=='bung'?planOf(sh,W,H,SLOTS.length):null;if(PLAN&&PLAN.sp){SPOS=PLAN.sp.map(q=>[q[0],q[1]]);SLOTS=SPOS.map(q=>q[0])}SDIR=SPOS.map((q,i)=>PLAN&&PLAN.sp?[PLAN.sp[i][2],PLAN.sp[i][3]]:[0,flipOf(sh)?1:-1])}
// 먹고 가는 홀이 있는 가게(받은 뒤에도 홀에 남아 있음)
export const EATIN={fast:1,bar:1,oven:1,buffet:1};
export {MENU,SHOPDEF,LOCS,FUN,CALL,TBN,callOf};
// 패스트푸드: 주방이 위, 손님 홀이 아래(창구 줄이 아래쪽)
export const flipOf=sh=>kindOf(sh)==='fast';const topY=sh=>flipOf(sh)?H-1:0,botY=sh=>flipOf(sh)?0:H-1;
export const UPN={shoes:['빠른 신발','넓은 곳에서 +12% · 기구 앞에선 걸음','shoe'],fire:['센 불','굽는 속도 +20%','fire'],thick:['두꺼운 불판','타기까지 +12초','pan'],regular:['손님 의자','참을성 +15%','stool']};
// 가게 꾸미기: [이름, 값, 색...]. 산 것 하나마다 팁 +2%
const CTP=[['원래 모습',0],['스테인리스',12000,'#dfe5ea',4,'#aab3bd','#c9d1d8','#f4f6f8','#8b95a1'],['흰 대리석',22000,'#fbf8f3',7,'#e9dfd0','#f7f0e4','#d9a94a','#d9a94a'],['검정 화강암',25000,'#34343c',7,'#1f1f26','#2e2e37','#e0b04a','#e0b04a'],['통원목',16000,'#c98b4a',1,'#7a4a28','#96602f','#2b2f38','#f0d9a4'],['민트 타일',16000,'#eafaf3',7,'#3f9c84','#6fc4a8','#ffffff','#fff3dc'],['딸기 우유',16000,'#fff2f4',7,'#d9748f','#f5a3b6','#ffffff','#fff3dc'],['파랑 법랑',18000,'#eef5ff',7,'#274f8f','#3b6fbd','#ffffff','#ffd23e'],['순금',120000,'#ffe07a',7,'#d9982a','#f5bf45','#fff3c4','#fff3c4']],
 WLP=[['원래 벽',0],['흰 타일',12000,'wwhite','#fff6e6',1.8],['빨간 벽돌',15000,'wbrick','#f3dfb6',2],['원목 벽',15000,'wslat','#f1e3c8',2.2],['민트 벽',12000,'wwhite','#9fd8c4',1.8,'#d8f5ea'],['분홍 벽',12000,'wwhite','#f7b9c8',1.8,'#ffe6ec'],['밤하늘 벽',20000,'wslat','#22315a',2.2,'#7f8fc4'],['검정 금 벽',40000,'wslat','#2a2630',2.2,'#6b6068']];
export const DECO={
  aw:[['빨간 천막',0,'#e8391f','#c9240f','#d42c14'],['하늘',4000,'#fff6e0','#2f8fd0','#2b6f9e'],['딸기 우유',4000,'#fff1f0','#f07a9c','#d95c7f'],['민트',4000,'#f6fff2','#37b08f','#23806a'],['밤하늘',7000,'#ffd97a','#6a4fb8','#46358a'],['검정 금',12000,'#f2c14e','#2b2730','#2b2730'],['노랑 빨강',4000,'#ffd23e','#e23b22','#2f8a4b']],
  lt:[['노란 전구',0,['#ffe08a'],'#ff9c3a'],['알록달록',2000,['#ff7b6b','#ffd34d','#7be08c','#76b8ff'],'#ffb45a'],['벚꽃',3000,['#ffc4d8','#ff9dbd'],'#ff7aa5'],['눈꽃',3000,['#e8f6ff','#9fd8ff'],'#5ab0ff']],
  fl:[['보도블럭',0],['나무 마루',6000],['체크 타일',6000],['잔디밭',6000],['눈길',9000],['베이지 타일',5000],['짜맞춘 마루',7000],['빨간 카펫',9000],['대리석',12000],['반짝 흰 타일',15000],['체스 대리석',25000],['검정 대리석',35000],['분홍 대리석',35000],['광택 원목',20000],['민트 육각 타일',18000],['황금 무늬 타일',90000]],
  // 공사: 조리대, 음식 받는 곳, 벽. [이름, 값, 상판 색, 상판 재질, 몸통, 문짝, 손잡이, 띠]
  ct:CTP,sv:CTP,wl:WLP,
  pr:[['화분',2000,'d_pot'],['곰 인형',4000,'d_bear'],['풍선',3000,'d_balloon'],['눈사람',5000,'d_snowman'],['트리',8000,'d_tree'],['드럼통 난로',9000,'d_stove']],
  tb:TBN.map((n,i)=>[n,i===0||i===1||i===2||i===5||i===4?[6000,3000,3000,0,9000,9000][i]:[0,0,0,5000,0,0,4000,7000][i],'tb'+i]),
  ht:[['열풍기',10000,'d_blower'],['야외 히터',18000,'d_heater']]};export const HEAT=[.15,.25]; // 난로마다 손님 참을성(열풍기, 히터)
export const SIGN=[['#ffd23e','#c4281a','#3a2320','#e23b22','#2f8a4b'],['#fff7e6','#d2452f','#3a2320','#e23b22','#e23b22'],['#2f8a4b','#fff3c4','#ffffff','#ffd23e','#ffd23e'],['#2b3a67','#ffe08a','#ffffff','#ffd23e','#ff7b6b'],['#ffb7cf','#a8234f','#5a1f38','#fff4f6','#a8234f'],['#2b2320','#ffd23e','#fff3df','#e23b22','#e23b22'],['#5a1220','#ffdf7a','#ffeec2','#f2c14e','#ffdf7a']];
export const DZ0=sh=>({aw:0,lt:0,fl:0,sg:0,tb:TB0[sh]??1,pr:[],ht:[],t:SHOPDEF[sh]?[...SHOPDEF[sh].sg]:['붕어빵','팥이 꼬리까지','어묵 국물 공짜']});
export const TXN=[8,10,10];const cleanT=(t,i)=>[...String(t??'').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').replace(/\s+/g,' ')].slice(0,TXN[i]).join('');
export const decoN=s=>Object.keys(s.own||{}).filter(k=>!k.startsWith('ht')).length;export const heatN=s=>s.dz&&s.dz.ht?s.dz.ht.reduce((n,i)=>n+(HEAT[i]||0),0):0;export const decoTip=s=>Math.min(.2,.02*decoN(s));
// 붕어빵 명인: 기한 없는 큰 목표. 다 이루면 금빛 간판
export const GOAL=300;export function master(s){const T=Object.values(s.tiles),l=Object.values(s.players).map(p=>p.lift).filter(Boolean),has=t=>[...T,...l].some(a=>a.t===t);return[['가게 다 넓히기',Math.min(3,s.lv||0),3],['누적 손님',Math.min(GOAL,(s.rec&&s.rec.tot)||0),GOAL],['자동 포장기와 로봇',(has('packer')?1:0)+(has('robo')?1:0),2]]}
export function checkMaster(s){if(s.shop!=='bung'||s.mst||s.phase!=='prep'||!master(s).every(q=>q[1]>=q[2]))return;s.mst=1;s.dz=s.dz||DZ0();s.dz.sg=6;emit(s,'master',{})}
export function decoSet(s,o){if(s.phase!=='prep')return;const d=s.dz=s.dz||DZ0();s.own=s.own||{};
  if(o.t){d.t=o.t.slice(0,3).map(cleanT);while(d.t.length<3)d.t.push('');if(!d.t[0].trim())d.t[0]=SHOPDEF[s.shop]?SHOPDEF[s.shop].name:'붕어빵';return}
  if(o.np!=null){d.np=o.np?1:0;return}
  if(o.sg!=null){if(SIGN[o.sg]&&(o.sg<6||s.mst||o.fr))d.sg=o.sg;return}
  const L=DECO[o.c],q=L&&L[o.i];if(!q)return;const k=o.c+o.i;
  if(q[1]&&!s.own[k]&&!(o.c==='tb'&&o.i===(TB0[s.shop]??1))){const pr=o.fr?0:q[1];if(s.money<pr)return emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=pr;s.own[k]=1;emit(s,'deco',{c:o.c,o:d[o.c]||0});if(o.c==='pr'||o.c==='ht'){const l=d[o.c]=d[o.c]||[];if(!l.includes(o.i))l.push(o.i)}else d[o.c]=o.i;return}
  if(o.c==='pr'||o.c==='ht'){const l=d[o.c]||[];d[o.c]=l.includes(o.i)?l.filter(x=>x!==o.i):[...l,o.i]}else d[o.c]=o.i}
export const SHOPS={
  bung:{name:'붕어빵 포장마차',menu:['fish:bean'],map:{
    // 왼쪽·오른쪽에 똑같이 한 벌씩: 둘이 한쪽씩 맡으면 길이 안 겹침
    '0,1':'counter','0,2':'batter','0,3':'bean','10,1':'counter','10,2':'batter','10,3':'bean','3,4':'mold','5,4':'counter','7,4':'mold','5,7':'bin'}},
};
for(const k in SHOPDEF)SHOPS[k]={name:SHOPDEF[k].name,menu:SHOPDEF[k].st,map:{'0,1':'counter','10,1':'counter','0,5':'bin',...(['table','room'].includes(kindOf(k))?{}:{'4,4':'counter','6,4':'counter'})}};
// 곁들이 메뉴: 첫날과 하루가 끝날 때 메뉴판에서 놓을지 뺄지 고름
export const SIDES={oden:{t:'어묵 꼬치',d:'1,000원<br>알아서 끓음',st:'oden',menu:['oden']},spicy:{t:'매운 오뎅',d:'1,300원<br>알아서 끓음',st:'spicy',menu:['spicy']},hotbar:{t:'핫바',d:'고추 1,800원<br>치즈 2,000원',st:'fryer',menu:['hb:chili','hb:cheese']},tteok:{t:'떡볶이',d:'2,500원<br>육수부터 대파까지',st:'tteok',menu:['tteok']},hotteok:{t:'호떡',d:'1,700원<br>펴고 누르고 뒤집기',st:'hotteok',menu:['hotteok']},sotteok:{t:'소떡소떡',d:'2,200원<br>꽂아서 튀기고 양념',st:'fryer',menu:['hb:sotteok']}};
// 두 번 손이 가는 음식: 올리기 → 익는 중(a) → 젓기·누르기(m) → 익는 중(b) → 다 됨(d)
// 진짜 만드는 순서대로. st: 눌러야 넘어가는 단계[버튼 글자, 소리, 몇 번], nx: 다음 단계. a·b·c는 저절로 익음
export const TWO={
  tteok:{st:{e:['육수 붓기','pour'],p:['양념 풀기','sauce'],q:['떡 넣기','rice'],m:['젓기','stir',3],f:['대파 뿌리기','leek']},nx:{e:'p',p:'q',q:'a',a:'m',m:'b',b:'f',f:'d'}},
  hotteok:{st:{e:['반죽 펴기','dough'],p:['설탕 넣기','sugar'],q:['오므리기','pinch'],m:['꾹 누르기','press',3],f:['뒤집기','turn']},nx:{e:'p',p:'q',q:'a',a:'m',m:'b',b:'f',f:'c',c:'d'}}};
for(const k in MENU){const S=MENU[k].S,L=(MENU[k].o||'epqambfc').split('').filter(q=>S[q]),nx={},st={};L.forEach((q,i)=>{nx[q]=L[i+1]||'d';if(Array.isArray(S[q]))st[q]=S[q]});TWO[k]={st,nx,L};BAL.two[k]={n:MENU[k].y};for(const q of'abc')if(S[q])BAL.two[k][q]=S[q];if(MENU[k].z){BAL.two[k].z=MENU[k].z;nx.z='e'}BAL.up['au_'+k]=[8000,18000,32000,50000]}
export const sidesOf=s=>s.shop==='bung'?SIDES:Object.fromEntries(SHOPDEF[s.shop].menu.map(k=>[k,{t:STR.nameOf(s,k,MENU[k].n),d:priceIt(s,k).toLocaleString('ko-KR')+'원',st:k,menu:[k]}]));
export const priceIt=(s,x)=>STR.upPrice(s,x,s.shop==='bung'?BAL.price[x]:shPrice(s.shop,x));
export const cnOf=s=>(SHOPDEF[s.shop]||{}).cn||'봉투';
// 푸드트럭 장소
export const locOK=(s,i)=>!!LOCS[i]&&(!LOCS[i].fest||s.day%3===0);
export const locNow=s=>s.shop==='truck'?LOCS[locOK(s,s.loc||0)?s.loc||0:0]:null;
export function setLoc(s,i){if(s.phase==='prep'&&s.shop==='truck'&&locOK(s,i)){s.loc=i;s.ready={};emit(s,'loc',{i})}}
// 뷔페 음식 칸: 메뉴 순서대로 나눔
export const TRAY=8;
const trayN=s=>Object.values(s.tiles).filter(a=>a.t==='tray').length;
function retray(s){if(kindOf(s.shop)!=='buffet')return;const T=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='tray').sort((a,b)=>parseInt(a)-parseInt(b));T.forEach((k,i)=>{const m=s.menu[i%s.menu.length],a=s.tiles[k];if(a.m!==m){a.m=m;a.n=0}})}
const cntT=(s,t)=>Object.values(s.tiles).filter(a=>a.t===t).length;
// 메뉴에 넣으면 거저 주는 기구 수
const freeN=(s,t)=>MENU[t]&&MENU[t].z?SHOPDEF[s.shop].rooms||1:1;
// 튀김기: 만들기 → 튀기기 → 가운데에서 굴리기 → (소떡) 양념 바르기
// 요리 자동화: 1 재료 통(넣기) 2 자동 손(젓기·누르기·굴리기) 3 저절로 시작 4 포장 연결
export const AUN={tteok:['떡볶이 자동화',['재료 통: 한 번 누르면 양념과 떡까지','자동 주걱: 젓기와 대파까지','자동 솥: 비면 저절로 새로 끓임','포장 연결: 포장 기계가 꺼내 담음']],hotteok:['호떡 자동화',['반죽 통: 한 번 누르면 설탕과 오므리기까지','자동 누르개: 누르기와 뒤집기까지','자동 불판: 비면 저절로 새로 구움','포장 연결: 포장 기계가 꺼내 담음']],fryer:['튀김 자동화',['꼬치 기계: 한 번 누르면 기름에 넣기까지','자동 바구니: 굴리기와 양념까지','자동 튀김기: 모자라면 저절로 튀김','포장 연결: 포장 기계가 꺼내 담음']]};
for(const k in MENU){const q=TWO[k].L,has=c=>[...c].some(x=>TWO[k].st[x]&&q.includes(x)),nm=MENU[k].n;AUN[k]=[nm+' 자동화',[has('pq')?'준비 기계: 한 번 누르면 재료 준비까지':'준비 기계: 재료를 바로 꺼냄','자동 손: '+[TWO[k].st.m,TWO[k].st.f].filter(Boolean).map(x=>x[0]).join(', ')+(has('mf')?' 저절로':'익는 동안 손이 안 감'),MENU[k].z?'자동 청소: 손님이 나가면 저절로 치움':'저절로 시작: 비면 새로 만듦','포장 연결: 나르는 기계가 꺼내 감']]}
// 기계 업그레이드: 단계마다 비싸지고, 더 빨리·더 많이
for(const k in BAL.mc.price)BAL.up['mc_'+k]=BAL.mc.price[k];
export const mcLv=(s,t)=>(s.up||{})['mc_'+t]||0;const mcK=(s,t)=>BAL.mc.k[mcLv(s,t)];
export const moldN=s=>BAL.mc.mold[mcLv(s,'mold')],twoN=(s,t)=>(BAL.two[t].n||1)+(BAL.two[t].z?0:BAL.mc.big[mcLv(s,'big')]);
export const MCN={mold:['붕어빵 틀',l=>'한 번에 '+BAL.mc.mold[l]+'개'],flipper:['자동 뒤집개',l=>(BAL.auto.flip/BAL.mc.k[l]).toFixed(1)+'초 만에 뒤집기'],pourer:['반죽 기계',l=>(BAL.auto.pour/BAL.mc.k[l]).toFixed(1)+'초마다 한 틀'],filler:['속 넣는 기계',l=>(BAL.auto.fill/BAL.mc.k[l]).toFixed(1)+'초마다 한 틀'],picker:['집게 로봇',l=>(BAL.auto.pick/BAL.mc.k[l]).toFixed(1)+'초마다 1개'],warmer:['보온 진열대',l=>(HOT.warmer+BAL.mc.warmer[l])+'개 보관'],freezer:['냉동 보관대',l=>(HOT.freezer+BAL.mc.freezer[l])+'개 보관'],packer:['자동 포장기',l=>(BAL.auto.pack/BAL.mc.k[l]).toFixed(1)+'초에 한 봉투'],robo:['서빙 로봇',l=>l?'속도 '+BAL.mc.k[l]+'배':'보통 속도'],belt:['벨트',l=>l?'속도 '+BAL.mc.k[l]+'배':'보통 속도'],big:['큰 조리도구',l=>l?'요리마다 '+BAL.mc.big[l]+'개 더':'보통 크기']};
export const mcHas=s=>{const T=Object.values(s.tiles),h=t=>T.some(a=>a.t===t);return Object.keys(MCN).filter(k=>k==='flipper'?T.some(a=>a.fx):k==='big'?T.some(a=>TWO[a.t]&&!BAL.two[a.t].z):h(k))};
function capSync(s){for(const a of Object.values(s.tiles))if(HOT[a.t])a.cx=BAL.mc[a.t][mcLv(s,a.t)]}
export function flyer(s,n){if(s.phase!=='prep')return;n|=0;const c=BAL.fly[n];if(!c||s.fly)return;if(s.money<c[0])return emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=c[0];s.fly=n;s.ready={};emit(s,'upg',{t:'fly'})}
export const auLv=(s,t)=>(s.up||{})['au_'+t]||0;
const FULL={k:'bag',c:Array(99).fill('')};
// 이 기구가 지금 손을 기다리는 일을 기계가 할 수 있나(필요한 단계. 없으면 0)
function auNeed(s,a){if(TWO[a.t])return{e:3,p:1,q:1,r:1,g:1,m:2,f:2}[a.st]||0;if(a.t!=='fryer')return 0;if(a.tn===1||a.tn===3)return 2;if(a.mk)return 1;return !a.w&&fryAct(s,a,FULL)?.new?3:0}
const auDo=(s,k)=>{const a=s.tiles[k],n=a?auNeed(s,a):0;return n>0&&auLv(s,a.t)>=n};
// 4단계: 한 주문에 필요한 만큼 안 남았으면, 남은 것은 옆에 두고(res) 새로 만듦
// 모텔·호텔 세탁실. 사람이 방을 치울 때만 카트가 필요하고, 알바와 자동 기계는 이불을 알아서 챙김
const isBed=t=>!!(MENU[t]&&MENU[t].z),lauOn=s=>!!(PLAN&&PLAN.lau&&isRoomShop(s)),isRoomShop=s=>kindOf(s.shop)==='room';
export function cartDo(s,id,a){if(!lauOn(s)||!isHum(id)||!a)return null;const p=s.players[id],h=p&&p.hold,C=h&&h.k==='cart'?h:null;
  if(a.t==='cartp')return C?(a.i&&a.i2?{}:{g:'카트 세우기',f(){if(a.i)a.i2=h;else a.i=h;p.hold=null},e:'put'}):!h&&a.i?{g:'카트 밀기',f(){const q=a.i2&&a.i2.n+a.i2.d>a.i.n+a.i.d?'i2':'i';p.hold=a[q];if(q==='i')a.i=a.i2||null;a.i2=null},e:'take'}:{};
  if(a.t==='lwash'){if(a.st==='e'&&C&&C.d)return{g:'이불 '+C.d+'장 넣기',f(){a.n=C.d;C.d=0;a.st='r';a.p=0},e:'wash'};if(a.st==='d'&&(C||!h)){const q=Object.values(s.tiles).find(q=>q.t==='ldry');return q&&q.st==='e'?{g:'건조기로 옮기기',f(){q.n=a.n;q.st='r';q.p=0;a.n=0;a.st='e';a.p=0},e:'wash'}:{m:'건조기가 아직 참'}}return{m:a.st==='r'?'빨래하는 중':C?'헌 이불이 없음':'카트에 헌 이불을 담아 오기'}}
  if(a.t==='ldry'){if(a.st==='d'&&C)return{g:'새 이불 싣기',f(){C.n=Math.min(LAU.cap+2,C.n+a.n);a.n=0;a.st='e';a.p=0},e:'fold'};return{m:a.st==='r'?'말리는 중':a.st==='d'?'카트를 밀고 오기':'비었음'}}
  if(isBed(a.t)){const z=TWO[a.t].st[a.st];if(a.st==='e')return C?C.d<LAU.cap?{g:z[0],go:()=>C.d++}:{m:'카트가 꽉 참. 세탁기에 넣기'}:{m:'카트를 밀고 오기'};if(a.st==='p')return C?C.n>0?{g:z[0],go:()=>C.n--}:{m:'새 이불이 없음. 세탁실 가기'}:{m:'새 이불 실은 카트가 필요'};if(z&&C)return{ok:1};return C?{m:a.st==='z'?'손님이 쉬는 중':'카트를 세우고 열쇠 받기'}:null}
  return C?{no:1}:null}
function lauStep(s,dt){for(const k in s.tiles){const a=s.tiles[k];if((a.t==='lwash'||a.t==='ldry')&&a.st==='r'){a.p+=dt/(a.t==='lwash'?LAU.wash:LAU.dry);if(a.p>=1){a.p=1;a.st='d';const[x,y]=k.split(',').map(Number);emit(s,'done',{x:x+.5,y:y+.5})}}}}
// 카트로 다음에 할 일
function lauGuide(s,h,go,near,all,wait){const T=s.tiles,beds=st=>Object.keys(T).filter(k=>isBed(T[k].t)&&T[k].st===st&&!auDo(s,k)),dk=all('cartp')[0],w=all('lwash')[0],d=all('ldry')[0],W=w&&T[w],D=d&&T[d],nm=k=>TWO[T[k].t].st[T[k].st][0];if(!W||!D)return null;
  const e=beds('e'),p=beds('p'),mv=W.st==='d'&&D.st==='e';
  if(h){const q=near([...beds('q'),...beds('m'),...beds('f')]);if(q)return go(q,nm(q));if(p.length&&h.n>0){const k=near(p);return go(k,nm(k))}
    const rd=x=>Object.values(T).some(a=>a.t===x&&a.st==='d'&&a.n>0);if(T[dk]&&!(T[dk].i&&T[dk].i2)&&wait.some(c=>c.o.some(x=>isBed(x))&&c.o.every(rd)))return go(dk,'카트 세우기');
    if(e.length&&h.n>0&&h.d<LAU.cap){const k=near(e);return go(k,nm(k))}if(D.st==='d')return go(d,'새 이불 싣기');if(mv)return go(w,'건조기로 옮기기');if(h.d&&W.st==='e')return go(w,'세탁기에 넣기');if(e.length&&h.d<LAU.cap){const k=near(e);return go(k,nm(k))}
    return T[dk]&&!(T[dk].i&&T[dk].i2)?go(dk,'카트 세우기'):null}
  if(mv)return go(w,'건조기로 옮기기');const c=T[dk]&&T[dk].i&&(T[dk].i2&&T[dk].i2.n+T[dk].i2.d>T[dk].i.n+T[dk].i.d?T[dk].i2:T[dk].i);if(c&&(((e.length||p.length)&&c.n>0)||D.st==='d'||(c.d&&W.st==='e')||(e.length&&c.d<LAU.cap)))return go(dk,'카트 밀기');return null}
function restock(s){for(const k in s.tiles){const a=s.tiles[k];if(!TWO[a.t]||a.st!=='d')continue;if(a.res){a.n+=a.res;a.res=0}if(BAL.two[a.t].z||auLv(s,a.t)<4||kindOf(s.shop)==='buffet')continue;const need=Math.max(0,...s.cust.map(c=>c.st==='wait'?c.o.filter(x=>x===a.t).length:0));if(a.n>0&&Object.values(s.tiles).reduce((n,q)=>n+(q.t===a.t?(q.st==='d'?q.n:0)+(q.res||0):0),0)<need){a.res=a.n;a.n=0;a.st='e';a.p=0;a.gd=0}}}
function autoCook(s,dt){restock(s);for(const k in s.tiles){const a=s.tiles[k];if(!(TWO[a.t]||a.t==='fryer')||!auLv(s,a.t))continue;if(!auDo(s,k)){a.at=0;continue}
    a.at=(a.at||0)+dt;if(a.at<(auNeed(s,a)===2&&!a.rp?BAL.aut.mid:BAL.aut.tap))continue;a.at=0;const[x,y]=k.split(',').map(Number),all=s.players;s.players={...all,w0:{x:x+.5,y:y-.5,dx:0,dy:1,hold:FULL}};grab(s,'w0',k);s.players=all}}
export const FRP={1:2,3:3};
export const fSteps=l=>[...(l[0]==='sotteok'?[['떡 꽂기','stick'],['소시지 꽂기','stick']]:[['반죽 펴기','dough'],['속 넣기','sprk'],['꼬치에 말기','roll']]),['기름에 넣기','fry']];
const HB=['chili','cheese','sotteok'],hbOf=s=>HB.filter(f=>s.menu.includes('hb:'+f)),isSide=x=>!x.startsWith('fish'),POT={oden:1,spicy:1};
export function sideSet(s,k,on){sideSet0(s,k,on);if(s.phase==='prep'&&!Object.values(s.players).some(p=>p.lift)){ensureIng(s);oilPut(s)}}
function sideFry(s,k,on){const so=k==='sotteok'?1:0,T=Object.entries(s.tiles).filter(([,a])=>a.t==='fryer'),mine=T.find(([,a])=>a.so===so),any=T.find(([,a])=>a.so==null),m=SIDES[k].menu;s.ready={};s.mx=(s.mx||[]).filter(x=>!m.includes(x));if(on){if(!mine){if(any)any[1].so=so;else{const q=addStation(s,'fryer');if(!q)return emit(s,'msg',{m:'놓을 자리가 없음. 조리대를 하나 비우기'});s.tiles[q].so=so}}s.menu.push(...m.filter(x=>!s.menu.includes(x)))}else{if(s.menu.every(x=>m.includes(x)))return emit(s,'msg',{m:'메뉴는 하나 이상 있어야 함'});s.menu=s.menu.filter(x=>!m.includes(x));let n=0;for(const[q,a]of T)if(a.so===so){if(n++)s.money+=priceOf(s,gk(a));const[x,y]=q.split(',').map(Number);if(!x||!y||x===W-1||y===H-1)s.tiles[q]={t:'counter'};else delete s.tiles[q]}for(const p of Object.values(s.players))if(p.lift&&p.lift.t==='fryer'&&p.lift.so===so)p.lift=null}emit(s,'side',{on:on?1:0})}
function sideSet0(s,k,on){if(s.shop==='bung'&&SIDES[k]&&SIDES[k].st==='fryer'){if(s.phase==='prep'&&!!on!==s.menu.includes(SIDES[k].menu[0]))sideFry(s,k,on);return}if(on&&s.mx)s.mx=s.mx.filter(x=>x!==k);const SD=sidesOf(s),d=SD[k],own=s.shop!=='bung';if(s.phase!=='prep'||!d)return;const has=s.menu.includes(d.menu[0]);if(!!on===has)return;if(own&&!on&&s.menu.length<2)return emit(s,'msg',{m:'메뉴는 하나 이상 있어야 함'});if(on&&kindOf(s.shop)==='buffet'&&s.menu.length>=trayN(s))return emit(s,'msg',{m:'음식 칸이 꽉 참. 가게를 넓히면 늘어남'});s.ready={};if(isDk(k)){s.menu=on?[...s.menu,k]:s.menu.filter(m=>m!==k);return emit(s,'side',{on:on?1:0})}if(on){let q=1;if(own){while(cntT(s,d.st)<freeN(s,d.st)&&(q=addStation(s,d.st)));q=cntT(s,d.st)}if(!q||(!own&&!cntT(s,d.st)&&!addStation(s,d.st)))return emit(s,'msg',{m:'놓을 자리가 없음. 조리대를 하나 비우기'});s.menu.push(...d.menu)}else{s.menu=s.menu.filter(m=>!d.menu.includes(m));if(!Object.values(SD).some(q=>q.st===d.st&&s.menu.includes(q.menu[0])))dropSt(s,d.st)}retray(s);emit(s,'side',{on:on?1:0})}
export const menuOK=s=>{s.mb=0};
function dropSt(s,t){if(s.shop==='bung'&&SIDES[t])s.money+=Math.max(0,cntT(s,t)-1)*priceOf(s,t);if(MENU[t])s.money+=Math.max(0,cntT(s,t)-freeN(s,t))*priceOf(s,t);for(const k in s.tiles)if(s.tiles[k].t===t){const[x,y]=k.split(',').map(Number);if(x===0||y===0||x===W-1||y===H-1)s.tiles[k]=PLAN&&PLAN.bed&&y===H-1?{t:'decow',fix:1}:{t:'counter'};else delete s.tiles[k]}for(const p of Object.values(s.players))if(p.lift&&p.lift.t===t)p.lift=null}
// 튀김기: 누르면 고추맛 2개·치즈맛 2개까지 채워 튀기고, 다 되면 주문에 맞는 맛부터 집음
// so 0 핫바, 1 소떡, 없으면 둘 다
export const fryL=(s,a)=>hbOf(s).filter(f=>a.so==null||(f==='sotteok')===!!a.so);
export function fryPick(s,id,f){{const q=s.players[id];if(q&&q.fy&&isBox(s.tiles[q.fy]))return boxPick(s,id,f,{emit,kindN})}const p=s.players[id],a=p&&p.fy&&s.tiles[p.fy];if(!p)return;if(a&&a.t==='serve'){const c=s.cust.find(c=>c.slot===a.slot&&c.idn),[x,y]=p.fy.split(',').map(Number);p.fy=null;if(c&&f!=null)idCheck(s,c,+f===1,x+.5,y+.5,id);return}if(a&&GIM[a.t]){if(f==null||a.st!=='q'){p.fy=null;return}const i=+f;if((a.ms||[]).includes(i)||!GIM[a.t][i])return;a.wi=i;const k=p.fy;p.gp=1;grab(s,id,k);p.gp=0;if(a.st!=='q')p.fy=null;return}if(!f||!a||a.t!=='fryer'||a.mk||a.w||a.tn||!fryL(s,a).includes(f)){p.fy=null;if(a&&a.t==='fryer')a.pk=null;return}{const G=x=>x==='sotteok',q=a.pk&&a.pk.length&&G(a.pk[0])===G(f)?a.pk:[];if(!q.length){a.pk=[f];return emit(s,'put',{x:p.x,y:p.y,id,pk:1})}a.pk=null;p.fy=null;a.mk={l:[q[0],f],i:0}}emit(s,'put',{x:p.x,y:p.y,id})}
export const fryWant=(s,a)=>{const L=fryL(s,a),H=[...(a.c||[]),...(a.pk||[])],q=s.cust.filter(c=>c.st==='wait').sort((x,y)=>x.p-y.p).flatMap(c=>c.o).filter(x=>x.startsWith('hb:')).map(x=>x.slice(3)).find(f=>{if(!L.includes(f))return 0;const i=H.indexOf(f);if(i>=0){H.splice(i,1);return 0}return 1});return q||(a.pk&&a.pk[0])||L[0]};
function fryAct(s,a,h,hu){if(h&&h.k!=='bag')return null;const ob=oilBad(s,a);if(a.tn===1)return{do:'굴리기'};if(a.tn===3)return{do:'바르기'};const c=a.c||[],w=a.w||[];if(!h||h.c.length<mxOf(h))for(const q of s.cust.filter(q=>q.st==='wait').sort((x,y)=>x.p-y.p)){const l=left(q.o,h?h.c:[]);const f=l&&fryL(s,a).find(f=>l.includes('hb:'+f)&&c.includes(f));if(f)return{take:f}}
  if(a.mk)return{do:fSteps(a.mk.l)[a.mk.i][0]};if(ob)return c.length?{take:c[0]}:null;if(hu&&!w.length&&!h&&fryL(s,a).length){const L=fryL(s,a),d=s.cust.some(q=>q.st==='wait'&&q.o.some(x=>x.startsWith('hb:')&&L.includes(x.slice(3))&&!c.includes(x.slice(3))));if(c.length&&(!d||c.length>7))return{take:c[0]}}if(hu&&!w.length&&!h&&fryL(s,a).length)return fryL(s,a).length>1?{pick:1,do:'맛 고르기'}:{do:fSteps(fryL(s,a))[0][0],new:[fryL(s,a)[0],fryL(s,a)[0]]};let miss=fryL(s,a).flatMap(f=>Array(Math.max(0,2-c.filter(x=>x===f).length-w.filter(x=>x===f).length)).fill(f));if(miss.length&&!w.length){const G=f=>f==='sotteok',d=s.cust.filter(q=>q.st==='wait').sort((x,y)=>x.p-y.p).flatMap(q=>q.o).filter(x=>x.startsWith('hb:')).map(x=>x.slice(3)).find(f=>miss.includes(f))||miss[0];miss=miss.filter(f=>G(f)===G(d));return{do:fSteps(miss)[0][0],new:miss}}if(c.length&&(!h||h.c.length<mxOf(h)))return{take:c[0]};return null}
export const CARDS={
  custard:{shop:'bung',t:'슈크림 붕어빵',d:'새 메뉴 · 900원',g:'fish:custard',st:'custard',menu:'fish:custard'},
  sweet:{shop:'bung',t:'고구마 붕어빵',d:'새 메뉴 · 1,000원',g:'fish:sweet',st:'sweet',menu:'fish:sweet'},
  pz:{shop:'bung',t:'피자 붕어빵',d:'새 메뉴 · 1,200원',g:'fish:pz',st:'pz',menu:'fish:pz'},
  fire:{t:'센 불',d:'굽기 20% 빨라짐',g:'fire',max:2},
  thick:{shop:'bung',t:'두꺼운 불판',d:'타기까지 12초 더',g:'pan',max:2},
  regular:{t:'단골 손님',d:'참을성 15% 증가',g:'heart',max:2},
  rumor:{t:'맛집 소문',d:'손님 15% 증가 · 단가 20% 증가',g:'coin',max:3},
  shoes:{t:'편한 운동화',d:'이동 속도 10% 증가',g:'shoe',max:2},
  jar:{t:'팁 항아리',d:'팁 40% 증가',g:'jar',max:2},
  bonus:{shop:'bung',t:'서비스 하나 더',d:'손님 4명마다 서비스 · 팁 2배',g:'bonus',max:2},
  crisp:{shop:'bung',t:'바삭한 꼬리',d:'틀에서 바로 담으면 개당 +200원',g:'crisp',max:2},
  cat:{t:'길고양이',d:'손님이 온 뒤 10초 동안 참을성 유지',g:'cat'},
  radio:{t:'라디오',d:'새 노래 · 참을성 20% 증가',g:'radio'},
  snow:{t:'첫눈 오는 날',d:'오늘 하루만 단가 30% 증가',g:'snow'},
};
export const GOODS={bung:[['flipper',6000,'자동 뒤집개','틀 하나에 붙음'],['warmer',8000,'보온 진열대','붕어빵 · 핫바 · 떡볶이 · 호떡 보관'],['picker',14000,'집게 로봇','틀 · 튀김기 · 떡볶이 · 호떡 옆에 두면 진열대로'],['freezer',20000,'냉동 보관대','12개까지 다음 날로 넘김'],['belt',1000,'벨트','화살표 쪽으로 옮김'],['pourer',18000,'반죽 기계','옆 틀에 반죽 자동'],['filler',24000,'속 넣는 기계','틀에 가까운 통의 속만 넣음 · 돌리기'],['packer',45000,'자동 포장기','진열대 · 냄비 · 튀김기에서 주문대로 포장'],['robo',55000,'서빙 로봇','포장된 봉투를 손님에게'],['mold',15000,'붕어빵 틀','한 번에 2개 · 오래 두면 탐'],['mold2',24000,'안 타는 붕어빵 틀','한 번에 2개 · 안 탐'],['batter',0,'반죽','공짜로 다시 놓기'],['bean',0,'팥','공짜로 다시 놓기'],['custard',0,'슈크림','공짜로 다시 놓기'],['sweet',0,'고구마 속','공짜로 다시 놓기'],['pz',0,'피자 속','공짜로 다시 놓기'],['bin',0,'쓰레기통','공짜로 다시 놓기'],['serve',0,'손님 창구','가장자리 아무 데나'],['pc',0,'배달 컴퓨터','배달 콜을 받음'],['fryer',9000,'핫바 튀김기','고추맛 치즈맛 골라서 만들기'],['fryer2',9000,'소떡 튀김기','소떡소떡만 만들기'],['oden',6000,'어묵 냄비','하나 더'],['spicy',6000,'매운 오뎅 냄비','하나 더'],['tteok',12000,'떡볶이 철판','하나 더'],['hotteok',9000,'호떡 철판','하나 더'],['counter',2000,'조리대','물건 놓는 곳']]};
for(const k in SHOPDEF){const d=SHOPDEF[k];GOODS[k]=[...(d.kind==='buffet'||d.kind==='room'?[]:[['warmer',10000,'음식 진열대','다 된 음식을 넣어 보관'],['picker',18000,'집게 로봇','조리 기구 옆에 두면 꺼내서 진열대로']]),...(d.kind==='buffet'?[]:[['packer',45000,'자동 포장기','4단계 기구에서 주문대로 담음'],['robo',55000,'서빙 로봇',d.kind==='table'?'나르고 테이블도 치움':'담아 둔 것을 손님에게']]),...d.menu.filter(m=>!isDk(m)).map(m=>[m,Math.round((MENU[m].z?26000:9000)*d.pm/1000)*1000,MENU[m].z?MENU[m].n.replace(' 열쇠','')+' 하나 더':MENU[m].n+' 기구',MENU[m].z?'손님을 더 받음':'한 대 더']),['counter',2000,'조리대','물건 놓는 곳'],['serve',0,d.kind==='table'?'손님 테이블':'손님 자리','공짜로 다시 놓기'],...(d.kind==='buffet'?[['tray',0,'음식 칸','음식을 채워 두는 칸 · 공짜']]:[]),...(k==='pizza'?[['decov',0,'화덕 장식','네 칸 · 공짜로 다시 놓기']]:[]),...(k==='burger'||k==='tang'?[]:[['decow',0,'벽 장식','공짜로 다시 놓기']]),['bin',0,'쓰레기통','공짜로 다시 놓기'],['pc',0,'배달 컴퓨터','배달 콜을 받음'],['deco1',0,'화분','공짜로 다시 놓기']].filter((g,i,A)=>A.findIndex(q=>q[0]===g[0])===i)}
export const DIR=[[0,-1],[1,0],[0,1],[-1,0]];
export const HOT={warmer:8,freezer:12};// 진열대 속 이름: 붕어빵은 맛만(bean), 나머지는 메뉴 이름 그대로(hb:chili, tteok)
const sideIn=f=>f.startsWith('hb:')||(!!TWO[f]&&!BAL.two[f].z&&f!=='towel');export const pickable=t=>t==='mold'||t==='fryer'||(!!TWO[t]&&sideIn(t));export const iK=f=>sideIn(f)||f.startsWith('fish:')?f:'fish:'+f;const cK=x=>x.startsWith('fish:')?x.slice(5):x,canIn=(a,x)=>x.startsWith('fish:')||(a.t==='warmer'&&sideIn(x));
const isHot=a=>!!a&&!!HOT[a.t],hcap=a=>HOT[a.t]+(a.cx||0);
// 봉투를 든 채 진열대 앞에 섬: 손님 주문에 모자란 게 있으면 더 담고, 아니면 봉투 속 붕어빵을 진열대에 넣음
const warmWant=(s,a,h)=>!!a.c.length&&h.c.length<mxOf(h)&&s.cust.some(c=>c.st==='wait'&&(left(c.o,h.c)||[]).some(x=>a.c.includes(cK(x)))),warmIn=(s,a,h)=>!!h&&h.k==='bag'&&h.c.some(x=>canIn(a,x))&&a.c.length<hcap(a)&&!warmWant(s,a,h);
export const ROT={belt:1,filler:1};
// 속 재료. 기계는 왼쪽 통=팥, 오른쪽 통=슈크림, 앞뒤는 메뉴에 있는 속을 알아서
export const FILLS=['bean','custard','sweet','pz'];const isFill=k=>FILLS.includes(k);
export const fillFor=(s,a,m)=>{const q=(m-(a.d||0)+4)%4,n=s.menu.filter(f=>f.startsWith('fish')).length;return n<2?'bean':q===1&&s.menu.includes('fish:custard')?'custard':q===3?'bean':''};
// 고구마·피자를 맡은 기계(앞뒤로 틀을 둔 것)가 하나도 없으면, 한쪽만 넣는 기계가 주문이 왔을 때만 대신 넣어 줌
export const extraFill=s=>{const fl=s.menu.filter(f=>f.startsWith('fish:')).map(f=>f.slice(5)),cov=new Set,fm=new Set;let free=0;
  for(const k in s.tiles)if(s.tiles[k].t==='filler'){const[x,y]=k.split(',').map(Number);for(let d=0;d<4;d++){const q=key(x+DIR[d][0],y+DIR[d][1]);if(s.tiles[q]?.t!=='mold')continue;fm.add(q);const f=fillFor(s,s.tiles[k],d);if(!f)return[];cov.add(f)}}
  for(const k in s.tiles)if(s.tiles[k].t==='mold'&&!fm.has(k))free=1; // 사람이 따로 굽는 틀이 있으면 팥·슈크림은 고른 대로만
  return fl.filter(f=>!cov.has(f)&&(!free||f==='sweet'||f==='pz'))};
// 기계가 일을 못 하는 까닭(이름표에 빨갛게)
export function machWhy(s,k){const a=s.tiles[k];if(!a||(s.shop!=='bung'&&a.t!=='picker'))return'';const T=s.tiles,[x,y]=k.split(',').map(Number),nb=t=>DIR.some(([p,q])=>T[key(x+p,y+q)]?.t===t),any=t=>Object.values(T).some(q=>t.includes(q.t));
  if(['pourer','filler'].includes(a.t)&&!nb('mold'))return'틀 옆에 두기';if(a.t==='picker'&&!DIR.some(([p,q])=>pickable((s.tiles[key(x+p,y+q)]||{}).t)))return s.shop==='bung'?'틀이나 튀김기 옆에 두기':'조리 기구 옆에 두기';if((a.t==='packer'||a.t==='picker')&&!any(['warmer','freezer']))return'진열대 필요';if(a.t==='robo'&&!any(['packer']))return'포장기 필요';return''}
// 튀김 기름: 여러 번 튀기면 거메짐. 헌 기름을 빼고(1) 새 기름을 부음(2)
export const OILN=6,isFry=a=>!!a&&(a.t==='fryer'||(MENU[a.t]||{}).b==='fry');
const oilIdle=a=>a.t==='fryer'?!a.w&&!a.mk&&!a.tn:a.st==='e'&&!(a.rp>0);
export const oilBad=(s,a)=>isFry(a)&&((a.ol||0)>=OILN||a.od)&&oilIdle(a);
const oilUse=(s,a,E)=>{if(auLv(s,a.t)>3){a.ol=0;return}a.ol=(a.ol||0)+1;if(a.ol===OILN)E('oilb')};
function oilPut(s){const T=s.tiles,F=Object.keys(T).filter(k=>isFry(T[k])),O=Object.keys(T).filter(k=>T[k].t==='oilc');if(!F.length){for(const k of O){const[x,y]=k.split(',').map(Number);if(x&&y&&x<W-1&&y<H-1)delete T[k];else T[k]={t:'counter'}}return}if(O.length||Object.values(s.players).some(p=>p.lift&&p.lift.t==='oilc'))return;const pt=k=>k.split(',').map(Number),[fx,fy]=pt(F[0]),C=Object.keys(T).filter(k=>T[k].t==='counter'&&!T[k].i&&(!T[k].fix||s.shop==='bung')&&pt(k)[1]>0).sort((a,b)=>{const d=k=>{const[x,y]=pt(k);return Math.hypot(x-fx,y-fy)};return d(a)-d(b)});if(C[0])T[C[0]]={t:'oilc'}}
const priceOf=(s,t)=>(GOODS[s.shop].find(g=>g[0]===t)||[])[1]||0;
export const PREP={lettuce:'lettuce_c',tomato:'tomato_c'};
const PLATEOK=['bun','patty','lettuce_c','tomato_c','cheese_c'];
const SUP={oilc:'oil',batter:'batter',bean:'bean',custard:'custard',sweet:'sweet',pz:'pz',bag:'bag',bun:'bun',pattyraw:'pattyraw',lettuce:'lettuce',tomato:'tomato',cheese:'cheese_c'};
const key=(x,y)=>x+','+y;
// 뼈대가 따로 있는 가게
function planTiles(shop){const t={},P=PLAN;for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(x&&y&&x<W-1&&y<H-1)continue;const w=P.wall(x,y);t[key(x,y)]=w==='w'?{t:'decow',fix:1}:{t:'counter',...(y===0||x===0||x===W-1?{fix:0}:{})}}
  for(const[x,y]of[[W-1,0],[0,H-1],[W-1,H-1]])t[key(x,y)]={t:'decow',fix:1};t['0,0']={t:'deco0',fix:1};for(const[x,y]of P.solid||[])t[key(x,y)]={t:'decov',fix:1};for(const[x,y]of P.mid)t[key(x,y)]={t:'counter'};for(const[x,y]of P.bag)t[key(x,y)]={t:'counter'};t[key(...P.bin)]={t:'bin'};t[key(...P.pc)]={t:'pc'};(P.lau||[]).forEach((q,i)=>t[key(...q)]={t:['lwash','ldry','cartp'][i],fix:1,i:null,st:'e',n:0,p:0});seats(t,shop);for(const k in t)if(t[k].fix===0)delete t[k].fix;return t}
// 넓히거나 뼈대가 바뀌면 새 틀에 기구를 다시 놓음
function replan(s,oW,oH){let cn=0;if(oW)for(const k in s.tiles)if(s.tiles[k].t==='counter'){const[x,y]=k.split(',').map(Number);if(x&&y&&x<oW-1&&y<oH-1)cn++}const L=Object.values(s.tiles).filter(a=>!isIg(a.t)&&!['counter','serve','tray','bag','oilc','bin','pc','cartp','lwash','ldry'].includes(a.t)&&!a.t.startsWith('deco'));s.tiles=planTiles(s.shop);for(const a of L){const k=addStation(s,a.t);if(k){if(a.d!=null)s.tiles[k].d=a.d}else s.money+=priceOf(s,a.t)}for(cn-=PLAN.mid.length;cn>0;cn--){const k=freeTile(s);if(k)s.tiles[k]={t:'counter'}}}
export function baseTiles(shop){
  if(PLAN)return planTiles(shop);
  const t={};
  const ty=topY(shop),by_=botY(shop);for(let x=0;x<W;x++){t[key(x,ty)]={t:'counter',fix:1};t[key(x,by_)]={t:'counter'};}
  for(let y=1;y<H-1;y++){t[key(0,y)]={t:'counter'};t[key(W-1,y)]={t:'counter'};}
  seats(t,shop);
  [[0,0],[W-1,0],[0,H-1],[W-1,H-1]].forEach(([x,y],i)=>t[key(x,y)]={t:'deco'+i,fix:1});
  for(const k in SHOPS[shop].map)t[k]={t:SHOPS[shop].map[k]};
  return t;
}
// 벽: 손님 쪽 줄은 새로 놓고, 나머지 벽은 빈 곳만 조리대로 채움
function seats(t,shop){SPOS.forEach(([x,y],i)=>t[key(x,y)]={t:'serve',slot:i,fix:1});if(kindOf(shop)==='table')t[key(W>>1,0)]={t:'decog',fix:1};if(kindOf(shop)==='buffet')for(let x=1;x<W-1;x++)if(!SLOTS.includes(x))t[key(x,0)]={t:'tray',fix:1,n:0}}
function rim(t,shop){const ty=topY(shop),by_=botY(shop);for(let x=1;x<W-1;x++){t[key(x,ty)]={t:'counter',fix:1};t[key(x,by_)]=t[key(x,by_)]||{t:'counter'}}for(let y=1;y<H-1;y++){t[key(W-1,y)]=t[key(W-1,y)]||{t:'counter'};t[key(0,y)]=t[key(0,y)]||{t:'counter'}}
  seats(t,shop);t['0,0']={t:'deco0',fix:1};t[key(W-1,0)]={t:'deco1',fix:1};return t}
// 양쪽 벽에 한 벌씩: 한쪽에만 있으면 맞은편 빈 조리대에도 놓음
const PAIR=['batter','bean','custard','sweet','pz'];
function pair(s,t){const on=x=>{for(let y=1;y<H-1;y++)if(s.tiles[key(x,y)]?.t===t)return true;return false},free=x=>{for(let y=1;y<H-1;y++)if(s.tiles[key(x,y)]?.t==='counter')return key(x,y)};
  for(const x of[0,W-1])if(!on(x)){const k=free(x);if(k)s.tiles[k]={t,i:null,p:0,n:0}}}
// 좁던 가게(9x7~15x9) 저장을 넓은 가게로 옮김. 안쪽 기구는 모양 그대로 한 칸씩 안으로
function widen(v){const[oW,oH]=[[9,7],[11,7],[13,8],[15,9]][v.lv||0],t={};for(const k in v.tiles){const[x,y]=k.split(',').map(Number);if(y===0||v.tiles[k].t.startsWith('deco'))continue;t[key(x===0?0:x===oW-1?W-1:x+1,y===oH-1?H-1:y+1)]=v.tiles[k]}
  t[key(0,H-1)]={t:'deco2',fix:1};t[key(W-1,H-1)]={t:'deco3',fix:1};v.tiles=rim(t,'bung');for(const q of PAIR)if(Object.values(v.tiles).some(a=>a.t===q))pair(v,q);v.w='11';return v}
export function newGame(shop,save){setSize(save&&save.lv,shop);
  const s={shop,phase:'prep',day:1,money:0,cards:{},menu:[...SHOPS[shop].menu],tiles:baseTiles(shop),
    players:{},cust:[],time:0,rev:0,served:0,lost:0,combo:0,bestCombo:0,team:0,love:0,loveT:0,spawnT:2,nid:1,ev:[],evn:0,pick:null,ready:{},best:0,lv:0,dm:0,ez:0,hard:0,slow:1,up:{},dz:DZ0(shop),loc:0,own:{},staff:[],bank:B0(),rec:{rev:0,served:0,combo:0,day:1,tot:0},mst:0,mb:1,seed:(Math.random()*1e9)|0};
  if(save){save=JSON.parse(JSON.stringify(save));if(save.w==='9c'&&shop==='bung')widen(save);if(flipOf(shop)&&Object.entries(save.tiles||{}).some(([k,a])=>a.t==='serve'&&k.endsWith(',0'))){const t={};for(const k in save.tiles){const[x,y]=k.split(',').map(Number);t[key(x,H-1-y)]=save.tiles[k]}save.tiles=t}if(save.w!=='11'){const old=Object.values(save.tiles||{}).map(t=>t.t);delete save.tiles;Object.assign(s,save);const cnt=t=>Object.values(s.tiles).filter(a=>a.t===t).length;for(const t of new Set(old)){if(t==='counter'||t==='serve'||t.startsWith('deco'))continue;const n=old.filter(o=>o===t).length;while(cnt(t)<n&&addStation(s,t));}}else Object.assign(s,save);delete s.cards.oden;if(!s.rec.rev&&s.best)s.rec.rev=s.best;s.rec.day=Math.max(s.rec.day,s.day);if(!s.sk)s.sk={h:s.rec.tot||0,g:s.rec.tot||0};for(const a of s.lifts||[])if(a.t==='serve'){const k=Object.keys(s.tiles).find(k=>rimK(k)&&s.tiles[k].t==='counter');if(k)s.tiles[k]=a}else if(a.t==='decov')ovAny(s);else putAnywhere(s,a);delete s.lifts;if(shop==='bung'){const F=Object.values(s.tiles).filter(a=>a.t==='fryer'),hb=s.menu.includes('hb:chili'),so=s.menu.includes('hb:sotteok');for(const a of F)if(a.so==null&&hb!==so)a.so=so?1:0;if(hb&&so&&F.length&&F.every(a=>a.so==null)){F[0].so=0;if(F[1])F[1].so=1;else{const k=addStation(s,'fryer');if(k)s.tiles[k].so=1;else delete F[0].so}}}}
  seatSync(s);
  for(const k in s.tiles)if(s.tiles[k].t==='bag'){const[x,y]=k.split(',').map(Number);if(x&&y&&x<W-1&&y<H-1&&shop==='bung')delete s.tiles[k];else s.tiles[k]={t:'counter'}}
  for(const k in s.tiles){const a=s.tiles[k];if(a.t==='filler'&&a.d==null){const[x,y]=k.split(',').map(Number),m=DIR.findIndex(([p,q])=>s.tiles[key(x+p,y+q)]?.t==='mold');a.d=m<0?0:m}}
  LAB_.labReg(s);pcPut(s);if(!save&&shop!=='bung')for(const m of s.menu)for(let i=0;i<freeN(s,m);i++)addStation(s,m);
  if(save&&SHOPDEF[shop]){const D=SHOPDEF[shop],g=s.menu.filter(m=>MENU[m]&&!D.menu.includes(m));if(g.length){s.phase='prep';for(const m of g){dropSt(s,m);s.menu=s.menu.filter(x=>x!==m)}for(const m of D.st)if(s.menu.length<3&&!s.menu.includes(m)){s.menu.push(m);if(!Object.values(s.tiles).some(a=>a.t===m))addStation(s,m)}}}
  if(PLAN&&save&&save.pl!==PLV)replan(s);retray(s);{const dk=(SHOPDEF[shop]||{}).dk;if(dk){if(!save)s.menu.push(...dk);else if(!save.dkv){if(s.menu.includes('cola')){s.phase='prep';dropSt(s,'cola');s.menu=s.menu.filter(m=>m!=='cola')}for(const k of dk)if(!s.menu.includes(k))s.menu.push(k)}s.dkv=1}}if(s.ing==null||!save)s.ing=save?1:globalThis.NOING?0:1;if(save){s.igm=save.igm;s.igf=save.igf}ensureIng(s);s.igm=s.igf=1;oilPut(s);resetDay(s);return s;
}
const slim=a=>{const o={t:a.t};if(a.d!=null)o.d=a.d;if(a.ry)o.ry=a.ry;if(a.fx)o.fx=1;if(a.nb)o.nb=1;if(a.so!=null)o.so=a.so;if(a.slot!=null)o.slot=a.slot;if(a.w)o.w=1;if(a.t==='freezer'&&a.c&&a.c.length)o.c=[...a.c];return o};
export const recOf=s=>s.phase!=='open'?s.rec:{rev:Math.max(s.rec.rev,s.rev),served:Math.max(s.rec.served,s.served),combo:Math.max(s.rec.combo,s.bestCombo),day:s.rec.day,tot:(s.rec.tot||0)+s.served};
export const saveOf=s=>{const tiles={};for(const k in s.tiles){const a=s.tiles[k];tiles[k]=slim(a);if(a.fix)tiles[k].fix=1;if(a.slot!=null)tiles[k].slot=a.slot}
  return{w:'11',...(s.mv?{mv:1}:{}),...(s.hp&&Object.keys(s.hp).length?{hp:s.hp}:{}),mx:s.mx||[],nopc:s.nopc||0,...(s.lab&&s.lab.length?{lab:s.lab}:{}),shop:s.shop,day:s.day,money:s.money,cards:s.cards,menu:s.menu,tiles,best:s.best,lv:s.lv,dm:s.dm,ez:s.ez,hard:s.hard,slow:s.slow,ing:s.ing,igm:s.igm,igf:s.igf,dkv:s.dkv,up:s.up,...(s.fly?{fly:s.fly}:{}),...(s.rib?{rib:s.rib}:{}),...(s.bt?{bt:s.bt}:{}),...(s.crd?{crd:s.crd}:{}),dz:s.dz,...wtSave(s),own:s.own,staff:(s.staff||[]).map(({id,name,v,role,on,lv,xp,jobs,md,wk,tr,ed,edd,mn,ps})=>({id,name,v,role,on,lv,xp,...(ps?{ps}:{}),md:Math.round(md??70),wk:wk||0,tr:tr||0,...(jobs?{jobs}:{}),...(ed?{ed}:{}),...(mn&&mn.length?{mn}:{}),...(edd!=null?{edd}:{})})),bank:s.bank,...(s.rg?{rg:s.rg}:{}),rv:s.rv||[],mst:s.mst,mb:s.mb,loc:s.loc||0,pl:PLV,sk:s.sk||{},...(s.led&&s.led.length?{led:s.led}:{}),rec:recOf(s),safe:s.safe||null,vp:s.vp||{},vl:s.vl||[],lifts:Object.values(s.players).filter(p=>p.lift).map(p=>slim(p.lift)),pick:s.phase==='pick'?s.pick:null}};
function rnd(s){s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function resetDay(s){
  qReset(s);s.cust=[];s.floor=[];s.time=0;s.rev=0;s.tips=0;s.served=0;s.lost=0;s.combo=0;s.bestCombo=0;s.team=0;s.love=0;s.loveT=0;s.spawnT=2;s.ready={};s.dirtyQ=[];s.rush=0;s.fs=(s.seed^0x5bd1e995)|0;s.fx=[];s.funT=FUN.at;s.dark=0;s.buzz=0;s.sch=0;s.schN=0;s.tmd=0;s.tmn=0;s.gb=0;s.gbd=0;s.calls=[];s.dlv=[];s.dd=null;s.dfee=0;s.callT=callOf(s).at;s.cid=1;for(const i in s.players){s.players[i].pc=0;s.players[i].fy=null}s.sold={};if(!s.ms||s.ms.day!==s.day||(s.ms.f&&!s.menu.includes(s.ms.f)))s.ms=mission(s);s.ms.ok=0;s.stat={burnt:0,wrong:0,noplate:0};
  capSync(s);for(const k in s.tiles){const a=s.tiles[k];a.i=null;a.p=0;a.cd=0;delete a.bl;if(a.t==='warmer'){a.c=[];a.gd=0}if(TWO[a.t]){a.st='e';a.n=0;a.gd=0;a.rp=0;a.res=0;a.by={};if(BAL.two[a.t].z){a.st='d';a.n=1}}if(a.t==='cartp'){a.i={k:'cart',n:LAU.start,d:0};a.i2=Object.keys(s.players).length>1?{k:'cart',n:LAU.start,d:0}:null}if(a.t==='lwash'||a.t==='ldry'){a.st='e';a.n=0}if(a.t==='tray'){a.n=3;a.gd=0}if(a.t==='serve')a.dt=0;if(a.t==='freezer')a.c=a.c||[];if(a.t==='robo')a.b=botAt(k);
    if(isFry(a)){a.ol=0;a.od=0}if(a.t==='mold'){a.st='empty';a.n=0;a.f=null;a.gd=0}
    if(a.t==='plates')a.n=BAL.plates;if(a.t==='sink')a.n=0;if(POT[a.t])a.n=BAL.oden.max;if(a.t==='fryer'){a.c=[];a.w=null;a.o=0;a.mk=null;a.tn=0;a.g=0}}
  for(const id in s.players){s.players[id].hold=null;s.players[id].sb=null;s.players[id].bk=null}
  for(const w of s.staff||[]){w.hold=null;w.tk=null;w.cd=0;w.mv=0;standBy(s,w)}PP.resetDay(s)
}
export const freshDay=resetDay;
// 재밌는 일과 배달은 다른 주사위를 씀(장사 난이도 셈이 안 흔들리게)
function rf(s){s.fs=(s.fs+0x6D2B79F5)|0;let t=Math.imul(s.fs^s.fs>>>15,1|s.fs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const pmOf=s=>(SHOPDEF[s.shop]||{pm:1}).pm*payX(s),gift=(s,v,x,y,id,k)=>{v=Math.round(v/100)*100;s.rev+=v;s.tips+=v;emit(s,'gift',{v,x,y,id,w:k})};
const reach=(s,L)=>{const p=s.players.h||Object.values(s.players)[0];if(!p)return L;const seen=new Set,q=[[Math.floor(p.x),Math.floor(p.y)]];seen.add(q[0]+'');while(q.length){const[x,y]=q.pop();for(const[a,b]of DIR){const n=[x+a,y+b];if(!seen.has(n+'')&&!solid(s,...n)){seen.add(n+'');q.push(n)}}}const r=L.filter(c=>seen.has(c+''));return r.length?r:L};
const opens=s=>{const L=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!solid(s,x,y))L.push([x,y]);return L};
function funStep(s,dt){SH_.step(s,dt,emit);const cl=s.time>dayLen(s)-12;
  if(!cl&&s.day>1&&!s.fx.some(f=>f.k!=='coin')&&(s.funT-=dt)<=0){s.funT=FUN.gap[0]+rf(s)*(FUN.gap[1]-FUN.gap[0]);const L=opens(s),wide=L.filter(([x,y])=>DIR.every(([a,b])=>!solid(s,x+a,y+b))),side=L.filter(([x,y])=>(x===1||x===W-2)&&y>1&&y<H-2),pick=l=>l[Math.floor(rf(s)*l.length)],q=rf(s);let k=q<.5?'spill':'cat',c=pick(k==='spill'?wide:k==='fuse'?reach(s,side):L);if(!c)return;
    const f={id:s.cid++,k,x:c[0]+.5,y:c[1]+.5,t:0,p:0};if(k==='cat'){const m=s.menu;f.o=m[Math.floor(rf(s)*m.length)]}if(k==='fuse')s.dark=1;s.fx.push(f);emit(s,'fun',{w:k,x:f.x,y:f.y})}
  for(const f of s.fx){f.t+=dt;const F=FUN[f.k];
    if(f.k==='cat'){if(!f.g||Math.hypot(f.g[0]-f.x,f.g[1]-f.y)<.12){const n=DIR.map(([a,b])=>[Math.floor(f.x)+a,Math.floor(f.y)+b]).filter(([x,y])=>x>0&&y>0&&x<W-1&&y<H-1&&!solid(s,x,y)),far=c=>Math.min(9,...Object.values(s.players).map(p=>Math.hypot(p.x-c[0]-.5,p.y-c[1]-.5)))+rf(s)*2.2+((f.l&&f.l[0]===c[0]&&f.l[1]===c[1])?-3:0);n.sort((a,b)=>far(b)-far(a));f.l=[Math.floor(f.x),Math.floor(f.y)];f.g=n[0]?[n[0][0]+.5,n[0][1]+.5]:null}
      if(f.g){const dx=f.g[0]-f.x,dy=f.g[1]-f.y,d=Math.hypot(dx,dy)||1,v=Math.min(d,F.spd*dt);f.x+=dx/d*v;f.y+=dy/d*v;f.r=Math.atan2(dx,dy)}
      for(const i in s.players){const p=s.players[i];if(isHum(i)&&Math.hypot(p.x-f.x,p.y-f.y)<.8){f.t=1e3;gift(s,F.pay*pmOf(s),f.x,f.y,i,'cat');break}}}
    if(f.k==='coin')for(const i in s.players){const p=s.players[i];if(isHum(i)&&f.t>.5&&Math.hypot(p.x-f.x,p.y-f.y)<.62){f.t=1e3;gift(s,F.pay*pmOf(s),f.x,f.y,i,'coin');break}}
    if(f.k==='spill')for(const i in s.players){const p=s.players[i];if(isHum(i)&&!p.sl&&(p.mv||0)>.55&&Math.hypot(p.x-f.x,p.y-f.y)<.42&&(p.slc||0)<s.time){p.sl=.55;p.slc=s.time+2.5;emit(s,'slip',{x:p.x,y:p.y,id:i})}}}
  for(const i in s.players){const p=s.players[i];if(p.sl)p.sl=Math.max(0,p.sl-dt)}
  if(s.fx.some(f=>f.t>=FUN[f.k].life)){if(s.fx.some(f=>f.k==='fuse'&&f.t>=FUN.fuse.life))s.dark=0;s.fx=s.fx.filter(f=>f.t<FUN[f.k].life)}
  if(s.buzz>0)s.buzz=Math.max(0,s.buzz-dt)}
// 가까이 있는 닦을 것·올릴 것
export const funNear=(s,p)=>s.phase!=='open'?null:(s.fx||[]).find(f=>FUN[f.k].tap&&Math.hypot(f.x-p.x-p.dx*.2,f.y-p.y-p.dy*.2)<(f.k==='fuse'?1.15:.95))||null;
// ── 배달 콜
const memoOf=(s,o)=>{const r=rf(s),q=rf(s);if(!o.some(x=>CHK[x]))return{m:Math.floor(r*MEMO.length)};if(q<NOMU.p)return{m:0,ck:1,nm:1};return q<.75?{m:1+Math.floor(r*(MEMO2.length-1)),ck:1}:{m:Math.floor(r*MEMO.length)}};
export const memoT=c=>(c.ck?MEMO2:MEMO)[c.m]||'';
function callStep(s,dt,cfg){if(!Object.values(s.tiles).some(a=>a.t==='pc'))return;for(const c of s.calls)c.p-=dt;if(s.calls.some(c=>c.p<=0))s.calls=s.calls.filter(c=>c.p>0);
  if(s.time<dayLen(s)-45&&(s.callT-=dt)<=0){const cl=callOf(s);s.callT=cl.gap[0]+rf(s)*(cl.gap[1]-cl.gap[0]);if(s.calls.length<cl.list){const DR=s.menu.filter(isDk),F0=s.menu.filter(m=>m!=='beer'&&!isDk(m)),M=F0.length?F0:DR,o=[],n=2+Math.floor(rf(s)*2),pick=()=>M[Math.floor(rf(s)*M.length)];for(let i=0;i<n;i++){const k=[...new Set(o)],l=(k.length>1?k:M).filter(m=>!(MENU[m]&&MENU[m].z));if(l.length)o.push(l[Math.floor(rf(s)*l.length)])}if(DR.length&&o.length&&M!==DR&&rf(s)<.7)o.push(DR[Math.floor(rf(s)*DR.length)]);if(s.shop==='chick'&&o.length>2){const q=RE_.fix(s,o,rf);o.splice(0,9,...q)}
      if(o.length){const v=Math.round(o.reduce((a,k)=>a+priceIt(s,k),0)*CALL.pay*payX(s)/100)*100;s.calls.push({id:s.cid++,o,v,p:CALL.ttl,km:+(.4+rf(s)*2.8).toFixed(1),...memoOf(s,o)});emit(s,'call',{})}}}
  for(const d of s.dlv){d.t+=dt;if(d.st==='go'&&d.t>=CALL.ride){const u=new Set(s.cust.filter(c=>c.st!=='happy'&&c.st!=='angry').map(c=>c.slot));for(const k in s.tiles)if(s.tiles[k].dt)u.add(s.tiles[k].slot);const V=new Set(Object.values(s.tiles).filter(a=>a.t==='serve').map(a=>a.slot)),f=SPOS.map((_,i)=>i).filter(i=>!u.has(i)&&V.has(i));if(f.length){d.st='in';s.cust.push({id:s.nid++,slot:f[f.length-1],o:dLeft(d),p:400,pm:400,st:'come',t:0,v:7+d.id*13,sp:'rider',d:d.id,...(d.nm?{nm:1}:{})})}}}}
export {ALCO,isAlc,GIM,isDk,MEMO,MEMO2,CHK,IG,NEED,igName};
function shelfStep(s){for(const d of s.dlv){if(!d.rdy)continue;const c=s.cust.find(c=>c.d===d.id&&c.st==='wait');if(c&&c.t>1.1){c.o=[...d.o];const[x,y]=SPOS[c.slot];serve(s,null,c,d.rdy,(e,o)=>emit(s,e,{x:x+.5,y:y+.5,shelf:1,...o}));d.rdy=null;d.st='out'}}}
// 손에 든 봉투와 내용이 맞는 배달(먼저 받은 것부터). 치킨무 뺀 봉투는 그 요청부터
// 배달은 하나씩 올려도 됨. 다 모이면 저절로 나감
const dLeft=d=>left(d.o,d.pt&&d.pt.c)||[];
export const tagFor=(s,h)=>{const H=inOf(h);if(!H||!H.length)return null;let b=null,bv=0;for(const d of s.dlv||[]){if(d.rdy||d.st==='out')continue;const o=dLeft(d),n=H.filter(x=>{const i=o.indexOf(x);if(i<0)return false;o.splice(i,1);return true}).length;if(!n)continue;const v=n*10+(o.length?0:5)+(!!d.nm===!!h.nm?1:0);if(v>bv){bv=v;b=d}}return b};
function tagPut(s,id,d,x,y){const p=s.players[id],h=p.hold,o=dLeft(d),g=[],r=[];for(const q of inOf(h)){const i=o.indexOf(q);if(i>=0){o.splice(i,1);g.push(q)}else r.push(q)}if(!g.length)return;const t=d.pt||(d.pt={k:'bag',c:[],by:{},gd:0,fr:0,nm:0});merge(t,h);t.by[id]=1;t.gd+=h.gd||0;t.fr+=h.fr||0;t.nm+=h.nm||0;if(h.fm)t.fm=h.fm;t.c.push(...g);p.hold=r.length?{...h,k:'bag',c:r,gd:0,fr:0,nm:0}:null;if(!o.length){d.rdy=d.pt;return emit(s,'tag',{x,y,id,no:d.no})}const c=s.cust.find(c=>c.d===d.id);if(c)c.o=o;emit(s,'part',{x,y,id,n:o.length,dl:1})}
// 배달 수수료: 중개 수수료(가게가 작으면 적게)와 가게가 내는 배달비. 배달비는 주문값의 1/4까지만
export const DFEE=[[.02,1900],[.068,2100],[.078,2400],[.078,3400]];
export const dFee=(s,v)=>{const[r,b]=DFEE[Math.min(3,s.lv||0)],c=Math.round(v*r/10)*10,d=Math.min(b,Math.floor(v/4/10)*10);return[c,d,c+d]};
// 매출대장: 하루 한 줄. [날, 손님, 음식값, 팁, 배달 수, 배달 매출, 중개 수수료, 배달비, 알바비, 은행, 그 밖에 번 돈, 월세·관리비, 점장 월급, 2층 월세, 다른 가게가 번 돈]
export const MONTH=30;
export function ledger(s,m){const L=(s.led||[]).filter(r=>Math.ceil(r[0]/MONTH)===m),q=i=>L.reduce((n,r)=>n+(r[i]||0),0),inc=q(2)+q(3)+q(10)+q(13)+q(14),fee=q(6)+q(7),out=fee+q(8)+q(9)+q(11)+q(12);return{L,days:L.length,cust:q(1),food:q(2),tip:q(3),dn:q(4),dv:q(5),cut:q(6),ride:q(7),pay:q(8),bank:q(9),etc:q(10),rent:q(11),boss:q(12),ten:q(13),oth:q(14),inc,fee,out,net:inc-out}}
export function callTake(s,cid,who){if(s.phase!=='open')return;const c=s.calls.find(c=>c.id===cid);if(!c)return;if(s.dlv.length>=callOf(s).max)return emit(s,'bad',{id:who,m:'빌지는 '+['','한','두','세'][callOf(s).max]+' 장까지'});s.calls=s.calls.filter(q=>q!==c);s.dno=(s.dno||Math.floor(rf(s)*60)+20)+1;s.dlv.push({id:c.id,no:s.dno,o:c.o,v:c.v,t:0,st:'go',who,m:c.m,...(c.ck?{ck:1}:{}),...(c.nm?{nm:1}:{})});emit(s,'took',{id:who})}
export const pcClose=(s,id)=>{const p=s.players[id];if(p)p.pc=0};
export function emit(s,k,o){s.ev.push({n:++s.evn,k,...o});if(s.ev.length>24)s.ev.shift()}
export function addPlayer(s,id,look,name){s.players[id]={x:id==='h'?3.5:W-3.5,y:2.5,dx:0,dy:1,mv:0,hold:null,lift:null,act:0,busy:0,look,name}}
export function removePlayer(s,id){const p=s.players[id];if(!p)return;
  if(p.hold&&p.hold.k==='plate')returnPlate(s);
  if(p.lift)putAnywhere(s,p.lift);delete s.players[id];delete s.ready[id]}
function returnPlate(s){for(const k in s.tiles)if(s.tiles[k].t==='sink'){s.tiles[k].n++;return}}
// 오늘의 미션 하나: 못 해도 손해 없음
const MS={combo:s=>[Math.min(12,3+Math.floor(s.day/2))],served:s=>[Math.min(26,5+s.day+3*(s.dm||0))],clean:()=>[1],item:s=>{const f=s.menu[Math.floor(rnd(s)*s.menu.length)];return[Math.min(16,3+Math.floor(s.day/2)),f]}};
function mission(s){const ks=s.day<2?['served','combo']:Object.keys(MS).filter(k=>k!=='clean'||s.shop==='bung'),k=ks[Math.floor(rnd(s)*ks.length)],[n0,f]=MS[k](s),e=estCust(s),z=dayCfg(s).size,cap=k==='served'?e*.9:k==='combo'?e*.6:k==='item'?e*(1+z)/2/s.menu.length*.8:n0,n=k==='clean'?n0:Math.max(2,Math.min(n0,Math.floor(cap)));return{k,n,f,day:s.day,r:2000+Math.min(20,s.day)*500}}
export const msNow=s=>{const m=s.ms;return!m?0:m.k==='combo'?s.bestCombo:m.k==='served'?s.served:m.k==='item'?(s.sold||{})[m.f]||0:s.stat.burnt?0:s.served>2?1:0};
export const msText=m=>m.k==='combo'?`콤보 ${m.n}`:m.k==='served'?`손님 ${m.n}명 받기`:m.k==='clean'?'하나도 안 태우기':`${NM[m.f]||'붕어빵'}${isSide(m.f||'fish')?'':' 붕어빵'} ${m.n}개 팔기`;
export const mod=(s,c)=>(s.cards[c]||0)+((s.up||{})[c]||0);
export const spd=s=>BAL.speed*(1+.1*(s.cards.shoes||0)+.12*((s.up||{}).shoes||0));
export const LV=s=>BAL.lvl[s.hard?1:s.slow?2:0];
export function dayCfg(s){const L=LV(s),i=Math.min(s.day,7)-1;let[g,p,z]=BAL.days[i];
  g*=Math.pow(.87,mod(s,'rumor'))*BAL.size[Math.min(s.dm??0,s.lv||0)][4];p*=1.2*(1+.15*mod(s,'regular')+.2*mod(s,'radio')+heatN(s));{const e=s.ez||0;g*=1+.14*e;p*=1+.12*e}
  {const q=locNow(s);if(q)g*=q.gap}g*=(SHOPDEF[s.shop]||{}).gap||1;
  if(Object.keys(s.players).length<2){g*=BAL.solo.gap;p*=BAL.solo.pat}
  g/=s.fly?Math.sqrt(BAL.fly[s.fly][1]):1;g/=s.fm||1;g/=1+.07*(s.rib||0);g*=L.gap;p*=L.pat;z=Math.min(z,L.size);return{gap:Math.max(2,g),pat:Math.max(28,p),size:z}}
export const estCust=s=>Math.min(Math.round(dayLen(s)/dayCfg(s).gap*(s.fly?Math.sqrt(BAL.fly[s.fly][1]):1))+1,Math.round(SLOTS.length*dayLen(s)/16)); // 오늘 올 손님 어림
export function target(s){const i=Math.min(s.day,7)-1;let t=BAL.target[i];t*=BAL.size[Math.min(s.dm??0,s.lv||0)][5];t*=(SHOPDEF[s.shop]||{tg:1}).tg;t*=RE_.GOAL[s.shop]||1;if(Object.keys(s.players).length<2)t*=.6;t*=LV(s).tgt;return Math.max(1000,Math.round(t/500)*500)}
export function solid(s,x,y){return x<0||y<0||x>=W||y>=H||!!s.tiles[key(x,y)]}
const BR=.5;
export function others(s,p,id){const o=[];for(const k in s.players)if(k!==id&&s.players[k]!==p)o.push(s.players[k]);for(const k in s.tiles){const b=s.tiles[k].b;if(b&&b!==p&&!s.tiles[Math.floor(b.x)+','+Math.floor(b.y)])o.push(b)}return o}
const bump=(s,p,id,x,y)=>s.hard&&others(s,p,id).some(q=>{const d=Math.hypot(q.x-x,q.y-y);return d<BR&&d<Math.hypot(q.x-p.x,q.y-p.y)});
// 쓸 일이 있는 기구인지(빈 조리대·장식은 아님)
const gear=(s,x,y)=>{const a=s.tiles[key(x,y)];return !!a&&!a.t.startsWith('deco')&&!(a.t==='counter'&&!a.i)};
const side=(s,p)=>{const X=Math.floor(p.x),Y=Math.floor(p.y);for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]])if((p.dx*a+p.dy*b)>.3&&gear(s,Math.floor(p.x+a*.8),Math.floor(p.y+b*.8)))return[a,b];return null};
// 손을 떼면 바로 앞 기구 가운데로 살짝 붙음
function settle(s,p,dt,id){const q=side(s,p);if(!q)return;const w=dt*1.8,f=a=>{const c=Math.floor(a)+.5-a;return Math.sign(c)*Math.min(w,Math.abs(c))};if(q[1])p.x+=f(p.x);else p.y+=f(p.y)}
export function move(s,p,mx,my,dt,id){
  if(p.sl>0){mx=p.dx*1.25;my=p.dy*1.25}else if(p.dsh>0){if(Math.hypot(mx,my)<.3){mx=p.dx;my=p.dy}}const l=Math.hypot(mx,my);p.mv=l>.12?Math.min(1,l):0;if(!p.mv){if(p.sn>0){p.sn-=dt;settle(s,p,dt,id)}return}p.sn=.22;
  const ds=p.dsh>0;if(ds)p.dsh-=dt;const ux=mx/l,uy=my/l;if(l>.3||ds){p.dx=ux;p.dy=uy}
  // 넓은 데서는 달리고, 바로 앞에 기구나 창구가 있으면 걸음
  // 조리대를 따라 비스듬히 지나갈 때는 안 느려지고, 똑바로 다가갈 때만 걸음
  const fx=Math.abs(ux)>.86?Math.sign(ux):0,fy=Math.abs(uy)>.86?Math.sign(uy):0,near=!ds&&(fx||fy)&&[.62,.82].some(q=>solid(s,Math.floor(p.x+fx*q),Math.floor(p.y+fy*q))),run=p.rn==null?0:p.rn;p.rn=near?Math.max(.3,run-dt*3.5):Math.min(1,run+dt*5);
  const v=(BAL.walk+(spd(s)-BAL.walk)*p.rn)*(ds?0:Math.min(1,l*1.15))*dt+(ds?BAL.dash*dt:0);
  const r=BAL.radius,hit=(x,y)=>solid(s,Math.floor(x-r),Math.floor(y-r))||solid(s,Math.floor(x+r),Math.floor(y-r))||solid(s,Math.floor(x-r),Math.floor(y+r))||solid(s,Math.floor(x+r),Math.floor(y+r))||(bump(s,p,id,x,y)&&(p.bmp=1));
  const gr=!ds&&!near&&!!side(s,p);let sx=ux*v,sy=uy*v;const bx=ux&&hit(p.x+sx,p.y),by_=uy&&hit(p.x,p.y+sy);
  // 벽에 닿은 채 비스듬히 밀면 벽을 따라 제 속도로 미끄러짐
  if(bx&&!by_&&Math.abs(uy)>=.5)sy=Math.sign(uy)*v*(gr?.58:Math.max(.92,Math.abs(uy)));if(by_&&!bx&&Math.abs(ux)>=.5)sx=Math.sign(ux)*v*(gr?.58:Math.max(.92,Math.abs(ux)));
  // 기구에 똑바로 밀면 그 기구 가운데로 살짝 맞춰 줌
  const mid=(a,w)=>{const c=Math.floor(a)+.5-a;return Math.sign(c)*Math.min(w,Math.abs(c))};
  if(by_&&Math.abs(ux)<.3&&solid(s,Math.floor(p.x),Math.floor(p.y+Math.sign(uy)*.8)))sx=mid(p.x,v*.3);if(bx&&Math.abs(uy)<.3&&solid(s,Math.floor(p.x+Math.sign(ux)*.8),Math.floor(p.y)))sy=mid(p.y,v*.3);
  const nx=p.x+sx,ny=p.y+sy;
  if(!hit(nx,p.y))p.x=nx;else if(Math.abs(ux)>.7&&Math.abs(uy)<.5){ // 모서리에 걸리면 살짝 밀어 줌
    const c=Math.floor(p.y)+.5,d=Math.sign(c-p.y)*Math.min(v*.7,Math.abs(c-p.y));if(!hit(p.x,p.y+d)&&!solid(s,Math.floor(p.x+Math.sign(ux)*.8),Math.floor(p.y)))p.y+=d}
  if(!hit(p.x,ny))p.y=ny;else if(Math.abs(uy)>.7&&Math.abs(ux)<.5){
    const c=Math.floor(p.x)+.5,d=Math.sign(c-p.x)*Math.min(v*.7,Math.abs(c-p.x));if(!hit(p.x+d,p.y)&&!solid(s,Math.floor(p.x),Math.floor(p.y+Math.sign(uy)*.8)))p.x+=d}
}
// 앞에 있는 기구 찾기(손가락 조작 보정: 가까움 + 바라보는 방향)
export function aim(s,p,empty,id){let best=null,bs=-9;const cx=Math.floor(p.x),cy=Math.floor(p.y),fk0=Math.abs(p.dx)>Math.abs(p.dy)?key(cx+Math.sign(p.dx),cy):key(cx,cy+Math.sign(p.dy)),fk=s.tiles[fk0]?fk0:key(Math.floor(p.x+p.dx*.85),Math.floor(p.y+p.dy*.85)),hd=(s.players[id]||{}).hold;
  for(let y=cy-1;y<=cy+1;y++)for(let x=cx-1;x<=cx+1;x++){
    if(x<0||y<0||x>=W||y>=H)continue;const k=key(x,y),has=!!s.tiles[k];if(empty?has:!has)continue;if(has&&s.tiles[k].t.startsWith('deco'))continue;if(empty&&x===cx&&y===cy)continue;
    const ex=x+.5-p.x,ey=y+.5-p.y,d=Math.hypot(ex,ey);if(d>(empty?1.7:1.42))continue;
    const c=(ex*p.dx+ey*p.dy)/d;if(c<(empty?.2:-.15))continue;const ht=!empty&&id&&s.phase==='open'?hint(s,id,k).g||'':'',ok=ht&&ht!=='내려놓기'&&!(ht==='놓기'&&has&&s.tiles[k].t==='counter'),pl=has&&s.tiles[k].t==='counter'&&!s.tiles[k].i;const sc=c*1.3-d+(ok?.22:0)+(k===fk?ok?.75:pl&&!hd?0:.55:0)+(ht==='주기'?.7:0)+(k===p.tk?.16:0);if(sc>bs){bs=sc;best=k}}
  return best}
const by=(it,id)=>{it.by=it.by||{};it.by[id]=1;return it};
const merge=(a,b)=>{a.by={...(a.by||{}),...(b.by||{})}};
function mate(s,id){const p=s.players[id];for(const o in s.players){if(o===id)continue;const q=s.players[o],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
  if(d<1.15&&(dx*p.dx+dy*p.dy)/(d||1)>.55)return o}return null}
export function plateAdd(pl,it){if(!PLATEOK.includes(it.k)||pl.c.includes(it.k))return false;pl.c.push(it.k);merge(pl,it);return true}
// 치킨무 빼 달라는 배달이 있고, 아직 뺀 것이 없으면 참
export const nomu=(s,a)=>{if(!CHK[a.t])return false;const need=(s.dlv||[]).filter(d=>d.nm&&!d.rdy&&d.st!=='out'&&d.o.includes(a.t)).length;if(!need)return false;let have=0;for(const k in s.tiles){const q=s.tiles[k];if(q.t===a.t&&q.nm&&q!==a)have+=q.nm;if(q.i&&q.i.nm)have++}for(const i in s.players)if(s.players[i].hold&&s.players[i].hold.nm)have++;return have<need};
// 숙련도: 사람마다 따로. 오를수록 음식을 더 많이, 물건을 더 여러 가지 듦
const skX=(s,id)=>(s.sk||{})[id]||0;
export const skLv=(s,id)=>{const w=(s.staff||[]).find(w=>w.id===id);if(w)return w.lv||1;const x=skX(s,id);let l=1;BAL.skill.xp.forEach((v,i)=>{if(x>=v)l=i+1});return l};
export const bagN=(s,id)=>BAL.skill.bag[skLv(s,id)-1],kindN=(s,id)=>BAL.skill.kind[skLv(s,id)-1];
export const skNext=(s,id)=>{const l=skLv(s,id);return l>=5?null:BAL.skill.xp[l]-skX(s,id)};
function skUp(s,id,n){if(!s.players[id]||!isHum(id))return;const a=skLv(s,id);(s.sk=s.sk||{})[id]=skX(s,id)+n;const b=skLv(s,id);if(b>a){const p=s.players[id];emit(s,'skup',{x:p.x,y:p.y,id,lv:b})}}
const mxOf=b=>b.mx||BAL.bagMax;
function bagAdd(b,c,src){if(b.c.length>=mxOf(b))return false;b.c.push(c);if(src){merge(b,src);if(src.fr)b.fr=(b.fr||0)+1;if(src.gd)b.gd=(b.gd||0)+1;if(src.nm)b.nm=(b.nm||0)+1;if(src.fm)b.fm=src.fm}return true}
// 봉투끼리 옮겨 담기: 한 번에 1개. 어느 쪽으로 옮길지는 처음 누를 때 정하고, 자리를 뜨기 전까지 그대로
const isBag=o=>o&&o.k==='bag';
const srcOf=(s,k,f)=>{const a=s.tiles[k];if(!a)return false;if(a.t==='mold')return a.st==='done';if(a.t==='fryer')return!!fryAct(s,a,{k:'bag',c:[f]})?.take;if(POT[a.t])return a.n>0;if(TWO[a.t])return a.st==='d';if(isHot(a))return s.cust.some(c=>c.st==='wait'&&(left(c.o,[f])||[]).some(x=>a.c.includes(cK(x))));return a.t==='belt'&&!!(a.i&&a.i.k==='fish')};
const wrap=h=>({...h,k:'bag',c:['fish:'+h.f],f:undefined,...(h.fr?{fr:1}:{}),...(h.gd?{gd:1}:{})});
export function pourDir(p,h,o,key,both){if(!isBag(h)||!isBag(o))return 0;const x=p.xf,on=x&&x.k===key&&Math.hypot(p.x-x.x,p.y-x.y)<.8;
  if(on){const[a,b]=x.d>0?[o,h]:[h,o];return a.c.length&&b.c.length<mxOf(b)?x.d:0}
  if(!h.c.length)return o.c.length?1:0;if(!o.c.length)return-1;return both&&h.c.length<mxOf(h)?1:0} // 1: 내 봉투로, -1: 저쪽 봉투로
function pour(s,p,h,o,key,both,id){const d=pourDir(p,h,o,key,both);if(!d)return false;const[a,b]=d>0?[o,h]:[h,o],w=s.cust.filter(c=>c.st==='wait');let bi=a.c.length-1,bs=-1;
  a.c.forEach((f,i)=>{const n=[...b.c,f],m=a.c.filter((_,j)=>j!==i),v=(w.some(c=>left(c.o,n))?4:0)+(w.some(c=>left(c.o,m))?2:0)+(f===a.c[a.c.length-1]?1:0);if(v>=bs){bs=v;bi=i}}); // 주문에 맞는 것부터
  b.c.push(a.c.splice(bi,1)[0]);if(a.fr){a.fr--;b.fr=(b.fr||0)+1}if(a.gd){a.gd--;b.gd=(b.gd||0)+1}merge(b,a);by(b,id);p.xf={k:key,d,x:p.x,y:p.y,t:s.time};return true}
const same=(a,b)=>a.length===b.length&&[...a].sort().join()===[...b].sort().join();
// 놓을 자리: 앞쪽 빈 조리대 → 둘레 빈 조리대 → 바닥
export function dropSpot(s,p,rad=1.75){let b=null,bs=9;for(const k in s.tiles){const a=s.tiles[k];if(a.t!=='counter'||a.i)continue;const[x,y]=k.split(',').map(Number),ex=x+.5-p.x,ey=y+.5-p.y,d=Math.hypot(ex,ey);if(d>rad)continue;const sc=d-.35*(ex*p.dx+ey*p.dy)/d;if(sc<bs){bs=sc;b=k}}return b}
// 재료통을 내려놓으면 아까 들던 봉투나 쟁반을 다시 듦
const ingOff=p=>{p.hold=p.sb||null;p.sb=null},ingV=p=>({...p,hold:p.sb||null,sb:null});
// ── 냉장고: 문을 열고 골라 꺼냄. 지금 필요한 것 목록
export function coldNeed(s,id){const p=s.players[id]||(s.staff||[]).find(w=>w.id===id)||{},h=p.hold,ing=h&&h.k==='ing'&&h.g==='cold'?h.c||[]:[],bag=isBag(h)?h:isBag(p.sb)?p.sb:null,L=[];
  if(s.ing&&isHum(id))for(const a of Object.values(s.tiles))if(CHK[a.t]&&TWO[a.t].st[a.st]&&a.st==='f'&&(a.rp||0)>=0){const n=NEED[a.t].f.length,nm=nomu(s,a);for(let i=Math.max(1,a.rp||0);i<n;i++){const w=i===1?'mu':'sc';if(!(w==='mu'&&nm)&&!ing.includes(w)&&!L.includes(w))L.push(w)}}
  const O=[...s.cust.filter(c=>c.st==='wait'&&c.sp!=='rider').sort((a,b)=>a.p-b.p),...(s.dlv||[]).filter(d=>!d.rdy&&d.st!=='out')].map(c=>c.o);
  if(bag){for(const o of O){const l=left(o,bag.c);if(!l)continue;const d=l.filter(isDk);if(d.length){for(const x of d)L.push(x);break}}}else if(!L.length)for(const o of O)for(const x of o)if(isDk(x)&&!L.includes(x))L.push(x);
  return L}
export function frPick(s,id,w){const p=s.players[id];if(!p||s.phase!=='open')return;const[x,y]=(p.fk||'0,0').split(',').map(Number),E=(k,o)=>emit(s,k,{x:x+.5,y:y+.5,id,...o});
  if(isDk(w)){if(!s.menu.includes(w))return E('bad',{m:'안 파는 음료'});if(p.hold&&p.hold.k==='ing')ingOff(p);if(!p.hold)p.hold={k:'bag',c:[],by:{}};if(!isBag(p.hold))return E('bad',{m:'손에 든 것부터 내려놓기'});if(!bagAdd(p.hold,w,by({k:'x'},id)))return E('bad',{m:cnOf(s)+'이 꽉 참'});E('frpick',{w})}
  else if(w==='mu'||w==='sc'){let h=p.hold;if(h&&h.k==='ing'&&h.g==='cold'){h.c=h.c.includes(w)?h.c.filter(q=>q!==w):[...h.c,w];if(!h.c.length)ingOff(p)}else{if(h&&h.k!=='ing')p.sb=h;p.hold={k:'ing',g:'cold',c:[w]}}E('frpick',{w})}else return;
  if(p.pc===2&&!coldNeed(s,id).some(x=>isDk(x)===isDk(w)))p.pc=0} // 지금 꺼내던 것을 다 꺼내면 저절로 닫힘
export function drop(s,id){const p=s.players[id],h=p&&p.hold;if(!h||s.phase!=='open')return;if(h.k==='ing'){ingOff(p);return emit(s,'put',{x:p.x,y:p.y,id})}const hu=isHum(id),k=dropSpot(s,p,hu?1.3:1.75);if(hu&&!k&&!ING[h.k]&&h.k!=='cart')return emit(s,'bad',{x:p.x,y:p.y,id,m:'조리대 위에 놓기'});p.hold=null;
  if(k){s.tiles[k].i=h;const[x,y]=k.split(',').map(Number);return emit(s,'put',{x:x+.5,y:y+.5,id})}
  if(ING[h.k])return emit(s,'put',{x:p.x,y:p.y,id}); // 양념통은 제자리로
  s.floor=s.floor||[];s.floor.push({x:+(p.x+p.dx*.35).toFixed(2),y:+(p.y+p.dy*.35).toFixed(2),i:h});if(s.floor.length>12){const o=s.floor.shift();if(o.i.k==='plate')returnPlate(s)}emit(s,'put',{x:p.x,y:p.y,id})}
export function floorNear(s,p){let b=-1,bd=.95;(s.floor||[]).forEach((f,i)=>{const d=Math.hypot(f.x-p.x-p.dx*.25,f.y-p.y-p.dy*.25);if(d<bd){bd=d;b=i}});return b}
// 재료를 다 넣었으면 손에서 사라짐(같은 재료를 이어서 더 넣어야 할 때만 계속 들고 있음)
export function grab(s,id,tk,...R){const p=s.players[id]||(s.staff||[]).find(w=>w.id===id),a=tk&&s.tiles[tk],h=p&&p.hold,g=a&&h&&h.k==='ing'&&!handFor(s,id,tk)?needAt(s,tk,id):'',q=g&&g===h.g?[a.st,a.rp||0,subOf(a)]:null,r=grab0(s,id,tk,...R);
  if(q&&p.hold===h&&s.tiles[tk]===a&&(a.st!==q[0]||(a.rp||0)!==q[1])){if(g==='cold'){h.c=(h.c||[]).filter(x=>x!==q[2]);if(!h.c.length)ingOff(p)}else if(g==='gset'||needAt(s,tk,id)!==g)ingOff(p)}{const P=s.players[id];if(P)handBack(P)}return r}
// 여러 가지를 들고 있을 때: 앞에 있는 기구에 맞는 것을 알아서 손에 쥠. 맞는 게 없고 집을 게 있으면 들던 것은 품에 안음
const WEAK=/^(|놓기|바꾸기|내려놓기|버리기|건네기)$/,one=h=>!h||h.k!=='bag'||h.c.length,sameH=(a,b)=>a.k===b.k&&a.k!=='bag'&&(a.g||'')===(b.g||'')&&a.f===b.f;
function handFor(s,id,tk){const p=s.players[id];if(!p||!isHum(id)||s.phase!=='open'||!tk||p.sb||!p.hold||p.hold.k==='cart')return null;const a=s.tiles[tk];if(!a||a.t==='pc'||a.t==='ig_cold'||a.t==='bin')return null;
  const B=p.bk||[],v=h=>({...s,players:{...s.players,[id]:{...p,hold:h,bk:null}}}),ht=h=>hint1(v(h),id,tk),ok=q=>q.g&&!WEAK.test(q.g),ig=isIg(a.t)?{k:'ing',g:a.t.slice(3)}:SUP[a.t]&&SUP[a.t]!=='bag'?{k:SUP[a.t]}:null;
  if(ig){if(sameH(p.hold,ig))return null;const j=B.findIndex(h=>sameH(h,ig));if(j>=0)return{i:j};return 1+B.length<kindN(s,id)+(isGb(ig.g)?GBSET.more:0)?{push:1}:null}
  if(ok(ht(p.hold)))return null;for(let j=B.length-1;j>=0;j--)if(ok(ht(B[j])))return{i:j};
  if(1+B.length<kindN(s,id)&&ok(ht(null))&&!cartDo(v(null),id,a))return{push:1};return null}
function handSet(p,q){const B=p.bk=p.bk||[];if(q.push){B.push(p.hold);p.hold=null}else{const h=B[q.i];B[q.i]=p.hold;p.hold=h}}
const handBack=p=>{while(p.bk&&p.bk.length&&!p.hold&&!p.sb){const h=p.bk.pop();if(one(h))p.hold=h}};
function grab0(s,id,tk,ok){const q=handFor(s,id,tk),p=s.players[id];if(p&&q)handSet(p,q);const mx=()=>{if(p&&p.hold&&p.hold.k==='bag')p.hold.mx=bagN(s,id)};mx();const r=grab1(s,id,tk,ok);if(p){handBack(p);mx()}return r}
function grab1(s,id,tk,ok){const p=s.players[id];if(!p)return;
  if(s.phase==='prep')return liftGrab(s,id,tk);
  if(s.phase!=='open')return;
  if(SH_.near(s,p,id)&&SH_.go(s,id,emit))return;if(isHum(id)){const f=funNear(s,p);if(f){f.p++;emit(s,f.k==='spill'?'wipe':'fuse',{x:f.x,y:f.y,id});if(f.p>=FUN[f.k].tap){s.fx=s.fx.filter(q=>q!==f);if(f.k==='fuse')s.dark=0;gift(s,FUN[f.k].pay*pmOf(s),f.x,f.y,id,f.k)}return}if(tk&&s.tiles[tk]&&s.tiles[tk].t==='pc'){const d=tagFor(s,p.hold);if(d){const[tx,ty]=tk.split(',').map(Number);return tagPut(s,id,d,tx+.5,ty+.5)}p.pc=1;return emit(s,'pc',{id})}}
  if(p.hold&&p.hold.k==='ing'){const a=tk&&s.tiles[tk];if(a&&TWO[a.t]&&'abcz'.includes(a.st))return emit(s,'bad',{x:p.x,y:p.y,id,m:a.st==='z'?'손님이 쉬는 중':'익는 중'});if(a&&TWO[a.t]&&TWO[a.t].st[a.st]){if(needAt(s,tk,id)&&!hasIng(s,tk,p.hold))return emit(s,'bad',{x:p.x,y:p.y,id,m:ndName(s,tk)+' 필요'})}else if(a&&!isIg(a.t))ingOff(p);else if(!a)return drop(s,id)}
  if(tk&&s.tiles[tk]&&s.tiles[tk].t==='ig_cold'){if(p.hold&&p.hold.k==='cart')return emit(s,'bad',{x:p.x,y:p.y,id,m:'카트부터 세우기'});if(isHum(id)&&!p.auto){p.pc=2;p.fk=tk;return emit(s,'fropen',{id})}const L=coldNeed(s,id);if(L.length){p.fk=tk;for(const w of L){if(isDk(w)&&p.hold&&p.hold.k==='ing'){if(!p.auto)continue;ingOff(p)}frPick(s,id,w);if(isDk(w))break}}return}
  if(tk&&s.tiles[tk]&&isIg(s.tiles[tk].t)){if(isBox(s.tiles[tk])&&s.players[id]){const q=boxOpen(s,id,tk,{emit,kindN});if(q)return}const g=s.tiles[tk].t.slice(3),h=p.hold,[x,y]=tk.split(',').map(Number),E=(k,o)=>emit(s,k,{x:x+.5,y:y+.5,id,...o});if(h&&h.k!=='ing'){if(h.k==='cart')return E('bad',{m:'카트부터 세우기'});p.sb=h}if(h&&h.g===g){ingOff(p);return E('put',{g,bx:1})}p.hold={k:'ing',g};return E('take',{g,bx:1})}
  if(isHum(id)&&p.hold&&(p.hold.k==='bag'||p.hold.k==='fish')&&['','내려놓기','놓기',...(isHot(s.tiles[tk])?['넣기']:[])].includes((tk&&s.tiles[tk]&&hint(s,id,tk).g)||'')){const q=nearServe(s,p);if(q)tk=q}
  if(p.hold&&p.hold.k==='fish'&&tk&&srcOf(s,tk,'fish:'+p.hold.f))p.hold=wrap(p.hold);
  let h=p.hold;const m=mate(s,id);
  if(m&&h&&!s.players[m].hold&&!tk){s.players[m].hold=by(h,id);p.hold=null;emit(s,'give',{x:p.x,y:p.y,id});return}
  const mix=(x,y)=>x&&y&&(x.k==='bag'&&y.k==='fish'&&bagAdd(x,'fish:'+y.f,y)||x.k==='plate'&&plateAdd(x,y));
  if(m&&isBag(h)&&(!tk||!s.tiles[tk]||!hint(s,id,tk).g)&&pour(s,p,h,s.players[m].hold,'p'+m,0,id))return emit(s,'drop',{x:p.x,y:p.y,id});
  if(m&&h&&s.players[m].hold&&(!tk||!s.tiles[tk]||!hint(s,id,tk).g)){const q=s.players[m];if(mix(h,q.hold)){q.hold=null;return emit(s,'drop',{x:p.x,y:p.y,id})}if(mix(q.hold,by(h,id))){p.hold=null;return emit(s,'drop',{x:p.x,y:p.y,id})}}
  if(h&&(!tk||!s.tiles[tk]||!hint(s,id,tk).g)){const f=floorNear(s,p),o=f>=0&&s.floor[f].i;if(o&&pour(s,p,h,o,'f'+s.floor[f].x+','+s.floor[f].y,0,id))return emit(s,'drop',{x:p.x,y:p.y,id});if(o&&mix(h,o)){s.floor.splice(f,1);return emit(s,'drop',{x:p.x,y:p.y,id})}if(o&&mix(o,by(h,id))){p.hold=by(o,id);s.floor.splice(f,1);return emit(s,'drop',{x:p.x,y:p.y,id})}}
  const fl=!h?floorNear(s,p):-1;if(fl>=0&&(!tk||!s.tiles[tk]||!hint(s,id,tk).g)){p.hold=by(s.floor.splice(fl,1)[0].i,id);return emit(s,'take',{x:p.x,y:p.y,id})}
  if(isBag(h)&&p.xf&&p.xf.k===tk&&s.time-p.xf.t<.7&&!hint(s,id,tk).g)return emit(s,'bad',{x:p.x,y:p.y,id,m:'다 옮김'}); // 연달아 누르다 봉투를 놓치지 않게
  if(h&&h.k==='cart'&&tk&&s.tiles[tk]&&!hint(s,id,tk).g&&cartDo(s,id,s.tiles[tk])?.m)return emit(s,'bad',{x:p.x,y:p.y,id,m:cartDo(s,id,s.tiles[tk]).m});
  if(h&&h.k!=='ing'&&tk&&s.tiles[tk]&&!hint(s,id,tk).g&&(s.tiles[tk].t!=='serve'||h.k==='cart')){if(isHum(id)&&!ING[h.k]&&h.k!=='cart'&&s.tiles[tk].t!=='counter')return emit(s,'bad',{x:p.x,y:p.y,id,m:isHot(s.tiles[tk])?(s.tiles[tk].c.length>=hcap(s.tiles[tk])?'가득 참':s.tiles[tk].t==='warmer'?'이 음식은 못 넣어요':'붕어빵만 넣을 수 있어요'):'여기에는 못 놓아요'});return drop(s,id)}
  const a=s.tiles[tk];
  if(!a&&h&&!(m&&!s.players[m].hold))return drop(s,id);
  if(!a){if(m&&h&&!s.players[m].hold){s.players[m].hold=by(h,id);p.hold=null;emit(s,'give',{x:p.x,y:p.y,id})}return}
  let EG='',ZS='';const[x,y]=tk.split(',').map(Number),E=(k,o)=>emit(s,k,{x:x+.5,y:y+.5,id,...(EG?{g:EG}:{}),...(ZS?{zs:ZS}:{}),...o}),take=it=>{p.hold=by(it,id);E('take')},bad=m=>E('bad',{m:s.shop==='bung'?m:m.replaceAll('봉투',cnOf(s)).replace('붕어빵','음식')});
  {const q=cartDo(s,id,a);if(q){if(q.f){q.f();return E(q.e)}if(q.m)return bad(q.m);if(q.no)return;if(q.go)q.go();else if(!q.ok)return}}
  if(a.t==='serve'&&a.dt){if(s.shop==='pub'&&a.dt>1){a.dt--;s.rev+=100;s.tips+=100;return E('btl',{n:a.dt-1})}a.dt=0;return E('clean')}
  if(a.t==='serve'&&s.shop==='pub'){const c=s.cust.find(c=>c.slot===a.slot);if(c&&c.dr===1){c.dr=2;c.dw=0;return E('drcall')}if(c&&c.idn&&c.st==='wait'){if(isHum(id)&&!p.auto){p.fy=tk;return E('idop')}return idCheck(s,c,c.yr<=idYear(),x+.5,y+.5,id)}}
  if(a.t==='packer'){if(!a.i||a.p<1)return bad(a.i?'포장하는 중':'진열대에 음식 필요');if(h)return drop(s,id);p.hold=by(a.i,id);a.i=null;a.p=0;return E('bag')}
  if(a.t==='belt'){if(!h&&a.i){p.hold=by(a.i,id);a.i=null;a.p=0;return E('take')}if(h&&h.k==='fish'&&!a.i){a.i=by(h,id);a.p=0;p.hold=null;return E('put')}if(h&&h.k==='bag'&&!a.i){const n=h.c.findIndex(x=>x.startsWith('fish:'));if(n>=0){const f=h.c.splice(n,1)[0].slice(5);a.i=by({k:'fish',f,by:{...(h.by||{})}},id);if(h.gd>0){h.gd--;a.i.gd=1}a.p=0;if(!h.c.length)p.hold=null;return E('put')}}if(h&&h.k==='bag'&&a.i&&a.i.k==='fish'&&bagAdd(h,'fish:'+a.i.f,a.i)){a.i=null;a.p=0;return E('drop')}return h?drop(s,id):null}
  if(isHot(a)){if(h&&h.k==='fish'){if(a.c.length>=hcap(a))return bad('가득 참');a.c.push(h.f);if(h.gd&&a.t==='warmer')a.gd=(a.gd||0)+1;a.by={...(a.by||{}),...(h.by||{}),[id]:1};p.hold=null;return E('drop')}
    if(warmIn(s,a,h)){let gd=h.gd||0;const rest=[];for(const f of h.c)if(canIn(a,f)&&a.c.length<hcap(a)){a.c.push(cK(f));if(gd>0){gd--;if(a.t==='warmer')a.gd=(a.gd||0)+1}}else rest.push(f);a.by={...(a.by||{}),...(h.by||{}),[id]:1};if(rest.length){h.c=rest;h.gd=gd}else p.hold=null;p.wf={k:tk,t:s.time};return E('drop')}
    if(!h&&p.wf&&p.wf.k===tk&&s.time-p.wf.t<.6)return; // 연달아 눌러도 넣은 것을 바로 도로 꺼내지 않게
    if(h&&h.k!=='bag')return drop(s,id);if(!a.c.length)return h?drop(s,id):bad('비었음');const f=warmPick(s,a,h),gd=a.gd?{gd:1}:{};if(h){if(!bagAdd(h,iK(f),{...gd,by:{...(a.by||{}),[id]:1}}))return bad('더 못 들어요')}else p.hold=sideIn(f)?{k:'bag',c:[f],by:{...(a.by||{}),[id]:1}}:{k:'fish',f,...gd,by:{...(a.by||{}),[id]:1}};if(a.gd)a.gd--;a.c.splice(a.c.indexOf(f),1);return E('drop')}
  if(['pourer','filler','picker','robo'].includes(a.t))return h?drop(s,id):null;
  if(a.t==='board'&&!h&&a.i&&PREP[a.i.k]){a.p+=.34*(1+.5*mod(s,'hands'));if(a.p>=1){a.i={k:PREP[a.i.k],by:{...(a.i.by||{}),[id]:1}};a.p=0;return E('chopped')}return E('put')}
  if(a.i&&!h&&(a.t==='counter'||a.t==='board')){p.hold=by(a.i,id);a.i=null;a.p=0;return E('take')}
  if(SUP[a.t]){const k=SUP[a.t];
    if(ING[k]){if(!h||(h.k!==k&&ING[h.k]))return take({k});if(h.k===k){p.hold=null;return E('put')}return drop(s,id)}
    if(k==='bag'){if(!h){p.hold=by({k,c:[]},id);return E('bag')};if(h.k==='bag'&&!h.c.length){p.hold=null;return E('put')}if(h.k==='fish'){const b={k:'bag',c:['fish:'+h.f]};if(h.fr)b.fr=1;if(h.gd)b.gd=1;merge(b,h);p.hold=by(b,id);return E('put')}return drop(s,id)}
    if(!h)return take({k});if(h.k===k){p.hold=null;return E('put')}
    if(h.k==='plate'&&plateAdd(h,by({k},id)))return E('put');return drop(s,id)}
  if(isFry(a)&&(oilBad(s,a)||(h&&h.k==='oil'&&oilIdle(a)&&(a.ol||0)>0))&&!(a.t==='fryer'&&(a.c||[]).length&&(!h||h.k==='bag'))){if(!h||h.k!=='oil')return bad('식용유 통 가져오기');if(!a.od){a.od=1;return E('oild')}a.od=0;a.ol=0;p.hold=p.sb||null;p.sb=null;return E('oiln')}
  if(TWO[a.t]){const T=TWO[a.t];if(h&&h.k!=='bag'&&!(h.k==='ing'&&T.st[a.st])&&!(h.k==='cart'&&isBed(a.t)))return drop(s,id);
      if(a.st==='x'){if(h)return bad('빈손으로 집기');p.hold={k:'burnt',f:a.t};a.st='e';a.p=0;a.n=0;a.gd=0;return E('scraped')}
      const z=T.st[a.st];if(z){if(GIM[a.t]&&a.st==='q'){if(gbOn(s,a)&&isHum(id)){const gn=needAt(s,tk,id);if(gn&&!hasIng(s,tk,h))return bad(ndName(s,tk)+' 필요');a.wi=gbWi(s,a,h)}else if(isHum(id)&&!p.auto&&!p.gp){if(h)return bad('빈손으로 재료 집기');p.fy=tk;return E('fryop')}a.ms=a.ms||[...Array(a.rp||0).keys()];const i=a.wi!=null&&!a.ms.includes(a.wi)?a.wi:GIM[a.t].findIndex((_,j)=>!a.ms.includes(j));a.ms.push(i);a.wi=null}const gq=GIM[a.t]&&a.st==='q',nd=gq?(h&&h.k==='ing'&&isGb(h.g)?h.g:''):needAt(s,tk,id);if(!gq&&nd&&!hasIng(s,tk,h))return bad(ndName(s,tk)+' 필요');EG=nd==='cold'?'':nd;ZS=a.t+':'+a.st+(a.rp||0);p.lk=tk;if(a.st==='e'&&!(a.rp>0)){a.gd=0;a.rp=0;a.by={};a.fm=0;a.ms=null}(a.by=a.by||{})[id]=1;
        if(z[2]){if(CHK[a.t]&&a.st==='f'&&a.rp===1){a.nm=nomu(s,a)?1:0;if(a.nm)E('nomu')}a.rp=(a.rp||0)+1;a.pf=(a.rp>1?a.pf||0:0)+(ok?1:0);if(a.rp<z[2])return E(z[1],{q:ok?a.rp:0});a.rp=0;if(a.st==='m'){a.gd=id!=='w0'&&(PLAYS[z[1]]?a.pf>=z[2]-1:a.p<=goldSec(s))?1:0;if(a.gd)E('gold')}a.pf=0}a.st=T.nx[a.st];a.p=0;if(a.st==='a'&&isFry(a))oilUse(s,a,E);if(a.st==='d'){a.n=twoN(s,a.t)+(GIM[a.t]&&isHum(id)&&gbOn(s,a)?GBSET.plus:0);E('done')}return E(z[1],z[2]?{q:ok?z[2]:0}:{})}
      if(a.st==='z')return bad('손님이 쉬는 중');if(a.st!=='d')return bad('익는 중');const src=by({by:{...(a.by||{})},...(a.gd?{gd:1}:{}),...(a.nm>0?{nm:1}:{}),...(a.fm?{fm:a.fm}:{})},id);if(!h){p.hold={k:'bag',c:[],by:{}};bagAdd(p.hold,a.t,src)}else if(!bagAdd(h,a.t,src))return bad('더 못 들어요');if(a.nm>0)a.nm--;
      if(--a.n<=0){a.st=T.nx.z?'z':'e';a.p=0;a.gd=0}return E('take')}
  if(a.t==='tray'){if(!isBag(h))return h?drop(s,id):null;const n0=h.c.length;h.c=h.c.filter(x=>{if(x!==a.m||a.n>=TRAY)return true;a.n++;if(h.gd>0){h.gd--;a.gd=(a.gd||0)+1}return false});if(h.c.length===n0)return bad(a.n>=TRAY?'가득 참':'다른 음식 칸');a.by={...(a.by||{}),...(h.by||{}),[id]:1};if(!h.c.length)p.hold=null;return E('drop')}
  switch(a.t){
    case'counter':{if(!h)return;if(!a.i){a.i=h;p.hold=null;return E('put')}
      const o=a.i;
      if(h.k==='plate'&&plateAdd(h,o)){a.i=null;return E('put')}
      if(o.k==='plate'&&plateAdd(o,by(h,id))){p.hold=null;return E('put')}
      if(h.k==='bag'&&o.k==='fish'&&bagAdd(h,'fish:'+o.f,o)){a.i=null;return E('put')}
      if(o.k==='bag'&&h.k==='fish'&&bagAdd(o,'fish:'+h.f,by(h,id))){p.hold=null;return E('put')}
      if(isBag(h)&&isBag(o)&&pour(s,p,h,o,tk,1,id))return E('drop');
      if(h.k==='plate'&&o.k==='plate'&&!o.c.length&&h.c.length===0)return bad('자리가 참');
      a.i=h;p.hold=by(o,id);return E('take')}
    case'board':{if(!h)return;if(!a.i){if(!PREP[h.k])return bad('썰 수 없는 재료');a.i=h;a.p=0;p.hold=null;return E('put')}
      if(h.k==='plate'&&plateAdd(h,by(a.i,id))){a.i=null;a.p=0;return E('put')}return bad('도마가 참')}
    case'bin':{if(!h)return;if(h.k==='plate'){if(!h.c.length)return bad('빈 접시');h.c=[]}else p.hold=null;return E('bin')}
    case'plates':{if(h){if(h.k==='plate'&&!h.c.length){p.hold=null;a.n++;return E('put')}
        if(a.n>0&&PLATEOK.includes(h.k)){const pl={k:'plate',c:[]};plateAdd(pl,by(h,id));a.n--;p.hold=pl;return E('put')}return drop(s,id)}
      if(a.n<1){s.stat.noplate++;return bad('접시 없음 · 설거지 필요')};a.n--;return take({k:'plate',c:[]})}
    case'sink':if(!a.n)return bad('설거지할 접시 없음');a.p+=.34*(1+.5*mod(s,'hands'));if(a.p>=1){a.p=0;a.n--;for(const k in s.tiles)if(s.tiles[k].t==='plates'){s.tiles[k].n++;break}return E('washed')}return E('put');
    case'grill':{const o=a.i;if(!o){if(!h)return;if(h.k!=='pattyraw')return bad('패티만 구울 수 있음');a.i=by(h,id);a.p=0;p.hold=null;return E('sizzle')}
      if(h){if(h.k==='plate'&&o.k==='patty'&&plateAdd(h,by(o,id))){a.i=null;a.p=0;return E('take')}return bad('불판이 참')}
      if(o.k==='pattyraw')return bad('아직 익는 중');p.hold=by(o,id);a.i=null;a.p=0;return E('take')}
    case'fryer':{const q=fryAct(s,a,h,isHum(id)&&!p.auto);if(q&&q.pick){p.fy=tk;return E('fryop')}if(!q)return bad(h&&h.k!=='bag'?'손을 비우기':(a.w||[]).length?'튀기는 중':'더 못 들어요');
      if(a.tn===1){a.rp=(a.rp||0)+1;if(a.rp<FRP[1])return E('roll');a.rp=0;a.tn=2;a.gd=id!=='w0'&&a.o<=goldSec(s)?1:0;a.o=0;if(a.gd)E('gold');return E('roll')}if(a.tn===3){a.rp=(a.rp||0)+1;if(a.rp<FRP[3])return E('brush');a.rp=0;fryDone(a);return E('brush')}
      if(q.new)a.mk={l:q.new,i:0};if(q.do){const z=fSteps(a.mk.l),e=z[a.mk.i][1];if(++a.mk.i>=z.length){a.w=a.mk.l;a.mk=null;oilUse(s,a,E);a.p=0;a.tn=0;a.rp=0;a.o=0;a.gd=0}return E(e)}
      const gd=a.g>0?(a.g--,{gd:1}):{};
      if(!h)p.hold=by({k:'bag',c:['hb:'+q.take],...gd},id);else bagAdd(h,'hb:'+q.take,by(gd,id));a.c.splice(a.c.indexOf(q.take),1);return E('take')}
    case'spicy':case'oden':{if(a.n<1)return bad('끓는 중');if(!h){p.hold=by({k:'bag',c:[a.t]},id);a.n--;return E('broth')}
      if(h.k==='bag'&&bagAdd(h,a.t,by({},id))){a.n--;return E('broth')}return bad('손을 비우기')}
    case'mold':{
      if(a.st==='empty'){if(!h)return bad('반죽 필요');if(h.k!=='batter')return bad('반죽 먼저');a.st='batter';a.fm=0;a.xn=0;a.by={[id]:1};use(p);return E('pour')}
      if(a.st==='batter'){if(!h||!isFill(h.k))return bad('속 재료 필요');a.st='fill';a.f=h.k;a.p=0;a.by[id]=1;use(p);return E('plop')}
      if(a.st==='fill'){if(!h||h.k!=='batter')return bad('반죽으로 덮기');a.st='a';a.p=0;a.by[id]=1;use(p);return E('cover')}
      if(a.st==='done'){const it={k:'fish',f:a.f,fr:1,...(a.gd?{gd:1}:{}),...(a.fm?{fm:a.fm}:{}),by:{...a.by,[id]:1}};
        if(!h)p.hold=it;else if(h.k==='bag'){if(!bagAdd(h,'fish:'+a.f,it))return bad('더 못 들어요')}else return bad('손을 비우기');
        if(--a.n<=0){a.st='empty';a.f=null;a.p=0;a.gd=0}return E('drop')}
      if(a.st==='flip'){a.gd=a.p*burnT(s)<=goldSec(s)?1:0;a.st='b';a.p=0;a.by[id]=1;if(a.gd)E('gold');return E('flip')}
      if(a.st==='burnt'){a.st='empty';a.p=0;a.f=null;return E('scraped')}
return bad('굽는 중')}
    case'serve':{const c=s.cust.find(c=>c.slot===a.slot&&c.st==='wait');if(!h)return;
      // 배달 기사님 것은 하나씩 받아 모음. 이 손님 것이 아니면 기다리는 손님에게 알아서 건네 줌
      const rd=q=>q.sp==='rider'&&s.dlv.find(d=>d.id===q.d&&!d.rdy);if(c&&rd(c)&&giveOf(h,c))return tagPut(s,id,rd(c),x+.5,y+.5);
      const q=c&&giveOf(h,c);if(!q){const w=whoWants(s,h);if(w){if(rd(w.c))return tagPut(s,id,rd(w.c),x+.5,y+.5);return give(s,id,w.c,w,h,E)}if(!c)return bad('이 음식을 시킨 손님이 없어요');{const H=inOf(h)||h.c||[],W_=s.cust.filter(c=>c.st==='wait'),kk=c.id+'|'+[...H].sort().join();if(H.length&&!H.some(x=>W_.some(c=>c.o.includes(x)))&&!(s.stat.wk||(s.stat.wk=[])).includes(kk)){s.stat.wk.push(kk);s.stat.wrong++}}return bad('이 음식을 시킨 손님이 없어요')}return give(s,id,c,q,h,E)}
  }
}
const ING={oil:1,batter:1,bean:1,custard:1,sweet:1,pz:1};
// 지금 이 기구가 손맛 박자를 기다리는지(박자 종류)
export const playOf=(s,k)=>{const a=k&&s.tiles[k];if(!a||!TWO[a.t]||a.st!=='m')return'';const z=TWO[a.t].st.m;return z&&PLAYS[z[1]]?z[1]:''};
export const canBurn=a=>{if(!MENU[a.t])return false;const L=TWO[a.t].L;return !!BURN.b[MENU[a.t].b]&&L.indexOf('m')>L.indexOf('a')&&L.includes('a')};
export const goldSec=s=>LV(s).gold;
export const payX=s=>LV(s).pay;
export const burnT=s=>LV(s).burn+12*mod(s,'thick');
export const dayLen=s=>LV(s).day;
// 재료를 넣으면 손이 빔
function use(p){if(p.hold&&ING[p.hold.k])p.hold=null}
function fryDone(a){a.c.push(...a.w);a.g=(a.g||0)+(a.gd?a.w.length:0);a.w=null;a.p=0;a.o=0;a.tn=0;a.gd=0}
const isHum=k=>k[0]!=='w';
const left=(o,c)=>{const q=[...o];for(const x of c||[]){const i=q.indexOf(x);if(i<0)return null;q.splice(i,1)}return q};
// 진열대에서 꺼낼 것: 급한 손님 주문에 맞는 것부터
function warmPick(s,a,h){const w=s.cust.filter(c=>c.st==='wait').sort((x,y)=>x.p-y.p);for(const c of w){const l=left(c.o,h?h.c:[]);if(!l)continue;for(const x of l)if(a.c.includes(cK(x)))return cK(x)}return a.c[0]}
// 뷔페: 고른 음식이 칸에 다 있으면 손님이 알아서 담아 감
function buffetStep(s,dt){const T=Object.values(s.tiles).filter(a=>a.t==='tray');for(const c of s.cust.filter(c=>c.st==='wait').sort((a,b)=>a.p-b.p)){const L=c.o.map(x=>T.filter(a=>a.m===x&&a.n>0).sort((a,b)=>b.n-a.n)[0]);if(!L.every(Boolean)){c.tk=0;continue}c.tk=(c.tk||0)+dt;if(c.tk<1.2)continue;
    const by0={};let gd=0;L.forEach(a=>{a.n--;Object.assign(by0,a.by||{});if(a.gd>0){a.gd--;gd++}});const[x,y]=SPOS[c.slot];serve(s,null,c,{k:'bag',c:[...c.o],by:by0,...(gd?{gd}:{})},(e,o)=>emit(s,e,{x:x+.5,y:y+.5,bot:1,...o}))}
  // 4단계 기구는 칸까지 저절로
  for(const k in s.tiles){const a=s.tiles[k];if(!MENU[a.t]||auLv(s,a.t)<4||a.st!=='d')continue;a.ft=(a.ft||0)+dt;if(a.ft<.8)continue;a.ft=0;const q=T.filter(z=>z.m===a.t&&z.n<TRAY).sort((x,y)=>x.n-y.n)[0];if(q){q.n++;if(--a.n<=0){a.st='e';a.p=0;a.gd=0}}}}
const loveK=(s,x)=>{const q=locNow(s);return q&&q.love===x?LOVE:1};
const inOf=h=>h?h.k==='bag'?h.c:h.k==='fish'?['fish:'+h.f]:h.k==='plate'?null:[]:[];
export function giveOf(h,c){if(!h||!c||c.st!=='wait'||c.idn)return null;const H=inOf(h);if(!H)return same(h.c,c.o)?{g:h.c,r:[],o:[]}:null;const o=[...c.o],g=[],r=[];for(const x of H){const i=o.indexOf(x);if(i>=0){o.splice(i,1);g.push(x)}else r.push(x)}return !g.length||false?null:{g,r,o}}
export const idYear=()=>new Date().getFullYear()-19; // 이 해에 태어난 사람까지 술을 마실 수 있음
function idCheck(s,c,ok,x,y,id){const ad=c.yr<=idYear();if(ad&&!ok)return emit(s,'idr',{x,y,id,r:0});c.idn=0;if(!ad){c.o=[...new Set(c.o.map(k=>isAlc(k)?'dk_cola':k))];c.al=0}if(ad===ok)gift(s,500*pmOf(s),x,y,id,'id');emit(s,'idr',{x,y,id,r:ad?1:ok?3:2})}
// 손에 든 것을 받을 손님: 다 맞는 손님, 그다음 일부라도 맞는 손님(급한 순)
export function whoWants(s,h){let b=null,bs=-1;for(const c of s.cust){const q=giveOf(h,c);if(!q)continue;const v=(q.o.length?0:100)+q.g.length*10-q.r.length*3+(1-c.p/c.pm);if(v>bs){bs=v;b={c,...q}}}return b}
const serveAt=(s,c)=>Object.keys(s.tiles).find(k=>s.tiles[k].t==='serve'&&s.tiles[k].slot===c.slot);
function nearServe(s,p){let b=null,bd=2.15;for(const k in s.tiles){const a=s.tiles[k];if(a.t!=='serve')continue;const c=s.cust.find(c=>c.slot===a.slot&&c.st==='wait'),q=c&&giveOf(p.hold,c);if(!q)continue;const[x,y]=k.split(',').map(Number),d=Math.hypot(x+.5-p.x,y+.5-p.y)+(q.o.length?.5:0);if(d<bd){bd=d;b=k}}return b}
function give(s,id,c,q,h,E){skUp(s,id,1);for(const w of Object.keys(h.by||{}))if(w!==id)skUp(s,w,1);const p=s.players[id],rest=q.r.length&&h.k==='bag'?{...h,c:q.r,gd:0,fr:0,nm:0}:null,G=c.gh||(c.gh={by:{},gd:0,fr:0,nm:0});merge(G,h);G.gd+=h.gd||0;G.fr+=h.fr||0;G.nm+=h.nm||0;if(h.fm)G.fm=h.fm;c.got=[...(c.got||[]),...q.g];
  if(q.o.length){c.o=q.o;c.p=Math.min(c.pm,c.p+c.pm*.4);if(p)p.hold=rest;return E('part',{n:q.o.length})}
  c.o=c.got;serve(s,id,c,{k:'bag',c:c.got,...G},E);if(p)p.hold=rest}
// 맛 평론가: 빠르기, 정성(황금·손맛), 가게 꾸미기, 직원 친절. 못 받아도 손해 없음
export const RIB=[.50,.62,.74];export const ribK=s=>1+.05*(s.rib||0);
export function critScore(s,r,h){const w=(s.staff||[]).filter(w=>w.on),kind=w.length?w.reduce((n,q)=>n+moodOf(q)/100*.6+((q.ed||{}).kind||0)/3*.4,0)/w.length:.6;const P=[['fast',Math.min(1,r*1.15),.4],['care',Math.min(1,.45+.55*Math.min(1,(h.gd||0)+(h.fm?1:0)+mod(s,'crisp')*.5)),.2],['deco',Math.min(1,decoN(s)/8),.22],['kind',kind,.18]];return{v:P.reduce((n,q)=>n+q[1]*q[2],0),low:[...P].sort((a,b)=>a[1]-b[1])[0][0]}}
function critic(s,c,h,r,x,y,ad=0){const q=critScore(s,r,h),n=s.rib||0;q.v+=ad;if(n<3&&q.v>=RIB[n]){s.rib=n+1;emit(s,'rib',{x,y,n:s.rib,v:c.v,cid:c.id})}else emit(s,'crit',{x,y,low:q.low,v:c.v,c:c.id})}
function serve(s,id,c,h,E){const p=s.players[id];if(p)p.hold=null;const r=c.p/c.pm;
  let v=(c.o.reduce((a,k)=>a+priceIt(s,k)*loveK(s,k),0)+(RE_.SEATFEE[s.shop]||0))*(1+.2*mod(s,'rumor'))*(1+.3*mod(s,'snow'))*payX(s)*ribK(s);const fr=mod(s,'crisp')?Math.min(h.fr||0,c.o.length):0;v+=fr*BAL.price.crisp*mod(s,'crisp')*payX(s);for(const k of c.o)s.sold[k]=(s.sold[k]||0)+1;
  if(c.sp==='rider')v*=CALL.pay;if(s.gb>0)v*=1.5;if(s.shop==='snack'){const G=c.got||c.o,[X,Y]=SPOS[c.slot];if(SETM.every(m=>G.includes(m)))gift(s,SNK.set*pmOf(s),X+.5,Y+.5,id,'set');if(c.sp==='stu'&&++s.schN===s.schT)gift(s,SNK.bonus*pmOf(s),X+.5,Y+.5,id,'sch')}if(c.gp&&++s.tmn===PUB.team){const[X,Y]=SPOS[c.slot];gift(s,PUB.bonus*pmOf(s),X+.5,Y+.5,id,'team')}
  s.combo++;s.bestCombo=Math.max(s.bestCombo,s.combo);v*=1+BAL.combo*Math.min(BAL.comboMax,s.combo-1);
  const hum=Object.keys(s.players).filter(isHum),team=hum.length>1&&Object.keys(h.by||{}).filter(k=>hum.includes(k)).length>1;
  let tip=(r>.35||c.dk)?v*BAL.tip*(c.dk?1.6:r)*(1+.4*mod(s,'jar')+decoTip(s)):0;{const w=(s.staff||[]).find(w=>w.id===id);if(w)tip*=1+.08*((w.ed||{}).kind||0)+(moodOf(w)>=80?.05:0)}if(team){tip+=v*BAL.teamBonus;s.team++;if(!s.loveT)s.love=Math.min(100,s.love+BAL.loveServe)}
  const gd=Math.min(h.gd||0,c.o.length);tip+=gd*BAL.gold.tip*payX(s);const nm=c.nm&&h.nm?1:0;if(nm)tip+=NOMU.tip*payX(s);
  const bn=mod(s,'bonus')&&(s.served+1)%(5-mod(s,'bonus'))===0;if(bn)tip=tip*2+300*payX(s);
  v=Math.round(v/100)*100;tip=Math.round(tip*(1+((s.hz||0)+(s.ft||0))/100)/100)*100;s.rev+=v+tip;s.tips+=tip;s.served++;c.st=kindOf(s.shop)==='table'&&c.sp!=='rider'?'eat':'happy';c.t=0;{const[X,Y]=SPOS[c.slot];if(c.sp==='granny')gift(s,FUN.granny*pmOf(s),X+.5,Y+.5,id,'granny');if(c.sp==='tuber'&&r>.4){s.buzz=FUN.buzz;emit(s,'buzz',{x:X+.5,y:Y+.5})}if(c.sp==='rider'){emit(s,'ridego',{});const F=dFee(s,v),D=s.dd=s.dd||[0,0,0,0];D[0]++;D[1]+=v;D[2]+=F[0];D[3]+=F[1]}else if(c.sp==='critic'&&SH_.forCritic(s,id,c,h,r,X+.5,Y+.5,v,payX(s)));else if(c.sp==='critic')critic(s,c,h,r,X+.5,Y+.5);else if(rf(s)<(r>.55?.55:.25))emit(s,'yum',{x:X+.5,y:Y+.5,c:c.id,w:gd?'gold':r>.7?'fast':r>.4?'good':'slow',f:c.o[Math.floor(rf(s)*c.o.length)],v:c.v})}
  if(h.k==='plate')s.dirtyQ.push(5);{const q=SPOS[c.slot];if(q)SH_.after(s,id,c,v,q[0]+.5,q[1]+.5,rf,payX(s))}
  E('serve',{v:v+tip,tip,team,combo:s.combo,...(bn?{bn:1}:{}),...(gd?{gd}:{}),...(fr?{fr}:{}),...(nm?{nm}:{}),...(h.fm?{fm:h.fm}:{})});
  if(s.love>=100){s.love=0;s.loveT=BAL.loveTime;emit(s,'love',{})}
}
const rimK=k=>{const[x,y]=k.split(',').map(Number),a=x===0||x===W-1,b=y===0||y===H-1;return a!==b};
// 무엇이든 옮기고 팔고 치울 수 있음(2027-01-02 사장님: 모든 맵에서 모든 요소 다 옮길 수 있어야). 영업에 하나는 꼭 있어야 하는 것만 못 없앰
export const fixd=()=>false;const isTb=s=>kindOf(s.shop)==='table';
// 손님 자리는 손님이 설 수 있는 데만: 창구는 가장자리, 테이블은 안쪽
const seatNo=(s,a,k)=>{if(a.t!=='serve')return'';const[x,y]=k.split(',').map(Number);if(isTb(s))return x&&y&&x<W-1&&y<H-1?'':'테이블은 안쪽에 놓아요';return rimK(k)?'':'손님 자리는 가장자리에 놓아요'};
// 화덕은 네 칸짜리라 통째로
export const ovKey=s=>{let b=null;for(const k in s.tiles)if(s.tiles[k].t==='decov'){const[x,y]=k.split(',').map(Number);if(!b||x+y<b[0]+b[1])b=[x,y]}return b&&key(...b)};
const ov4=(x,y)=>[[x,y],[x+1,y],[x,y+1],[x+1,y+1]];
function ovPut(s,k){const[X,Y]=k.split(',').map(Number),L=Object.values(s.players);for(const[a,b]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const c=ov4(X+a,Y+b);if(c.every(([x,y])=>x>=0&&y>=0&&x<W&&y<H&&!s.tiles[key(x,y)]&&!L.some(q=>q.x>x-.3&&q.x<x+1.3&&q.y>y-.3&&q.y<y+1.3))){for(const[x,y]of c)s.tiles[key(x,y)]={t:'decov'};return 1}}return 0}
function ovAny(s){if(ovPut(s,key(W-3,1)))return 1;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(ovPut(s,key(x,y)))return 1;return 0}
// 창구가 옮겨지면 손님 자리도 따라감
export function seatSync(s){if(!s)return;const tb=kindOf(s.shop)==='table';for(const k in s.tiles){const a=s.tiles[k];if(a.t!=='serve'||a.slot==null)continue;const[x,y]=k.split(',').map(Number),q=SPOS[a.slot];if(!q||q[0]!==x||q[1]!==y){SPOS[a.slot]=[x,y]}SDIR[a.slot]=tb?[0,-1]:y===0?[0,-1]:x===0?[-1,0]:x===W-1?[1,0]:[0,1]}}
function liftGrab(s,id,tk){const p=s.players[id],no=m=>emit(s,'bad',{x:p.x,y:p.y,id,m});
  if(p.lift&&tk){const w=seatNo(s,p.lift,tk);if(w)return no(w);const o=s.tiles[tk];if(p.lift.t==='decov'||o&&o.t==='decov'){if(p.lift.t!=='decov'||o||!ovPut(s,tk))return no(p.lift.t==='decov'?'빈 칸 네 개에 놓아요':'화덕은 먼저 들어서 옮겨요');p.lift=null;p.lf=null;s.ready={};s.mv=1;return emit(s,'place',{x:p.x,y:p.y,id})}if(o&&p.lf&&p.lf!==tk){const v=seatNo(s,o,p.lf);if(v)return no(v)}
    // 서로 바꾸기: 아래 있던 것은 들었던 자리로
    if(o&&p.lf&&p.lf!==tk&&!s.tiles[p.lf]){delete p.lift.fix;delete o.fix;s.tiles[tk]=p.lift;s.tiles[p.lf]=o;const f=p.lf;p.lift=null;p.lf=null;s.ready={};s.mv=1;retray(s);seatSync(s);menuBack(s);return emit(s,'swap',{x:p.x,y:p.y,id,a:tk,b:f})}}
  if(p.lift&&tk&&s.tiles[tk]){const o=s.tiles[tk];delete o.fix;s.tiles[tk]=p.lift;p.lift=o;p.lf=null;s.ready={};s.mv=1;retray(s);seatSync(s);menuBack(s);return emit(s,'place',{x:p.x,y:p.y,id})}
  if(p.lift){if(p.lift.t==='serve'&&!tk&&!isTb(s))return no('손님 자리는 가장자리에 놓아요');if(!tk||s.tiles[tk]){tk=null;let bd=2.6;for(let y=1;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x+.5-p.x,y+.5-p.y);if(!s.tiles[key(x,y)]&&d<bd&&d>.6&&!Object.values(s.players).some(q=>q!==p&&Math.floor(q.x)===x&&Math.floor(q.y)===y)){bd=d;tk=key(x,y)}}}
    if(!tk)return emit(s,'bad',{x:p.x,y:p.y,id,m:'빈 칸에 놓기'});{const w=seatNo(s,p.lift,tk);if(w)return no(w)}if(p.lift.t==='decov'){if(!ovPut(s,tk))return no('빈 칸 네 개에 놓아요');p.lift=null;p.lf=null;s.ready={};s.mv=1;return emit(s,'place',{x:p.x,y:p.y,id})}
    const[X,Y]=tk.split(',').map(Number);for(const o in s.players){const q=s.players[o];if(Math.floor(q.x)===X&&Math.floor(q.y)===Y&&o!==id&&!p.cr)return emit(s,'bad',{x:p.x,y:p.y,id,m:'상대가 서 있는 칸'})}
    for(const o in s.players){const q=s.players[o],r=BAL.radius+.01;if(q.x>X-r&&q.x<X+1+r&&q.y>Y-r&&q.y<Y+1+r){const c=[[X-r-q.x,0],[X+1+r-q.x,0],[0,Y-r-q.y],[0,Y+1+r-q.y]].filter(([a,b])=>!solid(s,Math.floor(q.x+a),Math.floor(q.y+b))).sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))[0];if(c){q.x+=c[0];q.y+=c[1]}else{const f=opens(s).filter(([a,b])=>a!==X||b!==Y).sort((a,b)=>Math.hypot(a[0]+.5-q.x,a[1]+.5-q.y)-Math.hypot(b[0]+.5-q.x,b[1]+.5-q.y))[0];if(f){q.x=f[0]+.5;q.y=f[1]+.5}}if(o===id||p.cr)q.wp=(q.wp||0)+1}}
    s.tiles[tk]=p.lift;p.lift=null;p.lf=null;s.ready={};s.mv=1;retray(s);seatSync(s);menuBack(s);return emit(s,'place',{x:p.x,y:p.y,id})}
  const a=s.tiles[tk];if(!a)return;s.mv=1;if(a.t==='decov'){const f=ovKey(s);for(const k in s.tiles)if(s.tiles[k].t==='decov')delete s.tiles[k];p.lift={t:'decov'};p.lf=f;s.ready={};return emit(s,'lift',{x:p.x,y:p.y,id})}
  delete a.fix;p.lift=a;p.lf=tk;delete s.tiles[tk];s.ready={};emit(s,'lift',{x:p.x,y:p.y,id})}
// 배달 컴퓨터: 가게마다 한 대, 옆 벽의 빈 조리대 자리
function pcPut(s){if(PLAN||s.nopc)return;if(Object.values(s.tiles).some(a=>a.t==='pc'))return;const L=[];for(let y=2;y<H-1;y++)L.push(key(W-1,y));for(let y=2;y<H-1;y++)L.push(key(0,y));const k=L.find(k=>s.tiles[k]&&s.tiles[k].t==='counter');if(k)s.tiles[k]={t:'pc'}}
export function freeTile(s){for(const y of[3,4,2,5,1])for(const x of[6,2,5,4,3,7,1]){const k=key(x,y);if(s.tiles[k])continue;
  if(Object.values(s.players).some(q=>Math.abs(q.x-x-.5)<.85&&Math.abs(q.y-y-.5)<.85))continue;
  s.tiles[k]={t:'counter'};const ok=!layoutBad(s);delete s.tiles[k];if(ok)return k}return null}
function putAnywhere(s,a){const k=freeTile(s);if(k){s.tiles[k]=a;return k}
  for(let y=1;y<H;y++)for(let x=0;x<W;x++)if(!s.tiles[key(x,y)]){s.tiles[key(x,y)]=a;return key(x,y)}}
export function addStation(s,t){ // 벽 쪽 빈 조리대를 새 기구로 바꾸고, 없으면 바닥에 놓음
  if(PAIR.includes(t)&&s.shop==='bung'){const n=Object.values(s.tiles).filter(a=>a.t===t).length;pair(s,t);const k=Object.keys(s.tiles).find(k=>s.tiles[k].t===t);if(Object.values(s.tiles).filter(a=>a.t===t).length>n)return k}
  let k=null;const C=[],SX={oden:3,fryer:6,spicy:W-3,tteok:W-5,hotteok:2}[t];if(SX)C.push(key(SX,H-1));if(PLAN&&MENU[t]){for(const q of MENU[t].z&&PLAN.bed||PLAN.st)C.push(key(...q));if(MENU[t].z&&PLAN.bed){const k=C.find(c=>s.tiles[c]&&s.tiles[c].t==='decow');if(!k)return null;s.tiles[k]={t,i:null,p:0,n:0,st:'e'};return k}}else if(MENU[t]){const c=W>>1;const by_=botY(s.shop);for(const d of[-1,1,-3,3])C.push(key(c+d,by_));for(let x=1;x<W-1;x++)C.push(key(x,by_))}if(!PLAN)for(let x=2;x<W-2;x++)C.push(key(x,H-1));for(let y=H-2;y>3;y--)C.push(key(0,y),key(W-1,y));if(MENU[t]&&MENU[t].z&&!PLAN){const y=H-4;for(let x=2;x<W-2;x+=2){const c=key(x,y);if(!s.tiles[c]){s.tiles[c]={t,i:null,p:0,n:0,st:'e'};if(!layoutBad(s))return c;delete s.tiles[c]}}}if(t!=='counter')for(const c of C)if(s.tiles[c]&&s.tiles[c].t==='counter'){k=c;break}
  if(!k)k=gbGive(s,C)||freeTile(s);if(!k)return null;s.tiles[k]={t,i:null,p:0,n:0};if(t==='mold')s.tiles[k].st='empty';if(POT[t])s.tiles[k].n=BAL.oden.max;if(t==='fryer')s.tiles[k].c=[];if(TWO[t])s.tiles[k].st='e';return k}
// ── 재료통
export const isIg=t=>!!t&&t.startsWith('ig_');
const hasIg=(s,g)=>{for(const k in s.tiles)if(s.tiles[k].t==='ig_'+g)return true;return false},noLock=t=>SUP[t]||isIg(t);
// 이 기구가 지금 받을 재료('' 면 맨손). 통이 없으면(놓을 자리가 없던 가게) 그냥 됨
export function needAt(s,k,id,hh){const a=k&&s.tiles[k];if(a&&isFry(a)&&(oilBad(s,a)||(id&&s.players[id]&&(s.players[id].hold||{}).k==='oil'&&oilIdle(a)&&(a.ol||0)>0)))return'';if(!s.ing||!a||!TWO[a.t]||(id&&!isHum(id)))return'';if(GIM[a.t]&&a.st==='q')return gbNeed(s,a,id&&s.players[id]?s.players[id].hold:hh);const q=NEED[a.t]&&NEED[a.t][a.st],g=q?q[a.rp||0]||'':'';if(g==='cold'&&a.rp===1&&nomu(s,a))return'';return g&&hasIg(s,g)?g:''}
// 냉장고에서 꺼낸 것: 치킨무 mu, 소스 sc
const subOf=a=>a.rp===1?'mu':'sc';
export const hasIng=(s,k,h)=>{const a=s.tiles[k],g=a&&TWO[a.t]&&needAt(s,k,0,h);return !g||!!(h&&h.k==='ing'&&h.g===g&&(g!=='cold'||(h.c||[]).includes(subOf(a)))&&(g!=='gset'||gbTray(a,h).length>0))};
export const ndName=(s,k)=>{const g=needAt(s,k);return g==='cold'?{mu:'치킨무',sc:'소스'}[subOf(s.tiles[k])]:igName(s.shop,g)};
export const ndIc=(s,k)=>{const g=needAt(s,k);return g==='cold'?subOf(s.tiles[k]):g};
export const igNeed=s=>{const o=[];for(const m of s.menu){const N=NEED[m];if(N&&TWO[m])for(const q of TWO[m].L)for(const g of N[q]||[])if(g&&!o.includes(g))o.push(g)}return o};
export function ensureIng(s){if(s.shop==='bung')return;const want=s.ing?igNeed(s):[],T=s.tiles;if(s.menu.some(isDk)&&!want.includes('cold'))want.push('cold');for(const k in T)if(T[k].t==='ig_cold'&&k.endsWith(','+(H-1)))T[k]={t:'counter'};for(const k in T)if(isIg(T[k].t)&&!want.includes(T[k].t.slice(3)))T[k]=T[k].w?{t:'decow',fix:1}:{t:'counter'};
  // 화면 아래로 잘리던 재료통을 옆줄로(한 번만)
  if(!flipOf(s.shop)&&s.igm!==1&&Object.keys(T).some(k=>isIg(T[k].t))){s.igm=1;const B=Object.keys(T).filter(k=>isIg(T[k].t)&&+k.split(',')[1]===H-1),F=Object.keys(T).filter(k=>{const[x,y]=k.split(',').map(Number);return(x===0||x===W-1)&&y>0&&y<H-1&&T[k].t==='counter'&&!T[k].i&&!T[k].fix}).sort((a,b)=>a.split(',')[1]-b.split(',')[1]);for(const k of B){const f=F.shift();if(!f)break;const q=T[k];T[k]=T[f];T[f]=q}}
  // 키 큰 냉장고가 뒤쪽 재료를 가리지 않게 벽 안쪽으로(한 번만)
  if(!flipOf(s.shop)&&!s.igf&&Object.keys(T).some(k=>T[k].t==='ig_cold')){s.igf=1;for(const k of Object.keys(T).filter(k=>T[k].t==='ig_cold')){const[x,y]=k.split(',').map(Number);if(x!==0&&x!==W-1)continue;const f=Object.keys(T).filter(q=>{const[a,b]=q.split(',').map(Number);return a===x&&b>1&&b<y&&!T[q].fix&&!T[q].i&&!T[q].w===!T[k].w&&(T[q].t==='counter'||isIg(T[q].t))}).sort((a,b)=>a.split(',')[1]-b.split(',')[1])[0];if(f){const q=T[k];T[k]=T[f];T[f]=q}}}
  const miss=gbMiss(s,want.filter(g=>!hasIg(s,g)));if(!miss.length)return;const pt=k=>k.split(',').map(Number),st=g=>Object.keys(T).filter(k=>NEED[T[k].t]&&Object.values(NEED[T[k].t]).some(q=>q.includes(g))).map(pt);
  const all=Object.keys(T).filter(k=>TWO[T[k].t]&&s.menu.includes(T[k].t)).map(pt);if(!all.length)return;const cx=all.reduce((n,q)=>n+q[0],0)/all.length,cy=all.reduce((n,q)=>n+q[1],0)/all.length;
  // 냉장고는 키가 커서 옆벽에
  if(miss.includes('cold')){const side=k=>{const[x,y]=pt(k);return(x===0||x===W-1)&&y>0&&y<H-1},q=Object.keys(T).filter(k=>side(k)&&(T[k].t==='counter'&&!T[k].i||T[k].t==='decow')).sort((a,b)=>{const d=k=>{const[x,y]=pt(k);return Math.min(...all.map(q=>Math.hypot(q[0]-x,q[1]-y)))*.3+(pt(k)[1]===1?4:pt(k)[1])*1.4+(T[k].t==='decow'?.6:0)};return d(a)-d(b)})[0];if(q){T[q]={t:'ig_cold',...(T[q].t==='decow'?{w:1}:{})};miss.splice(miss.indexOf('cold'),1)}}
  let free=Object.keys(T).filter(k=>T[k].t==='counter'&&!T[k].i&&!T[k].fix);const spare=free.length<7?1:2,sc=k=>{const[x,y]=pt(k);return Math.min(...all.map(q=>Math.hypot(q[0]-x,q[1]-y)))+.35*Math.hypot(x-cx,y-cy)+(y===H-1&&!flipOf(s.shop)?6:0)};
  free=free.sort((a,b)=>sc(a)-sc(b)).slice(0,Math.max(0,Math.min(miss.length,free.length-spare)));
  // 조리대가 모자라면 가까운 벽 쪽 자리에 재료 선반을 둠
  if(free.length<miss.length){const q=Object.keys(T).filter(k=>T[k].t==='decow'&&DIR.some(([a,b])=>{const[x,y]=pt(k),X=x+a,Y=y+b;return X>=0&&Y>=0&&X<W&&Y<H&&!T[key(X,Y)]})).sort((a,b)=>sc(a)-sc(b));while(free.length<miss.length&&q.length){const k=q.shift();T[k]={...T[k],w:1};free.push(k)}}
  // 쓰는 순서대로 가까운 자리에
  for(const g of miss){if(!free.length)break;const S=st(g);if(!S.length)continue;const d=k=>{const[x,y]=pt(k);return Math.min(...S.map(q=>Math.hypot(q[0]-x,q[1]-y)))};free.sort((a,b)=>d(a)-d(b));{const k=free.shift();T[k]={t:'ig_'+g,...(T[k].w?{w:1}:{})}}}for(const k of free)if(T[k].w)delete T[k].w}
export const setIng=(s,v)=>{if(s.phase!=='prep')return;s.ing=v?1:0;s.ready={};ensureIng(s)};
// 요리 순서(화면에 계속 써 둠): 이어지는 같은 재료는 하나로
const ABC={grill:'굽기',fry:'튀기기',oven:'굽기',steam:'찌기',wash:'돌리기'};
export function orderOf(s,t){const Z=TWO[t],o=[],M=MENU[t];if(!Z)return o;for(const q of Z.L){if('abc'.includes(q)){o.push({n:ABC[M.b]||'굳히기',q,a:0,b:0});continue}const z=Z.st[q];if(!z)continue;for(let i=0;i<(z[2]||1);i++){const g=NEED[t]&&NEED[t][q]&&s.ing&&hasIg(s,NEED[t][q][i])?NEED[t][q][i]:'',n=g&&g!=='cold'?igName(s.shop,g):nth(t,q,i)||z[0],l=o[o.length-1];if(l&&l.n===n&&l.q===q)l.b=i;else o.push({n,g:g==='cold'?(i===1?'mu':'sc'):g,q,a:i,b:i})}}return o}
export function layoutBad(s){ // 모든 기구에 손이 닿는지
  const seen={},q=[];for(const id in s.players){const p=s.players[id],k=key(Math.floor(p.x),Math.floor(p.y));seen[k]=1;q.push(k);break}
  if(!q.length){q.push('3,2');seen['3,2']=1}
  while(q.length){const[x,y]=q.pop().split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(x+a,y+b);if(x+a<0||y+b<0||x+a>=W||y+b>=H||seen[k]||s.tiles[k])continue;seen[k]=1;q.push(k)}}
  for(const id in s.players){const p=s.players[id];if(!seen[key(Math.floor(p.x),Math.floor(p.y))])return'둘이 서로 막혀 있음'}
  for(const k in s.tiles){if(s.tiles[k].t.startsWith('deco')||['counter','warmer','freezer','belt','picker','pourer','filler','serve'].includes(s.tiles[k].t)||s.tiles[k].fix)continue;const[x,y]=k.split(',').map(Number);if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen[key(x+a,y+b)])){s._bad=k;return'손이 안 닿는 기구가 있음'}}
  return null}
// 정말 구석에 박힌 기구는 막지 않고 손 닿는 빈 조리대와 자리를 바꿔 줌
function freeBad(s){for(let n=0;n<12;n++){const b=layoutBad(s);if(!b||b[0]!=='손')return b;const k=s._bad,a=s.tiles[k],[x,y]=k.split(',').map(Number);let ok=0;const C=Object.keys(s.tiles).filter(q=>s.tiles[q].t==='counter'&&!s.tiles[q].i&&!s.tiles[q].w&&!s.tiles[q].fix).sort((p,q)=>{const d=z=>{const[u,v]=z.split(',').map(Number);return Math.hypot(u-x,v-y)};return d(p)-d(q)});for(const q of C){const o=s.tiles[q];s.tiles[q]=a;s.tiles[k]=o;const z=layoutBad(s);if(!z||(z[0]==='손'&&s._bad!==q)){ok=1;break}s.tiles[q]=o;s.tiles[k]=a}if(!ok)return null;const g=GOODS[s.shop].find(g=>g[0]===a.t);emit(s,'msg',{m:(g?g[2]+' : ':'')+'구석이라 손 닿는 자리로 옮겨 뒀어요'})}return null}
export function setReady(s,id){if(s.phase!=='prep')return;if(!Object.values(s.players).some(p=>p.lift)){ensureIng(s);oilPut(s)}if(Object.values(s.players).some(p=>p.lift))return emit(s,'msg',{m:'든 기구를 먼저 내려놓기'});
  const b=freeBad(s);delete s._bad;if(b)return emit(s,'msg',{m:b});s.ready[id]=!s.ready[id];
  if(Object.keys(s.players).every(k=>s.ready[k])){resetDay(s);s.phase='open';emit(s,'open',{})}}
const blank=t=>{if(t==='mold2')return{...blank('mold'),nb:1};if(t==='fryer2')return{...blank('fryer'),so:1};const a={t,i:null,p:0,n:0};if(t==='mold')a.st='empty';if(TWO[t])a.st='e';if(HOT[t]||t==='fryer')a.c=[];if(t==='fryer')a.so=0;if(POT[t])a.n=BAL.oden.max;if(t==='belt')a.d=1;if(t==='filler')a.d=0;return a};
export function buy(s,t,id='h'){if(s.phase!=='prep')return;const g=GOODS[s.shop].find(g=>g[0]===t),p=s.players[id];if(!g||!p)return;if(s.money<g[1])return emit(s,'msg',{m:'가게 돈이 모자람'});
  if(t==='flipper'){const k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='mold'&&!s.tiles[k].fx),q=Object.values(s.players).find(q=>q.lift&&q.lift.t==='mold'&&!q.lift.fx);if(!k&&!q)return emit(s,'msg',{m:'모든 틀에 이미 달림'});if(k)s.tiles[k].fx=1;else q.lift.fx=1;s.money-=g[1];return emit(s,'buy',{at:k})}
  if(p.lift)return emit(s,'msg',{m:'든 기구를 먼저 내려놓기'});if(t==='decov'&&ovKey(s))return emit(s,'msg',{m:'화덕은 하나만 놓아요'});if(t==='serve'){const u=new Set(Object.values(s.tiles).filter(a=>a.t==='serve').map(a=>a.slot)),n=SLOTS.map((_,i)=>i).find(i=>!u.has(i));if(n==null)return emit(s,'msg',{m:'손님 자리는 '+SLOTS.length+'개까지. 가게를 넓히면 늘어나요'});p.lift={t,slot:n}}else p.lift=blank(t);if(t==='pc')s.nopc=0;p.lf=null;s.money-=g[1];s.ready={};emit(s,'buy',{id,lift:1})}
// 산 값 그대로 되팔기
const gk=a=>a.t==='mold'&&a.nb?'mold2':a.t==='fryer'&&a.so===1?'fryer2':a.t;
export const goodKey=gk;
export function sellOK(s,a){if(!a||!priceOf(s,gk(a))||a.t==='counter')return 0;const T=Object.values(s.tiles);if(s.shop!=='bung'){if(a.t==='mold'&&!T.some(q=>q.t==='mold'))return 0;if(MENU[a.t]&&cntT(s,a.t)<freeN(s,a.t))return 0}else if((SIDES[a.t]||a.t==='fryer')&&!T.some(q=>gk(q)===gk(a)))return 0;return priceOf(s,gk(a))+(a.fx?priceOf(s,'flipper'):0)+(a.t==='freezer'?a.c.length*300:0)}
// 이 메뉴를 만들 기구가 다 있는지(포장마차)
function canMake(s,m){const T=Object.values(s.tiles),h=t=>T.some(a=>a.t===t);if(m.startsWith('fish:'))return h('mold')&&h('batter')&&h(m.slice(5));if(m.startsWith('hb:'))return T.some(a=>a.t==='fryer'&&(a.so==null||(m==='hb:sotteok')===!!a.so));return h(m)}
function menuBack(s){if(s.shop!=='bung')return;const b=(s.mx||[]).filter(m=>canMake(s,m));if(b.length){s.mx=s.mx.filter(m=>!b.includes(m));for(const m of b)if(!s.menu.includes(m))s.menu.push(m);emit(s,'msg',{m:b.map(m=>NM[m]).join(', ')+' 다시 팔아요'})}}
export function sellWhy(s,a){if(!a)return'';const T=Object.values(s.tiles);if(a.t==='serve'&&!T.some(q=>q.t==='serve'))return'손님 자리는 하나 있어야 해요';if(a.t==='tray'&&trayN(s)<s.menu.length)return'음식마다 칸이 하나씩은 있어야 해요';if(['lwash','ldry','cartp'].includes(a.t)&&!T.some(q=>q.t===a.t))return'이불 빨래에 꼭 필요해요. 옮기기만 돼요';if(s.shop!=='bung')return!s.menu.some(m=>T.some(q=>q.t===m))&&MENU[a.t]?'이것까지 없으면 팔 음식이 없어요':'';if(!s.menu.some(m=>canMake(s,m)))return'이것까지 없으면 팔 음식이 없어요';return''}
// 포크레인: 바로 팔거나 지우기
export function crSell(s,id,tk){const p=s.players[id];if(s.phase!=='prep'||!p)return;if(!p.lift){const a=tk&&s.tiles[tk];if(!a)return;s.mv=1;if(a.t==='decov'||a.t==='decow'||a.t==='decog'){for(const k in s.tiles)if(s.tiles[k].t===a.t&&(a.t==='decov'||k===tk))delete s.tiles[k];s.ready={};return emit(s,'msg',{m:'치웠어요'})}delete s.tiles[tk];const w=sellWhy(s,a);if(w){s.tiles[tk]=a;return emit(s,'msg',{m:w})}delete a.fix;p.lift=a}sell(s,id);retray(s);seatSync(s)}
export function sell(s,id){const p=s.players[id];if(s.phase!=='prep'||!p||!p.lift)return;const w=sellWhy(s,p.lift);if(w)return emit(s,'msg',{m:w});const v=sellOK(s,p.lift),t=p.lift.t;p.lift=null;p.lf=null;s.money+=v;s.ready={};s.mv=1;retray(s);if(t==='pc')s.nopc=1;
  if(s.shop==='bung'){const g=s.menu.filter(m=>!canMake(s,m));if(g.length){s.menu=s.menu.filter(m=>!g.includes(m));s.mx=[...new Set([...(s.mx||[]),...g])];emit(s,'msg',{m:g.map(m=>NM[m]).join(', ')+' 메뉴도 잠깐 빠져요'})}}
  emit(s,'sold',{id,v,x:p.x,y:p.y})}
// ── 금고: 가게에서 빼고 넣는 쪽 (서버 금고는 vault.js)
export function safeList(s){const o={};for(const a of Object.values(s.tiles)){if(a.t==='counter'||MENU[a.t]||SIDES[a.t]||a.t==='fryer'||!priceOf(s,gk(a)))continue;const k=gk(a)+(a.fx?'+':'');o[k]=(o[k]||0)+1}if((o.mold||0)+(o['mold+']||0)+(o.mold2||0)+(o['mold2+']||0)<2)for(const q of['mold','mold+','mold2','mold2+'])delete o[q];return o}
export function safeTake(s,key0){if(s.phase!=='prep'||!safeList(s)[key0])return null;const fx=key0.endsWith('+'),t=fx?key0.slice(0,-1):key0,k=Object.keys(s.tiles).filter(k=>gk(s.tiles[k])===t&&!!s.tiles[k].fx===fx).pop();if(!k)return null;const a=s.tiles[k],o={t};if(a.fx)o.fx=1;if(a.d!=null)o.d=a.d;if(t==='freezer')s.money+=(a.c||[]).length*300;const[x,y]=k.split(',').map(Number);if(x===0||y===0||x===W-1||y===H-1)s.tiles[k]={t:'counter'};else delete s.tiles[k];s.ready={};return o}
export function safeGive(s,id,it){const a=blank(it.t);if(it.fx)a.fx=1;if(it.d!=null)a.d=it.d;const p=s.players[id];s.ready={};if(s.phase==='prep'&&p&&!p.lift){p.lift=a;return'lift'}if(s.phase!=='prep')return null;const k=freeTile(s);if(!k)return null;s.tiles[k]=a;return k}
export const isGood=(s,t)=>!!priceOf(s,t);
export function rot(s,id,tk){const p=s.players[id];if(s.phase!=='prep'||!p)return;const a=p.lift||s.tiles[tk];if(!a)return;if(ROT[a.t])a.d=((a.d||0)+1)%4;else a.ry=((a.ry||0)+1)%4;s.ready={};emit(s,'rot',{x:p.x,y:p.y,id})}
export function upgrade(s,k){if(s.phase!=='prep'||!BAL.up[k])return;const n=s.up[k]||0,c=BAL.up[k][n];if(c==null)return;if(s.money<c)return emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=c;s.up[k]=n+1;capSync(s);s.ready={};emit(s,'upg',{t:k})}
export function setHard(s,v){if(s.phase!=='prep')return;s.hard=v===1||v===true?1:0;s.slow=v===2?1:0;s.ready={}}
export function crowd(s,n){if(s.phase!=='prep')return;s.dm=Math.max(0,Math.min(s.lv,n|0));s.ready={}}
// 넓힐 때 손댄 배치는 그대로 두고, 새로 생긴 가장자리와 손님 자리만 채움
function regrow(s,oW,oH,old,oN){const t={},xy=k=>k.split(',').map(Number),ov=[];for(const k in old){const[x,y]=xy(k);if(old[k].t==='decov'){ov.push([x,y]);continue}t[key(x===oW-1?W-1:x,y===oH-1?H-1:y)]=old[k]}
  const N=baseTiles(s.shop),at={};for(const k in N)if(N[k].t==='serve')at[N[k].slot]=k;
  for(const k in N){const[x,y]=xy(k),nx=x>=oW-1&&x<W-1,ny=y>=oH-1&&y<H-1;if(t[k]||!(x===0||y===0||x===W-1||y===H-1)||!(nx||ny))continue;const a=N[k];t[k]=a.t==='serve'||['bin','pc','lwash','ldry','cartp'].includes(a.t)||MENU[a.t]?{t:'counter'}:a}
  s.tiles=t;if(ov.length){const x=Math.min(...ov.map(q=>q[0])),y=Math.min(...ov.map(q=>q[1])),d=x>=oW-4?W-oW:0;if(!ovPut(s,key(x+d,y)))ovAny(s)}
  const tb=isTb(s),free=k=>{const[x,y]=xy(k);return tb?!t[k]&&x>0&&y>0&&x<W-1&&y<H-1:rimK(k)&&t[k]&&(t[k].t==='counter'||t[k].t==='decow')};
  for(let i=oN;i<SLOTS.length;i++){const[X,Y]=xy(at[i]||'1,1'),C=[];for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(free(key(x,y)))C.push([x,y]);C.sort((a,b)=>Math.hypot(a[0]-X,a[1]-Y)-Math.hypot(b[0]-X,b[1]-Y));if(C[0])t[key(...C[0])]={t:'serve',slot:i}}
  seatSync(s)}
// 가게 넓히기: 오른쪽과 아래로 늘어나고, 벽 쪽 기구는 새 벽으로 따라감
export function expand(s){if(s.phase!=='prep')return;const z=BAL.size[s.lv+1];if(!z)return;if(s.money<z[3])return emit(s,'msg',{m:'가게 돈이 모자람'});
  const oW=W,oH=H,oN=SLOTS.length,old=s.tiles,t={},keep=[];s.money-=z[3];s.lv++;s.dm=s.lv;setSize(s.lv,s.shop);if(s.mv)regrow(s,oW,oH,old,oN);else if(PLAN)replan(s,oW,oH);else{
  for(const k in old){let[x,y]=k.split(',').map(Number);if(flipOf(s.shop)?y===oH-1:y===0){if(s.shop==='bung'&&old[k].slot==null&&old[k].t!=='counter'&&!old[k].t.startsWith('deco'))keep.push(old[k]);continue}if(old[k].slot!=null)continue;if(x===oW-1)x=W-1;if(y===oH-1)y=H-1;t[key(x,y)]=old[k]}
  const lost=keep;if(kindOf(s.shop)==='table')for(const[x,y]of SPOS){const a=t[key(x,y)];if(a)lost.push(a)}s.tiles=rim(t,s.shop);for(const a of lost)if(a.t!=='counter')putAnywhere(s,a)}retray(s);for(const i in s.players){const p=s.players[i];if(solid(s,Math.floor(p.x),Math.floor(p.y))){p.x=i==='h'?3.5:W-3.5;p.y=2.5}}s.ready={};emit(s,'expand',{})}
export function pickCard(s,c){if(s.phase!=='pick'||!s.pick)return;if(c&&!s.pick.includes(c))return;
  if(c){s.cards[c]=(s.cards[c]||0)+1;const d=CARDS[c];if(d.menu)s.menu.push(d.menu);if(d.st)addStation(s,d.st)}s.pick=null;s.mb=1;s.phase='prep';resetDay(s);if(c)emit(s,'card',{c})}
// 뽑은 카드 버리기: 메뉴 카드는 메뉴와 기구도 같이 빠짐
export function dropCard(s,c){if(s.phase!=='prep'||!s.cards[c])return;const d=CARDS[c];if(--s.cards[c]<=0)delete s.cards[c];s.ready={};
  if(d.menu){s.menu=s.menu.filter(m=>m!==d.menu);for(const a of[...Object.values(s.tiles),...Object.values(s.players).map(p=>p.lift).filter(Boolean)])if(a.t==='freezer'){const n=a.c.length;a.c=a.c.filter(f=>'fish:'+f!==d.menu);s.money+=(n-a.c.length)*300}}
  if(d.st)dropSt(s,d.st);
  emit(s,'cdrop',{c})}
export const autoOn=(s,k,t)=>{const[x,y]=k.split(',').map(Number);return DIR.some(([a,b])=>s.tiles[key(x+a,y+b)]?.t===t)};
export function nextDay(s){if(s.phase!=='result')return;s.day++;PP.restDue(s);s.fly=0;s.crt=0;s.phase='pick';if(!s.pick)rollCards(s)}
function rollCards(s){const all=Object.keys(CARDS).filter(c=>{const d=CARDS[c];return(!d.shop||d.shop===s.shop)&&(s.cards[c]||0)<(d.max||1)});
  const menu=all.filter(c=>CARDS[c].menu),rest=all.filter(c=>!CARDS[c].menu),out=[];
  if(menu.length)out.push(menu[Math.floor(rnd(s)*menu.length)]);
  while(out.length<3&&rest.length)out.push(rest.splice(Math.floor(rnd(s)*rest.length),1)[0]);
  while(out.length<3){const m=menu.find(c=>!out.includes(c));if(!m)break;out.push(m)}
  s.pick=out;if(!out.length){s.phase='prep';resetDay(s)}}
// ── 술집: 취한 손님, 민증, 회식, 골든벨, 대리
const PUB={dr:26,team:3,bonus:6000,bell:16,dtip:1500};
function pubCome(s,c){const r=rf(s);if(c.gp)return;if(c.o.some(isAlc)&&r<.2){c.idn=1;c.al=1;const Y=idYear();c.yr=rf(s)<.5?Y-Math.floor(rf(s)*6):Y+1+Math.floor(rf(s)*2)}else if(r<.42){c.dk=1;c.p=c.pm=c.pm*1.3}}
function pubLeave(s,c,dt){if(c.dr==null)c.dr=(c.got||c.o).some(isAlc)&&(c.dk||rf(s)<.3)&&s.time<dayLen(s)-8?1:0;if(c.dr===1){if(!c.dw)emit(s,'drask',{slot:c.slot});c.dw=(c.dw||0)+dt;if(c.dw<PUB.dr)return true;c.dr=3;return false}if(c.dr===2){c.dw+=dt;if(c.dw<2.6)return true;const[x,y]=SPOS[c.slot];gift(s,PUB.dtip*pmOf(s),x+.5,y+.5,null,'dr');c.dr=4}return false}
function pubStep(s,dt,free,come){const D=dayLen(s);if(s.gb>0)s.gb=Math.max(0,s.gb-dt);if(s.time>=D)return;
  if(!s.tmd&&s.time>D*.3){const f=free();if(f.length>=PUB.team){s.tmd=1;s.tmn=0;f.sort((a,b)=>Math.abs(SPOS[a][1]-SPOS[f[0]][1])*9+Math.abs(SPOS[a][0]-SPOS[f[0]][0])-Math.abs(SPOS[b][1]-SPOS[f[0]][1])*9-Math.abs(SPOS[b][0]-SPOS[f[0]][0]));for(const q of f.slice(0,PUB.team)){come(q);const c=s.cust[s.cust.length-1];Object.assign(c,{gp:1,idn:0,al:0,dk:0});c.p=c.pm=c.pm*1.6}emit(s,'team',{n:PUB.team})}}
  if(!s.gbd&&s.time>D*.5){const c=s.cust.find(c=>c.st==='eat'&&c.t>1.5&&!c.dr);if(c){s.gbd=1;s.gb=PUB.bell;for(const q of s.cust)if(q.st==='wait')q.p=q.pm;const[x,y]=SPOS[c.slot];emit(s,'gbell',{slot:c.slot,x:x+.5,y:y+.5})}}}
// ── 분식집: 학교 끝난 아이들, 떡튀순 세트
const SNK={at:[.28,.66],n:3,bonus:2500,set:1000};
function snackStep(s,free,come){s.sch=s.sch||0;if(s.sch<SNK.at.length&&s.time>dayLen(s)*SNK.at[s.sch]&&s.time<dayLen(s)){const f=free();if(f.length<2)return;s.sch++;s.schN=0;const n=Math.min(SNK.n,f.length);s.schT=n;for(let i=0;i<n;i++){come(f[i]);const c=s.cust[s.cust.length-1];c.sp='stu';c.o=c.o.slice(0,2);c.p=c.pm=c.pm*1.5}emit(s,'sch',{n})}}
function order(s,cfg){return RE_.fix(s,order0(s,cfg),rnd)}
function order0(s,cfg){if(s.shop==='snack'&&SETM.every(m=>s.menu.includes(m))&&rnd(s)<.28)return[...SETM];const n=1+Math.floor(rnd(s)*cfg.size);
  if(s.shop==='bung'){const o=[],any=l=>l[Math.floor(rnd(s)*l.length)];for(let i=0;i<n;i++){const k=[...new Set(o)];const F=s.menu.filter(m=>!isSide(m)),D=s.menu.filter(isSide);o.push(any(!s.hard&&k.length>1?k:D.length&&rnd(s)<.4?D:F))}return o}
  const DR=m=>isDk(m)||m==='beer',FD=s.menu.filter(m=>!DR(m)),DD=s.menu.filter(DR),all=s.menu;if(DD.length&&FD.length){const q=order({...s,menu:FD,get seed(){return s.seed},set seed(v){s.seed=v}},cfg);if(s.shop==='pub'){const A=DD.filter(isAlc),n=rnd(s)<.45?2:1;for(let i=0;i<n&&A.length;i++)q.push(A[Math.floor(rnd(s)*A.length)]);return q.slice(0,1).concat(q.slice(-n))}if(rnd(s)<.55)q.push(DD[Math.floor(rnd(s)*DD.length)]);return q}
  const o=[],kd=kindOf(s.shop),lv=locNow(s),W0=m=>lv&&lv.love===m?3:MENU[m].z?1.6:1,any=l=>{let q=rnd(s)*l.reduce((a,m)=>a+W0(m),0);for(const m of l)if((q-=W0(m))<=0)return m;return l[0]};
  if(kd==='buffet'){const l=[...s.menu];for(let i=0;i<Math.min(s.menu.length,1+n);i++)o.push(l.splice(Math.floor(rnd(s)*l.length),1)[0]);return o}
  for(let i=0;i<n;i++){const k=[...new Set(o)],l=(k.length>1?k:s.menu).filter(m=>!(MENU[m].z&&o.includes(m)));if(l.length)o.push(any(l))}return o}
// 방2(사람·폰)가 쓰는 도구
export const PX={emit,pm:s=>pmOf(s),serveAt:(s,c)=>serveAt(s,c),bfs:(...a)=>bfs(...a),why:machWhy,oil:oilBad,pickable,freeTile,sync:s=>capSync(s),dayLen:s=>dayLen(s),W:()=>W,H:()=>H,cost:(s,t)=>priceOf(s,t),blank:t=>blank(t),bad:s=>{const b=layoutBad(s);delete s._bad;return b},floor:(s,k)=>{const[x,y]=k.split(',').map(Number);return x>0&&y>0&&x<W-1&&y<H-1&&!s.tiles[k]},name:t=>({picker:'집게 로봇',pourer:'반죽 기계',filler:'속 기계',packer:'포장기',robo:'서빙 로봇'})[t]||'기계',
  stuck:(s,k)=>{const[x,y]=k.split(',').map(Number);for(const[a,b]of DIR){const q=s.tiles[key(x+a,y+b)];if(!q)continue;if(q.t==='mold'&&q.st==='done')return q.f;if(q.t==='fryer'&&q.c&&q.c.length)return'hb:'+q.c[0];if(TWO[q.t]&&q.st==='d'&&q.n>0)return q.t}return''},beltEnd:(s,k)=>{const[x,y]=k.split(',').map(Number),d=DIR[s.tiles[k].d||0];return key(x+d[0],y+d[1])}};
export function step(s,dt){PP.tick(s,dt,PX);
  if(s.phase==='open'){for(const q in s.players){const h=s.players[q].hold;if(h&&h.k==='bag'&&!h.c.length)s.players[q].hold=null;handBack(s.players[q])}for(const k in s.tiles){const a=s.tiles[k];if(a.t==='counter'&&a.i&&a.i.k==='bag'&&!a.i.c.length)a.i=null}}
  if(s.phase==='prep'){checkMaster(s);for(const w of s.staff||[])if(w.x==null||solid(s,Math.floor(w.x),Math.floor(w.y)))standBy(s,w)}
  for(const id in s.players){const p=s.players[id];p.busy=0;if(!p.act||s.phase!=='open')continue;const a=s.tiles[p.tk];if(!a)continue;
    const[x,y]=p.tk.split(',').map(Number),E=(k,o)=>emit(s,k,{x:x+.5,y:y+.5,id,...o}),hs=1+.5*mod(s,'hands');
    if(a.t==='board'&&a.i&&PREP[a.i.k]&&!p.hold){p.busy=1;a.p+=dt*hs/BAL.chop;if(a.p>=1){a.i={k:PREP[a.i.k],by:{...(a.i.by||{}),[id]:1}};a.p=0;E('chopped')}}
    else if(a.t==='sink'&&a.n>0&&!p.hold){p.busy=2;a.p+=dt*hs/BAL.wash;if(a.p>=1){a.p=0;a.n--;for(const k in s.tiles)if(s.tiles[k].t==='plates'){s.tiles[k].n++;break}E('washed')}}
    else if(a.t==='mold'&&a.st==='flip'){a.gd=a.p*burnT(s)<=goldSec(s)?1:0;if(a.gd)E('gold');a.st='b';a.p=0;a.by[id]=1;E('flip')}
    else if(a.t==='mold'&&a.st==='burnt'){p.busy=3;a.p+=dt/BAL.scrape;if(a.p>=1){a.st='empty';a.p=0;a.f=null;E('scraped')}}
  }
  if(s.phase!=='open')return;
  const fd=feeling(s)?.3:1,cfg=dayCfg(s),sp=1+.2*mod(s,'fire'),xb=12*mod(s,'thick'),love=s.loveT>0;
  if(love){s.loveT=Math.max(0,s.loveT-dt)}
  for(const k in s.tiles){const a=s.tiles[k],[x,y]=k.split(',').map(Number),E=(q)=>emit(s,q,{x:x+.5,y:y+.5});
    if(a.t==='mold'){const M=BAL.mold;
      if(a.st==='a'){a.p+=dt*sp/M.a;if(a.p>=1){a.st='flip';a.p=0;E('ding')}}
      else if(a.st==='b'){a.p+=dt*sp/M.b;if(a.p>=1){a.st='done';a.n=moldN(s)+(a.xn||0);a.xn=0;a.p=0;E('done')}}
      else if((a.st==='flip'||a.st==='done')&&!love&&!a.nb){const o=a.p;a.p+=dt*fd/burnT(s);if(o<.72&&a.p>=.72)E('warn');if(a.p>=1){s.stat.burnt+=a.st==='done'?a.n:moldN(s);a.st='burnt';a.n=0;a.p=0;E('burnt')}}}
    if(a.t==='grill'&&a.i){const G=BAL.grill;if(a.i.k==='pattyraw'){a.p+=dt*sp/G.cook;if(a.p>=1){a.i.k='patty';a.p=0;E('done')}}
      else if(a.i.k==='patty'&&!love){const o=a.p;a.p+=dt/(G.burn+xb);if(o<.72&&a.p>=.72)E('warn');if(a.p>=1){s.stat.burnt++;a.i={k:'pattyburnt'};a.p=0;E('burnt')}}}
    if(a.t==='fryer'){if(a.w){if(a.tn===1||a.tn===3)a.o=Math.min(99,(a.o||0)+dt);else{a.p+=dt*sp/BAL.fry.t;if(!a.tn&&a.p>=.5){a.tn=1;a.o=0;E('ding')}else if(a.p>=1){a.p=1;if(a.w.includes('sotteok'))a.tn=3;else fryDone(a);E('ding')}}}}
    if(TWO[a.t]){const B=BAL.two[a.t];if(B[a.st]&&a.st!=='n'){a.p+=dt*sp/B[a.st];if(a.p>=1){a.p=0;a.st=TWO[a.t].nx[a.st];if(a.st==='d'){a.n=twoN(s,a.t);E('done')}else E('ding')}}else if(a.st==='m'){a.p=Math.min(99,a.p+dt*fd);if(canBurn(a)&&a.p>burnT(s)*BURN.k){a.st='x';a.p=0;a.rp=0;a.pf=0;E('burnt')}}}
    if(POT[a.t]&&a.n<BAL.oden.max){a.p+=dt*sp/BAL.oden.refill;if(a.p>=1){a.p=0;a.n++;E('ding')}}
  }
  funStep(s,dt);callStep(s,dt,cfg);shelfStep(s);
  autoCook(s,dt);lauStep(s,dt);machines(s,dt);robots(s,dt);crew(s,dt);
  s.dirtyQ=s.dirtyQ.map(t=>t-dt).filter(t=>{if(t<=0){returnPlate(s);return false}return true});
  s.time+=dt;
  // 마감 시각이 되면 남은 손님은 길어도 45초만 더 기다리고, 못 줘도 놓친 것으로 안 침
  if(s.time>=dayLen(s)&&s.time-dt<dayLen(s)){for(const c of s.cust)c.p=Math.max(LV(s).end,Math.min(LV(s).end+30,c.p));emit(s,'closing',{n:s.cust.filter(c=>c.st==='wait'||c.st==='come').length})}
  const free=()=>{const u=new Set(s.cust.filter(c=>c.st!=='happy'&&c.st!=='angry').map(c=>c.slot));for(const k in s.tiles)if(s.tiles[k].dt)u.add(s.tiles[k].slot);const V=new Set(Object.values(s.tiles).filter(a=>a.t==='serve').map(a=>a.slot));return SLOTS.map((_,i)=>i).filter(i=>!u.has(i)&&V.has(i))};
  const come=(sl,v0)=>{const o=order(s,cfg),pm=cfg.pat+(o.length-1)*6+BAL.wait.hand*new Set(o.filter(handy)).size;s.cust.push({id:s.nid++,slot:sl,o,p:pm,pm,st:'come',t:0,v:v0??Math.floor(rnd(s)*1e6)});
    const c=s.cust[s.cust.length-1];if(s.shop==='pub'){pubCome(s,c);return PP.regCome(s,c)}if(s.day>1&&kindOf(s.shop)!=='buffet'&&!s.cust.some(q=>q.sp&&q.sp!=='rider')&&rf(s)<((s.rib||0)<3&&!s.crt&&s.day>=3&&(s.day-(s.crd||0))>=2&&s.time>dayLen(s)*.25?.34:FUN.sp)){c.sp=(s.rib||0)<3&&!s.crt&&s.time>dayLen(s)*.25&&s.day>=3&&(s.day-(s.crd||0))>=2?'critic':['tuber','granny','kid'][Math.floor(rf(s)*3)];if(c.sp==='critic'){s.crt=1;s.crd=s.day;c.p=c.pm=c.pm*1.5}if(c.sp==='granny')c.p=c.pm=c.pm*1.6;if(c.sp==='kid'){c.o=c.o.slice(0,1);if(c.o[0]==='beer'){const q=s.menu.filter(m=>m!=='beer');if(q.length)c.o=[q[0]];else delete c.sp}}c.sp!=='critic'&&emit(s,'spc',{w:c.sp,slot:c.slot})}PP.regCome(s,c)};
  if(s.day>=3&&s.rush<4&&LV(s).rush){const at=BAL.rush[s.rush>>1]*dayLen(s);if(!(s.rush&1)&&s.time>at-5){s.rush++;emit(s,'rush',{})}else if((s.rush&1)&&s.time>at){s.rush++;for(let i=0;i<2+Math.min(s.dm||0,s.lv||0);i++){const f=free();if(f.length)come(f[Math.floor(rnd(s)*f.length)]);else qJoin(s,Math.floor(rnd(s)*1e6))}s.spawnT=Math.max(s.spawnT,0)+cfg.gap}}
  if(s.shop==='pub')pubStep(s,dt,free,come);if(s.shop==='snack')snackStep(s,free,come);
  // 가게 앞 줄: 자리가 나면 앞사람부터 들어옴
  const pubW=s.shop==='pub'&&!s.tmd&&s.time>dayLen(s)*.3&&free().length<5;qStep(s,dt,{free,come,go:!pubW,end:s.time>=dayLen(s),heat:heatN(s)});
  if(s.time<dayLen(s)&&!pubW){s.spawnT-=dt*(s.buzz>0?1.9:1);if(s.spawnT<=0){const fr=free();
      if(fr.length&&!qN(s)){come(fr[Math.floor(rnd(s)*fr.length)]);s.spawnT=cfg.gap*(.75+rnd(s)*.5);if(s.fly&&rnd(s)<BAL.fly[s.fly][1]-1){const f2=free();if(f2.length)come(f2[Math.floor(rnd(s)*f2.length)])}}else s.spawnT=qJoin(s,Math.floor(rnd(s)*1e6))?cfg.gap*(.75+rnd(s)*.5):1}
    // 손님이 하나도 없으면 바로 부름(멍하니 기다리지 않게)
    if(!s.cust.some(c=>c.st==='wait'||c.st==='come')&&s.spawnT>(s.dm?1:2.5))s.spawnT=s.dm?1:2.5}
  if(kindOf(s.shop)==='buffet')buffetStep(s,dt);
  for(const c of s.cust){c.t+=dt;if(c.st==='eat'){if(c.t>7){if(s.shop==='pub'&&pubLeave(s,c,dt))continue;c.st='happy';c.t=.4;const k=Object.keys(s.tiles).find(k=>s.tiles[k].slot===c.slot);if(k)s.tiles[k].dt=s.shop==='pub'?1+Math.min(3,(c.got||c.o).filter(isAlc).length+(c.dk?1:0)):1}continue}if(c.st==='come'&&c.t>(c.sp==='rider'?5.4:kindOf(s.shop)==='table'?2.6:EATIN[kindOf(s.shop)]||kindOf(s.shop)==='room'?2.2:1.1)){c.st='wait';emit(s,'cust',{slot:c.slot,...(c.sp?{sp:c.sp}:{})});if(c.sp==='kid'){const L=opens(s),[sx,sy]=SPOS[c.slot];L.sort((a,b)=>Math.hypot(a[0]-sx,a[1]-sy)-Math.hypot(b[0]-sx,b[1]-sy));const q=L[Math.min(L.length-1,2+Math.floor(rf(s)*4))];if(q)s.fx.push({id:s.cid++,k:'coin',x:q[0]+.5,y:q[1]+.5,t:0,p:0})}}
    else if(c.st==='wait'&&!(c.sp==='rider'&&s.time<dayLen(s))&&!love&&!onWay(s,c)&&!(c.t<11.1&&mod(s,'cat'))){const o=c.p;c.p-=dt*fd*(making(s,c)?LV(s).see:1);if(s.time<dayLen(s))c.p=Math.max(c.p,Math.min(o,c.pm*LV(s).floor));if(o/c.pm>=.25&&c.p/c.pm<.25)emit(s,'hurry',{slot:c.slot});if(c.p<=0){c.st='angry';c.t=0;if(c.got){const v=Math.round(c.got.reduce((a,k)=>a+priceIt(s,k),0)*payX(s)/100)*100;s.rev+=v}if(s.time<dayLen(s)){s.lost++;s.combo>>=1}emit(s,'lost',{slot:c.slot})}}}
  s.cust=s.cust.filter(c=>!((c.st==='happy'||c.st==='angry')&&c.t>(c.sp==='rider'?6.5:c.st==='happy'&&EATIN[kindOf(s.shop)]?13:kindOf(s.shop)==='room'?4.2:2)));{const L=s.dlv.length;if(L)s.dlv=s.dlv.filter(d=>d.st==='go'||s.cust.some(c=>c.d===d.id&&(c.st==='wait'||c.st==='come')))}
  if(s.time>=dayLen(s)&&!s.cust.some(c=>c.st==='wait'||c.st==='come'))endDay(s)}
// 붕어빵 개수(맛별): 굽는 중 + 옮기는 중 + 진열대 + 봉투
function stock(s){const n={};const add=(f,c=1)=>{n[f]=(n[f]||0)+c};for(const k in s.tiles){const a=s.tiles[k];if(a.t==='mold'&&a.f&&a.st!=='burnt')add(a.f,a.st==='done'?a.n:moldN(s));else if(a.t==='mold'&&a.st==='batter')add('?',moldN(s));if(isHot(a))a.c.forEach(f=>add(f));if(a.i){if(a.i.k==='fish')add(a.i.f);if(a.i.k==='bag')a.i.c.forEach(c=>c.startsWith('fish')&&add(c.slice(5)))}}
  for(const q of Object.values(s.players)){const h=q.hold;if(h&&h.k==='fish')add(h.f);if(h&&h.k==='bag')h.c.forEach(c=>c.startsWith('fish')&&add(c.slice(5)))}return n}
function machines(s,dt){const T=s.tiles,A=BAL.auto,ks=Object.keys(T);if(!ks.some(k=>T[k].fx||['pourer','filler','picker','packer','belt','warmer','freezer','robo'].includes(T[k].t)))return;
  const fl=s.menu.filter(m=>m.startsWith('fish')).map(m=>m.slice(5)),wait=s.cust.filter(c=>c.st!=='happy'&&c.st!=='angry').sort((a,b)=>a.p-b.p),need={};for(const c of wait)for(const o of c.o)if(o.startsWith('fish'))need[o.slice(5)]=(need[o.slice(5)]||0)+1;
  const st=stock(s),cap=ks.reduce((n,k)=>n+(isHot(T[k])?hcap(T[k])-2:0),0),each=fl.length>1?Math.floor(cap/fl.length):cap;
  const nb=k=>{const[x,y]=k.split(',').map(Number);return DIR.map(([a,b],d)=>[key(x+a,y+b),d]).filter(q=>T[q[0]])};
  const E=(k,e,o)=>{const[x,y]=k.split(',').map(Number);emit(s,e,{x:x+.5,y:y+.5,auto:1,...o})};
  const lim=a=>hcap(a)-2*(Math.max(1,fl.length)-1); // 맛마다 2칸은 남겨 둠
  const room=(a,f)=>isHot(a)?a.c.length<hcap(a)&&(a.c.filter(x=>x===f).length<lim(a)):a.t==='belt'||a.t==='counter'?!a.i:false;
  const push=(a,it)=>{if(isHot(a)){a.c.push(it.f);a.by={...(a.by||{}),...(it.by||{})}}else{a.i=it;a.p=0}};
  // 이 틀에서 구운 맛이 들어갈 자리가 남았는지(집게 → 벨트 끝 → 진열대까지 따라가서 셈). 집게가 없으면 null
  const endOf=k=>{let n=0,ride=[];while(T[k]&&T[k].t==='belt'&&n++<60){if(T[k].i&&T[k].i.k==='fish')ride.push(T[k].i.f);const[x,y]=k.split(',').map(Number),d=DIR[T[k].d||0];k=key(x+d[0],y+d[1])}return[k,ride]};
  const spot=(k,f)=>{const[e,ride]=T[k].t==='belt'?endOf(k):[k,[]],z=T[e];if(!z)return 0;if(isHot(z))return Math.min(hcap(z)-z.c.length-ride.length,lim(z)-z.c.filter(x=>x===f).length-ride.filter(x=>x===f).length);return z.t==='counter'&&!z.fix&&!z.i&&!ride.length?1:0};
  const space=(mk,f)=>{const ps=nb(mk).filter(([q])=>T[q].t==='picker');if(!ps.length)return null;const outs=new Set(ks.filter(q=>isHot(T[q])));for(const[q]of ps)for(const[o]of nb(q))if(T[o].t==='belt'||(T[o].t==='counter'&&!T[o].fix))outs.add(o);let n=0;for(const o of outs)n+=Math.max(0,spot(o,f));for(const q of ks)if(T[q].t==='mold'&&T[q].f===f&&T[q].st!=='burnt')n-=T[q].st==='done'?T[q].n:moldN(s);return n};
  const forced=mk=>{const l=nb(mk).filter(([q])=>T[q].t==='filler').map(([q,d])=>fillFor(s,T[q],(d+2)%4));return l.length&&l.every(Boolean)?[...new Set(l)]:null};
  const want=(mk,f)=>{const n=space(mk,f);return n==null?(st[f]||0)<(need[f]||0)+Math.max(2,each):n>0};
  const xf=extraFill(s),xneed=(mk,f)=>(need[f]||0)>(st[f]||0)&&want(mk,f);
  const total=o=>Object.values(o).reduce((a,b)=>a+b,0);
  for(const k of ks){const a=T[k];if(a.cd>0)a.cd-=dt;
    if(a.t==='mold'&&a.fx&&a.st==='flip'){a.fc=(a.fc||0)+dt;if(a.fc>A.flip/mcK(s,'flipper')){a.fc=0;a.gd=0;a.st='b';a.p=0;E(k,'flip')}}
    if(a.t==='pourer'&&!(a.cd>0)){const m=nb(k).filter(([q])=>T[q].t==='mold');let g=m.find(([q])=>T[q].st==='fill');
      if(g){const q=T[g[0]];q.st='a';q.p=0}else{g=m.find(([q])=>T[q].st==='empty'&&((forced(q)||fl).some(f=>want(q,f))||xf.some(f=>xneed(q,f))));if(g){T[g[0]].st='batter';T[g[0]].by={};st['?']=(st['?']||0)+moldN(s)}}
      if(g){a.cd=A.pour/mcK(s,'pourer');a.dr=g[1];a.ac=(a.ac||0)+1;E(g[0],'pour')}}
    if(a.t==='filler'&&!(a.cd>0)){const g=nb(k).find(([q])=>T[q].t==='mold'&&T[q].st==='batter');
      if(g){const fm=fillFor(s,a,g[1]),f=fm?xf.find(f=>xneed(g[0],f))||(want(g[0],fm)?fm:xf.find(f=>want(g[0],f))||fm):[...fl].sort((x,y)=>(want(g[0],y)-want(g[0],x))||((need[y]||0)*3+each-(st[y]||0))-((need[x]||0)*3+each-(st[x]||0)))[0],q=T[g[0]];q.st='fill';q.f=f;q.p=0;st[f]=(st[f]||0)+moldN(s);a.cd=A.fill/mcK(s,'filler');a.dr=g[1];a.ac=(a.ac||0)+1;E(g[0],'plop')}}
    if(a.t==='picker'&&!(a.cd>0)){const N=nb(k),m=N.filter(([q])=>T[q].t==='mold'&&T[q].st==='done').sort((x,y)=>T[y[0]].p-T[x[0]].p);let ok=0;
      for(const g of m){const q=T[g[0]],far=ks.filter(z=>isHot(T[z])&&!N.some(n=>n[0]===z)).map(z=>[z,g[1],1]),rk=z=>z[2]?2.5:['warmer','freezer','belt','counter'].indexOf(T[z[0]].t),o=[...N,...far].filter(([z,,fr])=>room(T[z],q.f)&&(T[z].t!=='belt'||spot(z,q.f)>0)&&!(!fr&&T[z].t==='belt'&&DIR[T[z].d||0][0]===-DIR[N.find(n=>n[0]===z)[1]][0]&&DIR[T[z].d||0][1]===-DIR[N.find(n=>n[0]===z)[1]][1])&&!T[z].fix).sort((x,y)=>rk(x)-rk(y))[0];if(!o)continue;
        push(T[o[0]],{k:'fish',f:q.f,by:q.by||{}});if(--q.n<=0){q.st='empty';q.f=null;q.p=0}a.cd=A.pick/mcK(s,'picker');a.dr=g[1];a.to=o[1];a.ac=(a.ac||0)+1;ok=1;E(o[0],'drop');break}
      // 튀김기·떡볶이·호떡 옆에서도 다 된 것을 보온 진열대로
      if(!ok)for(const[q0,d0]of N){const q=T[q0],x=q.t==='fryer'?(q.c&&q.c.length?'hb:'+q.c[0]:null):TWO[q.t]&&sideIn(q.t)&&q.st==='d'&&q.n>0?q.t:null;if(!x)continue;const wm=ks.filter(z=>T[z].t==='warmer').sort((p,r)=>N.some(n=>n[0]===r)-N.some(n=>n[0]===p)).find(z=>{const c=T[z].c,sd=c.filter(sideIn);return c.length<hcap(T[z])&&sd.length<hcap(T[z])*(fl.length?.5:1)&&sd.filter(f=>f===x).length<Math.max(3,hcap(T[z])/4)});if(!wm){a.bl=1;continue}
        T[wm].c.push(x);T[wm].by={...(T[wm].by||{}),...(q.by||{})};if(q.t==='fryer')q.c.shift();else if(--q.n<=0){q.st='e';q.p=0;q.gd=0}a.cd=A.pick/mcK(s,'picker');a.dr=d0;const nn=N.find(n=>n[0]===wm);a.to=nn?nn[1]:(d0+2)%4;a.ac=(a.ac||0)+1;ok=2;E(wm,'drop');break}
      if(!ok){const z=N.find(([q])=>T[q].t==='mold'&&T[q].st==='burnt');if(z){const q=T[z[0]];q.st='empty';q.f=null;q.n=0;q.p=0;a.cd=A.pick/mcK(s,'picker');a.dr=z[1];a.ac=(a.ac||0)+1;E(z[0],'drop')}}
      a.bl=m.length&&!ok?1:ok?0:a.bl&&N.some(([q])=>T[q].t!=='mold'&&pickable(T[q].t))?1:0}
    if(a.t==='belt'&&a.i){a.p=Math.min(1,a.p+dt/A.belt*mcK(s,'belt'));if(a.p>=1){const[x,y]=k.split(',').map(Number),d=DIR[a.d||0],z=T[key(x+d[0],y+d[1])];a.bl=0;
        if(z&&z.t==='bin'){a.i=null;a.p=0}else if(z&&!z.fix&&a.i.k==='fish'&&room(z,a.i.f)&&!(z.t==='belt'&&DIR[z.d||0][0]===-d[0]&&DIR[z.d||0][1]===-d[1])){const it=a.i;a.i=null;a.p=0;push(z,it)}else a.bl=1}}
    if(a.t==='packer'){const nr=nb(k).map(([q])=>q),w=ks.filter(q=>isHot(T[q])).sort((x,y)=>nr.includes(y)-nr.includes(x)||(T[y].t==='freezer')-(T[x].t==='freezer')).map(q=>T[q]),SD=[...ks.map(q=>T[q]).filter(q=>POT[q.t]),...ks.map(q=>T[q]).filter(q=>(s.shop==='bung'||auLv(s,q.t)>3)&&(TWO[q.t]||q.t==='fryer')),...(ks.some(q=>T[q].t==='ig_cold')?s.menu.filter(isDk).map(t=>({t,st:'d',n:1e9})):[])],sHas=(q,x)=>q.t===x?q.n>0&&(POT[x]||q.st==='d'):q.t==='fryer'&&x.startsWith('hb:')&&q.c.includes(x.slice(3)),sTake=(q,x)=>{if(q.t==='fryer')q.c.splice(q.c.indexOf(x.slice(3)),1);else if(--q.n<=0&&TWO[q.t]){q.st=TWO[q.t].nx.z?'z':'e';q.p=0;q.gd=0}},sBack=x=>{const q=SD.find(q=>q.t===x&&(POT[x]?q.n<BAL.oden.max:q.st==='d'||q.st==='e'||q.st==='z'))||(x.startsWith('hb:')&&SD.find(q=>q.t==='fryer'));if(!q)return;if(q.t==='fryer')q.c.push(x.slice(3));else{if(q.st!=='d'){q.st='d';q.n=0;q.p=0}q.n++}};
      if(a.i){if(a.p<1){a.p=Math.min(1,a.p+dt/A.pack*mcK(s,'packer'));if(a.p>=1)E(k,'packed')}
        else if(!s.cust.some(c=>(c.st==='wait'||c.st==='come')&&left(c.o,a.i.c))){a.lo=(a.lo||0)+dt;if(a.lo>1.5){a.lo=0;for(const c of a.i.c)if(c.startsWith('fish')){const z=w.find(z=>z.c.length<hcap(z));if(z)z.c.push(c.slice(5))}else sBack(c);a.i=null;a.p=0}}else a.lo=0}
      else if(w.length||SD.length){const taken=[];for(const q of ks)if(T[q].i&&T[q].i.k==='bag')taken.push(T[q].i.c);for(const q of[...Object.values(s.players),...ks.map(z=>T[z].b).filter(Boolean)])if(q.hold&&q.hold.k==='bag'&&q.hold.c.length)taken.push(q.hold.c);
        for(const c of wait){if(c.st!=='wait'||c.idn)continue;let o=[...c.o];for(let i=0;i<taken.length;i++){const l=left(o,taken[i]);if(l){o=l;taken.splice(i--,1)}}if(!o.length)continue; // 이미 가고 있는 봉투는 뺌
          const cp=w.map(z=>[...z.c]),use=new Map,got=[],done=[];for(const x of o){if(isSide(x)&&!cp.some(z=>z.includes(x))){const q=SD.find(q=>sHas(q,x)&&(q.t==='fryer'?q.c.filter(f=>f===x.slice(3)).length:q.n)>(use.get(q)||[]).filter(z=>z===x).length);if(!q)continue;use.set(q,[...(use.get(q)||[]),x]);done.push([q,x]);got.push(x)}else{const j=cp.findIndex(z=>z.includes(cK(x)));if(j<0)continue;cp[j].splice(cp[j].indexOf(cK(x)),1);got.push(x)}}
          if(!got.length||(got.length<o.length&&(s.shop!=='bung'||c.t<4)))continue; // 덜 된 것은 나중에. 있는 것부터 먼저 드림
          const who={};w.forEach((z,j)=>{if(z.c.length!==cp[j].length)Object.assign(who,z.by||{});z.c=cp[j]});for(const[q,x]of done)sTake(q,x);a.i={k:'bag',c:got,by:who};a.p=0;a.lo=0;E(k,'bag');break}}}
  }}
// 서빙 로봇: 포장기·조리대의 봉투를 집어 맞는 손님에게 가져다줌
function botAt(k){const[x,y]=k.split(',').map(Number);return{x:x+.5,y:y+.5,dx:0,dy:1,hold:null}}
function bfs(s,b,tk,own){const[tx,ty]=tk.split(',').map(Number),st=[Math.floor(b.x),Math.floor(b.y)],pr={[st]:null},q=[st];while(q.length){const c=q.shift();if(Math.abs(c[0]-tx)+Math.abs(c[1]-ty)===1&&!(s.tiles[key(...c)])){const L=[c];while(pr[L[0]])L.unshift(pr[L[0]]);return L}
    for(const[a,d]of DIR){const n=[c[0]+a,c[1]+d];if(n in pr||(solid(s,n[0],n[1])&&key(n[0],n[1])!==own))continue;pr[n]=c;q.push(n)}}return null}
// 손이 많이 가는 음식, 그리고 이 손님 음식을 지금 만들고 있는지
const handy=x=>x.startsWith('hb:')||!!TWO[x];
export const making=(s,c)=>c.o.some(x=>handy(x)&&Object.values(s.tiles).some(a=>TWO[x]?a.t===x&&a.st!=='e'&&a.st!=='d':a.t==='fryer'&&((a.w||[]).includes(x.slice(3))||(a.mk&&a.mk.l.includes(x.slice(3))))));
// 크게 보기: 지금 만드는 중인 기구의 [끝낸 단계, 전체 단계]. 만드는 중이 아니면 null
export function makeStep(a,near){if(!a)return null;const T=TWO[a.t];if(T){const L=T.L||['e','p','q','a','m','b','f',...(T.nx.f==='c'?['c']:[])],i=L.indexOf(a.st);return i>0||(!i&&(near||a.rp>0))?[i,L.length]:null}
  if(a.t==='fryer'){const l=a.mk?a.mk.l:a.w;if(!l)return null;const n=fSteps(l).length,N=n+(l[0]==='sotteok'?3:2);return[a.mk?a.mk.i:n+(a.tn===3?2:a.tn===2?1.5:a.tn===1?1:.5)|0,N]}
  if(a.t==='mold'){const i=['empty','batter','fill','a','flip','b','done'].indexOf(a.st);return i>0&&i<6?[i,6]:null}return null}
export const onWay=(s,c)=>Object.values(s.tiles).some(a=>a.b&&a.b.hold&&a.b.to===c.id)||(s.staff||[]).some(w=>w.on&&w.hold&&w.hold.k==='bag'&&w.to===c.id&&same(w.hold.c,c.o));
function robots(s,dt){for(const k in s.tiles){const a=s.tiles[k],b=a.b;if(a.t!=='robo'||!b)continue;
    const wait=s.cust.filter(c=>c.st==='wait').sort((x,y)=>x.p-y.p),busy=Object.keys(s.tiles).filter(z=>z!==k&&s.tiles[z].b).map(z=>s.tiles[z].b),mine=c=>!busy.some(q=>q.to===c.id);
    let tk=null;const was=b.to;b.to=null;
    if(b.hold){const ok=c=>mine(c)&&!c.idn&&left(c.o,b.hold.c),c=wait.find(c=>c.id===was&&ok(c))||wait.find(ok);if(c){b.to=c.id;tk=Object.keys(s.tiles).find(t=>s.tiles[t].slot===c.slot)}else tk=dropSpot(s,b,20)}
    else{for(const c of wait){if(!mine(c)||Object.values(s.players).some(p=>p.hold&&p.hold.k==='bag'&&same(p.hold.c,c.o)))continue;const z=Object.keys(s.tiles).find(t=>{const q=s.tiles[t];return q.i&&q.i.k==='bag'&&(q.t==='packer'?q.p>=1&&left(c.o,q.i.c):q.t==='counter'&&same(q.i.c,c.o))&&!busy.some(o=>o.tk===t)});if(z){b.to=c.id;tk=z;break}}if(!tk)tk=Object.keys(s.tiles).find(z=>s.tiles[z].dt&&!busy.some(o=>o.tk===z))||null}
    b.tk=tk;const L=bfs(s,b,tk||k,k); // 자기 자리는 지나갈 수 있음
    if(!L){b.mv=0;continue}
    const g=L.length>1?L[1]:L[0],gx=g[0]+.5,gy=g[1]+.5,dx=gx-b.x,dy=gy-b.y,d=Math.hypot(dx,dy);
    if(L.length>1||d>.06){const v=Math.min(d,BAL.bot*mcK(s,'robo')*dt),nx=b.x+dx/(d||1)*v,ny=b.y+dy/(d||1)*v;b.dx=dx/(d||1);b.dy=dy/(d||1);if(bump(s,b,null,nx,ny)&&(b.st=(b.st||0)+dt)<1.2){b.mv=0;continue}b.st=0;b.x=nx;b.y=ny;b.mv=1}
    else{b.mv=0;if(!tk)continue;const[x,y]=tk.split(',').map(Number);b.dx=x+.5-b.x;b.dy=y+.5-b.y;b.cd=(b.cd||0)+dt;if(b.cd<.35)continue;b.cd=0;const q=s.tiles[tk],E=(e,o)=>emit(s,e,{x:x+.5,y:y+.5,auto:1,...o});
      if(q.dt){q.dt=0;E('clean')}else if(!b.hold){b.hold=q.i;q.i=null;q.p=0;E('bag')}else if(q.t==='serve'){const c=s.cust.find(c=>c.id===b.to);const h=b.hold,g=giveOf(h,c);if(!g)continue;b.hold=null;give(s,null,c,g,h,(e,o)=>emit(s,e,{x:x+.5,y:y+.5,bot:1,...o}))}else if(q.t==='counter'&&!q.i){q.i=b.hold;b.hold=null;E('put')}}}}
// ── 알바: 맡은 일만 함. 할 일은 도우미(guide)와 같은 계산으로 찾음
export const ROLE={serve:['서빙','봉투에 담아 손님에게'],cook:['굽기','반죽, 속, 뒤집기'],side:['곁들이','떡볶이, 호떡, 튀김'],clean:['정리','탄 것 치우기, 기름 갈기']};
export const rolesOf=s=>s.shop==='bung'?ROLE:{side:['요리','음식 만들기'],serve:['서빙',kindOf(s.shop)==='table'?'테이블에 나르기':kindOf(s.shop)==='buffet'?'음식 칸 채우기':'담아서 손님에게'],clean:['정리',['table','buffet'].includes(kindOf(s.shop))?'테이블 치우기, 탄 것 버리기':'탄 것 버리기, 기름 갈기']};
// 직원 등급: 견습은 한 가지, 100일 되면 두 가지, 매니저는 세 가지 일
export const GRADE=['견습 알바생','100일 된 알바생','매니저'],gradeOf=w=>w.lv>=5?2:w.lv>=3?1:0,daysOf=w=>Math.floor(Math.max(w.xp||0,BAL.crew.xp[w.lv-1])/BAL.crew.xp[2]*100);
export const jobsOf=(s,w)=>{const R=rolesOf(s),L=(w.jobs&&w.jobs.length?w.jobs:[w.role]).filter(k=>R[k]);return(L.length?L:[Object.keys(R)[0]]).slice(-(gradeOf(w)+1))};
const WN=['하늘','보리','콩이','단추','밤이','달래','누리','초롱'];
function standBy(s,w){let b=null,bd=99;const i=(s.staff||[]).indexOf(w);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(solid(s,x,y))continue;if((s.staff||[]).some(q=>q!==w&&q.x!=null&&Math.floor(q.x)===x&&Math.floor(q.y)===y))continue;if(Object.values(s.players).some(p=>Math.hypot(p.x-x-.5,p.y-y-.5)<.8))continue;const d=Math.hypot(x-(2+i*2),(y-(H-2))*1.6);if(d<bd){bd=d;b=[x,y]}}if(b){w.x=b[0]+.5;w.y=b[1]+.5;w.dx=0;w.dy=1}}
export const wageOf=w=>BAL.crew.hour[w.lv-1],moodOf=w=>w.md??70,EDU={kind:['친절','손님이 팁을 더 줘요'],hand:['손놀림','일하는 손이 빨라져요'],mind:['마음','힘든 날에도 덜 지쳐요']};
const say=(s,w,k,f)=>{const ev=['serve','happy','burnt','lost'].includes(k);if(!f&&(ev?s.time-(w.sl??-9)<5:(w.sy||0)>0))return;w.sl=s.time;w.sy=k==='idle'||k==='tired'?22+Math.random()*16:10+Math.random()*9;emit(s,'say',{x:w.x??2,y:w.y??2,w:w.id,l:k})};
const feelW=(w,n)=>{if(n<0)n*=1-.25*((w.ed||{}).mind||0);w.md=Math.max(20,Math.min(100,moodOf(w)+n))};
// 하트를 보내면 가까운 직원이 칭찬으로 들음
export function praise(s,id){const p=s.players[id];if(!p||s.phase!=='open')return;let b=null,bd=2.6;for(const w of s.staff||[])if(w.on&&w.x!=null){const d=Math.hypot(w.x-p.x,w.y-p.y);if(d<bd){bd=d;b=w}}if(!b)return;PP.praised(s,b,(b.pr||0)<=0);if((b.pr||0)<=0){feelW(b,8);b.pr=20}say(s,b,'praise',1)}
export function edu(s,id,k){const w=(s.staff||[]).find(w=>w.id===id),c=BAL.crew.edu;if(!w||!EDU[k]||s.phase!=='prep'||w.edd===s.day)return;const E=w.ed=w.ed||{};if((E[k]||0)>=3)return;if(s.money<c)return emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=c;E[k]=(E[k]||0)+1;w.edd=s.day;w.xp+=6;feelW(w,5);say(s,w,'edu',1)}
export const hireCost=s=>(s.staff||[]).length<BAL.crew.max[s.lv||0]?BAL.crew.hire[s.staff.length]:null;
export function hire(s,r){if(s.phase!=='prep')return;const RO=rolesOf(s),c=hireCost(s);if(c==null)return emit(s,'msg',{m:'가게를 넓히면 더 뽑을 수 있음'});if(s.money<c)return emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=c;const n=s.staff.length,w={id:'w'+(n+1),name:WN[(n+(s.seed>>>0))%WN.length],v:(s.seed>>>3)+n*7919,role:RO[r]?r:s.shop==='bung'?['serve','cook','side'][n%3]:['side','serve'][n%2],on:1,lv:1,xp:0,hold:null};w.jobs=[w.role];while(s.staff.some(q=>q.name===w.name))w.name=WN[(WN.indexOf(w.name)+1)%WN.length];w.md=75;s.staff.push(w);standBy(s,w);s.ready={};emit(s,'hire',{w:w.id,x:w.x,y:w.y});say(s,w,'first',1)}
// 만들 메뉴를 고르면 그 주문이 들어왔을 때만 그것만 만듦. 안 고르면 알아서 전부
const mnKey=x=>x==='hb:chili'||x==='hb:cheese'?'hb':x;
export const menusOf=(s,w)=>{const J=jobsOf(s,w),L=[];for(const x of s.menu){const fish=x.startsWith('fish:');if(fish?!J.includes('cook'):!J.includes('side')||POT[x]||isDk(x))continue;const k=mnKey(x);if(!L.includes(k))L.push(k)}return L};
export const pickOf=(s,w)=>{const L=menusOf(s,w);return(w.mn||[]).filter(k=>L.includes(k))};
export function crewSet(s,o){const w=(s.staff||[]).find(w=>w.id===o.w);if(!w||!['prep','open'].includes(s.phase))return;const J0=w.jobs+'|'+w.mn;if(o.m){if(o.m==='*')w.mn=[];else if(menusOf(s,w).includes(o.m)){const P=pickOf(s,w);w.mn=P.includes(o.m)?P.filter(k=>k!==o.m):[...P,o.m]}}if(rolesOf(s)[o.r]){let J=jobsOf(s,w);const mx=gradeOf(w)+1;if(J.includes(o.r)){if(J.length>1)J=J.filter(k=>k!==o.r)}else{if(J.length>=mx&&mx>1)emit(s,'msg',{m:GRADE[mx-1]+'은 '+['한','두','세'][mx-1]+' 가지까지. 먼저 고른 일을 뺐어요'});J=[...J,o.r].slice(-mx)}w.jobs=J;w.role=J[0];w.jr=null}if(o.on!=null&&s.phase==='prep')w.on=o.on?1:0;if(o.v)w.v=(w.v+104729)>>>0;if(o.n){const n=[...String(o.n).replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').trim()].slice(0,5).join('');if(n)w.name=n}if(s.phase==='prep')s.ready={};else if(w.jobs+'|'+w.mn!==J0){w.tk=null;w.rt=0;w.jr=null;if(w.hold&&!['bag','fish'].includes(w.hold.k))w.hold=null}} // 장사 중에 바꾸면 들던 도구는 제자리에 두고 새 일을 시작
// 자동 모드 둘이 같은 기구로 몰리지 않게, 상대가 가는 기구는 빼고 할 일을 찾음
export function planFor(s,id){const T=Object.entries(s.players).filter(([i,p])=>i!==id&&p.at&&s.tiles[p.at]&&!noLock(s.tiles[p.at].t)).map(([,p])=>p.at);if(!T.length)return guide(s,id);const v={...s,tiles:{...s.tiles}};for(const k of T)delete v.tiles[k];return guide(v,id)}
function crewView(s,w){const on=s.staff.filter(q=>q.on),pl={...s.players};for(const q of on)pl[q.id]=q;const v={...s,players:pl};
  const tk=on.filter(q=>q!==w&&q.tk&&s.tiles[q.tk]&&!noLock(s.tiles[q.tk].t)).map(q=>q.tk);if(tk.length){v.tiles={...s.tiles};for(const k of tk)delete v.tiles[k]}
  if((w.jr||w.role)==='serve'){const gone=new Set(on.filter(q=>q!==w&&q.to).map(q=>q.to)),bs=[...Object.values(s.players),...Object.values(s.tiles).map(a=>a.b).filter(Boolean)].map(q=>q.hold).filter(q=>q&&q.k==='bag'&&q.c.length);
    for(const b of bs){const c=s.cust.filter(c=>c.st==='wait'&&!gone.has(c.id)).sort((x,y)=>x.p-y.p).find(c=>left(c.o,b.c));if(c)gone.add(c.id)}v.cust=s.cust.filter(c=>!gone.has(c.id))}
  return v}
// 맡은 일이 여럿이면: 손에 든 게 있으면 하던 일부터, 아니면 서빙 > 정리 > 곁들이 > 굽기 순서로 할 일을 찾음
function crewNext(s,w){let J=['serve','clean','side','cook'].filter(k=>jobsOf(s,w).includes(k));if(w.hold&&w.jr&&J.includes(w.jr))J=[w.jr,...J.filter(k=>k!==w.jr)];const j0=w.jr;let v;for(const k of J){w.jr=k;v=crewView(s,w);if(k==='cook'||k==='side'){const P=pickOf(s,w),a=menusOf(s,w).filter(x=>x.startsWith('fish:')===(k==='cook'));if(P.length){const q=P.filter(x=>a.includes(x));if(!q.length)continue;v.only=q}}const g=guide(v,w.id,k);if(g&&g.k)return[g,v];if(k==='serve'&&J.length>1&&isBag(w.hold)&&w.hold.c.length){const q=whoWants(v,w.hold),z=q&&serveAt(s,q.c);if(z)return[{k:z,t:'먼저 된 것 드리기'},v]}}w.jr=w.hold?j0:J[0];return[null,v]}
// 그때그때 드는 마음과 말
function talk(s,w,dt){w.sy=(w.sy??1+Math.random()*5)-dt;w.pr=(w.pr||0)-dt;const b=s.stat.burnt,l=s.lost,J=jobsOf(s,w);if(w.b0==null||s.time<.2){w.b0=b;w.l0=l;if(s.time<.2){w.hi=0;w.sl=-9;w.sy=1+Math.random()*4}}
  if(b>w.b0){w.b0=b;if(J.includes('cook')||J.includes('side')){feelW(w,-2);say(s,w,'burnt')}}if(l>w.l0){w.l0=l;feelW(w,-2);say(s,w,'lost')}
  if(w.sy>0)return;if(!w.hi){w.hi=1;return say(s,w,'hi')}const q=s.cust.filter(c=>c.st==='wait').length;if(q>=3)return say(s,w,'rush');if(moodOf(w)<40||(w.tr||0)>=6)return Math.random()<.3?say(s,w,'tired'):void(w.sy=6);if(!q&&!w.mv)return say(s,w,'idle');w.sy=4}
function crew(s,dt){const C=BAL.crew;for(const w of s.staff||[]){if(!w.on)continue;if(w.x==null)standBy(s,w);talk(s,w,dt);if(PP.showStep(s,w,dt,PX))continue;w.cd=(w.cd||0)-dt;w.rt=(w.rt||0)-dt;const L=w.lv-1;
    if(!w.tk||w.rt<=0){w.rt=.45;const[g,v]=crewNext(s,w);w.tk=g?g.k:null;w.to=null;if(w.jr==='serve'&&w.hold&&w.hold.k==='bag'){const c=v.cust.filter(c=>c.st==='wait').sort((a,b)=>a.p-b.p).find(c=>left(c.o,w.hold.c));if(c)w.to=c.id}}
    if(!w.tk){w.mv=0;continue}const P=bfs(s,w,w.tk);if(!P){w.mv=0;w.tk=null;w.rt=.6;continue}
    const g=P.length>1?P[1]:P[0],dx=g[0]+.5-w.x,dy=g[1]+.5-w.y,d=Math.hypot(dx,dy);
    if(P.length>1||d>.05){const q=Math.min(d,C.spd[L]*(.9+.2*moodOf(w)/100)*dt);if(d){w.x+=dx/d*q;w.y+=dy/d*q;w.dx=dx/d;w.dy=dy/d}w.mv=1;w.cd=Math.max(w.cd,.12);continue}
    w.mv=0;const[x,y]=w.tk.split(',').map(Number),D=Math.hypot(x+.5-w.x,y+.5-w.y);w.dx=(x+.5-w.x)/D;w.dy=(y+.5-w.y)/D;if(w.cd>0)continue;w.cd=C.lag[L]*(1-.1*((w.ed||{}).hand||0));
    const[now]=crewNext(s,w);if(!now||now.k!==w.tk){w.tk=now?now.k:null;continue}
    const all=s.players,h0=w.hold,n0=s.served;s.players={...all,[w.id]:w};grab(s,w.id,w.tk);s.players=all;if(s.served>n0){feelW(w,1.2);if(Math.random()<.5)say(s,w,moodOf(w)>82&&Math.random()<.4?'happy':'serve')}w.tk=null;w.rt=0;w.act=(w.act||0)+1;
    w.xp=Math.max(w.xp,C.xp[w.lv-1])+1;if(w.lv<5&&w.xp>=C.xp[w.lv]){const g0=gradeOf(w);w.lv++;if(gradeOf(w)>g0){feelW(w,20);say(s,w,'promo',1)}emit(s,'wup',{x:w.x,y:w.y,w:w.id,...(gradeOf(w)>g0?{gr:gradeOf(w)}:{})})}}}
function endDay(s){const tg=target(s);s.tg=tg;s.ok=true;
  // 남은 붕어빵은 떨이로 팔림
  s.kept=0;{const fz=Object.values(s.tiles).filter(a=>a.t==='freezer'),put=f=>{const z=fz.find(z=>z.c.length<hcap(z));if(!z||!s.menu.includes('fish:'+f))return false;z.c.push(f);s.kept++;return true};
    if(fz.length){for(const a of Object.values(s.tiles)){if(a.t==='warmer')a.c=a.c.filter(f=>!put(f));if(a.t==='mold'&&a.st==='done')while(a.n&&put(a.f))a.n--;if(a.i&&a.i.k==='fish'&&put(a.i.f))a.i=null;if(a.i&&a.i.k==='bag')a.i.c=a.i.c.filter(x=>!(x.startsWith('fish')&&put(x.slice(5))))}
      for(const p of Object.values(s.players)){const h=p.hold;if(h&&h.k==='fish'&&put(h.f))p.hold=null;if(h&&h.k==='bag')h.c=h.c.filter(x=>!(x.startsWith('fish')&&put(x.slice(5))))}}}
  s.sale=0;for(const k in s.tiles){const a=s.tiles[k];if(a.t==='warmer')s.sale+=a.c.length;if(a.t==='mold'&&a.st==='done')s.sale+=a.n;if(a.i&&a.i.k==='fish')s.sale++;if(a.i&&a.i.k==='bag')s.sale+=a.i.c.length}for(const p of[...Object.values(s.players),...(s.staff||[])])if(p.hold)s.sale+=p.hold.k==='fish'?1:p.hold.k==='bag'?p.hold.c.length:0;s.sale=Math.round(s.sale*300*payX(s)/100)*100;s.rev+=s.sale;
  if(s.ms&&msNow(s)>=s.ms.n){s.ms.ok=1;s.money+=s.ms.r}
  s.stars=1+(s.rev>=tg?1:0)+(s.rev>=tg*1.35&&s.lost<=1?1:0);s.ez0=s.ez||0;s.ez=s.lost>=3?Math.min(3,s.ez0+1):s.lost?s.ez0:Math.max(0,s.ez0-1);
  {const C=BAL.crew;let sum=0;s.slip=[];for(const w of s.staff||[]){if(!w.on){w.tr=0;feelW(w,25);continue}const h=wageOf(w),b=h*C.hrs;let o=0;w.tr=(w.tr||0)+1;w.wk=(w.wk||0)+1;if(w.wk>=C.week){w.wk=0;o=h*C.hrs;feelW(w,12)}if(w.tr>5)feelW(w,-7);else feelW(w,-2);sum+=b+o;s.slip.push([w.name,h,b,o]);say(s,w,o?'holi':'bye',1)}
    s.pay=Math.min(sum,Math.floor(s.rev*C.cap/100)*100);s.sup=sum-s.pay;const D=s.dd||[0,0,0,0];s.dfee=D[2]+D[3];s.debt=bankDay(s,s.rev,s.rev*.5-s.pay-s.dfee);s.rt=dues(s.ct,s.rev-s.pay-s.dfee);s.rt.ten=tenPay(s.ct);s.money+=s.rt.ten-s.pay-s.debt-s.dfee-s.rt.rent-s.rt.fee;
    s.led=[...(s.led||[]).filter(r=>r[0]!==s.day),[s.day,s.served,s.rev-s.tips,s.tips,...D,s.pay,s.debt,s.ms&&s.ms.ok?s.ms.r:0,s.rt.rent+s.rt.fee,0,s.rt.ten,0]].sort((a,b)=>a[0]-b[0]).slice(-120)}
  s.money+=s.rev;s.best=Math.max(s.best||0,s.rev);s.coin=Math.round((s.rev*.1+s.stars*300)/100)*100;s.nb=[];{const R=s.rec;R.tot=(R.tot||0)+s.served;for(const[k,v]of[['rev',s.rev],['served',s.served],['combo',s.bestCombo]])if(v>(R[k]||0)){if(R[k])s.nb.push(k);R[k]=v}R.day=Math.max(R.day,s.day+(s.ok?1:0))}s.phase='result';
  delete s.cards.snow; // 첫눈은 하루만
  for(const id in s.players)s.players[id].hold=s.players[id].sb=s.players[id].bk=null;for(const w of s.staff||[]){w.hold=null;w.tk=null;w.mv=0}for(const a of Object.values(s.tiles))if(a.b)a.b.hold=null;PP.endDay(s,PX);{const q=s.led&&s.led.find(q=>q[0]===s.day);if(q)q[12]=s.mp||0};emit(s,'win',{})}

// 지금 버튼을 누르면 무슨 일이 되는지(버튼 글자)
export function hint(s,id,tk){const q=handFor(s,id,tk);if(q){const p={...s.players[id],bk:[...(s.players[id].bk||[])]};handSet(p,q);return hint1({...s,players:{...s.players,[id]:p}},id,tk)}return hint1(s,id,tk)}
function hint1(s,id,tk){const p=s.players[id];if(SH_.near(s,p,id))return{g:'불쇼',a:1};if(p&&s.phase==='open'&&isHum(id)){const f=funNear(s,p);if(f)return{g:(f.k==='spill'?'닦기 ':'올리기 ')+(FUN[f.k].tap-f.p),a:1,z:f.k==='spill'?'brush':'press'}}const a=s.phase==='open'&&p&&tk&&s.tiles[tk],h=p&&p.hold;if(a&&a.t==='ig_cold')return{g:'냉장고 열기'};if(a&&isIg(a.t)){const g=a.t.slice(3);return{g:h?h.k!=='ing'?'':h.g===g?'내려놓기':igName(s.shop,g)+' 들기':igName(s.shop,g)+' 들기'}}
  if(a){const n=needAt(s,tk,id);if(n&&!hasIng(s,tk,h))return{g:'',w:ndName(s,tk)+' 필요',nd:n};if(h&&h.k==='ing')return hint0({...s,players:{...s.players,[id]:ingV(p)}},id,tk)}
  return hint0(s,id,tk)}
function hint0(s,id,tk){const p=s.players[id];if(!p)return{};if(s.phase==='prep')return{g:p.lift?tk&&s.tiles[tk]&&!fixd(s,s.tiles[tk])?'바꾸기':'놓기':tk&&s.tiles[tk]&&!fixd(s,s.tiles[tk])?'들기':''};if(s.phase!=='open')return{};
  const h=p.hold&&p.hold.k==='fish'&&tk&&srcOf(s,tk,'fish:'+p.hold.f)?wrap(p.hold):p.hold,a=s.tiles[tk],m=mate(s,id);if(h&&m&&!s.players[m].hold&&(!a||!tk))return{g:'건네기'};if(h&&m&&(!a||!tk)&&[h.k,s.players[m].hold.k].sort().join()==='bag,fish')return{g:'담기'};if(h&&m&&(!a||!tk)&&pourDir(p,h,s.players[m].hold,'p'+m,0))return{g:'옮겨 담기'};
  if(h&&(!a||!tk)){const f=floorNear(s,p);if(f>=0&&[h.k,s.floor[f].i.k].sort().join()==='bag,fish')return{g:'담기'};if(f>=0&&pourDir(p,h,s.floor[f].i,'f'+s.floor[f].x+','+s.floor[f].y,0))return{g:'옮겨 담기'}}
  if(a&&a.t==='board'&&!h&&a.i&&PREP[a.i.k])return{g:'썰기'};if(a&&a.t==='sink'&&!h&&a.n)return{g:'설거지'};if(!a)return{};
  {const q=cartDo(s,id,a);if(q&&!q.ok&&!q.go)return q.g?{g:q.g}:{}}
  if(a.t==='pc'&&isHum(id)){const d=tagFor(s,h);if(d)return{g:d.no+'번 영수증 붙이기'}}if(a.t==='pc')return isHum(id)?{g:'배달 콜'+(s.calls.length?' '+s.calls.length:'')}:{};if(a.t==='serve'&&a.dt)return{g:s.shop==='pub'&&a.dt>1?'빈 병 치우기 '+(a.dt-1):'치우기',a:1};if(a.t==='serve'&&s.shop==='pub'){const c=s.cust.find(c=>c.slot===a.slot);if(c&&c.dr===1)return{g:'대리 불러 주기'};if(c&&c.idn&&c.st==='wait')return{g:'민증 검사'}}if(a.t==='tray')return{g:isBag(h)&&h.c.includes(a.m)&&a.n<TRAY?'채우기':''};
  if(isFry(a)&&!(a.t==='fryer'&&(a.c||[]).length&&(!h||h.k==='bag'))&&(oilBad(s,a)||(h&&h.k==='oil'&&oilIdle(a)&&(a.ol||0)>0)))return h&&h.k==='oil'?{g:a.od?'새 기름 붓기':'헌 기름 빼기',a:1}:{g:'',w:'식용유 필요'};
  if(TWO[a.t]&&a.st==='x')return h?{}:{g:'탄 음식 집기'};
  if(TWO[a.t])return h&&h.k!=='bag'&&!(h.k==='cart'&&isBed(a.t))?{}:TWO[a.t].st[a.st]?{g:(a.st==='f'&&a.rp===1&&nomu(s,a)?'치킨무 빼기':nth(a.t,a.st,a.rp)||TWO[a.t].st[a.st][0])+(TWO[a.t].st[a.st][2]&&!nth(a.t,a.st,a.rp)?' '+(TWO[a.t].st[a.st][2]-(a.rp||0)):''),a:a.st==='m'||a.st==='f'?1:0,...(a.st==='m'?{z:TWO[a.t].st.m[1]}:{})}:a.st==='d'&&(!h||(h.c&&h.c.length<mxOf(h)))?{g:'담기'}:{};
  if(a.t==='packer')return{g:!h&&a.i&&a.p>=1?cnOf(s)+' 받기':''};if(a.t==='belt')return{g:!h&&a.i?'잡기':h&&((h.k==='fish'&&!a.i)||(h.k==='bag'&&a.i))?'담기':h&&h.k==='bag'&&!a.i&&h.c.some(x=>x.startsWith('fish:'))?'올리기':''};if(isHot(a))return{g:h?(h.k==='fish'&&a.c.length<hcap(a)?'넣기':h.k==='bag'&&warmWant(s,a,h)?(NM[iK(warmPick(s,a,h))]||'')+' 담기':warmIn(s,a,h)?'넣기':''):a.c.length?(NM[iK(warmPick(s,a,h))]||'')+' 꺼내기':''};
  if(SUP[a.t]){const k=SUP[a.t];return{g:!h?'잡기':h.k===k?'놓기':ING[h.k]&&ING[k]?'바꾸기':h.k==='fish'&&k==='bag'?'담기':''}}
  switch(a.t){case'counter':return{g:h?(a.i?((h.k==='bag'&&a.i.k==='fish')||(h.k==='fish'&&a.i.k==='bag')?'담기':isBag(h)&&isBag(a.i)?(pourDir(p,h,a.i,tk,1)?'옮겨 담기':''):'바꾸기'):'놓기'):a.i?'잡기':''};case'bin':return{g:h?'버리기':''};
    case'fryer':{const q=fryAct(s,a,h,isHum(id)&&!p.auto);const fr=a.tn===1||a.tn===3;return q?{g:(q.do||'담기')+(fr?' '+(FRP[a.tn]-(a.rp||0)):''),a:fr?1:0,...(fr?{z:a.tn===1?'roll':'brush'}:{})}:{g:''}}case'spicy':case'oden':return{g:a.n?(!h||h.k==='bag'?'담기':''):''};case'serve':{const c=h&&s.cust.find(c=>c.slot===a.slot&&c.st==='wait');return{g:h&&(c&&giveOf(h,c)||whoWants(s,h))?'주기':''}};
    case'mold':return a.st==='empty'?{g:h&&h.k==='batter'?'붓기':''}:a.st==='batter'?{g:h&&isFill(h.k)?'속 넣기':''}:a.st==='fill'?{g:h&&h.k==='batter'?'반죽 덮기':''}:a.st==='flip'?{g:'뒤집기',a:1}:a.st==='burnt'?{g:'긁어내기',a:1}:a.st==='done'?{g:!h?'꺼내기':h.k==='bag'?'담기':''}:{}}
  return{}}
export const NM={'fish:bean':'팥','fish:custard':'슈크림','fish:sweet':'고구마','fish:pz':'피자',oden:'어묵',spicy:'매운 오뎅','hb:chili':'고추 핫바','hb:cheese':'치즈 핫바','hb:sotteok':'소떡소떡',tteok:'떡볶이',hotteok:'호떡'};for(const k in MENU)NM[k]=MENU[k].n;
// 꾹 누르고 있으면 이어지는 일인지(새로 시작하기·담기·건네기는 아님)
export function holdOK(s,id,tk){const P=s.players[id];if(P&&isHum(id)&&(SH_.near(s,P,id)||funNear(s,P)))return true;const a=s.phase==='open'&&tk&&s.tiles[tk];if(!a||!hint(s,id,tk).g)return false;if(TWO[a.t])return(a.st!=='e'||a.rp>0)&&!!TWO[a.t].st[a.st];if(a.t==='fryer')return !!(a.mk||a.tn===1||a.tn===3);return a.t==='mold'&&(a.st==='flip'||a.st==='burnt')}
const longHold=(s,p)=>{const k=p.hold?JSON.stringify(p.hold.c||p.hold.f):'';if(p.hwK!==k){p.hwK=k;p.hwT=s.time}return s.time-p.hwT>30};
// 도우미: 다음에 할 일 한 가지
// 다음 할 일. 재료가 필요하면 재료통부터 가리킴
export function guide(s,id,role){const g=guide1(s,id,role),p=s.players[id],a=g&&g.k&&s.tiles[g.k];if(!role&&a&&p&&p.bk&&p.bk.length&&!p.sb){const w=isIg(a.t)?{k:'ing',g:a.t.slice(3)}:SUP[a.t]?{k:SUP[a.t]}:null,j=w?p.bk.findIndex(h=>sameH(h,w)):-1;if(j>=0)return guide1({...s,players:{...s.players,[id]:{...p,hold:p.bk[j],bk:null}}},id,role)}return g}
function guide1(s,id,role){const p=s.players[id];if(!p||!s.ing||s.shop==='bung'||!isHum(id)||role)return guide0(s,id,role);const h=p.hold&&p.hold.k==='ing'?p.hold:null,v=h?{...s,players:{...s.players,[id]:ingV(p)}}:s,D=k=>{const[x,y]=k.split(',').map(Number);return Math.hypot(x+.5-p.x,y+.5-p.y)};
  if(h){const q=Object.keys(s.tiles).filter(k=>{const a=s.tiles[k];return TWO[a.t]&&(a.st!=='e'||a.rp>0)&&needAt(s,k,id)===h.g&&hasIng(s,k,h)&&!auDo(s,k)}).sort((a,b)=>D(a)-D(b))[0];if(q){const a=s.tiles[q];return{k:q,t:nth(a.t,a.st,a.rp)||TWO[a.t].st[a.st][0]}}}
  let g=null;if(p.hold&&!h){const T={};for(const k in s.tiles)if(!needAt(s,k,id))T[k]=s.tiles[k];g=guide0({...s,tiles:T},id,role)}
  if(!g||!g.k||(s.tiles[g.k]||{}).t==='counter')g=guide0(v,id,role);if(!g||!g.k)return g;const n=needAt(s,g.k,id);if(!n||hasIng(s,g.k,h))return g;const k=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='ig_'+n).sort((a,b)=>D(a)-D(b))[0];return k?{k,t:n==='cold'?'냉장고 열기':igName(s.shop,n)+' 들기',st:g.k}:g}
function guide0(s,id,role){const R=q=>!role||role===q,p=s.players[id];if(!p||s.phase!=='open')return null;const only=s.only,ok=x=>!only||only.includes(mnKey(x)),okT=k=>{const a=s.tiles[k];return!only||(a.t==='mold'?!a.f||ok('fish:'+a.f):a.t==='fryer'?a.mk?a.mk.l.every(f=>ok('hb:'+f)):a.w||(a.c||[]).length?[a.w,...(a.c||[])].flat().filter(f=>typeof f==='string').every(f=>ok('hb:'+f)):fryL(s,a).some(f=>ok('hb:'+f)):TWO[a.t]?ok(a.t):true)};
  const short=x=>{if(!only)return 1;const G=y=>mnKey(y)===mnKey(x);let n=s.cust.filter(c=>c.st==='wait').flatMap(c=>c.o).filter(G).length;for(const q of[...Object.values(s.players),...Object.values(s.tiles).map(a=>a.b).filter(Boolean)])if(q.hold&&q.hold.k==='bag')n-=q.hold.c.filter(G).length;else if(q.hold&&q.hold.k==='fish'&&G('fish:'+q.hold.f))n--;
    for(const a of Object.values(s.tiles)){if(a.i&&a.i.k==='bag')n-=a.i.c.filter(G).length;if(isHot(a))n-=a.c.filter(f=>G(iK(f))).length;if(a.t==='mold'&&a.f&&a.st!=='burnt'&&G('fish:'+a.f))n-=a.st==='done'?a.n:moldN(s);if(TWO[a.t]&&G(a.t)&&a.st!=='e'&&a.st!=='x')n-=a.st==='d'?a.n:twoN(s,a.t);if(a.t==='fryer'&&x.startsWith('hb:')&&fryL(s,a).some(f=>G('hb:'+f)))n-=a.mk||a.w||a.tn?2:a.c.filter(f=>G('hb:'+f)).length}return n}; /* 주문보다 모자란 개수 */ const h=p.hold&&p.hold.k==='fish'&&(!role||role==='serve')&&s.cust.some(c=>c.st==='wait'&&c.o.includes('fish:'+p.hold.f))?wrap(p.hold):p.hold,cn=cnOf(s),own=s.shop!=='bung',
  D=k=>{const[x,y]=k.split(',').map(Number);return Math.hypot(x+.5-p.x,y+.5-p.y)},all=t=>Object.keys(s.tiles).filter(k=>s.tiles[k].t===t),near=l=>l.sort((a,b)=>D(a)-D(b))[0],
  M=st=>all('mold').filter(k=>s.tiles[k].st===st),wait=s.cust.filter(c=>c.st==='wait').sort((a,b)=>a.p-b.p),
  go=(k,t)=>k?{k,t:own?t.replaceAll('봉투',cn).replace('손님에게 주기',kindOf(s.shop)==='table'?'테이블에 내기':'손님에게 주기'):t}:null;
  {const q=M('flip').filter(k=>!s.tiles[k].fx&&okT(k));if(q.length&&R('cook'))return go(near(q),'뒤집기')}
  const LH=lauOn(s)&&isHum(id)&&!role;if(LH&&h&&h.k==='cart')return lauGuide(s,h,go,near,all,wait);
  const tw=st=>Object.keys(TWO).flatMap(t=>all(t).filter(k=>s.tiles[k].st===st&&!auDo(s,k)&&!(LH&&st==='p'&&isBed(t)))),frW=k=>k&&!auDo(s,k)?fryAct(s,s.tiles[k],null)?.do:undefined,frM=k=>{const a=k&&s.tiles[k];return a&&!auDo(s,k)&&(a.mk||a.tn===1||a.tn===3)},stp=k=>nth(s.tiles[k].t,s.tiles[k].st,s.tiles[k].rp)||TWO[s.tiles[k].t].st[s.tiles[k].st][0];if(R('side')&&(!h||h.k==='bag')){const q=[...['m','f','g','p','q','r'].flatMap(tw),...all('fryer').filter(frM)].filter(okT);if(q.length){const k=near(q);return go(k,s.tiles[k].t==='fryer'?frW(k):stp(k))}}
  if(own&&h&&h.k==='burnt')return go(near(all('bin')),'처리기에 넣기');if(own&&!h&&(role!=='serve')){const q=near(Object.keys(TWO).flatMap(t=>all(t).filter(k=>s.tiles[k].st==='x'&&okT(k))));if(q)return go(q,'탄 음식 집기')}
  if(s.shop==='pub'&&R('serve')&&(!h||h.k==='bag')){const P=s.cust.filter(c=>c.dr===1||(c.idn&&c.st==='wait')),q=near(all('serve').filter(k=>P.some(c=>c.slot===s.tiles[k].slot)));if(q)return go(q,P.find(c=>c.slot===s.tiles[q].slot).dr?'대리 불러 주기':'민증 검사')}
  if(own&&!h&&R('clean')){const q=near(Object.keys(s.tiles).filter(k=>s.tiles[k].dt));if(q)return go(q,'테이블 치우기')}
  if(kindOf(s.shop)==='buffet'){const T=all('tray'),low=x=>T.filter(k=>s.tiles[k].m===x&&s.tiles[k].n<TRAY).sort((a,b)=>s.tiles[a].n-s.tiles[b].n)[0],cnt=x=>T.filter(k=>s.tiles[k].m===x).reduce((n,k)=>n+s.tiles[k].n,0),dem=x=>wait.filter(c=>c.o.includes(x)).length,L=[...s.menu].sort((a,b)=>(cnt(a)-dem(a)*2)-(cnt(b)-dem(b)*2)),pt=x=>near(all(x).filter(k=>s.tiles[k].st==='d'));
    if(h&&h.k==='bag'&&h.c.length){const x=h.c[0],q=pt(x);if(q&&h.c.length<mxOf(h)&&D(q)<2.2&&R('serve'))return go(q,NM[x]+' 담기');const t=low(x);return t?go(t,NM[x]+' 칸 채우기'):go(near(all('bin')),'넘치는 음식 치우기')}
    if(h&&h.k==='bag')return go(near(all('bag')),'쟁반 돌려놓기');if(h)return null;
    if(R('serve'))for(const x of L)if(pt(x)&&low(x)&&cnt(x)<6*T.filter(k=>s.tiles[k].m===x).length)return go(pt(x),NM[x]+' 담기');
    if(R('side'))for(const x of L){if(!ok(x))continue;const q=near(all(x).filter(k=>s.tiles[k].st==='e'&&!auDo(s,k)));if(q)return go(q,NM[x]+' '+stp(q))}return null}
  {const ob=Object.keys(s.tiles).filter(k=>oilBad(s,s.tiles[k])&&!auDo(s,k)&&okT(k));if(h&&h.k==='oil')return ob.length?go(near(ob),s.tiles[near(ob)].od?'새 기름 붓기':'헌 기름 빼기'):go(near(all('oilc')),'식용유 통 돌려놓기');if(ob.length&&!h&&(R('side')||R('clean'))&&all('oilc').length)return go(near(all('oilc')),'식용유 통 잡기')}
  if(role==='clean'){if(h)return go(near(all('counter').filter(k=>!s.tiles[k].i&&!k.endsWith(','+topY(s.shop)))),'내려놓기');return M('burnt').length?go(near(M('burnt')),'긁어내기'):null}
  if(role==='side'){if(h)return go(near(all('counter').filter(k=>!s.tiles[k].i&&!k.endsWith(','+topY(s.shop)))),'내려놓기');const q=near(tw('e').filter(k=>okT(k)&&short(s.tiles[k].t)>0));if(q)return go(q,stp(q));const f=near(all('fryer').filter(k=>okT(k)&&(!only||(frW(k)&&fryL(s,s.tiles[k]).some(f=>ok('hb:'+f)&&short('hb:'+f)>0)))));return frW(f)?go(f,frW(f)):null}
  {const q=M('burnt').filter(okT);if(q.length&&!h&&R('cook'))return go(near(q),'긁어내기')}
  const boxes=[...all('freezer'),...all('warmer')],hot=f=>boxes.filter(k=>s.tiles[k].c.includes(cK(f))),space=[...all('warmer'),...all('freezer')].filter(k=>s.tiles[k].c.length<hcap(s.tiles[k])),auto=(k,t)=>autoOn(s,k,t);
  const done=f=>[...hot(f),...M('done').filter(k=>'fish:'+s.tiles[k].f===f)],frs=all('fryer'),frF=x=>frs.filter(k=>fryL(s,s.tiles[k]).includes(x.slice(3))),pot=x=>!isDk(x)&&isSide(x)&&hot(x).length?near(hot(x)):isDk(x)?near(all('ig_cold')):x.startsWith('hb:')?near(frs.filter(k=>s.tiles[k].c.includes(x.slice(3)))):near(all(x).filter(k=>s.tiles[k].n)),ready=x=>isSide(x)?!!pot(x):done(x).length>0,
    cook=x=>isDk(x)?false:TWO[x]?!(LH&&isBed(x))&&!pot(x)&&all(x).some(k=>s.tiles[k].st==='e'&&!auDo(s,k)):x.startsWith('hb:')&&!pot(x)&&frF(x).some(k=>!s.tiles[k].w&&frW(k)),ckGo=x=>TWO[x]?go(near(all(x).filter(k=>s.tiles[k].st==='e')),NM[x]+' '+TWO[x].st.e[0]):(k=>go(k,isHum(id)&&!p.auto&&!s.tiles[k]?.mk?NM[x]+' 만들기':frW(k)))(near(frF(x).filter(k=>!s.tiles[k].w&&frW(k)))),
    soon=x=>x==='oden'||x==='spicy'||(TWO[x]&&all(x).some(k=>((LH&&isBed(x)?'qmf':'abcgpqrmf').includes(s.tiles[k].st)||auDo(s,k))))||(x.startsWith('hb:')&&frF(x).some(k=>s.tiles[k].w||s.tiles[k].mk||auDo(s,k)))||all('mold').some(k=>{const a=s.tiles[k];return'fish:'+a.f===x&&(a.st==='b'||(a.st==='a'&&a.p>.5))}),
    cnt=all('counter'),bags=cnt.filter(k=>s.tiles[k].i&&s.tiles[k].i.k==='bag'),free=cnt.filter(k=>!s.tiles[k].i&&!k.endsWith(','+topY(s.shop))),
    toCust=c=>go(all('serve').find(k=>s.tiles[k].slot===c.slot),'손님에게 주기');
  if(h&&h.k==='fish'){const f='fish:'+h.f;if(role&&space.length)return go(near(space),'진열대에 넣기');const c=wait.find(c=>c.o.length===1&&c.o[0]===f);if(c)return toCust(c);if(space.length)return go(near(space),'진열대에 넣기');if(role){if(free.length)return go(near(free),'내려놓기');if(!longHold(s,p))return null}return go(near(all('bin')),'안 쓰는 붕어빵 버리기')}
  const odd=bags.filter(k=>{const c=s.tiles[k].i.c;return c.length&&!wait.some(w=>left(w.o,c))&&wait.some(w=>w.o.some(x=>c.includes(x)))}); // 잘못 담은 봉투
  if(h&&h.k==='bag'&&role==='serve'&&kindOf(s.shop)!=='buffet'&&p.lv>1&&h.c.length){const pool=[...h.c],want=[];let full=0;for(const c of wait){const m=[];for(const x of c.o){const i=pool.indexOf(x);if(i>=0)pool.splice(i,1);else m.push(x)}if(!m.length){full++;continue}if(m.every(x=>ready(x)&&!isDk(x))&&h.c.length+want.length+m.length<=bagN(s,id))want.push(...m)}
    const c0=wait[0];if(want.length&&!(full&&c0&&c0.p<14))return isSide(want[0])?go(pot(want[0]),NM[want[0]]+' 담기'):go(near(done(want[0])),NM[want[0]]+' 붕어빵 담기');if(full){const q=whoWants(s,h);if(q)return toCust(q.c)}}
  if(h&&h.k==='bag'){let part=null;
    for(const c of wait){const l=left(c.o,h.c);if(!l)continue;if(!l.length)return toCust(c);part=part||[c,l];{const x=p.xf&&p.xf.d>0&&bags.includes(p.xf.k)&&Math.hypot(p.x-p.xf.x,p.y-p.xf.y)<.8&&s.tiles[p.xf.k];if(x&&l.some(f=>x.i.c.includes(f)))return go(p.xf.k,'옮겨 담기')}const od=near(odd.filter(k=>l.some(x=>s.tiles[k].i.c.includes(x))));if(od)return go(od,'옮겨 담기');for(const x of l)if(ready(x))return isSide(x)?go(pot(x),NM[x]+' 담기'):go(near(done(x)),NM[x]+' 붕어빵 담기');if(!role)for(const x of l)if(cook(x))return ckGo(x)}
    if(!h.c.length)return null;{const q=whoWants(s,h);if(q&&(!part||!part[1].some(soon)||q.r.length))return toCust(q.c)}if(part&&(role||part[1].some(soon)))return null;if(role&&!part){const w=near(boxes.filter(k=>warmIn(s,s.tiles[k],h)));if(w)return go(w,'진열대에 넣기')}
    if(!part&&free.length&&wait.some(w=>w.o.some(x=>h.c.includes(x))))return go(near(free),'내려놓고 새 봉투에 나눠 담기');
    if(role&&h.c.length&&free.length)return go(near(free),'내려놓기');
    if(role&&!part&&!longHold(s,p))return null;
    if(!part&&wait.length)return go(near(all('bin')),'주문에 없는 음식 버리기');
    return go(near(free),'봉투 잠깐 내려놓기')}
  const have=[...bags.flatMap(k=>s.tiles[k].i.c),...all('packer').flatMap(k=>s.tiles[k].i?s.tiles[k].i.c:[]),...[...Object.values(s.players),...Object.values(s.tiles).map(a=>a.b).filter(Boolean)].flatMap(q=>q.hold&&q.hold.k==='bag'?q.hold.c:[])];
  const need=wait.flatMap(c=>c.o);for(const x of have){const i=need.indexOf(x);if(i>=0)need.splice(i,1)}
  const lack=f=>need.filter(x=>x===f).length-all('mold').filter(k=>'fish:'+s.tiles[k].f===f&&s.tiles[k].st!=='burnt').reduce((n,k)=>n+(s.tiles[k].st==='done'?s.tiles[k].n:moldN(s)),0);
  const fl=s.menu.filter(m=>m.startsWith('fish')&&ok(m)),lk=f=>only?short(f):lack(f),plan=()=>!only||fl.reduce((n,f)=>n+Math.max(0,short(f)),0)>M('batter').filter(k=>(s.tiles[k].by||{})[id]).length*moldN(s);
  const fill=()=>fl.map(f=>[f,lk(f)]).sort((a,b)=>b[1]-a[1])[0][0].slice(5);
  const Fo=M('fill').filter(okT),Bo=M('batter').filter(k=>!auto(k,'filler')&&(!only||(s.tiles[k].by||{})[id]));
  if(h&&h.k==='batter')return Fo.length?go(near(Fo),'반죽으로 덮기'):plan()&&M('empty').filter(k=>!auto(k,'pourer')).length?go(near(M('empty').filter(k=>!auto(k,'pourer'))),'틀에 반죽 붓기'):go(near(all('batter')),'주전자 돌려놓기');
  if(h&&isFill(h.k))return Bo.length&&ok('fish:'+h.k)?go(near(Bo),'속 넣기'):go(near(all(h.k)),'제자리에 돌려놓기');
  const pk=!h&&all('packer').find(k=>{const a=s.tiles[k];return a.i&&a.p>=1&&wait.some(c=>left(c.o,a.i.c))});if(pk&&R('serve'))return go(pk,'포장된 봉투 받기');
  const bagK=Object.keys(s.players).filter(q=>q!==id&&s.players[q].hold&&s.players[q].hold.k==='bag').length;
  if(!h){if(R('serve')){const bk=near(bags.filter(k=>wait.some(c=>{const l=left(c.o,s.tiles[k].i.c);return l&&(!l.length||l.some(ready))})));if(bk)return go(bk,'봉투 다시 잡기');
    {const q=near(bags.filter(k=>whoWants(s,s.tiles[k].i)));if(q)return go(q,'다시 잡기')}
    if(role?wait.length>0:!bagK)for(const c of wait)for(const x of c.o)if(need.includes(x)&&ready(x))return isSide(x)?go(pot(x),NM[x]+' 담기'):go(near(done(x)),NM[x]+' 붕어빵 잡기')}if(role==='serve')return null;
    if(LH&&need.some(x=>isBed(x)&&!pot(x))){const q=lauGuide(s,null,go,near,all,wait);if(q)return q}
    if(!role){const x=need.find(cook);if(x)return ckGo(x)}
    const F1=Fo.filter(k=>!auto(k,'pourer')),B1=Bo,E1=M('empty').filter(k=>!auto(k,'pourer'));
    if(F1.length)return go(near(all('batter')),'반죽 주전자 잡기');
    if(B1.length){const f=fill();return go(near(all(f)),NM['fish:'+f]+' 잡기')}
    {const d=M('done').filter(k=>!auto(k,'picker')&&s.tiles[k].p>.15&&okT(k));if(d.length&&space.length&&(!need.some(x=>d.some(k=>'fish:'+s.tiles[k].f===x))||(role&&d.some(k=>s.tiles[k].p>.4))))return go(near(d),'꺼내서 진열대에')}
    if(E1.length&&plan()&&(!role||space.length||!M('done').length||s.menu.some(f=>f.startsWith('fish')&&lack(f)>0)))return go(near(all('batter')),'반죽 주전자 잡기');
    if(fl.some(f=>lk(f)>0)){const w=M('done').filter(k=>!need.includes('fish:'+s.tiles[k].f)&&okT(k));if(w.length)return go(near(w),'안 쓰는 붕어빵 꺼내기')}}
  if(LH&&!h){const q=lauGuide(s,null,go,near,all,wait);if(q)return q}
  if(own&&!h&&!role)for(const x of s.menu)if(cook(x))return ckGo(x);
  return null}
export const walk=(s,p,k)=>bfs(s,p,k);

// ── 손맛 창: 사람이 직접 만드는 단계. [놀이 번호, 시작 단계, 시작 횟수]
export const FEELAT={tang:[1,'e',0],tang_grape:[1,'e',0],cafe:[2,'m',0],burger:[3,'q',3],pasta:[4,'m',0],room:[5,'m',0],suite:[5,'m',0],hotdog:[6,'f',0],ck_fri:[7,'m',0],ck_yang:[7,'m',0],ck_soy:[7,'m',0],ck_half:[7,'m',0],pizza:[8,'m',0],gimbap:[9,'m',0],gimbap_cheese:[9,'m',0],gimbap_tuna:[9,'m',0],gimbap_mayo:[9,'m',0],towel:[10,'f',0],beer:[11,'p',0]};
export const FEELPAY=[300,800];
export function feelAt(s,id,tk){const a=s.phase==='open'&&tk&&s.tiles[tk],p=s.players[id];if(!a||!p||!isHum(id)||p.pc)return-1;
  if(a.t==='mold')return a.st==='empty'&&p.hold&&p.hold.k==='batter'?0:-1;const F=FEELAT[a.t];if(!F||a.st!==F[1]||(a.rp||0)!==F[2]||!hasIng(s,tk,p.hold))return-1;if(!['room','suite','towel'].includes(a.t)&&s.ing&&p.hold&&p.hold.k!=='ing')return-1;return hint(s,id,tk).g?F[0]:-1}
// 손맛 창이 열린 동안 손님은 천천히 기다리고 음식도 천천히 탐
export const feeling=s=>{for(const k in s.players){const q=s.players[k];if(q.fl>s.time)return true}return false};
export function feelOn(s,id,v){const p=s.players[id];if(p)p.fl=v&&s.phase==='open'?s.time+50:0}
export function feelDo(s,id,tk,o){feelOn(s,id,0);const g=feelAt(s,id,tk),a=s.tiles[tk],gold=o.g?1:0;if(g<0)return;const key_=String(o.w||'').slice(0,24),n0=s.ev.length,T=TWO[a.t],[x,y]=tk.split(',').map(Number);
  if(g===1){a.by={[id]:1};a.st=T.nx.m;a.p=0;a.rp=0;a.pf=0;if(!s.ing)a.by[id]=1}else if(g===0)grab(s,id,tk);else{const st=a.st,to=a.t==='cafe'?'d':null;for(let i=0;i<8;i++){if(to?a.st===to:a.st!==st||(a.t==='burger'&&(a.rp||0)>3))break;if(a.t==='cafe'&&a.st==='f'){a.st='d';a.p=0;a.n=twoN(s,a.t);emit(s,'done',{x:x+.5,y:y+.5,id});break}const h=s.players[id].hold;grab(s,id,tk,gold);if(a.t==='cafe'&&s.players[id].hold!==h&&a.st!=='f'&&a.st!==st)break}}
  s.ev=s.ev.filter((e,i)=>i<n0||['done','gold'].includes(e.k));if(g!==0){a.gd=gold;a.fm=[g,key_]}else{a.fm=[0,key_];if(key_==='train'||key_==='beard')a.xn=1}
  const v=Math.round(FEELPAY[gold]*pmOf(s)/100)*100;s.rev+=v;s.tips+=v;emit(s,'feel',{x:x+.5,y:y+.5,id,i:g,w:key_,v,gold})}
// 홀·가게 앞 물건(테이블, 화분, 의자…): hp = {이름:[칸x,칸y,방향]} 옮김, 0 치움. 없으면 처음 자리
export function hallSet(s,o){if(s.phase!=='prep')return;const h=s.hp=s.hp||{};if(o.all){s.hp={};return}const i=String(o.i||'').slice(0,24);if(!i)return;if(o.rm){h[i]=0;return}const q=h[i]?[...h[i]]:[+o.x0,+o.y0,0];if(o.r)q[2]=(q[2]+1)%4;if(o.x!=null){q[0]=Math.round(+o.x*2)/2;q[1]=Math.round(+o.y*2)/2}if(q.slice(0,2).every(Number.isFinite))h[i]=q}

// ── 새방 A: 신메뉴 연구소와 불쇼(규칙은 room_lab.js, room_fireshow.js)
BAL.up.tch=SH_.SHOW.up;UPN.tch=SH_.TCH;LAB_.labInit({TWO,BAL,AUN,NM,SIDES,GOODS});SH_.showInit(critic);
export const labDo=(s,o)=>LAB_.labRun(s,o,emit,sideSet),labReg=LAB_.labReg,labSI=LAB_.labSI,showGo=(s,id)=>SH_.go(s,id,emit);
RE_.install({BAL,SIDES,CARDS}); // 진짜 같은 값(room_real.js)

export const MOREOF=k=>RE_.MORE[k]||0;
