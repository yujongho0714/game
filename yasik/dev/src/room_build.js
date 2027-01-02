import {BPLAN} from './room_homebig.js';
// 내 집 공사 규칙(화면 없음): 바닥재, 벽지, 벽과 문, 견적, 길 검사, 추천 구조, 기본 욕실
// 숫자는 맨 위 표에만. 저장 칸: tl 칸마다 바닥, wa 칸 경계 벽, wp 벽 면마다 벽지, bs 기본 가구 받음. 없으면 옛날과 똑같음
import {FU,HM,dim,fits,solidSet,homeOf,roomOf} from './room_home.js';
// [이름, 색, 색2, 점수 값(옛날 집 전체 값), 한 칸 값]  0~5 는 옛 저장이 쓰는 번호라 순서를 바꾸지 않는다
export const FLOOR=[['나무','#b9803f','#a8703a',0,500],['밝은 나무','#dcb27a','#cfa268',5e4,1000],['체크 타일','#f5ead2','#9fcbb9',8e4,1600],['대리석','#eeeae4','#d6d0c8',4e5,8000],['까만 타일','#3b3f4c','#2d303b',2e5,4000],['다다미','#c9c58a','#b6b176',1e5,2000],
  ['짙은 나무','#7a4a2c','#693d24',1e5,2000],['초록 타일','#8fbfa2','#79ab8e',9e4,1800],['흙 타일','#c8744f','#b56543',9e4,1800],['꽃무늬 타일','#f4ecdc','#4f86b0',2e5,4000],['폭신 카펫','#d98a94','#cf7c87',15e4,3000],['욕실 타일','#dcebf0','#b4d2dd',1e5,2000],['마당 돌','#cfc8ba','#b9b1a1',1e5,2000]];
export const WALL=[['크림','#f6e7c8','#e3c996',0,500],['하늘','#cfe2ea','#9dc0d0',5e4,1200],['새싹','#d6e6c4','#a3c389',5e4,1200],['복숭아','#f8d6c8','#e6a793',5e4,1200],['밤하늘','#3a4470','#2a3156',2e5,5000],['벽돌','#b8604a','#96452f',3e5,7000],
  ['줄무늬','#fbf1dc','#e9a78f',8e4,2000],['꽃무늬','#fdf0ea','#e88a9a',1e5,2500],['하얀 타일','#f7fbfc','#c3d3d8',1e5,2500],['민트 타일','#a9dccb','#eafaf4',12e4,3000],['나무 판','#c08a52','#a87340',2e5,5000],['물방울','#dfeaf6','#7fa8d4',8e4,2000]];
