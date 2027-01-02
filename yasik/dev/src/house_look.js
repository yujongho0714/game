// 내 집과 골목 겉모습: 모양과 색은 그대로 두고 결(나무, 천, 벽, 풀, 벽돌), 재질마다 다른 거칠기, 바닥에 닿는 그늘만 얹음
// 그림은 a/hl.webp 한 장(R 나무, G 천과 벽, B 풀). 못 받으면 회색 한 점이라 결만 안 보임. 숫자는 이 표에만
// 느린 폰에서 models.js 의 fdQ 가 0 이 되면 가구, 건물, 차, 길은 옛 모습으로 돌아가고, 물건 밑 그늘은 남고, 방은 울퉁불퉁함만 빠짐(옛 재질보다 그림을 덜 읽음). 주소에 ?hl=0 을 붙이면 끈 모습
import * as T from 'three';
export const HL={
  ao:{wall:.40,floor:.44,rate:4.2,tone:'vec3(.40,.29,.30)'}, // 벽과 바닥이 만나는 구석
  foot:{px:44,pad:.42,near:.56,mid:.52,far:.32},             // 물건 밑 그늘: 한 칸을 몇 점으로, 둘레, 세기 셋
  round:.75,                                                 // 차 모서리 빛을 섞는 정도(0 이면 각진 그대로)
  lit:.50,                                                   // 골목 건물에서 불 켜진 창의 비율
};
const G1=new T.DataTexture(new Uint8Array([143,128,128,255]),1,1);G1.needsUpdate=true;
const tH={value:G1};let ld=0,sw={value:1};
const off=typeof location!=='undefined'&&/[?&]hl=0/.test(location.search);
export const hlOn=f=>{if(f)sw=f;return !off};
const tex=()=>{if(ld)return;ld=1;new T.TextureLoader().load('a/hl.webp?1',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;tH.value=t},undefined,()=>{ld=0})};
const inc=(s,a,b)=>{if(s.split(a).length!==2)throw Error('hl '+a);return s.replace(a,()=>b)};
// 셰이더 글자를 끼움. 하나라도 안 맞으면 옛 모습 그대로
function patch(m,key,U,V,F){m.onBeforeCompile=sh=>{const v=sh.vertexShader,f=sh.fragmentShader;try{let a=v,b=f;for(const[x,y]of V)a=inc(a,x,y);for(const[x,y]of F)b=inc(b,x,y);Object.assign(sh.uniforms,{tH,uQ:sw},U);sh.vertexShader=a;sh.fragmentShader=b}catch(e){console.warn(e);sh.vertexShader=v;sh.fragmentShader=f}};m.customProgramCacheKey=()=>'hl_'+key;return m}
const C='#include <common>',CF='#include <color_fragment>',RF='#include <roughnessmap_fragment>',MF='#include <metalnessmap_fragment>',NF='#include <normal_fragment_maps>',BV='#include <begin_vertex>',EF='#include <emissivemap_fragment>';
const FH=`uniform sampler2D tH;uniform float uQ;varying vec3 vP,vWN;float gH=0.,gR=-1.,gM=0.;vec3 gE=vec3(0.);
float h1(float a){return fract(sin(a*12.9898+4.1)*43758.5453);}
vec3 t3(vec3 p){vec3 a=abs(vWN);return texture2D(tH,a.y>=a.x&&a.y>=a.z?p.xz:a.x>a.z?p.zy:p.xy).rgb;}
`;
// 높낮이를 기울기로(화면 미분)
const BUMP=`#include <normal_fragment_maps>
 if(uQ>.5&&gH!=0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec2 dh=clamp(vec2(dFdx(gH),dFdy(gH)),-.02,.02);normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}`;
const RGH=`float roughnessFactor=roughness;if(gR>=0.)roughnessFactor=gR;`,MET=`float metalnessFactor=metalness;if(uQ>.5)metalnessFactor=gM;`,EMI=`#include <emissivemap_fragment>
 totalEmissiveRadiance+=gE;`;
