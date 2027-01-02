// 물건 겉모습: 쇠, 나무, 천, 칠한 것이 서로 다르게 보이게 결과 윤기와 모서리 빛과 닿는 그늘만 얹음. 모양과 색은 그대로
// 물건에만 듣게 하려고 점마다 적힌 재질 번호 k 에 .25 를 더해 표시함(음식과 사람은 표시가 없어서 안 바뀜)
// 느린 폰에서는 게임의 fdQ 스위치(world.js)를 따라 꺼짐. 주소에 ?thing=0 을 붙이면 끈 모습. 숫자는 이 표에만
import * as T from 'three';
export const TL={steel:.13,lamp:.30,   // 쇠: 솔질 결 진하기, 비치는 등불
  enamel:.17,speck:.12,wood:.10,paint:.05,       // 칠한 쇠와 도자기, 하얀 상판 돌가루, 니스 칠한 나무, 그냥 칠에 비치는 등불
  edge:.20,foot:.30,                   // 모서리 밝게, 바닥에 닿는 곳 어둡게
  quilt:.22,fuzz:.28,                  // 이불 누빔, 천 가장자리 보풀 빛
  drop:.50};                           // 물건 밑 그늘 진하기
export const thOn={value:1};
const SKIP=/^(mk_|fry_|cf_|wf_|mcav|mf_|it_|bagc_|p_|pn_|pt_|pv_|hm_|hb_|ic_|wt_)/,GEO=/^(kb_|st_(?!m\d|a\d|t\d|bu$|ro$)|tb\d|ts\d|cw_|cd_|ct_|bed\d|hd_|pk_bx|chair|stool|kiosk|tray$|basket$|safe|wheel|gas|moldlid|arm_|cab$|lamp$|radio|d_|au\d|paddle|press)/;
export const TF={v:0,
  // 하얀 조리대 몸통이 천으로 적혀 있어 뜨개질 무늬가 보이던 것은 법랑으로 바로잡음
  kind:(n,k)=>k>7.5||!GEO.test(n)?k:k===5&&/^kb_(?!basket|tray)/.test(n)?7.25:k===5&&/^bed/.test(n)?5.35:k+.25, // 5.35 는 이불(누빔)
  make(k,f){const o=TF.v;TF.v=SKIP.test(k)?0:.25;try{return f().geo()}finally{TF.v=o}},
  run(f){const o=TF.v;TF.v=.25;try{return f()}finally{TF.v=o}}};
const n=x=>{const s=String(x);return /[.e]/.test(s)?s:s+'.'};
const HEAD=`
uniform float uTL;float tg,tS;vec3 tW;
`;
const COL=`else if(tg>.5&&kd>3.5&&kd<6.5){vec3 a=abs(vON);vec2 u=a.y>.5?vOP.xz:a.x>.5?vOP.zy:vOP.xy;
  if(kd<4.5){gD=texture2D(tM,vec2(u.x*.13,u.y*1.7)).g*.6+texture2D(tM,vec2(u.x*.23+.3,u.y*.9)).b*.4;diffuseColor.rgb*=1.+(gD-.5)*${n(TL.steel*2)};}
  else{gD=.5;if(kd<5.5){gD=tri(1,.9);diffuseColor.rgb*=.84+.32*gD;
    if(fract(vK+.5)>.8&&a.y>.5){float sa=max(vColor.r,max(vColor.g,vColor.b))-min(vColor.r,min(vColor.g,vColor.b));if(sa>.12){vec2 d=vec2(u.x+u.y,u.x-u.y)*5.2,f=abs(fract(d)-.5);float ew=fwidth(d.x)*.7,e=max(smoothstep(.45-ew,.5,f.x),smoothstep(.45-ew,.5,f.y)),b=(1.-4.*f.x*f.x)*(1.-4.*f.y*f.y);diffuseColor.rgb*=1.+${n(TL.quilt)}*(b*.8-.35)-.22*e;}}}}}
 else if(tg>.5&&(kd<.5||kd>6.5&&kd<7.5)){gD=.5;if(vON.y>.9&&vOP.y>.43&&vOP.y<.52&&min(vColor.r,min(vColor.g,vColor.b))>.42){vec2 w=vOP.xz*58.,c=floor(w);float h=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5),k=clamp(1.3-fwidth(w.x+w.y),0.,1.);vec2 o=w-c-.5;float d=step(.74,h)*(1.-smoothstep(.05,.10+.5*(h-.74),dot(o,o)));diffuseColor.rgb*=1.+${n(TL.speck)}*k*d*(h>.9?1.:-2.2)+(texture2D(tM,vOP.zx*.55).r-.5)*.07;}}`;