// 벽 종류: 열쇠 [이름, 값, 지나갈 수 있나, 별 점수]
export const KINDS={w:['벽',2e4,0,.3],d:['문',5e4,1,.5],a:['뚫린 문',3e4,1,.4],g:['유리 미닫이',12e4,1,1],l:['낮은 벽',1e4,0,.2]};
export const COST={del:5e3,lab:3e4,cell:300,wall:4e3}; // 철거 한 개, 인부 셋 오는 값, 칸이나 면 하나, 벽 하나
export const inW=h=>h.y||h.w;
export const gapOf=h=>[Math.floor(h.h/2)-1,Math.floor(h.h/2)]; // 마당으로 나가는 자리
export const eKey=(x0,y0,x1,y1)=>y0===y1?`v,${Math.max(x0,x1)},${y0}`:`h,${x0},${Math.max(y0,y1)}`;
export const cellsOf=e=>{const[o,x,y]=e.split(','),X=+x,Y=+y;return o==='v'?[[X-1,Y],[X,Y]]:[[X,Y-1],[X,Y]]};
// 안쪽 경계인가(벽을 세울 수 있는 자리)
export const inner=(h,e)=>{const[o,x,y]=e.split(','),X=+x,Y=+y;return o==='v'?X>0&&X<h.w&&Y>=0&&Y<h.h:Y>0&&Y<h.h&&X>=0&&X<h.w};
// 옆 칸으로 못 가나. 마당 경계는 벽을 따로 안 세웠으면 옛날처럼 가운데 두 칸만 열림
export function shutE(h,wa,x0,y0,x1,y1){const t=wa&&wa[eKey(x0,y0,x1,y1)];if(t&&KINDS[t])return!KINDS[t][2];return!!h.y&&(x0<h.y)!==(x1<h.y)&&!gapOf(h).includes(y0)}
// 두 칸 사이에 벽이나 문이 없이 바로 닿나(가까운 칸끼리만)
const anyE=(h,wa,x0,y0,x1,y1)=>!!(wa&&wa[eKey(x0,y0,x1,y1)])||!!h.y&&(x0<h.y)!==(x1<h.y)&&!gapOf(h).includes(y0);
export function clearTo(h,R,ax,ay,bx,by){if(!R.wa)return true;const go=f=>{let x=ax,y=ay;for(const k of f)if(k){while(x!==bx){const n=x+Math.sign(bx-x);if(anyE(h,R.wa,x,y,n,y))return false;x=n}}else while(y!==by){const n=y+Math.sign(by-y);if(anyE(h,R.wa,x,y,x,n))return false;y=n}return true};return go([1,0])||go([0,1])}
// 가구가 벽에 걸리나
export function cutBy(h,R,i){if(!R.wa)return false;const[w,d]=dim(i);for(let x=0;x<w;x++)for(let y=0;y<d;y++){const X=i.x+x,Y=i.y+y;if(x+1<w&&R.wa[`v,${X+1},${Y}`]||y+1<d&&R.wa[`h,${X},${Y+1}`])return true}return false}
// ── 지금 보이는 바닥과 벽지
export const flAt=(h,R,x,y)=>R.tl?.[x+','+y]??(x<inW(h)?R.fl||0:-1);
export const wpAt=(R,f)=>R.wp?.[f]??(R.wl||0);
// 벽지를 바를 수 있는 면 모두
export function faces(h,R){const L=[],W=inW(h);for(let x=0;x<W;x++)L.push(`h,${x},0,1`);for(let y=0;y<h.h;y++){L.push(`v,0,${y},1`);if(!h.y)L.push(`v,${W},${y},0`)}for(const e in R.wa||{})if(R.wa[e]!=='g')L.push(e+',0',e+',1');return L}
export const faceCell=f=>cellsOf(f.slice(0,-2))[+f.slice(-1)];
// ── 방 나누기: 벽, 문, 유리로 둘러싸인 칸 묶음(낮은 벽은 안 나눔)
export function rooms(h,R){const id={},L=[];for(let x=0;x<h.w;x++)for(let y=0;y<h.h;y++){if(id[x+','+y]!=null)continue;const n=L.length,q=[[x,y]];id[x+','+y]=n;for(let i=0;i<q.length;i++){const[a,b]=q[i];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+u,Y=b+v,k=X+','+Y;if(X<0||Y<0||X>=h.w||Y>=h.h||id[k]!=null)continue;const t=R.wa?.[eKey(a,b,X,Y)];if(t&&t!=='l'||h.y&&(a<h.y)!==(X<h.y))continue;id[k]=n;q.push([X,Y])}}L.push(q)}return{id,L}}
// ── 현관에서 걸어갈 수 있는 칸
export function reach(h,R){const S=solidSet(R),q=[h.s0||[0,h.h-1]],s=new Set([q[0]+'']);for(let i=0;i<q.length;i++){const[a,b]=q[i];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+u,Y=b+v,k=X+','+Y;if(X<0||Y<0||X>=h.w||Y>=h.h||s.has(k)||S.has(k)||shutE(h,R.wa,a,b,X,Y))continue;s.add(k);q.push([X,Y])}}return{s,S}}
// 못 들어가는 방 목록(빈칸이 하나도 없는 방은 셈하지 않음)
export function blocked(h,R){const{s,S}=reach(h,R);return rooms(h,R).L.filter(L=>L.some(c=>!S.has(c+''))&&!L.some(c=>s.has(c+'')&&!S.has(c+'')))}
// 막힌 방에 문을 하나씩 내 줌
export function autoDoor(h,R){let n=0;for(let t=0;t<30;t++){const B=blocked(h,R);if(!B.length)return n;const{s,S}=reach(h,R),C=[];for(const L of B)for(const[x,y]of L){if(S.has(x+','+y))continue;for(const[u,v]of[[0,1],[1,0],[-1,0],[0,-1]]){const X=x+u,Y=y+v,e=eKey(x,y,X,Y);if(!inner(h,e)||!s.has(X+','+Y)||S.has(X+','+Y))continue;C.push(e)}}if(!C.length)return n?-n:0;(R.wa||(R.wa={}))[C[Math.floor(C.length/2)]]='d';n++}return n}
// ── 고치는 중인 것(밑그림)
const KS=['tl','wa','wp'];
export const draftOf=R=>({fl:R.fl||0,wl:R.wl||0,tl:{...R.tl},wa:{...R.wa},wp:{...R.wp}});
export const snap=D=>JSON.stringify(D);
// 집 바탕과 같은 것, 없어진 벽의 벽지는 지움
export function tidy(h,D){for(const k in D.tl){const[x]=k.split(',');if(+x<inW(h)&&D.tl[k]===D.fl)delete D.tl[k]}const F=new Set(faces(h,D));for(const k in D.wp)if(!F.has(k)||D.wp[k]===D.wl)delete D.wp[k];return D}
export function setFloor(h,D,cells,n){for(const[x,y]of cells){if(x<0||y<0||x>=h.w||y>=h.h)continue;if(n==null)delete D.tl[x+','+y];else D.tl[x+','+y]=n}return tidy(h,D)}
export function setPaper(h,D,F,n){const ok=new Set(faces(h,D));for(const f of F){if(!ok.has(f))continue;if(n==null)delete D.wp[f];else D.wp[f]=n}return tidy(h,D)}
export function setWall(h,D,E,t){let n=0;for(const e of E){if(!inner(h,e))continue;if(t==null){if(D.wa[e]){delete D.wa[e];n++}}else if(D.wa[e]!==t){D.wa[e]=t;n++}}tidy(h,D);return n}
export const baseFloor=(h,D,n)=>{D.fl=n??0;for(const k in D.tl)if(+k.split(',')[0]<inW(h))delete D.tl[k];return D};
export const basePaper=(D,n)=>{D.wl=n??0;D.wp={};return D};
export const boxCells=(a,b)=>{const L=[];for(let x=Math.min(a[0],b[0]);x<=Math.max(a[0],b[0]);x++)for(let y=Math.min(a[1],b[1]);y<=Math.max(a[1],b[1]);y++)L.push([x,y]);return L};
// 네모 둘레의 경계(바깥벽과 겹치는 쪽은 뺌)
export function ring(h,a,b){const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0])+1,y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1])+1,L=[];for(let x=x0;x<x1;x++)L.push(`h,${x},${y0}`,`h,${x},${y1}`);for(let y=y0;y<y1;y++)L.push(`v,${x0},${y}`,`v,${x1},${y}`);return L.filter(e=>inner(h,e))}
// 모서리 점 두 개를 잇는 곧은 줄
export function line(h,a,b){const L=[];if(Math.abs(a[0]-b[0])>=Math.abs(a[1]-b[1]))for(let x=Math.min(a[0],b[0]);x<Math.max(a[0],b[0]);x++)L.push(`h,${x},${a[1]}`);else for(let y=Math.min(a[1],b[1]);y<Math.max(a[1],b[1]);y++)L.push(`v,${a[0]},${y}`);return L.filter(e=>inner(h,e))}
// ── 달라진 것만 찾기. A 지금, B 밑그림
export function diff(h,A,B){const f=[],p=[],w=[],FA=new Set(faces(h,A));for(let y=0;y<h.h;y++)for(let x=0;x<h.w;x++){const n=flAt(h,B,x,y);if(n!==flAt(h,A,x,y))f.push({k:'f',x,y,v:n})}
  for(const e of new Set([...Object.keys(A.wa||{}),...Object.keys(B.wa||{})]))if((A.wa||{})[e]!==(B.wa||{})[e])w.push({k:'w',e,v:(B.wa||{})[e]||null});
  for(const q of faces(h,B)){const n=wpAt(B,q);if(n!==(FA.has(q)?wpAt(A,q):B.wl||0))p.push({k:'p',f:q,v:n})}return{f,p,w}}
