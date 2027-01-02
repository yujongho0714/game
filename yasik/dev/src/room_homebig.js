// 큰 집: 30억 저택, 100억 대저택, 원하는 크기로 파는 수영장. 숫자는 맨 위 표에만
import * as T from 'three';
const PI=Math.PI;
// [열쇠, 이름, 값, 칸 가로, 세로, 마당이 시작되는 칸, 별 하나 점수, 별 최대, 손님 수, 설명]  집 안 12x14, 마당 14x14 / 집 안 18x22, 마당 22x22
export const BIG=[
  ['manor','마당 넓은 저택',3e9,26,14,12,230,6,6,'수영장을 내 맘대로 파요'],
  ['world','대저택',1e10,40,22,18,340,7,8,'집 안에 놀이동산이 들어가요'],
];
export const DIG={cell:1e7,w:[3,18],h:[3,14],w0:5,h0:4,sw:5,sh:4,two:9}; // 한 칸 값, 가로 세로 끝, 처음 크기, 미끄럼틀이 생기는 크기, 둘이 되는 세로
export const DIGF=['dig','내 맘대로 수영장',DIG.cell*DIG.w0*DIG.h0,DIG.w0,DIG.h0,'yard','slide','y','꾸미기에서 가로 세로를 늘려요'];
// 처음 이사할 때 마당에 놓여 있는 것. g 는 공짜로 받은 칸 수(되팔아도 0원)
export const GIVE={manor:[{t:'dig',x:16,y:5,r:0,w:10,h:7,g:70}],world:[{t:'dig',x:21,y:10,r:0,w:16,h:10,g:160},{t:'tramp',x:20,y:2,r:0,f:1},{t:'tramp',x:23,y:2,r:0,f:1}]};
export const costOf=(FU,i)=>i.t==='dig'?Math.max(0,(i.w||DIG.w0)*(i.h||DIG.h0)-(i.g||0))*DIG.cell:i.f?0:FU[i.t].c;
export const size=i=>[i.w||DIG.w0,i.h||DIG.h0];
// 추천 벽(공사 방 PLANS 꼴)
export const BPLAN={
  manor:{L:[['v',5,0,4],['h',5,0,4],['v',8,0,4],['h',5,5,7],['v',8,9,13],['h',9,8,11]],D:[['h,3,5','d'],['h,6,5','d'],['v,8,11','d'],['v,12,6','g'],['v,12,7','g']],B:[[5,0],[7,4]],R:[[0,0],[4,4]],I:[['bath',5,0,0],['toilet',7,0,0],['basin',7,2,1],['shower',5,3,3],['tv1',9,0,0]]},
  world:{L:[['v',6,0,5],['h',6,0,5],['v',10,0,5],['h',6,6,9],['v',12,0,5],['h',6,12,17],['v',11,15,21],['h',15,11,17],['v',6,15,21],['h',15,3,5]],D:[['h,4,6','d'],['h,8,6','d'],['h,14,6','d'],['h,14,15','d'],['v,6,18','a'],['v,18,10','g'],['v,18,11','g']],B:[[6,0],[9,5]],R:[[0,0],[5,5]],I:[['bath',6,0,0],['toilet',9,0,0],['basin',9,2,1],['shower',6,4,3],['tv1',14,0,0]]},
};
export const BPIC={manor:'<path d="M2 72h96v-5H2z" fill="#5aa85f"/><path d="M8 67V36h46v31z" fill="#fff3df"/><path d="M2 38L31 14l29 24z" fill="#3f6f9f"/><path d="M26 48h11v19H26z" fill="#7a4a2a"/><path d="M12 42h9v9h-9zM42 42h9v9h-9zM12 55h9v8h-9zM42 55h9v8h-9z" fill="#ffd76a"/><path d="M60 67h34l-5-13H65z" fill="#5cc0dc"/><path d="M66 54c0-16 12-2 12-16" stroke="#ff6f8a" stroke-width="4" fill="none"/>',world:'<path d="M0 72h100v-5H0z" fill="#5aa85f"/><path d="M4 67V34h58v33z" fill="#fff3df"/><path d="M22 34V20h22v14z" fill="#f4dfb4"/><path d="M0 35L14 22h38l14 13z" fill="#a8323a"/><path d="M18 21L33 8l15 13z" fill="#a8323a"/><path d="M28 50h11v17H28z" fill="#7a4a2a"/><path d="M8 40h8v8H8zM18 40h8v8h-8zM42 40h8v8h-8zM52 40h8v8h-8zM8 54h8v8H8zM18 54h8v8h-8zM42 54h8v8h-8zM52 54h8v8h-8zM29 24h9v7h-9z" fill="#ffd76a"/><path d="M62 67h37l-6-15H68z" fill="#5cc0dc"/><path d="M70 52c0-14 10-4 10-18M84 52c0-12 8-2 8-14" stroke="#ff6f8a" stroke-width="4" fill="none"/>'};
// 파는 수영장의 자리: 큰 수영장 미끄럼틀(B)을 크기에 맞춰 키워 놓음
const memo=new Map;
export function digSpot(i,B){const[w,h]=size(i),k=w+'x'+h;if(memo.has(k))return memo.get(k);const n=w>=DIG.sw&&h>=DIG.sh?(h>=DIG.two?2:1):0,water=B.water,dk=n?1.15:.16,sc=n?Math.max(1,Math.min(1.75,w/6.2,h/n/3.3)):1,sy=1+(sc-1)*.7,S=[];
  for(let j=0;j<n;j++){const oz=n===1?0:(j?1:-1)*h/4,ox=-w/2+2.45*sc,f=p=>[ox+p[0]*sc,water+(p[1]-water)*sy,oz+p[2]*sc];S.push({steps:B.steps.map(f),slide:B.slide.map(f),end:[ox+B.end[0]*sc,oz+B.end[1]*sc],sc})}
  const x0=-w/2+(n?1.15*sc:.16),x1=w/2-.16,z=h/2-.16,cap=Math.max(1,Math.min(8,Math.floor(w*h/7))),L=[],ex=n?Math.min(x1-.7,S[0].end[0]+.2):x0+.6;
  for(let a=ex;a<=x1-.55;a+=1.25)for(let b=-z+.6;b<=z-.5;b+=1.25)L.push([a,b]);if(!L.length)L.push([(ex+x1)/2,0]);L.sort((a,b)=>((a[0]*7.3+a[1]*3.1)%1+1)%1-((b[0]*7.3+b[1]*3.1)%1+1)%1);const seats=Array.from({length:Math.min(cap,L.length)},(_,q)=>L[Math.floor((q+.5)*L.length/Math.min(cap,L.length))]);
  const o={water,slides:S,seats,drift:Math.min(.55,w/16),at:[(x0+x1)/2,0],size:[x1-x0,z*2],w,h};memo.set(k,o);return o}
