import {roomHole,isRoom} from './house_look.js';
// 2층: 마당 있는 집에 돈을 내고 올림. 계단, 층 바꾸기, 2층에서 내려다보이는 아래층과 마당
// 숫자와 말은 맨 위 표에만. 저장은 H.h[집+'2'] 하나(안 사면 안 생김). 저장 글자 속 H.at 은 늘 1층 열쇠
import * as T from 'three';
import * as M from './models.js';
import {fits,FU,solidSet,dim as dimOf} from './room_home.js';
import {SPOT} from './room_homeplay.js';
import {digSpot,digModel} from './room_homebig.js';
import {shutE,reach,blocked} from './room_build.js';
const {Mk,GLOW,VM}=M,PI=Math.PI;
// 집마다 2층 값과 이름
export const UP={house:[1e8,'전원주택 2층'],manor:[1e9,'저택 2층'],world:[3e9,'대저택 2층']};
export const STEP={in:.28,go:1.15,dark:.24,lit:.38,z:1.55,up:1.45,dn:1.6}; // 계단 앞에 서기, 오르내리기(초), 어두워지기, 밝아지기, 몇 칸 걷나(오를 때, 내려갈 때)
const GY=-2.75,HIN=2.3,HOLE=[.42,-1.44,.62]; // 2층에서 본 마당 높이, 계단 높이, 계단 구멍(가로 반, 뒤, 앞)
const SAY={none:'계단 놓을 자리가 없어요',poor:'돈이 모자라요',keep:'계단은 옮기기만 돼요',got:'2층이 생겼어요! 계단을 눌러 올라가요',up:'2층으로',dn:'1층으로',buy:'2층 올리기 ',sure:'한 번 더 누르면 지어요'};
const eok=n=>n/1e8+'억';
export const UPFUR=[
  ['stair','계단',0,1,3,'none','stair','','2층으로 올라가요'],
  ['stairdn','내려가는 계단',0,1,3,'none','stair','','1층으로 내려가요'],
];
// ── 규칙(화면 없음)
let HMr={};const base=k=>HMr[k]&&HMr[k].up||k,isS=i=>i.t==='stair'||i.t==='stairdn',stairOf=R=>R&&R.it.find(isS);
export function addUp(HM){HMr=HM;for(const k in UP){const h=HM[k];if(h)HM[k+'2']={k:k+'2',n:UP[k][1],c:0,w:h.y,h:h.h,y:0,s:h.s,mx:h.mx,g:0,d:'',up:k}}return HM}
// 2층 방이 없는데 2층에 있다고 적힌 저장은 1층으로
export const fixUp=H=>{if(HMr[H.at]&&HMr[H.at].up&&!H.h[H.at])H.at=base(H.at);return H};
export const allPoints=(H,points)=>{const k=base(H.at),a=H.h[k],b=HMr[k+'2']&&H.h[k+'2'];return(a?points(a):0)+(b?points(b):0)};
// 계단 앞 칸들: 바로 앞, 그다음 첫 계단 옆. 막힌 칸은 뺌
const front=i=>[Math.round(Math.sin(-i.r*PI/2)),Math.round(Math.cos(i.r*PI/2))];
export function feet(h,R,i){const[w,d]=dimOf(i),f=front(i),S=solidSet(R),B=[],Q=[];/* 첫 계단 칸들(넓은 계단은 둘) */for(let x=i.x;x<i.x+w;x++)for(let y=i.y;y<i.y+d;y++)if(f[0]?x===(f[0]>0?i.x+w-1:i.x):y===(f[1]>0?i.y+d-1:i.y))B.push([x,y]);for(const q of[f,[f[1],f[0]],[-f[1],-f[0]]])for(const c of B){const n=[c[0]+q[0],c[1]+q[1]];if(n[0]>=i.x&&n[0]<i.x+w&&n[1]>=i.y&&n[1]<i.y+d)continue;if(n[0]>=0&&n[1]>=0&&n[0]<(h.y||h.w)&&n[1]<h.h&&!S.has(n+'')&&!shutE(h,R.wa,c[0],c[1],...n))Q.push(n)}return Q}
// 길을 얼마나 막나: 못 가는 방 수, 못 가는 빈칸 수
const shut=(h,R)=>{const{s,S}=reach(h,R);let n=0;for(let x=0;x<h.w;x++)for(let y=0;y<h.h;y++)if(!S.has(x+','+y)&&!s.has(x+','+y))n++;return{s,n,b:blocked(h,R).length}};
function good(h,R,i,o,b0){const Q={...R,it:[...R.it.filter(q=>q!==o),i]};if(!fits(h,{...Q,it:Q.it.slice(0,-1)},i))return 0;const F=feet(h,Q,i);if(!F.length)return 0;const g=h.up?{...h,s0:F[0]}:h,q=shut(g,Q);return F.some(c=>q.s.has(c+''))&&q.b<=b0.b&&q.n<=b0.n?1:0}
// 1층 계단 자리: 뒷벽에 붙이고, 길을 안 막고, 2층 같은 자리에서도 내릴 수 있는 곳
export function stairSpot(h,R,h2,R2){return spotW(h,R,h2,R2,2)||spotW(h,R,h2,R2,0)}
function spotW(h,R,h2,R2,wd){const L=[],W=h.y||h.w,b0=shut(h,R);for(let r=0;r<4;r++)for(let x=0;x<W;x++)for(let y=0;y<h.h;y++){if(x<2&&y>h.h-4&&!(r%2))continue;const[w,d]=r%2?[3,wd||1]:[wd||1,3],sd=x===0||x+w===W;L.push([(r===0?0:r===2?3:2)+y*1.1+(sd?0:.8)+Math.abs(x-W/2)*-.05+(r%2&&y?3:0),{t:'stair',x,y,r,f:1,...(wd?{wd}:{})}])}L.sort((a,b)=>a[0]-b[0]);
  for(const[,i]of L){if(!fits(h,R,i)||!good(h,R,i,null,b0))continue;const j={...i,t:'stairdn',r:(i.r+2)%4};if(R2?good(h2,R2,j,stairOf(R2),{b:99,n:1e9}):feet(h2,{it:[j]},j).length)return i}return null}