export function estimate(h,A,B){const d=diff(h,A,B),s=(L,g)=>L.reduce((a,q)=>a+g(q),0),f=s(d.f,q=>q.v<0?0:(FLOOR[q.v]||FLOOR[0])[4]),p=s(d.p,q=>(WALL[q.v]||WALL[0])[4]),w=s(d.w,q=>q.v?KINDS[q.v][1]:COST.del),n=d.f.length+d.p.length+d.w.length,lab=n?COST.lab+(d.f.length+d.p.length)*COST.cell+d.w.length*COST.wall:0;return{d,n,f,p,w,lab,sum:f+p+w+lab}}
// ── 벽이나 새 문 앞에 걸린 가구를 가까운 빈자리로. 자리가 없으면 bad 에 이름
export function settle(h,R,D){const wa=D.wa,av=new Set;for(const e in wa)if(KINDS[wa[e]][2]&&(R.wa||{})[e]!==wa[e])for(const c of cellsOf(e))av.add(c+'');const it=R.it.map(i=>({...i})),Q={...R,wa,it},on=i=>{if(FU[i.t].o==='r')return false;const[w,d]=dim(i);for(let x=0;x<w;x++)for(let y=0;y<d;y++)if(av.has((i.x+x)+','+(i.y+y)))return true;return false};
  // 추천 구조면 가진 욕실 물건은 새 욕실로 옮기고, 그 자리에 있던 것은 비켜 놓음
  const pin=new Set,px=new Set;if(D.pl&&PLANS[h.k])for(const[t,x,y,r]of PLANS[h.k].I){const i=it.find(i=>i.t===t&&!pin.has(i));if(!i||t==='tv1'||cutBy(h,Q,{t,x,y,r}))continue;Object.assign(i,{x,y,r});pin.add(i);const[w,d]=dim(i);for(let a=0;a<w;a++)for(let b=0;b<d;b++)px.add((x+a)+','+(y+b))}
  const hit=i=>{const[w,d]=dim(i);for(let x=0;x<w;x++)for(let y=0;y<d;y++)if(px.has((i.x+x)+','+(i.y+y)))return true;return false};
  const out=it.filter(i=>FU[i.t].o!=='r'&&!pin.has(i)&&(cutBy(h,Q,i)||on(i)||hit(i))).sort((a,b)=>FU[b.t].w*FU[b.t].h-FU[a.t].w*FU[a.t].h),mv=[...pin].filter(i=>{const o=R.it[it.indexOf(i)];return o.x!==i.x||o.y!==i.y||o.r!==i.r}).map(i=>[it.indexOf(i),i]),bad=[];Q.it=it.filter(i=>!out.includes(i));
  for(const i of out){let b=null,bd=1e9;for(const r of[i.r,(i.r+1)%4])for(let x=0;x<h.w;x++)for(let y=0;y<h.h;y++){const q={...i,x,y,r};if(!fits(h,Q,q)||on(q))continue;const d=Math.hypot(x-i.x,y-i.y)+(r===i.r?0:1.5);if(d<bd){bd=d;b=q}}if(b){Q.it.push(b);mv.push([it.indexOf(i),b])}else{Q.it.push(i);bad.push(FU[i.t].n)}}return{mv,bad,it:Q.it}}