// 비스듬한 면과 모서리, 바닥 쪽 그늘, 비치는 등불
const MAT=`
 if(tg>.5&&kd<7.5){vec3 dp=fwidth(vViewPosition);float cv=length(fwidth(vNormal))/max(length(dp),1e-5);float e=smoothstep(14.,46.,cv)*max(vON.y*.6+.4,0.);
  diffuseColor.rgb*=1.+${n(TL.edge)}*e;
  diffuseColor.rgb*=1.-${n(TL.foot)}*exp(-max(vOP.y,0.)*15.)*(1.-smoothstep(.4,.8,abs(vON.y)));
  tS=kd<.5?${n(TL.paint)}:kd<3.5?${n(TL.wood)}:kd<4.5?${n(TL.lamp)}:kd<5.5?0.:kd<6.5?.06:${n(TL.enamel)};
  roughnessFactor=kd<.5?.58:kd<3.5?.50+.25*(1.-gD):kd<4.5?.30+.14*gD:kd<5.5?.95:kd<6.5?.50:.27;}
`;
const LIT=`if(tS>0.||tg>.5&&kd>4.5&&kd<5.5){vec3 vv=normalize(vViewPosition);float nv=clamp(dot(vv,normal),0.,1.);
 if(kd>4.5&&kd<5.5)outgoingLight+=diffuseColor.rgb*${n(TL.fuzz)}*pow(1.-nv,2.5);
 else{vec3 wp=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition,rw=(vec4(reflect(-vv,normal),0.)*viewMatrix).xyz;
  if(rw.y>.05){vec2 p=wp.xz+rw.xz/rw.y*2.6;float st=kd>3.5&&kd<4.5?1.:0.;
   vec2 q=vec2(fract(p.x/3.1+.5)-.5,fract(p.y/3.4+.1)-.5);
   float l=exp(-q.x*q.x*mix(70.,26.,st))*mix(exp(-q.y*q.y*60.),.55+.45*cos(q.y*6.283),st);
   outgoingLight+=vec3(1.,.95,.86)*l*tS*mix(1.,.55+.9*gD,st)*(.55+.45*diffuseColor.rgb)*smoothstep(.05,.5,rw.y);}
  }}
#include <opaque_fragment>`;
const P=[
['varying vec3 vON;',HEAD+'varying vec3 vON;'],
['float kd=floor(vK+.5);','float kd=floor(vK+.5);tg=uTL*step(.6,fract(vK+.5));tS=0.;'],
['else if(kd>4.5&&kd<5.5){gD=tri(1,.9)',COL+'else if(kd>4.5&&kd<5.5){gD=tri(1,.9)'],
['#include <normal_fragment_maps>',MAT+'#include <normal_fragment_maps>'],
['#include <opaque_fragment>',LIT]];
let gate=null,off=0;
export function thingLook(sh,q){if(q)gate=q;let g=sh.fragmentShader;for(const[a,b]of P){if(g.split(a).length!==2)return console.warn('물건 윤기 못 끼움',a),0;g=g.replace(a,()=>b)}
  sh.uniforms.uTL=off?{value:0}:gate||thOn;sh.fragmentShader=g;return 1}
if(typeof location!=='undefined'&&new URLSearchParams(location.search).get('thing')==='0')off=1;

// ── 물건 밑 그늘: 모형의 바닥 쪽 점을 작은 칸에 찍고 번지게 해서 한 번만 만듦(그림 파일 없음). 물건에 붙어 다님
const DM=new T.MeshBasicMaterial({color:'#000000',vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),DG=new WeakMap;
export function drop(geo,o={}){if(off)return new T.Group;let g=DG.get(geo);if(!g)DG.set(geo,g=dropGeo(geo,o));const m=new T.Mesh(g,DM);m.renderOrder=1;m.userData.drop=1;m.raycast=()=>{};return m}
function dropGeo(geo,{h=.05,pad=.06,k=1,N=20,up=.003}){const P=geo.attributes.position,I=geo.index,n=I?I.count:P.count,at=i=>I?I.getX(i):i;geo.computeBoundingBox();const b=geo.boundingBox,y0=b.min.y,x0=b.min.x-pad,z0=b.min.z-pad,w=(b.max.x-b.min.x+2*pad)/N,d=(b.max.z-b.min.z+2*pad)/N,M=N+1;let A=new Float32Array(M*M);
  const hit=(x,y,z)=>{const i=Math.round((x-x0)/w),j=Math.round((z-z0)/d),v=Math.exp(-(y-y0)/h);if(i>=0&&j>=0&&i<M&&j<M&&v>A[j*M+i])A[j*M+i]=v},v=[0,1,2].map(()=>new T.Vector3);
  for(let i=0;i<n;i+=3){for(let j=0;j<3;j++)v[j].fromBufferAttribute(P,at(i+j));if(Math.min(v[0].y,v[1].y,v[2].y)>y0+h*4)continue;const q=Math.min(40,Math.ceil(Math.max(v[0].distanceTo(v[1]),v[1].distanceTo(v[2]),v[2].distanceTo(v[0]))/Math.min(w,d))+1);for(let a=0;a<=q;a++)for(let c=0;c<=q-a;c++){const s=a/q,t=c/q,r=1-s-t;hit(v[0].x*r+v[1].x*s+v[2].x*t,v[0].y*r+v[1].y*s+v[2].y*t,v[0].z*r+v[1].z*s+v[2].z*t)}}
  const blur=(r,dx,dz)=>{const B=new Float32Array(M*M);for(let j=0;j<M;j++)for(let i=0;i<M;i++){let s=0,t=0;for(let q=-r;q<=r;q++){const X=i+q*dx,Z=j+q*dz,e=r+1-Math.abs(q);t+=e;if(X>=0&&Z>=0&&X<M&&Z<M)s+=A[Z*M+X]*e}B[j*M+i]=s/t}A=B},rx=Math.max(1,Math.round(pad*.55/w)),rz=Math.max(1,Math.round(pad*.55/d));blur(rx,1,0);blur(rz,0,1);
  const p=[],c=[],ix=[];for(let j=0;j<M;j++)for(let i=0;i<M;i++){const e=i&&j&&i<N&&j<N?1:0;p.push(x0+i*w,y0+up,z0+j*d);c.push(0,0,0,Math.min(1,A[j*M+i]*1.15)*TL.drop*k*e)}
  const al=i=>c[i*4+3];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*M+i,e=a+1,f=a+M,g=f+1;if(al(a)+al(e)+al(f)+al(g)>.02)ix.push(a,f,e,e,f,g)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4));g.setIndex(ix);return g}
