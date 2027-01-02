// 가게 계약과 건물주: 실제 「상가건물 임대차보호법」을 게임 말로 옮긴 순수 규칙(화면·시각·난수 없음)
// 하루 장사(방치는 8시간치) = 계약서의 한 달. 그래서 12일이 한 해
export const LAW={
  fee:.03,                 // 관리비 = 영업이익의 3%. 적자면 월세도 관리비도 0원
  // 보증금을 많이 맡길수록 월세가 쌈: [창업비의 몇 배를 맡기나, 월세 비율]. 접으면 전액 돌려받음
  plan:{wol:[1,.2],w30:[2,.15],w50:[3,.1],jeon:[8,0]},
  top:1.5,                 // 오래 살아도 처음 월세(보증금)의 1.5배까지만 오름
  buy:20,ten:.002,back:.9, // 건물 값 = 창업비의 20배, 2층 세입자 월세 = 건물 값의 0.2%(한 달. v61 때 산 건물은 0.5% 그대로), 되팔면 산 값의 90%
  base:{bung:30000},       // 창업비가 0원인 포장마차의 기준값
  year:12,                 // 한 해 = 12달(장사 12일). 법 제9조: 짧게 정해도 1년으로 봄
  cap:.05,                 // 한 번에 5%까지만(법 제11조 제1항, 시행령 제4조)
  term:10,                 // 계약 갱신을 요구할 수 있는 햇수(법 제10조 제2항)
  key:.4,keyDay:3,keyN:2,  // 권리금: 하루 순수익의 2배, 창업비의 40%까지. 3일은 장사해야 생김(법 제10조의4)
  again:.5};               // 접었던 가게를 다시 열 때 창업비
