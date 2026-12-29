import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import idx from './kit.json';
import blx from './bl.json';
let blBuf=null;const blG={};
// 블렌더로 만든 모형. pal 을 주면 붕어빵처럼 익은 정도(0~1)를 두 색 사이로 칠함
export function blGeo(n,pal){const key=n+(pal||'');if(blG[key])return blG[key];const d=blx[n],g=new T.BufferGeometry,N=new Float32Array(d.v*3),C=new Float32Array(d.v*3),n8=new Int8Array(blBuf,d.n,d.v*3),q=new Uint8Array(blBuf,d.q,d.v*3),k=new Float32Array(d.v),k8=new Uint8Array(blBuf,d.k,d.v),c=new T.Color,a=pal&&new T.Color(pal[0]),b=pal&&new T.Color(pal[1]);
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
export async function loadKit(base){blBuf=await fetch(base+'bl.bin?'+blx.fish.v+blx.st_mold.v).then(r=>r.arrayBuffer());U.tM.value=await new T.TextureLoader().loadAsync(base+'mat.png');U.tM.value.wrapS=U.tM.value.wrapT=T.RepeatWrapping;U.tM.value.anisotropy=4;const[b,r,c]=await Promise.all([fetch(base+'kit.bin').then(r=>r.arrayBuffer()),...['r','c'].map(t=>new T.TextureLoader().loadAsync(base+'tex_'+t+'.png'))]);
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

// ── 손에 드는 것
const FISH=c=>c.slice(5);
export function itemMesh(it){if(it.k==='batter'){const g=bl('kettle');g.scale.setScalar(.92);return g}if(it.k==='bag'){const G=new T.Group;G.add(bl('bag'));if(it.c.length)G.add(shared('bagc_'+[...it.c].sort().join(),()=>{const m=new Mk();it.c.forEach((c,i)=>{const x=(i-(it.c.length-1)/2)*.075,h=.24;if(c==='oden'){m.cap('#d9a35e',.009,.3,x,h+.1,.02,{rz:-x});for(const q of[.05,.11])m.box('#f0d9a4',.058,.05,.035,x,h+q,.02,{r:.016})}else fishMk(m,x,h+.03,(i%2)*.04-.02,{f:c.slice(5),k:.78,ry:1.35+x*2,tilt:1.45})});return m}));return G}const key=it.k+(it.c?'|'+[...it.c].sort().join():'')+(it.f||'');
  return shared('it_'+key,()=>{const m=new Mk();
    switch(it.k){
      case'batter':m.cyl('#d9dde2',.13,.15,.2,0,.1,0).cyl('#f2f4f6',.135,.135,.02,0,.205,0).cyl('#f3dfae',.115,.115,.012,0,.217,0).cyl('#d9dde2',.022,.035,.17,.18,.15,0,{rz:-.75}).tor('#8a4b2a',.085,.018,-.15,.12,0,{arc:4.2,rz:1.05});break;
      case'bean':m.cyl('#c9ced6',.15,.1,.1,0,.05,0).sph('#5a2430',.13,0,.09,0,{s:[1,.5,1]}).sph('#6e2f3c',.05,.05,.14,.02).sph('#6e2f3c',.045,-.04,.145,-.03).cap('#c98b4a',.016,.2,.1,.2,0,{rz:-.6});break;
      case'custard':m.cyl('#c9ced6',.15,.1,.1,0,.05,0).sph('#ffdc6b',.13,0,.09,0,{s:[1,.55,1]}).sph('#ffe693',.05,.02,.16,0).cap('#c98b4a',.016,.2,.1,.2,0,{rz:-.6});break;
      case'sweet':m.cyl('#c9ced6',.15,.1,.1,0,.05,0).sph('#7a45a0',.13,0,.09,0,{s:[1,.55,1]}).sph('#a878cc',.05,.02,.16,0).cap('#c98b4a',.016,.2,.1,.2,0,{rz:-.6});break;
      case'pz':m.cyl('#c9ced6',.15,.1,.1,0,.05,0).sph('#c23a1c',.13,0,.09,0,{s:[1,.5,1]}).sph('#ffd85e',.035,.05,.145,.02).sph('#ffd85e',.032,-.05,.145,-.03).sph('#ffd85e',.03,-.01,.15,.06).cap('#c98b4a',.016,.2,.1,.2,0,{rz:-.6});break;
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
export function stationMesh(t){const g=new T.Group();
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
  if(t==='oden'){g.userData.sk=[];for(let i=0;i<4;i++){const s=shared('skewer',()=>{const m=new Mk();m.cap('#d9a35e',.011,.42,0,.1,0);for(let j=0;j<3;j++)m.box('#f0d9a4',.09,.055,.05,(j%2)*.014-.007,.02+j*.06,0,{r:.022});return m});s.position.set(-.28+i*.18,.75,-.02+(i%2)*.1);s.rotation.set(-.35,0,.12*(i-1.5));g.add(s);g.userData.sk.push(s)}}
  return g}
export function coldFood(c){return shared('cf_'+c.join(),()=>{const m=new Mk();c.forEach((f,i)=>fishMk(m,-.29+(i%4)*.195,.505,-.24+Math.floor(i/4)*.235,{f,k:.56,ry:1.57,tilt:0}));return m})}
export function warmFood(c){c=[...c].sort();return shared('wf_'+c.join(),()=>{const m=new Mk();c.forEach((f,i)=>fishMk(m,-.31+(i%4)*.205,.56+(i>3?.0:0),i<4?.2:-.13,{f,k:.66,ry:1.4+(i%3)*.12,tilt:.35}));return m})}
export function moldFood(st,f){if(st==='empty')return null;return shared('mf_'+st+f,()=>{const m=new Mk();for(const z of[-.16,.2]){
    if(st==='flip2')fishMk(m,0,.525,z,{f,k:1.32});else if(st==='batter'||st==='fill'||st==='a'){fishMk(m,.0,.5,z,{raw:1,k:st==='a'?1.3:1.2});if(st==='fill')m.sph({bean:'#5a2430',sweet:'#8a55b0',pz:'#d8431f'}[f]||'#ffd257',.07,-.01,.57,z,{s:[1.4,.5,.8]})}
    else fishMk(m,0,.525,z,{f,k:1.32,burnt:st==='burnt'})}return m})}

// ── 캐릭터
export const SKIN=['#ffdfc4','#f7c9a0','#e8ac7c','#c4865a','#8d5a3a'];
export const HAIRC=['#2b2023','#5b3524','#8e5a33','#c98d4b','#e7c06a','#c2485a','#e88aa8','#7a6ad8','#4f8fc9','#e9e6e0'];
export const CLOTHC=['#e8472f','#f0912d','#f5c93b','#6fb552','#2f9c8c','#3b82d0','#6a5bd0','#d95c96','#f4f1ea','#3a3d4d'];
export const HAIR=[['short','짧은 머리',0],['dandy','댄디컷',0],['bob','단발',0],['long','긴 생머리',0],['pony','포니테일',0],['bun','당고 머리',600],['twin','양갈래',600],['perm','뽀글 파마',900]];
export const OUTFIT=[['sweat','맨투맨',0],['padding','패딩',0],['overall','멜빵바지',500],['dobok','도복',800],['stripe','줄무늬 티',500],['hanbok','생활한복',1500]];
export const HAT=[['none','없음',0],['band','머릿수건',0],['beanie','방울 털모자',400],['cap','캡 모자',400],['muffs','귀마개',600],['chef','요리사 모자',900],['rabbit','토끼 머리띠',1200],['fish','붕어빵 모자',2500]];
export const FACE=[['smile','생긋',0],['round','동글',0],['wink','윙크',300],['sleepy','나른',300],['proud','당당',500]];
export const EXTRA=[['none','없음',0],['glass','동그란 안경',400],['sun','선글라스',800],['scarf','목도리',600],['mask','마스크',300]];
export const defLook=i=>i?{skin:0,hair:'bob',hc:1,out:'sweat',oc:7,ap:8,hat:'none',tc:0,face:'smile',ex:'none'}:{skin:1,hair:'dandy',hc:0,out:'sweat',oc:5,ap:0,hat:'band',tc:0,face:'smile',ex:'none'};
const faceTex={};
function face(kind,mood,skin){const k=kind+mood+skin;if(faceTex[k])return faceTex[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';
  const L=82,R=174,Y=126,ink='#33211d',eye=(x,shut)=>{g.fillStyle=g.strokeStyle=ink;g.lineWidth=9;
    if(mood==='happy'||shut==='arc'){g.beginPath();g.arc(x,Y+8,17,Math.PI*1.12,Math.PI*1.88);g.stroke();return}
    if(mood==='angry'||mood==='sad'){}
    const h=kind==='round'?25:kind==='sleepy'?13:21;g.beginPath();g.ellipse(x,Y,kind==='round'?18:15,h,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+5,Y-h*.42,kind==='sleepy'?4:6.5,0,7);g.fill();g.globalAlpha=.8;g.beginPath();g.arc(x-5,Y+h*.4,3,0,7);g.fill();g.globalAlpha=1;
    if(kind==='sleepy'){g.strokeStyle=ink;g.lineWidth=8;g.beginPath();g.moveTo(x-20,Y-9);g.lineTo(x+20,Y-9);g.stroke()}};
  eye(L);eye(R,kind==='wink'?'arc':0);
  g.strokeStyle='rgba(70,40,30,.75)';g.lineWidth=7;const b=mood==='angry'?[10,-6]:mood==='sad'?[-8,5]:kind==='proud'?[7,-3]:[0,0],by=Y-40;g.beginPath();g.moveTo(L-16,by-b[0]*.4+ (b[1]<0?-4:4));g.quadraticCurveTo(L,by-8,L+16,by+b[0]);g.moveTo(R+16,by-b[0]*.4+(b[1]<0?-4:4));g.quadraticCurveTo(R,by-8,R-16,by+b[0]);g.stroke();
  g.fillStyle='rgba(255,110,100,.42)';for(const x of[L-22,R+22]){g.beginPath();g.ellipse(x,Y+34,19,12,0,0,7);g.fill()}
  g.strokeStyle='#8a3a33';g.lineWidth=7;g.beginPath();const my=Y+42;
  if(mood==='angry'){g.moveTo(114,my+10);g.quadraticCurveTo(128,my-4,142,my+10);g.stroke()}else if(mood==='sad'){g.moveTo(116,my+8);g.quadraticCurveTo(128,my,140,my+8);g.stroke()}
  else if(mood==='happy'){g.fillStyle='#8a3a33';g.moveTo(106,my-4);g.quadraticCurveTo(128,my+36,150,my-4);g.closePath();g.fill();g.fillStyle='#ff8f86';g.beginPath();g.ellipse(128,my+12,10,5,0,0,7);g.fill()}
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
    if(L.out==='padding'){b.sph(oc,.235,0,.27,0,{s:[1,.62,.9]}).sph(oc,.235,0,.37,0,{s:[.98,.55,.88]}).sph(oc,.21,0,.46,0,{s:[1,.5,.9]}).tor(dk(oc),.13,.04,0,.52,0,{rx:1.57})}
    else if(L.out==='dobok'){sleeve=white;pant=white;b.cap(white,.19,.14,0,.36,0,{s:[1.04,1,.9]}).cyl(white,.2,.24,.12,0,.23,0).box('#26262c',.05,.26,.02,-.05,.42,.165,{rz:-.5,rx:-.12,r:.008}).box('#26262c',.05,.26,.02,.05,.42,.165,{rz:.5,rx:-.12,r:.008}).tor(oc,.198,.026,0,.3,0,{rx:1.57,s:[1.04,.93,1]}).box(oc,.045,.13,.025,.035,.235,.215,{rz:.25,r:.01}).box(oc,.045,.12,.025,-.035,.235,.215,{rz:-.25,r:.01})}
    else if(L.out==='hanbok'){pant=dk(oc);b.cap(oc,.19,.12,0,.37,0,{s:[1.05,1,.9]}).cyl(oc,.2,.25,.1,0,.25,0).box(white,.045,.24,.02,-.045,.44,.163,{rz:-.55,rx:-.12,r:.008}).box(white,.045,.24,.02,.045,.44,.165,{rz:.55,rx:-.12,r:.008}).box('#e8472f',.03,.17,.02,.05,.3,.195,{rz:.2,r:.008}).box('#e8472f',.03,.13,.02,.0,.31,.197,{rz:-.3,r:.008})}
    else if(L.out==='overall'){pant=oc;sleeve=white;b.cap(white,.19,.14,0,.37,0,{s:[1.03,1,.9]}).cyl(oc,.203,.215,.16,0,.26,0,{s:[1.03,1,.92]}).box(oc,.2,.14,.03,0,.38,.168,{r:.02}).box(oc,.035,.2,.02,-.1,.47,.13,{rx:-.5,r:.008}).box(oc,.035,.2,.02,.1,.47,.13,{rx:-.5,r:.008}).sph('#f5c93b',.018,-.08,.43,.188).sph('#f5c93b',.018,.08,.43,.188)}
    else{b.cap(L.out==='stripe'?white:oc,.19,.14,0,.36,0,{s:[1.04,1,.9]});if(L.out==='stripe'){sleeve=white;for(const y of[.27,.35,.43])b.cyl(oc,.1925,.1925,.035,0,y,0,{s:[1.045,1,.905],seg:24})}else b.tor(dk(oc),.176,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]})}
    if(ap){const p=L.out==='padding'?.04:0,sk2=['dobok','hanbok','overall'].includes(L.out)?.03:0,cy=(c,rt,rb,h,y,w)=>b.add(new T.CylinderGeometry(rt,rb,h,18,1,true,-w,w*2),c,0,y,0,{s:[1.06,1,.96]});
      cy(ap,.2+p,.212+p+sk2,.19,.295,.85);cy(ap,.176+p,.2+p,.13,.45,.5);cy(dk(ap),.209+p+sk2*.6,.214+p+sk2,.07,.285,.3);b.tor(dk(ap),.201+p,.01,0,.388,0,{rx:1.57,s:[1.06,.97,1]})}
    const bm=b.mesh();body.add(bm);
    // 다리
    this.legs=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.085,.2,0);g.add(new Mk().cap(pant,.07,.06,0,-.07,0).sph(L.out==='dobok'?sk:'#5b3a2c',.078,0,-.155,.025,{s:[.95,.6,1.3]}).mesh());this.root.add(g);return g});
    // 팔(어깨 → 손)
    this.arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.185,.46,0);const m=new Mk();const w=L.out==='padding'?.074:.056;m.cap(sleeve,w,.1,0,-.08,0);if(L.out==='padding')m.sph(sleeve,.08,0,-.05,0,{s:[1,.7,1]}).sph(sleeve,.078,0,-.13,0,{s:[1,.7,1]});if(L.out==='stripe')m.cyl(oc,.058,.058,.03,0,-.06,0).cyl(oc,.058,.058,.03,0,-.12,0);m.sph(sk,.056,0,-.2,0);g.add(m.mesh());g.userData.s=s;body.add(g);return g});
    // 머리
    const head=this.head=new T.Group();head.position.y=.76;const h=new Mk();
    h.sph(sk,HR,0,0,0,{s:HEADS,seg:28,seg2:22}).sph(sk,.055,-HR*1.06,-.03,0,{s:[.6,1,.9]}).sph(sk,.055,HR*1.06,-.03,0,{s:[.6,1,.9]});
    const hat=L.hat,cover=['beanie','cap','chef'].includes(hat),r=HR+.018;
    const y0=y=>Math.min(y,.2-low);
    const capG=(len,sc)=>new T.SphereGeometry(r*sc,28,16,0,Math.PI*2,0,Math.PI*len);
    // 뒤로 살짝 돌린 머리뚜껑 + 앞머리
    h.add(capG(.56,1.03),hc,0,.0,-.012,{rx:-.52,s:[1.08,1,1.03]});
    const low=hat==='beanie'?.075:hat==='cap'?.05:hat==='band'?.03:0;const bang=(xs,y,sz)=>hat==='cap'?0:xs.forEach((x,i)=>{y=y0(y);const z=Math.sqrt(Math.max(0,.105-x*x*.9-y*y*.2));h.sph(hc,.085,x,y,z*.92-.012,{s:[sz[0],sz[1],.5],rz:-x*1.6,rx:-.35,seg:12})});
    const back=(y,sy,sz=.9)=>h.sph(hc,.29,0,y,-.075,{s:[1.09,sy,sz],seg:22});
    switch(L.hair){
      case'short':bang([-.17,-.06,.06,.17],.19,[1.05,.85]);back(-.03,.86);if(!cover)h.sph(hc,.05,.02,.33,-.02,{s:[.7,1.2,.7],rz:-.4});break;
      case'dandy':bang([-.2,-.11,0,.1],.17,[1.15,1]);h.sph(hc,.08,.19,.19,.17,{s:[1,.8,.6],rz:-.8});back(-.03,.84);break;
      case'bob':bang([-.17,-.057,.057,.17],.165,[1.1,1.15]);back(-.1,1.0,.98);for(const s of[-1,1])h.sph(hc,.12,s*.27,-.1,.04,{s:[.62,1.5,1.15]});break;
      case'long':bang([-.17,-.06,.06,.17],.175,[1.1,1.05]);back(-.08,.95);h.box(hc,.5,.5,.16,0,-.22,-.21,{r:.075,rx:.06});for(const s of[-1,1])h.cap(hc,.06,.24,s*.275,-.14,.05);break;
      case'pony':bang([-.17,-.06,.06,.17],.185,[1.05,.95]);back(-.03,.88);h.sph('#e8472f',.055,0,.13,-.33).sph(hc,.13,0,.02,-.43,{s:[.85,1.5,.85],rx:.35}).sph(hc,.08,0,-.16,-.45,{s:[.8,1.4,.8]});break;
      case'bun':bang([-.17,-.06,.06,.17],.185,[1.05,.95]);back(-.03,.88);if(cover)h.sph(hc,.1,0,-.05,-.36);else h.sph(hc,.135,0,.37,-.06).tor('#e8472f',.085,.025,0,.28,-.05,{rx:1.4});break;
      case'twin':bang([-.17,-.06,.06,.17],.175,[1.05,1.05]);back(-.03,.88);for(const s of[-1,1])h.sph('#f5c93b',.045,s*.31,.03,-.06).sph(hc,.1,s*.39,-.06,-.06,{s:[.85,1.4,.85],rz:s*.3}).sph(hc,.065,s*.43,-.2,-.05,{s:[.8,1.4,.8]});break;
      case'perm':for(let i=0;i<30;i++){const a=i*2.4,t=.12+i/30*1.6,yy=Math.cos(t)*.29,rr=Math.sin(t)*.29;const z=Math.sin(a)*rr;if(z>.12&&yy<.17)continue;if(cover&&yy>.12)continue;h.sph(hc,.1,Math.cos(a)*rr*1.05,yy+.03,z-.02,{seg:10,seg2:8})}break}
    // 모자
    if(hat==='band')h.add(new T.SphereGeometry(r*1.075,26,14,0,Math.PI*2,0,Math.PI*.4),tc,0,.012,-.01,{rx:-.3,s:[1.08,1,1.03]}).sph(tc,.05,-.05,.02,-.37,{s:[1.2,.7,.6],rz:.5}).sph(tc,.05,.06,-.0,-.37,{s:[1.2,.7,.6],rz:-.7});
    if(hat==='beanie')h.add(new T.SphereGeometry(r*1.12,26,14,0,Math.PI*2,0,Math.PI*.46),tc,0,.03,-.01,{rx:-.22,s:[1.08,1.06,1.03]}).tor('#fff3df',.325,.05,0,.095,-.035,{rx:1.36,s:[1.07,1.02,1.15]}).sph('#fff3df',.085,0,.41,-.09);
    if(hat==='cap')h.add(new T.SphereGeometry(r*1.1,26,14,0,Math.PI*2,0,Math.PI*.45),tc,0,.03,-.01,{rx:-.2,s:[1.08,1,1.03]}).cyl(dk(tc),.2,.2,.03,0,.135,.29,{s:[1.05,1,.95],rx:.18,seg:24}).sph(dk(tc),.028,0,.385,-.08);
    if(hat==='chef')h.cyl('#fbf8f2',.275,.26,.15,0,.27,-.05,{rx:-.15,seg:26}).sph('#fbf8f2',.17,-.13,.43,-.06).sph('#fbf8f2',.17,.13,.43,-.06).sph('#fbf8f2',.18,0,.47,.02).sph('#fbf8f2',.17,0,.44,-.18).tor(tc,.273,.022,0,.225,-.043,{rx:1.42});
    if(hat==='muffs')h.tor('#3a3d4d',.345,.02,0,.02,0,{arc:Math.PI}).sph(tc,.1,-.345,-.03,0,{s:[.65,1,1]}).sph(tc,.1,.345,-.03,0,{s:[.65,1,1]});
    if(hat==='rabbit'){h.tor(tc,.335,.018,0,.03,-.02,{arc:Math.PI});for(const s of[-1,1])h.cap('#fbf8f2',.055,.2,s*.13,.49,-.03,{rz:-s*.18}).cap('#ffb3c0',.03,.17,s*.13,.49,.006,{rz:-s*.18})}
    if(hat==='fish')fishMk(h,.02,.4,-.02,{f:'bean',k:1.35,tilt:.12,ry:0});
    head.add(h.mesh());
    const fg=new T.SphereGeometry(HR*1.012,24,18,Math.PI/2-.82,1.64,Math.PI/2-.72,1.5);this.fm=new T.Mesh(fg,face(L.face,'',L.skin));this.fm.scale.set(...HEADS);head.add(this.fm);
    if(L.ex==='glass'||L.ex==='sun'){const e=new Mk();for(const s of[-1,1]){e.tor('#3a2a2a',.068,.011,s*.108,.012,.292,{ry:s*.33,seg:26});if(L.ex==='sun')e.cyl('#23232b',.067,.067,.012,s*.108,.012,.288,{rx:1.57,rz:-s*.33})}e.cap('#3a2a2a',.009,.04,0,.02,.31,{rz:1.57});head.add(e.mesh())}
    if(L.ex==='mask')head.add(new Mk().sph('#fbf8f2',.16,0,-.13,.19,{s:[1.1,.72,.75]}).mesh());
    if(L.ex==='scarf')body.add(new Mk().tor(tc,.155,.058,0,.52,.01,{rx:1.5}).box(tc,.09,.2,.05,.1,.42,.19,{r:.025,rz:.12}).mesh());
    head.scale.setScalar(1.05);body.scale.set(1.08,1,1.1);body.add(head);this.hold=new T.Group();this.hold.position.set(0,.29,.35);body.add(this.hold);this.root.add(body);this.mood='x';this.setMood('')}
  setShoe(n){if(n===this.sh)return;this.sh=n;this.legs.forEach(l=>{if(l.userData.s)l.remove(l.userData.s);l.userData.s=null;if(n){const q=bl('shoe');q.position.set(0,-.150,.022);q.scale.setScalar(1.06+n*.03);l.add(q);l.userData.s=q}})}
  setMood(m){if(m===this.mood)return;this.mood=m;this.fm.material=face(this.look.face,m,this.look.skin)}
  // mv: 걷는 세기, carry: 들고 있나, work: 0 없음 1 썰기 2 설거지 3 긁기 4 만세
  anim(dt,mv,carry,work){this.t+=dt;this.phase+=dt*mv*13;const s=Math.sin(this.phase),c=Math.cos(this.phase),k=1-Math.pow(.0005,dt);this.mvS=(this.mvS||0)+(mv-(this.mvS||0))*k;const w=this.mvS;
    this.legs[0].rotation.x=s*.85*w;this.legs[1].rotation.x=-s*.85*w;this.body.position.y=Math.abs(c)*.045*w+Math.sin(this.t*2.2)*.006;this.body.rotation.set(.1*w+(work===1||work===3?.12:0),0,s*.05*w);
    this.head.rotation.set(-.06*w+Math.sin(this.t*2.2+.6)*.015,Math.sin(this.t*.7)*.06*(1-w),-s*.03*w);
    this.arms.forEach((a,i)=>{const sd=a.userData.s;let x=(i?s:-s)*.8*w+.05,z=sd*.28,y=0;if(carry){x=-1.25;z=sd*-.12}
      if(work===1){x=i?-1.1-Math.abs(Math.sin(this.t*14))*.7:-1.15;z=sd*-.15}if(work===2){x=-1.15+Math.sin(this.t*11+(i?0:3))*.25;z=sd*(-.1+Math.cos(this.t*11)*.2)}if(work===3){x=-1.2+Math.sin(this.t*16)*.25;z=sd*-.15}if(work===4){x=-2.8+Math.sin(this.t*12+i)*.2;z=sd*.35}
      a.rotation.x+=(x-a.rotation.x)*k;a.rotation.z+=(z-a.rotation.z)*k});
    this.hold.rotation.z=-this.body.rotation.z*.5}
}
export function randLook(v){let a=v>>>0;const r=n=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return Math.floor(a/4294967296*n)};
  const g=k=>k[r(k.length)][0];return{skin:r(4),hair:g(HAIR),hc:r(6),out:['sweat','padding','stripe','sweat','padding','dobok','overall'][r(7)],oc:r(10),ap:-1,hat:['none','none','none','beanie','cap','muffs','none'][r(7)],tc:r(8),face:['smile','round','smile','sleepy','proud'][r(5)],ex:['none','none','none','glass','scarf','scarf','none'][r(7)]}}