export function digModel(m,P,curve){const{w,h,water:y}=P,[W,D]=P.size,ax=P.at[0];m.box('#f4f2ec',w-.08,y-.02,h-.08,0,(y-.02)/2-.02,0,{r:.08,kd:7}).box('#4fb8da',W,.03,D,ax,y-.016,0,{r:.02,kd:7}).box('#7fd6ec',Math.max(.3,W-.7),.01,Math.max(.3,D-.7),ax,y-.003,0,{r:.005,kd:7});
  for(const s of[-1,1])m.box('#fffdf6',W+.14,.08,.14,ax,y+.01,s*(D/2+.03),{r:.035,kd:7}).box('#fffdf6',.14,.08,D+.2,ax+s*(W/2+.03),y+.01,0,{r:.035,kd:7});
  for(let i=0;i<Math.min(46,w*h*.7);i++)m.add(new T.BoxGeometry(.34,.004,.03),'#c4f0fa',ax-W/2+.3+((i*.618)%1)*(W-.6),y+.004,-D/2+.2+((i*.377+.1)%1)*(D-.4),{kd:7});
  if(w*h>=40)for(let i=1;i<Math.floor(h/2.4);i++)for(let a=0;a<W-2;a+=.6)if(ax-W/2+1+a>(P.slides[0]?P.slides[0].end[0]+1.2:-99))m.sph(Math.round(a/.6)%2?'#ffffff':'#ff6f6f',.055,ax-W/2+1+a,y+.01,-h/2+i*h/Math.floor(h/2.4),{seg:8,seg2:6,kd:7});
  P.slides.forEach((S,j)=>{const[A,B,Q]=S.steps,s=S.sc,n=Math.round(9*(1+(s-1)*.7)),C=curve(S.slide),N=Math.round(46*s),c0=['#ff6f8a','#4f9fe0'][j%2],c1=['#ff8aa2','#6fb6ee'][j%2];
    for(let i=0;i<n;i++){const k=(i+.6)/n;m.box(i%2?'#ffd23e':'#ff8f5a',.56*s,.07,.25*s,A[0],A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k,{r:.02,kd:7})}
    const len=Math.hypot(B[1]-A[1],B[2]-A[2]),rx=-Math.atan2(A[2]-B[2],B[1]-A[1]);for(const q of[-.3,.3])m.cyl('#c3c9d2',.03,.03,len,A[0]+q*s,(A[1]+B[1])/2+.42,(A[2]+B[2])/2,{rx,seg:8,kd:4});
    m.box('#fff3df',.74*s,.08,.72*s,Q[0],Q[1]-.05,Q[2],{r:.03,kd:7});{const c='#4f9fe0',x0=Q[0]-.34*s,x1=Q[0]+.34*s,z0=Q[2]-.32*s,z1=Q[2]+.32*s,H=.62*s,y=Q[1];for(const[x,z]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]])m.cyl(c,.035,.035,H,x,y+H/2,z,{seg:10,kd:4}).sph('#ffd23e',.05,x,y+H+.02,z,{seg:10,seg2:7,kd:7});for(const h of[.5,1]){m.cyl(c,.028,.028,z1-z0,x0,y+H*h,Q[2],{rx:Math.PI/2,seg:8,kd:4}).cyl(c,.028,.028,x1-x0,Q[0],y+H*h,z0,{rz:Math.PI/2,seg:8,kd:4})}}for(const a of[-.32,.32])for(const b of[-.3,.3])m.cyl('#c3c9d2',.04,.04,Q[1],Q[0]+a*s,Q[1]/2,Q[2]+b*s,{seg:10,kd:4});
    for(let i=0;i<N;i++){const u=(i+.5)/N,p=C.getPointAt(u),t=C.getTangentAt(u),L=C.getLength()/N*1.35,ry=Math.atan2(t.x,t.z),q=-Math.asin(Math.max(-1,Math.min(1,t.y))),sx=Math.cos(ry),sz=-Math.sin(ry),wd=.44+(s-1)*.16;m.box(Math.floor(i/4)%2?c0:c1,wd,.05,L,p.x,p.y-.05,p.z,{r:.02,rx:q,ry,kd:7});for(const e of[-1,1])m.box('#fff3df',.07,.17,L,p.x+sx*e*(wd/2+.02),p.y+.02,p.z+sz*e*(wd/2+.02),{r:.03,rx:q,ry,kd:7});if(i%9===5)m.cyl('#c3c9d2',.035,.035,p.y-.1,p.x,p.y/2-.05,p.z,{seg:8,kd:4})}});return m}
// 한 칸 늘리거나 줄이기. 값은 늘린 칸만큼, 줄이면 돌려받음
export function resize(a,h,R,i,dx,dy,fits,FU){const[w0,d0]=size(i),w=Math.max(DIG.w[0],Math.min(DIG.w[1],w0+dx)),d=Math.max(DIG.h[0],Math.min(DIG.h[1],d0+dy));if(w===w0&&d===d0)return{m:dx+dy>0?'제일 큰 크기예요':'더는 못 줄여요'};let q=null;for(const[x,y]of[[0,0],[w0-w,0],[0,d0-d],[w0-w,d0-d]]){const t={...i,w,h:d,x:i.x+x,y:i.y+y};if(fits(h,R,t,i)){q=t;break}}if(!q)return{m:'옆에 자리가 없어요'};const c=costOf(FU,q)-costOf(FU,i);if(a.money<c)return{m:'돈이 모자라요'};a.money-=c;Object.assign(i,{w,h:d,x:q.x,y:q.y});return{c}}