// 공사해도 되나: 가구를 비켜 놓은 뒤의 집으로 길을 봄
export function plan(h,R,D){const e=estimate(h,R,D),s=settle(h,R,D),Q={...R,...D,it:s.it},bl=e.d.w.length?blocked(h,Q):[];return{...e,mv:s.mv,bad:s.bad,bl}}
// 값을 치르고 저장 칸에 넣음. 그림만 차례로 바뀌고 저장은 이때 끝남
export function commit(a,D){const H=homeOf(a),h=HM[H.at],R=roomOf(a);tidy(h,D);const q=plan(h,R,D);if(!q.n)return{m:'바뀐 것이 없어요'};if(q.bad.length)return{m:q.bad[0]+' 놓을 자리가 없어요'};if(q.bl.length)return{m:'못 들어가는 방이 있어요'};if(a.money<q.sum)return{m:'돈이 모자라요'};a.money-=q.sum;put(R,D);for(const[i,b]of q.mv)Object.assign(R.it[i],{x:b.x,y:b.y,r:b.r});return q}
export function put(R,D){R.fl=D.fl;R.wl=D.wl;for(const k of KS)if(Object.keys(D[k]).length)R[k]={...D[k]};else delete R[k]}
// 별 점수에 더할 몫. 옛 저장은 0
export const extra=R=>{let s=0;for(const k in R.tl||{})s+=Math.max(0,(FLOOR[R.tl[k]]||FLOOR[0])[3]-(FLOOR[R.fl]||FLOOR[0])[3])/2e4/60;for(const k in R.wp||{})s+=Math.max(0,(WALL[R.wp[k]]||WALL[0])[3]-(WALL[R.wl]||WALL[0])[3])/2e4/45;for(const k in R.wa||{})s+=(KINDS[R.wa[k]]||[0,0,0,0])[3];return s};
// ── 추천 구조. L 벽 줄 [방향, 고정 칸, 시작, 끝], D 문 [열쇠, 종류], B 욕실 칸(왼쪽 위, 오른쪽 아래), R 침실, I 공짜로 놓이는 것
export const PLANS={...BPLAN,
  villa:{L:[['v',3,0,2],['h',3,0,2],['v',6,0,2],['h',3,6,7]],D:[['h,2,3','d'],['h,6,3','d']],B:[[6,0],[7,2]],R:[[0,0],[2,2]],I:[['toilet',7,0,0],['basin',6,0,0],['shower',7,1,1],['tv1',5,0,0]]},
  apt:{L:[['v',3,0,3],['h',4,0,2],['v',7,0,2],['h',3,7,9]],D:[['h,2,4','d'],['h,7,3','d']],B:[[7,0],[9,2]],R:[[0,0],[2,3]],I:[['bath',7,0,0],['toilet',9,0,0],['basin',9,1,1],['tv1',4,0,0]]},
  house:{L:[['v',4,0,3],['h',4,0,5],['v',6,0,3],['v',8,6,7],['h',6,8,9]],D:[['h,3,4','d'],['h,5,4','d'],['h,8,6','d'],['v,10,3','g'],['v,10,4','g']],B:[[4,0],[5,3]],R:[[0,0],[3,3]],I:[['bath',4,0,0],['toilet',4,1,3],['basin',4,2,3],['tv1',7,0,0]]},
};
export const GIFT=['toilet','basin','shower','tv1']; // 이미 사는 집에 한 번 주는 것(추천 구조가 없는 원룸은 이것)
export function planDraft(h,D){const P=PLANS[h.k];if(!P)return null;const o={fl:D.fl,wl:D.wl,tl:{...D.tl},wa:{},wp:{},pl:1};for(const[k,v]of Object.entries(D.wp)){const e=k.slice(0,-2);if(!inner(h,e))o.wp[k]=v}for(const[d,f,a,b]of P.L)for(let i=a;i<=b;i++)o.wa[d==='v'?`v,${f},${i}`:`h,${i},${f}`]='w';for(const[e,t]of P.D)o.wa[e]=t;
  const ba=boxCells(...P.B);setFloor(h,o,ba,11);setFloor(h,o,boxCells(...P.R),1);const s=new Set(ba.map(String));setPaper(h,o,faces(h,o).filter(f=>s.has(faceCell(f)+'')),8);return o}
