import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {bl,VMD,warmFood,coldFood,flipKit,patchMat,kit,Mk,stationMesh,moldFood,itemMesh,Chef,randLook,shared,VM,GLOW,fishMk,iconModel,catMk,TOP} from './models.js';
import {W,H,SLOTS,DIR,setSize,DECO,SIGN,DZ0} from './sim.js';
export const wx=x=>x-W/2,wz=y=>y-H/2;
const lerpA=(a,b,k)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*k};
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const glowTex=()=>canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
const paveTex=()=>{const t=canvasTex(512,512,(g,w)=>{g.fillStyle='#55504e';g.fillRect(0,0,w,w);const C=['#a8968a','#9c8b80','#b3a094','#8f8078','#a4786a','#96695c'];let q=7;const rn=()=>(q=q*16807%2147483647)/2147483647;for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const X=x*128+(y%2)*64,Y=y*64,c=C[Math.floor(rn()*6)];for(const o of[0,512]){g.fillStyle=c;g.beginPath();g.roundRect(X+3+(o&&X<0?o:0),Y+3,122,58,7);g.fill()}g.fillStyle='rgba(255,255,255,.10)';g.fillRect(X+8,Y+5,112,3);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(X+8,Y+56,112,4);for(let i=0;i<34;i++){g.fillStyle=rn()>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(X+8+rn()*110,Y+8+rn()*46,2+rn()*3,2+rn()*2)}}});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const PI=Math.PI;
// 바닥 그림: 1 나무 마루, 2 체크 타일, 3 잔디밭, 4 눈길
const floorTex=k=>{const t=canvasTex(512,512,(g,w)=>{let q=11;const rn=()=>(q=q*16807%2147483647)/2147483647;
  if(k===1){const C=['#b98452','#a97545','#c39060','#9f6b3e'];for(let y=0;y<8;y++){let x=-(y%3)*110;while(x<w){const l=230;g.fillStyle=C[Math.floor(rn()*4)];g.fillRect(x+1,y*64+1,l-2,62);g.strokeStyle='rgba(70,38,16,.22)';g.lineWidth=2;for(let i=0;i<4;i++){const Y=y*64+10+i*14+rn()*5;g.beginPath();g.moveTo(x+4,Y);g.bezierCurveTo(x+70,Y+rn()*8-4,x+150,Y+rn()*8-4,x+l-6,Y);g.stroke()}g.fillStyle='rgba(50,26,10,.55)';g.fillRect(x+l-2,y*64,3,64);g.fillRect(x,y*64+62,l,2);x+=l}}}
  if(k===2){for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#c96a58':'#efe2cc';g.fillRect(x*128,y*128,128,128);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x*128+4,y*128+4,120,5);g.strokeStyle='rgba(70,44,36,.5)';g.lineWidth=4;g.strokeRect(x*128,y*128,128,128)}}
  if(k===3){g.fillStyle='#5f9a4a';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){g.strokeStyle=['#74b058','#4f8740','#86bf63','#437a38'][Math.floor(rn()*4)];g.lineWidth=2;const x=rn()*w,y=rn()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+rn()*6-3,y-6-rn()*7);g.stroke()}for(let i=0;i<16;i++){const x=20+rn()*470,y=20+rn()*470;g.fillStyle='#fff';for(let j=0;j<5;j++){g.beginPath();g.arc(x+Math.cos(j*1.257)*5,y+Math.sin(j*1.257)*5,4,0,7);g.fill()}g.fillStyle='#ffd23e';g.beginPath();g.arc(x,y,3.5,0,7);g.fill()}}
  if(k===4){g.fillStyle='#dfe9f3';g.fillRect(0,0,w,w);for(let i=0;i<150;i++){const x=rn()*w,y=rn()*w,r=12+rn()*46;for(const[a,b]of[[0,0],[w,0],[-w,0],[0,w],[0,-w]]){const d=g.createRadialGradient(x+a,y+b,1,x+a,y+b,r);const c=rn()>.45?'255,255,255':'176,198,222';d.addColorStop(0,`rgba(${c},.34)`);d.addColorStop(1,`rgba(${c},0)`);g.fillStyle=d;g.fillRect(x+a-r,y+b-r,r*2,r*2)}}for(let i=0;i<260;i++){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(rn()*w,rn()*w,2.5,2.5)}}
});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const vinylTex=()=>canvasTex(1024,128,(g,w,h)=>{g.fillStyle='rgba(214,234,242,.13)';g.fillRect(0,0,w,h);let q=3;const rn=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const x=rn()*w,l=6+rn()*26,a=g.createLinearGradient(x,0,x+l,0);a.addColorStop(0,'rgba(255,255,255,0)');a.addColorStop(.5,`rgba(255,255,255,${.12+rn()*.3})`);a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.save();g.transform(1,0,(rn()-.5)*.35,1,0,0);g.fillRect(x-20,0,l+40,h);g.restore()}});
const bannerTex=()=>{let F,D=null;const t=canvasTex(2048,134,(c,w,h)=>{F=()=>{const d=D||DZ0(),[bg,c1,c2,ln,dt]=SIGN[d.sg]||SIGN[0],put=(t,x,sz,mx,col)=>{c.fillStyle=col;c.font=sz+'px Jua';const m=c.measureText(t).width;if(m>mx)c.font=Math.floor(sz*mx/m)+'px Jua';c.fillText(t,x,h/2+4)};c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=ln;c.fillRect(0,0,w,9);c.fillRect(0,h-9,w,9);c.textAlign='center';c.textBaseline='middle';put(d.t[0],w/2,104,600,c1);put(d.t[1],420,62,560,c2);put(d.t[2],w-420,62,560,c2);for(const x of[60,w-60]){c.fillStyle=dt;c.beginPath();c.arc(x,h/2,22,0,7);c.fill()}};F()});t.draw=d=>{if(d)D=d;F();t.needsUpdate=true};return t};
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
    this.env();this.szL=0;this.tiles=new Map;this.links=[];this.people=new Map;this.cust=new Map;this.puffs=[];this.tm=0;
    this.hl=new T.Mesh(new Mk().box('#ffd43b',1.1,.05,.06,0,0,.53,{r:.02}).box('#ffd43b',1.1,.05,.06,0,0,-.53,{r:.02}).box('#ffd43b',.06,.05,1.1,.53,0,0,{r:.02}).box('#ffd43b',.06,.05,1.1,-.53,0,0,{r:.02}).geo(),GLOW);this.hl.visible=false;s.add(this.hl);
    this.arrow=new T.Mesh(new Mk().add(new T.ConeGeometry(.2,.3,4),'#ffd43b',0,0,0,{rx:Math.PI,ry:.785}).box('#ffd43b',.14,.22,.14,0,.24,0,{r:.02}).geo(),GLOW);this.arrow.visible=false;s.add(this.arrow);
    const pt=canvasTex(64,64,(g)=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
    this.pt=pt;for(let i=0;i<46;i++){const m=new T.Sprite(new T.SpriteMaterial({map:pt,transparent:true,depthWrite:false,opacity:0}));m.visible=false;s.add(m);this.puffs.push({m,t:9,l:1,v:new T.Vector3})}
    this.hearts=[];const hg=iconModel('heart').geometry;for(let i=0;i<14;i++){const m=new T.Mesh(hg,VM);m.visible=false;s.add(m);this.hearts.push({m,t:9,l:1,v:new T.Vector3})}
  }
  env(){const s=this.S;
    const TL=new T.TextureLoader,al=TL.load('a/stone.jpg'),nm=TL.load('a/stone_n.jpg');for(const t of[al,nm]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(68/4.6,68/4.6);t.anisotropy=8}al.colorSpace=T.SRGBColorSpace;const mt=TL.load('a/mat.png');mt.wrapS=mt.wrapT=T.RepeatWrapping;
    this.uH={value:new T.Vector2(W/2+.35,H/2+.35)};const gm=new T.MeshStandardMaterial({map:al,normalMap:nm,normalScale:new T.Vector2(1.1,1.1),roughness:1});gm.onBeforeCompile=h=>{h.uniforms.tS={value:mt};h.uniforms.uH=this.uH;h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
      h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tS;uniform vec2 uH;varying vec2 vW;float sn;').replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 q=max(abs(vW)-uH,0.);float ds=length(q);float n=texture2D(tS,vW*.05).r*.86+texture2D(tS,vW*.16+.3).r*.14;float st=texture2D(normalMap,vNormalMapUv).b;
 float path=smoothstep(1.2,2.6,abs(vW.y+4.9));sn=smoothstep(.0,.075,n-.645+.10*smoothstep(1.5,8.,ds)*path+.11*exp(-ds*2.6)-.12*(1.-path));sn*=.9+.1*st;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.96)*(.84+.3*n),sn);}`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(texture2D(normalMap,vNormalMapUv).b,.9,sn);')
      .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replaceAll('mapN.xy *= normalScale;','mapN.z=sqrt(max(.01,1.-dot(mapN.xy,mapN.xy)));mapN.xy*=normalScale*(1.-.85*sn);'))};
    const g=new T.Mesh(new T.PlaneGeometry(68,68),gm);g.rotation.x=-Math.PI/2;g.position.y=-.01;g.receiveShadow=true;s.add(g);
    // 골목 건물
    const L=['building_A_withoutBase','building_C_withoutBase','building_E_withoutBase','building_B_withoutBase','building_D_withoutBase','building_F_withoutBase'];
    L.concat(L).forEach((n,i)=>{const m=kit(n,2.1);m.position.set(-17+i*3.6,0,-11.5-(i%2)*.7);m.castShadow=false;s.add(m);(this.front=this.front||[]).push(m)});
    L.slice(0,6).forEach((n,i)=>{const side=i<3?-1:1;const m=kit(n,2);m.position.set(side*13.8,0,-6+(i%3)*4.4);m.rotation.y=-side*Math.PI/2;m.castShadow=false;s.add(m)});
    // 뒷골목(제목 화면에서 보이는 쪽)
    L.concat(L).forEach((n,i)=>{const m=kit(n,2.1);m.position.set(-18+i*3.4,0,13.2+(i%2));m.rotation.y=Math.PI;m.castShadow=false;s.add(m);this.back=(this.back||[]);this.back.push(m)});
    this.vin=vinylTex();this.pave=paveTex();this.bt=bannerTex();
    // 눈
    const n=240,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*26;a[i*3+1]=Math.random()*9;a[i*3+2]=(Math.random()-.5)*24}const sg2=new T.BufferGeometry;sg2.setAttribute('position',new T.BufferAttribute(a,3));this.snow=new T.Points(sg2,new T.PointsMaterial({color:'#fff',map:canvasTex(32,32,g=>{g.clearRect(0,0,32,32);const r=g.createRadialGradient(16,16,2,16,16,15);r.addColorStop(0,'#fff');r.addColorStop(.55,'#fff');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,32,32)}),size:.09,transparent:true,opacity:.8,depthWrite:false}));s.add(this.snow)}
  // 가게 크기에 맞춰 포장마차를 다시 세움(진짜 붕어빵 포장마차: 은색 파이프, 노랑 빨강 물결 차양, 초록 천막과 투명 비닐, 노란 현수막)
  build(){if(this.site)this.S.remove(this.site);const s=this.site=new T.Group;this.S.add(s);const dx=(W-9)/2,dz=(H-7)/2,X=W/2+.3,Z0=-H/2-.18,Z1=H/2+.2;this.uH.value.set(W/2+.6,H/2+.6);this.sun.angle=.74+dx*.05;this.sun.intensity=235+dx*22;
    const put=(n,x,z,sc,ry=0)=>{const m=kit(n,sc);m.position.set(x+Math.sign(x)*(1.3+dx),0,z+Math.sign(z)*dz);m.rotation.y=ry;s.add(m);return m};
    put('streetlight',-6.3,-5.4,2.6,1.57);put('streetlight',6.3,-5.4,2.6,-1.57);put('bench',-7.6,-3.2,1.9,1.2);put('trash_A',6.3,-3.9,1.8);put('box_A',6,3.3,1.8,.4);put('box_B',6.9,2.7,1.8,-.3);put('car_hatchback',-8.6,-7.7,2.2,1.57);put('car_taxi',5.7,-8,2.2,-1.57);
    put('crate_onions',-5.9,1.3,.42,.2);put('crate',-5.95,2.4,.42,-.1);put('crate_potatoes',-5.95,2.35,.42).position.y=.34;
    for(const[x,z]of[[-6.2,.1],[6.1,-.2],[-2.4,5],[-1.2,5.4]]){const m=bl('stool');m.scale.setScalar(1.15);m.position.set(Math.abs(x)>5?x+Math.sign(x)*(1.3+dx):x,0,z+(z>1?dz:0));m.rotation.y=x;s.add(m);if(z>1&&Math.abs(x)<5)(this.st4=z===5?[]:this.st4||[]).push(m)}
    {const m=bl('gas');m.scale.setScalar(1.15);m.position.set(X+1.15,0,H/2-1.1);m.rotation.y=PI;s.add(m)}
    // 보도블럭
    const dq=this.dz||(this.dz=DZ0()),[,,A1,A2,A3]=DECO.aw[dq.aw]||DECO.aw[0];const pv=dq.fl?(this.flT||(this.flT={}))[dq.fl]||(this.flT[dq.fl]=floorTex(dq.fl)):this.pave;pv.repeat.set((W+1.1)/2.2,(H+1.1)/2.2);const fl=new T.Mesh(new T.PlaneGeometry(W+1.1,H+1.1),new T.MeshStandardMaterial({map:pv,roughness:.9}));fl.rotation.x=-PI/2;fl.position.y=.02;fl.receiveShadow=true;s.add(fl);
    for(const x of[-1,1])for(const z of[-H/2+1.4,H/2-1.4]){const m=bl('wheel');m.position.set(x*(W/2+.07),.31,z);s.add(m)}
    // 은색 파이프 뼈대
    const st=this.stall=new T.Group();s.add(st);const p=new Mk(),SV='#c3c9d2',nz=Math.ceil(H/4);for(const x of[-X,X]){p.cyl(SV,.045,.045,3.2,x,1.6,Z0,{seg:12});for(let i=1;i<=nz;i++)p.cyl(SV,.04,.04,2.1,x,1.05,Z0+(Z1-Z0)*i/nz,{seg:12});p.cyl(SV,.035,.035,Z1-Z0,x,2.08,(Z0+Z1)/2,{rx:PI/2,seg:10});p.cyl(SV,.03,.03,Z1-Z0,x,.62,(Z0+Z1)/2,{rx:PI/2,seg:10});for(const z of[Z0,Z1])for(const y of[.62,2.08])p.box('#9aa3b0',.12,.12,.12,x,y,z,{r:.03})}
    p.cyl(SV,.04,.04,2*X+.2,0,3.12,Z0,{rz:PI/2,seg:10}).cyl(SV,.035,.035,2*X+.1,0,2.44,Z0,{rz:PI/2,seg:10});st.add(p.mesh());
    // 옆 천막: 아래 초록 천, 가운데 투명 비닐, 위 초록 띠
    const L=Z1-Z0,fold=(h,am)=>{const g=new T.PlaneGeometry(L,h,Math.round(L*9),4),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i),v=.5-a.getY(i)/h;a.setZ(i,(Math.sin(u*8.5)*.03+Math.sin(u*3.1+1)*.035)*am*(.35+v))}g.computeVertexNormals();return g};
    const vm=this.vm||(this.vm=new T.MeshStandardMaterial({map:this.vin,transparent:true,roughness:.12,metalness:.1,side:T.DoubleSide,depthWrite:false,envMapIntensity:2.2}));const sd=new Mk();
    for(const o of[-1,1]){const x=o*X;for(const f of[o,-o]){sd.add(fold(.66,1.5),A3,x+o*.03+f*.004,.33,(Z0+Z1)/2,{ry:f*PI/2,kd:5});sd.add(fold(.2,.4),A3,x+f*.02,1.99,(Z0+Z1)/2,{ry:f*PI/2,kd:5})}const v=new T.Mesh(fold(1.3,.9),vm);v.position.set(x,1.27,(Z0+Z1)/2);v.rotation.y=o*PI/2;v.renderOrder=2;st.add(v)}
    st.add(sd.mesh());
    // 물결 차양과 현수막(손님 쪽, 주방 쪽 둘 다 읽힘)
    const n=Math.round(W*2.2)|1,w=(2*X+.3)/n,aw=new Mk(),sc=new T.Shape();sc.moveTo(-w/2,.2);sc.lineTo(w/2,.2);sc.lineTo(w/2,-.04);sc.absarc(0,-.04,w/2,0,-PI,true);sc.lineTo(-w/2,.2);const sg=new T.ExtrudeGeometry(sc,{depth:.03,bevelEnabled:false,curveSegments:8});
    for(let i=0;i<n;i++){const c=i%2?A1:A2,x=-X-.15+w*(i+.5);aw.add(sg,c,x,2.95,Z0-.82,{kd:5});aw.box(c,w+.003,.035,.86,x,3.27,Z0-.42,{rx:-.3,r:.008,kd:5})}st.add(aw.mesh());
    const bw=Math.min(2*X-.3,9.5),bm=new T.MeshBasicMaterial({map:this.bt,color:'#dccdb4'});{const b=new T.Mesh(new T.PlaneGeometry(bw,.62),bm);b.position.set(0,2.78,Z0+.06);st.add(b);
      const g=new T.PlaneGeometry(3.4,.68),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,.5+(uv.getX(i)-.5)*(3.4/.68)*134/2048);const f=new T.Mesh(g,bm);f.rotation.y=PI;f.position.set(0,2.36,Z0-.89);st.add(f);
      const pl=new Mk();pl.box(SIGN[dq.sg]?.[0]||'#e2ac22',2*X+.2,.68,.02,0,2.36,Z0-.86,{r:.008,kd:5}).box('#e23b22',2*X+.2,.05,.03,0,2.04,Z0-.865,{r:.01,kd:5});st.add(this.fs=pl.mesh());this.fs.add(f);f.position.set(0,2.36,Z0-.89);this.fsF=f;this.fs.visible=this.view==='title'}
    // 지붕(제목 화면)
    const roof=this.roof=new T.Group(),rf=new Mk();for(let i=0;i<n;i++){const x=-X-.15+w*(i+.5),c=i%2?A1:A2;for(const f of[-1,1])rf.box(c,w+.004,.06,L*.53,x,3.62,f*L*.25,{rx:f*.24,r:.015,kd:5})}roof.add(rf.mesh());st.add(roof);
    // 전구 줄
    const[,,LC,LH]=DECO.lt[dq.lt]||DECO.lt[0],nb=Math.round(W*1.4),wire=new Mk(),bulbs=new Mk(),ps=[];for(let i=0;i<=nb;i++){const u=i/nb,x=-X+u*2*X,y=2.36-Math.sin(u*PI*3)**2*.1;wire.cyl('#2b2540',.015,.02,.08,x,y-.02,Z0);bulbs.sph(LC[i%LC.length],.066,x,y-.1,Z0,{seg:12});ps.push(x,y-.1,Z0)}this.bulbs=bulbs.mesh(GLOW);st.add(wire.mesh(),this.bulbs);
    const gg=new T.BufferGeometry;gg.setAttribute('position',new T.Float32BufferAttribute(ps,3));st.add(this.halo=new T.Points(gg,new T.PointsMaterial({map:this.gt||(this.gt=glowTex()),color:LH,size:1.4,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false})));
    // 날짜가 지나면서 늘어나는 장식
    this.deco=[];const d1=new T.Group(),lg=new Mk();for(const x of[-X,X])for(let i=0;i<9;i++)lg.sph(['#ff7b6b','#ffd34d','#7be08c','#76b8ff'][i%4],.055,x-Math.sign(x)*.05,2.0-Math.sin(i/8*PI*2)**2*.08,Z0+.3+i/8*(L-.5),{seg:10});d1.add(lg.mesh(GLOW));
    const d2=new T.Group();for(const x of[-X-.02,X+.02]){const m=new Mk().sph('#e8362a',.24,0,0,0,{s:[1,1.12,1]}).cyl('#3a2a2a',.1,.1,.06,0,.27,0).cyl('#3a2a2a',.1,.1,.06,0,-.27,0).cyl('#f5b93b',.02,.02,.16,0,-.36,0).mesh(this.lm||(this.lm=patchMat(new T.MeshStandardMaterial({vertexColors:true,emissive:'#c23a14',emissiveIntensity:1.3}))));m.position.set(x,2.3,Z0-.75);d2.add(m)}
    const d3=new T.Group(),sq=new Mk();sq.box('#3a3f4a',2.2,.95,.12,0,0,0,{r:.08}).box('#ffd23e',2.05,.8,.14,0,0,0,{r:.05,kd:0});fishMk(sq,-.05,0,-.1,{f:'bean',k:3.1,tilt:PI/2});fishMk(sq,.05,0,.1,{f:'bean',k:3.1,tilt:PI/2});const sm=sq.mesh();sm.position.set(-X-1.6,2.35,Z0-.3);const po=new Mk().cyl('#d5d9e2',.06,.06,2.1,0,0,0).mesh();po.position.set(-X-1.6,.95,Z0-.3);d3.add(sm,po);
    for(const d of[d1,d2,d3]){d.visible=false;s.add(d);this.deco.push(d)}
    const show=this.view!=='dress';this.stall.visible=show;this.roof.visible=this.view==='title';for(const e of this.tiles?this.tiles.values():[])this.S.remove(e.g);if(this.tiles)this.tiles.clear();if(this.bots){for(const c of this.bots.values())this.S.remove(c.g);this.bots.clear()}if(this.shM){this.S.remove(this.shM);this.shC=null}this.shK='';if(this.w)this.fit()}
  redrawSign(){return this.bt.draw();}
  floorPic(i){return(i?(this.flT||(this.flT={}))[i]||(this.flT[i]=floorTex(i)):this.pave).image.toDataURL('image/jpeg',.8)}
  // 가게 꾸미기 반영: 색이 바뀌면 포장마차를 다시 세우고, 글씨만 바뀌면 간판만 다시 그림
  setDeco(d,dt=.03){d=d||DZ0();const a=[d.aw,d.lt,d.fl,d.sg].join(),t=JSON.stringify([d.t,d.sg]);if(t!==this.dzT){this.dzT=t;this.bt.draw(d)}if(a!==this.dzA){this.dzA=a;this.dz=d;if(this.site)this.build()}
    const port=this.w<this.h*.8,p=(d.pr||[]).join()+'|'+(d.ht||[]).join()+port+W+H+this.view;if(p!==this.dzP){this.dzP=p;if(this.fsF){this.fsF.scale.setScalar(port?.74:1);this.fsF.position.x=port?.62:0}if(this.prG)this.S.remove(this.prG);const g=this.prG=new T.Group;this.S.add(g);const n=d.pr.length;
      if(this.view!=='dress')d.pr.forEach((i,j)=>{const q=DECO.pr[i];if(!q)return;const m=bl(q[2]);let x,z;if(this.view==='title'){x=(j%2?1:-1)*(W/2+1+Math.floor(j/2)*.95);z=-H/2-.6-Math.floor(j/2)*.2;m.rotation.y=PI+(j%2?.3:-.3)}else if(port){x=(j-(n-1)/2)*1.18;z=H/2+1.15+(j%2)*.25}else{x=(j%2?1:-1)*(W/2+1.12+(j>1?.12:0));z=-H/2+1.0+Math.floor(j/2)*1.55;m.rotation.y=j%2?-.35:.35}
        const G=new T.Group;m.scale.setScalar(1.12);G.add(m);this.foot(G);G.position.set(x,0,z);G.userData.k=q[2];g.add(G)});if(this.view!=='dress')for(const i of d.ht||[]){const q=DECO.ht[i];if(!q)continue;const G=new T.Group,m=bl(q[2]);m.scale.set(1.15,i?.86:1.15,1.15);G.add(m);this.foot(G);G.userData.k=q[2];if(i){G.position.set(wx(4.5),0,-H/2-1.5)}else{G.position.set(wx(.42),0,-H/2-.85);m.rotation.y=PI/2-.15}const gl=new T.Mesh(new T.PlaneGeometry(i?4.4:3,i?3:2),new T.MeshBasicMaterial({map:this.gt,color:'#ff8a3c',transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));gl.rotation.x=-PI/2;gl.position.set(i?0:.9,.03,i?.5:0);G.add(gl);g.add(G)}(this.st4||[]).forEach(m=>m.visible=!(port&&n))}
    if(this.prG)for(const G of this.prG.children){if(G.userData.k==='d_balloon')G.children[0].rotation.z=Math.sin(this.tm*1.3)*.05;if(G.userData.k==='d_blower'&&Math.random()<dt*7){const p=this.puff(G.position.x+.45,.42,G.position.z,{op:.3,sz:.3,l:1.1,c:'#ffb27a'});if(p)p.v.set(1.9,.12,(Math.random()-.5)*.3)}if(G.userData.k==='d_stove'&&Math.random()<.02)this.puff(G.position.x,.85,G.position.z,{op:.25,sz:.3,c:'#ffb070'})}}
  resize(){if(!this.site)this.build();const w=innerWidth,h=innerHeight;this.w=w;this.h=h;this.R.setSize(w,h,false);this.C.aspect=w/h;this.C.updateProjectionMatrix();this.fit()}
  // 주방 전체가 화면에 꽉 차도록 거리 계산
  fit(){const port=this.w<this.h*.8,hx=port?3.75:Math.min(W/2,5.7),hz=Math.min(H/2,port?4.5:3.8),hw=hx+.38,zt=-hz-.6,zb=hz+.2,c=this.C,land=this.w>this.h*1.15,pitch=land?.78:.74,dir=new T.Vector3(0,Math.sin(pitch),Math.cos(pitch)),pts=[[-hw,0,zt],[hw,0,zt],[-hw,0,zb],[hw,0,zb],[-hw+.4,1.5,zt-.1],[hw-.4,1.5,zt-.1]].map(p=>new T.Vector3(...p));
    const top=land?Math.max(84,this.h*.17):Math.max(96,this.h*.13),bot=land?6:Math.min(250,this.h*.29),side=6;const aw=this.w-side*2,ah=this.h-top-bot;let lo=5,hi=60,box;c.clearViewOffset();
    for(let i=0;i<26;i++){const d=(lo+hi)/2;c.position.copy(dir).multiplyScalar(d);c.lookAt(0,0,0);c.updateMatrixWorld();c.updateProjectionMatrix();let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){const q=p.clone().project(c);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}
      const pw=(x1-x0)/2*this.w,ph=(y1-y0)/2*this.h;box=[y0,y1];if(pw>aw||ph>ah)lo=d;else hi=d}
    this.kd=hi;this.panMax=Math.max(0,W/2-hw+.75);this.panZ=Math.max(0,H/2-hz);this.ps=land?1.2:1.32;this.kdir=dir;const midPx=(1-(box[0]+box[1])/2)/2*this.h,want=top+ah/2;this.koff=midPx-want;if(this.view==='play'){this.S.fog.near=this.kd+7;this.S.fog.far=this.kd+24}}
  target(){const t=this.view,port=this.w<this.h;if(t==='play'&&this.dzOn){const land=this.w>this.h;if(['t','aw','lt'].includes(this.dzCam)){const c=new T.Vector3(0,this.dzCam==='t'?2.6:2.3,-H/2-.2),q=this.kdir.clone();q.y*=.62;q.multiplyScalar(this.kd*(land?.84:.94)*(9/W>1?1:Math.min(1.25,W/9))).add(c);return[q,c,land?-this.h*.12:this.h*.23,land?this.w*.215:0]}const q=this.kdir.clone().multiplyScalar(this.kd*(land?1.32:1.06));return[q,new T.Vector3(0,0,0),land?this.koff-this.h*.05:this.koff+this.h*.1,land?this.w*.215:0]}if(t==='play'){const x=Math.max(-this.panMax,Math.min(this.panMax,(this.fx||0)*.85));const z=Math.max(-this.panZ,Math.min(this.panZ,(this.fz||0)*.9)),q=this.kdir.clone().multiplyScalar(this.kd);q.x=x;q.z+=z;return[q,new T.Vector3(x,0,z),this.koff]}
    if(t==='dress')return port?[new T.Vector3(0,1.25,5.4),new T.Vector3(0,.62,0).add(new T.Vector3(0,0,0)),this.h*.19]:[new T.Vector3(0,1.25,4.2),new T.Vector3(0,.6,0),0,this.w*.27];
    const a=Math.sin(this.tm*.12)*.6;return port?[new T.Vector3(2.4+a,2.2,-14.6),new T.Vector3(0,1.42,-2.4),this.h*.005]:[new T.Vector3(3+a,2.3,-13.5),new T.Vector3(0,1.5,-2),this.h*.1,this.w*.12]}
  setView(v,snap){this.view=v;this.fill.intensity=v==='dress'?1.5:.25;this.fill.visible=v==='dress';this.roof.visible=v==='title';if(this.fs)this.fs.visible=v==='title';this.back.forEach(m=>m.visible=v!=='play');this.front.forEach(m=>m.visible=v!=='title');this.S.fog.near=v==='play'?this.kd+7:24;this.S.fog.far=v==='play'?this.kd+24:46;this.stall.visible=v!=='dress';if(snap)this.snap=1;this.snap=1}
  perf(dt){if(document.hidden||dt>.6)return;this.pA=(this.pA||0)+dt;this.pN=(this.pN||0)+1;if(this.pA<1.6||this.pN<8)return;const f=this.pA/this.pN;this.pA=this.pN=0;if(f<.027)return;const r=this.R.getPixelRatio(),px=this.w*this.h*r*r,lo=(devicePixelRatio||1)>=1.5?1.25:.6,sh=this.sun.shadow;this.lv=(this.lv||0)+1;
    if(this.lv===1){sh.mapSize.set(1024,1024);if(sh.map){sh.map.dispose();sh.map=null}this.S.traverse(o=>{if(o.isPointLight&&o.position.z>0)o.visible=false});if(px>1.5e6)this.R.setPixelRatio(Math.max(lo,Math.sqrt(1.5e6/(this.w*this.h))))}
    else if(r>lo+.02)this.R.setPixelRatio(Math.max(lo,r*(f>.05?.7:.85)));else if(this.lv<12&&!this.lite){this.lite=1;this.sun.castShadow=false;this.S.traverse(o=>{if(o.isPointLight)o.visible=false})}
    this.R.setSize(this.w,this.h,false)}
  tileMesh(k,a){let e=this.tiles.get(k);if(e&&e.t===a.t)return e;if(e)this.S.remove(e.g);const g=stationMesh(a.t),[x,y]=k.split(',').map(Number);g.position.set(wx(x+.5),0,wz(y+.5));this.S.add(g);e={t:a.t,g,it:new T.Group,pop:0};e.it.position.y=TOP;g.add(e.it);this.tiles.set(k,e);return e}
  shade(s){const k=Object.keys(s.tiles).sort().join();if(k===this.shK)return;this.shK=k;const Q=32,w=(W+2)*Q,h=(H+2)*Q;if(!this.shC){this.shC=document.createElement('canvas');this.shC.width=w;this.shC.height=h;this.shT=new T.CanvasTexture(this.shC);const m=new T.Mesh(new T.PlaneGeometry(W+2,H+2),new T.MeshBasicMaterial({map:this.shT,transparent:true,depthWrite:false,color:'#120608'}));m.rotation.x=-Math.PI/2;m.position.y=.036;this.S.add(m);this.shM=m}
    const c=this.shC.getContext('2d');c.clearRect(0,0,w,h);c.shadowColor='rgba(0,0,0,.95)';c.shadowBlur=Q*.55;c.shadowOffsetX=5000;c.fillStyle='#000';for(const t in s.tiles){const[x,y]=t.split(',').map(Number);c.fillRect((x+1)*Q-5000,(y+1)*Q,Q,Q)}this.shT.needsUpdate=true}
  setItem(grp,it){const k=it?JSON.stringify([it.k,it.c,it.f]):'';if(grp.userData.k===k)return false;grp.userData.k=k;grp.clear();if(it)grp.add(itemMesh(it));return true}
  puff(x,y,z,o={}){const p=this.puffs.find(p=>p.t>=p.l);if(!p)return;p.t=0;p.l=o.l||1.3;p.sz=o.sz||.35;p.op=o.op||.4;p.m.material.color.set(o.c||'#ffffff');p.m.position.set(x+(Math.random()-.5)*.25,y,z+(Math.random()-.5)*.2);p.v.set((Math.random()-.5)*.25,o.v||.55,0);p.m.visible=true;return p}
  // 입김: 얼굴 앞으로 하얀 김이 나옴
  breath(R,o={}){const k=R.scale.x,a=R.rotation.y,p=this.puff(R.position.x+Math.sin(a)*.42*k,.74*k,R.position.z+Math.cos(a)*.42*k,{sz:.27*k*(o.k||1),op:.62*(o.o||1),l:1.25});if(p){p.m.position.y=(o.y||.70)*k;p.v.set(Math.sin(a)*.42,.2,Math.cos(a)*.42)}}
  foot(root){const m=new T.Mesh(this.ftG||(this.ftG=new T.PlaneGeometry(.95,.72)),this.ftM||(this.ftM=new T.MeshBasicMaterial({map:this.pt,color:'#0a0408',transparent:true,opacity:.55,depthWrite:false})));m.rotation.x=-Math.PI/2;m.position.y=.012;root.add(m);root.userData.ft=m}
  heart(x,z){for(let i=0;i<4;i++){const h=this.hearts.find(p=>p.t>=p.l);if(!h)return;h.t=-i*.09;h.l=1.2;h.m.position.set(x+(Math.random()-.5)*.6,1.1,z);h.v.set((Math.random()-.5)*.5,.9,0)}}
  sync(s,me,mePos,dt,tk,g){this.tm+=dt;if(s&&(s.lv||0)!==this.szL){this.szL=s.lv||0;setSize(this.szL);this.build()}if(s)this.setDeco(this.dzP2||s.dz,dt);
    const lv=[3,5,7];this.deco.forEach((d,i)=>d.visible=(this.view!=='dress')&&!!s&&s.day>=lv[i]);
    const show=this.view!=='dress';
    if(s)this.shade(s);if(this.shM)this.shM.visible=show;
    if(s){for(const[k,e]of this.tiles)if(!s.tiles[k]){this.S.remove(e.g);this.tiles.delete(k)}
      for(const k in s.tiles){const a=s.tiles[k],e=this.tileMesh(k,a);e.g.visible=show;this.setItem(e.it,a.i);
        if(a.t==='mold'){const u=e.g.userData,cook=a.st==='a'||a.st==='b',key=a.st+(a.f||'')+(a.st==='done'?a.n:'');if(u.key!==key){u.key=key;u.food.clear();const m=moldFood(a.st==='flip'?'a':a.st==='b'?'flip2':a.st,a.f);if(m)u.food.add(m)}
          u.lid.rotation.x+=((cook||a.st==='flip'?0:-1.75)-u.lid.rotation.x)*(1-Math.pow(.0002,dt));{const o=Math.min(1,Math.max(0,-u.lid.rotation.x/1.75));u.lid.scale.z=1-o*.62;u.lid.scale.y=1-o*.3}u.fire.visible=cook||a.st==='flip'||a.st==='done';u.fire.scale.y=1+Math.sin(this.tm*23)*.08;
          if(u.st!==a.st){if(a.st==='b'&&u.st==='flip')u.fl=1;u.st=a.st}if(u.fl>0){u.fl=Math.max(0,u.fl-dt*2.6);const q=u.fl;e.g.children.forEach(c=>{if(c===u.lid||c===u.cav||c===u.food){}});u.lid.position.y=.53+Math.sin(q*Math.PI)*.35;u.lid.rotation.z=Math.sin(q*Math.PI)*.35}else{u.lid.position.y=.53;u.lid.rotation.z=0}
          if(s.phase==='open'){const hot=(a.st==='flip'||a.st==='done')&&a.p>.55;if(Math.random()<dt*(hot?9:cook?2.6:a.st==='done'?2:a.st==='burnt'?7:0))this.puff(e.g.position.x,.7,e.g.position.z,hot||a.st==='burnt'?{c:'#4a4350',op:.55,sz:.42}:{op:.3})}}
        if(a.t==='mold'&&!!a.fx!==!!e.fx){e.fx=!!a.fx;if(e.kit)e.g.remove(e.kit);e.kit=null;if(a.fx){e.kit=flipKit();e.kit.position.set(-.40,.50,-.40);e.kit.userData.arm.rotation.y=-.55;e.g.add(e.kit)}}
        if(e.kit){const u=e.g.userData;e.kit.userData.arm.rotation.z=u.fl>0?Math.sin(u.fl*Math.PI)*.9:e.kit.userData.arm.rotation.z*.85+.05}
        if(a.t==='belt'){const u=e.g.userData;if(u.d!==a.d){u.d=a.d;e.g.children[0].rotation.y=-(a.d||0)*Math.PI/2}const d=DIR[a.d||0],q=a.i?a.p-.5:0;e.it.position.set(d[0]*q,.47,d[1]*q);e.it.rotation.y=-(a.d||0)*Math.PI/2}
        if(a.t==='serve'){const on=s.phase!=='open'||s.cust.some(c=>c.slot===a.slot&&c.st==='wait'),m=on?VM:VMD,o=e.g.children[0];if(o.material!==m)o.material=m}
        if(a.t==='warmer'){const u=e.g.userData,key=(a.c||[]).join();if(u.key!==key){u.key=key;u.food.clear();if(key)u.food.add(warmFood(a.c))}if(key&&Math.random()<dt*1.2)this.puff(e.g.position.x,.8,e.g.position.z,{op:.2,sz:.3})}
        if(a.t==='freezer'){const u=e.g.userData,key=(a.c||[]).join();if(u.key!==key){u.key=key;u.food.clear();if(key)u.food.add(coldFood([...a.c].sort()))}if(Math.random()<dt*1.6)this.puff(e.g.position.x,.52,e.g.position.z,{op:.22,sz:.34,v:.12,c:'#dff4ff'})}
        if(a.t==='packer'){e.it.position.y=.46;e.it.scale.setScalar(a.i?.6+.75*Math.min(1,a.p):1)}
        if(['picker','pourer','filler'].includes(a.t)){if(e.ac!==a.ac){if(e.ac!=null||a.ac===1)e.an=1;e.ac=a.ac}e.an=Math.max(0,(e.an||0)-dt*(a.t==='picker'?1.7:2.2));const q=e.an,ar=e.g.userData.arm;
          if(ar){const D=d=>Math.PI/2-(d||0)*Math.PI/2,to=q>.5?D(a.dr):q>0?D(a.to):D(a.to??a.dr??1);ar.rotation.y=lerpA(ar.rotation.y,to,1-Math.pow(.00004,dt));ar.position.y=.8-Math.abs(Math.sin(q*Math.PI*2))*.1}else if(q>0){const d=DIR[a.dr||0],w=Math.sin(q*Math.PI);e.g.children[0].position.set(d[0]*.14*w,w*.03,d[1]*.14*w)}else e.g.children[0].position.set(0,0,0)}
        if(a.t==='oden'){e.g.userData.sk.forEach((m,i)=>m.visible=i<a.n);if(Math.random()<dt*2.4)this.puff(e.g.position.x,.85,e.g.position.z,{op:.28})}
        e.pop=Math.max(0,e.pop-dt*4);const q=1+Math.sin(e.pop*Math.PI)*.09;e.g.scale.set(q,2-q,q)}
    }
    // 준비 시간에만 기계가 어디에 일하는지 화살표로 보여 줌
    {const on=s&&show&&s.phase==='prep',L=[];if(on)for(const k in s.tiles){const a=s.tiles[k];if(!['pourer','filler','picker','packer'].includes(a.t))continue;const[x,y]=k.split(',').map(Number);DIR.forEach(([p,q],d)=>{const n=s.tiles[(x+p)+','+(y+q)];if(!n||n.fix)return;const t=n.t;let f=0;if(a.t==='pourer'||a.t==='filler')f=t==='mold'?1:0;else if(a.t==='picker')f=t==='mold'?-1:t==='warmer'||t==='belt'||t==='freezer'?1:0;else f=t==='warmer'||t==='freezer'?-1:0;if(f)L.push([x+.5+p*.5,y+.5+q*.5,f>0?d:(d+2)%4])})}
      while(this.links.length<L.length){const m=new T.Mesh(this.lkG||(this.lkG=new Mk().add(new T.ConeGeometry(.17,.3,3),'#5fe06a',0,0,0,{rx:-Math.PI/2,s:[1,1,.35]}).geo()),GLOW);this.S.add(m);this.links.push(m)}
      this.links.forEach((m,i)=>{const l=L[i];m.visible=!!l;if(l){m.position.set(wx(l[0]),.72+Math.sin(this.tm*5)*.03,wz(l[1]));m.rotation.y=-l[2]*Math.PI/2}})}
    if(mePos){this.fx=wx(mePos.x);this.fz=wz(mePos.y)}
    // 사람
    if(s&&show){for(const id in s.players){const p=s.players[id];let c=this.people.get(id);if(!c){c={ch:new Chef(p.look),x:p.x,y:p.y,r:0,h:new T.Group,lift:null};c.ch.hold.add(c.h);this.people.set(id,c);this.S.add(c.ch.root)}
        const kk=JSON.stringify(p.look);if(c.lk!==kk){c.ch.set(p.look);c.ch.hold.add(c.h);c.lk=kk}
        const P=id===me&&mePos?mePos:p,kq=id===me?1:1-Math.pow(.00002,dt);const ox=c.x,oy=c.y;if(Math.hypot(P.x-c.x,P.y-c.y)>2.5){c.x=P.x;c.y=P.y}c.x+=(P.x-c.x)*kq;c.y+=(P.y-c.y)*kq;c.r=lerpA(c.r,Math.atan2(P.dx,P.dy),1-Math.pow(.00001,dt));
        if(!c.ch.root.children.includes(c.ch.root.userData.ft))this.foot(c.ch.root);c.ch.root.scale.setScalar(this.view==='play'?this.ps:1);c.ch.root.visible=true;c.ch.root.position.set(wx(c.x),.03,wz(c.y));c.ch.root.rotation.y=c.r;const mv=id===me?P.mv:Math.min(1,Math.hypot(c.x-ox,c.y-oy)/Math.max(dt,.001)/2.6);
        c.ch.setShoe(s.up&&s.up.shoes||0);if((s.up&&s.up.shoes||0)>0&&mv>.7&&(P.rn??1)>.6&&(c.tr=(c.tr||0)+dt)>.07){c.tr=0;this.puff(wx(c.x)-P.dx*.25,.12,wz(c.y)-P.dy*.25,{op:.3+.08*s.up.shoes,sz:.26,l:.45,v:.1,c:s.up.shoes>2?'#ffe28a':'#ffffff'})}this.setItem(c.h,p.hold);if(!!p.lift!==!!c.lift){if(c.lift){c.ch.root.remove(c.lift);c.lift=null}if(p.lift){c.lift=stationMesh(p.lift.t);c.lift.scale.setScalar(.72);c.lift.position.set(0,1.12,.12);c.ch.root.add(c.lift)}}
        const win=s.phase==='result'&&s.ok;c.ch.setMood(win||s.loveT>0?'happy':s.phase==='result'&&!s.ok?'sad':'');{const still=mv<.08&&!p.hold&&!p.lift&&!p.busy&&!win;c.idl=still?(c.idl||0)+dt:0;const q=(c.idl-2.4)%7,blow=c.idl>2.4&&q<4.6;c.ch.anim(dt,mv,!!p.hold,p.lift||win?4:p.busy||(blow?q<3.2?5:6:0));c.brt=(c.brt??1.5)-dt*(blow&&q<3.2?3.2:1);if(c.brt<0&&this.view!=='dress'){c.brt=2.3+Math.random()*1.4;this.breath(c.ch.root,blow&&q<3.2?{k:1.25,o:1.15,y:.66}:{})}}}
      for(const[id,c]of this.people)if(!s.players[id]){this.S.remove(c.ch.root);this.people.delete(id)}
      // 서빙 로봇
      const bs=this.bots||(this.bots=new Map);for(const k in s.tiles){const a=s.tiles[k];if(a.t!=='robo')continue;const[x,y]=k.split(',').map(Number),b=a.b&&s.phase!=='prep'?a.b:{x:x+.5,y:y+.5,dx:0,dy:1,mv:0};let c=bs.get(k);if(!c){c={g:new T.Group,h:new T.Group,x:b.x,y:b.y,r:0};c.m=bl('robot');c.h.position.set(0,.345,.36);c.g.add(c.m,c.h);this.foot(c.g);this.S.add(c.g);bs.set(k,c)}
        c.on=this.tm;const q=1-Math.pow(.00002,dt);if(Math.hypot(b.x-c.x,b.y-c.y)>2.5){c.x=b.x;c.y=b.y}c.x+=(b.x-c.x)*q;c.y+=(b.y-c.y)*q;c.r=lerpA(c.r,Math.atan2(b.dx,b.dy),1-Math.pow(.0005,dt));const dock=c.x-x>0&&c.x-x<1&&c.y-y>0&&c.y-y<1;c.lift=(c.lift||0)+((dock?.09:0)-(c.lift||0))*Math.min(1,dt*9);
        c.g.position.set(wx(c.x),.02+c.lift+Math.abs(Math.sin(this.tm*(b.mv?14:2.4)))*(b.mv?.022:.008),wz(c.y));c.g.rotation.set(b.mv?.06:0,c.r,b.mv?Math.sin(this.tm*14)*.03:0);c.g.scale.setScalar(this.ps*1.02);c.g.visible=true;this.setItem(c.h,b.hold)}
      for(const[k,c]of bs)if(c.on!==this.tm){this.S.remove(c.g);bs.delete(k)}
      // 길고양이 · 라디오: 손님 줄 사이 의자 위
      const pt=this.pets||(this.pets={});for(const[n,x]of[['cat',2.5],['radio',6.5]]){const on=!!(s.cards&&s.cards[n]);let g=pt[n];if(on&&!g){g=pt[n]=new T.Group;const st=bl('stool');st.scale.setScalar(1.25);const m=n==='cat'?catMk():bl('radio');m.position.y=n==='cat'?.52:.52;m.scale.setScalar(n==='cat'?1.45:1.3);m.name='m';g.add(st,m);this.foot(g);this.S.add(g)}if(!g)continue;g.visible=on;if(!on)continue;
        g.position.set(wx(x),0,-H/2-.72);const m=g.getObjectByName('m');if(n==='cat'){m.userData.tail.rotation.set(Math.sin(this.tm*1.7)*.18,Math.sin(this.tm*1.1)*.35,0);m.scale.y=1.45*(1+Math.sin(this.tm*2.2)*.014);m.rotation.y=Math.sin(this.tm*.33)*.35;if(s.phase==='open'&&Math.random()<dt*.05)this.heart(wx(x),-H/2-.7)}else{const b=s.phase==='open'?Math.abs(Math.sin(this.tm*5.45)):0;m.scale.set(1.3*(1+b*.02),1.3*(1-b*.03),1.3)}}
      // 손님
      for(const c of s.cust){let e=this.cust.get(c.id);const X=wx(SLOTS[c.slot]+.5);if(!e){e={ch:new Chef(randLook(c.v)),h:new T.Group,side:c.v%2?1:-1};e.ch.hold.add(e.h);this.cust.set(c.id,e);this.S.add(e.ch.root)}
        e.seen=this.tm;const R=e.ch.root,Z=-H/2-.62;let mv=0;if(c.st==='come'){const u=Math.min(1,c.t/1.1),q=1-(1-u)*(1-u);R.position.set(X+e.side*(1-q)*2.2,0,Z-(1-q)*3.4);R.rotation.y=lerpA(e.r??0,u<.85?Math.atan2(-e.side*2.2,3.4):0,1);mv=u<.9?1:0}
        else if(c.st==='wait'){R.position.set(X,0,Z);R.rotation.y=lerpA(R.rotation.y,0,.2);const f=c.p/c.pm;e.ch.setMood(f<.3?'angry':f<.6?'':'happy');if(f<.25)R.position.x=X+Math.sin(this.tm*26)*.012}
        else{const u=c.t;if(c.st==='happy'){this.setItem(e.h,{k:'bag',c:c.o});e.ch.setMood('happy')}else e.ch.setMood('angry');const w=c.st==='happy'?.55:.2;if(u>w){const q=(u-w)*2.4;R.position.set(X-e.side*q*.9,0,Z-q*1.3);R.rotation.y=lerpA(R.rotation.y,Math.atan2(-e.side*.9,-1.3),.2);mv=1}else if(c.st==='happy')R.position.y=Math.abs(Math.sin(u*14))*.12}
        if(!R.userData.ft)this.foot(R);R.scale.setScalar(this.view==='play'?this.ps:1);R.visible=true;{const w=c.st==='wait',ht=w&&s.dz&&(s.dz.ht||[]).length,q=(c.t+c.v%5)%6.5;e.ch.anim(dt,mv,c.st==='happy',w?ht?7:q<3?5:q<4.4?6:0:0);e.brt=(e.brt??.6)-dt*(w&&!ht&&q<3?2.4:1);if(e.brt<0&&(!ht||Math.random()<.35)){e.brt=2.2+Math.random()*1.3;this.breath(R,w&&!ht&&q<3?{k:1.2,y:.66}:{})}else if(e.brt<0)e.brt=3}}
      for(const[id,e]of this.cust)if(e.seen!==this.tm){this.S.remove(e.ch.root);this.cust.delete(id)}
    }else{for(const c of this.people.values())c.ch.root.visible=false;for(const c of this.cust.values())c.ch.root.visible=false}
    // 표시
    const put=(m,k,y)=>{const[x,yy]=k.split(',').map(Number);m.position.set(wx(x+.5),y,wz(yy+.5))};
    this.hl.visible=!!tk&&show;if(tk){put(this.hl,tk,s.tiles[tk]?.51:.08);const q=1+Math.sin(this.tm*7)*.018;this.hl.scale.set(q,1,q)}
    this.arrow.visible=!!g&&show&&g!==tk;if(g){put(this.arrow,g,s.tiles[g]?.t==='serve'?.85:1.35+Math.sin(this.tm*6)*.1);this.arrow.rotation.y=this.tm*2}
    for(const p of this.puffs)if(p.t<p.l){p.t+=dt;const u=p.t/p.l;p.m.position.addScaledVector(p.v,dt);p.m.scale.setScalar(p.sz*(.5+u*1.1));p.m.material.opacity=p.op*Math.sin(Math.min(1,u)*Math.PI);if(u>=1)p.m.visible=false}
    for(const h of this.hearts)if(h.t<h.l){h.t+=dt;const u=Math.max(0,h.t/h.l);h.m.visible=h.t>0&&u<1;h.m.position.addScaledVector(h.v,h.t>0?dt:0);h.m.scale.setScalar(Math.sin(Math.min(1,u*1.05)*Math.PI)*.8);h.m.rotation.y=Math.sin(u*9)*.4}
    const sw=!!(s&&s.cards&&s.cards.snow);this.snow.material.size=sw?.17:.09;this.snow.material.opacity=sw?.95:.8;const sp=this.snow.geometry.attributes.position,a=sp.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(sw?1.15:.75);a[i]+=Math.sin(this.tm+i)*dt*.18;if(a[i+1]<0)a[i+1]=9}sp.needsUpdate=true;
    if(this.mk){this.mkT-=dt;this.mk.visible=this.mkT>0;this.mk.scale.setScalar(1.5-this.mkT);this.mk.material.opacity=Math.max(0,this.mkT*2)}
    this.fl=this.fl||[];const F=s&&show&&s.floor||[];while(this.fl.length<F.length){const g=new T.Group;this.S.add(g);this.fl.push(g)}this.fl.forEach((g,i)=>{const f=F[i];g.visible=!!f;if(f){this.setItem(g,f.i);g.position.set(wx(f.x),.04,wz(f.y))}});
    // 카메라
    const[p,l,oy=0,ox=0]=this.target(),k=this.snap?1:1-Math.pow(this.view==='play'?.03:.01,dt);this.snap=0;this.cp.lerp(p,k);this.cl.lerp(l,k);this.C.position.copy(this.cp);this.C.lookAt(this.cl);this.C.setViewOffset(this.w,this.h,ox,oy,this.w,this.h);
    if(!this.skip)this.R.render(this.S,this.C)}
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
