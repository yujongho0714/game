import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import idx from './kit.json';
import blx from './bl.json';
import vtx from './vt.json';
import fdx from './fd.json';
import fd2x from './fd2.json';
import fd3x from './fd3.json';
import fd4x from './fd4.json';
import {MENU,SHOPDEF} from './shops.js';
let blBuf0=null,vtBuf=null,fdBuf=null,fd2B=null,fd3B=null,fd4B=null;const blG={};
// 블렌더로 만든 모형. pal 을 주면 붕어빵처럼 익은 정도(0~1)를 두 색 사이로 칠함
export function blGeo(n,pal){const key=n+(pal||'');if(blG[key])return blG[key];const d=blx[n]||fdx[n]||fd2x[n]||fd3x[n]||fd4x[n]||vtx[n],blBuf=blx[n]?blBuf0:fdx[n]?fdBuf:fd2x[n]?fd2B:fd3x[n]?fd3B:fd4x[n]?fd4B:vtBuf,g=new T.BufferGeometry,N=new Float32Array(d.v*3),C=new Float32Array(d.v*3),n8=new Int8Array(blBuf,d.n,d.v*3),q=new Uint8Array(blBuf,d.q,d.v*3),k=new Float32Array(d.v),k8=new Uint8Array(blBuf,d.k,d.v),c=new T.Color,a=pal&&new T.Color(pal[0]),b=pal&&new T.Color(pal[1]);
  for(let i=0;i<d.v;i++){k[i]=k8[i];for(let j=0;j<3;j++)N[i*3+j]=n8[i*3+j]/127;if(pal)c.copy(a).lerp(b,q[i*3]/255);else c.setRGB(q[i*3]/255,q[i*3+1]/255,q[i*3+2]/255,T.SRGBColorSpace);C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(blBuf.slice(d.p,d.p+d.v*12)),3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('k',new T.BufferAttribute(k,1));g.setIndex(new T.BufferAttribute(new Uint16Array(blBuf.slice(d.i,d.i+d.c*2)),1));return blG[key]=g}
export const bl=(n,pal)=>{const m=new T.Mesh(blGeo(n,pal),VM);m.castShadow=m.receiveShadow=true;return m};
// 재질 하나로 찰흙·나무·쇠·천·무쇠·윤기 나는 음식을 표현(점마다 번호 k)
export const VM=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0});
const U={tM:{value:null}};
export const patchMat=m=>{m.onBeforeCompile=sh=>{sh.uniforms.tM=U.tM;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float k;varying float vK;varying vec3 vOP;varying vec3 vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvK=k;vOP=position;vON=normal;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D tM;varying float vK;varying vec3 vOP;varying vec3 vON;float gD;
float tri(int c,float sc){vec3 a=pow(abs(vON),vec3(4.));a/=a.x+a.y+a.z;vec3 X=texture2D(tM,vOP.zy*sc).rgb,Y=texture2D(tM,vOP.xz*sc).rgb,Z=texture2D(tM,vOP.xy*sc).rgb;vec3 q=X*a.x+Y*a.y+Z*a.z;return c==0?q.r:q.b;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
 float kd=floor(vK+.5);if(kd>.5&&kd<3.5){vec3 p=vOP;vec3 a=abs(vON);float g=kd<1.5?p.x:kd<2.5?p.z:p.y;float c=kd<1.5?(a.y>.5?p.z:p.y):kd<2.5?(a.y>.5?p.x:p.y):p.x+p.z;gD=texture2D(tM,vec2(g*.38+c*.05,c*.95)).g;diffuseColor.rgb*=.46+1.0*gD;}
 else if(kd>4.5&&kd<5.5){gD=tri(1,.9);diffuseColor.rgb*=.84+.32*gD;}else if(kd<.5||kd>6.5){gD=tri(0,1.3);diffuseColor.rgb*=.95+.10*gD;}else{gD=tri(0,2.2);diffuseColor.rgb*=.8+.4*gD;}`)
  .replace('#include <roughnessmap_fragment>',`float roughnessFactor=kd<.5?.78:kd<3.5?.62+.2*(1.-gD):kd<4.5?.3+.18*gD:kd<5.5?.92:kd<6.5?.42+.25*gD:.34+.12*gD;`)
  .replace('#include <metalnessmap_fragment>',`float metalnessFactor=kd>3.5&&kd<4.5?.75:kd>5.5&&kd<6.5?.45:0.;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float hh=gD*(kd<.5?.0012:kd<3.5?.012:kd<4.5?.001:kd<5.5?.005:.004);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}`)};return m};patchMat(VM);
export const VMD=patchMat(new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0,color:'#8a8a92'}));
const KIND={};const kset=(k,l)=>l.split(' ').forEach(c=>KIND['#'+c]=k);
kset(1,'b9733c c47f45 8f5328 7c4521 c98b4a d9a35e e2a45f a8744b b27d52 a06d45 8a4b2a 6b3d22 4a2b1a 7d4d2c 88552f 744526 6e4426 a5713f 8f5f36 9c6a42');kset(4,'c3c9d2 9aa3b0 aeb5c0 e8ebef d9dde2 c9ced6 d5d9e2 f2f4f6 8d96a3 8f98a8');
kset(5,'ef5a2c c73f1b fff3df e8472f f0912d f5c93b 6fb552 2f9c8c 3b82d0 6a5bd0 d95c96 f4f1ea 3a3d4d 4a5070 f4ead6 e9dcc0');kset(6,'2b2f38 1d2027 363b46 454a55 3b404c');kset(7,'d98b3a a8601f efb04a cf8327 5a2430 6e2f3c 7d3a48 f7c948 ffdc6b ffe693 f3dfae c98a3d fbeec9 f0d9a4');
export const GLOW=new T.MeshBasicMaterial({vertexColors:true});
const kitMat={};let kitBuf=null;const kitGeo={};
export async function loadVault(){vtBuf=vtBuf||await fetch('a/vt.bin?'+Object.values(vtx).reduce((n,q)=>n+q.v,0)).then(r=>r.arrayBuffer())}
// 붕어빵 다음 가게들 모형은 가게 목록을 열 때 한 번만 받음
let moreP=null;export const moreOK=()=>!!fd3B;
export function loadMore(){return moreP||(moreP=Promise.all([['fd2',fd2x],['fd3',fd3x]].map(([f,x])=>fetch('a/'+f+'.bin?'+Object.values(x).reduce((n,q)=>n+q.v,0)).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}))).then(b=>{[fd2B,fd3B]=b}).catch(e=>{moreP=null;throw e}))}
export async function loadKit(base){[blBuf0,fdBuf,fd4B]=await Promise.all([['bl',blx],['fd',fdx],['fd4',fd4x]].map(([f,x])=>fetch(base+f+'.bin?'+Object.values(x).reduce((n,q)=>n+q.v,0)).then(r=>r.arrayBuffer())));U.tM.value=await new T.TextureLoader().loadAsync(base+'mat.png');U.tM.value.wrapS=U.tM.value.wrapT=T.RepeatWrapping;U.tM.value.anisotropy=4;const[b,r,c]=await Promise.all([fetch(base+'kit.bin').then(r=>r.arrayBuffer()),...['r','c'].map(t=>new T.TextureLoader().loadAsync(base+'tex_'+t+'.png'))]);
  kitBuf=b;for(const[k,t]of[['r',r],['c',c]]){t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.LinearFilter;t.generateMipmaps=false;kitMat[k]=new T.MeshStandardMaterial({map:t,roughness:.72})}
  kitMat.c.color.set('#b9b6cf')}
export function kit(n,s=.5){const d=idx[n];if(!kitGeo[n]){const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(kitBuf,d.p,d.v*3),3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(kitBuf,d.n,d.v*3),3,true));
    g.setAttribute('uv',new T.BufferAttribute(new Float32Array(kitBuf,d.u,d.v*2),2));g.setIndex(new T.BufferAttribute(new Uint16Array(kitBuf,d.i,d.c),1));kitGeo[n]=g}
  const m=new T.Mesh(kitGeo[n],kitMat[d.t]);m.scale.setScalar(s);m.castShadow=m.receiveShadow=true;return m}
// ── 색 입힌 도형을 한 덩어리로 합치는 도구
export class Mk{constructor(){this.g=[];this.m=new T.Matrix4()}
  add(geo,col,x=0,y=0,z=0,o={}){let g=geo.index?geo.toNonIndexed():geo.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
    const e=new T.Euler(o.rx||0,o.ry||0,o.rz||0),s=o.s?(Array.isArray(o.s)?o.s:[o.s,o.s,o.s]):[1,1,1];
    g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(e),new T.Vector3(...s)));
    const c=new T.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
    g.setAttribute('color',new T.BufferAttribute(a,3));let kd=o.kd??KIND[col]??0;if(kd===1){g.computeBoundingBox();const z=g.boundingBox.getSize(new T.Vector3);kd=z.x>=z.z&&z.x>=z.y?1:z.z>=z.y?2:3}
    g.setAttribute('k',new T.BufferAttribute(new Float32Array(n).fill(kd),1));this.g.push(g);return this}
  box(col,w,h,d,x,y,z,o={}){const r=Math.min(o.r??.03,w/2.01,h/2.01,d/2.01);return this.add(new RoundedBoxGeometry(w,h,d,2,r),col,x,y,z,o)}
  cyl(col,r1,r2,h,x,y,z,o={}){return this.add(new T.CylinderGeometry(r1,r2,h,o.seg||18),col,x,y,z,o)}
  sph(col,r,x,y,z,o={}){return this.add(new T.SphereGeometry(r,o.seg||16,o.seg2||12),col,x,y,z,o)}
  cap(col,r,l,x,y,z,o={}){return this.add(new T.CapsuleGeometry(r,l,5,12),col,x,y,z,o)}
  tor(col,r,t,x,y,z,o={}){return this.add(new T.TorusGeometry(r,t,8,o.seg||22,o.arc||Math.PI*2),col,x,y,z,o)}
  geo(){return mergeGeometries(this.g)}
  mesh(mat=VM){const m=new T.Mesh(this.geo(),mat);m.castShadow=m.receiveShadow=mat===VM;return m}}
const cache={};export function shared(k,f){if(!cache[k])cache[k]=f().geo();const m=new T.Mesh(cache[k],VM);m.castShadow=true;m.receiveShadow=true;return m}

// ── 붕어빵
function fishShape(){const s=new T.Shape();s.moveTo(-.2,.0);s.bezierCurveTo(-.2,.1,-.1,.135,.0,.125);s.bezierCurveTo(.02,.17,.08,.165,.09,.115);s.bezierCurveTo(.13,.09,.15,.06,.165,.045);
  s.bezierCurveTo(.2,.11,.27,.13,.285,.1);s.bezierCurveTo(.27,.05,.25,.02,.25,0);s.bezierCurveTo(.25,-.02,.27,-.05,.285,-.1);s.bezierCurveTo(.27,-.13,.2,-.11,.165,-.045);
  s.bezierCurveTo(.12,-.1,.02,-.135,-.05,-.125);s.bezierCurveTo(-.14,-.115,-.2,-.08,-.2,0);return s}
const FP={bean:['#6b2f0c','#cc7f30'],custard:['#d58f14','#ffe98c'],sweet:['#54247c','#c08ae0'],pz:['#a32c10','#ff8a3a'],raw:['#e3c78c','#f8e9c2'],burnt:['#120c0a','#3d2c24']};
export function fishMk(m,x=0,y=0,z=0,o={}){const g=blGeo('fish',FP[o.raw?'raw':o.burnt?'burnt':FP[o.f]?o.f:'bean']).toNonIndexed(),k=o.k||1;
  g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(o.tilt||0,0,o.ry||0,'YXZ')));g.scale(k*.86,k*.86,k*.86);g.translate(x,y,z);m.g.push(g);if(!o.raw&&!o.burnt&&!o.plain){const cu=o.f!=='bean'&&!!o.f,[c1,c2,c3]={custard:['#fff2a8','#ffd84a','#ffd84a'],sweet:['#b98be8','#8f5cc4','#a673d8'],pz:['#ffe27a','#e23a1c','#ffd04a']}[o.f]||['#4a1420','#6e2434','#5c1b2a'],E=new T.Euler(o.tilt||0,0,o.ry||0,'YXZ'),P=(a,b,c)=>new T.Vector3(a,b,c).multiplyScalar(k*.86).applyEuler(E).add(new T.Vector3(x,y,z));for(const sd of[1,-1]){let v=P(-.02,sd*.066,0);m.sph(c1,(cu?.062:.05)*k*.86,v.x,v.y,v.z,{seg:12});v=P(-.055,sd*.07,.03);m.sph(c2,(cu?.04:.034)*k*.86,v.x,v.y,v.z,{seg:10});v=P(.03,sd*.066,-.02);m.sph(c3,(cu?.04:.034)*k*.86,v.x,v.y,v.z,{seg:10})}}return m}

// ── 새 가게 음식: 완성 모형을 조각(떨어진 덩어리)으로 나눠, 만드는 순서대로 아래부터 하나씩 보이게 함
const LAY={tang:1,tang_grape:1,tornado:1},KEEP={pizza:1,hotdog:1,burger:1,ramen:1,bibimbap:1};
const RAWC={steak:'#e08a86',chicken:'#f3cdb4',shrimp:'#f4dccb',fries:'#f7ecb4',tornado:'#f7ecb4',hotdog:'#f0b9a4',burger:'#e8a68c',pizza:'#f3dca6',sundae:'#a78a86',pasta:'#fbf0cc',omurice:'#fff3c4'},HOTB={grill:1,fry:1,oven:1,steam:1};
const partC={};function parts(n){if(partC[n])return partC[n];const g=blGeo(n),P=g.attributes.position.array,I=g.index.array,V=P.length/3,id=new Int32Array(V),m=new Map;for(let i=0;i<V;i++){const k=Math.round(P[i*3]*4000)+','+Math.round(P[i*3+1]*4000)+','+Math.round(P[i*3+2]*4000);if(!m.has(k))m.set(k,i);id[i]=m.get(k)}
  const f=x=>{while(id[x]!==x){id[x]=id[id[x]];x=id[x]}return x};for(let i=0;i<I.length;i+=3){const a=f(I[i]),b=f(I[i+1]),c=f(I[i+2]);id[b]=a;id[f(c)]=a}
  const C=new Map;for(let i=0;i<I.length;i+=3){const r=f(I[i]);let o=C.get(r);if(!o)C.set(r,o={t:[],s:0,c:0,x0:9,x1:-9,y0:9,z0:9,z1:-9});o.t.push(I[i],I[i+1],I[i+2]);for(let j=0;j<3;j++){const v=I[i+j]*3;o.s+=P[v+1];o.c++;o.x0=Math.min(o.x0,P[v]);o.x1=Math.max(o.x1,P[v]);o.y0=Math.min(o.y0,P[v+1]);o.z0=Math.min(o.z0,P[v+2]);o.z1=Math.max(o.z1,P[v+2])}}
  g.computeBoundingBox();const b=g.boundingBox,L=[...C.values()].map(o=>({...o,h:o.s/o.c}));for(const o of L)o.dish=L.length>1&&o.y0<b.min.y+.008&&o.x1-o.x0>(n==='chicken'?.6:.82)*(b.max.x-b.min.x);L.sort((p,q)=>q.dish-p.dish||p.h-q.h);return partC[n]={L,b}}
const stG={};export function stageGeo(n,fr,raw,nod){const key=n+fr.toFixed(2)+raw+(nod||0);if(stG[key])return stG[key];const g=blGeo(n);if(fr>=1&&!raw&&!nod)return stG[key]=g;const{L}=parts(n),mx=L.filter(o=>!o.dish).reduce((a,o)=>!a||(o.z1-o.z0)*(o.x1-o.x0)>(a.z1-a.z0)*(a.x1-a.x0)?o:a,null),A=nod&&L.some(o=>!o.dish)?L.filter(o=>!o.dish).sort((p,q)=>(q===mx)-(p===mx)):L,tot=A.reduce((a,o)=>a+o.t.length,0),idx=[];let c=0;for(const o of A){if(c&&c>=tot*fr&&fr<1)break;idx.push(...o.t);c+=o.t.length}
  const q=new T.BufferGeometry;for(const k of['position','normal','k'])q.setAttribute(k,g.attributes[k]);const C=new Float32Array(g.attributes.color.array);if(raw){const w=new T.Color(RAWC[n]||'#f6e3bd');for(let i=0;i<C.length;i+=3){if(C[i+1]>C[i])continue;C[i]+=(w.r-C[i])*raw;C[i+1]+=(w.g-C[i+1])*raw;C[i+2]+=(w.b-C[i+2])*raw}}q.setAttribute('color',new T.BufferAttribute(C,3));q.setIndex(idx);return stG[key]=q}
// 기구마다 음식이 놓이는 자리 [가로, 세로, 높이, 앞뒤]
const AREA={board:[.70,.54,.527,.05],grill:[.80,.66,.543,.05],fry:[.72,.60,.62,.03],oven:[.78,.27,.553,.335],drink:[.66,.32,.527,.14],steam:[.60,.60,.63,.02],wash:[.74,.56,.522,.05],tray:[.76,.56,.541,.06]};
function lay(G,n,cnt,ar,geo,ds){const{b}=parts(n),L=LAY[n],bw=b.max.x-b.min.x,bh=b.max.y-b.min.y,bd=b.max.z-b.min.z,w=bw,d=L?bh:bd,h=L?bd:bh,A=AREA[ar],cols=ar==='oven'||ar==='drink'?cnt:cnt<4?cnt:Math.ceil(cnt/2),rows=Math.ceil(cnt/cols),cw=A[0]/cols,cd=A[1]/rows,k=Math.min(cw/w,cd/d*(ar==='drink'?1.35:1.12),.46/h,1.9)*.94,cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2,cz=(b.min.z+b.max.z)/2;
  for(let i=0;i<cnt;i++){const o=new T.Mesh(geo,VM);o.castShadow=o.receiveShadow=true;o.scale.setScalar(k);const X=(i%cols-(cols-1)/2)*cw,Z=A[3]+(Math.floor(i/cols)-(rows-1)/2)*cd;if(L){o.rotation.x=-Math.PI/2;o.position.set(-cx*k,-b.min.z*k,cy*k)}else o.position.set(-cx*k,-b.min.y*k,-cz*k);const g=new T.Group;g.add(o);g.position.set(X,A[2],Z);g.userData.y=A[2];G.add(g)}return G}
let cardG=null;export function ownFood(t,st,n,L){const d=MENU[t],G=new T.Group;if(d.b==='bed'){G.add(bl('bed'+(t==='suite'?1:0)+'_'+({e:0,p:1,q:2,m:3,f:3,d:4,z:3}[st]??3)));return G}if(st==='e'){if(panel){const A=AREA[d.b],p=new T.Mesh(cardG||(cardG=new T.PlaneGeometry(1,1)),panel(t,1)),q=Math.min(A[1]*1.25,.5);p.scale.setScalar(q);p.rotation.x=-1.15;p.position.set(0,A[2]+.09,A[3]);G.add(p)}return G}if(d.b==='wash'&&st==='a')return G;
  const i=L.indexOf(st),hot=HOTB[d.b],raw=st==='d'?0:hot?({p:.75,q:.75,a:.62,m:.4,b:.22,f:.1,c:.15}[st]||0):0,cook='amb c'.includes(st)&&hot;return lay(G,t,st==='d'?Math.max(1,n):d.y,d.b,stageGeo(t,st==='d'?1:Math.max(.12,Math.min(.92,i/L.length+(cook?.12:0))),raw,st!=='d'&&hot&&!KEEP[t]?1:0))}
export const trayFood=(m,n)=>n?lay(new T.Group,m,n,'tray',blGeo(m)):new T.Group;
// 식탁 위에 차린 음식
export function tableFood(o){const G=new T.Group;o.forEach((k,i)=>{const{b}=parts(k),q=Math.min(.34/(b.max.x-b.min.x),.36/(b.max.z-b.min.z),.4/(b.max.y-b.min.y),1.35)*(o.length>2?.82:1),m=bl(k);m.scale.setScalar(q);m.position.set((i-(o.length-1)/2)*(o.length>2?.27:.36),.485-b.min.y*q,.10+(i%2)*.06);G.add(m)});return G}
// 가게마다 다른 조리대·담는 것
let panel=null,TH={};export const isRoom=k=>!['bung','tang','truck'].includes(k);
export const TBS={i:1};export function setTheme(shop,tb){TBS.i=tb??1;const own=shop!=='bung',kd=(SHOPDEF[shop]||{}).kind,cn=(SHOPDEF[shop]||{}).cn;TH=own?{counter:{rest:'kb_wood',motel:'kb_wood',hotel:'kb_wood'}[shop]||'kb_counter',bag:cn==='쟁반'?'kb_tray':cn==='바구니'?'kb_basket':'st_bag',fcounter:'kb_fastc',serve:kd==='table'?'ts'+TBS.i:kd==='room'?'kb_desk':kd==='fast'?'kb_fast':'kb_serve',item:cn==='쟁반'?'tray':cn==='바구니'?'basket':'bag'}:{};if(own)TH.deco1=TH.deco2=TH.deco3=TH.counter}

// ── 손에 드는 것
const FISH=c=>c.slice(5);
// 요리는 모두 블렌더 모형(tools/food.py → a/fd.bin)
const FD=k=>k.replace(':','_');
function fd(m,n,x,y,z,o={}){const g=blGeo(n).toNonIndexed(),k=o.k||1;g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,o.od||'XYZ')),new T.Vector3(k,k,k)));m.g.push(g);return m}
function sideMk(m,k,x,y,z,o={}){return fd(m,FD(k),x,y,z,o)}
export const fryFood=(c,w,tn)=>shared('fry_'+[...c].sort()+'_'+[...(w||[])].sort()+(tn||0),()=>{const m=new Mk(),lie={rx:-Math.PI/2};const n={chili:0,cheese:0,sotteok:0},put=(l,raw)=>{for(const f of l){if(f==='sotteok'){fd(m,raw?tn>1?'so_fry':'raw_so':'hb_sotteok',(n.sotteok++?1:-1)*.055,raw?.70:.735,.07,{...lie,k:1.08});continue}const s=f==='chili'?-1:1,i=n[f]++;fd(m,raw&&!(tn>1)?'raw_hb':'hb_'+f,s*.225-.062+i*.124,raw?.685:.715,.05,{...lie,k:1.2})}};put(c,0);if(w)put(w,1);return m});
// 도마 위에서 만드는 중(i: 끝낸 단계 수)
export const mkFood=(l,i)=>shared('mk_'+l+i,()=>{const m=new Mk(),so=l[0]==='sotteok',N=l.length;fd(m,'mk_board',0,.775,.06);l.forEach((f,j)=>{const x=(j-(N-1)/2)*(so?.22:.17);if(so)fd(m,i<2?'so_rice':'raw_so',x,.81,.13,{rx:-Math.PI/2,k:1.15});else i<3?fd(m,i<2?'mk_sheet':'mk_'+f,x,.79,.05,{k:1.15}):fd(m,'raw_hb',x,.835,.13,{rx:-Math.PI/2,k:1.05})});return m});
// 떡볶이 철판·호떡 철판 위 음식
export const HP=[[-.27,.13],[0,.20],[.27,.13]];
export function twoFood(t,st,n,rp=0){const G=new T.Group;
  if(t==='tteok'){G.add(bl(st==='p'?'pan_w':st==='q'?'pan_r':st==='a'||(st==='m'&&!rp)?'pan_a':st==='m'?'pan_m':st==='b'||st==='f'?'pan_b':'pan_d'+Math.max(1,Math.min(3,n))));return G}
  for(let i=0;i<(st==='d'?Math.min(3,n):3);i++){const[x,z]=HP[i],o=bl({p:'dough_o',q:'dough_s',a:'dough_a',m:i<rp?'dough_b':'dough_a',b:'dough_b',f:'dough_b'}[st]||'dough_d');o.position.set(x,.566,z);o.rotation.y=i*1.9;G.add(o)}return G}
export function itemMesh(it){if(it.k==='cart')return cartMesh(it.n,it.d);if(it.k==='batter'){const g=bl('kettle');g.scale.setScalar(.92);return g}if(it.k==='bag'&&TH.item&&TH.item!=='bag'){const G=new T.Group,bk=TH.item==='basket';G.add(bl(TH.item));if(it.c.length)G.add(shared('tr_'+TH.item+[...it.c].sort().join(),()=>{const m=new Mk(),N=it.c.length;it.c.forEach((c,i)=>{const{b}=parts(c),sw=b.max.x-b.min.x,sh=b.max.y-b.min.y,sd=b.max.z-b.min.z,k=Math.min((N>1?.22:.30)/sw,(N>2?.16:.24)/sd,.30/sh,1.2),x=N>1?(i%2-.5)*.22:0,z=N>2?(Math.floor(i/2)-.5)*.17:0;fd(m,c,x-(b.min.x+b.max.x)/2*k,(bk?.05:.03)-b.min.y*k,z-(b.min.z+b.max.z)/2*k,{k})});return m}));return G}
  if(it.k==='bag'){const G=new T.Group;G.add(bl('bag'));if(it.c.length)G.add(shared('bagc_'+[...it.c].sort().join(),()=>{const m=new Mk();it.c.forEach((c,i)=>{const x=(i-(it.c.length-1)/2)*.075,h=.24;if(!c.startsWith('fish'))sideMk(m,c,x,h-.01,.02,{rz:-x});else fishMk(m,x,h+.03,(i%2)*.04-.02,{f:c.slice(5),k:.78,ry:1.35+x*2,tilt:1.45})});return m}));return G}const key=it.k+(it.c?'|'+[...it.c].sort().join():'')+(it.f||'');
  return shared('it_'+key,()=>{const m=new Mk();
    switch(it.k){
      case'batter':m.cyl('#d9dde2',.13,.15,.2,0,.1,0).cyl('#f2f4f6',.135,.135,.02,0,.205,0).cyl('#f3dfae',.115,.115,.012,0,.217,0).cyl('#d9dde2',.022,.035,.17,.18,.15,0,{rz:-.75}).tor('#8a4b2a',.085,.018,-.15,.12,0,{arc:4.2,rz:1.05});break;
      case'bean':case'custard':case'sweet':case'pz':fd(m,'fl_'+it.k,0,0,0);break;
      case'fish':fishMk(m,0,.06,0,{f:it.f});break;
      case'bag':{const w=.3,h=.24;m.box('#f4ead6',w,h,.16,0,h/2,0,{r:.02}).box('#e8472f',w+.004,.05,.164,0,.1,0,{r:.008}).box('#cdb890',w-.03,.01,.13,0,h,0,{r:.003});
        it.c.forEach((c,i)=>{const x=(i-(it.c.length-1)/2)*.075;if(c==='oden'){m.cap('#d9a35e',.009,.3,x,h+.1,.02,{rz:-x}).box('#f0d9a4',.055,.05,.035,x,h+.05,.02,{r:.016}).box('#f0d9a4',.06,.05,.035,x,h+.11,.02,{r:.016})}
          else fishMk(m,x,h+.04,(i%2)*.03-.02,{f:FISH(c),k:.72,tilt:1.45,ry:-1.57-x})});break}
      default:m.box('#888',.2,.2,.2,0,.1,0)}
    return m})}
// ── 기구
const STEEL='#c3c9d2',STEEL2='#9aa3b0',WOOD='#8f5f36',WOOD2='#8f5328',TARP='#ef5a2c',TARP2='#c73f1b';
function cart(m,top=STEEL,skirt=TARP){m.box(skirt,.96,.4,.96,0,.22,0,{r:.04});m.box(TARP2,.97,.04,.97,0,.05,0,{r:.015});m.box(top,1,.07,1,0,.455,0,{r:.022})}
export const TOP=.49;
const ARM={picker:['arm_pick',.8],flipper:['arm_flip',.77]};
export function flipKit(){const g=new T.Group;g.add(shared('flipkit',()=>new Mk().box('#3f6fa6',.2,.2,.2,0,.1,0,{r:.03}).cyl('#ffd23e',.085,.085,.06,0,.23,0).sph('#5fd06a',.018,.05,.1,.105)));const a=bl('arm_flip');a.scale.set(.75,.8,.8);a.position.y=.27;g.add(a);g.userData.arm=a;return g}
// 빈 조리대 위 살림살이: 물건을 놓으면 가려짐
export function counterProp(h){const G=n=>shared('cp'+n,()=>{const m=new Mk();if(n===0){for(const[x,z,c]of[[-.16,-.22,'#d8342a'],[-.03,-.24,'#ffc628'],[.10,-.22,'#5a3a24']])m.cyl(c,.045,.055,.17,x,.085,z,{kd:7}).add(new T.ConeGeometry(.036,.08,12),c,x,.20,z,{kd:7});m.box('#f4f1ea',.17,.12,.13,.27,.06,-.20,{r:.015}).box('#ffffff',.12,.05,.02,.27,.14,-.20,{r:.008,kd:5})}
  if(n===1){for(const[x,q]of[[-.22,5],[-.04,3]])for(let i=0;i<q;i++)m.cyl(i%2?'#fff6e4':'#e8574a',.075,.06,.05,x,.03+i*.045,-.20,{seg:20});m.cyl('#c98b4a',.10,.09,.12,.20,.06,-.18,{kd:3,seg:20});for(let i=0;i<5;i++)m.cap(['#e8574a','#ffc628','#5fae57'][i%3],.010,.20,.20+Math.cos(i*1.3)*.04,.18,-.18+Math.sin(i*1.3)*.04,{rx:Math.sin(i)*.2,rz:Math.cos(i)*.2})}
  if(n===2){m.box('#c98b4a',.42,.03,.28,-.10,.016,-.14,{r:.012});m.sph('#e23a26',.062,-.20,.085,-.16).sph('#e23a26',.055,-.09,.08,-.20).sph('#4f9a35',.075,.03,.09,-.12,{s:[1,.8,1]}).cap('#f0912d',.028,.13,-.10,.06,-.05,{rz:1.57});m.cyl('#e8ebef',.09,.075,.13,.29,.065,-.20,{seg:22}).cap('#8a4b2a',.012,.20,.31,.20,-.20,{rz:-.35})}
  if(n===3){for(let i=0;i<4;i++)m.cyl('#fbfcfe',.13,.10,.018,-.16,.012+i*.022,-.18,{seg:26,kd:7});m.box('#5b3a26',.17,.22,.13,.14,.11,-.22,{r:.02}).box('#ffe08a',.11,.10,.01,.14,.12,-.150,{r:.006}).cyl('#8fd0c0',.05,.05,.15,.31,.075,-.18,{kd:7,seg:18})}return m});const n=h%6;if(n>3)return null;const g=G(n);g.position.y=.49;return g}
// 벽 쪽 붙박이: 가게마다 다른 모양
export function wallMesh(sp,x,y,W,H){const room=sp==='hotel'||sp==='motel',bot=y===H-1,v=(x*3+y*5)%3,cor=(x===0||x===W-1)&&(y===0||bot),k=room&&bot&&!cor?((sp==='hotel')===(x%2===0)?'part':'shut'):cor?'pot':sp==='rest'?(v===1?'pot':'sofa'):sp==='pizza'?'wood':sp==='truck'?'sauce':sp==='buffet'?(v?'plate':'pot'):room?(v?'towel':'pot'):'pot';const g=new T.Group;
  g.add(shared('wall_'+sp+k,()=>{const m=new Mk,C={hotel:['#6a1f33','#f1e6d2','#c9a24a'],motel:['#3a6f8f','#cfe2ea','#f4f1ea'],rest:['#2b3147','#4a5876','#c9a24a'],buffet:['#a8323a','#f4e4c6','#f2c14e'],pizza:['#8a4a34','#f5e7cb','#2f7d4a'],cafe:['#6b4a35','#ecd9ba','#c8553d'],truck:['#c3c9d2','#f4ead6','#e8472f'],tang:['#d9486e','#fff0f3','#ffd34d']}[sp]||['#6b4a35','#ecd9ba','#c8553d'];
    if(k==='part'){m.box(C[1],.12,1.25,1.0,0,.62,0,{r:.02,kd:0}).box(C[0],.16,.40,1.02,0,.22,0,{r:.02,kd:0}).box(C[2],.18,.06,1.04,0,1.26,0,{r:.02,kd:0});for(const o of[-1,1])m.box('#8f5328',.30,.40,.34,o*.24,.20,-.30,{r:.03}).cyl('#c9a24a',.02,.05,.14,o*.24,.47,-.30).cyl('#ffe9b8',.07,.12,.15,o*.24,.60,-.30,{kd:0});return m}
    if(k==='shut')return m.box(C[1],.96,1.0,.34,0,.50,-.12,{r:.02,kd:0}).box(C[0],.98,.34,.38,0,.18,-.12,{r:.02,kd:0}).box(C[2],1,.06,.42,0,1.0,-.12,{r:.02,kd:0}).box('#8f5328',.90,.30,.50,0,.16,.24,{r:.04}).box('#ffffff',.70,.10,.40,0,.36,.24,{r:.04,kd:5}).box(C[0],.70,.07,.40,0,.45,.24,{r:.03,kd:5});
    if(k==='pot'){m.box(C[0],.94,.44,.94,0,.22,0,{r:.04,kd:0}).box(C[1],.98,.06,.98,0,.45,0,{r:.02,kd:0});for(let i=0;i<16;i++){const a=i*2.4,q=.09+.022*i;m.sph(['#3f8a4e','#5aa85f','#2f7341'][i%3],.17,Math.cos(a)*q,.62+(16-i)*.022,Math.sin(a)*q,{s:[1,.8,1],seg:9,seg2:7,kd:0})}return m}
    if(k==='sofa')return m.box(C[0],.98,.26,.92,0,.16,0,{r:.05,kd:0}).box('#a8323a',.96,.20,.74,0,.36,.09,{r:.08,kd:5}).box('#8f2a32',.98,.62,.24,0,.60,-.34,{r:.09,kd:5}).box(C[2],.98,.05,.10,0,.93,-.36,{r:.02,kd:0});
    m.box(C[0],.96,.74,.90,0,.38,0,{r:.03,kd:0}).box(C[1],1,.06,.96,0,.77,0,{r:.02,kd:0}).box(C[1],.42,.52,.03,-.23,.38,.45,{r:.02,kd:0}).box(C[1],.42,.52,.03,.23,.38,.45,{r:.02,kd:0});
    if(k==='wood')for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){const X=(i-(3-r)/2)*.22,Y=.90+r*.19;m.cyl('#7d4d2c',.10,.10,.80,X,Y,0,{rx:1.57,seg:10}).cyl('#e2a45f',.082,.082,.81,X,Y,0,{rx:1.57,seg:10})}
    if(k==='plate'){for(const[X,n]of[[-.26,9],[.10,7]])for(let i=0;i<n;i++)m.cyl(i%2?'#ffffff':'#e6e9f0',.17,.11,.028,X,.82+i*.030,-.05,{seg:20,kd:7});for(let i=0;i<4;i++)m.cyl('#cfe6f2',.055,.045,.15,.36,.88,-.30+i*.17,{kd:7})}
    if(k==='towel')for(const X of[-.24,.24])for(let i=0;i<4;i++)m.box(i%2?'#ffffff':'#d9ecf5',.40,.095,.52,X,.85+i*.095,0,{r:.04,kd:5});
    if(k==='sauce'){for(let i=0;i<6;i++){const X=-.35+i*.14;m.cyl(['#e8472f','#f7c948','#6fb552'][i%3],.05,.055,.24,X,.92,(i%2)*.2-.1,{kd:7}).cyl('#fff6e2',.012,.04,.09,X,1.08,(i%2)*.2-.1,{kd:0})}}
    return m}));return g}
// 세탁실: 대형 세탁기, 건조기, 카트 자리, 이불 카트
export function lauMesh(t){const g=new T.Group,u=g.userData;if(t==='cartp'){g.add(shared('cartp',()=>new Mk().box('#f2c14e',.98,.025,.98,0,.03,0,{r:.01,kd:0}).box('#4b4f5c',.84,.03,.84,0,.035,0,{r:.01,kd:0})));return g}
  const w=t==='lwash',C=w?'#3f8fc4':'#e08a3a';g.add(shared(t,()=>{const m=new Mk;m.box('#eef1f5',.98,1.42,.90,0,.72,-.03,{r:.07,kd:7}).box(C,.90,.24,.04,0,1.26,.42,{r:.02,kd:7}).box('#2b2f38',.98,.08,.88,0,.04,-.03,{r:.02}).tor('#c3c9d2',.335,.050,0,.66,.43,{seg:30,kd:4}).cyl('#ffd34d',.05,.05,.05,.30,1.26,.45,{rx:1.57,kd:7}).cyl('#ffffff',.05,.05,.05,.16,1.26,.45,{rx:1.57,kd:7}).box('#8d96a3',.05,.20,.05,.34,.66,.47,{r:.015});if(w)m.box('#1d3a55',.26,.12,.02,-.24,1.26,.445,{r:.01,kd:0});else m.cyl('#8d96a3',.10,.10,.26,-.22,1.54,-.20).cyl('#6d7683',.12,.12,.04,-.22,1.68,-.20);return m}));
  const glass=shared(t+'gl',()=>new Mk().cyl(w?'#234a66':'#5a3524',.30,.30,.03,0,0,0,{rx:1.57,kd:7,seg:28}));glass.position.set(0,.66,.425);g.add(glass);const dr=u.dr=new T.Group;dr.position.set(0,.66,.445);const mk=new Mk;for(let i=0;i<5;i++){const a=i*1.257;mk.sph(['#f4f1ea','#8fc4e8','#ffffff','#e88aa8','#f4e4c6'][i],.105,Math.cos(a)*.15,Math.sin(a)*.15,0,{s:[1.15,.85,.25],kd:5})}dr.add(mk.mesh());dr.visible=false;g.add(dr);
  const lp=u.lp=new Mk().box(w?'#7fe0ff':'#ffd34d',.20,.07,.02,-.24,1.26,.46,{r:.01}).mesh(GLOW);g.add(lp);return g}
export function cartMesh(n,d){const g=new T.Group;g.add(shared('lcart'+n+'_'+d,()=>{const m=new Mk,S='#c3c9d2';m.box('#3f8fc4',.62,.26,.46,0,.40,0,{r:.04,kd:5}).box(S,.66,.03,.50,0,.54,0,{r:.01}).box(S,.64,.03,.48,0,.16,0,{r:.01});for(const x of[-.29,.29])for(const z of[-.21,.21])m.cyl(S,.014,.014,.42,x,.34,z).sph('#2b2f38',.05,x,.06,z);
    for(let i=0;i<Math.min(n,6);i++)m.box(['#ffffff','#dcecf6'][i%2],.27,.062,.38,-.155,.585+i*.064,0,{r:.028,kd:5});for(let i=0;i<d;i++)m.sph(['#d9c9a8','#c9b48c'][i%2],.135,.155+(i%2)*.03,.58+i*.085,(i%2-.5)*.10,{s:[1.05,.55,1.25],kd:5,seg:10,seg2:7});return m}));return g}
// 피자집 큰 벽돌 화덕(2x2칸)
export function ovenMesh(){const g=new T.Group;g.add(shared('bigoven',()=>{const m=new Mk;m.box('#8a4a34',1.94,.62,1.94,0,.31,0,{r:.03,kd:0}).box('#d9cdb8',2.0,.08,2.0,0,.66,0,{r:.02,kd:0});for(let r=0;r<3;r++)for(let i=0;i<6;i++)m.box(['#a35a40','#94503a','#b2674a'][(r+i)%3],.29,.15,.03,-.80+i*.32+(r%2)*.05,.14+r*.18,.975,{r:.01,kd:0});
    m.sph('#efe2cc',.92,0,.72,-.05,{s:[1,.92,1],seg:26,seg2:16,kd:0}).cyl('#8a4a34',.19,.22,.95,0,1.75,-.30,{kd:0}).cyl('#6d3826',.25,.25,.10,0,2.22,-.30,{kd:0});
    for(let i=0;i<11;i++){const a=Math.PI*i/10;m.box(i%2?'#a35a40':'#c47a58',.17,.17,.30,Math.cos(a)*.52,.78+Math.sin(a)*.50,.78,{rz:a,r:.02,kd:0})}m.sph('#2a1512',.47,0,.76,.70,{s:[1,1,.42],kd:0}).box('#d9cdb8',1.16,.07,.42,0,.72,.92,{r:.02,kd:0});return m}));
  const f=new Mk;for(let i=0;i<7;i++)f.cap(['#ff9a3c','#ffd34d','#ff6a2a'][i%3],.045,.12+(i%3)*.05,-.26+i*.087,.90+(i%2)*.03,.90,{s:[1,1.2,.6]});const fm=f.mesh(GLOW);g.add(fm);g.userData.fl=fm;return g}
// 탕후루 유리 진열장
export function glassMesh(){const g=new T.Group;g.add(shared('gcase',()=>{const m=new Mk;m.box('#d9486e',.98,.44,.94,0,.22,0,{r:.03,kd:0}).box('#fff0f3',1.0,.05,.98,0,.475,0,{r:.02,kd:0}).box('#fff0f3',.96,.10,.34,0,.55,-.28,{r:.02,kd:0});const F=['#e8323f','#ff9a2e','#7fc24a','#7a3fa8'];for(let i=0;i<5;i++){const x=-.36+i*.18;m.cyl('#d9a35e',.010,.010,.60,x,.86,-.28);for(let j=0;j<4;j++)m.sph(F[(i+(i===4?j:0))%4],.070,x,.72+j*.115,-.28,{seg:12,kd:7})}for(const x of[-.485,.485])m.box('#c3c9d2',.022,.66,.022,x,.82,-.10,{r:.004}).box('#c3c9d2',.022,.66,.022,x,.82,-.46,{r:.004});m.box('#c3c9d2',.99,.03,.40,0,1.16,-.28,{r:.01});return m}));
  const q=new T.Mesh(glG||(glG=new T.BoxGeometry(.96,.60,.36)),glM||(glM=new T.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.20,roughness:.08,metalness:.1,depthWrite:false})));q.position.set(0,.84,-.28);g.add(q);return g}
let glG=null,glM=null;
export function stationMesh(t){if(t==='cartp'||t==='lwash'||t==='ldry')return lauMesh(t);const g=new T.Group();
  if(t==='pc'){g.add(bl('kb_pc'));return g}
  if(MENU[t]||TH[t]||t==='tray'||t==='decog'){const M=MENU[t],u=g.userData;if(t==='decog'){g.add(shared('mat',()=>new Mk().box('#a8323a',.96,.02,1.1,0,.03,0,{r:.01}).box('#f2c14e',.84,.006,.98,0,.042,0,{r:.003}).box('#a8323a',.78,.008,.92,0,.043,0,{r:.003})));return g}
    if(!M||M.b!=='bed')g.add(bl(M?'kb_'+M.b:t==='tray'?'kb_buffet':TH[t]));u.food=new T.Group;g.add(u.food);if(M){u.au=[1,2,3,4].map(i=>{const m=bl('au'+i);m.visible=false;g.add(m);return m});if(M.b!=='bed'&&panel){const p=new T.Mesh(panG||(panG=new T.PlaneGeometry(.34,.34)),panel(t));p.position.set(0,.25,.505);g.add(p)}}
    if(t.startsWith('deco')){const c=bl('d_pot');c.scale.setScalar(.72);c.position.y=.49;g.add(c)}return g}
  const base=blx['st_'+t]?bl('st_'+t):shared('st_'+t,()=>{const m=new Mk();
    if(t.startsWith('deco')){m.g.push(blGeo('st_counter').toNonIndexed());if(0){m.box(WOOD2,.94,.4,.94,0,.22,0,{r:.03});for(let i=0;i<4;i++)m.box(i%2?WOOD:'#9c6a42',.245,.07,1,-.375+i*.25,.455,0,{r:.018});for(const x of[-.3,0,.3])m.box('#7c4521',.02,.32,.95,x,.23,0,{r:.005});}
      if(t==='deco0'){m.box('#6b3d22',.34,.05,.34,.05,.515,0,{r:.02}).box('#6b3d22',.38,.06,.38,.05,.94,0,{r:.025}).tor('#2b2f38',.09,.014,.05,1.03,0);for(const a of[-1,1])for(const b of[-1,1])m.box('#6b3d22',.035,.4,.035,.05+a*.14,.73,b*.14,{r:.01})}
      if(t==='deco1'){m.cyl('#c98b4a',.36,.27,.16,0,.57,.02,{seg:22}).tor('#a8744b',.355,.03,0,.65,.02,{rx:1.57}).cyl('#f4ead6',.33,.33,.02,0,.645,.02,{seg:22});for(let i=0;i<7;i++)fishMk(m,Math.cos(i*2.4)*.15*(i>4?.4:1),.7+(i>4?.09:0)+i*.004,.02+Math.sin(i*2.4)*.13*(i>4?.4:1),{f:i%3?'bean':'custard',ry:i*1.3,k:.9})}
      if(t==='deco2'){for(const[x,z,h,c]of[[-.2,-.16,.42,'#e9dcc0'],[.14,-.2,.36,'#f4ead6'],[-.02,.14,.32,'#e9dcc0']]){m.cap(c,.15,h-.2,x,.49+h/2,z,{s:[1.15,1,1]}).tor('#a8744b',.075,.02,x,.49+h-.03,z,{rx:1.57}).cap(c,.05,.04,x,.5+h+.03,z)}}
      if(t==='deco3'){m.cyl('#c3c9d2',.2,.2,.34,-.12,.66,-.12,{seg:22}).cyl('#9aa3b0',.21,.21,.04,-.12,.84,-.12,{seg:22}).sph('#2b2f38',.035,-.12,.88,-.12);for(let i=0;i<5;i++)m.cyl(i%2?'#fff3df':'#e8472f',.085,.07,.07,.22,.53+i*.045,.1,{seg:16});m.cyl('#fff3df',.085,.07,.13,.02,.555,.26,{seg:16}).cyl('#c98a3d',.075,.075,.01,.02,.618,.26,{seg:16})}}
    else if(t==='serve'){m.box(TARP,.98,.42,.96,0,.22,0,{r:.03});for(let i=0;i<4;i++)m.box(i%2?'#fff3df':TARP,.246,.3,.02,-.375+i*.25,.24,.485,{r:.004});m.box('#b27d52',1.02,.08,1.04,0,.46,0,{r:.025}).box('#f4ead6',.8,.02,1.05,0,.502,0,{r:.008}).box('#f5b93b',.52,.014,.52,0,.51,0,{r:.004}).box('#fff3df',.46,.016,.46,0,.511,0,{r:.004})}
    else if(t==='batter'){cart(m);m.cyl('#e8ebef',.36,.33,.26,0,.6,0).cyl('#aeb5c0',.37,.37,.03,0,.73,0).cyl('#f3dfae',.33,.33,.02,0,.745,0).cap('#aeb5c0',.018,.34,.16,.86,-.05,{rz:-.5}).cyl('#fbeec9',.09,.09,.012,-.08,.758,.08)}
    else if(t==='bean'||t==='custard'){const a=t==='bean'?['#5a2430','#6e2f3c','#7d3a48']:['#f7c948','#ffdc6b','#ffe693'];cart(m);m.cyl('#e8ebef',.38,.3,.2,0,.57,0).cyl('#aeb5c0',.39,.39,.025,0,.67,0).sph(a[0],.35,0,.66,0,{s:[1,.42,1]});
      for(let i=0;i<11;i++)m.sph(a[1+i%2],.06+(i%3)*.012,Math.cos(i*2.4)*.055*(i**.6),.8-.012*i,Math.sin(i*2.4)*.055*(i**.6),{seg:9,seg2:7});m.cap('#c98b4a',.022,.34,.2,.86,.04,{rz:-.6})}
    else if(t==='bag'){cart(m,WOOD);m.box('#8f5328',.7,.06,.5,0,.52,0,{r:.02});for(let i=0;i<6;i++)m.box(i%2?'#f4ead6':'#e9dcc0',.4,.035,.3,(i%2)*.02-.01,.565+i*.034,(i%3)*.012,{r:.008,ry:(i%3-1)*.05});m.box('#e8472f',.402,.036,.08,0,.737,.02,{r:.008})}
    else if(t==='mold'){m.box('#454a55',.96,.36,.96,0,.2,0,{r:.04}).box(STEEL2,1,.05,1,0,.4,0,{r:.02}).box('#3d8ad6',.12,.12,.03,.28,.22,.48,{r:.02}).cyl('#e8472f',.045,.045,.05,-.05,.22,.49,{rx:1.57}).cyl('#e8472f',.045,.045,.05,-.25,.22,.49,{rx:1.57}).box('#2b2f38',.94,.1,.78,0,.475,.02,{r:.03});for(const x of[-.22,.22])m.cap('#8a4b2a',.038,.2,x,.485,.55,{rx:1.45}).cyl('#c3c9d2',.045,.045,.05,x,.488,.43,{rx:1.5})}
    else if(t==='oden'){cart(m);m.box('#8d96a3',.84,.24,.74,0,.6,0,{r:.04}).box('#c3c9d2',.88,.04,.78,0,.72,0,{r:.015}).box('#c98a3d',.76,.02,.66,0,.735,0,{r:.01}).box('#c3c9d2',.03,.05,.66,0,.735,0,{r:.01});for(const[x,z]of[[-.2,.1],[.22,-.12],[.15,.2]])m.cyl('#f5efd9',.085,.085,.05,x,.75,z).cyl('#e7ddb8',.05,.05,.052,x,.751,z)}
    else if(t==='bin'){m.cyl('#4e9a63',.36,.3,.52,0,.28,0,{seg:20}).cyl('#3d7f50',.39,.39,.07,0,.56,0,{seg:20}).cyl('#23392b',.3,.3,.02,0,.595,0).box('#fff3df',.26,.2,.02,0,.32,.335,{rx:-.11,r:.01}).tor('#4e9a63',.05,.014,0,.32,.348)}
    return m});
  g.add(base);if(ARM[t]){const a=bl(ARM[t][0]);a.position.y=ARM[t][1];a.rotation.y=-.8;g.add(a);g.userData.arm=a}if(t==='warmer'||t==='freezer'){g.userData.food=new T.Group;g.add(g.userData.food)}if(0&&t==='deco0'){const l=new Mk().box('#ffd890',.2,.34,.2,.05,.73,0,{r:.05}).mesh(GLOW);g.add(l)}
  if(t==='mold'){ // 움직이는 부품
    g.userData.cav=bl('moldcav');g.add(g.userData.cav);
    const lid=new T.Group();lid.position.set(0,.53,-.36);lid.add(bl('moldlid'));lid.rotation.x=-1.75;g.add(lid);g.userData.lid=lid;
    const fl=new Mk();for(let i=0;i<7;i++)fl.cyl(i%2?'#6fc6ff':'#ffb14a',.0,.035,.1,-.3+i*.1,.38,.44,{seg:7});g.userData.fire=fl.mesh(GLOW);g.userData.fire.visible=false;g.add(g.userData.fire);g.userData.food=new T.Group();g.add(g.userData.food)}
  if(t==='tteok'||t==='hotteok'){g.userData.food=new T.Group;g.add(g.userData.food);if(t==='tteok'){const p=g.userData.pd=bl('paddle');p.visible=false;g.add(p)}if(t==='hotteok'){const p=g.userData.pr=bl('press');p.position.set(.02,.568,-.22);g.add(p)}}
  if(['tteok','hotteok','fryer'].includes(t))g.userData.au=[1,2,3,4].map(i=>{const m=bl('au'+i);m.visible=false;g.add(m);return m});
  if(t==='fryer'){g.userData.mk=new T.Group;g.add(g.userData.mk);g.userData.food=new T.Group;g.add(g.userData.food)}
  if(t==='oden'||t==='spicy'){g.userData.sk=[];for(let i=0;i<4;i++){const s=bl(t);s.scale.setScalar(1.15);s.position.set(-.28+i*.18,.75,-.02+(i%2)*.1);s.rotation.set(-.35,0,.12*(i-1.5));g.add(s);g.userData.sk.push(s)}}
  return g}
let panG=null;export const setPanel=f=>{panel=f};
export function coldFood(c){return shared('cf_'+c.join(),()=>{const m=new Mk();c.forEach((f,i)=>fishMk(m,-.29+(i%4)*.195,.505,-.24+Math.floor(i/4)*.235,{f,k:.56,ry:1.57,tilt:0}));return m})}
export function warmFood(c){c=[...c].sort();return shared('wf_'+c.join(),()=>{const m=new Mk();c.forEach((f,i)=>fishMk(m,-.31+(i%4)*.205,.56+(i>3?.0:0),i<4?.2:-.13,{f,k:.66,ry:1.4+(i%3)*.12,tilt:.35}));return m})}
export function moldFood(st,f){if(st==='empty')return null;return shared('mf_'+st+f,()=>{const m=new Mk();for(const z of[-.16,.2]){
    if(st==='flip2')fishMk(m,0,.525,z,{f,k:1.32});else if(st==='batter'||st==='fill'||st==='a'){fishMk(m,.0,.5,z,{raw:1,k:st==='a'?1.3:1.2});if(st==='fill')m.sph({bean:'#5a2430',sweet:'#8a55b0',pz:'#d8431f'}[f]||'#ffd257',.07,-.01,.57,z,{s:[1.4,.5,.8]})}
    else fishMk(m,0,.525,z,{f,k:1.32,burnt:st==='burnt'})}return m})}

// ── 캐릭터
export const SKIN=['#ffdfc4','#f7c9a0','#e8ac7c','#c4865a','#8d5a3a','#fff0e6','#ffd2c2','#f3d3a8','#d99a66','#a86c42','#6d4229','#4a2c1e','#bfe6c4','#c9bdf0','#a9d6f2'];
export const HAIRC=['#2b2023','#5b3524','#8e5a33','#c98d4b','#e7c06a','#c2485a','#e88aa8','#7a6ad8','#4f8fc9','#e9e6e0','#1f2f5c','#9fd8c4','#f2a65a','#b8a2e8','#a9adb8','#7a1f2e'];
export const CLOTHC=['#e8472f','#f0912d','#f5c93b','#6fb552','#2f9c8c','#3b82d0','#6a5bd0','#d95c96','#f4f1ea','#3a3d4d','#1d1c22','#8a5a3a','#d9c3a0','#f6b8c8','#9fd3ee','#7a1f2e'];
export const HAIR=[['short','짧은 머리',0],['dandy','댄디컷',0],['bob','단발',0],['long','긴 생머리',0],['pony','포니테일',0],['bun','당고 머리',600],['twin','양갈래',600],['curtain','가르마펌',400],['wave','물결 긴 머리',500],['wolf','울프컷',700],['spiky','까치집',300],['braid','땋은 머리',800],['shaved','까까머리',200],['sangtu','상투',900],['afro','폭탄 머리',1500],['perm','뽀글 파마',900]];
export const OUTFIT=[['sweat','맨투맨',0],['padding','패딩',0],['overall','멜빵바지',500],['dobok','도복',800],['stripe','줄무늬 티',500],['longpad','롱패딩',900],['hood','후드티',300],['track','추리닝',300],['kimjang','김장 조끼',700],['trench','트렌치코트',1200],['suit','정장',1300],['santa','산타 옷',1500],['dino','공룡 잠옷',2000],['hanbok','생활한복',1500]];
export const HAT=[['none','없음',0],['band','머릿수건',0],['beanie','방울 털모자',400],['cap','캡 모자',400],['muffs','귀마개',600],['chef','요리사 모자',900],['rabbit','토끼 머리띠',1200],['gunbam','군밤장수 모자',700],['beret','베레모',500],['bucket','벙거지',500],['straw','밀짚모자',600],['yang','양머리 수건',800],['santa','산타 모자',800],['pan','양은냄비',900],['gat','갓',1500],['frog','개구리 모자',1500],['crown','왕관',3000],['fish','붕어빵 모자',2500]];
export const FACE=[['smile','생긋',0],['round','동글',0],['star','별빛 눈',500],['moon','달빛 눈',500],['cat','고양이 눈',400],['puppy','강아지 눈',400],['cool','시크',300],['tear','글썽',400],['heart','하트 눈',800],['wink','윙크',300],['sleepy','나른',300],['proud','당당',500]];
export const EYEC=['#4a2f22','#8a5226','#c98a2b','#3f8a4e','#2f7cc4','#6a4fc0','#c23f63','#23a099','#8b95a8','#e07fb2'];
export const MOUTH=[['base','기본',0],['omega','냥 입',200],['grin','함박웃음',200],['fang','송곳니',300],['smirk','피식',300],['pout','뾰로통',200],['flat','무심',100],['lips','도톰',400],['o','오물',200]];
export const LIPC=['#8a3a33','#d8455a','#e8788a','#a3213c','#c9705a','#7a4a9a'];
export const MARK=[['none','없음',0],['blush','발그레',200],['freck','주근깨',200],['mole','눈물점',300],['band','반창고',300],['bean','팥 묻음',400],['whisk','고양이 수염',400],['snow','언 볼',300]];
export const EXTRA=[['none','없음',0],['glass','동그란 안경',400],['sun','선글라스',800],['scarf','목도리',600],['mask','마스크',300],['mitt','벙어리장갑',500],['bow','나비넥타이',400],['must','콧수염',400],['eyep','안대',500],['heartg','하트 안경',900],['cape','망토',1500],['wing','천사 날개',2500]];
export const defLook=i=>i?{skin:0,hair:'bob',hc:1,out:'sweat',oc:7,ap:8,hat:'none',tc:0,face:'smile',ex:'none'}:{skin:1,hair:'dandy',hc:0,out:'sweat',oc:5,ap:0,hat:'band',tc:0,face:'smile',ex:'none'};
const faceTex={};
const fcOf=L=>[L.face||'smile',L.ec??0,L.mo||'base',L.lc??0,L.mk||'none',L.skin>9&&L.skin<12?1:0];
function face(fc,mood){const k=fc.join()+mood;if(faceTex[k])return faceTex[k];const[kind,ec,mo,lc,mk,deep]=fc;const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.scale(2,2);g.lineCap='round';g.lineJoin='round';
  const L=82,R=174,Y=126,ink=deep?'#1a0f0c':'#33211d',iris=EYEC[ec]||EYEC[0],mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString(),ov=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},ln=(w,col,...p)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);if(p.length===4)g.lineTo(p[2],p[3]);else if(p.length===6)g.quadraticCurveTo(p[2],p[3],p[4],p[5]);else g.bezierCurveTo(...p.slice(2));g.stroke()};
  const big=['star','moon','cat','puppy','cool','tear','heart'].includes(kind);
  // 바깥쪽이 +x 가 되게 뒤집어 그림. 반짝임은 두 눈이 같은 쪽
  const side=(x,f)=>{g.save();g.translate(x,Y);if(x<128)g.scale(-1,1);f();g.restore()};
  const iri=(cx,cy,a,b)=>{const q=g.createLinearGradient(0,cy-b,0,cy+b);q.addColorStop(0,mix(iris,'#120a10',.72));q.addColorStop(.48,iris);q.addColorStop(1,mix(iris,'#ffffff',.55));ov(cx,cy,a,b,mix(iris,'#120a10',.75));ov(cx,cy,a-1.6,b-1.6,q)};
  const eye=(x,shut)=>{g.fillStyle=g.strokeStyle=ink;g.lineWidth=9;
    if(mood==='happy'||shut==='arc'){g.beginPath();g.arc(x,Y+8,17,Math.PI*1.12,Math.PI*1.88);g.stroke();if(kind==='star'||kind==='moon'||kind==='cat'||kind==='tear')side(x,()=>{ln(4.5,ink,15,0,23,-5);ln(4,ink,11,-6,18,-12)});return}
    if(kind==='star'||kind==='tear'){ov(x,Y+1,22,28,'#ffffff');iri(x,Y+3,18.5,25);ov(x,Y+2,7.5,11,'#140b12');
      if(kind==='tear'){g.save();g.beginPath();g.ellipse(x,Y+3,18.5,25,0,0,7);g.clip();ov(x,Y+29,24,15,'rgba(210,240,255,.85)');g.restore()}
      ov(x-6,Y-10,7.5,9.5,'#fff');ov(x+8,Y+12,4.2,4.6,'rgba(255,255,255,.95)');ov(x-9,Y+13,2.4,2.4,'rgba(255,255,255,.9)');
      g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?1.7:6;g.lineTo(x+6+Math.cos(a)*q,Y-7+Math.sin(a)*q)}g.fill();
      side(x,()=>{g.fillStyle=ink;g.beginPath();g.moveTo(-23,-10);g.bezierCurveTo(-18,-34,14,-37,24,-12);g.lineTo(31,-15);g.bezierCurveTo(24,-28,20,-31,17,-30);g.bezierCurveTo(2,-40,-20,-34,-23,-10);g.fill();ln(3.6,ink,20,-24,30,-31);ln(3.6,ink,12,-30,20,-40);ln(3.2,ink,1,-33,4,-43);ln(3,ink,-10,-31,-12,-39);ln(2.4,ink,21,19,26,23);ln(2.6,'rgba(110,60,50,.55)',-14,-41,2,-49,20,-41)});return}
    if(kind==='moon'){side(x,()=>{const q=g.createRadialGradient(4,-8,4,4,-6,36);q.addColorStop(0,'rgba(150,70,110,.55)');q.addColorStop(1,'rgba(150,70,110,0)');g.fillStyle=q;g.fillRect(-36,-44,80,76);
        g.save();g.beginPath();g.moveTo(-24,-3);g.quadraticCurveTo(0,-12,27,0);g.bezierCurveTo(20,20,-16,24,-24,-3);g.clip();ov(0,2,27,22,'#fbf4f2');g.restore()});
      g.save();g.beginPath();g.moveTo(x-27,Y-6);g.lineTo(x+27,Y-6);g.lineTo(x+27,Y+17);g.lineTo(x-27,Y+17);g.clip();iri(x,Y+1,15,18);ov(x,Y+1,6,8.5,'#140b12');ov(x-5,Y-1,4,4.2,'rgba(255,255,255,.92)');ov(x+6,Y+9,2.4,2.4,'rgba(255,255,255,.75)');g.restore();
      side(x,()=>{g.fillStyle=ink;g.beginPath();g.moveTo(-26,-2);g.bezierCurveTo(-12,-15,12,-15,27,-2);g.lineTo(38,1);g.bezierCurveTo(26,-5,10,-6,0,-6.5);g.bezierCurveTo(-10,-7,-20,-5,-26,-2);g.fill();ln(3.6,ink,25,-4,37,-8);ln(3.4,ink,18,-9,28,-17);ln(3,ink,8,-12,14,-21);ln(2.8,'rgba(120,60,70,.6)',-18,-18,4,-27,28,-15);ln(2.4,'rgba(120,60,80,.5)',-14,19,4,24,20,15)});return}
    if(kind==='cat'){side(x,()=>{g.fillStyle='#fffdf8';g.beginPath();g.moveTo(-23,8);g.bezierCurveTo(-16,-24,14,-28,29,-14);g.bezierCurveTo(24,16,-6,26,-23,8);g.fill();g.save();g.clip();iri(2,-2,16,20);ov(2,-2,3.6,14,'#140b12');g.restore();g.fillStyle=ink;g.beginPath();g.moveTo(-26,11);g.bezierCurveTo(-18,-27,12,-33,29,-17);g.lineTo(41,-28);g.bezierCurveTo(36,-14,31,-9,27,-9);g.bezierCurveTo(12,-24,-14,-19,-26,11);g.fill();ln(2.8,ink,-14,18,6,24,22,8)});ov(x-4,Y-10,5,5.5,'#fff');ov(x+8,Y+7,2.6,2.6,'#fff');return}
    if(kind==='puppy'){ov(x,Y+1,22,24,ink);iri(x,Y+2,19,21);ov(x,Y+1,11,13,'#140b12');ov(x-6,Y-8,8,8.5,'#fff');ov(x+8,Y+9,4.6,4.6,'#fff');side(x,()=>{ln(6,ink,-18,-17,4,-31,22,-8);ln(5,ink,21,-9,29,2)});return}
    if(kind==='cool'){side(x,()=>{g.save();g.beginPath();g.moveTo(-23,1);g.bezierCurveTo(-10,-15,14,-17,28,-7);g.bezierCurveTo(16,13,-10,16,-23,1);g.fillStyle='#fffdf8';g.fill();g.clip();iri(1,-2,12.5,15);ov(1,-2,5,7,'#140b12');g.restore();ln(7,ink,-24,1,-4,-20,30,-9);ln(2.6,ink,-10,13,8,14,20,4)});ov(x-4,Y-6,3.6,3.6,'#fff');return}
    if(kind==='heart'){for(const[q,f]of[[1,'#9a1f42'],[.84,'#ff4f74']]){g.fillStyle=f;g.save();g.translate(x,Y+2);g.scale(q,q);g.beginPath();g.moveTo(0,25);g.bezierCurveTo(-34,2,-26,-26,-9,-24);g.bezierCurveTo(-3,-23,0,-18,0,-14);g.bezierCurveTo(0,-18,3,-23,9,-24);g.bezierCurveTo(26,-26,34,2,0,25);g.fill();g.restore()}ov(x-9,Y-9,5,6,'rgba(255,255,255,.95)');return}
    const h=kind==='round'?25:kind==='sleepy'?13:21,w=kind==='round'?18:15;ov(x,Y,w,h,ink);if(ec)ov(x,Y+2,w-4,h-5,iris),ov(x,Y+1,w-9,h-11,ink);ov(x+5,Y-h*.42,kind==='sleepy'?4:6.5,kind==='sleepy'?4:6.5,'#fff');g.globalAlpha=.8;ov(x-5,Y+h*.4,3,3,'#fff');g.globalAlpha=1;
    if(kind==='sleepy'){g.strokeStyle=ink;g.lineWidth=8;g.beginPath();g.moveTo(x-20,Y-9);g.lineTo(x+20,Y-9);g.stroke()}};
  if(mk==='snow')for(const x of[L-20,R+20,128]){const q=g.createRadialGradient(x,Y+32,2,x,Y+32,x===128?16:30);q.addColorStop(0,'rgba(240,60,70,.62)');q.addColorStop(1,'rgba(240,60,70,0)');g.fillStyle=q;g.fillRect(x-32,Y,64,64)}
  else for(const x of[L-22,R+22])ov(x,Y+34,mk==='blush'?25:19,mk==='blush'?15:12,mk==='blush'?'rgba(255,90,110,.62)':'rgba(255,110,100,.42)');
  if(mk==='blush')for(const x of[L-22,R+22])for(const d of[-9,0,9])ln(3,'rgba(214,50,80,.7)',x+d+3,Y+29,x+d-3,Y+39);
  const zk=mood==='happy'?1:{star:1.2,tear:1.16,moon:1.18,cat:1.1}[kind]||1;for(const[x,q]of[[L,0],[R,kind==='wink'?'arc':0]]){g.save();g.translate(x,Y);g.scale(zk,zk);g.translate(-x,-Y);eye(x,q);g.restore()}
  const bc=deep?'rgba(20,10,8,.85)':'rgba(70,40,30,.78)';if(kind==='moon'&&!mood||kind==='cool'&&!mood){for(const x of[L,R])side(x,()=>ln(kind==='cool'?7:5.5,bc,-20,kind==='cool'?-33:-33,2,kind==='cool'?-42:-40,27,kind==='cool'?-38:-32))}
  else{g.strokeStyle=bc;g.lineWidth=big?5.5:7;const b=mood==='angry'?[10,-6]:mood==='sad'||kind==='puppy'||kind==='tear'?[-8,5]:kind==='proud'?[7,-3]:[0,0],by=Y-(big&&mood!=='happy'?54:40);g.beginPath();g.moveTo(L-16,by-b[0]*.4+(b[1]<0?-4:4));g.quadraticCurveTo(L,by-8,L+16,by+b[0]);g.moveTo(R+16,by-b[0]*.4+(b[1]<0?-4:4));g.quadraticCurveTo(R,by-8,R-16,by+b[0]);g.stroke()}
  if(mk==='freck')for(const x of[L-14,R+14])for(const[a,b]of[[-9,-3],[0,2],[9,-3],[-5,8],[6,8]])ov(x+a,Y+31+b,2.6,2.3,'rgba(150,80,45,.75)');
  if(mk==='mole')ov(R+13,Y+(kind==='star'||kind==='tear'?38:30),3.4,3.4,'#3a2018');
  if(mk==='band'){g.save();g.translate(L-15,Y+36);g.rotate(-.35);g.fillStyle='#e9b98c';g.beginPath();g.roundRect(-21,-8,42,16,7);g.fill();g.fillStyle='#f8dcbd';g.fillRect(-8,-8,16,16);for(const a of[-3,3])for(const b of[-3,3])ov(a,b,1.2,1.2,'#b98357');g.restore()}
  if(mk==='bean'){ov(156,Y+53,7,5.5,'#5a1f2c');ov(154,Y+51,2,1.5,'#a45a68');ov(166,Y+45,4,3.4,'#5a1f2c')}
  if(mk==='whisk')for(const x of[-1,1])for(const d of[-9,1,11])ln(3.4,'rgba(50,30,28,.85)',128+x*62,Y+38+d*.8,128+x*98,Y+34+d*1.5);
  const lip=deep&&!lc?'#c9705a':LIPC[lc]||LIPC[0],my=Y+42;g.strokeStyle=lip;g.lineWidth=7;g.beginPath();
  if(mood==='angry'){g.moveTo(114,my+10);g.quadraticCurveTo(128,my-4,142,my+10);g.stroke()}else if(mood==='sad'){g.moveTo(116,my+8);g.quadraticCurveTo(128,my,140,my+8);g.stroke()}
  else if(mood==='happy'||mo==='grin'){g.fillStyle=mix(lip,'#3a1014',.45);g.moveTo(106,my-4);g.quadraticCurveTo(128,my+36,150,my-4);g.closePath();g.fill();ov(128,my+12,10,5,'#ff8f86');if(mo==='grin'){g.fillStyle='#fff';g.beginPath();g.moveTo(109,my-3);g.lineTo(147,my-3);g.quadraticCurveTo(144,my+4,142,my+5);g.lineTo(114,my+5);g.quadraticCurveTo(111,my+3,109,my-3);g.fill()}if(mo==='fang'){g.fillStyle='#fff';g.beginPath();g.moveTo(139,my-3);g.lineTo(148,my-3);g.lineTo(142,my+8);g.fill()}}
  else if(mo==='omega'){ln(5.5,lip,110,my,112,my+13,126,my+12,128,my+1);ln(5.5,lip,128,my+1,130,my+12,144,my+13,146,my)}
  else if(mo==='fang'){ln(6.5,lip,112,my,128,my+15,144,my);g.fillStyle='#fff';g.beginPath();g.moveTo(133,my+6);g.lineTo(143,my+2);g.lineTo(140,my+14);g.fill()}
  else if(mo==='smirk')ln(6,lip,114,my+5,130,my+10,148,my-6);
  else if(mo==='pout')ln(6.5,lip,116,my+8,128,my-5,140,my+8);
  else if(mo==='flat')ln(6.5,lip,116,my+3,140,my+3);
  else if(mo==='o'){ov(128,my+4,8,9,lip);ov(128,my+5,4.5,5.5,mix(lip,'#2a0a0c',.6))}
  else if(mo==='lips'){const f=lc?lip:'#d0606a';g.fillStyle=f;g.beginPath();g.moveTo(110,my+3);g.bezierCurveTo(118,my-7,124,my-7,128,my-2);g.bezierCurveTo(132,my-7,138,my-7,146,my+3);g.bezierCurveTo(138,my+17,118,my+17,110,my+3);g.fill();ln(2.6,mix(f,'#2a0a0c',.45),113,my+3,128,my+7,143,my+3);ov(123,my+10,5,1.8,'rgba(255,255,255,.5)')}
  else if(kind==='proud'){g.moveTo(114,my);g.quadraticCurveTo(134,my+12,146,my-6);g.stroke()}else{g.moveTo(114,my);g.quadraticCurveTo(128,my+14,142,my);g.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return faceTex[k]=new T.MeshStandardMaterial({map:t,roughness:.8,transparent:true,depthWrite:false})}
const HR=.3; // 머리 반지름
const HEADS=[1.08,1,1.0];
export class Chef{
  constructor(look){this.root=new T.Group();this.mood='';this.t=Math.random()*9;this.phase=0;this.set(look)}
  set(L){this.look=L;const key=JSON.stringify(L);if(key===this.key)return;this.key=key;this.root.clear();this.sh=0;
    const sk=SKIN[L.skin]||SKIN[0],hc=HAIRC[L.hc]||HAIRC[0],oc=CLOTHC[L.oc]||CLOTHC[0],ap=L.ap<0?null:CLOTHC[L.ap],tc=CLOTHC[L.tc]||CLOTHC[0],dk=c=>'#'+new T.Color(c).multiplyScalar(.72).getHexString();
    const body=this.body=new T.Group(),b=new Mk(),white='#fbf8f2';let sleeve=oc,pant='#4a5070';
    // 몸통
    const puff=L.out==='padding'||L.out==='longpad',FUR='#8a5f3c';
    if(L.out==='longpad'){pant='#2b2d36';for(const[y,w]of[[.135,.250],[.20,.258],[.265,.255],[.345,.245],[.425,.228]])b.sph(oc,w,0,y,0,{s:[1,.4,.9],seg:24});b.sph(oc,.2,0,.49,0,{s:[1,.42,.88]}).box(dk(oc),.022,.4,.02,0,.27,.226,{r:.008});b.tor('#cdb898',.150,.055,0,.545,-.035,{rx:1.35,kd:5}).sph(oc,.14,0,.52,-.17,{s:[1.1,.8,.6]});for(const q of[-1,1])b.box(dk(oc),.075,.014,.02,q*.135,.215,.205,{rz:q*.5,r:.005})}
    else if(L.out==='hood'){b.cap(oc,.19,.14,0,.36,0,{s:[1.06,1,.92]}).tor(dk(oc),.178,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]}).tor(oc,.135,.058,0,.53,-.03,{rx:1.3}).sph(oc,.13,0,.50,-.16,{s:[1.15,.85,.7]}).box(dk(oc),.19,.085,.03,0,.29,.172,{r:.02});for(const q of[-1,1])b.cap('#fff6e4',.0085,.09,q*.045,.44,.186,{rx:-.1}).sph('#fff6e4',.014,q*.045,.385,.195)}
    else if(L.out==='track'){pant=oc;b.cap(oc,.19,.14,0,.36,0,{s:[1.05,1,.91]}).tor(oc,.115,.04,0,.525,0,{rx:1.57}).box('#fff6e4',.012,.27,.02,0,.39,.170,{rx:-.08,r:.004}).tor(dk(oc),.178,.02,0,.235,0,{rx:1.57,s:[1.06,.95,1]});for(const q of[-1,1])b.box('#fff6e4',.02,.13,.02,q*.115,.47,.135,{rz:q*.6,rx:-.45,r:.006})}
    else if(L.out==='kimjang'){sleeve='#f4ead6';pant='#6a3f86';b.cap(sleeve,.178,.15,0,.37,0,{s:[1.04,1,.9]}).sph(oc,.232,0,.29,0,{s:[1,.62,.92]}).sph(oc,.228,0,.40,0,{s:[1,.6,.92]});b.tor('#fff3df',.205,.032,0,.205,0,{rx:1.57,s:[1.06,.97,1],kd:5}).tor('#fff3df',.128,.036,0,.515,.01,{rx:1.45,kd:5}).box('#fff3df',.04,.27,.03,0,.34,.212,{r:.014,kd:5});const FC=['#ffd23e','#ff8fb0','#fff6e4','#7cd08a'];for(let i=0;i<20;i++){const a=i*2.4,y=.245+(i%4)*.055+(i%3)*.012,x=Math.sin(a),z=Math.cos(a);if(Math.abs(x)<.2&&z>0)continue;b.sph(FC[i%4],.030,x*.244,y,z*.224,{s:[1,1,.8],seg:8,seg2:6}).sph(i%4===2?'#ffd23e':'#fff6e4',.0115,x*.264,y,z*.244,{seg:6,seg2:5})}}
    else if(L.out==='trench'){pant='#2b2d36';b.cap(oc,.19,.14,0,.38,0,{s:[1.05,1,.91]}).cyl(oc,.196,.248,.20,0,.20,0,{s:[1.03,1,.92],seg:26}).cyl(dk(oc),.205,.205,.04,0,.295,0,{s:[1.05,1,.93],seg:26}).box('#c9a24a',.05,.05,.02,0,.295,.193,{r:.008});for(const q of[-1,1])b.box(oc,.085,.17,.022,q*.058,.445,.160,{rz:q*.42,rx:-.2,r:.012}).box(dk(oc),.07,.10,.016,q*.055,.45,.178,{rz:q*.55,rx:-.2,r:.01});b.box(white,.06,.09,.02,0,.485,.150,{r:.01});for(const q of[-1,1])for(const y of[.35,.24])b.sph('#3a2a22',.013,q*.055,y,y<.3?.225:.183)}
    else if(L.out==='suit'){pant=oc;b.cap(oc,.188,.14,0,.36,0,{s:[1.04,1,.9]}).box(white,.10,.19,.02,0,.435,.158,{rx:-.13,r:.01}).box(tc,.034,.15,.02,0,.42,.172,{rx:-.12,r:.008}).box(tc,.046,.034,.026,0,.505,.158,{r:.01});for(const q of[-1,1])b.box(dk(oc),.052,.21,.02,q*.062,.43,.166,{rz:q*.34,rx:-.13,r:.01}).box(white,.045,.02,.012,q*.1,.41,.166,{r:.004,ry:q*.4});b.sph('#c9a24a',.012,0,.305,.180).sph('#c9a24a',.012,0,.26,.180)}
    else if(L.out==='santa'){pant=oc;b.cap(oc,.198,.14,0,.36,0,{s:[1.06,1,.94]}).cyl(oc,.205,.235,.08,0,.235,0,{seg:26}).tor('#fffaf0',.225,.04,0,.2,0,{rx:1.57,s:[1.02,.94,1],kd:5}).tor('#fffaf0',.125,.045,0,.525,0,{rx:1.5,kd:5}).box('#fffaf0',.055,.27,.04,0,.36,.180,{r:.02,kd:5}).cyl('#26222a',.212,.212,.045,0,.31,0,{s:[1.05,1,.95],seg:26}).box('#ffd23e',.085,.068,.03,0,.31,.208,{r:.012}).box('#26222a',.045,.032,.034,0,.31,.210,{r:.006})}
    else if(L.out==='dino'){pant=oc;b.cap(oc,.198,.15,0,.355,0,{s:[1.06,1,.96]}).sph('#fff1c4',.165,0,.345,.085,{s:[.95,1.2,.78]});for(const y of[.27,.33,.39])b.box('#e8cf94',.17,.01,.01,0,y,.212,{r:.004});b.add(new T.ConeGeometry(.12,.40,14),oc,0,.20,-.27,{rx:-2.0}).sph(oc,.125,0,.27,-.12);for(const[y,z,q]of[[.50,-.185,.045],[.41,-.215,.055],[.31,-.245,.055],[.235,-.33,.045]])b.add(new T.ConeGeometry(q,q*2,4),'#ffd23e',0,y,z,{rx:-1.2,s:[.45,1,1]})}
    else if(L.out==='padding'){b.sph(oc,.235,0,.27,0,{s:[1,.62,.9]}).sph(oc,.235,0,.37,0,{s:[.98,.55,.88]}).sph(oc,.21,0,.46,0,{s:[1,.5,.9]}).tor(dk(oc),.13,.04,0,.52,0,{rx:1.57})}
    else if(L.out==='dobok'){sleeve=white;pant=white;b.cap(white,.19,.14,0,.36,0,{s:[1.04,1,.9]}).cyl(white,.2,.24,.12,0,.23,0).box('#26262c',.05,.26,.02,-.05,.42,.165,{rz:-.5,rx:-.12,r:.008}).box('#26262c',.05,.26,.02,.05,.42,.165,{rz:.5,rx:-.12,r:.008}).tor(oc,.198,.026,0,.3,0,{rx:1.57,s:[1.04,.93,1]}).box(oc,.045,.13,.025,.035,.235,.215,{rz:.25,r:.01}).box(oc,.045,.12,.025,-.035,.235,.215,{rz:-.25,r:.01})}
    else if(L.out==='hanbok'){pant=dk(oc);b.cap(oc,.19,.12,0,.37,0,{s:[1.05,1,.9]}).cyl(oc,.2,.25,.1,0,.25,0).box(white,.045,.24,.02,-.045,.44,.163,{rz:-.55,rx:-.12,r:.008}).box(white,.045,.24,.02,.045,.44,.165,{rz:.55,rx:-.12,r:.008}).box('#e8472f',.03,.17,.02,.05,.3,.195,{rz:.2,r:.008}).box('#e8472f',.03,.13,.02,.0,.31,.197,{rz:-.3,r:.008})}
    else if(L.out==='overall'){pant=oc;sleeve=white;b.cap(white,.19,.14,0,.37,0,{s:[1.03,1,.9]}).cyl(oc,.203,.215,.16,0,.26,0,{s:[1.03,1,.92]}).box(oc,.2,.14,.03,0,.38,.168,{r:.02}).box(oc,.035,.2,.02,-.1,.47,.13,{rx:-.5,r:.008}).box(oc,.035,.2,.02,.1,.47,.13,{rx:-.5,r:.008}).sph('#f5c93b',.018,-.08,.43,.188).sph('#f5c93b',.018,.08,.43,.188)}
    else{b.cap(L.out==='stripe'?white:oc,.19,.14,0,.36,0,{s:[1.04,1,.9]});if(L.out==='stripe'){sleeve=white;for(const y of[.27,.35,.43])b.cyl(oc,.1925,.1925,.035,0,y,0,{s:[1.045,1,.905],seg:24})}else b.tor(dk(oc),.176,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]})}
    if(ap){const p=L.out==='longpad'?.07:L.out==='kimjang'||L.out==='trench'?.05:L.out==='padding'?.04:L.out==='santa'||L.out==='dino'?.025:0,sk2=['dobok','hanbok','overall'].includes(L.out)?.03:0,cy=(c,rt,rb,h,y,w)=>b.add(new T.CylinderGeometry(rt,rb,h,18,1,true,-w,w*2),c,0,y,0,{s:[1.06,1,.96]});
      cy(ap,.2+p,.212+p+sk2,.19,.295,.85);cy(ap,.176+p,.2+p,.13,.45,.5);cy(dk(ap),.209+p+sk2*.6,.214+p+sk2,.07,.285,.3);b.tor(dk(ap),.201+p,.01,0,.388,0,{rx:1.57,s:[1.06,.97,1]})}
    const bm=b.mesh();body.add(bm);
    // 다리
    this.legs=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.085,.2,0);g.add(new Mk().cap(pant,.07,.06,0,-.07,0).sph(L.out==='dobok'?sk:'#5b3a2c',.078,0,-.155,.025,{s:[.95,.6,1.3]}).mesh());this.root.add(g);return g});
    // 팔(어깨 → 손)
    this.arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.185,.46,0);const m=new Mk();const w=puff?.074:.056;m.cap(sleeve,w,.1,0,-.08,0);if(puff)m.sph(sleeve,.08,0,-.05,0,{s:[1,.7,1]}).sph(sleeve,.078,0,-.13,0,{s:[1,.7,1]});if(L.out==='stripe')m.cyl(oc,.058,.058,.03,0,-.06,0).cyl(oc,.058,.058,.03,0,-.12,0);if(L.out==='track')m.box('#fff6e4',.012,.17,.02,s*.056,-.08,0,{r:.005});if(L.out==='santa')m.tor('#fffaf0',.054,.022,0,-.145,0,{rx:1.57,kd:5});if(L.ex==='mitt')m.sph(tc,.066,0,-.2,0,{s:[1,1.1,.9]}).sph(tc,.03,-s*.05,-.18,.02).tor('#fff6e4',.05,.018,0,-.15,0,{rx:1.57,kd:5});else m.sph(sk,.056,0,-.2,0);g.add(m.mesh());g.userData.s=s;body.add(g);return g});
    // 머리
    const head=this.head=new T.Group();head.position.y=.76;const h=new Mk();
    h.sph(sk,HR,0,0,0,{s:HEADS,seg:28,seg2:22}).sph(sk,.055,-HR*1.06,-.03,0,{s:[.6,1,.9]}).sph(sk,.055,HR*1.06,-.03,0,{s:[.6,1,.9]});
    const hat=L.hat,cover=['beanie','cap','chef','gunbam','beret','bucket','straw','yang','santa','pan','gat','frog'].includes(hat),r=HR+.018;
    const y0=y=>Math.min(y,.2-low);
    const capG=(len,sc)=>new T.SphereGeometry(r*sc,28,16,0,Math.PI*2,0,Math.PI*len);
    // 뒤로 살짝 돌린 머리뚜껑 + 앞머리
    if(L.hair!=='shaved')h.add(capG(.56,1.03),hc,0,.0,-.012,{rx:-.52,s:[1.08,1,1.03]});else h.add(capG(.5,1.0),'#'+new T.Color(sk).lerp(new T.Color(hc),.42).getHexString(),0,.004,-.012,{rx:-.5,s:[1.08,1.01,1.03]});
    const low=['beanie','gunbam','bucket','santa','pan'].includes(hat)?.075:['yang','frog'].includes(hat)?.105:['cap','straw','beret'].includes(hat)?.06:hat==='band'?.03:0;const bang=(xs,y,sz)=>['cap','yang','frog'].includes(hat)?0:xs.forEach((x,i)=>{y=y0(y);const z=Math.sqrt(Math.max(0,.105-x*x*.9-y*y*.2));h.sph(hc,.085,x,y,z*.92-.012,{s:[sz[0],sz[1],.5],rz:-x*1.6,rx:-.35,seg:12})});
    const back=(y,sy,sz=.9)=>h.sph(hc,.29,0,y,-.075,{s:[1.09,sy,sz],seg:22});
    switch(L.hair){
      case'short':bang([-.17,-.06,.06,.17],.19,[1.05,.85]);back(-.03,.86);if(!cover)h.sph(hc,.05,.02,.33,-.02,{s:[.7,1.2,.7],rz:-.4});break;
      case'dandy':bang([-.2,-.11,0,.1],.17,[1.15,1]);h.sph(hc,.08,.19,cover?y0(.12):.19,.17,{s:[1,cover?.5:.8,.6],rz:-.8});back(-.03,.84);break;
      case'bob':bang([-.17,-.057,.057,.17],.165,[1.1,1.15]);back(-.1,1.0,.98);for(const s of[-1,1])h.sph(hc,.12,s*.27,-.1,.04,{s:[.62,1.5,1.15]});break;
      case'long':bang([-.17,-.06,.06,.17],.175,[1.1,1.05]);back(-.08,.95);h.box(hc,.5,.5,.16,0,-.22,-.21,{r:.075,rx:.06});for(const s of[-1,1])h.cap(hc,.06,.24,s*.275,-.14,.05);break;
      case'pony':bang([-.17,-.06,.06,.17],.185,[1.05,.95]);back(-.03,.88);h.sph('#e8472f',.055,0,.13,-.33).sph(hc,.13,0,.02,-.43,{s:[.85,1.5,.85],rx:.35}).sph(hc,.08,0,-.16,-.45,{s:[.8,1.4,.8]});break;
      case'bun':bang([-.17,-.06,.06,.17],.185,[1.05,.95]);back(-.03,.88);if(cover)h.sph(hc,.1,0,-.05,-.36);else h.sph(hc,.135,0,.37,-.06).tor('#e8472f',.085,.025,0,.28,-.05,{rx:1.4});break;
      case'twin':bang([-.17,-.06,.06,.17],.175,[1.05,1.05]);back(-.03,.88);for(const s of[-1,1])h.sph('#f5c93b',.045,s*.31,.03,-.06).sph(hc,.1,s*.39,-.06,-.06,{s:[.85,1.4,.85],rz:s*.3}).sph(hc,.065,s*.43,-.2,-.05,{s:[.8,1.4,.8]});break;
      case'curtain':for(const q of[-1,1])h.sph(hc,.105,q*.115,y0(.2),.215,{s:[1.25,.62,.5],rz:-q*.62,rx:-.35}).sph(hc,.085,q*.235,y0(.10),.135,{s:[.6,1.35,.8],rz:q*.16});back(-.05,.92);break;
      case'wave':for(const q of[-1,1])h.sph(hc,.105,q*.12,y0(.195),.21,{s:[1.2,.66,.5],rz:-q*.55,rx:-.35});back(-.08,.98);for(const q of[-1,1])for(let i=0;i<4;i++)h.sph(hc,.088-i*.006,q*(.285+(i%2?.03:0)),.02-i*.115,.03-i*.02,{s:[.85,1,1]});for(let i=0;i<9;i++)h.sph(hc,.105,(i%3-1)*.17+(i%2?.02:-.02),-.13-Math.floor(i/3)*.11,-.25+(i%2)*.02,{s:[1.05,1,.7]});break;
      case'wolf':bang([-.18,-.075,.03,.13,.2],.165,[.95,1.15]);back(-.04,.92);for(const q of[-1,1])h.sph(hc,.075,q*.285,-.06,.06,{s:[.55,1.7,.8],rz:q*.12});for(let i=0;i<5;i++)h.add(new T.ConeGeometry(.06,.2,8),hc,(i-2)*.105,-.27-Math.abs(i-2)*-.02,-.21,{rx:2.8+(i%2)*.15,rz:(i-2)*.22,s:[1,1,.7]});if(!cover)for(const[x,y,q]of[[-.1,.31,.5],[.07,.33,-.35],[0,.32,.05]])h.add(new T.ConeGeometry(.05,.13,7),hc,x,y,-.05,{rz:q});break;
      case'spiky':bang([-.17,-.06,.06,.17],.19,[1,.85]);back(-.03,.86);if(!cover)for(let i=0;i<13;i++){const a=i*2.4,q=.09+i*.016,x=Math.cos(a)*q,z=Math.sin(a)*q-.04;h.add(new T.ConeGeometry(.055,.19,7),hc,x*1.15,.335-q*.42,z,{rz:-x*3.6,rx:z*3.2})}break;
      case'braid':bang([-.17,-.06,.06,.17],.175,[1.05,1.05]);back(-.03,.88);for(const q of[-1,1]){for(let i=0;i<5;i++)h.sph(hc,.066-i*.004,q*(.295+(i%2?.018:-.006)),-.08-i*.082,.07,{s:[1.05,.85,1]});h.sph('#e8472f',.034,q*.295,-.485,.07).sph(hc,.045,q*.295,-.54,.07,{s:[.9,1.3,.9]})}break;
      case'shaved':break;
      case'sangtu':h.sph(hc,.28,0,-.0,-.08,{s:[1.08,.9,.9]});if(!cover)h.cyl(hc,.05,.07,.10,0,.345,-.02).sph(hc,.075,0,.42,-.02,{s:[1,1.05,1]}).tor('#c9a24a',.058,.014,0,.345,-.02,{rx:1.57}).cap('#c9a24a',.011,.2,0,.42,-.02,{rz:1.57});h.tor('#f4ead6',.312,.022,0,.1,-.012,{rx:1.32,s:[1.06,1,1]});break;
      case'afro':for(let i=0;i<64;i++){const y=1-(i+.5)/64*1.5,q=Math.sqrt(1-y*y),a=i*2.39996,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>.38&&y<.5||y<-.42)continue;if(cover&&y>.35)continue;h.sph(hc,.125,x*.37,y*.35+.05,z*.34-.05,{seg:9,seg2:7})}break;
      case'perm':for(let i=0;i<30;i++){const a=i*2.4,t=.12+i/30*1.6,yy=Math.cos(t)*.29,rr=Math.sin(t)*.29;const z=Math.sin(a)*rr;if(z>.12&&yy<.17)continue;if(cover&&yy>.12)continue;h.sph(hc,.1,Math.cos(a)*rr*1.05,yy+.03,z-.02,{seg:10,seg2:8})}break}
    // 모자
    if(hat==='band')h.add(new T.SphereGeometry(r*1.075,26,14,0,Math.PI*2,0,Math.PI*.4),tc,0,.012,-.01,{rx:-.3,s:[1.08,1,1.03]}).sph(tc,.05,-.05,.02,-.37,{s:[1.2,.7,.6],rz:.5}).sph(tc,.05,.06,-.0,-.37,{s:[1.2,.7,.6],rz:-.7});
    if(hat==='beanie')h.add(new T.SphereGeometry(r*1.12,26,14,0,Math.PI*2,0,Math.PI*.46),tc,0,.03,-.01,{rx:-.22,s:[1.08,1.06,1.03]}).tor('#fff3df',.325,.05,0,.095,-.035,{rx:1.36,s:[1.07,1.02,1.15]}).sph('#fff3df',.085,0,.41,-.09);
    if(hat==='cap')h.add(new T.SphereGeometry(r*1.1,26,14,0,Math.PI*2,0,Math.PI*.45),tc,0,.03,-.01,{rx:-.2,s:[1.08,1,1.03]}).cyl(dk(tc),.2,.2,.03,0,.135,.29,{s:[1.05,1,.95],rx:.18,seg:24}).sph(dk(tc),.028,0,.385,-.08);
    if(hat==='chef')h.cyl('#fbf8f2',.275,.26,.15,0,.27,-.05,{rx:-.15,seg:26}).sph('#fbf8f2',.17,-.13,.43,-.06).sph('#fbf8f2',.17,.13,.43,-.06).sph('#fbf8f2',.18,0,.47,.02).sph('#fbf8f2',.17,0,.44,-.18).tor(tc,.273,.022,0,.225,-.043,{rx:1.42});
    if(hat==='muffs')h.tor('#3a3d4d',.345,.02,0,.02,0,{arc:Math.PI}).sph(tc,.1,-.345,-.03,0,{s:[.65,1,1]}).sph(tc,.1,.345,-.03,0,{s:[.65,1,1]});
    if(hat==='rabbit'){h.tor(tc,.335,.018,0,.03,-.02,{arc:Math.PI});for(const s of[-1,1])h.cap('#fbf8f2',.055,.2,s*.13,.49,-.03,{rz:-s*.18}).cap('#ffb3c0',.03,.17,s*.13,.49,.006,{rz:-s*.18})}
    if(hat==='gunbam'){h.add(new T.SphereGeometry(r*1.14,26,14,0,Math.PI*2,0,Math.PI*.47),tc,0,.035,-.012,{rx:-.2,s:[1.08,1.02,1.04]});const F2='#a5764c';h.tor(FUR,.335,.052,0,.095,-.02,{rx:1.4,s:[1.05,1.0,1.1],kd:5}).sph(FUR,.13,0,.20,.265,{s:[1.75,.82,.5],rx:-.35,kd:5}).sph(F2,.10,0,.215,.300,{s:[1.7,.66,.36],rx:-.35,kd:5});for(const q of[-1,1]){h.sph(FUR,.125,q*.345,-.10,.0,{s:[.5,1.5,1.05],rz:q*.10,kd:5}).sph(F2,.09,q*.375,-.12,.015,{s:[.5,1.4,.95],rz:q*.10,kd:5}).cap('#4a3322',.010,.12,q*.32,-.33,.05,{rz:-q*.22}).sph('#4a3322',.026,q*.30,-.415,.05)}h.sph(tc,.03,0,.40,-.09)}
    if(hat==='beret')h.sph(tc,.345,-.035,.225,-.045,{s:[1.13,.46,1.08],rz:.13,rx:-.14,seg:28}).tor(dk(tc),.318,.022,0,.135,-.02,{rx:1.42,s:[1.05,1,1]}).cap(dk(tc),.014,.045,-.06,.395,-.07,{rz:.15});
    if(hat==='bucket')h.add(new T.SphereGeometry(r*1.09,26,12,0,Math.PI*2,0,Math.PI*.44),tc,0,.05,-.015,{rx:-.12,s:[1.08,.96,1.03]}).cyl(tc,.335,.475,.10,0,.140,-.015,{rx:-.10,seg:30}).tor(dk(tc),.340,.014,0,.165,-.02,{rx:1.47,s:[1.02,1,1]});
    if(hat==='straw')h.cyl('#e3bd74',.52,.54,.022,0,.165,-.02,{rx:-.10,seg:32}).add(new T.SphereGeometry(r*1.06,26,12,0,Math.PI*2,0,Math.PI*.44),'#ecca86',0,.06,-.02,{rx:-.1,s:[1.05,1,1.02]}).tor(tc,.322,.026,0,.19,-.02,{rx:1.47,s:[1.02,1,1.2]}).tor('#cfa459',.42,.007,0,.178,-.02,{rx:1.47}).tor('#cfa459',.50,.007,0,.176,-.02,{rx:1.47});
    if(hat==='yang'){const W1='#fbf3e2';h.add(new T.SphereGeometry(r*1.10,26,12,0,Math.PI*2,0,Math.PI*.44),W1,0,.035,-.012,{rx:-.22,s:[1.08,1,1.03]}).tor(W1,.330,.040,0,.115,-.02,{rx:1.4,s:[1.05,1,1.2],kd:5}).tor(tc,.338,.011,0,.125,-.018,{rx:1.4,s:[1.08,1.02,1]});for(const q of[-1,1])h.tor(W1,.082,.050,q*.385,.10,.0,{ry:q*1.35,kd:5}).sph(W1,.045,q*.40,.10,.0,{kd:5}).tor(tc,.082,.010,q*.425,.10,.005,{ry:q*1.35})}
    if(hat==='santa')h.add(new T.SphereGeometry(r*1.10,26,14,0,Math.PI*2,0,Math.PI*.46),tc,0,.04,-.012,{rx:-.2,s:[1.07,1.05,1.02]}).add(new T.ConeGeometry(.20,.34,18),tc,.09,.42,-.06,{rz:-.62}).sph(tc,.085,.215,.47,-.06,{s:[1.2,.9,.9]}).cap(tc,.06,.09,.29,.40,-.05,{rz:.55}).sph('#fffaf0',.068,.335,.31,-.04,{kd:5}).tor('#fffaf0',.330,.055,0,.105,-.028,{rx:1.4,s:[1.05,1.0,1.15],kd:5});
    if(hat==='pan')h.cyl('#e9c24a',.315,.335,.20,0,.255,-.02,{rx:-.08,seg:32,kd:4}).cyl('#f2d272',.30,.315,.02,0,.355,-.028,{rx:-.08,seg:32,kd:4}).tor('#d4a72f',.338,.016,0,.160,-.012,{rx:1.49,kd:4}).tor('#d4a72f',.065,.014,-.375,.26,-.02,{kd:4}).tor('#d4a72f',.065,.014,.375,.26,-.02,{kd:4});
    if(hat==='gat'){const K='#1d1a20';h.cyl(K,.56,.58,.014,0,.235,-.02,{rx:-.06,seg:36}).cyl(K,.155,.205,.24,0,.355,-.028,{rx:-.06,seg:28}).cyl('#322d36',.158,.158,.012,0,.476,-.036,{rx:-.06,seg:28}).tor(tc,.206,.010,0,.250,-.022,{rx:1.51});{const pt=[[.335,.18,.06],[.345,.02,.09],[.30,-.16,.13],[.20,-.30,.17],[.10,-.40,.20],[0,-.44,.21]];for(const q of[-1,1]){const cv=new T.CatmullRomCurve3(pt.map(p=>new T.Vector3(q*p[0],p[1],p[2])));h.add(new T.TubeGeometry(cv,20,.006,5),'#2a2228');for(let i=1;i<9;i++){const v=cv.getPoint(i/9);h.sph(i%3===1?'#e8472f':'#e9b24a',.019,v.x,v.y,v.z,{seg:8,seg2:6})}}}}
    if(hat==='frog'){const G='#6cc04f';h.add(new T.SphereGeometry(r*1.13,26,14,0,Math.PI*2,0,Math.PI*.47),G,0,.035,-.012,{rx:-.2,s:[1.08,1.02,1.04]}).tor('#4f9a3a',.342,.022,0,.09,-.03,{rx:1.38,s:[1.05,1,1]});for(const q of[-1,1])h.sph(G,.092,q*.155,.36,.085).sph('#ffffff',.070,q*.158,.372,.118).sph('#26222a',.038,q*.155,.375,.166).sph('#ffffff',.012,q*.155-.012,.390,.200).sph('#ff9db0',.034,q*.225,.215,.262,{s:[1,.7,.4]});h.cap('#2f6a26',.008,.11,0,.245,.312,{rz:1.57})}
    if(hat==='crown'){h.cyl('#ffcf45',.225,.215,.085,0,.345,-.03,{rx:-.1,seg:28,kd:4}).tor('#f0b42c',.222,.014,0,.305,-.026,{rx:1.47,kd:4});for(let i=0;i<7;i++){const a=i*Math.PI*2/7+Math.PI/2,x=Math.cos(a)*.205,z=Math.sin(a)*.205;h.add(new T.ConeGeometry(.052,.13,4),'#ffcf45',x,.44-z*.1,-.03+z,{kd:4}).sph(i%2?'#ffffff':tc,.022,x,.512-z*.1,-.03+z,{seg:8,seg2:6}).sph(i%2?tc:'#5ab8ff',.022,x*1.12,.345-z*.1,-.03+z*1.12,{seg:8,seg2:6})}}
    if(hat==='fish')fishMk(h,.02,.4,-.02,{f:'bean',k:1.35,tilt:.12,ry:0});
    head.add(h.mesh());
    const fg=new T.SphereGeometry(HR*1.012,24,18,Math.PI/2-.82,1.64,Math.PI/2-.72,1.5);this.fm=new T.Mesh(fg,face(fcOf(L),''));this.fm.scale.set(...HEADS);head.add(this.fm);
    if(L.ex==='glass'||L.ex==='sun'){const e=new Mk();for(const s of[-1,1]){e.tor('#3a2a2a',.068,.011,s*.108,.012,.292,{ry:s*.33,seg:26});if(L.ex==='sun')e.cyl('#23232b',.067,.067,.012,s*.108,.012,.288,{rx:1.57,rz:-s*.33})}e.cap('#3a2a2a',.009,.04,0,.02,.31,{rz:1.57});head.add(e.mesh())}
    if(L.ex==='heartg'){const sh=new T.Shape();sh.moveTo(0,-.075);sh.bezierCurveTo(-.115,.0,-.085,.085,-.032,.075);sh.bezierCurveTo(-.012,.072,0,.058,0,.044);sh.bezierCurveTo(0,.058,.012,.072,.032,.075);sh.bezierCurveTo(.085,.085,.115,.0,0,-.075);const hg=k=>new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false,curveSegments:8}).scale(k,k,1);const e=new Mk();for(const q of[-1,1])e.add(hg(1.16),tc,q*.112,.012,.288,{ry:q*.33}).add(hg(.88),'#5a1f3a',q*.114,.013,.294,{ry:q*.33});e.cap(tc,.010,.05,0,.03,.312,{rz:1.57});head.add(e.mesh())}
    if(L.ex==='must'){const e=new Mk();for(const q of[-1,1])e.sph('#3f2618',.045,q*.040,-.082,.304,{s:[1.25,.52,.45],rz:-q*.18}).sph('#3f2618',.026,q*.098,-.072,.290,{s:[1.3,.55,.5],rz:q*.65});head.add(e.mesh())}
    if(L.ex==='eyep')head.add(new Mk().sph('#1d1a20',.092,.112,.014,.250,{s:[1,.92,.52],ry:.36}).tor('#1d1a20',.318,.010,0,.055,-.005,{rx:1.57,ry:.20,s:[1.05,1.0,1]}).mesh());
    if(L.ex==='bow'){const e=new Mk();for(const q of[-1,1])e.add(new T.ConeGeometry(.055,.10,12),tc,q*.058,.515,.205,{rz:q*1.57,s:[1,1,.55]});e.sph(dk(tc),.026,0,.515,.215);body.add(e.mesh())}
    if(L.ex==='cape'){const e=new Mk();for(let i=0;i<9;i++){const a=(i-4)*.27;e.box(i%2?tc:dk(tc),.092,.44,.022,Math.sin(a)*.275,.30,-Math.cos(a)*.245,{ry:-a,rx:.14,r:.01})}e.tor(tc,.150,.034,0,.525,0,{rx:1.5}).sph('#ffcf45',.028,0,.500,.172);body.add(e.mesh())}
    if(L.ex==='wing'){const e=new Mk();for(const q of[-1,1])for(const[x,y,k,z]of[[.17,.47,.15,.55],[.25,.42,.13,.9],[.285,.33,.11,1.25],[.26,.245,.09,1.6]])e.sph('#ffffff',k,q*x,y,-.215,{s:[.46,1.25,.24],rz:-q*z,kd:5});body.add(e.mesh())}
    if(L.ex==='mask')head.add(new Mk().sph('#fbf8f2',.16,0,-.13,.19,{s:[1.1,.72,.75]}).mesh());
    if(L.ex==='scarf')body.add(new Mk().tor(tc,.155,.058,0,.52,.01,{rx:1.5}).box(tc,.09,.2,.05,.1,.42,.19,{r:.025,rz:.12}).mesh());
    head.scale.setScalar(1.05);body.scale.set(1.08,1,1.1);body.add(head);this.hold=new T.Group();this.hold.position.set(0,.29,.35);body.add(this.hold);this.root.add(body);this.mood='x';this.setMood('')}
  setShoe(n){if(n===this.sh)return;this.sh=n;this.legs.forEach(l=>{if(l.userData.s)l.remove(l.userData.s);l.userData.s=null;if(n){const q=bl('shoe');q.position.set(0,-.150,.022);q.scale.setScalar(1.06+n*.03);l.add(q);l.userData.s=q}})}
  setMood(m){if(m===this.mood)return;this.mood=m;this.fm.material=face(fcOf(this.look),m)}
  // mv: 걷는 세기, carry: 들고 있나, work: 0 없음 1 썰기 2 설거지 3 긁기 4 만세
  anim(dt,mv,carry,work){this.t+=dt;this.phase+=dt*mv*13;const s=Math.sin(this.phase),c=Math.cos(this.phase),k=1-Math.pow(.0005,dt);this.mvS=(this.mvS||0)+(mv-(this.mvS||0))*k;const w=this.mvS;
    this.legs[0].rotation.x=s*.85*w;this.legs[1].rotation.x=-s*.85*w;this.body.position.y=Math.abs(c)*.045*w+Math.sin(this.t*2.2)*.006;this.body.rotation.set(.1*w+(work===1||work===3?.12:0),0,s*.05*w);
    const bl5=work===5?.17:work===6?.08:0;this.hb=(this.hb||0)+(bl5-(this.hb||0))*k;this.head.rotation.set(this.hb-.06*w+Math.sin(this.t*2.2+.6)*.015,Math.sin(this.t*.7)*.06*(1-w),-s*.03*w);
    this.arms.forEach((a,i)=>{const sd=a.userData.s;let x=(i?s:-s)*.8*w+.05,z=sd*.28,y=0;if(carry){x=-1.25;z=sd*-.12}
      if(work===1){x=i?-1.1-Math.abs(Math.sin(this.t*14))*.7:-1.15;z=sd*-.15}if(work===2){x=-1.15+Math.sin(this.t*11+(i?0:3))*.25;z=sd*(-.1+Math.cos(this.t*11)*.2)}if(work===3){x=-1.2+Math.sin(this.t*16)*.25;z=sd*-.15}if(work===5){x=-1.98+Math.sin(this.t*3)*.03;z=sd*-.62}if(work===6){x=-1.45+Math.sin(this.t*17+(i?0:3.14))*.10;z=sd*-.52}if(work===7){x=-1.32+Math.sin(this.t*2.6+i)*.07;z=sd*-.02}if(work===4){x=-2.8+Math.sin(this.t*12+i)*.2;z=sd*.35}
      a.rotation.x+=(x-a.rotation.x)*k;a.rotation.z+=(z-a.rotation.z)*k;const q=work===5?1.32:work===6?1.12:1;a.scale.y+=(q-a.scale.y)*k});
    this.hold.rotation.z=-this.body.rotation.z*.5}
}
// 알바: 담당마다 앞치마 색이 다름
export const staffLook=(v,r)=>({...randLook(v*31+7),ap:{serve:0,cook:3,side:5}[r]??0,out:['sweat','stripe','hood','overall','track'][v%5],hat:['cap','none','beanie','none','beret'][(v>>3)%5]});
export function randLook(v){let a=v>>>0;const r=n=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return Math.floor(a/4294967296*n)};
  const g=k=>k[r(k.length)][0],w=a=>a[r(a.length)];return{skin:w([0,1,2,3,5,6,7,8,0,1,4,9]),hair:g(HAIR.filter(h=>h[0]!=='afro'&&h[0]!=='sangtu')),hc:w([0,0,1,1,2,3,4,5,6,7,14]),out:w(['sweat','padding','stripe','padding','longpad','longpad','dobok','overall','hood','track','kimjang','trench','suit']),oc:r(16),ap:-1,hat:w(['none','none','none','none','beanie','cap','muffs','gunbam','beret','bucket','santa']),tc:r(16),face:w(['smile','round','smile','sleepy','proud','star','moon','cat','puppy','cool']),ec:w([0,0,0,1,1,2,3,4]),mo:w(['base','base','base','omega','lips','flat','fang']),lc:r(3),mk:w(['none','none','snow','snow','blush','freck','mole']),ex:w(['none','none','none','glass','scarf','scarf','mitt','must'])}}

export function catMk(){const g=new T.Group;g.add(bl('cat'));const t=bl('cat_tail');t.position.set(.08,.05,-.13);g.add(t);g.userData.tail=t;return g}
const FI={tang:{rz:-.55},cafe:{rx:.30},burger:{rx:.22,ry:.3},pizza:{rx:.85,ry:-.25}};
export function iconModel(g){if(g==='pc')return bl('kb_pc');if(g==='bike'||/^tb\d$/.test(g))return bl(g);if(MENU[g]&&g!=='burger'&&g!=='pizza'&&g!=='tang'&&g!=='cafe')return bl(g);if(g==='kb_truck'){const c=bl('cab');return c}if(g==='safe')return bl('safe');if(g==='st_tteok'||g==='st_hotteok'){const t=g.slice(3),s=stationMesh(t);s.userData.food.add(twoFood(t,'d',4-(t==='hotteok'),0));return s}if(g==='alba')return new Chef(staffLook(5,'serve')).root;if(g==='bank')return shared('ic_bank',()=>{const m=new Mk();m.box('#b8ad98',.72,.05,.44,0,.025,0,{r:.01}).box('#cfc4ae',.64,.05,.38,0,.07,0,{r:.01}).box('#e9dfca',.56,.32,.28,0,.25,-.02,{r:.01}).box('#7a3d1c',.12,.22,.02,0,.21,.13,{r:.006}).box('#cfc4ae',.66,.05,.38,0,.435,0,{r:.01});for(let i=0;i<4;i++)m.cyl('#fff8ea',.030,.034,.31,-.24+i*.16,.255,.15,{seg:16});m.add(new T.CylinderGeometry(.36,.36,.34,3,1),'#d2452f',0,.505,0,{rx:Math.PI/2,ry:0,s:[1,1,.42]}).cyl('#ffcf45',.055,.055,.03,0,.51,.18,{rx:1.57,seg:22});return m});if(g==='oden'||g==='spicy'||g==='tteok'||g==='hotteok'||g.startsWith('hb:'))return sideMk(new Mk,g,0,0,0,{k:1.75,rx:g==='tteok'?.35:0,rz:g==='hotteok'?0:g==='tteok'?-.15:-.55,ry:g==='oden'||g==='spicy'?-1.0:0,od:'ZYX'}).mesh();if(FI[g])return sideMk(new Mk,g,0,0,0,{k:1.6,...FI[g]}).mesh();if(g==='fryer'||g==='st_fryer'){const s=stationMesh('fryer');s.userData.food.add(fryFood(['chili','chili','cheese','cheese']));return s}
  if(g.startsWith('fish:'))return itemMesh({k:'fish',f:g.slice(5)});if(['bag','batter','bean','custard','sweet','pz'].includes(g))return itemMesh({k:g,c:g==='bag'?['fish:bean','fish:bean']:undefined});
  if(g==='mold'){const m=stationMesh('mold');m.userData.food.add(moldFood('done','bean'));return m}if(g==='warmer'){const m=stationMesh(g);m.userData.food.add(warmFood(['bean','bean','custard','bean','bean','custard']));return m}if(g==='freezer'){const m=stationMesh(g);m.userData.food.add(coldFood(['bean','bean','custard','custard','bean','bean','custard','custard']));return m}if(g==='robo')return bl('robot');if(g==='cat')return catMk();if(g.startsWith('d_'))return bl(g);if(g==='radio')return bl('radio');if(['counter','flipper','picker','belt','pourer','filler','packer'].includes(g))return stationMesh(g);if(g==='stool')return bl('stool');if(g.startsWith('size')){const n=+g[4];return shared('ic_'+g,()=>{const m=new Mk();const w=.5+n*.16;for(let i=0;i<5+n*2;i++)m.box(i%2?'#ffd23e':'#e23b22',w/(5+n*2)+.002,.03,.36,-w/2+w/(5+n*2)*(i+.5),.42,0,{r:.008,rx:.25});m.box('#ee6a1f',w,.17,.3,0,.09,0,{r:.02}).box('#d3d8df',w+.02,.025,.32,0,.185,0,{r:.01});for(const x of[-1,1])m.cyl('#c3c9d2',.012,.012,.26,x*(w/2-.02),.3,.1);return m})}
  return shared('ic_'+g,()=>{const m=new Mk();switch(g){
    case'coin':for(const[x,y,z]of[[0,0,0],[.02,.05,.01],[-.01,.1,0]])m.cyl('#f5b93b',.17,.17,.04,x,y,z,{seg:26}).cyl('#ffd970',.12,.12,.044,x,y,z,{seg:26});break;
    case'heart':m.sph('#ff5a6e',.12,-.08,.08,0,{s:[1,1,.7]}).sph('#ff5a6e',.12,.08,.08,0,{s:[1,1,.7]}).add(new T.ConeGeometry(.185,.26,20),'#ff5a6e',0,-.09,0,{rx:Math.PI,s:[1,1,.55]});break;
    case'shoe':m.sph('#fbf8f2',.13,.07,.0,0,{s:[1.5,.75,.85]}).cap('#ef5a2c',.09,.08,-.07,.09,0).box('#3a3d4d',.42,.05,.21,.04,-.09,0,{r:.025}).box('#ef5a2c',.03,.12,.23,.05,.03,0,{rz:-.5,r:.01});break;
    case'fire':m.add(new T.ConeGeometry(.17,.4,16),'#ff7a2c',0,.08,0).sph('#ff7a2c',.17,0,-.1,0).add(new T.ConeGeometry(.1,.26,16),'#ffd34d',0,0,.09).sph('#ffd34d',.1,0,-.12,.09).add(new T.ConeGeometry(.08,.22,12),'#ff7a2c',.13,.03,0,{rz:-.35});break;
    case'pan':m.box('#2b2f38',.5,.08,.4,0,0,0,{r:.03}).box('#454a55',.42,.02,.32,0,.045,0,{r:.01}).cap('#8a4b2a',.03,.2,.36,.02,0,{rz:1.57});break;
    case'bonus':fishMk(m,-.02,.0,0,{f:'bean',k:.95,ry:.25});m.cyl('#e8362a',.12,.12,.035,.17,.1,.13,{rx:1.1,seg:24}).box('#fff4d8',.13,.03,.03,.17,.125,.16,{r:.008,rx:1.1-1.57}).box('#fff4d8',.03,.13,.03,.17,.125,.16,{r:.008,rx:1.1-1.57});break;
    case'crisp':fishMk(m,0,0,0,{f:'custard',k:1,ry:-.3,plain:1});for(const[x,y,z,q]of[[.2,.12,.05,.035],[.27,.05,.1,.026],[.12,.17,-.02,.024],[-.2,.12,.02,.03]])m.add(new T.OctahedronGeometry(q*1.5),'#ffe89a',x,y,z,{s:[.6,1.5,.6]});break;
    case'snow':for(let i=0;i<3;i++){const a=i*Math.PI/3;m.cap('#8fd0f0',.022,.42,0,0,0,{rz:a});for(const d of[-1,1])for(const e of[-1,1]){const l=.15*d;m.cap('#8fd0f0',.016,.08,-Math.sin(a)*l-Math.sin(a+e*.9*d)*.045*d,Math.cos(a)*l+Math.cos(a+e*.9*d)*.045*d,0,{rz:a+e*.9*d})}}m.sph('#e4f6ff',.05,0,0,.01);break;
    case'jar':m.cyl('#d8ecf2',.15,.15,.28,0,0,0).cyl('#ef5a2c',.16,.16,.07,0,.17,0);for(let i=0;i<5;i++)m.cyl('#f5b93b',.07,.07,.025,Math.cos(i*2)*.06,-.1+i*.03,.1,{rx:.5+i*.4});break;
    default:m.box('#888',.2,.2,.2,0,0,0)}return m})}