const VH='attribute float k;varying float vK;varying vec3 vP,vWN;',VB='\nvK=k;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;';
// ── 방(바닥, 벽, 깔개, 마당)과 집 바깥 땅
const roomM=(key,U)=>patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0}),'room',U,[[C,C+'\n'+VH],[BV,BV+VB]],[
[C,C+'\nvarying float vK;uniform vec4 uR,uE;uniform float uO;\n'+FH],
[CF,CF+`
 {float kd=floor(vK+.5);vec3 wn=normalize(vWN);bool up=wn.y>.6;vec3 c=diffuseColor.rgb;float gn=step(max(c.r,c.b)*1.12,c.g);gR=kd<.5?.78:kd<3.5?.55:kd<4.5?.32:kd<5.5?.92:.34;if(kd>3.5&&kd<4.5)gM=.7;
 {
  if(kd>.5&&kd<3.5){bool fl=up&&vP.y<.03&&vP.y>-.2;vec2 g;if(fl){float rw=floor((vP.z-uR.z)/uE.w+.001);g=vec2(vP.x*.20+h1(rw)*5.,vP.z*.47+h1(rw+9.)*3.);}else g=kd<1.5?vec2(vP.x*.30,(vP.y+vP.z)*.6):kd<2.5?vec2(vP.z*.30,(vP.x+vP.y)*.6):vec2(vP.y*.30,(vP.x+vP.z)*.6);
   float w=texture2D(tH,g).r,l=texture2D(tH,g*.31+.4).g;c*=(.50+.86*w)*(.90+.20*l);c=mix(c,c*vec3(1.05,.98,.90),smoothstep(.5,.2,w));gR=fl?.50-.14*w:.62-.12*w;gH=w*.0030;
   if(fl){float e=fract((vP.z-uR.z)/uE.w);e=min(e,1.-e)*uE.w;float fw=fwidth(vP.z);c*=1.-.34*(1.-smoothstep(.004,.020+fw,e));}}
  else if(kd>4.5&&kd<5.5||kd<.5&&gn>.5&&c.g>c.r*1.7&&(uO>.5||vP.x>uR.y)){
   if(gn>.5&&up&&vP.y<.06&&(uO>.5||vP.x>uR.y+.06)){vec2 g=vP.xz*.42;float b=texture2D(tH,g).b,b2=texture2D(tH,vec2(g.y,-g.x)*.37+.21).b,l=texture2D(tH,vP.xz*.035).g,l2=texture2D(tH,vP.zx*.011+.3).g;float a=b*.62+b2*.38;c*=.36+1.28*a;c=mix(c,c*vec3(1.30,1.10,.70),smoothstep(.46,.60,l)*.45);c*=.80+.42*l2;gH=b*.030;gR=.95;}
   else if(gn>.5&&vP.y>-.3){vec3 q=t3(vP*.55);c*=.44+1.12*q.b;gH=q.b*.035;gR=.80;c*=.62+.38*smoothstep(-.05,.42,vP.y);}
   else{vec3 q=t3(vP*.62);float f=up?1.:.45;c*=1.-.34*f+.68*f*q.g;gH=q.g*.012*f;gR=.97;}}
  else if(kd<.5){vec3 q=t3(vP*.33),q2=t3(vP*.07);float br=smoothstep(.55,.80,min(c.r,min(c.g,c.b)));float s=uO>.5?1.:.30;c*=mix(1.,(.70+.60*q.g)*(.86+.28*q2.g),s*(1.-.6*br));gR=mix(.86,.52,br);gH=q.g*mix(.0045,.0008,br);}
  else if(kd>6.5){vec3 q=t3(vP*.16);vec2 tc=floor(vP.xz+.001);c*=.90+.20*q.g;if(up&&vP.y<.03)c*=.965+.07*h1(tc.x*7.1+tc.y*3.7);gR=.32+.12*q.g;}
  // 구석 그늘
  if(uO<.5&&vP.x>uR.x-.05&&vP.x<uR.y+.05&&vP.z>uR.z-.05&&vP.y<2.66&&vP.y>-.1){float dx=min(vP.x-uR.x,uR.y-vP.x),dz=vP.z-uR.z,r=${HL.ao.rate};float ao;if(up&&vP.y<.06)ao=(1.-${HL.ao.floor}*exp(-max(dx,0.)*r))*(1.-${HL.ao.floor}*exp(-max(dz,0.)*r));else{ao=1.-${HL.ao.wall}*exp(-max(vP.y,0.)*3.4);ao*=1.-${HL.ao.wall}*.8*exp(-max(abs(wn.z)>.6?dx:dz,0.)*3.6);}
   c*=mix(${HL.ao.tone},vec3(1.),ao);}
  // 집 바깥: 집 둘레 땅
  if(uO>.5&&up&&vP.y<.12){vec2 d=max(vec2(uE.x-vP.x,uE.z-vP.z),vec2(vP.x-uE.y,vP.z-uR.w));float e=length(max(d,0.));c*=mix(vec3(.34,.38,.48),vec3(1.),1.-.62*exp(-e*1.7));}
 }diffuseColor.rgb=c;}`],
[RF,RGH],[MF,MET],[NF,BUMP]]);
const RU={uR:{value:new T.Vector4(-3,3,-3,3)},uE:{value:new T.Vector4(0,0,0,.33)},uO:{value:0}},OU={uR:{value:new T.Vector4(0,0,0,0)},uE:{value:new T.Vector4(0,0,0,.33)},uO:{value:1}};
let RM=null,OM=null;
// m 은 models.js 의 Mk. 방 덩어리를 새 재질로(끄면 옛 재질)
export function roomMesh(m){if(off)return m.mesh();tex();RM=RM||roomM('in',RU);const o=m.mesh(RM);o.castShadow=o.receiveShadow=true;return o}
export const roomSet=(x0,x1,z0,z1,rh)=>{RU.uR.value.set(x0,x1,z0,z1);RU.uE.value.w=rh||.3333};
export function outMesh(m,e){if(off)return m.mesh();tex();OM=OM||roomM('out',OU);OU.uE.value.set(e.x0,e.x1,e.z0,.3333);OU.uR.value.w=e.z1;const o=m.mesh(OM);o.castShadow=o.receiveShadow=true;return o}
// ── 가구(hm.js 의 그림 입힌 재질). 종류 표: 1 천, 2 사기와 법랑, 3 가죽, 없으면 나무와 그 밖
const KD={sofa1:1,sofa2:1,bed1:1,bed2:1,mat:1,bunk:1,curtain:1,tent:1,swing:1,dog:1,fridge:2,toilet:2,basin:2,washer:2,bath:2,shower:2,sink:2,game:2,piano:2,cine:3};
export function furnGeo(g,n){const c=g.attributes.position.count;g.setAttribute('k',new T.BufferAttribute(new Uint8Array(c).fill(KD[n]||0),1));return g}
export const furnMat=m=>{if(off)return m;tex();return patch(m,'furn',{},[[C,C+'\n'+VH.replace('vP,vWN;','vP,vWN,vO;')],[BV,BV+VB.replace('vP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;','vP=position;vWN=normal;')]],[
[C,C+'\nvarying float vK;\n'+FH],
[CF,CF+`
 if(uQ>.5){float kd=floor(vK+.5);vec3 c=diffuseColor.rgb,s=sqrt(max(c,0.));float mx=max(s.r,max(s.g,s.b)),mn=min(s.r,min(s.g,s.b)),st=(mx-mn)/max(mx,.01),gr=s.g/max(s.r,.01),br=s.b/max(s.r,.01);
  float wd=step(s.g,s.r)*step(s.b,s.g)*smoothstep(.44,.52,gr)*(1.-smoothstep(.78,.84,gr))*smoothstep(.24,.36,st)*(1.-smoothstep(.62,.72,br));if(kd>.5&&kd<1.5)wd*=.55;if(kd>2.5)wd=0.;
  float wh=smoothstep(.72,.86,mn)*(1.-wd),dk=1.-smoothstep(.10,.20,mx);vec3 a=abs(vWN);
  vec2 g=a.y>.6?vec2(vP.x*.36,vP.z*.62):a.z>a.x?vec2(vP.y*.36,vP.x*.62):vec2(vP.y*.36,vP.z*.62);float w=texture2D(tH,g).r;vec3 q=t3(vP*.85);
  gR=.62;
  float cl=kd>.5&&kd<1.5?(1.-wd)*(1.-dk):0.;
  c*=mix(1.,.62+.66*w,wd*.75);gR=mix(gR,.50-.10*w,wd);gH+=w*.0022*wd;
  c*=mix(1.,.74+.52*q.g,cl*.8);gR=mix(gR,.96,cl);gH+=q.g*.0055*cl;
  if(kd>1.5&&kd<2.5)gR=mix(.27,gR,wd);if(kd>2.5){gR=.36+.16*q.g;gH+=q.g*.004;}
  gR=mix(gR,.30,dk*(1.-cl));gR=mix(gR,min(gR,.34),wh*(1.-cl));
  c*=mix(vec3(.50,.42,.44),vec3(1.),smoothstep(-.10,.26,vP.y)*.55+.45);
  diffuseColor.rgb=c;}`],
[RF,RGH.replace('if(gR>=0.)','if(uQ>.5)')],[NF,BUMP],
['#include <opaque_fragment>',`if(uQ>.5&&vK>.5&&vK<1.5){float f=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*f*.28;}
#include <opaque_fragment>`]])};
// ── 물건 밑 그늘: 모형을 위에서 내려다본 꼴을 한 번 그려 흐리게 함. 다리는 점으로, 통짜는 넓게
const FC={},fM={},PG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const blur=(a,w,h,r)=>{r=Math.max(1,Math.round(r));const o=new Float32Array(a.length),n=2*r+1;for(let p=0;p<2;p++){for(let y=0;y<h;y++){let s=0;for(let x=-r;x<w;x++){if(x+r<w)s+=a[y*w+x+r];if(x-r-1>=0)s-=a[y*w+x-r-1];if(x>=0)o[y*w+x]=s/n}}for(let x=0;x<w;x++){let s=0;for(let y=-r;y<h;y++){if(y+r<h)s+=o[(y+r)*w+x];if(y-r-1>=0)s-=o[(y-r-1)*w+x];if(y>=0)a[y*w+x]=s/n}}}return a};
function foot(o,sc,pw){o.updateMatrixWorld(true);const iv=o.matrixWorld.clone().invert(),A=[],b=new T.Box3,v=new T.Vector3,m4=new T.Matrix4;
  o.traverse(q=>{if(!q.isMesh||!q.geometry||q.userData.hf||q.material&&(q.material.transparent||q.material.isMeshBasicMaterial))return;const p=q.geometry.attributes.position,ix=q.geometry.index;m4.multiplyMatrices(iv,q.matrixWorld);const P=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4).multiplyScalar(sc);P.set([v.x,v.y,v.z],i*3);b.expandByPoint(v)}const nn=q.geometry.attributes.normal,N=new Float32Array(p.count);for(let i=0;i<p.count;i++)N[i]=v.fromBufferAttribute(nn,i).transformDirection(m4).y;A.push([P,ix?ix.array:null,N])});if(!A.length)return null;
  const S=HL.foot,pd=S.pad,K=Math.min(S.px,230/Math.max(b.max.x-b.min.x,b.max.z-b.min.z)),x0=b.min.x-pd,z0=b.min.z-pd,w=Math.ceil((b.max.x-b.min.x+2*pd)*K),h=Math.ceil((b.max.z-b.min.z+2*pd)*K),H=new Float32Array(w*h).fill(9),F=new Float32Array(w*h).fill(9),y0=Math.max(0,b.min.y);
  for(const[P,I,N]of A){const n=I?I.length:P.length/3;for(let i=0;i<n;i+=3){const t=[0,1,2].map(j=>{const a=(I?I[i+j]:i+j)*3;return[(P[a]-x0)*K,(P[a+2]-z0)*K,P[a+1]]}),y=Math.min(t[0][2],t[1][2],t[2][2])-y0;if(y>1.3)continue;const fl=y<.12&&N[I?I[i]:i]>.5;const X0=Math.max(0,Math.floor(Math.min(t[0][0],t[1][0],t[2][0]))),X1=Math.min(w-1,Math.ceil(Math.max(t[0][0],t[1][0],t[2][0]))),Z0=Math.max(0,Math.floor(Math.min(t[0][1],t[1][1],t[2][1]))),Z1=Math.min(h-1,Math.ceil(Math.max(t[0][1],t[1][1],t[2][1]))),e=(a,c,x,z)=>(c[0]-a[0])*(z-a[1])-(c[1]-a[1])*(x-a[0]),sg=e(t[0],t[1],t[2][0],t[2][1])<0?-1:1;
    for(let z=Z0;z<=Z1;z++)for(let x=X0;x<=X1;x++){if(H[z*w+x]<=y&&!(fl&&F[z*w+x]>y))continue;const X=x+.5,Z=z+.5;if(e(t[0],t[1],X,Z)*sg>=-1&&e(t[1],t[2],X,Z)*sg>=-1&&e(t[2],t[0],X,Z)*sg>=-1||X1-X0<2&&Z1-Z0<2){if(H[z*w+x]>y)H[z*w+x]=y;if(fl&&F[z*w+x]>y)F[z*w+x]=y}}}}
  const f=(c,r,k)=>{const a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=Math.exp(-Math.max(0,H[i])*c);return[blur(a,w,h,r*K),k]},L=[f(16,.035,S.near),f(3.2,.09,S.mid),f(1.5,.17,S.far)],D=new Uint8Array(w*h*4),low=blur(F.map(y=>y<.08?1:0),w,h,1); // 낮은 윗면(등 받침, 텐트 바닥)에는 안 묻게
  for(let z=0;z<h;z++)for(let x=0;x<w;x++){const i=z*w+x;let q=1;for(const[a,k]of L)q*=1-Math.min(1,a[i])*k;const ed=Math.min(1,Math.min(x,z,w-1-x,h-1-z)/(.14*K));D[((h-1-z)*w+x)*4+3]=Math.round(255*(1-q)*ed*pw*(1-Math.max(0,Math.min(1,(low[i]-.55)/.4))))}
  const t=new T.DataTexture(D,w,h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return{t,w:w/K,h:h/K,x:x0+w/K/2,z:z0+h/K/2}}