const r100=v=>Math.round(v/100)*100,f100=v=>Math.floor(v/100)*100;
// 관리비 내역(법 제19조의2: 물어보면 꼭 알려 줘야 함)
export const FEES=[['청소',.4],['골목 등불',.35],['눈 치우기',.25]];
// 건물주들. ask 올려 달라고 할 때가 많은 정도, hi 부르는 폭(%), soft 깎아 줄 때 남는 비율
export const LORD=[
  {id:'coin',n:'나복순',job:'동전 모으는 할머니',look:{skin:1,hair:'perm',hc:9,out:'kimjang',oc:7,ap:-1,hat:'none',tc:0,face:'moon',ex:'glass',mo:'base'},ask:.55,hi:3,soft:.3,
    hi0:'아이고, 불 켜 놓으니 골목이 환하네',up:'전기세가 좀 올라서 그래',no:'올해는 그냥 둘게. 밥은 먹고 다녀',ok:'고마워라. 이번 달 월세는 넣어 둬',cut:'그래, 젊은 사람이 애쓰는데. 이만큼만 하자'},
  {id:'book',n:'계산길',job:'장부 쓰는 아저씨',look:{skin:0,hair:'dandy',hc:0,out:'suit',oc:9,ap:-1,hat:'none',tc:0,face:'cool',ex:'glass',mo:'flat'},ask:.9,hi:5,soft:.6,
    hi0:'계약서 12쪽에 적힌 대로 왔습니다',up:'법에 5%까지라고 되어 있어서 그 안에서 적어 왔습니다',no:'계산해 보니 올해는 안 올려도 됩니다',ok:'정확하시군요. 이번 달 월세는 빼 두었습니다',cut:'음, 다시 계산하니 이 숫자도 맞습니다'},
  {id:'soup',n:'오대포',job:'국밥집 하던 사장님',look:{skin:2,hair:'short',hc:0,out:'padding',oc:0,ap:0,hat:'band',tc:0,face:'proud',ex:'must',mo:'grin'},ask:.5,hi:4,soft:0,
    hi0:'장사 냄새 좋다! 나도 이 자리에서 30년 했어',up:'지붕을 새로 이었더니 돈이 좀 들었네',no:'장사하는 마음 내가 알지. 그대로 가자고',ok:'시원시원하구먼! 이번 달 월세는 국밥값 해',cut:'하하, 나도 옛날에 그랬지. 없던 걸로 해'},
  {id:'leaf',n:'한이슬',job:'화분 키우는 이모',look:{skin:5,hair:'wave',hc:2,out:'overall',oc:3,ap:-1,hat:'straw',tc:12,face:'puppy',ex:'none',mo:'omega'},ask:.35,hi:3,soft:.3,
    hi0:'화분 하나 놓고 가도 돼요? 여기 볕이 좋아서요',up:'골목에 나무를 심으려고 조금만 부탁해요',no:'꽃이 잘 폈으니 올해는 그대로 해요',ok:'어머, 고마워요. 이번 달 월세는 괜찮아요',cut:'네, 화분에 물 주는 걸로 대신해요'},
  {id:'mint',n:'도도한',job:'젊은 건물주',look:{skin:0,hair:'wolf',hc:7,out:'trench',oc:10,ap:-1,hat:'beret',tc:6,face:'sleepy',ex:'scarf',mo:'smirk'},ask:.75,hi:5,soft:.4,
    hi0:'줄 서는 거 봤어요. 꽤 하시던데요',up:'요즘 이 골목이 떴잖아요',no:'뭐, 올해는 안 올릴게요. 맛있으니까',ok:'쿨하시네요. 이번 달 월세는 안 받을게요',cut:'말씀 잘하시네. 알았어요, 이만큼만'},
];
const hash=t=>{let a=2166136261;for(const c of String(t))a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;a=Math.imul(a^a>>>15,2246822519)>>>0;return((a^a>>>13)>>>0)/4294967296};
const KEYS=['truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet','motel','hotel'];
export const lordOf=k=>{const i=KEYS.indexOf(String(k).split(/[:@#]/)[0]);return LORD[i<0?Math.floor(hash(k)*LORD.length):i%LORD.length]};
// 계약 종류: own 내 가게(원래 가진 가게. 월세·관리비 없음), wol 월세, jeon 전세
export const cost=(open,t,again)=>{const fee=r100(open*(again?LAW.again:1)),dep=r100(open*LAW.plan[t][0]);return{fee,dep,sum:fee+dep}};
export const sign=(k,open,t,again)=>{const q=cost(open,t,again);return{t:t==='jeon'?t:'wol',p0:LAW.plan[t][1],d0:q.dep,open,dep:q.dep,r:LAW.plan[t][1],m:0,last:0,seen:0,free:0,who:lordOf(k).id}};
// ── 건물 사기: 월세·관리비가 없어지고 2층 세입자가 월세를 냄
export const TEN=[
  {n:'금동이',job:'2층 만화방',look:{skin:0,hair:'spiky',hc:2,out:'hood',oc:5,ap:-1,hat:'none',tc:0,face:'sleepy',ex:'glass',mo:'base'},say:'새 건물주님이 1층 사장님이라고요? 간식은 걱정 없겠다'},
  {n:'은파랑',job:'2층 피아노 교실',look:{skin:5,hair:'long',hc:0,out:'hanbok',oc:14,ap:-1,hat:'none',tc:0,face:'moon',ex:'bow',mo:'base'},say:'저녁마다 밑으로 음악이 내려갈 거예요'},
  {n:'탁구공',job:'2층 탁구장',look:{skin:2,hair:'shaved',hc:0,out:'track',oc:1,ap:-1,hat:'none',tc:0,face:'proud',ex:'none',mo:'grin'},say:'운동 끝나면 다 같이 내려가서 먹겠습니다!'},
  {n:'찰칵이',job:'2층 사진관',look:{skin:0,hair:'bob',hc:6,out:'stripe',oc:4,ap:-1,hat:'beret',tc:0,face:'wink',ex:'none',mo:'omega'},say:'가게 앞에서 한 장 찍어 드릴게요'},
  {n:'쑥뜸이',job:'2층 한약방',look:{skin:1,hair:'sangtu',hc:9,out:'hanbok',oc:4,ap:-1,hat:'none',tc:0,face:'smile',ex:'must',mo:'base'},say:'야식 드신 손님은 저한테 오시면 됩니다'}];
export const tenOf=k=>TEN[Math.floor(hash('ten'+k)*TEN.length)];
export const isBldg=c=>!!c&&c.t==='buy';
export const priceB=(k,open)=>r100((open||LAW.base[String(k).split(/[:@#]/)[0]]||50000)*LAW.buy);
// 살 때: 맡겨 둔 보증금은 돌려받아서 그만큼 덜 냄
export const buyCost=(k,open,c)=>{const p=priceB(k,open),d=isRent(c)?c.dep:0;return{price:p,dep:d,sum:p-d}};
export const buyB=(k,open,c)=>({t:'buy',open,price:priceB(k,open),ten:LAW.ten,was:isRent(c)?c:null,m:0,last:0,seen:0,free:0,who:c&&c.who});
export const tenPay=(c,part=1)=>isBldg(c)?Math.floor(c.price*(c.ten||.005)*part/10)*10:0;
// 되팔기: 산 값의 90%. 사기 전 계약으로 돌아가고, 그때 보증금은 다시 맡김
export const sellB=c=>{const v=f100(c.price*LAW.back),d=c.was?c.was.dep:0;return{price:v,dep:d,sum:v-d,to:c.was||null}};
export const isRent=c=>!!c&&(c.t==='wol'||c.t==='jeon');
// 영업이익 p 에서 나가는 돈. part 는 몇 달치인지(방치는 8시간이 한 달). 공짜 달(free)이 있으면 월세부터 뺌
export function dues(c,p,part=1){if(!isRent(c)||!(p>0))return{rent:0,fee:0,used:0};const used=part>0?Math.min(c.free||0,part):0,k=part>0?1-used/part:1;return{rent:Math.floor(p*(c.r||0)*k/10)*10,fee:Math.floor(p*LAW.fee*(c.t==='jeon'?k:1)/10)*10,used}}
// 달이 지남
export function pass(c,part,used=0){if(!isRent(c))return c;c.m=Math.round((c.m+part)*1e4)/1e4;c.free=Math.max(0,Math.round(((c.free||0)-used)*1e4)/1e4);return c}
// 올려 달라고 할 수 있는 때인지: 계약하거나 올린 뒤 한 해가 지나야 함(법 제11조 제2항)
export const canRaise=c=>isRent(c)&&c.m-c.last>=LAW.year;
export const raised=(now,pct)=>now*(1+Math.min(LAW.cap,Math.max(0,pct)));
export const yearOf=c=>Math.floor(c.m/LAW.year)+1;
export const due=c=>isRent(c)&&Math.floor(c.m/LAW.year)>(c.seen||0);
// 건물주가 찾아옴. 같은 해에는 몇 번을 물어도 같은 말을 함(새로고침해도 안 바뀜)
export function visit(k,c){if(!due(c))return null;const L=LORD.find(l=>l.id===c.who)||lordOf(k),y=Math.floor(c.m/LAW.year),h=hash(k+'/'+y),ask=canRaise(c)&&h<L.ask&&(c.t==='jeon'?c.dep<(c.d0||c.dep)*LAW.top:c.r<(c.p0||c.r)*LAW.top),pct=ask?Math.min(LAW.cap*100,1+Math.floor(hash(k+'*'+y)*L.hi)):0;
  const low=Math.floor(pct*L.soft*10)/10,jeon=c.t==='jeon',now=jeon?c.dep:c.r,to=p=>jeon?f100(Math.min(raised(now,p/100),(c.d0||now)*LAW.top)):Math.floor(Math.min(raised(now,p/100),(c.p0||now)*LAW.top)*1e5)/1e5;
  return{k,y,L,ask:pct>0,pct,low,jeon,now,yes:to(pct),cut:to(low),renew:y%LAW.term===0}}
// 고르기: yes 받아들이기(고마워서 한 달 공짜), cut 깎아 달라고 하기(덜 오르거나 그대로). 둘 다 벌 없음
export function answer(k,c,a,money=0){const v=visit(k,c);if(!v)return null;c.seen=v.y;if(c.t==='jeon')c.d0=c.d0||c.dep;else c.p0=c.p0||c.r;let pay=0,p=0,gift=0;if(v.ask){p=a==='yes'?v.pct:v.low;let to=a==='yes'?v.yes:v.cut;if(v.jeon){pay=to-c.dep;if(pay>money){pay=0;to=c.dep;p=0}c.dep=to}else c.r=to;if(p>0)c.last=c.m;if(a==='yes'){c.free=1;gift=1}}
  return{pct:p,pay,gift,say:!v.ask?v.L.no:a==='yes'?v.L.ok:v.L.cut,v}}
// 월세를 전세로: 보증금 차이만 더 냄
export const toJeon=c=>c&&c.t==='wol'?Math.max(0,r100(c.open*LAW.plan.jeon[0])-c.dep):0;
export function doJeon(c){const d=toJeon(c);if(!c||c.t!=='wol')return 0;c.t='jeon';c.dep+=d;c.d0=c.dep;c.r=0;c.last=c.m;return d}
// 접기: 보증금 전액 + 다음 사장님이 주는 권리금. 건물주는 권리금을 막을 수 없음(법 제10조의4)
export const keyMoney=(c,day,net)=>!isRent(c)||day<LAW.keyDay?0:f100(Math.min(c.open*LAW.key,Math.max(0,net||0)*LAW.keyN));
export const leave=(c,day,net)=>{const key=keyMoney(c,day,net);return{dep:isRent(c)?c.dep:0,key,sum:(isRent(c)?c.dep:0)+key}};
