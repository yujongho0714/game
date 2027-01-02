// 불쇼 규칙(화면 없음). 토치를 사면 내 손으로 음식을 낼 때 가끔 불쇼 기회가 생김. 한 번 누르면 끝, 놓쳐도 손해 없음
export const SHOW={up:[12000,30000,60000],  // 토치 값(1~3단계)
  p:[0,.25,.32,.4],                         // 음식을 낼 때 기회가 생길 확률
  gap:9,                                    // 다음 기회까지 쉬는 초
  life:5,crit:9,                            // 기다려 주는 초(보통 손님, 평론가)
  near:1.9,                                 // 손님 자리에서 이만큼 안이면 잡기 단추가 불쇼가 됨
  part:.2,min:300,cap:2500,                 // 팁: 음식값의 20%, 가장 적게·가장 많이(가게 배수 곱함)
  cheer:.08,                                // 구경한 손님들의 참을성이 차는 만큼
  score:.1,                                 // 평론가 점수에 더하는 값
  auto:.7};                                 // 자동 플레이는 이만큼 뒤에 저절로
export const TCH=['불쇼 토치','가끔 불쇼를 하고 팁을 더 받음','torch'];
export const shLv=s=>Math.min(3,(s.up||{}).tch||0);
const hum=id=>id==='h'||id==='g';
// 음식을 낸 뒤: 기회가 생기나
export function after(s,id,c,v,x,y,rf,payX){if(!shLv(s)||!hum(id)||s.shw||c.sp==='rider'||c.sp==='critic'||s.time<(s.shN||0))return;if(rf(s)<SHOW.p[shLv(s)])open(s,id,c,v,x,y,payX)}
const open=(s,id,c,v,x,y,payX,o)=>{s.shw={id,c:c.id,x,y,t:0,at:s.time,v:Math.round(Math.max(SHOW.min*payX,Math.min(SHOW.cap*payX,v*SHOW.part))/100)*100,...o}};
// 평론가에게 낼 때: 불쇼를 본 뒤에 평가함. 토치가 없거나 로봇·알바가 내면 예전과 똑같음
export function forCritic(s,id,c,h,r,x,y,v,payX){if(!shLv(s)||!hum(id)||s.shw)return false;open(s,id,c,v,x,y,payX,{cr:{r,h:{gd:h.gd||0,fm:h.fm?1:0}}});return true}
let CR=null;export const showInit=f=>{CR=f}; // f(s,c,h,r,x,y,더하는 점수)
const judge=(s,w,add)=>{if(w.cr&&CR)CR(s,(s.cust||[]).find(c=>c.id===w.c)||{id:w.c,v:0},w.cr.h,w.cr.r,w.x,w.y,add)};
export const near=(s,p,id)=>!!(s.shw&&s.phase==='open'&&p&&hum(id)&&Math.hypot(p.x-s.shw.x,p.y-s.shw.y)<SHOW.near+.5);
// 불쇼 하기. 어디서 눌러도 됨(단추), 잡기 단추로는 손님 곁에서
export function go(s,id,emit){const w=s.shw;if(!w||s.phase!=='open'||!hum(id))return false;s.shw=null;s.shN=s.time+SHOW.gap;s.rev+=w.v;s.tips+=w.v;s.shC=(s.shC||0)+1;for(const c of s.cust)if(c.st==='wait')c.p=Math.min(c.pm,c.p+c.pm*SHOW.cheer);emit(s,'fshow',{x:w.x,y:w.y,id,v:w.v,c:w.c,cr:w.cr?1:0,lv:shLv(s)});judge(s,w,SHOW.score);return true}
export function step(s,dt,emit){if(s.shN>s.time+SHOW.gap+1)s.shN=0;
  if(shLv(s))for(const c of s.cust)if(c.sp==='critic'&&c.st==='wait'&&!c.rq){c.rq=1;emit(s,'shreq',{c:c.id})}
  const w=s.shw;if(!w)return;if(s.time<w.at){s.shw=null;return}w.t+=dt;const c=s.cust.find(c=>c.id===w.c);if(c&&c.st==='happy')c.t=Math.min(c.t,.6);
  const p=s.players[w.id];if(p&&p.auto&&w.t>SHOW.auto)return go(s,w.id,emit);
  if(w.t>(w.cr?SHOW.crit:SHOW.life)){s.shw=null;s.shN=s.time+SHOW.gap;judge(s,w,0)}}
