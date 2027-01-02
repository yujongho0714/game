// 방3: 가게 앞 대기 줄과 바깥 물건 규칙(화면과 분리). 숫자는 모두 WT 에 있음.
export const WT={
  base:4,cap:14,            // 아무것도 없을 때 서는 사람 수(가게 넓이마다 +1), 폰이 안 무거워지게 묶은 최대 수
  pat:45,patMax:240,        // 아무것도 없을 때 기다리는 초, 가장 오래 기다리는 초
  slow:1.5,                 // 느긋 난이도에서는 더 오래 기다림
  out:2.6,in:1.5,gap:.5,    // 떠나는 걸음, 들어가는 걸음, 다음 사람 부르기까지(초)
  out_:[12,3],tent_:[6,3],  // 바깥 자리 칸, 텐트 안 칸
  max:30,                   // 놓을 수 있는 물건 수
};
// [열쇠, 이름, 값, 더 서는 사람, 더 기다리는 초, 앉는 자리, 놓는 곳(o 바깥, i 텐트 안), 설명]
export const ITEMS=[
  ['chair','대기 의자',3000,1,6,1,'oi','한 명이 앉아서 기다려요'],
  ['bench','긴 의자',8000,2,10,2,'oi','두 명이 나란히 앉아요'],
  ['heat','온풍기',12000,1,18,0,'oi','따뜻해서 더 오래 기다려요'],
  ['tent','대기 텐트',60000,2,25,0,'t','들어가서 꾸밀 수 있어요'],
  ['taste','시식대',20000,2,20,0,'o','맛을 보면 더 기다리고 싶어져요'],
  ['sofa','푹신한 소파',18000,2,16,2,'i','텐트 안에 놓는 2인 소파'],
  ['table','차 마시는 탁자',6000,0,10,0,'oi','따뜻한 차를 마셔요'],
  ['lamp','바닥 조명',5000,0,6,0,'oi','앞이 환해져요'],
  ['book','만화책 책장',9000,1,14,0,'i','책 보느라 시간 가는 줄 몰라요'],
  ['wrap','담요 바구니',4000,0,7,0,'oi','무릎에 덮는 담요'],
  ['plant','화분',2000,0,3,0,'oi','보기 좋아요'],
];
export const IT=Object.fromEntries(ITEMS.map(q=>[q[0],{k:q[0],n:q[1],c:q[2],q:q[3],t:q[4],s:q[5],w:q[6],d:q[7]}]));
const AR={o:'g',i:'n'},DM={o:WT.out_,i:WT.tent_};
export const wt0=()=>({g:{},n:{},tn:0});
const W0=Object.freeze({g:{},n:{},tn:0}),wOf=s=>s.wt||W0;
export const areaOf=(s,a)=>wOf(s)[AR[a]]||{};
export const allOf=s=>{const w=wOf(s);return[...Object.values(w.g||{}),...(w.tn?Object.values(w.n||{}):[])]};
export const cntOf=(s,t)=>t==='tent'?(wOf(s).tn?1:0):allOf(s).filter(a=>a.t===t).length;
const sum=(s,f)=>allOf(s).reduce((n,a)=>n+(IT[a.t]?IT[a.t][f]:0),wOf(s).tn?IT.tent[f]:0);
// 지금 몇 명까지, 몇 초까지 기다리나
export const maxQ=s=>Math.min(WT.cap,WT.base+(s.lv||0)+sum(s,'q'));
export const patQ=(s,heat=0)=>Math.round(Math.min(WT.patMax,(WT.pat+sum(s,'t'))*(1+heat)*(s.slow&&!s.hard?WT.slow:1)));
export const line=s=>(s.q||[]).filter(q=>!q.l);
export const qN=s=>line(s).length;
// 앉는 자리 이름: o:x,y:번째
export function seats(s){const L=[];for(const a of['o','i']){if(a==='i'&&!wOf(s).tn)continue;const A=areaOf(s,a);for(const k of Object.keys(A).sort((p,q)=>parseInt(p)-parseInt(q)))for(let i=0;i<(IT[A[k].t]?.s||0);i++)L.push(a+':'+k+':'+i)}return L}
// 줄 끝에 섬. 꽉 찼으면 0(그냥 지나감)
export function qJoin(s,v){s.q=s.q||[];if(qN(s)>=maxQ(s))return 0;{const u=new Set([...s.q,...(s.cust||[])].map(q=>q.v%16));for(let i=0;i<16&&u.has(v%16);i++)v++} // 하루 얼굴 열여섯 가운데 지금 없는 얼굴로
  s.q.push({id:s.qn=(s.qn||0)+1,v,t:0,l:0});return 1}
