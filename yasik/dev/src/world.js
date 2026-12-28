import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {patchMat,kit,Mk,stationMesh,moldFood,itemMesh,Chef,randLook,shared,VM,GLOW,fishMk,iconModel,TOP} from './models.js';
import {W,H,SLOTS} from './sim.js';
export const wx=x=>x-W/2,wz=y=>y-H/2;
const lerpA=(a,b,k)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*k};
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const glowTex=()=>canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
export class World{
  constructor(cv){const lowEnd=(navigator.hardwareConcurrency||8)<=4;
    this.R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});this.R.setPixelRatio(Math.min(devicePixelRatio||1,lowEnd?1.4:1.8));
    this.R.shadowMap.enabled=true;this.R.shadowMap.type=T.PCFSoftShadowMap;
    const s=this.S=new T.Scene();s.background=new T.Color('#141a38');s.fog=new T.Fog('#141a38',22,42);
    this.C=new T.PerspectiveCamera(30,1,.5,80);this.cp=new T.Vector3(0,8,12);this.cl=new T.Vector3();this.view='title';
    this.R.toneMapping=T.NeutralToneMapping;this.R.toneMappingExposure=1.0;{const pm=new T.PMREMGenerator(this.R);s.environment=pm.fromScene(new RoomEnvironment,.04).texture;s.environmentIntensity=.32}
    s.add(new T.HemisphereLight('#a9c0ee','#6a4f40',.8));const mo=new T.DirectionalLight('#a9bcf5',.6);mo.position.set(-6,9,-3);s.add(mo);
    const d=this.sun=new T.SpotLight('#ffcf98',235,28,.74,.85,2);d.position.set(1.8,9.4,2.4);d.target.position.set(0,0,-.5);d.castShadow=true;d.shadow.mapSize.set(lowEnd?1024:2048,lowEnd?1024:2048);d.shadow.camera.near=3;d.shadow.camera.far=16;d.shadow.normalBias=.03;d.shadow.bias=-.0004;d.shadow.radius=5;s.add(d,d.target);
    {const p=new T.PointLight('#ffa850',30,9,1.8);p.position.set(0,2.1,-H/2-.7);s.add(p)}
    {const p=new T.PointLight('#ffae5c',10,6,1.8);p.position.set(-.5,2,H/2+1.6);s.add(p)}
    this.fill=new T.DirectionalLight('#ffe6cc',0);this.fill.position.set(1.5,2.2,6);s.add(this.fill);
    this.env();this.tiles=new Map;this.people=new Map;this.cust=new Map;this.puffs=[];this.tm=0;
    this.hl=new T.Mesh(new Mk().box('#ffd43b',1.1,.05,.06,0,0,.53,{r:.02}).box('#ffd43b',1.1,.05,.06,0,0,-.53,{r:.02}).box('#ffd43b',.06,.05,1.1,.53,0,0,{r:.02}).box('#ffd43b',.06,.05,1.1,-.53,0,0,{r:.02}).geo(),GLOW);this.hl.visible=false;s.add(this.hl);
    this.arrow=new T.Mesh(new Mk().add(new T.ConeGeometry(.2,.3,4),'#ffd43b',0,0,0,{rx:Math.PI,ry:.785}).box('#ffd43b',.14,.22,.14,0,.24,0,{r:.02}).geo(),GLOW);this.arrow.visible=false;s.add(this.arrow);
    const pt=canvasTex(64,64,(g)=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
    this.pt=pt;for(let i=0;i<46;i++){const m=new T.Sprite(new T.SpriteMaterial({map:pt,transparent:true,depthWrite:false,opacity:0}));m.visible=false;s.add(m);this.puffs.push({m,t:9,l:1,v:new T.Vector3})}
    this.hearts=[];const hg=iconModel('heart').geometry;for(let i=0;i<14;i++){const m=new T.Mesh(hg,VM);m.visible=false;s.add(m);this.hearts.push({m,t:9,l:1,v:new T.Vector3})}
  }
  env(){const s=this.S;
    const TL=new T.TextureLoader,al=TL.load('a/stone.jpg'),nm=TL.load('a/stone_n.jpg');for(const t of[al,nm]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(68/4.6,68/4.6);t.anisotropy=8}al.colorSpace=T.SRGBColorSpace;const mt=TL.load('a/mat.png');mt.wrapS=mt.wrapT=T.RepeatWrapping;
    const gm=new T.MeshStandardMaterial({map:al,normalMap:nm,normalScale:new T.Vector2(1.1,1.1),roughness:1});gm.onBeforeCompile=h=>{h.uniforms.tS={value:mt};h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
      h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tS;varying vec2 vW;float sn;').replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 q=max(abs(vW)-vec2(${(W/2+.35).toFixed(2)},${(H/2+.35).toFixed(2)}),0.);float ds=length(q);float n=texture2D(tS,vW*.05).r*.86+texture2D(tS,vW*.16+.3).r*.14;float st=texture2D(normalMap,vNormalMapUv).b;
 float path=smoothstep(1.2,2.6,abs(vW.y+4.9));sn=smoothstep(.0,.075,n-.645+.10*smoothstep(1.5,8.,ds)*path+.11*exp(-ds*2.6)-.12*(1.-path));sn*=.9+.1*st;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.96)*(.84+.3*n),sn);}`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(texture2D(normalMap,vNormalMapUv).b,.9,sn);')
      .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replaceAll('mapN.xy *= normalScale;','mapN.z=sqrt(max(.01,1.-dot(mapN.xy,mapN.xy)));mapN.xy*=normalScale*(1.-.85*sn);'))};
    const g=new T.Mesh(new T.PlaneGeometry(68,68),gm);g.rotation.x=-Math.PI/2;g.position.y=-.01;g.receiveShadow=true;s.add(g);
    // 주방 바닥: 나무 발판
    const f=new Mk();for(let i=0;i<18;i++)f.box(['#7d4d2c','#88552f','#744526'][i%3],W+.3,.05,H/17.4-.03,0,.005,-H/2+.17+i*(H/17.4),{r:.02});const fm=f.mesh();fm.castShadow=false;s.add(fm);
    // 눈 쌓인 자리
    const sn=new Mk();for(const[x,z,q]of[[-7.6,1.6,1],[7.7,2.1,1.1],[-7.8,-5,1.1],[7.4,-5.2,1],[-5.4,5.6,.9],[4.9,6.2,1.2],[1.2,8.4,1],[-2.6,-8.7,1],[2.4,-9.4,1]])for(let i=0;i<7;i++)sn.sph('#eef3ff',(.4+(i*37%5)*.07)*q,x+Math.cos(i*2.1+x)*.62*q,-.06,z+Math.sin(i*1.7+z)*.46*q,{s:[1.35,.36,1.05],seg:22,seg2:14});const snm=sn.mesh();snm.castShadow=false;s.add(snm);
    // 골목 건물
    const L=['building_A_withoutBase','building_C_withoutBase','building_E_withoutBase','building_B_withoutBase','building_D_withoutBase','building_F_withoutBase'];
    L.concat(L).forEach((n,i)=>{const m=kit(n,2.1);m.position.set(-17+i*3.6,0,-11.5-(i%2)*.7);m.castShadow=false;s.add(m);(this.front=this.front||[]).push(m)});
    L.slice(0,6).forEach((n,i)=>{const side=i<3?-1:1;const m=kit(n,2);m.position.set(side*11.5,0,-6+(i%3)*4.4);m.rotation.y=-side*Math.PI/2;m.castShadow=false;s.add(m)});
    // 뒷골목(제목 화면에서 보이는 쪽)
    L.concat(L).forEach((n,i)=>{const m=kit(n,2.1);m.position.set(-18+i*3.4,0,13.2+(i%2));m.rotation.y=Math.PI;m.castShadow=false;s.add(m);this.back=(this.back||[]);this.back.push(m)});
    const put=(n,x,z,sc,ry=0)=>{const m=kit(n,sc);m.position.set(x+Math.sign(x)*1.3,0,z);m.rotation.y=ry;s.add(m);return m};
    put('streetlight',-6.3,-5.4,2.6,1.57);put('streetlight',6.3,-5.4,2.6,-1.57);put('bench',-7.6,-3.2,1.9,1.2);put('trash_A',6.3,-3.9,1.8);put('box_A',6,3.3,1.8,.4);put('box_B',6.9,2.7,1.8,-.3);put('firehydrant',-6.5,-2.2,2);put('car_hatchback',-8.6,-7.7,2.2,1.57);put('car_taxi',5.7,-8,2.2,-1.57);
    put('crate_onions',-5.9,1.3,.42,.2);put('crate',-5.95,2.4,.42,-.1);put('crate_potatoes',-5.95,2.35,.42).position.y=.34;put('pot_large',5.9,1,.5,.7);
    // 빨간 플라스틱 의자
    for(const[x,z]of[[-6.2,.1],[6.1,-.2],[-2.4,5],[-1.2,5.4]]){const m=shared('pstool',()=>{const k=new Mk();k.box('#e23d2e',.5,.06,.5,0,.42,0,{r:.03}).box('#c22d20',.44,.05,.44,0,.36,0,{r:.02});for(const a of[-1,1])for(const b of[-1,1])k.box('#e23d2e',.09,.4,.09,a*.19,.2,b*.19,{r:.02,rx:b*-.1,rz:a*.1});return k});m.position.set(x+Math.sign(x)*1.3,0,z);m.rotation.y=x;s.add(m)}
    const gas=new Mk().cyl('#8f98a8',.24,.24,.6,0,.34,0).sph('#8f98a8',.24,0,.62,0,{s:[1,.5,1]}).cyl('#e8472f',.08,.08,.12,0,.8,0).mesh();gas.position.set(6.7,0,2);s.add(gas);
    // 포장마차 뼈대
    const st=this.stall=new T.Group();s.add(st);const p=new Mk(),X=W/2+.3,Z0=-H/2-.18,Z1=H/2+.2;for(const x of[-X,X]){p.cyl('#6e4426',.06,.075,2.6,x,1.3,Z0,{seg:10});p.cyl('#6e4426',.06,.07,1.5,x,.75,Z1,{seg:10});p.cyl('#6e4426',.045,.045,H+.5,x,1.42,0,{rx:Math.PI/2,seg:10});for(const z of[Z0,Z1])p.tor('#d9a35e',.075,.018,x,1.42,z,{rx:1.57})}p.cyl('#6e4426',.045,.045,2*X+.2,0,2.55,Z0,{rz:Math.PI/2,seg:10});st.add(p.mesh());
    const fold=(sx,inn)=>{const g=new T.PlaneGeometry(H+.36,1.4,72,10),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i),v=(.7-a.getY(i))/1.4;const sc=Math.sin(u*1.05+.4)**2*.12;a.setXYZ(i,u,a.getY(i)-sc*(1-v)*.6,(1-v)*.5*(inn?-1:1)+Math.sin(u*9)*.035*(.3+v)+Math.sin(u*3.3+1)*.05*v+v*v*.16*(inn?-1:1))}g.computeVertexNormals();return g};
    const sd=new Mk();for(const x of[-X,X]){const o=x<0?-1:1;sd.add(fold(o,0),'#ef5a2c',x+o*.02,.72,0,{ry:o*Math.PI/2});sd.add(fold(o,1),'#e8472f',x-o*.0,.72,0,{ry:-o*Math.PI/2});for(const[z,l]of[[-2.3,1.1],[-.4,.6],[1.5,1.3]])sd.sph('#eef3ff',.1,x+o*.5,1.42,z,{s:[1.1,.55,l*5],seg:14,seg2:10})}st.add(sd.mesh());
    // 앞 처마(간판 천)
    const bt=canvasTex(1536,192,(c,w,h)=>{c.fillStyle='#e9502a';c.fillRect(0,0,w,h);for(let i=0;i<24;i+=2){c.fillStyle='#fff3df';c.fillRect(i*64,h-46,64,46)}c.fillStyle='#fff3df';c.font='104px Jua';c.textAlign='center';c.textBaseline='middle';[['어묵',250],['붕어빵',768],['국물 공짜',1286]].forEach(([t,x])=>c.fillText(t,x,78))});this.bt=bt;
    const bn=new T.Mesh(new T.PlaneGeometry(2*X+.1,1.15),new T.MeshBasicMaterial({map:bt,side:T.FrontSide}));bn.rotation.y=Math.PI;bn.position.set(0,2.2,Z0-.08);
    const roof=this.roof=new T.Group(),rf=new Mk();for(let i=0;i<14;i++){const w=(2*X+.5)/14,x=-X-.25+w*(i+.5),c=i%2?'#fff3df':'#ef5a2c';rf.box(c,w+.005,.07,3.65,x,3.2,-1.68,{rx:-.3,r:.02});rf.box(c,w+.005,.07,3.65,x,3.2,1.72,{rx:.3,r:.02})}{const q=rf.mesh();q.scale.z=H/6;roof.add(q,bn)}
    const bp=new Mk();for(const x of[-X,X])bp.cyl('#6e4426',.06,.06,2.7,x,1.3,Z1);roof.add(bp.mesh());st.add(roof);
    // 전구 줄
    const wire=new Mk(),bulbs=new Mk();for(let i=0;i<=12;i++){const u=i/12,x=-X+u*2*X,y=2.42-Math.sin(u*Math.PI*3)**2*.16;wire.cyl('#2b2540',.015,.02,.09,x,y-.02,Z0);bulbs.sph('#ffe08a',.072,x,y-.12,Z0,{seg:12})}this.bulbs=bulbs.mesh(GLOW);st.add(wire.mesh(),this.bulbs);
    {const ps=[];for(let i=0;i<=12;i++){const u=i/12;ps.push(-X+u*2*X,2.42-Math.sin(u*Math.PI*3)**2*.16-.12,Z0)}for(const x of[-X,X])for(let i=0;i<7;i++){const y=1.36-Math.sin(i/6*Math.PI)**2*.12,z=Z0+.3+i*(H-.2)/6;ps.push(x+Math.sign(x)*.38,y,z)}
      const bs=new Mk();for(let i=39;i<ps.length;i+=3)bs.sph('#ffe08a',.05,ps[i],ps[i+1],ps[i+2],{seg:10});st.add(bs.mesh(GLOW));const gg=new T.BufferGeometry;gg.setAttribute('position',new T.Float32BufferAttribute(ps,3));this.halo=new T.Points(gg,new T.PointsMaterial({map:glowTex(),color:'#ff9c3a',size:1.5,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));st.add(this.halo)}
    // 가게가 크면서 늘어나는 장식
    this.deco=[];const d1=new T.Group();const ln=new Mk(),lg=new Mk();for(const x of[-X,X])for(let i=0;i<9;i++){const u=i/8;lg.sph(['#ff7b6b','#ffd34d','#7be08c','#76b8ff'][i%4],.06,x,1.12-Math.sin(u*Math.PI*2)**2*.08,Z0+.2+u*(H-.1),{seg:10});}d1.add(lg.mesh(GLOW));
    const d2=new T.Group();for(const x of[-X-.02,X+.02]){const m=new Mk().sph('#e8362a',.24,0,0,0,{s:[1,1.12,1]}).cyl('#3a2a2a',.1,.1,.06,0,.27,0).cyl('#3a2a2a',.1,.1,.06,0,-.27,0).cyl('#f5b93b',.02,.02,.16,0,-.36,0).mesh(patchMat(new T.MeshStandardMaterial({vertexColors:true,emissive:'#c23a14',emissiveIntensity:1.3})));m.position.set(x,2.05,Z0-.28);d2.add(m)}
    const d3=new T.Group();const sg=new Mk();sg.box('#4a2b1a',2.2,.95,.12,0,0,0,{r:.08}).box('#6b3d22',2.05,.8,.14,0,0,0,{r:.05});fishMk(sg,-.05,0,-.1,{f:'bean',k:3.1,tilt:Math.PI/2});fishMk(sg,.05,0,.1,{f:'bean',k:3.1,tilt:Math.PI/2});const sgm=sg.mesh();sgm.position.set(-X-1.6,2.35,Z0-.3);const po=new Mk().cyl('#d5d9e2',.06,.06,2.1,0,0,0).mesh();po.position.set(-X-1.6,.95,Z0-.3);d3.add(sgm,po);
    for(const d of[d1,d2,d3]){d.visible=false;s.add(d);this.deco.push(d)}
    // 눈
    const n=240,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*26;a[i*3+1]=Math.random()*9;a[i*3+2]=(Math.random()-.5)*24}const sg2=new T.BufferGeometry;sg2.setAttribute('position',new T.BufferAttribute(a,3));this.snow=new T.Points(sg2,new T.PointsMaterial({color:'#fff',size:.075,transparent:true,opacity:.8,depthWrite:false}));s.add(this.snow)}
  redrawSign(){ // 글꼴이 늦게 와도 간판 글자가 제대로
    const c=this.bt.image,g=c.getContext('2d');g.fillStyle='#e9502a';g.fillRect(0,0,1536,146);g.fillStyle='#fff3df';g.font='104px Jua';g.textAlign='center';g.textBaseline='middle';[['어묵',250],['붕어빵',768],['국물 공짜',1286]].forEach(([t,x])=>g.fillText(t,x,78));this.bt.needsUpdate=true}
  resize(){const w=innerWidth,h=innerHeight;this.w=w;this.h=h;this.R.setSize(w,h,false);this.C.aspect=w/h;this.C.updateProjectionMatrix();this.fit()}
  // 주방 전체가 화면에 꽉 차도록 거리 계산
  fit(){const port=this.w<this.h*.8,hw=(port?3.75:W/2)+.38,zt=-H/2-.6,zb=H/2+.2,c=this.C,land=this.w>this.h*1.15,pitch=land?.78:.74,dir=new T.Vector3(0,Math.sin(pitch),Math.cos(pitch)),pts=[[-hw,0,zt],[hw,0,zt],[-hw,0,zb],[hw,0,zb],[-hw+.4,1.5,zt-.1],[hw-.4,1.5,zt-.1]].map(p=>new T.Vector3(...p));
    const top=land?74:Math.max(96,this.h*.13),bot=land?6:Math.min(250,this.h*.29),side=6;const aw=this.w-side*2,ah=this.h-top-bot;let lo=5,hi=60,box;c.clearViewOffset();
    for(let i=0;i<26;i++){const d=(lo+hi)/2;c.position.copy(dir).multiplyScalar(d);c.lookAt(0,0,0);c.updateMatrixWorld();c.updateProjectionMatrix();let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){const q=p.clone().project(c);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}
      const pw=(x1-x0)/2*this.w,ph=(y1-y0)/2*this.h;box=[y0,y1];if(pw>aw||ph>ah)lo=d;else hi=d}
    this.kd=hi;this.panMax=Math.max(0,W/2-hw+.75);this.ps=land?1.2:1.32;this.kdir=dir;const midPx=(1-(box[0]+box[1])/2)/2*this.h,want=top+ah/2;this.koff=midPx-want;if(this.view==='play'){this.S.fog.near=this.kd+7;this.S.fog.far=this.kd+24}}
  target(){const t=this.view,port=this.w<this.h;if(t==='play'){const x=Math.max(-this.panMax,Math.min(this.panMax,(this.fx||0)*.85));return[this.kdir.clone().multiplyScalar(this.kd).setX(x),new T.Vector3(x,0,0),this.koff]}
    if(t==='dress')return port?[new T.Vector3(0,1.25,5.4),new T.Vector3(0,.62,0).add(new T.Vector3(0,0,0)),this.h*.19]:[new T.Vector3(0,1.25,4.2),new T.Vector3(0,.6,0),0,this.w*.27];
    const a=Math.sin(this.tm*.12)*.6;return port?[new T.Vector3(3.4+a,2.7,-19),new T.Vector3(0,1.5,-1.5),this.h*.02]:[new T.Vector3(3+a,2.3,-13.5),new T.Vector3(0,1.5,-2),this.h*.1,this.w*.12]}
  setView(v,snap){this.view=v;this.fill.intensity=v==='dress'?1.5:.25;this.fill.visible=v==='dress';this.roof.visible=v==='title';this.back.forEach(m=>m.visible=v!=='play');this.front.forEach(m=>m.visible=v!=='title');this.S.fog.near=v==='play'?this.kd+7:24;this.S.fog.far=v==='play'?this.kd+24:46;this.stall.visible=v!=='dress';if(snap)this.snap=1;this.snap=1}
  perf(dt){if(document.hidden||dt>.6)return;this.pA=(this.pA||0)+dt;this.pN=(this.pN||0)+1;if(this.pA<1.6||this.pN<8)return;const f=this.pA/this.pN;this.pA=this.pN=0;if(f<.027)return;const r=this.R.getPixelRatio(),px=this.w*this.h*r*r,lo=(devicePixelRatio||1)>=1.5?1.25:.6,sh=this.sun.shadow;this.lv=(this.lv||0)+1;
    if(this.lv===1){sh.mapSize.set(1024,1024);if(sh.map){sh.map.dispose();sh.map=null}this.S.traverse(o=>{if(o.isPointLight&&o.position.z>0)o.visible=false});if(px>1.5e6)this.R.setPixelRatio(Math.max(lo,Math.sqrt(1.5e6/(this.w*this.h))))}
    else if(r>lo+.02)this.R.setPixelRatio(Math.max(lo,r*(f>.05?.7:.85)));else if(this.lv<12&&!this.lite){this.lite=1;this.sun.castShadow=false;this.S.traverse(o=>{if(o.isPointLight)o.visible=false})}
    this.R.setSize(this.w,this.h,false)}
  tileMesh(k,a){let e=this.tiles.get(k);if(e&&e.t===a.t)return e;if(e)this.S.remove(e.g);const g=stationMesh(a.t),[x,y]=k.split(',').map(Number);g.position.set(wx(x+.5),0,wz(y+.5));this.S.add(g);e={t:a.t,g,it:new T.Group,pop:0};e.it.position.y=TOP;g.add(e.it);this.tiles.set(k,e);return e}
  shade(s){const k=Object.keys(s.tiles).sort().join();if(k===this.shK)return;this.shK=k;const Q=32,w=(W+2)*Q,h=(H+2)*Q;if(!this.shC){this.shC=document.createElement('canvas');this.shC.width=w;this.shC.height=h;this.shT=new T.CanvasTexture(this.shC);const m=new T.Mesh(new T.PlaneGeometry(W+2,H+2),new T.MeshBasicMaterial({map:this.shT,transparent:true,depthWrite:false,color:'#120608'}));m.rotation.x=-Math.PI/2;m.position.y=.036;this.S.add(m);this.shM=m}
    const c=this.shC.getContext('2d');c.clearRect(0,0,w,h);c.shadowColor='rgba(0,0,0,.95)';c.shadowBlur=Q*.55;c.shadowOffsetX=5000;c.fillStyle='#000';for(const t in s.tiles){const[x,y]=t.split(',').map(Number);c.fillRect((x+1)*Q-5000,(y+1)*Q,Q,Q)}this.shT.needsUpdate=true}
  setItem(grp,it){const k=it?JSON.stringify([it.k,it.c,it.f]):'';if(grp.userData.k===k)return false;grp.userData.k=k;grp.clear();if(it)grp.add(itemMesh(it));return true}
  puff(x,y,z,o={}){const p=this.puffs.find(p=>p.t>=p.l);if(!p)return;p.t=0;p.l=o.l||1.3;p.sz=o.sz||.35;p.op=o.op||.4;p.m.material.color.set(o.c||'#ffffff');p.m.position.set(x+(Math.random()-.5)*.25,y,z+(Math.random()-.5)*.2);p.v.set((Math.random()-.5)*.25,o.v||.55,0);p.m.visible=true}
  foot(root){const m=new T.Mesh(this.ftG||(this.ftG=new T.PlaneGeometry(.95,.72)),this.ftM||(this.ftM=new T.MeshBasicMaterial({map:this.pt,color:'#0a0408',transparent:true,opacity:.55,depthWrite:false})));m.rotation.x=-Math.PI/2;m.position.y=.012;root.add(m);root.userData.ft=m}
  heart(x,z){for(let i=0;i<4;i++){const h=this.hearts.find(p=>p.t>=p.l);if(!h)return;h.t=-i*.09;h.l=1.2;h.m.position.set(x+(Math.random()-.5)*.6,1.1,z);h.v.set((Math.random()-.5)*.5,.9,0)}}
  sync(s,me,mePos,dt,tk,g){this.tm+=dt;
    const lv=[3,5,7];this.deco.forEach((d,i)=>d.visible=(this.view!=='dress')&&!!s&&s.day>=lv[i]);
    const show=this.view!=='dress';
    if(s)this.shade(s);if(this.shM)this.shM.visible=show;
    if(s){for(const[k,e]of this.tiles)if(!s.tiles[k]){this.S.remove(e.g);this.tiles.delete(k)}
      for(const k in s.tiles){const a=s.tiles[k],e=this.tileMesh(k,a);e.g.visible=show;this.setItem(e.it,a.i);
        if(a.t==='mold'){const u=e.g.userData,cook=a.st==='a'||a.st==='b',key=a.st+(a.f||'')+(a.st==='done'?a.n:'');if(u.key!==key){u.key=key;u.food.clear();const m=moldFood(a.st==='flip'?'a':a.st==='b'?'flip2':a.st,a.f);if(m)u.food.add(m)}
          u.lid.rotation.x+=((cook||a.st==='flip'?0:-1.75)-u.lid.rotation.x)*(1-Math.pow(.0002,dt));{const o=Math.min(1,Math.max(0,-u.lid.rotation.x/1.75));u.lid.scale.z=1-o*.62;u.lid.scale.y=1-o*.3}u.fire.visible=cook||a.st==='flip'||a.st==='done';u.fire.scale.y=1+Math.sin(this.tm*23)*.08;
          if(u.st!==a.st){if(a.st==='b'&&u.st==='flip')u.fl=1;u.st=a.st}if(u.fl>0){u.fl=Math.max(0,u.fl-dt*2.6);const q=u.fl;e.g.children.forEach(c=>{if(c===u.lid||c===u.cav||c===u.food){}});u.lid.position.y=.53+Math.sin(q*Math.PI)*.35;u.lid.rotation.z=Math.sin(q*Math.PI)*.35}else{u.lid.position.y=.53;u.lid.rotation.z=0}
          if(s.phase==='open'){const hot=(a.st==='flip'||a.st==='done')&&a.p>.55;if(Math.random()<dt*(hot?9:cook?2.6:a.st==='done'?2:a.st==='burnt'?7:0))this.puff(e.g.position.x,.7,e.g.position.z,hot||a.st==='burnt'?{c:'#4a4350',op:.55,sz:.42}:{op:.3})}}
        if(a.t==='oden'){e.g.userData.sk.forEach((m,i)=>m.visible=i<a.n);if(Math.random()<dt*2.4)this.puff(e.g.position.x,.85,e.g.position.z,{op:.28})}
        e.pop=Math.max(0,e.pop-dt*4);const q=1+Math.sin(e.pop*Math.PI)*.09;e.g.scale.set(q,2-q,q)}
    }
    if(mePos)this.fx=wx(mePos.x);
    // 사람
    if(s&&show){for(const id in s.players){const p=s.players[id];let c=this.people.get(id);if(!c){c={ch:new Chef(p.look),x:p.x,y:p.y,r:0,h:new T.Group,lift:null};c.ch.hold.add(c.h);this.people.set(id,c);this.S.add(c.ch.root)}
        const kk=JSON.stringify(p.look);if(c.lk!==kk){c.ch.set(p.look);c.ch.hold.add(c.h);c.lk=kk}
        const P=id===me&&mePos?mePos:p,kq=id===me?1:1-Math.pow(.00002,dt);const ox=c.x,oy=c.y;if(Math.hypot(P.x-c.x,P.y-c.y)>2.5){c.x=P.x;c.y=P.y}c.x+=(P.x-c.x)*kq;c.y+=(P.y-c.y)*kq;c.r=lerpA(c.r,Math.atan2(P.dx,P.dy),1-Math.pow(.00001,dt));
        if(!c.ch.root.children.includes(c.ch.root.userData.ft))this.foot(c.ch.root);c.ch.root.scale.setScalar(this.view==='play'?this.ps:1);c.ch.root.visible=true;c.ch.root.position.set(wx(c.x),.03,wz(c.y));c.ch.root.rotation.y=c.r;const mv=id===me?P.mv:Math.min(1,Math.hypot(c.x-ox,c.y-oy)/Math.max(dt,.001)/2.6);
        this.setItem(c.h,p.hold);if(!!p.lift!==!!c.lift){if(c.lift){c.ch.root.remove(c.lift);c.lift=null}if(p.lift){c.lift=stationMesh(p.lift.t);c.lift.scale.setScalar(.72);c.lift.position.set(0,1.12,.12);c.ch.root.add(c.lift)}}
        const win=s.phase==='result'&&s.ok;c.ch.setMood(win||s.loveT>0?'happy':s.phase==='result'&&!s.ok?'sad':'');c.ch.anim(dt,mv,!!p.hold,p.lift||win?4:p.busy||0)}
      for(const[id,c]of this.people)if(!s.players[id]){this.S.remove(c.ch.root);this.people.delete(id)}
      // 손님
      for(const c of s.cust){let e=this.cust.get(c.id);const X=wx(SLOTS[c.slot]+.5);if(!e){e={ch:new Chef(randLook(c.v)),h:new T.Group,side:c.v%2?1:-1};e.ch.hold.add(e.h);this.cust.set(c.id,e);this.S.add(e.ch.root)}
        e.seen=this.tm;const R=e.ch.root,Z=-H/2-.62;let mv=0;if(c.st==='come'){const u=Math.min(1,c.t/1.1),q=1-(1-u)*(1-u);R.position.set(X+e.side*(1-q)*2.2,0,Z-(1-q)*3.4);R.rotation.y=lerpA(e.r??0,u<.85?Math.atan2(-e.side*2.2,3.4):0,1);mv=u<.9?1:0}
        else if(c.st==='wait'){R.position.set(X,0,Z);R.rotation.y=lerpA(R.rotation.y,0,.2);const f=c.p/c.pm;e.ch.setMood(f<.3?'angry':f<.6?'':'happy');if(f<.25)R.position.x=X+Math.sin(this.tm*26)*.012}
        else{const u=c.t;if(c.st==='happy'){this.setItem(e.h,{k:'bag',c:c.o});e.ch.setMood('happy')}else e.ch.setMood('angry');const w=c.st==='happy'?.55:.2;if(u>w){const q=(u-w)*2.4;R.position.set(X-e.side*q*.9,0,Z-q*1.3);R.rotation.y=lerpA(R.rotation.y,Math.atan2(-e.side*.9,-1.3),.2);mv=1}else if(c.st==='happy')R.position.y=Math.abs(Math.sin(u*14))*.12}
        if(!R.userData.ft)this.foot(R);R.scale.setScalar(this.view==='play'?this.ps:1);R.visible=true;e.ch.anim(dt,mv,c.st==='happy',0)}
      for(const[id,e]of this.cust)if(e.seen!==this.tm){this.S.remove(e.ch.root);this.cust.delete(id)}
    }else{for(const c of this.people.values())c.ch.root.visible=false;for(const c of this.cust.values())c.ch.root.visible=false}
    // 표시
    const put=(m,k,y)=>{const[x,yy]=k.split(',').map(Number);m.position.set(wx(x+.5),y,wz(yy+.5))};
    this.hl.visible=!!tk&&show;if(tk){put(this.hl,tk,s.tiles[tk]?.51:.08);const q=1+Math.sin(this.tm*7)*.018;this.hl.scale.set(q,1,q)}
    this.arrow.visible=!!g&&show&&g!==tk;if(g){put(this.arrow,g,s.tiles[g]?.t==='serve'?.85:1.35+Math.sin(this.tm*6)*.1);this.arrow.rotation.y=this.tm*2}
    for(const p of this.puffs)if(p.t<p.l){p.t+=dt;const u=p.t/p.l;p.m.position.addScaledVector(p.v,dt);p.m.scale.setScalar(p.sz*(.5+u*1.1));p.m.material.opacity=p.op*Math.sin(Math.min(1,u)*Math.PI);if(u>=1)p.m.visible=false}
    for(const h of this.hearts)if(h.t<h.l){h.t+=dt;const u=Math.max(0,h.t/h.l);h.m.visible=h.t>0&&u<1;h.m.position.addScaledVector(h.v,h.t>0?dt:0);h.m.scale.setScalar(Math.sin(Math.min(1,u*1.05)*Math.PI)*.8);h.m.rotation.y=Math.sin(u*9)*.4}
    const sp=this.snow.geometry.attributes.position,a=sp.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*.75;a[i]+=Math.sin(this.tm+i)*dt*.18;if(a[i+1]<0)a[i+1]=9}sp.needsUpdate=true;
    if(this.mk){this.mkT-=dt;this.mk.visible=this.mkT>0;this.mk.scale.setScalar(1.5-this.mkT);this.mk.material.opacity=Math.max(0,this.mkT*2)}
    this.fl=this.fl||[];const F=s&&show&&s.floor||[];while(this.fl.length<F.length){const g=new T.Group;this.S.add(g);this.fl.push(g)}this.fl.forEach((g,i)=>{const f=F[i];g.visible=!!f;if(f){this.setItem(g,f.i);g.position.set(wx(f.x),.04,wz(f.y))}});
    // 카메라
    const[p,l,oy=0,ox=0]=this.target(),k=this.snap?1:1-Math.pow(this.view==='play'?.03:.01,dt);this.snap=0;this.cp.lerp(p,k);this.cl.lerp(l,k);this.C.position.copy(this.cp);this.C.lookAt(this.cl);this.C.setViewOffset(this.w,this.h,ox,oy,this.w,this.h);
    this.R.render(this.S,this.C)}
  pick(x,y,s){const r=new T.Raycaster;r.setFromCamera(new T.Vector2(x/this.w*2-1,1-y/this.h*2),this.C);const at=h=>{const p=new T.Vector3;r.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-h),p);return[p.x+W/2,p.z+H/2]};
    const a=at(.5);if(s.tiles[Math.floor(a[0])+','+Math.floor(a[1])])return a;return at(0)}
  mark(x,y){if(!this.mk){this.mk=new T.Mesh(new T.RingGeometry(.26,.36,28),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,depthTest:false}));this.mk.rotation.x=-Math.PI/2;this.S.add(this.mk)}this.mk.position.set(wx(x+.5),.55,wz(y+.5));this.mkT=.45}
  screen(x,y,z){const v=new T.Vector3(x,y,z).project(this.C);return[(v.x+1)/2*this.w,(1-v.y)/2*this.h]}
  tileXY(k,h){const[x,y]=k.split(',').map(Number);return this.screen(wx(x+.5),h,wz(y+.5))}
  // 3D 모형을 작은 그림으로
  icon(obj,px=112,o={}){if(!this.iS){this.iS=new T.Scene;this.iS.add(new T.HemisphereLight('#fff6e8','#9b86a8',2.6));const d=new T.DirectionalLight('#fff',2.2);d.position.set(2,4,3);this.iS.add(d);this.iC=new T.PerspectiveCamera(24,1,.1,30)}
    const rt=new T.WebGLRenderTarget(px*2,px*2,{samples:4,colorSpace:T.SRGBColorSpace});this.iS.add(obj);const b=new T.Box3().setFromObject(obj),c=b.getCenter(new T.Vector3),r=b.getSize(new T.Vector3).length()/2;
    if(o.at){this.iC.position.set(...o.from);this.iC.lookAt(...o.at)}else{const v=new T.Vector3(...(o.dir||[.35,.95,1])).normalize().multiplyScalar(r/Math.sin(.21)*.86);this.iC.position.copy(c).add(v);this.iC.lookAt(c)}
    const R=this.R,bg=R.getClearAlpha(),sm=R.shadowMap.enabled;R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(this.iS,this.iC);const n=px*2,buf=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,buf);R.setRenderTarget(null);this.iS.remove(obj);rt.dispose();
    const cv=document.createElement('canvas');cv.width=cv.height=n;const im=new ImageData(n,n);for(let y=0;y<n;y++)im.data.set(buf.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);
    for(let i=0;i<im.data.length;i+=4){const al=im.data[i+3]/255;for(let j=0;j<3;j++)im.data[i+j]=al?Math.min(255,Math.round(im.data[i+j]/al)):0}
    cv.getContext('2d').putImageData(im,0,0);return cv.toDataURL()}
}
