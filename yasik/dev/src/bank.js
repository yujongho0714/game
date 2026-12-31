// 골목은행: 신용 등급에 따라 한도와 이자가 다름. 못 벌어도 빚이 늘지 않음(이자는 번 돈에서만 나가고 쌓이지 않음)
export const GR=[{n:5,lim:30000,r:.01},{n:4,lim:80000,r:.009},{n:3,lim:180000,r:.008},{n:2,lim:400000,r:.006},{n:1,lim:800000,r:.005}];
export const TERM=10,CAP=.3;const r100=v=>Math.round(v/100)*100;
export const B0=()=>({left:0,p0:0,r:0,paid:0,log:[]});
export const pts=s=>Math.min(4,Math.floor((((s.rec||{}).day||1)-1)/4))+(s.lv||0)+Math.min(4,(s.bank||{}).good||0);
// 실제로 빌릴 수 있는 돈: 신용 한도와 최근 5일 평균 매출의 4배 중 작은 것(처음에도 3만 원은 됨)
export const avg=s=>{const l=s.rv||[];return l.length?l.reduce((a,b)=>a+b,0)/l.length:0};
export const maxLoan=s=>Math.min(grade(s).lim,Math.max(30000,Math.floor(avg(s)*4/1000)*1000));
// 지금처럼 벌면 며칠 뒤에 다 갚는지
export const daysLeft=(s,left,p0,r)=>{const cap=Math.max(1000,(avg(s)||15000)*CAP),b={left,p0,r};let n=0;while(b.left>0&&n<99){const[i,p]=split(b,cap);b.left-=p;n++}return n};
export const grade=s=>GR[Math.min(4,Math.floor(pts(s)/2))];
export const nextUp=s=>{const p=pts(s);return p>=8?0:2-p%2};
// 이자는 갚는 돈의 20%까지만: 적게 벌어도 원금이 꼭 줄어듦
function split(b,cap){const q=dayDue(b);cap=Math.floor(cap/100)*100;const i=Math.min(q.i,Math.floor(cap*.2/100)*100);return[i,Math.min(q.p,cap-i)]}
export const dayDue=b=>b&&b.left?{i:r100(b.left*b.r),p:Math.min(b.left,r100(b.p0/TERM))}:{i:0,p:0};
const log=(s,t,v)=>{const b=s.bank;b.log.push({d:s.day,t,v,b:b.left});if(b.log.length>30)b.log.shift()};
export function loan(s,v){const b=s.bank=s.bank||B0(),g=grade(s);v=Math.floor(v/1000)*1000;if(s.phase!=='prep'||b.left||!(v>=1000)||v>maxLoan(s))return 0;Object.assign(b,{left:v,p0:v,r:g.r,d:0});s.money+=v;s.ready={};log(s,'대출',v);return v}
export function repay(s,v){const b=s.bank;if(s.phase!=='prep'||!b||!b.left)return 0;v=Math.min(b.left,Math.floor(v)||0,s.money);if(v<=0)return 0;s.money-=v;b.left-=v;s.ready={};log(s,'미리 갚기',-v);if(!b.left)done(s);return v}
function done(s){const b=s.bank;b.paid++;if((b.d||0)>=3)b.good=(b.good||0)+1;b.p0=0;b.ok=s.day;log(s,'완납',0)}
// 하루 끝: 번 돈의 30%까지만 가져감. 이자 먼저, 남으면 원금
export function bankDay(s,rev,room=rev){const b=s.bank;s.rv=[...(s.rv||[]),rev].slice(-5);if(!b||!b.left)return 0;b.d=(b.d||0)+1;const[i,p]=split(b,Math.max(0,Math.min(rev*CAP,room)));b.left-=p;if(i)log(s,'이자',-i);if(p)log(s,'갚음',-p);if(!b.left)done(s);return i+p}