// 한 걸음. c: {free:빈 창구 목록, come:들어오기, go:지금 부를 수 있나, end:마감했나, heat:난로}
export function qStep(s,dt,c){const Q=s.q||(s.q=[]);if(!Q.length)return;const P=patQ(s,c.heat);
  for(const q of Q){if(q.l){q.l+=dt;continue}q.t+=dt;if(c.end||q.t>P*(.85+.3*(q.v%97)/96))q.l=.001}       // 오래 기다리면 조용히 떠남(놓친 손님으로 안 셈)
  s.q=Q.filter(q=>q.l<(q.e?WT.in:WT.out));
  // 빈 의자가 있으면 줄 앞사람부터 앉음
  const u=new Set(s.q.map(q=>q.s).filter(Boolean)),F=seats(s).filter(k=>!u.has(k));if(F.length)for(const q of s.q)if(!q.s&&!q.l&&F.length)q.s=F.shift();
  s.qT=Math.max(0,(s.qT||0)-dt);if(c.end||!c.go||s.qT>0)return;const h=s.q.find(q=>!q.l);if(!h)return;const f=c.free();if(!f.length)return;c.come(f[h.v%f.length],h.v);h.e=1;h.l=.001;s.qT=WT.gap}
export const qReset=s=>{s.q=[];s.qT=0;if(s.wt)s.wt.h=null};
// 저장: 산 것이 없으면 아무것도 안 적음(옛 저장과 똑같음)
export const wtSave=s=>{const w=s.wt;if(!w||!(w.tn||Object.keys(w.g||{}).length))return{};const f=A=>Object.fromEntries(Object.entries(A||{}).map(([k,a])=>[k,{t:a.t,...(a.r?{r:a.r}:{})}]));return{wt:{g:f(w.g),n:f(w.n),tn:w.tn?1:0}}};
// ── 놓기·옮기기·되팔기(준비 시간). 든 물건은 원래 칸에 남아 있고 누가 들었는지만 적어서, 꺼져도 사라지지 않음
const inA=(a,k)=>{const[x,y]=String(k).split(',').map(Number);return DM[a]&&x>=0&&y>=0&&x<DM[a][0]&&y<DM[a][1]&&Number.isInteger(x)&&Number.isInteger(y)};
export const heldOf=(s,who)=>{const p=wOf(s).h&&wOf(s).h[who];if(!p)return null;const a=areaOf(s,p[0])[p.slice(2)];return a?{a:p[0],k:p.slice(2),o:a}:null};
const heldBy=(s,a,k)=>Object.entries(wOf(s).h||{}).find(([,p])=>p===a+':'+k)?.[0];
const spot=(s,a,k)=>{const A=areaOf(s,a),[W,H]=DM[a];if(inA(a,k)&&!A[k])return k;const[x0,y0]=inA(a,k)?k.split(',').map(Number):[W>>1,1];let b=null,bd=99;for(let x=0;x<W;x++)for(let y=0;y<H;y++){const q=x+','+y,d=Math.hypot(x-x0,y-y0);if(!A[q]&&d<bd){bd=d;b=q}}return b};
export function wtDo(s,o,who,emit){if(s.wt&&s.wt.h)for(const i in s.wt.h)if(!s.players[i]||(o.d==='off'&&i===who))delete s.wt.h[i];if(s.phase!=='prep'||o.d==='off')return;const E=(e,x={})=>emit(s,'wt',{id:who,e,...x}),no=m=>emit(s,'msg',{m,id:who}),w=s.wt=s.wt||wt0();w.h=w.h||{};const a=o.a==='i'?'i':'o',A=w[AR[a]]=w[AR[a]]||{},k=String(o.p||'');
  if(a==='i'&&!w.tn)return;const H=heldOf(s,who);if(!H)delete w.h[who];
  if(o.d==='buy'){const g=IT[o.t];if(!g||H)return;if(s.money<g.c)return no('가게 돈이 모자람');
    if(g.k==='tent'){if(w.tn)return;w.tn=1;w.n=w.n||{};s.money-=g.c;s.ready={};return E('tent')}
    if(!g.w.includes(a))return no(a==='o'?'텐트 안에 놓는 가구예요':'텐트 밖에 놓는 물건이에요');if(allOf(s).length>=WT.max)return no('더 놓을 자리가 없음');
    const p=spot(s,a,k);if(!p)return no('더 놓을 자리가 없음');s.money-=g.c;s.ready={};A[p]={t:g.k};w.h[who]=a+':'+p;return E('buy',{t:g.k})}
  if(o.d==='tap'){if(!inA(a,k))return;const q=A[k];
    if(!H){if(!q||heldBy(s,a,k))return;w.h[who]=a+':'+k;return E('lift')}
    if(H.a!==a)return;if(H.k===k){delete w.h[who];return E('put')}if(q&&heldBy(s,a,k))return;
    if(q)A[H.k]=q;else delete A[H.k];A[k]=H.o;delete w.h[who];return E('put')}
  if(o.d==='rot'){const q=H?H.o:!heldBy(s,a,k)&&A[k];if(!q)return;q.r=((q.r||0)+1)%4;return E('rot')}
  if(o.d==='sell'){const g=H||(A[k]&&!heldBy(s,a,k)?{a,k,o:A[k]}:null);if(!g)return;const v=IT[g.o.t]?.c||0;delete w[AR[g.a]][g.k];if(H)delete w.h[who];s.money+=v;s.ready={};return E('sell',{v})}
  if(o.d==='tsell'){if(!w.tn)return;if(Object.keys(w.n||{}).length)return no('텐트 안 가구를 먼저 되팔기');w.tn=0;s.money+=IT.tent.c;s.ready={};return E('sell',{v:IT.tent.c})}}