export function catMk(){const g=new T.Group;g.add(bl('cat'));const t=bl('cat_tail');t.position.set(.08,.05,-.13);g.add(t);g.userData.tail=t;return g}
export function iconModel(g){
  if(g.startsWith('fish:'))return itemMesh({k:'fish',f:g.slice(5)});if(['bag','batter','bean','custard','sweet','pz'].includes(g))return itemMesh({k:g,c:g==='bag'?['fish:bean','fish:bean']:undefined});
  if(g==='mold'){const m=stationMesh('mold');m.userData.food.add(moldFood('done','bean'));return m}if(g==='warmer'){const m=stationMesh(g);m.userData.food.add(warmFood(['bean','bean','custard','bean','bean','custard']));return m}if(g==='freezer'){const m=stationMesh(g);m.userData.food.add(coldFood(['bean','bean','custard','custard','bean','bean','custard','custard']));return m}if(g==='robo')return bl('robot');if(g==='cat')return catMk();if(g==='radio')return bl('radio');if(['counter','flipper','picker','belt','pourer','filler','packer'].includes(g))return stationMesh(g);if(g==='stool')return bl('stool');if(g.startsWith('size')){const n=+g[4];return shared('ic_'+g,()=>{const m=new Mk();const w=.5+n*.16;for(let i=0;i<5+n*2;i++)m.box(i%2?'#ffd23e':'#e23b22',w/(5+n*2)+.002,.03,.36,-w/2+w/(5+n*2)*(i+.5),.42,0,{r:.008,rx:.25});m.box('#ee6a1f',w,.17,.3,0,.09,0,{r:.02}).box('#d3d8df',w+.02,.025,.32,0,.185,0,{r:.01});for(const x of[-1,1])m.cyl('#c3c9d2',.012,.012,.26,x*(w/2-.02),.3,.1);return m})}
  return shared('ic_'+g,()=>{const m=new Mk();switch(g){
    case'oden':m.cap('#d9a35e',.014,.5,0,.05,0,{rz:-.5});for(let j=0;j<3;j++)m.box('#f0d9a4',.15,.085,.07,(j-1)*.055+.03,.02+(j-1)*.1+.04,0,{r:.035,rz:-.5});break;
    case'coin':for(const[x,y,z]of[[0,0,0],[.02,.05,.01],[-.01,.1,0]])m.cyl('#f5b93b',.17,.17,.04,x,y,z,{seg:26}).cyl('#ffd970',.12,.12,.044,x,y,z,{seg:26});break;
    case'heart':m.sph('#ff5a6e',.12,-.08,.08,0,{s:[1,1,.7]}).sph('#ff5a6e',.12,.08,.08,0,{s:[1,1,.7]}).add(new T.ConeGeometry(.185,.26,20),'#ff5a6e',0,-.09,0,{rx:Math.PI,s:[1,1,.55]});break;
    case'shoe':m.sph('#fbf8f2',.13,.07,.0,0,{s:[1.5,.75,.85]}).cap('#ef5a2c',.09,.08,-.07,.09,0).box('#3a3d4d',.42,.05,.21,.04,-.09,0,{r:.025}).box('#ef5a2c',.03,.12,.23,.05,.03,0,{rz:-.5,r:.01});break;
    case'fire':m.add(new T.ConeGeometry(.17,.4,16),'#ff7a2c',0,.08,0).sph('#ff7a2c',.17,0,-.1,0).add(new T.ConeGeometry(.1,.26,16),'#ffd34d',0,0,.09).sph('#ffd34d',.1,0,-.12,.09).add(new T.ConeGeometry(.08,.22,12),'#ff7a2c',.13,.03,0,{rz:-.35});break;
    case'pan':m.box('#2b2f38',.5,.08,.4,0,0,0,{r:.03}).box('#454a55',.42,.02,.32,0,.045,0,{r:.01}).cap('#8a4b2a',.03,.2,.36,.02,0,{rz:1.57});break;
    case'bonus':fishMk(m,-.02,.0,0,{f:'bean',k:.95,ry:.25});m.cyl('#e8362a',.12,.12,.035,.17,.1,.13,{rx:1.1,seg:24}).box('#fff4d8',.13,.03,.03,.17,.125,.16,{r:.008,rx:1.1-1.57}).box('#fff4d8',.03,.13,.03,.17,.125,.16,{r:.008,rx:1.1-1.57});break;
    case'crisp':fishMk(m,0,0,0,{f:'custard',k:1,ry:-.3,plain:1});for(const[x,y,z,q]of[[.2,.12,.05,.035],[.27,.05,.1,.026],[.12,.17,-.02,.024],[-.2,.12,.02,.03]])m.add(new T.OctahedronGeometry(q*1.5),'#ffe89a',x,y,z,{s:[.6,1.5,.6]});break;
    case'snow':for(let i=0;i<3;i++){const a=i*Math.PI/3;m.cap('#8fd0f0',.022,.42,0,0,0,{rz:a});for(const d of[-1,1])for(const e of[-1,1]){const l=.15*d;m.cap('#8fd0f0',.016,.08,-Math.sin(a)*l-Math.sin(a+e*.9*d)*.045*d,Math.cos(a)*l+Math.cos(a+e*.9*d)*.045*d,0,{rz:a+e*.9*d})}}m.sph('#e4f6ff',.05,0,0,.01);break;
    case'jar':m.cyl('#d8ecf2',.15,.15,.28,0,0,0).cyl('#ef5a2c',.16,.16,.07,0,.17,0);for(let i=0;i<5;i++)m.cyl('#f5b93b',.07,.07,.025,Math.cos(i*2)*.06,-.1+i*.03,.1,{rx:.5+i*.4});break;
    case'tang':m.cap('#d9a35e',.014,.62,0,0,0,{rz:-.5});['#e8362a','#7fbf4d','#ff8a2c','#e8362a'].forEach((c,i)=>{const t=(i-1.4)*.13;m.sph(c,.078,t*.48,t*.88,0).sph('#fff',.02,t*.48-.03,t*.88+.035,.06)});break;
    case'cafe':m.cyl('#fff3df',.17,.125,.34,0,0,0,{seg:26}).cyl('#8f5328',.176,.15,.13,0,-.01,0,{seg:26}).cyl('#5b3524',.18,.18,.04,0,.19,0,{seg:26}).cyl('#5b3524',.15,.16,.04,0,.225,0,{seg:26});break;
    case'burger':m.cyl('#e0a04a',.2,.18,.07,0,-.1,0,{seg:26}).cyl('#7a4326',.21,.21,.06,0,-.035,0,{seg:26}).box('#ffd257',.36,.02,.36,0,.0,0,{r:.008,ry:.4}).cyl('#6fb552',.225,.225,.03,0,.025,0,{seg:14}).cyl('#e8472f',.19,.19,.03,0,.055,0,{seg:26}).sph('#e0a04a',.205,0,.07,0,{s:[1,.68,1],seg:26});for(let i=0;i<9;i++){const a=i*2.4,r=.03+i*.013;m.sph('#fff3df',.014,Math.cos(a)*r,.205-r*r*2.2,Math.sin(a)*r,{seg:6,seg2:5,s:[1,.6,1.5]})}break;
    case'pizza':m.add(new T.CylinderGeometry(.42,.42,.045,16,1,false,-.42,.84),'#ffd257',0,.02,-.2).add(new T.TorusGeometry(.42,.04,8,16,.84),'#d98b3a',0,.03,-.2,{rx:1.57,rz:0,ry:0,s:1});for(const[x,z]of[[-.05,.05],[.07,.12],[.0,-.06]])m.cyl('#d9402a',.045,.045,.03,x,.045,z);break;
    default:m.box('#888',.2,.2,.2,0,0,0)}return m})}