// 새로 이사한 집: 추천 구조와 기본 욕실, 티비가 공짜로 놓임. 공짜로 받은 것(f:1)은 되팔아도 0원
export function furnish(a){const H=homeOf(a),h=HM[H.at],R=roomOf(a),P=PLANS[h.k];if(!P||R.bs)return 0;put(R,planDraft(h,draftOf(R)));for(const[t,x,y,r]of P.I){const i={t,x,y,r,f:1};if(fits(h,R,i))R.it.push(i)}R.bs=1;return 1}
// 이미 사는 집: 한 번만. 다 놓을 자리가 있을 때만 줌(길도 안 막음)
export function giftTo(a){const H=homeOf(a),h=HM[H.at],R=roomOf(a);if(R.bs)return{m:'이미 받았어요'};const P=PLANS[h.k],Q={...R,it:[...R.it]},n0=blocked(h,Q).length,W=inW(h),got=[],free=()=>{const{s,S}=reach(h,Q);let n=0;for(let x=0;x<W;x++)for(let y=0;y<h.h;y++)if(!S.has(x+','+y)&&!s.has(x+','+y))n++;return n};let f0=free();
  const own=t=>R.it.some(i=>t.startsWith('tv')?i.t.startsWith('tv'):['bath','shower'].includes(t)?['bath','shower'].includes(i.t):i.t===t);
  for(const t of P?P.I.map(q=>q[0]):GIFT){if(own(t))continue;const L=[];if(P){const q=P.I.find(q=>q[0]===t);L.push([-1,{t,x:q[1],y:q[2],r:q[3]}])}for(const r of[0,1,3])for(let x=0;x<W;x++)for(let y=0;y<h.h;y++)if(!(x<2&&y===h.h-1))L.push([(t==='tv1'?Math.abs(x-W/2)+y*2:W-1-x+y*.8)+(r===0?0:r===1&&x===W-1?.5:3),{t,x,y,r}]);L.sort((a,b)=>a[0]-b[0]);let ok=0;for(const[,i]of L){if(!fits(h,Q,i))continue;Q.it.push(i);if(blocked(h,Q).length<=n0&&free()<=f0){ok=1;got.push(i);break}Q.it.pop()}if(!ok)return{m:'자리가 모자라요. 가구를 조금 치워 주세요'}}
  for(const i of got){i.f=1;R.it.push(i)}R.bs=1;return{got}}