// 좁은 옛 계단을 넓은 것으로: 두 층 모두 자리가 될 때만
export function widen(h,R,h2,R2){const i=stairOf(R),j=stairOf(R2);if(!i||!j||i.wd)return 0;const A={...R,it:R.it.filter(q=>q!==i)},B={...R2,it:R2.it.filter(q=>q!==j)};for(const k of[0,-1]){const n={...i,wd:2,x:i.x+(i.r%2?0:k),y:i.y+(i.r%2?k:0)},m={...j,wd:2,x:n.x,y:n.y,r:(n.r+2)%4};if(n.x<0||n.y<0||!fits(h,A,n)||!fits(h2,B,m))continue;const bo=feet(h2,R2,j)[0];if(!good(h,R,n,i,shut(h,R))||!good(h2,R2,m,j,shut({...h2,s0:bo},R2)))continue;Object.assign(i,n);Object.assign(j,m);return 1}return 0}
function firstRoom(h,i){const j={t:'stairdn',x:i.x,y:i.y,r:(i.r+2)%4,f:1,...(i.wd?{wd:i.wd}:{})},R={it:[j],wl:0,fl:1,bs:1};let b=null,bd=-1;for(let x=0;x<h.w;x++){const q={t:'bed1',x,y:0,r:0,f:1};if(fits(h,R,q)&&feet(h,{it:[j,q]},j).length){const d=Math.abs(x-j.x);if(d>bd){bd=d;b=q}}}if(b)R.it.push(b);return R}
// ── 모형: 둘 다 앞(+z)이 첫 계단, 뒤로 갈수록 오르거나 내려감
const U=new T.BoxGeometry(1,1,1),bx=(m,c,w,h,d,x,y,z,o={})=>m.add(U,c,x,y,z,{s:[w,h,d],...o}),WD='#b9733c',DK='#8f5328',CR='#fff3df',RD='#c8553d';
const rail=(m,x,z0,y0,z1,y1)=>{const L=Math.hypot(z1-z0,y1-y0);m.cyl(DK,.035,.035,L,x,(y0+y1)/2,(z0+z1)/2,{rx:Math.atan2(z1-z0,y1-y0),seg:10,kd:3})},post=(m,x,z,y0,h)=>{bx(m,DK,.075,h,.075,x,y0+h/2,z,{kd:3});m.sph('#f2c14e',.055,x,y0+h+.03,z,{seg:12,seg2:8})};
const hw=w=>w?.40+.5*(w-1):.40;
export const UPMD={
  stair:(m,wd)=>{const J=hw(wd);const N=11,rn=2.86/N,rs=HIN/N;for(let i=0;i<N;i++){const y=(i+1)*rs,z=1.43-(i+.5)*rn;bx(m,CR,J*2,y-.04,rn,0,(y-.04)/2,z,{kd:0});bx(m,WD,J*2+.10,.055,rn+.05,0,y-.027,z+.025,{kd:1});bx(m,RD,J*1.15,.012,rn+.056,0,y+.005,z+.026,{kd:5});bx(m,RD,J*1.15,rs-.05,.012,0,y-rs/2-.02,z+rn/2+.006,{kd:5})}
    for(const s of[-1,1]){const x=s*(J+.02);bx(m,'#e8cfa4',.03,.95,.62,s*(J+.002),.52,-.98,{kd:0});bx(m,WD,.035,.86,.52,s*(J+.008),.50,-.98,{kd:3});m.sph('#f2c14e',.035,s*(J+.04),.52,-.78,{seg:10,seg2:8});for(let i=1;i<N;i+=2)m.cyl(CR,.02,.02,.50,x,(i+1)*rs+.25,1.43-(i+.5)*rn,{seg:8,kd:7});rail(m,x,1.36,.72,-1.40,HIN+.46);post(m,x,1.36,rs,.54);post(m,x,-1.40,HIN,.46)}},
  stairdn:(m,wd)=>{const[,z0,z1]=HOLE,a=hw(wd)+.02,N=9,rn=(z1-z0)/N,rs=.235,bt=-N*rs-.02;
    // 구멍 안: 벽 넷과 아래층 바닥, 계단
    for(const s of[-1,1])bx(m,'#6b4426',.03,-bt+.3,z1-z0,s*(a+.015),bt/2-.13,(z0+z1)/2,{kd:0});bx(m,'#4a2c18',a*2,-bt+.3,.03,0,bt/2-.13,z0-.015,{kd:0});bx(m,'#b98a55',a*2,-bt+.3,.03,0,bt/2-.13,z1+.015,{kd:0});bx(m,'#1f1109',a*2,.04,z1-z0,0,bt-.24,(z0+z1)/2,{kd:1});
    const sh=(c,i)=>'#'+new T.Color(c).lerp(new T.Color('#1a0d07'),Math.min(.86,i/N*1.05)).getHexString();for(let i=0;i<N;i++){const y=-(i+1)*rs,z=z1-(i+.5)*rn;bx(m,sh(WD,i),a*2,.05,rn+.03,0,y-.025,z,{kd:1});bx(m,sh(RD,i),a*1.1,.012,rn+.034,0,y+.006,z,{kd:5});bx(m,sh('#8a5228',i),a*2,rs-.05,.02,0,y-rs/2-.03,z-rn/2,{kd:0})}
    // 구멍 둘레 테두리와 첫 계단 앞 깔개
    for(const s of[-1,1])bx(m,WD,.08,.07,z1-z0+.1,s*(a+.035),.03,(z0+z1)/2,{kd:2});bx(m,WD,a*2+.14,.07,.08,0,.03,z0-.02,{kd:1});bx(m,'#f2c14e',a*2,.02,.05,0,.012,z1+.02,{kd:4});bx(m,RD,a*1.1,.016,.62,0,.014,z1+.40,{kd:5});
    for(const s of[-1,1]){const x=s*(a+.035);rail(m,x,z1,.82,z0-.02,.82);post(m,x,z1,0,.84);post(m,x,z0-.02,0,.84);bx(m,DK,.09,.05,z1-z0+.06,x,.82,(z0+z1)/2,{kd:2});for(let i=1;i<6;i++)m.cyl(CR,.022,.022,.76,x,.43,z1+(z0-z1)*i/6,{seg:7,kd:7})}
    bx(m,DK,a*2+.1,.05,.09,0,.82,z0-.02,{kd:1});for(let i=1;i<4;i++)m.cyl(CR,.018,.018,.76,-a+a*2*i/4,.43,z0-.02,{seg:7,kd:7})},
};
// ── 화면
export function makeUp(E,A){const{AU,el,toast}=E.c,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k;
  let F=null,veil=null,low=null,box=null,bt=null,sure=0,key='',clip=null,lastR=null;
  const H=()=>E.H,bk=()=>E.h.up||E.h.k,h2=()=>HMr[bk()+'2'],R1=()=>H().h[bk()],R2=()=>h2()&&H().h[bk()+'2']||0,info=()=>h2()?{c:UP[bk()][0],own:R2()?1:0}:0,mine=()=>A.me();
  const own=()=>{const q=stairOf(E.R),k=q?[q.x,q.y,q.r].join():'';if(E.h.up){const f=q&&feet(E.h,E.R,q)[0];E.h.s0=f||(q?[q.x,q.y]:null)}return k};
  // ── 사기
  function buyUp(){const I=info(),a=E.al();if(!I||I.own)return 0;if(a.money<I.c)return toast(SAY.poor),0;const i=stairSpot(E.h,E.R,h2());if(!i){AU.p('bad',.5);toast(SAY.none);return 0}a.money-=I.c;E.R.it.push(i);H().h[bk()+'2']=firstRoom(h2(),i);key=own();for(const p of E.ppl)if(p.me!=null&&!p.u){const[w,d]=E.dim(i);if(p.x>i.x-.1&&p.x<i.x+w+.1&&p.y>i.y-.1&&p.y<i.y+d+.1){const f=feet(E.h,E.R,i)[0];p.P=null;p.x=f[0]+.5;p.y=f[1]+.5}}
    E.save();E.head();AU.k('cash');AU.p('el_win3',.9);toast(SAY.got);const[x,z]=E.cen(i);for(let n=0;n<14;n++)E.puff(x+(Math.random()-.5)*1.4,.4+Math.random()*2,z+(Math.random()-.5)*2,{c:['#ffe08a','#ffffff','#8ad0ff'][n%3],sz:.24,op:1,v:.8});return 1}
  // 계단이 사라진 방이면 다시 놓음
  function heal(){if(R2()&&!E.h.up&&widen(E.h,E.R,h2(),R2()))E.save();if(!R2()||stairOf(E.R))return;if(!E.h.up){const i=stairSpot(E.h,E.R,h2(),R2());if(i){E.R.it.push(i);E.save()}return}const q=stairOf(R1()),T_=[];if(q)T_.push({...q,t:'stairdn',r:(q.r+2)%4});for(const r of[2,0,1,3])for(let y=0;y<E.h.h;y++)for(let x=0;x<E.h.w;x++)T_.push({t:'stairdn',x,y,r,f:1});const j=T_.find(j=>fits(E.h,E.R,j)&&feet(E.h,{...E.R,it:[...E.R.it,j]},j).length);if(j){E.R.it.push(j);E.save()}}
  // ── 층 바꾸기: 어두워졌다가 바꾸고 밝아짐
  function goFloor(f){f=f?1:0;if(F)return 1;if(!R2()||E.edit||E.zz||A.G||f===(E.h.up?1:0))return 0;F={f,t:0,s:0};if(!veil){veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;z-index:30;background:#0b0a18;opacity:0'}document.body.append(veil);return 1}
  function swap(f){const o=H();for(const p of mine())if(p.u)E.leave(p);if(f)Object.defineProperty(o,'toJSON',{value(){return{...this,at:base(this.at)}},enumerable:false,configurable:true});o.at=bk()+(f?'2':'');E.enter(1);stand();AU.p('put_1',.5,f?1.2:.8)}
  function stand(){const q=stairOf(E.R);if(!q)return;const s=E.solid(),a=feet(E.h,E.R,q)[0],L=[];if(a)E.path(a,c=>{if(!s.has(c+''))L.push(c);return L.length>5});if(!L.length)return;mine().forEach((p,i)=>{const c=L[Math.min(i,L.length-1)];p.x=c[0]+.5;p.y=c[1]+.5;p.r=-q.r*PI/2;p.P=null;p.px=p.pz=p.py=null})}
  function fade(dt){if(!F)return;F.t+=dt;if(!F.s){if(F.t>=STEP.dark){F.s=1;F.t=0;veil.style.opacity=1;swap(F.f)}else veil.style.opacity=F.t/STEP.dark}else if(F.t>.12){const k=1-(F.t-.12)/STEP.lit;if(k<=0){F=null;veil.remove();return}veil.style.opacity=k}}
  // ── 계단 누르기와 걷기
  function use(p,it,e,a){if(a!=='stair')return 0;if(A.G)return 0;if(!A.hero(p)&&!p.dn){p.u=null;return 1}if(!R2()){p.u=null;return 1}if(F)return 1;p.u={a:'stair',it,t:0,j:0,n:0};if(A.hero(p))for(const q of mine())if(q!==p&&!(q.u&&q.u.a==='stair')&&q.it!==it){if(q.u)E.leave(q);E.go(q,0,0,it)}return 1}
  function pose(p,u,e,loc,dt){if(u.a!=='stair')return 0;const dn=u.it.t==='stairdn',z0=dn?1.12:STEP.z,len=dn?STEP.dn:STEP.up,t=u.t;if(!u.s)u.s=[p.px,p.pz];const[ax,az]=loc(0,z0),k=cl(t/STEP.in),v=cl((t-STEP.in)/STEP.go,0,1.25),z=z0-len*v,[bx_,bz]=loc(0,z),n=Math.max(0,dn?Math.ceil((HOLE[2]-z)/.229):Math.ceil((1.50-z)/.26)),y=.02+(dn?-n*.235:n*HIN/11);
    if(n>(u.st||0)){u.st=n;if(A.hero(p))AU.p('put_1',.42,(dn?1.15:.85)+n*(dn?-.03:.05))}
    if(t<STEP.in){p.r=Math.atan2(ax-u.s[0],az-u.s[1]);if(Math.hypot(ax-u.s[0],az-u.s[1])<.25)p.r=e.r+PI}else p.r=e.r+PI;u.y=lp(u.y??.02,y,Math.min(1,dt*13));
    if(t>STEP.in+STEP.go){if(!A.hero(p)){p.life=-9;p.P=null}else if(!F&&!goFloor(dn?0:1))p.u=null}
    p.px=k<1?lp(u.s[0],ax,k):bx_;p.pz=k<1?lp(u.s[1],az,k):bz;p.py=u.y;return{x:p.px,y:u.y,z:p.pz,sit:0,w:0,mv:1}}
  // 2층에 놀러 온 사람은 계단으로 오고 감
  function visit(){if(!E.h.up)return;const q=stairOf(E.R);if(!q)return;for(const p of E.ppl){if(p.me!=null)continue;if(!p.s2){p.s2=1;if(!p.u&&!(p.P&&p.P.length)&&!p.it){const f=feet(E.h,E.R,q)[0];if(f){p.x=f[0]+.5;p.y=f[1]+.5}}}if(p.bye&&!p.dn){p.dn=1;p.life=25;p.P=null;if(p.u)E.leave(p);if(!E.go(p,0,0,q)&&!p.u)p.life=-9}}}
  // 바닥에 계단 구멍 내기: 바닥 그림만 그 네모 안에서 안 그림
  function hole(){if(!E.h.up)return;const q=stairOf(E.R),e=q&&E.items.get(q);if(!e)return;if(!clip){const P=[0,1,2,3,4].map(()=>new T.Plane),m=roomHole()||M.patchMat(VM.clone());m.clippingPlanes=P;m.clipIntersection=true;clip={P,m}}E.W().R.localClippingEnabled=true;const c=Math.cos(e.r),s=Math.sin(e.r),[,z0,z1]=HOLE,a=hw(q.wd)+.02,set=(i,lx,lz,d)=>{const x=lx*c+lz*s,z=-lx*s+lz*c;clip.P[i].normal.set(x,0,z);clip.P[i].constant=-d-(x*e.x+z*e.z)};set(0,1,0,a);set(1,-1,0,a);set(2,0,1,z1);set(3,0,-1,-z0);clip.P[4].normal.set(0,1,0);clip.P[4].constant=-.03;
    for(const g of E.S.children)for(const o of g.children)if(o.userData.own&&(o.material===VM||isRoom(o.material)))o.material=clip.m;
    if(!e.ry_){e.ry_=1;e.g.traverse(o=>{if(o.isMesh)o.raycast=function(r,L){const n=[];T.Mesh.prototype.raycast.call(this,r,n);for(const h of n)if(h.point.y>-.02)L.push(h)}})}}
  // ── 아래층 바깥벽과 마당
  const curve=L=>new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),false,'centripetal');
  function drop(){if(!low)return;low.removeFromParent();low.traverse(o=>{if(o.userData.mine)o.geometry.dispose()});low=null}
  function below(){drop();if(!E.h.up)return;const h1=HMr[E.h.up],w=E.h.w,d=E.h.h,X=w/2,Z=d/2,yw=h1.w-h1.y,m=new Mk,g=new Mk,G=low=new T.Group,top=-.39,wy=(top+GY)/2,wh=top-GY;
    // 벽, 처마 띠, 창문 불빛, 현관
    bx(m,'#efdcb8',w+.2,wh,d+.2,0,wy,0,{kd:0});bx(m,'#8f5328',w+.44,.16,d+.44,0,top-.04,0,{kd:1});bx(m,'#a8836a',w+.28,.34,d+.28,0,GY+.17,0,{kd:0});
    const wn=(x,z,ry)=>{const s=Math.sin(ry),c=Math.cos(ry),o=(q,c_,a,b,t,dx,dy,f)=>bx(q,c_,a,b,t,x+dx*c+f*s,wy+.12+dy,z-dx*s+f*c,{ry,kd:0});o(m,'#fffaf0',1.36,1.16,.06,0,0,.02);o(g,'#ffcf7a',1.16,.96,.02,0,0,.055);o(m,'#fffaf0',.06,.96,.05,0,0,.07);o(m,'#fffaf0',1.16,.06,.05,0,0,.07);o(m,'#8f5328',1.5,.08,.2,0,-.62,.08);for(let i=0;i<5;i++)o(m,['#5aa85f','#e8705a','#4f9a5c','#ffd23e','#5aa85f'][i],.2,.16,.16,-.5+i*.25,-.52,.1)};
    const nf=Math.max(2,Math.round(w/3)),ns=Math.max(1,Math.round(d/4));for(let i=0;i<nf;i++)wn(-X+w*(i+.5)/nf,Z+.1,0);for(let i=0;i<ns;i++){wn(-X-.1,-Z+d*(i+.5)/ns,-PI/2);wn(X+.1,-Z+d*(i+.5)/ns,PI/2)}
    // 잔디와 울타리, 덤불
    const x1=X+yw,a=-X-1.6,b=x1+.5,z2=Z+1.9,z3=-Z-.9;bx(m,'#4f8a4c',b-a,.3,z2-z3,(a+b)/2,GY-.15,(z2+z3)/2,{kd:5});bx(m,'#5f9f56',yw,.03,d,X+yw/2,GY+.01,0,{kd:5});for(let i=0;i<Math.min(150,w*d);i++){const u=((i*37)%101)/101,v=((i*61)%97)/97,x=a+.2+u*(b-a-.4),z=z3+.2+v*(z2-z3-.4);if(Math.abs(x)<X+.2&&Math.abs(z)<Z+.2)continue;m.add(U,i%3?'#6fb061':'#3f7f44',x,GY+.05,z,{s:[.03,.13,.03],kd:5})}
    const fe=(u,v,n,ax)=>{for(let i=0;i<=n;i++)bx(m,'#fffaf0',ax?.05:.14,.8,ax?.14:.05,ax?u:u+i*(yw-.1)/n,GY+.4,ax?v+i*d/n:v,{kd:0});ax?bx(m,'#fffaf0',.04,.07,d,u,GY+.56,0,{kd:0}):bx(m,'#fffaf0',yw,.07,.04,u+yw/2,GY+.56,v,{kd:0})};fe(X+.1,-Z-.05,Math.round(yw/.34),0);fe(x1+.02,-Z,Math.round(d/.34),1);
    for(let i=0;i<w;i+=1.1)m.sph(Math.round(i)%2?'#3f8a4e':'#4f9a5c',.34,-X+.5+i,GY+.2,Z+.42,{s:[1.2,.9,.8],seg:12,seg2:8});for(let i=0;i<=yw;i+=1.1)m.sph(Math.round(i)%2?'#3f8a4e':'#4f9a5c',.5,X+.3+i,GY+.3,-Z-.5,{s:[1,1,.8],seg:12,seg2:8});for(let i=0;i<8;i++)g.sph('#ffe2a0',.06,X+.2+i*(yw-.3)/7,GY+2-Math.sin(i/7*PI)*.3,-Z+.1,{seg:8,seg2:6});
    G.add(m.mesh(),g.mesh(GLOW));for(const o of G.children){o.userData.mine=o.userData.own=1;o.castShadow=false}
    for(const i of R1().it){if(!FU[i.t]||FU[i.t].o!=='y')continue;let o;if(i.t==='dig'){const q=new Mk;digModel(q,digSpot(i,SPOT.pool3),curve);o=q.mesh();o.userData.mine=1}else{o=E.model(i.t);if(i.t==='tramp'){const q=new Mk().cyl('#2f3a52',SPOT.tramp.r,SPOT.tramp.r,.02,0,SPOT.tramp.mat,0,{seg:30,kd:5}).mesh();q.userData.mine=1;o.add(q)}}const[p,q]=E.dim(i);o.position.set(i.x+p/2-h1.y/2,GY+.02,i.y+q/2-h1.h/2);o.rotation.y=-i.r*PI/2;G.add(o)}E.S.add(G)}
  // ── 단추
  function ui(){const B=A.box();if(!B||!E.D||!E.D.contains(B))return;if(box!==B){box=B;bt=el('<button class="btn s y" data-up="1"></button>');bt.onclick=()=>{const I=info();if(!I)return;if(I.own){AU.p('ui',.6,1.1);return void goFloor(E.h.up?0:1)}if(sure>0){sure=0;return void buyUp()}sure=4;AU.p('ui',.6)};B.append(bt);sure=0}
    const I=info(),v=I&&!A.G&&(I.own||E.al().money>=I.c),t=!v?'':I.own?(E.h.up?SAY.dn:SAY.up):sure>0?SAY.sure:SAY.buy+eok(I.c);if(bt._t!==t){bt._t=t;bt.textContent=t;bt.style.display=t?'':'none'}
    if(E.edit&&E.sel&&isS(E.sel)){const b=E.D.querySelector('.hk [data-a=sell]');if(b)b.remove()}}
  return{
    stories:()=>R2()?2:1,upInfo:info,buyUp,goFloor,floorR:f=>f?R2():R1()||0,
    ready(){heal();below();key=own();lastR=E.R},
    tick(dt){if(sure>0)sure-=dt;const B=E.bd;
      // 계단을 옮겼으면 다른 층 계단도 같은 자리로(들어갈 수 있을 때만)
      if(lastR===E.R&&!E.sel&&!(B&&B.busy)){const k=own();if(k!==key){key=k;const q=stairOf(E.R),O=E.h.up?R1():R2(),ho=E.h.up?HMr[E.h.up]:h2(),o=stairOf(O);if(q&&o){const n={...o,x:q.x,y:q.y,r:(q.r+2)%4,...(q.wd?{wd:q.wd}:{})};if(n.x!==o.x||n.y!==o.y||n.r!==o.r){const of=feet(ho,O,o)[0];if(good(ho,O,n,o,shut(ho.up?{...ho,s0:of}:ho,O)))Object.assign(o,n)}E.save()}}}
      visit();hole();ui();fade(dt)},
    wipe(){drop();key=''},
    leftHome(){const o=H();if(o)o.at=base(o.at);F=null;if(veil)veil.remove()},
    use,pose,keep:i=>{if(!isS(i))return 0;AU.p('bad',.4);toast(SAY.keep);return 1}}}