const fMat=t=>{const m=new T.MeshBasicMaterial({map:t,color:'#180a10',transparent:true,depthWrite:false,toneMapped:false});return m};
// o: 물건(원점이 바닥), k: 같은 모양끼리 나눠 쓸 이름, y: 그늘 높이, sc: 물건이 늘어난 배율
export function footOn(o,k,y=.03,sc=1,pw=1){if(off||o.userData.hf)return o;try{let f=FC[k];if(f===undefined){f=FC[k]=foot(o,sc,pw);if(f)f.m=fMat(f.t)}if(!f)return o;const q=new T.Mesh(PG,f.m);q.scale.set(f.w/sc,1,f.h/sc);q.position.set(f.x/sc,y/sc,f.z/sc);q.renderOrder=-1;q.name='hf';q.userData.hf=1;q.raycast=()=>{};o.add(q);o.userData.hf=q}catch(e){FC[k]=null;console.warn(e)}return o}
// 집 가구 하나에. 깔개는 낮게
const NO=['dig','stair','shelf','tv3'];
export const furnFoot=(g,t)=>{const r=t==='rug1'||t==='rug2';return NO.includes(t)||/^stair/.test(t)?g:footOn(g,'h_'+t,r?.005:.034,1,r?.55:1)};
// ── 골목 건물과 차: 그림판의 칸 번호로 재질을 알아냄
// 1 벽, 2 흰 테, 3 유리, 4 지붕과 띠, 5 창 안쪽, 6 등, 7 차 칠, 8 바퀴, 9 앞등, 10 뒷등, 11 쇠, 12 차 유리, 13 문과 차양처럼 벽이 아닌 것
// hk = 종류, 창마다 다른 수, 조각 안 가로, 세로
export function kitGeo(g,n){if(off)return g;const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index.array,c=P.count,f=new Int32Array(c).map((_,i)=>i),r=x=>{while(f[x]!==x)x=f[x]=f[f[x]];return x},car=n.startsWith('car'),bd=n.startsWith('building');
  for(let i=0;i<I.length;i+=3){const a=r(I[i]);f[r(I[i+1])]=a;f[r(I[i+2])]=a}const S={};for(let i=0;i<c;i++){const q=S[r(i)]||(S[r(i)]={n:0,a:[9,9,9],b:[-9,-9,-9],l:[]});q.n++;q.l.push(i);[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,j)=>{q.a[j]=Math.min(q.a[j],v);q.b[j]=Math.max(q.b[j],v)})}
  if(car){ // 바퀴가 땅에 묻혀 있던 것을 올리고, 맞닿은 면끼리 빛을 조금 섞어 모서리를 둥글게 보이게
    const Q={},K=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>Math.round(v*500)).join();for(let i=0;i<c;i++){const q=Q[K(i)]||(Q[K(i)]=[0,0,0]);q[0]+=N.getX(i);q[1]+=N.getY(i);q[2]+=N.getZ(i)}
    const M=new Int8Array(c*3);for(let i=0;i<c;i++){const q=Q[K(i)],l=Math.hypot(...q)||1,v=new T.Vector3(N.getX(i)+q[0]/l*HL.round,N.getY(i)+q[1]/l*HL.round,N.getZ(i)+q[2]/l*HL.round).normalize();M.set([v.x*127,v.y*127,v.z*127],i*3)}g.setAttribute('normal',new T.BufferAttribute(M,3,true));
    for(let i=0;i<c;i++)P.setY(i,P.getY(i)+.058)}const A=new Float32Array(c*4);for(const q of Object.values(S)){const w=Math.max(q.b[0]-q.a[0],q.b[2]-q.a[2]),h=q.b[1]-q.a[1],rn=Math.abs(Math.sin(Math.round((q.a[0]+q.b[0])*4.2)*12.9+Math.floor(q.a[1]/.72)*78.2+Math.round(q.b[2]*3)*3.1)*43758.5)%1;for(const i of q.l){const x=Math.floor(U.getX(i)*8),y=Math.floor(U.getY(i)*8),gl=x<2&&y>5;let k;
      if(car)k=gl?12:x===4&&y<2||x===0&&y<2?8:x===1&&y<2?9:x===6&&y>3&&y<6?10:x===2&&y<2?11:x===2&&y===7?9:7;
      else if(bd)k=gl?3:x===1&&y<2?2:x===2&&y<2?4:w>.6&&h>.3?1:q.n<=6&&w<.34&&h<.5&&Math.abs(N.getY(i))<.3?w>.07&&h>.05&&(x===2||x===4||x===7)&&y>1&&y<4?5:13:x===5&&y<2||x===6&&y<2&&q.n<=40||h<.25?13:1;
      else k=x===3&&y>1&&y<4?6:4;A.set([k,rn,(w>1e-4?(q.b[0]-q.a[0]>q.b[2]-q.a[2]?P.getX(i)-q.a[0]:P.getZ(i)-q.a[2])/w:0),h>1e-4?(P.getY(i)-(car?.058:0)-q.a[1])/h:0],i*4)}}
  g.setAttribute('hk',new T.BufferAttribute(A,4));return g}