const ON=/^(tb\d|ts\d|chair|stool|kiosk|ig_cold)$/;
export const ground=(n,m)=>{if(ON.test(n))m.add(drop(m.geometry,{h:.09,pad:.16,k:1,N:26,up:.032}));return m};
// ── 화분 잎: 지금 덩어리와 색은 그대로 두고 겉에 잎을 입힘. 덩어리는 잎 사이로 어둡게만 보임
export function bush(m,B){let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,C=new T.Color,S=new T.Vector3,X=new T.Vector3,Z=new T.Vector3,p=[],nn=[],c=[];
  for(const[col,R,x,y,z,sy]of B){C.set(col);m.sph('#'+C.clone().multiplyScalar(.66).getHexString(),R*.90,x,y,z,{s:[1,sy,1],seg:9,seg2:6,kd:0});
    for(let i=0,L=19;i<L;i++){const u=1-(i+.5)/L*1.55,a=i*2.39996+x*9,q=Math.sqrt(Math.max(0,1-u*u));S.set(Math.cos(a)*q,u,Math.sin(a)*q);const px=x+S.x*R*.92,py=y+S.y*R*sy*.92,pz=z+S.z*R*.92;
      if(B.some(([,R2,x2,y2,z2,s2])=>(x2!==x||z2!==z)&&((px-x2)/R2)**2+((py-y2)/R2/s2)**2+((pz-z2)/R2)**2<.72))continue;
      // 잎 하나: 바깥으로 눕고 끝이 조금 들린 뾰족한 타원, 가운데가 접힘
      Z.set(S.x*.6+(rnd()-.5)*.9,-.5+rnd()*.35,S.z*.6+(rnd()-.5)*.9).normalize();X.crossVectors(S,Z).normalize();Z.crossVectors(X,S).addScaledVector(S,.16).normalize();
      const l=.135+rnd()*.035,w=l*.36,f=.94+rnd()*.26,pt=(k,q,h)=>[px+Z.x*l*k+X.x*w*q+S.x*h,py+Z.y*l*k+X.y*w*q+S.y*h,pz+Z.z*l*k+X.z*w*q+S.z*h],o=pt(-.5,0,0),t=pt(.55,0,-.010),mid=pt(.05,0,.004);
      for(const sd of[-1,1]){const e=pt(-.18,sd*.92,.012),e2=pt(.22,sd*.80,.008);for(const tr of[[o,e,mid],[mid,e,e2],[mid,e2,t]])for(const V of tr){p.push(...V);const N=[S.x+X.x*sd*.20,S.y+X.y*sd*.20+.12,S.z+X.z*sd*.20],ln=Math.hypot(...N);nn.push(N[0]/ln,N[1]/ln,N[2]/ln);const g=f*(V===o?.74:V===mid?.90:V===t?1.14:1.04);c.push(C.r*g,C.g*g,C.b*g)}}}}
  const g=new T.BufferGeometry,N=p.length/3;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('k',new T.BufferAttribute(new Float32Array(N),1));
  // 어느 쪽에서 봐도 보이게: 면을 바깥쪽으로 세움
  for(let i=0;i<N;i+=3){const a=new T.Vector3(...p.slice(i*3,i*3+3)),b=new T.Vector3(...p.slice(i*3+3,i*3+6)).sub(a),d=new T.Vector3(...p.slice(i*3+6,i*3+9)).sub(a),q=b.cross(d);if(q.x*nn[i*3]+q.y*nn[i*3+1]+q.z*nn[i*3+2]<0)for(const at of['position','normal','color']){const A=g.attributes[at].array;for(let j=0;j<3;j++){const t=A[i*3+3+j];A[i*3+3+j]=A[i*3+6+j];A[i*3+6+j]=t}}}
  m.g.push(g);return m}
