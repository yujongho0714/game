// 자동 가게: 손 안 대고 하루가 되는지 시험하고, 인정되면 안 보는 동안에도 돈을 벎. 모두 순수 함수(시각은 밖에서 받은 서버 시각)
import{dues,pass,LAW,canRaise,tenPay}from'./room_law.js';
export const AUTO={cap:8,rate:.125,    // 한 번에 8시간까지, 한 시간에 시험 영업 순수익의 12.5%
  min:8,part:.6,                       // 합격: 손님 8명 넘게, 온다고 본 손님의 60% 넘게
  popSec:300,popMin:100};              // 5분 넘게 비웠고 100원 넘게 벌었을 때만 창을 띄움
const H=36e5,f10=v=>Math.floor(v/10)*10;
// 기계와 알바 세기(저장 또는 지금 가게). 이걸로 나중에 뭐가 빠졌는지 봄
const SKIP=/^(counter|serve|tray|bin|bag|oilc|pc|cartp|lwash|ldry|plates|sink|batter|bean|custard|sweet|pz)$|^(deco|ig_)/;
export function gear(s){const o={};const add=a=>{if(!a||!a.t||SKIP.test(a.t))return;o[a.t]=(o[a.t]||0)+1;if(a.fx)o.flipper=(o.flipper||0)+1};for(const a of Object.values(s.tiles||{}))add(a);for(const a of s.lifts||[])add(a);for(const p of Object.values(s.players||{}))add(p.lift);const w=(s.staff||[]).filter(w=>w.on).length;if(w)o.alba=w;return o}
export const missing=(a,s)=>{const g=gear(s||{});return Object.keys((a&&a.need)||{}).filter(t=>(g[t]||0)<a.need[t])};
export const isAuto=(a,s)=>!!a&&a.net>0&&!missing(a,s).length;
// 시험 영업 하루의 점수. r:{served,rev,wage,est}
export function judge(r){const net=Math.max(0,f10(r.rev-r.wage)),want=Math.max(AUTO.min,Math.ceil((r.est||0)*AUTO.part));let why='';if(!r.served)why='none';else if(r.served<want)why='few';else if(net<1000)why='poor';return{ok:!why,why,net,want,served:r.served}}
// 하루 알바비: 쉬는 날 몫(주휴수당)을 고르게 나눠 넣고, 가게와 같이 번 돈의 40%까지만
export const wageDay=(hours,rev,C)=>Math.min(Math.round(hours.reduce((n,h)=>n+h*C.hrs,0)*(1+1/C.week)),Math.floor(rev*C.cap/100)*100);
/* 안 보는 동안 번 돈
   shops: [{id, net 시험 영업 순수익, on 인정됨, live 지금 직접 장사 중, since 이 가게가 쉬기 시작한 때, c 계약}]
   from: 지난번 정산한 서버 시각, to: 지금 서버 시각
   돌려줌: {tx 거래번호, from, to, ms, rows:[{id,h,gross,rent,fee,net,part,used}], sum}
   거래번호는 from 만으로 만듦: 폰 두 대가 같은 때부터 정산하면 번호가 같아서 한 번만 들어감 */
export function offline(shops,from,to){const ok=Number.isFinite(from)&&Number.isFinite(to)&&from>0&&to>from,rows=[];
  if(ok)for(const s of shops){const run=s.on&&s.net>0,own=tenPay(s.c)>0;if(s.live||!run&&!own)continue;const st=Math.max(from,s.since||0),h=Math.min(AUTO.cap,Math.max(0,(to-st)/H)),gross=run?f10(s.net*AUTO.rate*h):0,part=h/AUTO.cap,ten=tenPay(s.c,part);if(!gross&&!ten)continue;const d=dues(s.c,gross,part);rows.push({id:s.id,h,gross,rent:d.rent,fee:d.fee,ten,net:gross+ten-d.rent-d.fee,part,used:d.used})}
  return{tx:'off_'+Math.floor(from||0).toString(36),from,to,ms:ok?to-from:0,rows,sum:rows.reduce((n,r)=>n+r.net,0)}}
// ── 저장(alley.rm) 다루기. 옛 저장에는 없고, 없으면 지금까지와 똑같이 돎
export const rmOf=a=>a.rm=a.rm||{v:1,at:0,sh:{},tx:[]};
export const rec=(a,k)=>{const r=rmOf(a);return r.sh[k]=r.sh[k]||{}};
export const ctOf=(a,k)=>((a.rm||{}).sh||{})[k]?.c||{t:'own'};
export const shut=a=>Object.keys((a.rm||{}).sh||{}).filter(k=>a.rm.sh[k].shut);
export const listOf=(a,live,now,cut)=>Object.keys(a.rm?.sh||{}).filter(k=>a.open.includes(k)).map(k=>{const q=a.rm.sh[k],s=now&&now[k]||a.shops[k];return{id:k,net:((q.a||{}).net||0)*(cut?cut(k):1),on:isAuto(q.a,s),live:k===live,since:q.since||0,c:q.c}});
// 정산: 같은 거래번호는 두 번 안 들어감. 시각은 늘 지금으로
export function settle(a,to,live,cut){const r=rmOf(a);if(!(to>0))return null;const z=offline(listOf(a,live,null,cut),r.at,to);r.at=to;if(live)rec(a,live).since=to;if(!z.rows.length||r.tx.includes(z.tx))return null;r.tx=[...r.tx,z.tx].slice(-60);a.money+=z.sum;a.tx=a.tx||{};a.tx[z.tx]=[z.sum,to,0]; // 방1 정산 장부에도 적음(두 폰이 갈라져도 한 번만 들어감)
  for(const q of z.rows){const c=r.sh[q.id].c;if(c)pass(c,q.part,q.used)}return z}
export{LAW,canRaise};