let SM=null;
export function kitMat(base){if(off)return base;tex();if(SM)return SM;const m=SM=new T.MeshStandardMaterial({map:base.map,color:base.color,roughness:.72,metalness:0,envMapIntensity:1.6});return patch(m,'kit',{},[[C,C+'\nattribute vec4 hk;varying vec3 vP,vWN,vW;varying vec4 vK2;varying float vH;'],[BV,BV+'\nvK2=hk;{mat3 M=mat3(modelMatrix);float s=length(M[1]);vP=position*s;vWN=normal;vW=(modelMatrix*vec4(position,1.)).xyz;vH=fract(sin(modelMatrix[3].x*3.7+modelMatrix[3].z*1.3)*437.5);}']],[
[C,C+'\nvarying vec4 vK2;varying vec3 vW;varying float vH;\n'+FH],
[CF,CF+`
 if(uQ>.5){float kd=floor(vK2.x+.5);vec3 c=diffuseColor.rgb,wn=normalize(vWN),a=abs(wn);vec3 q=t3(vP*.23);gR=.80;float up=smoothstep(.6,.9,wn.y);
  if(kd<1.5){float u=a.x>a.z?vP.z:vP.x,v=vP.y;vec2 b=vec2(u/.215,v/.082);float rw=floor(b.y);b.x+=.5*mod(rw,2.);vec2 id=vec2(floor(b.x),rw),f=fract(b),d=min(f,1.-f)*vec2(.215,.082);float px=max(fwidth(v),fwidth(u)),ln=1.-smoothstep(.004,.009+px,min(d.x,d.y)),fd=1.-smoothstep(.030,.070,px);fd*=1.-up;
   float tn=h1(id.x*3.1+id.y*17.7);c*=mix(1.,(.80+.38*tn)*(1.-.40*ln),fd);c*=.80+.40*q.g;gH=-(ln*.010*fd)+q.g*.003;gR=.88;}
  else if(kd<2.5){c*=.84+.32*q.g;gR=.66;gH=q.g*.004;}
  else if(kd<3.5||kd>4.5&&kd<5.5){float rn=fract(vK2.y+vH),on=step(${1-HL.lit},rn),r2=fract(rn*7.3);vec2 e=vK2.zw;float cu=r2>.45?smoothstep(.17,.25,min(e.x,1.-e.x)):1.;gR=.14;
   gE=on*mix(vec3(1.,.40,.10),vec3(1.,.55,.20),r2)*(.34+.62*smoothstep(1.1,.15,length((e-vec2(.5,.62))*vec2(1.1,.9))))*mix(.42,1.,cu)*(.75+.4*r2);c*=1.-.6*on;}
  else if(kd<4.5){c*=.76+.46*q.g;gR=.90;gH=q.g*.006;}
  else if(kd<6.5){gE=vec3(1.,.74,.36)*1.1;}
  else if(kd<7.5){gR=.26;c*=.90+.16*q.g;}
  else if(kd<8.5)gR=.92;
  else if(kd<9.5){gR=.18;gE=c*.55;}
  else if(kd<10.5){gR=.2;gE=c*.45;}
  else if(kd>11.5&&kd<12.5){gR=.10;c*=.42+.5*vK2.w;}
  else if(kd>12.5){c*=.82+.36*q.g;gR=.6;}
  else{gR=.28;gM=.6;}
  if(kd<5.5||kd>12.5)c*=mix(vec3(.40,.42,.56),vec3(1.),1.-.55*exp(-max(vW.y,0.)*1.5));
  else if(kd>6.5)c*=.55+.45*smoothstep(.05,.55,vW.y);
  diffuseColor.rgb=c;}`],
[RF,RGH.replace('if(gR>=0.)','if(uQ>.5)')],[MF,MET],[NF,BUMP],[EF,EMI],
['#include <opaque_fragment>',`if(uQ>.5){float kd=floor(vK2.x+.5);if(kd==3.||kd==7.||kd==11.||kd==12.){vec3 V=normalize(vViewPosition),rw=(vec4(reflect(-V,normal),0.)*viewMatrix).xyz;float fr=.06+.94*pow(1.-clamp(dot(V,normal),0.,1.),4.),k=kd==3.?.5:kd==7.?.6:1.;
 outgoingLight+=k*(fr*mix(vec3(.10,.08,.09),vec3(.30,.36,.58),smoothstep(-.1,.7,rw.y))+(kd==12.?.10:.05)*vec3(.55,.65,1.)*smoothstep(.25,.8,rw.y)+vec3(1.,.72,.42)*.55*pow(max(dot(rw,normalize(vec3(-vW.x*.5,3.,4.-vW.z*.2))),0.),38.));}}
#include <opaque_fragment>`]])}
const KF=/^(car_|bench|box_|trash|dumpster|firehydrant|streetlight|bush|crate$|crate_onions)/;
export function kitFoot(m,n,s){return KF.test(n)?footOn(m,'k_'+n+'|'+s.toFixed(1),.035,s):m}
// 아스팔트 길: 밋밋한 판에 알갱이와 얼룩
export const roadMat=m=>{if(off)return m;tex();return patch(m,'road',{},[[C,C+'\nvarying vec3 vP,vWN;'],[BV,BV+'\nvP=(modelMatrix*vec4(position,1.)).xyz;vWN=vec3(0.,1.,0.);']],[
[C,C+'\n'+FH],[CF,CF+`
 if(uQ>.5){float a=texture2D(tH,vP.xz*.42).g,b=texture2D(tH,vP.zx*.071+.2).g,d=texture2D(tH,vP.xz*.019+.6).g;diffuseColor.rgb*=(.62+.76*a)*(.78+.44*b);gH=a*.012;gR=mix(.95,.42,smoothstep(.56,.66,d+(b-.5)*.3));}`],
[RF,RGH],[NF,BUMP]])};
// 깔개도 방과 같은 재질, 계단 구멍을 뚫을 재질(구멍 값은 room_homeup.js 가 넣음)
export const rugLook=m=>{if(!off){tex();RM=RM||roomM('in',RU);m.material=RM}return m};
export const roomHole=()=>off?null:(tex(),roomM('hole',RU));
export const isRoom=m=>!!RM&&m===RM;
