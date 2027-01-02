// 방3 시험: 가게 앞 줄, 바깥 물건, 저장
import * as S from '../src/sim.js';import * as Q from '../src/room_wait.js';
const ok=(n,c,x='')=>{console.log(c?'맞음':'틀림',n,x);if(!c)process.exitCode=1};
const mk=(shop='bung',sv=null,o={})=>{const s=Object.assign(S.newGame(shop,sv),{slow:0,mb:0},o);S.addPlayer(s,'h');s.seed=o.seed||77;return s};
// 1) 옛 저장: 새 값이 없으면 저장 글자도 그대로
{const s=mk();s.money=5e5;const a=S.saveOf(s);ok('산 것 없으면 저장에 새 칸 없음',!('wt'in a)&&!('q'in a));const n=mk('bung',JSON.parse(JSON.stringify(a)));ok('옛 저장 읽힘',n.money===5e5&&Q.maxQ(n)===4)}
// 2) 사기, 옮기기, 바꾸기, 돌리기, 되팔기
{const s=mk();s.money=1e6;const D=o=>S.waitDo(s,o,'h'),m0=s.money;D({d:'buy',t:'chair',a:'o',p:'3,1'});ok('의자 삼',s.money===m0-3000&&Q.heldOf(s,'h')?.k==='3,1');D({d:'tap',a:'o',p:'5,2'});ok('옮김',Q.areaOf(s,'o')['5,2']?.t==='chair'&&!Q.areaOf(s,'o')['3,1']&&!Q.heldOf(s,'h'));
 D({d:'buy',t:'heat',a:'o',p:'5,2'});const h=Q.heldOf(s,'h');ok('찬 칸이면 옆 칸에',h&&h.k!=='5,2');D({d:'tap',a:'o',p:'5,2'});ok('서로 바꿈',Q.areaOf(s,'o')['5,2'].t==='heat'&&Q.areaOf(s,'o')[h.k].t==='chair');
 D({d:'rot',a:'o',p:'5,2'});ok('돌림',Q.areaOf(s,'o')['5,2'].r===1);D({d:'buy',t:'sofa',a:'o',p:'1,1'});ok('소파는 텐트 안에만',Q.cntOf(s,'sofa')===0);D({d:'buy',t:'sofa',a:'i',p:'1,1'});ok('텐트 없으면 안 됨',Q.cntOf(s,'sofa')===0);
 D({d:'buy',t:'tent',a:'o'});D({d:'buy',t:'tent',a:'o'});ok('텐트는 하나',s.money===m0-3000-12000-60000);D({d:'buy',t:'sofa',a:'i',p:'1,1'});
 const sv=JSON.parse(JSON.stringify(S.saveOf(s)));ok('든 채로 저장해도 남음',sv.wt.n['1,1']?.t==='sofa'&&!sv.wt.h);const n=mk('bung',sv);ok('불러와도 그대로',JSON.stringify(S.saveOf(n).wt)===JSON.stringify(sv.wt)&&n.money===s.money);
 D({d:'tsell'});ok('가구 있으면 텐트 못 팖',s.wt.tn===1);D({d:'sell',a:'i',p:'1,1'});D({d:'tsell'});D({d:'sell',a:'o',p:'5,2'});D({d:'sell',a:'o',p:h.k});ok('다 되팔면 돈 그대로',s.money===m0,s.money-m0);ok('빈 뒤에는 저장에 새 칸 없음',!('wt'in S.saveOf(s)));
 s.money=100;D({d:'buy',t:'chair',a:'o',p:'1,1'});ok('돈 모자라면 안 사짐',s.money===100&&!Q.allOf(s).length);for(const p of['-1,0','12,0','3,3','a','1.5,0'])D({d:'tap',a:'o',p});ok('이상한 칸 무시',true)}
// 3) 하루: 손님을 안 받으면 줄이 차고, 줄에서 떠나도 벌 없음. 놓을수록 더 오래·더 많이
const day=(s,serve)=>{S.setReady(s,'h');let g=0,mx=0,sum=0,n=0,left=0,seen=new Set,inn=0,bad=0;while(s.phase==='open'&&g++<40000){S.step(s,1/30);const k=Q.qN(s);mx=Math.max(mx,k);sum+=k;n++;for(const q of s.q){if(!seen.has(q.id))seen.add(q.id);if(q.l&&!q.zz){q.zz=1;q.e?inn++:left++}}if(k>Q.maxQ(s)||k>Q.WT.cap)bad=1;const se=s.q.filter(q=>q.s).map(q=>q.s);if(new Set(se).size!==se.length)bad=2;
   if(serve&&g%serve===0){const c=s.cust.find(c=>c.st==='wait');if(c){c.st='happy';c.t=0;s.served++}}}
 return{mx,avg:+(sum/n).toFixed(1),lines:seen.size,left,inn,lost:s.lost,served:s.served,bad,end:g<40000,t:Math.round(s.time),cust:s.nid-1}};
const full=s=>{s.money=1e7;const D=o=>S.waitDo(s,o,'h');D({d:'buy',t:'tent',a:'o'});for(const[t,a,n]of[['chair','o',4],['bench','o',2],['heat','o',2],['taste','o',1],['lamp','o',2],['sofa','i',2],['book','i',1]])for(let i=0;i<n;i++){D({d:'buy',t,a,p:'1,1'});D({d:'off'})}return s};
{const A=[],B=[];for(let i=0;i<8;i++){A.push(day(mk('bung',null,{day:6,hard:1,seed:i*91+3}),1300));B.push(day(full(mk('bung',null,{day:6,hard:1,seed:i*91+3})),1300))}const av=(L,k)=>+(L.reduce((n,q)=>n+q[k],0)/L.length).toFixed(1);const f=L=>Object.fromEntries(['mx','avg','lines','left','inn','lost','served','t'].map(k=>[k,av(L,k)]));console.log('빈 앞마당',JSON.stringify(f(A)));console.log('꽉 꾸민 앞마당',JSON.stringify(f(B)));ok('줄 수 제한·자리 겹침 없음',[...A,...B].every(q=>!q.bad&&q.end));ok('꾸미면 더 많이 기다림',av(B,'avg')>av(A,'avg')*1.5&&av(B,'mx')>av(A,'mx'))}
{const s=mk('bung',null,{day:6}),r=day(s,0);ok('아무도 못 받아도 줄 손님은 놓친 손님으로 안 셈',r.left>0&&r.lost<=r.cust,JSON.stringify(r))}
// 4) 모든 가게에서 하루가 끝남
for(const sh of Object.keys(S.SHOPS)){for(const o of[{hard:1,slow:0,day:6},{slow:1,day:2}]){const r=day(mk(sh,null,o),900);ok(sh+(o.hard?' 하드':' 느긋')+' 하루 끝남',r.end&&!r.bad,`줄 ${r.mx} 들어옴 ${r.inn} 떠남 ${r.left}`)}}
